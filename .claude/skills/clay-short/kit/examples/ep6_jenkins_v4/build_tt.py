import json, subprocess
S=[[0,8.25],[10.62,15.72],[15.72,22.02],[29.0,31.84],[31.84,36.32],[36.32,40.0],[43.5,49.46]]
# merge touching
M=[]
for a,b in S:
    if M and abs(M[-1][1]-a)<0.01: M[-1][1]=b
    else: M.append([a,b])
S=M; json.dump(S,open('work/tt_segments.json','w')); tot=sum(b-a for a,b in S); print('TT',round(tot,2),S)
def remap(a,b):
    out=[]; o=0
    for x,y in S:
        s,e=max(a,x),min(b,y)
        if e-s>0.2: out.append((round(o+s-x,2),round(o+e-x,2)))
        o+=y-x
    return out
O=json.load(open('work/ov/ov.json')); T={'caps':[],'tags':[],'cards':[],'DUR':tot}
for k in ('caps','tags'):
    for n,a,b in O[k]:
        for s,e in remap(a,b): T[k].append((n,s,e))
import os, shutil
os.makedirs('work/ovtt',exist_ok=True)
for f in os.listdir('work/ov'):
    if f.endswith('.png'): shutil.copy('work/ov/'+f,'work/ovtt/'+f)
json.dump(T,open('work/ovtt/ov.json','w'))
v=''.join(f"[0:v]trim={a}:{b},setpts=PTS-STARTPTS[v{i}];" for i,(a,b) in enumerate(S))+''.join(f'[v{i}]' for i in range(len(S)))+f'concat=n={len(S)}:v=1:a=0[vc]'
af=''.join(f"[1:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.01,afade=t=out:st={b-a-0.012:.3f}:d=0.012[a{i}];" for i,(a,b) in enumerate(S))+''.join(f'[a{i}]' for i in range(len(S)))+f'concat=n={len(S)}:v=0:a=1[ac]'
open('work/tt_f.txt','w').write(v+';'+af)
