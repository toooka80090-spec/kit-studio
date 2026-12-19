# split each character recording into numbered lines by >=0.9 s silences
# usage: python3 split.py in/<file> NAME expected_count
import sys, subprocess, numpy as np, wave, json, os
src, name, exp = sys.argv[1], sys.argv[2], int(sys.argv[3])
os.makedirs('work/lines', exist_ok=True)
subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-ac','1','-ar','48000',f'work/lines/{name}_raw.wav'],check=True)
w=wave.open(f'work/lines/{name}_raw.wav'); a=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
h=480; db=20*np.log10(np.array([np.sqrt(np.mean(a[i:i+h]**2))+1e-9 for i in range(0,len(a)-h,h)])); on=db>db.max()-32
segs=[]; s=None
for i,v in enumerate(on):
    if v and s is None: s=i
    if not v and s is not None: segs.append([s,i]); s=None
if s is not None: segs.append([s,len(on)])
m=[]
for x in segs:
    if m and x[0]-m[-1][1] < 90: m[-1][1]=x[1]   # merge gaps < 0.9 s (pauses inside a line)
    else: m.append(x)
m=[x for x in m if x[1]-x[0] > 12]
print(name, 'found', len(m), 'expected', exp, [(round(a/100,2), round(b/100,2)) for a,b in m])
json.dump([[a/100,b/100] for a,b in m], open(f'work/lines/{name}.json','w'))
