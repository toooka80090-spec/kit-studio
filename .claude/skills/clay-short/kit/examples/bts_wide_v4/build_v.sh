set -e
cd ~/shorts/bts_wide; DUR=39.6
mkdir -p out
[ -f work/raw_v.mp4 ] || ffmpeg -v error -y -framerate 24 -i frames_v/k%04d.png -vf "fps=30,format=yuv420p" -c:v libx264 -crf 14 work/raw_v.mp4
python3 - <<'PY'
import json
O=json.load(open('work/ovv/ov.json')); ins=[]; f=['[0:v]noise=alls=2:allf=t[g]']; prev='g'; i=2
for n,a,b in O['caps']+[('hook',0.0,2.6),('hook2',0.15,2.6)]:
    ins.append(f'-loop 1 -t 41 -framerate 30 -i work/ovv/{n}.png')
    f.append(f"[{i}:v]format=rgba,fade=t=in:st={a}:d=0.08:alpha=1,fade=t=out:st={b-0.08:.2f}:d=0.08:alpha=1[c{i}];[{prev}][c{i}]overlay=0:0:enable='between(t,{a},{b})'[o{i}]"); prev=f'o{i}'; i+=1
for n,a,b in O['tags']:
    ins.append(f'-loop 1 -t 41 -framerate 30 -i work/ovv/{n}.png')
    f.append(f"[{prev}][{i}:v]overlay=x='if(lt(t,{a}+0.3),pow(1-(t-{a})/0.3,3)*800,if(gt(t,{b}-0.25),pow((t-({b}-0.25))/0.25,3)*800,0))':y=0:enable='between(t,{a},{b})'[o{i}]"); prev=f'o{i}'; i+=1
open('work/ovv_inputs.txt','w').write(' '.join(ins)); open('work/ovv_filter.txt','w').write(';'.join(f)+f';[{prev}]format=yuv420p[v]')
PY
ffmpeg -v error -y -i work/raw_v.mp4 -i work/mix_m.wav $(cat work/ovv_inputs.txt) -filter_complex "$(cat work/ovv_filter.txt)" -map "[v]" -map 1:a -t $DUR -c:v libx264 -crf 19 -preset slow -c:a aac -b:a 192k -movflags +faststart out/BTS-VERT_FINAL.mp4
bash /home/user/kit-studio/.claude/skills/motion/scripts/qa_final.sh out/BTS-VERT_FINAL.mp4 2>&1 | grep -E "duration|black|freeze|loud|RESULT"
echo BUILD_DONE
