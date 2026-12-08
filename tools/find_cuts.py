#!/usr/bin/env python3
"""Find the hard cuts inside a generated multi-shot clip (run in the Higgsfield sandbox).

Usage: find_cuts.py <clip.mp4> [--expect N] [--thresh 0.25]
Prints JSON: {"duration": …, "cuts": [t, …], "segments": [{"n", "start", "end"}, …]}.
Pass --expect with the planned number of cuts to keep only the N strongest ones (models sometimes add a flicker
that scores as a weak cut). Needs breakdown.py in the same folder.
"""
import argparse, json, os, subprocess, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from breakdown import probe  # noqa: E402


def scored_cuts(path, thresh):
    r = subprocess.run(["ffmpeg", "-i", path, "-vf", f"select='gt(scene,{thresh})',metadata=print",
                        "-f", "null", "-"], capture_output=True, text=True)
    hits, t = [], None
    for line in r.stderr.splitlines():
        if "pts_time:" in line:
            t = float(line.split("pts_time:")[1].split()[0])
        elif "lavfi.scene_score=" in line and t is not None:
            hits.append((round(t, 2), float(line.split("=")[1])))
            t = None
    merged = []  # keep the strongest hit within 0.3 s
    for t, s in hits:
        if merged and t - merged[-1][0] <= 0.3:
            if s > merged[-1][1]:
                merged[-1] = (t, s)
        else:
            merged.append((t, s))
    return merged


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("clip")
    ap.add_argument("--expect", type=int)
    ap.add_argument("--thresh", type=float, default=0.25)
    a = ap.parse_args()
    dur = probe(a.clip)[0]
    hits = [h for h in scored_cuts(a.clip, a.thresh) if 0.2 < h[0] < dur - 0.2]
    if a.expect is not None and len(hits) > a.expect:
        hits = sorted(sorted(hits, key=lambda h: -h[1])[:a.expect])
    cuts = [h[0] for h in hits]
    bounds = [0.0] + cuts + [round(dur, 2)]
    segs = [{"n": i + 1, "start": s, "end": e} for i, (s, e) in enumerate(zip(bounds, bounds[1:]))]
    print(json.dumps({"duration": round(dur, 2), "cuts": cuts, "scores": [round(h[1], 3) for h in hits],
                      "segments": segs}))


if __name__ == "__main__":
    main()
