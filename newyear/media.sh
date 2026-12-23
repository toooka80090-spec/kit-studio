#!/bin/bash
# newyear/media.sh DIR -> out/media : JPEG frames of the excerpts and of the rebrand video.
# DIR holds the client's files as b1..b8.mp4 (the "before" videos), rebrand.mp4 and end.mp4 (not in git: 700 MB)
set -e; S=$(realpath "$1"); cd "$(dirname "$0")"; O=out/media; mkdir -p $O; python3 clips.py $S
python3 -c "import json;[print(i,c['f'],c['s']) for i,c in enumerate(json.loads(open('assets/clips.js').read().split('=',1)[1]))]" | while read i f s; do mkdir -p $O/t$i
  ffmpeg -nostdin -v error -y -ss $s -t 13 -i $S/$f.mp4 -vf "fps=30,scale=520:924:force_original_aspect_ratio=increase:flags=lanczos,crop=520:924" -q:v 2 $O/t$i/%03d.jpg; done
# brand film: 15 of its shots, each stretched to exactly 1 s so every cut falls on the beat of Street Trial (120 BPM)
ffmpeg -v error -y -ss 2.55 -i $S/end.mp4 -frames:v 1 -vf "scale=820:1456:force_original_aspect_ratio=increase:flags=lanczos,crop=820:1456" -q:v 1 $O/film0.jpg
mkdir -p $O/film; n=1; for e in 152:196 196:236 236:286 286:328 328:372 372:420 420:466 466:504 504:552 552:598 598:636 636:678 862:904 904:954 954:994; do a=${e%:*}; b=${e#*:}
  ffmpeg -nostdin -v error -y -i $S/end.mp4 -vf "trim=start_frame=$a:end_frame=$b,setpts=(PTS-STARTPTS)*60/($b-$a),fps=30:round=near,tpad=stop_mode=clone:stop=5,trim=end_frame=30,scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920" -q:v 2 -start_number $n $O/film/%03d.jpg; n=$((n+30)); done
mkdir -p $O/rb; ffmpeg -v error -y -i $S/rebrand.mp4 -vf "fps=30,scale=820:1456:force_original_aspect_ratio=increase:flags=lanczos,crop=820:1456" -q:v 2 $O/rb/%03d.jpg
