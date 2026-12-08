#!/usr/bin/env python3
"""Break a reference reel down into cuts, beats and review sheets (run in the Higgsfield sandbox).

Usage: breakdown.py <instagram-url-or-mp4> <outdir>
Writes into outdir:
  reference.mp4, reference.info.json  (when given a URL)
  breakdown.json   duration, size, fps, cut times, shots (start/end/dur), beats, tempo, onsets, speech, caption/metadata
  sheet_2fps.jpg   timestamped contact sheet, 2 frames per second
  shots/shot_NN_first.jpg, shot_NN_last.jpg  first and last clean frame of every shot (full res)
Slow parts (librosa, whisper) take ~1–2 min: run this with sandbox_exec background:true and poll.
"""
import json, os, subprocess, sys

FONT = "/usr/share/fonts/truetype/higgsfield/Montserrat-ExtraBold.ttf"

def run(cmd, **kw):
    return subprocess.run(cmd, capture_output=True, text=True, **kw)

def probe(path):
    r = run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
             "stream=width,height,r_frame_rate:format=duration", "-of", "json", path])
    j = json.loads(r.stdout)
    s = j["streams"][0]; num, den = s["r_frame_rate"].split("/")
    return float(j["format"]["duration"]), s["width"], s["height"], round(int(num) / int(den), 2)

def scene_cuts(path, thresh):
    # A low threshold (0.08) catches hard cuts the default misses; merge hits closer than 0.3 s.
    r = run(["ffmpeg", "-i", path, "-vf", f"select='gt(scene,{thresh})',showinfo", "-f", "null", "-"])
    ts = []
    for line in r.stderr.splitlines():
        if "pts_time:" in line:
            t = float(line.split("pts_time:")[1].split()[0])
            if not ts or t - ts[-1] > 0.3:
                ts.append(round(t, 2))
    return ts

def main():
    src, out = sys.argv[1], sys.argv[2]
    os.makedirs(os.path.join(out, "shots"), exist_ok=True)
    meta = {}
    if src.startswith("http"):
        run(["yt-dlp", "--no-warnings", "-q", "-o", os.path.join(out, "reference.%(ext)s"),
             "--write-info-json", "--merge-output-format", "mp4", src], check=True)
        video = os.path.join(out, "reference.mp4")
        info = json.load(open(os.path.join(out, "reference.info.json")))
        meta = {k: info.get(k) for k in ("webpage_url", "channel", "uploader", "description", "upload_date",
                                          "like_count", "comment_count", "view_count", "track", "artist")}
    else:
        video = src
    dur, w, h, fps = probe(video)
    cuts = [t for t in scene_cuts(video, 0.08) if 0.2 < t < dur - 0.2]
    bounds = [0.0] + cuts + [round(dur, 2)]
    shots = [{"n": i + 1, "start": a, "end": b, "dur": round(b - a, 2)} for i, (a, b) in enumerate(zip(bounds, bounds[1:]))]
    # First and last clean frame of every shot: the clip must start in the shot's first state and reach its last
    # state, so never pick a frame from the middle of the action. 2 frames (at 30 fps) in from each cut.
    for s in shots:
        first = s["start"] + 0.07 if s["n"] > 1 else 0.0
        last = max(first, s["end"] - 0.07)
        for tag, t in (("first", first), ("last", last)):
            run(["ffmpeg", "-y", "-loglevel", "error", "-ss", f"{t:.3f}", "-i", video,
                 "-frames:v", "1", "-q:v", "2", os.path.join(out, "shots", f"shot_{s['n']:02d}_{tag}.jpg")])
        s["first_frame_time"], s["last_frame_time"] = round(first, 3), round(last, 3)
    cols = 8; rows = max(1, int(dur * 2 + cols - 1) // cols)
    run(["ffmpeg", "-y", "-loglevel", "error", "-i", video, "-vf",
         f"fps=2,scale=180:-1,drawtext=fontfile={FONT}:text='%{{pts\\:hms}}':x=4:y=4:fontsize=18:"
         f"fontcolor=yellow:box=1:boxcolor=black,tile={cols}x{rows}", "-frames:v", "1", "-q:v", "4",
         os.path.join(out, "sheet_2fps.jpg")])
    audio = {}
    try:
        import librosa, numpy as np
        y, sr = librosa.load(video, sr=22050)
        tempo, beats = librosa.beat.beat_track(y=y, sr=sr)
        audio["tempo"] = round(float(np.atleast_1d(tempo)[0]), 1)
        audio["beats"] = [round(float(t), 2) for t in librosa.frames_to_time(beats, sr=sr)]
        audio["onsets"] = [round(float(t), 2) for t in librosa.onset.onset_detect(y=y, sr=sr, units="time")]
    except Exception as e:
        audio["error"] = f"beats: {e} (pip install librosa)"
    try:
        from faster_whisper import WhisperModel
        segs, _ = WhisperModel("small", compute_type="int8").transcribe(video)
        audio["speech"] = [{"start": round(s.start, 2), "end": round(s.end, 2), "text": s.text.strip()}
                           for s in segs if s.no_speech_prob < 0.5]
    except Exception as e:
        audio["speech_error"] = str(e)
    for s in shots:
        near = [b for b in audio.get("beats", []) if abs(b - s["start"]) <= 0.12]
        s["cut_on_beat"] = bool(near) if s["n"] > 1 else None
    result = {"source": src, "file": video, "duration": round(dur, 2), "width": w, "height": h, "fps": fps,
              "cuts": cuts, "shots": shots, **audio, "meta": meta}
    json.dump(result, open(os.path.join(out, "breakdown.json"), "w"), indent=1, ensure_ascii=False)
    print(json.dumps({"duration": result["duration"], "cuts": cuts, "tempo": audio.get("tempo"),
                      "speech": len(audio.get("speech", []))}))

if __name__ == "__main__":
    main()
