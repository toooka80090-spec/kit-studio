#!/bin/bash
# shotsheet.sh wide|v : middle frame of every shot, 4 parallel
M=$1; R=render_q.mjs; [ $M = v ] && R=render_v.mjs; mkdir -p stills/c_$M
python3 - $M <<'P'
import json,re,sys
E=json.load(open('web/tl.json')); D=E['DUR']; EV=E['ev']; T=lambda n:EV[n]['t']; TE=lambda n:EV[n]['e']
ks=[]
for m in re.finditer(r"add\('(\w+)', (.+?), '(stage|office|trailer)'",open('web/story.js').read()):
    x=m.group(2).replace('DUR','D'); d=0
    for i,c in enumerate(x):
        d+=(c=='(')-(c==')')
        if c==',' and d==0: break
    a,b=eval(x[:i]),eval(x[i+1:]); ks.append(int((a*.4+b*.6)*24))
if sys.argv[1]=='v':
    S=json.load(open('work/edl_v.json')); ks=sorted({int((a+(b-a)*f)*24) for a,b in S for f in (.15,.5,.85)}|{k for k in ks if any(a<k/24<b for a,b in S)})
for i in range(4): open(f'work/ss{i}.txt','w').write(','.join(map(str,ks[i::4])))
open('work/ss_all.txt','w').write(','.join(map(str,ks))); print(len(ks))
P
for i in 0 1 2 3; do Q="$( [ $M = v ] && echo 'theme=C&v=1' || echo 'theme=C')" node $R stills/c_$M "$(cat work/ss$i.txt)" & done; wait
