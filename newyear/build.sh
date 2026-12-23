#!/bin/bash
# newyear/build.sh DIR -> vamos-2027.mp4   (DIR: the client's videos, see media.sh)
# first, once:  media.sh DIR ; pip install bpy ; blender/glass_break.py sim ; blender/glass_break.py render --frames 1062-1241 ;
#               blender/pane_break.py cracks ; blender/pane_break.py render --img out/media/rb/681.jpg --frames 1155-1232
set -e; S=$(realpath "$1"); cd "$(dirname "$0")"
[ -f out/glass/1241.png ] && [ -f out/pane/1232.png ] && [ -f out/media/rb/681.jpg ] || { echo 'see the steps at the top of build.sh'; exit 1; }
python3 audio.py $S/rebrand.mp4 $S/end.mp4
X="-c:v libx264 -preset medium -crf 17 -pix_fmt yuv420p"
pids=(); for i in 0 1 2 3; do node render.mjs --part $i/4 & pids+=($!); done
for p in "${pids[@]}"; do wait $p; done
ffmpeg -v error -y -i $S/end.mp4 -an -vf "fps=30,scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920,setsar=1" -t 26 $X out/part-4.mp4
IN=(); for i in 0 1 2 3 4; do IN+=(-i out/part-$i.mp4); done
ffmpeg -v error -y "${IN[@]}" -i out/mix.wav -filter_complex "[0:v][1:v][2:v][3:v][4:v]concat=n=5:v=1[v];[5:a]alimiter=limit=.84:level=0[a]" -map "[v]" -map "[a]" $X -c:a aac -b:a 256k -ar 48000 -movflags +faststart vamos-2027.mp4
ffprobe -v error -show_entries stream=codec_type,nb_frames,duration -of csv=p=0 vamos-2027.mp4
