#!/bin/bash
cd ~/shorts/ep9_crown_ar; mkdir -p stills/a; find stills/a -name 'k*.png' -delete
python3 - "$@" > work/ks.txt <<'P'
import re,sys
s=open('web/_shots_c.js').read(); L=[(a,float(b)) for a,b in re.findall(r"\['(\w+)', ([\d.]+), '",s)]; L.append(('x',39.566)); w=sys.argv[1:]
ks=[]
for (n,a),(_,b) in zip(L,L[1:]):
    if w and n not in w: continue
    ks+=[int((a+(b-a)*f)/1.06*24) for f in ((.2,.85) if not w else (.1,.4,.65,.92))]
for i in range(4): print(','.join(map(str,ks[i::4])))
P
while read l; do [ -n "$l" ] && node render_v.mjs stills/a "$l" 2>&1 | grep -E "ERR|PAGE" | head -5 & done < work/ks.txt; wait
python3 - <<'P'
from PIL import Image,ImageDraw
import os
fs=sorted(os.listdir('stills/a')); n=9 if len(fs)>24 else 8; W=2000//n; H=W*16//9
sh=Image.new('RGB',(W*n,H*((len(fs)+n-1)//n)))
for i,f in enumerate(fs):
    im=Image.open('stills/a/'+f).convert('RGB').resize((W,H)); ImageDraw.Draw(im).text((5,5),f,fill='yellow'); sh.paste(im,((i%n)*W,(i//n)*H))
sh.save('work/sheet.png')
P
