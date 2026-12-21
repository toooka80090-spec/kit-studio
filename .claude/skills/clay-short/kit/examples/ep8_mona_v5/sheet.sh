#!/bin/bash
# two frames per shot, rendered in 3 parallel parts
rm -f stills/a/k*.png; mkdir -p stills/a
python3 - > work/ks.txt <<'P'
import re
s=open('web/_shots_m.js').read(); t=[float(x) for x in re.findall(r"\['\w+', ([\d.]+), '",s)]+[36.87]
ks=[]
for a,b in zip(t,t[1:]): ks+=[round((a+(b-a)*.25)*24),round((a+(b-a)*.85)*24)]
for i in range(3): print(','.join(map(str,ks[i::3])))
P
while read l; do node render_v.mjs stills/a "$l" 2>&1 | grep -E "ERR|PAGE" | head -5 & done < work/ks.txt; wait
python3 - <<'P'
from PIL import Image,ImageDraw
import os
fs=sorted(f for f in os.listdir('stills/a')); W,H=240,427; n=8
sh=Image.new('RGB',(W*n,H*((len(fs)+n-1)//n)))
for i,f in enumerate(fs):
    im=Image.open('stills/a/'+f).convert('RGB').resize((W,H)); ImageDraw.Draw(im).text((5,5),f,fill='yellow'); sh.paste(im,((i%n)*W,(i//n)*H))
sh.save('work/sheet.png')
P
