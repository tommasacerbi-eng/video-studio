---
name: reel-extractor
description: "Download a competitor reel and pull out every shot: cut times, durations, the first clean frame of each shot, a timestamped contact sheet, beats and the spoken words. Runs in the Higgsfield sandbox with tools/breakdown.py. Use as step 1 of competitor-reel-swap or whenever the user sends a reel and wants its shots or frames."
---

# Reel extractor

Runs in the **Higgsfield sandbox** (`sandbox_exec`), which has yt-dlp, ffmpeg, librosa and faster-whisper. The sandbox
does not see your repo: copy the tool in with a heredoc (`cat > ~/vs/tools/breakdown.py <<'EOF' … EOF`, exact content of
`tools/breakdown.py`; `find_cuts.py`, `qa_sheet.sh`, `strip.sh` the same way).

## Steps
1. Download: `yt-dlp -o "<code>.%(ext)s" https://www.instagram.com/p/<code>/` (TikTok links work too). If it fails, ask
   the user to download it and attach it.
2. `python3 breakdown.py <code>.mp4 out` (run with `background: true`, ~1–2 min; pip installs with `PYTHONPATH=`).
   Output: `breakdown.json` (cuts, shots, beats, words), `sheet_2fps.jpg`, `shots/shot_NN_first.jpg` / `_last.jpg`.
3. Look at the contact sheet: the scene detector misses quick sub-shots and soft cuts. Add them by hand; check with
   `strip.sh` (10 fps strip around a doubtful moment).
4. **First frame of a shot = the first real frame, ~2 frames after the cut** (the cut frame itself is often a blend).
5. Write the shot map (`projects/<slug>/<date>_vNN/shot-map.md`): shot, start–end, duration, what happens, camera,
   people, product, text on screen, what we swap.
6. Upload the frames you will use as references to Higgsfield (`media_upload` → PUT with `If-None-Match: *` →
   `media_confirm`) and keep the media IDs in the project README.

## Limits
- Max ~512 KiB of images back per sandbox call: compress sheets (~1200 px, q70).
- Sandbox files are deleted ~24 h after last use: what matters goes to Higgsfield (media IDs) and the repo.
- Jobs over 60 s: run in background and check once.
