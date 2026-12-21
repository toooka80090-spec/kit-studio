set -e
cd ~/shorts/bts2
python3 - <<'PY'
import json, os
EDL=json.load(open('work/edl_v.json')); os.makedirs('work/seq_v',exist_ok=True)
for f in os.listdir('work/seq_v'): os.remove('work/seq_v/'+f)
n=0
for a,b in EDL:
    for k in range(round(a*24), round(b*24)):
        src=os.path.abspath(f'frames_v/k{k:04d}.png')
        if not os.path.exists(src): src=os.path.abspath(f'frames_v/k{k-1:04d}.png')
        os.symlink(src, f'work/seq_v/{n:05d}.png'); n+=1
af=''.join(f"[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.01,afade=t=out:st={b-a-0.012:.3f}:d=0.012[a{i}];" for i,(a,b) in enumerate(EDL))+''.join(f'[a{i}]' for i in range(len(EDL)))+f'concat=n={len(EDL)}:v=0:a=1[ac]'
open('work/af_v.txt','w').write(af); print('frames',n)
PY
ffmpeg -v error -y -framerate 24 -i work/seq_v/%05d.png -vf "fps=30,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -c:v libx264 -crf 14 work/raw_v.mp4
ffmpeg -v error -y -i work/mix_m.wav -filter_complex_script work/af_v.txt -map "[ac]" -ar 48000 work/mix_v.wav
VD=$(python3 -c "import json;E=json.load(open('work/edl_v.json'));print(round(sum(b-a for a,b in E),3))")
python3 mktracks.py work/ovv
ffmpeg -v error -y -i work/raw_v.mp4 -i work/mix_v.wav -f concat -safe 0 -i work/ovv/caps.ffconcat -f concat -safe 0 -i work/ovv/tags.ffconcat \
 -filter_complex "[2:v]fps=30,format=rgba[c];[3:v]fps=30,format=rgba[tg];[0:v]noise=alls=2:allf=t[g];[g][c]overlay=0:0:eof_action=pass[o1];[o1][tg]overlay=0:0:eof_action=pass:format=yuv420,format=yuv420p[v]" \
 -map "[v]" -map 1:a -t $VD -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -c:v libx264 -crf 20 -preset medium -c:a aac -b:a 192k -movflags +faststart out/STRIKE-VERT_FINAL.mp4
# TikTok: same cut + 2.6 s end card «شوف الحلقة كاملة على يوتيوب»
ffmpeg -v error -y -sseof -0.4 -i out/STRIKE-VERT_FINAL.mp4 -frames:v 1 work/last_v.png
python3 endcard.py work/last_v.png work/endcard.png
ffmpeg -v error -y -loop 1 -t 2.6 -framerate 30 -i work/endcard.png -f lavfi -t 2.6 -i anullsrc=r=48000:cl=stereo -i sfx/lib/ding.wav -filter_complex "[0:v]scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,fade=t=in:d=0.15[v];[2:a]atrim=0:0.6,volume=-8dB,aformat=channel_layouts=stereo,apad[d];[1:a][d]amix=inputs=2:duration=first[a]" -map "[v]" -map "[a]" -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -c:v libx264 -crf 20 -c:a aac -b:a 192k -r 30 work/endcard.mp4
ffmpeg -v error -y -i out/STRIKE-VERT_FINAL.mp4 -i work/endcard.mp4 -filter_complex "[0:v][0:a][1:v][1:a]concat=n=2:v=1:a=1[v][a]" -map "[v]" -map "[a]" -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -c:v libx264 -crf 20 -preset medium -c:a aac -b:a 192k -movflags +faststart out/STRIKE-TT_FINAL.mp4
for n in STRIKE-VERT STRIKE-TT; do bash /home/user/kit-studio/.claude/skills/motion/scripts/qa_final.sh out/${n}_FINAL.mp4 2>&1 | grep -E "size|duration|black|freeze|loud|RESULT"; done
echo VBUILD_DONE
