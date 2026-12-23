#!/bin/bash
# newyear/build.sh DIR -> vamos-2027.mp4   (DIR: the client's videos, see media.sh)
# first, once:  media.sh DIR ; pip install bpy ; blender/glass_break.py sim ; blender/glass_break.py render --frames 1062-1241 ;
#               blender/pane_break.py cracks ; blender/pane_break.py render --img out/media/rb/681.jpg --frames 1155-1232
set -e; S=$(realpath "$1"); cd "$(dirname "$0")"
[ -f out/glass/1241.png ] && [ -f out/pane/1232.png ] && [ -f out/media/rb/681.jpg ] || { echo 'see the steps at the top of build.sh'; exit 1; }
python3 audio.py $S
X="-c:v libx264 -preset medium -crf 17 -pix_fmt yuv420p"
pids=(); for i in 0 1 2 3; do node render.mjs --part $i/4 & pids+=($!); done
for p in "${pids[@]}"; do wait $p; done
# page | brand film (15 s: 0.3-9.97 + 18.98-24.32) | page: the film goes in at page frame 1576 (index.html VID)
IN=(); for i in 0 1 2 3; do IN+=(-i out/part-$i.mp4); done
ffmpeg -v error -y "${IN[@]}" -i $S/end.mp4 -i out/mix.wav -filter_complex "[0:v][1:v][2:v][3:v]concat=n=4:v=1,split[p][q];[p]trim=end_frame=1576,setpts=PTS-STARTPTS[a];[q]trim=start_frame=1576,setpts=PTS-STARTPTS[c];[4:v]scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920,setsar=1,split[f1][f2];[f1]trim=start_frame=18:end_frame=598,setpts=PTS-STARTPTS,fps=30[g1];[f2]trim=start_frame=1139:end_frame=1459,setpts=PTS-STARTPTS,fps=30[g2];[g1][g2]concat=n=2:v=1[b];[a]setsar=1[a1];[c]setsar=1[c1];[a1][b][c1]concat=n=3:v=1[v];[5:a]alimiter=limit=.84:level=0[au]" -map "[v]" -map "[au]" $X -c:a aac -b:a 256k -ar 48000 -movflags +faststart vamos-2027.mp4
ffprobe -v error -show_entries stream=codec_type,nb_frames,duration -of csv=p=0 vamos-2027.mp4
