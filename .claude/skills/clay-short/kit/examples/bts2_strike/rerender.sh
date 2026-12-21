cd ~/shorts/bts2
python3 - <<'P'
import re,subprocess
v=subprocess.check_output(['python3','build_v.py','frames'],text=True).strip()
ks=sorted({k for p in v.split(',') for k in range(int(p.split('-')[0]),int(p.split('-')[1])+1)})
n=len(ks); print('v',n)
for i in range(4): open(f'work/rv{i}.txt','w').write(','.join(map(str,ks[i*n//4:(i+1)*n//4])))
P
for i in 0 1 2 3; do node render_v.mjs frames_v "$(cat work/rv$i.txt)" & done; wait
[ -f work/raw_v.mp4 ] && mv work/raw_v.mp4 work/raw_v_old.mp4
bash assemble_v.sh > work/bv.log 2>&1; echo V_BUILT; rm -f work/raw_v_old.mp4
for r in 0-1226 1227-2453 2454-3680 3681-4908; do node render_q.mjs frames $r & done; wait
echo WIDE_FRAMES
