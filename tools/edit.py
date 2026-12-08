#!/usr/bin/env python3
"""Assemble a reel from trimmed clips + caption overlays (+ optional music).

Usage: edit.py timeline.json
timeline.json: {"out": "final", "fps": 30, "size": [1080, 1920],
  "shots": [{"clip": "clips/c1.mp4", "in": 0.3, "dur": 2.77, "speed": 1.0}, ...],   # dur = output length
  "captions": [{"png": "caps/top_a.png", "start": 0, "end": 9.43}, ...],
  "music": "ref/reference.mp4"}   # optional; used only for the preview file
Writes <out>_silent.mp4 (to post; add the sound in Instagram) and <out>_preview.mp4 (with music).
"""
import json, subprocess, sys

t = json.load(open(sys.argv[1]))
W, H = t.get("size", [1080, 1920]); fps = t.get("fps", 30)
inputs, chains, labels = [], [], []
def height(path):
    r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=height",
                        "-of", "csv=p=0", path], capture_output=True, text=True)
    return int(r.stdout.strip() or 0)

for i, s in enumerate(t["shots"]):
    inputs += ["-i", s["clip"]]
    # Sharpen only clips we upscale here; already-upscaled (Topaz 1080p) clips would get over-sharpened.
    sharpen = ",unsharp=5:5:0.35" if height(s["clip"]) < H else ""
    # "speed" > 1 plays the clip faster so a slow generated action fits the reference shot's duration.
    sp = float(s.get("speed", 1.0))
    chains.append(f"[{i}:v]trim=start={s['in']}:duration={s['dur'] * sp},setpts=(PTS-STARTPTS)/{sp},"
                  f"scale={W}:{H}:flags=lanczos{sharpen},fps={fps},setsar=1[v{i}]")
    labels.append(f"[v{i}]")
n = len(t["shots"])
chains.append("".join(labels) + f"concat=n={n}:v=1:a=0[base]")
last = "base"
for j, c in enumerate(t.get("captions", [])):
    inputs += ["-loop", "1", "-i", c["png"]]
    k = n + j
    chains.append(f"[{last}][{k}:v]overlay=0:0:enable='between(t,{c['start']},{c['end']})':shortest=1[o{j}]")
    last = f"o{j}"
total = round(sum(s["dur"] for s in t["shots"]), 3)
enc = ["-c:v", "libx264", "-preset", "slow", "-crf", "17", "-pix_fmt", "yuv420p", "-r", str(fps), "-movflags", "+faststart"]
out = t.get("out", "final")
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", *inputs, "-filter_complex", ";".join(chains),
                "-map", f"[{last}]", "-t", str(total), *enc, "-an", f"{out}_silent.mp4"], check=True)
if t.get("music"):
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", f"{out}_silent.mp4", "-i", t["music"],
                    "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-t", str(total),
                    f"{out}_preview.mp4"], check=True)
print("done", out, total, "s")
