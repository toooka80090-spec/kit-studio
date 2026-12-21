set -e
cd ~/shorts/ep8_mona_ar; DUR=36.87
python3 mktracks.py work/ov
ffmpeg -v error -y -framerate 24 -i frames/k%04d.png -vf "fps=30,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -c:v libx264 -crf 14 work/raw.mp4
ffmpeg -v error -y -i work/raw.mp4 -i work/mix_m.wav -f concat -safe 0 -i work/ov/caps.ffconcat -f concat -safe 0 -i work/ov/tags.ffconcat \
 -filter_complex "[2:v]fps=30,format=rgba[c];[3:v]fps=30,format=rgba[tg];[0:v]noise=alls=2:allf=t[g];[g][c]overlay=0:0:eof_action=pass[o1];[o1][tg]overlay=0:0:eof_action=pass:format=yuv420,format=yuv420p[v]" \
 -map "[v]" -map 1:a -t $DUR -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -c:v libx264 -crf 20 -preset medium -c:a aac -b:a 192k -movflags +faststart out/MONALISA-AR_FINAL.mp4
bash /home/user/kit-studio/.claude/skills/motion/scripts/qa_final.sh out/MONALISA-AR_FINAL.mp4 2>&1 | grep -E "size|duration|black|freeze|loud|hasht|RESULT"
echo BUILD_DONE
# ---- TikTok cut (no music) ----
python3 build_tt.py && python3 mktracks.py work/ovtt
ffmpeg -v error -y -i work/raw.mp4 -i work/mix_m.wav -filter_complex_script work/tt_f.txt -map "[vc]" -map "[ac]" -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -c:v libx264 -crf 14 -c:a pcm_s16le work/raw_tt.mkv
TTD=$(python3 -c "import json;print(json.load(open('work/ovtt/ov.json'))['DUR'])")
ffmpeg -v error -y -i work/raw_tt.mkv -f concat -safe 0 -i work/ovtt/caps.ffconcat -f concat -safe 0 -i work/ovtt/tags.ffconcat \
 -filter_complex "[1:v]fps=30,format=rgba[c];[2:v]fps=30,format=rgba[tg];[0:v]noise=alls=2:allf=t[g];[g][c]overlay=0:0:eof_action=pass[o1];[o1][tg]overlay=0:0:eof_action=pass:format=yuv420,format=yuv420p[v]" \
 -map "[v]" -map 0:a -t $TTD -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -c:v libx264 -crf 20 -preset medium -c:a aac -b:a 192k -movflags +faststart out/MONALISA-AR-TT_FINAL.mp4
bash /home/user/kit-studio/.claude/skills/motion/scripts/qa_final.sh out/MONALISA-AR-TT_FINAL.mp4 2>&1 | grep -E "size|duration|black|freeze|loud|RESULT"
echo TT_DONE
