# build per-line clips: work/lines/<name>_<k>.wav (k from 1) using energy segments + manual split/merge plan
import json, numpy as np, wave, subprocess
def load(name):
    w=wave.open(f'work/lines/{name}_raw.wav'); return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
def env(a): h=480; return 20*np.log10(np.array([np.sqrt(np.mean(a[i:i+h]**2))+1e-9 for i in range(0,len(a)-h,h)]))
def chunks(db, thr, gap):
    on=db>thr; segs=[]; s=None
    for i,v in enumerate(on):
        if v and s is None: s=i
        if not v and s is not None: segs.append([s,i]); s=None
    if s is not None: segs.append([s,len(on)])
    m=[]
    for x in segs:
        if m and x[0]-m[-1][1] < gap: m[-1][1]=x[1]
        else: m.append(x)
    return [x for x in m if x[1]-x[0] > 6]
PLAN={ # name: (expected, ops) ops applied in order on the 0.9s-merged list: ('split', idx, n) / ('merge', i, j)
 'راوي':(1,[]),
 'مخرج':(17,[('split',9,1),('split',8,4),('split',1,1)]),
 'ايمو1':(9,[('split',3,1),('split',0,1)]),
 'ايمو2':(7,[('merge',1,2)]),
 'دب':(10,[]),
 'كتب':(9,[('merge',5,6),('split',4,1),('split',1,1)]),
 'حلويات':(8,[('split',3,1),('split',2,1),('split',0,1)]),
 'نابليون':(9,[('split',6,1)]),
}
out={}
for name,(exp,ops) in PLAN.items():
    a=load(name); db=env(a); thr=db.max()-36
    segs=chunks(db,thr,90)
    fine=chunks(db,thr,10)
    for op in ops:
        if op[0]=='merge': i,j=op[1],op[2]; segs[i]=[segs[i][0],segs[j][1]]; del segs[j]
        else:
            i,n=op[1],op[2]; s0,s1=segs[i]; inner=[f for f in fine if f[0]>=s0-2 and f[1]<=s1+2]
            gaps=sorted([(inner[k+1][0]-inner[k][1], k) for k in range(len(inner)-1)], reverse=True)[:n]; cuts=sorted(k for _,k in gaps)
            parts=[]; st=s0
            for k in cuts: parts.append([st, inner[k][1]]); st=inner[k+1][0]
            parts.append([st,s1]); segs[i:i+1]=parts
    print(name, len(segs), 'expected', exp, [(round(x/100,2),round(y/100,2)) for x,y in segs])
    out[name]=[[x/100,y/100] for x,y in segs]
json.dump(out,open('work/lines/lines.json','w'),ensure_ascii=False)
