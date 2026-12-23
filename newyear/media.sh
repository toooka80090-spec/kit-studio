#!/bin/bash
# newyear/media.sh DIR -> out/media : JPEG frames of the excerpts and of the rebrand video.
# DIR holds the client's files as b1..b8.mp4 (the "before" videos), rebrand.mp4 and end.mp4 (not in git: 700 MB)
set -e; S=$(realpath "$1"); cd "$(dirname "$0")"; O=out/media; mkdir -p $O; python3 clips.py $S
python3 -c "import json;[print(i,c['f'],c['s']) for i,c in enumerate(json.loads(open('assets/clips.js').read().split('=',1)[1]))]" | while read i f s; do mkdir -p $O/t$i
  ffmpeg -nostdin -v error -y -ss $s -t 13 -i $S/$f.mp4 -vf "fps=30,scale=520:924:force_original_aspect_ratio=increase:flags=lanczos,crop=520:924" -q:v 2 $O/t$i/%03d.jpg; done
ffmpeg -v error -y -ss 16.54 -i $S/end.mp4 -frames:v 1 -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920" -q:v 1 $O/last.jpg
mkdir -p $O/rb; ffmpeg -v error -y -i $S/rebrand.mp4 -vf "fps=30,scale=820:1456:force_original_aspect_ratio=increase:flags=lanczos,crop=820:1456" -q:v 2 $O/rb/%03d.jpg
