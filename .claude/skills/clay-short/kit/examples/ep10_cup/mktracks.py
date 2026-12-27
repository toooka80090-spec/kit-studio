import json, sys
from PIL import Image
d=sys.argv[1] if len(sys.argv)>1 else 'work/ov'; W,H=(1920,1080) if 'ovv' not in d else (1080,1920)
O=json.load(open(f'{d}/ov.json')); first=(O['caps'] or O.get('tags'))[0][0]; W,H=Image.open(f'{d}/{first}.png').size; DUR=O.get('DUR') or json.load(open('web/tl.json'))['DUR']
Image.new('RGBA',(W,H),(0,0,0,0)).save(f'{d}/blank.png')
def track(items, name):
    items=sorted(items,key=lambda x:x[1]); lines=['ffconcat version 1.0']; t=0.0
    for n,a,b in items:
        a=max(a,t)
        if a-t>0.001: lines+=['file blank.png',f'duration {a-t:.3f}']
        if b-a>0.001: lines+=[f'file {n}.png',f'duration {b-a:.3f}']
        t=max(t,b)
    lines+=['file blank.png',f'duration {max(0.1,DUR-t+0.5):.3f}','file blank.png']
    open(f'{d}/{name}.ffconcat','w').write('\n'.join(lines)+'\n')
caps=sorted(O['caps']+O.get('cards',[]),key=lambda x:x[1]); fixed=[]
for i,(n,a,b) in enumerate(caps): fixed.append((n,a,min(b,caps[i+1][1]) if i+1<len(caps) else b))
track(fixed,'caps'); track(O.get('tags',[]),'tags')
