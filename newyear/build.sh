#!/bin/bash
# newyear/build.sh -> vamos-2027-template.mp4 (4 parallel slices + soundtrack)
set -e; cd "$(dirname "$0")"; mkdir -p out
python3 audio.py
pids=(); for i in 0 1 2 3; do node render.mjs --part $i/4 & pids+=($!); done
for p in "${pids[@]}"; do wait $p; done
for i in 0 1 2 3; do echo "file 'part-$i.mp4'"; done > out/parts.txt
ffmpeg -v error -y -f concat -safe 0 -i out/parts.txt -i out/mix.wav -map 0:v -map 1:a -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=9" -c:a aac -b:a 256k -ar 48000 -t 60 -movflags +faststart vamos-2027-template.mp4
ffprobe -v error -show_entries stream=codec_type,nb_frames,duration -of csv=p=0 vamos-2027-template.mp4
