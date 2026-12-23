#!/bin/bash
# newyear/media.sh DIR -> out/media : JPEG frames of the excerpts and of the rebrand video.
# DIR holds the client's files as b1..b8.mp4 (the "before" videos), rebrand.mp4 and end.mp4 (not in git: 700 MB)
set -e; S=$(realpath "$1"); cd "$(dirname "$0")"; O=out/media; i=0
for e in "b5 6.0" "b4 6.5" "b1 5.2" "b8 30.5" "b2 4.6" "b6 2.5" "b3 38.5" "b7 5" "b1 36.5" "b4 58.5" "b8 7.2" "b6 25"; do set -- $e; mkdir -p $O/c$i
  ffmpeg -v error -y -ss $2 -t 4.2 -i $S/$1.mp4 -vf "fps=30,scale=420:746:force_original_aspect_ratio=increase,crop=420:746" -q:v 3 $O/c$i/%03d.jpg; i=$((i+1)); done
mkdir -p $O/rb; ffmpeg -v error -y -i $S/rebrand.mp4 -vf "fps=30,scale=820:1456:force_original_aspect_ratio=increase:flags=lanczos,crop=820:1456" -q:v 2 $O/rb/%03d.jpg
