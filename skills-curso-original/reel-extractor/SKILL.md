---
name: reel-extractor
description: "Pull EVERY distinct starting frame / beat out of a short reel or TikTok mp4 — including brief sub-shots that plain scene-detection merges and drops. Use whenever the user uploads a reel/ad/video and wants its starting frames, a shot list, or frames to replicate."
---

# Video Frame Extractor

Naive ffmpeg scene-detection misses short beats: when two shots inside one
section are visually similar or a cut is soft, it merges them and you lose a
frame — often an important one (the in-store product shot in a hook, a fast
detail cut). This skill samples densely AND dedupes, so one clean frame
survives per real beat, nothing skipped.

## Steps

1. Extract — run the bundled script on the uploaded mp4:
   python scripts/extract_frames.py INPUT.mp4 OUTDIR --interval 0.6 --scene 0.15 --hash-dist 7
   It writes frame_01.png... (full-res, time order), contact_sheet.png (a
   numbered grid), and frames.json (index -> timestamp + duration-to-next).
   If scripts/extract_frames.py does not exist alongside this skill, first
   write it from the code block in the Script section below, then run it.

2. Tune if needed — if a known short beat is STILL missing, lower --interval to
   0.4 (denser sampling) and/or raise --hash-dist slightly. If the grid is
   cluttered with near-duplicates, lower --hash-dist to 5. Re-run.

3. Show the pick-grid — display contact_sheet.png to the user. Let them call out
   the frame numbers they want (default to all distinct beats). The frames.json
   durations feed the later image->video step so each clip matches the source.

4. Deliver chosen frames full-res — send the selected frame_NN.png files
   individually (one per card) so they're crisp to download, not squeezed into a grid.

## Notes
- Requires ffmpeg/ffprobe and Pillow (pip install pillow --break-system-packages).
- The hook's retail/product-on-shelf frames matter — verify they're present;
  they're the exact beats scene-detection tends to drop.
- This only EXTRACTS. Swapping product/background/avatar and animating is the
  competitor-reel-swap skill's job. When the competitor-reel-swap needs these frames in
  Higgsfield, it uploads them itself via media_upload (never the manual widget).

## Verification
Open contact_sheet.png and confirm: first frame present, last frame present,
every visually distinct shot has exactly one frame, no important short beat
(store shot, detail cut) missing, minimal near-duplicates.

## Script — scripts/extract_frames.py

Write this file verbatim before first use if it is not already present:

```python
#!/usr/bin/env python3
"""
Robust reel frame extractor.
Pulls every DISTINCT shot/beat from a short vertical reel — including short
sub-shots inside a section (e.g. a 1s product-on-the-shelf frame in the hook)
that plain scene-detection merges and drops.

Method: combine scene-cut times (low threshold) with a dense fixed-interval
sample, extract all candidates, then dedupe near-identical neighbours with a
perceptual average-hash. What survives is one clean starting frame per real beat.

Usage:
  python extract_frames.py INPUT.mp4 OUTDIR [--interval 0.6] [--scene 0.15] [--hash-dist 6]

Outputs into OUTDIR:
  frame_01.png, frame_02.png, ...   (full-res, in time order)
  contact_sheet.png                 (numbered grid to pick from)
  frames.json                       (index -> timestamp, duration to next)
"""
import subprocess, sys, os, json, argparse, glob

def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True)

def duration(path):
    r = run(["ffprobe","-v","error","-show_entries","format=duration",
             "-of","default=noprint_wrappers=1:nokey=1", path])
    return float(r.stdout.strip())

def scene_times(path, thresh):
    r = run(["ffmpeg","-i",path,"-vf",f"select='gt(scene,{thresh})',showinfo",
             "-f","null","-"])
    out = (r.stderr or "") + (r.stdout or "")
    ts = []
    for line in out.splitlines():
        if "pts_time:" in line:
            try: ts.append(float(line.split("pts_time:")[1].split()[0]))
            except: pass
    return ts

def grab(path, t, dst):
    run(["ffmpeg","-y","-ss",f"{t:.3f}","-i",path,"-frames:v","1",dst])

def ahash(img):
    from PIL import Image
    im = img.convert("L").resize((8,8))
    px = list(im.getdata()); avg = sum(px)/len(px)
    return sum(1<<i for i,p in enumerate(px) if p>avg)

def hamming(a,b): return bin(a^b).count("1")

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("input"); ap.add_argument("outdir")
    ap.add_argument("--interval", type=float, default=0.6,
                    help="dense sample step in seconds (smaller = catches shorter beats)")
    ap.add_argument("--scene", type=float, default=0.15,
                    help="scene-cut sensitivity (lower = more cuts)")
    ap.add_argument("--hash-dist", type=int, default=6,
                    help="dedupe threshold; higher = more aggressive merging")
    a = ap.parse_args()
    from PIL import Image, ImageDraw

    os.makedirs(a.outdir, exist_ok=True)
    dur = duration(a.input)

    # candidate timestamps: scene cuts (nudged +0.15s past the cut) + dense grid + first frame
    cands = {0.2}
    for t in scene_times(a.input, a.scene): cands.add(round(t+0.15,2))
    t = 0.0
    while t < dur: cands.add(round(t,2)); t += a.interval
    cands = sorted(x for x in cands if 0 <= x < dur-0.05)

    # extract all candidates to temp
    tmp = os.path.join(a.outdir,"_tmp"); os.makedirs(tmp, exist_ok=True)
    raw = []
    for i,t in enumerate(cands):
        p = os.path.join(tmp,f"c{i:03d}.png"); grab(a.input,t,p)
        if os.path.exists(p) and os.path.getsize(p) > 1000:
            raw.append((t,p))

    # dedupe consecutive near-identical frames, keep the first of each distinct beat
    kept = []; last_h = None
    for t,p in raw:
        h = ahash(Image.open(p))
        if last_h is None or hamming(h,last_h) > a.hash_dist:
            kept.append((t,p)); last_h = h
    # always keep the final frame of the video
    if raw and (not kept or raw[-1][0]-kept[-1][0] > a.interval):
        kept.append(raw[-1])

    # write ordered full-res frames + json
    meta = []
    for idx,(t,p) in enumerate(kept, 1):
        dst = os.path.join(a.outdir,f"frame_{idx:02d}.png")
        Image.open(p).save(dst)
        nxt = kept[idx][0] if idx < len(kept) else dur
        meta.append({"index":idx,"time":round(t,2),"duration":round(nxt-t,2),"file":os.path.basename(dst)})
    json.dump(meta, open(os.path.join(a.outdir,"frames.json"),"w"), indent=2)

    # numbered contact sheet
    n = len(kept); cols = min(6,n) or 1; rows = (n+cols-1)//cols
    tw,th = 200,356
    sheet = Image.new("RGB",(tw*cols,(th+20)*rows),"white"); d = ImageDraw.Draw(sheet)
    for i,(t,_) in enumerate(kept):
        im = Image.open(os.path.join(a.outdir,f"frame_{i+1:02d}.png")).resize((tw,th))
        x,y = (i%cols)*tw,(i//cols)*(th+20)
        sheet.paste(im,(x,y+20)); d.text((x+4,y+5),f"{i+1}  {t:.1f}s",fill="black")
    sheet.save(os.path.join(a.outdir,"contact_sheet.png"))

    # cleanup temp
    for f in glob.glob(os.path.join(tmp,"*")): os.remove(f)
    os.rmdir(tmp)
    print(f"Extracted {n} distinct frames -> {a.outdir}")

if __name__ == "__main__":
    main()
```