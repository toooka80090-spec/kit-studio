#!/bin/bash
# newyear/build.sh DIR -> vamos-2027.mp4   (DIR: the client's videos, see media.sh)
# first, once:  media.sh DIR ; pip install bpy ; blender/glass_break.py sim ; blender/glass_break.py render --frames 1062-1241 ;
#               blender/pane_break.py cracks ; blender/pane_break.py render --img out/media/rb/681.jpg --img2 out/media/film0.jpg --frames 1155-1244
set -e; S=$(realpath "$1"); cd "$(dirname "$0")"
[ -f out/glass/1241.png ] && [ -f out/pane/1244.png ] && [ -f out/media/rb/681.jpg ] || { echo 'see the steps at the top of build.sh'; exit 1; }
python3 audio.py $S
X="-c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p"
pids=(); for i in 0 1 2 3; do node render.mjs --part $i/4 & pids+=($!); done
for p in "${pids[@]}"; do wait $p; done
IN=(); for i in 0 1 2 3; do IN+=(-i out/part-$i.mp4); done
ffmpeg -v error -y "${IN[@]}" -i out/mix.wav -filter_complex "[0:v][1:v][2:v][3:v]concat=n=4:v=1,scale=out_color_matrix=bt709:out_range=tv[v];[4:a]alimiter=limit=.84:level=0[au]" -map "[v]" -map "[au]" $X -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 256k -ar 48000 -movflags +faststart vamos-2027.mp4
ffprobe -v error -show_entries stream=codec_type,nb_frames,duration -of csv=p=0 vamos-2027.mp4
