#!/usr/bin/env bash
# Make QA images for a generated clip or image (run in the Higgsfield sandbox).
# Usage: qa_sheet.sh <file.mp4|file.png> <outprefix>
#   video -> <outprefix>_sheet.jpg (3 fps, timestamped, 6x2 grid) + <outprefix>_mid.jpg (full-res middle frame, 540 wide)
#   image -> <outprefix>_view.jpg (540 wide)
# Keep every set returned in one sandbox_exec call under 512 KiB (about 4 of these).
set -euo pipefail
f="$1"; o="$2"
FONT=/usr/share/fonts/truetype/higgsfield/Montserrat-ExtraBold.ttf
case "$f" in
  *.mp4|*.mov|*.webm)
    ffmpeg -y -loglevel error -i "$f" -vf "fps=3,scale=130:-1,drawtext=fontfile=$FONT:text='%{pts\:flt}':x=3:y=3:fontsize=14:fontcolor=yellow:box=1:boxcolor=black,tile=6x2" -frames:v 1 -q:v 4 "${o}_sheet.jpg"
    d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f")
    ffmpeg -y -loglevel error -ss "$(awk -v d="$d" 'BEGIN{print d/2}')" -i "$f" -frames:v 1 -vf scale=540:-1 -q:v 4 "${o}_mid.jpg"
    ;;
  *)
    convert "$f" -resize 540x -quality 75 "${o}_view.jpg"
    ;;
esac
ls -la "${o}"_*.jpg
