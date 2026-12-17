set -e
cd ~/shorts/ep3_zanzibar_ar; DUR=40.37; HOOK="نام سلطان… وصحي على إيه؟!"
ffmpeg -v error -y -framerate 24 -i frames/k%04d.png -vf "fps=30,format=yuv420p" -c:v libx264 -crf 14 work/raw.mp4
ffmpeg -v error -y -i work/raw.mp4 $(cat work/ov_inputs.txt) -filter_complex "[0:v]noise=alls=3:allf=t[g];$(cat work/ov_filter.txt);[ovd]format=yuv420p[v]" -map "[v]" -t $DUR -c:v libx264 -crf 18 work/look.mp4
ffmpeg -v error -y -i work/look.mp4 -i work/mix_m.wav -t $DUR -c:v copy -c:a aac -b:a 192k out/ZNZ-AR.mp4
NOCTA=1 HOOK_Y=0.38 HOOK_SCALE=1.7 HOOK_DUR=2.6 bash ~/shorts/tools/post_short_ar.sh . ZNZ-AR $DUR "x" "$HOOK" >/dev/null
ffmpeg -v error -y -i out/ZNZ-AR_FINAL.mp4 -c:v libx264 -crf 21 -preset slow -c:a copy -movflags +faststart out/tmp.mp4 && mv out/tmp.mp4 out/ZNZ-AR_FINAL.mp4
# ---- TikTok cut ----
mkdir -p tt/work tt/out; cp work/phrases_tt.json tt/work/phrases.json
python3 - <<'PY'
import json; S=json.load(open('work/tt_segments.json'))
v=''.join(f"[0:v]trim={a}:{b},setpts=PTS-STARTPTS[v{i}];" for i,(a,b) in enumerate(S)); vc=''.join(f"[v{i}]" for i in range(len(S)))
open('work/tt_vf.txt','w').write(v+vc+f"concat=n={len(S)}:v=1:a=0[vc]")
def af(lbl): return ''.join(f"[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.01,afade=t=out:st={b-a-0.012:.3f}:d=0.012[a{i}];" for i,(a,b) in enumerate(S))+''.join(f"[a{i}]" for i in range(len(S)))+f"concat=n={len(S)}:v=0:a=1[ac]"
open('work/tt_af.txt','w').write(af(0))
PY
ffmpeg -v error -y -i work/raw.mp4 -filter_complex "$(cat work/tt_vf.txt)" -map "[vc]" -c:v libx264 -crf 14 work/raw_tt.mp4
TTD=$(python3 -c "import json;print(json.load(open('tt/work/phrases.json'))['duration'])")
ffmpeg -v error -y -i work/raw_tt.mp4 $(cat work/ovtt_inputs.txt) -filter_complex "[0:v]noise=alls=3:allf=t[g];$(cat work/ovtt_filter.txt);[ovd]format=yuv420p[v]" -map "[v]" -t $TTD -c:v libx264 -crf 18 tt/work/look.mp4
ffmpeg -v error -y -i work/mix_m.wav -filter_complex "$(cat work/tt_af.txt)" -map "[ac]" -ar 48000 tt/work/mix_m.wav
ffmpeg -v error -y -i voice.wav -filter_complex "$(cat work/tt_af.txt)" -map "[ac]" -ar 48000 tt/voice.wav
bash /home/user/kit-studio/.claude/skills/clay-short/kit/tools/tt_music.sh tt ~/shorts/tt_music/lib/Natural_Emotions.wav $TTD
ffmpeg -v error -y -i tt/work/look.mp4 -i tt/work/mix_tt.wav -t $TTD -c:v copy -c:a aac -b:a 192k tt/out/ZNZ-AR-TT.mp4
NOCTA=1 HOOK_Y=0.38 HOOK_SCALE=1.7 HOOK_DUR=2.6 bash ~/shorts/tools/post_short_tt.sh tt ZNZ-AR-TT $TTD "x" "$HOOK" >/dev/null
ffmpeg -v error -y -i tt/out/ZNZ-AR-TT_FINAL.mp4 -c:v libx264 -crf 21 -preset slow -c:a copy -movflags +faststart out/ZNZ-AR-TT_FINAL.mp4
for n in ZNZ-AR ZNZ-AR-TT; do bash /home/user/kit-studio/.claude/skills/motion/scripts/qa_final.sh out/${n}_FINAL.mp4 2>&1 | grep -E "duration|black|freeze|loud|RESULT"; done
python3 ~/shorts/tools/thumb_vertical_ar.py frames/k0040.png out/thumbnail_ar.jpg ~/shorts/fonts/Lalezar-Regular.ttf "نام سلطان" "وصحي على إيه؟!"
for t in 0.1 2 4.5 7 11 15 19 23 26 29 34 38 40.2; do ffmpeg -v error -y -ss $t -i out/ZNZ-AR_FINAL.mp4 -frames:v 1 -vf scale=128:228 stills/q_$t.png; done
for t in 0.1 5 12 20 25 31 38.8; do ffmpeg -v error -y -ss $t -i out/ZNZ-AR-TT_FINAL.mp4 -frames:v 1 -vf scale=128:228 stills/t_$t.png; done
python3 -c "
from PIL import Image
a=["0.1","2","4.5","7","11","15","19","23","26","29","34","38","40.2"]; b=["0.1","5","12","20","25","31","38.8"]
sh=Image.new('RGB',(128*13,456))
for i,t in enumerate(a): sh.paste(Image.open(f'stills/q_{t}.png'),(i*128,0))
for i,t in enumerate(b): sh.paste(Image.open(f'stills/t_{t}.png'),(i*128,228))
sh.save('stills/q.jpg')"
echo BUILD_DONE
