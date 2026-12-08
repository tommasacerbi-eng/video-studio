#!/usr/bin/env bash
# Timestamped strip of one part of a video, for writing and checking an action script (run in the Higgsfield sandbox).
# Usage: strip.sh <video> <start_s> <dur_s> <fps> <out.jpg> [cols]
# Timestamps on the tiles are absolute times in <video>. Default 10 columns; tiles are 110 px wide.
set -euo pipefail
v="$1"; s="$2"; d="$3"; fps="$4"; out="$5"; cols="${6:-10}"
FONT=/usr/share/fonts/truetype/higgsfield/Montserrat-ExtraBold.ttf
n=$(awk -v d="$d" -v f="$fps" 'BEGIN{print int(d*f+0.999)}')
rows=$(( (n + cols - 1) / cols ))
ffmpeg -y -loglevel error -ss "$s" -t "$d" -i "$v" -vf \
  "setpts=PTS+${s}/TB,fps=${fps},scale=110:-1,drawtext=fontfile=${FONT}:text='%{pts\:flt}':x=2:y=2:fontsize=11:fontcolor=yellow:box=1:boxcolor=black,tile=${cols}x${rows}" \
  -frames:v 1 -q:v 4 "$out"
ls -la "$out"
