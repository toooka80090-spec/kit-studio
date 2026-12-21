set -e
cd ~/shorts/bts2; DUR=$(python3 -c "import json;print(json.load(open('web/tl.json'))['DUR'])")
mkdir -p out
python3 mktracks.py work/ov
[ -f work/raw.mp4 ] || ffmpeg -v error -y -framerate 24 -i frames/k%04d.png -vf "fps=30,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -c:v libx264 -crf 14 work/raw.mp4
ffmpeg -v error -y -i work/raw.mp4 -i work/mix_m.wav -f concat -safe 0 -i work/ov/caps.ffconcat -f concat -safe 0 -i work/ov/tags.ffconcat \
 -filter_complex "[2:v]fps=30,format=rgba[c];[3:v]fps=30,format=rgba[tg];[0:v]noise=alls=2:allf=t[g];[g][c]overlay=0:0:eof_action=pass[o1];[o1][tg]overlay=0:0:eof_action=pass:format=yuv420,format=yuv420p[v]" \
 -map "[v]" -map 1:a -t $DUR -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -c:v libx264 -crf 19 -preset medium -c:a aac -b:a 192k -movflags +faststart out/STRIKE-16x9_FINAL.mp4
bash /home/user/kit-studio/.claude/skills/motion/scripts/qa_final.sh out/STRIKE-16x9_FINAL.mp4 2>&1 | grep -E "duration|black|freeze|loud|RESULT"
echo BUILD_DONE
