#!/bin/bash
# sheet.sh [shot ids...]
cd ~/shorts/ep13_eiffel; mkdir -p stills/a; find stills/a -name 'k*.png' -delete
python3 - "$@" > work/ks.txt <<'P'
import re,sys
s=open("web/_shots_e.js").read(); L=[(a,float(b)) for a,b in re.findall(r"\['(\w+)', ([\d.]+), '",s)]; L.append(("x",31.31)); w=sys.argv[1:]
ks=[]
for (n,a),(_,b) in zip(L,L[1:]):
    if w and n not in w: continue
    ks+=[] if (not w and n in()) else [int((a+(b-a)*f)*24)+1 for f in ((.2,.85) if not w else (.05,.4,.65,.92))]
for i in range(4): print(','.join(map(str,ks[i::4])))
P
while read l; do [ -n "$l" ] && node render_v.mjs stills/a "$l" 2>&1 | grep -E "ERR|PAGE" | head -5 & done < work/ks.txt; wait
python3 - <<'P'
from PIL import Image,ImageDraw
import os
fs=sorted(os.listdir('stills/a')); n=8; W=250; H=W*16//9
sh=Image.new('RGB',(W*n,H*((len(fs)+n-1)//n)))
for i,f in enumerate(fs):
    im=Image.open('stills/a/'+f).convert('RGB').resize((W,H)); ImageDraw.Draw(im).text((5,5),f,fill='yellow'); sh.paste(im,((i%n)*W,(i//n)*H))
sh.save('work/sheet.png')
P
