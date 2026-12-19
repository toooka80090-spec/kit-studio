# condensed 9:16 cut: EDL from events -> frames_v (rendered for those ranges), caption remap, YT + TikTok outputs
import json, subprocess, os, sys
E=json.load(open('web/tl.json')); DUR=E['DUR']; E=E['ev']; T=lambda n:E[n]['t']; TE=lambda n:E[n]['e']
EDL=[[0,3.2],[T('d1')-0.2,TE('d1')+0.12],[T('d3')-0.1,TE('d3')+0.1],[T('d8')-0.12,T('d9')-0.49],[T('d10')-0.13,TE('b5')+0.15],[T('d13')-0.1,TE('n4')+0.15],
     [T('e2_4')-0.3,TE('e2_4')+0.1],[T('chant2'),T('chant2')+2.1],[T('d16')-0.1,TE('alf')+0.12],[T('b9')-0.16,TE('b9')+0.2],[T('count')-0.16,DUR]]
EDL=[[round(a,3),round(b,3)] for a,b in EDL]
if sys.argv[1:]==['frames']:
    print(','.join(f'{int(a*24)}-{min(int(round(DUR*24))-1,int(b*24)+1)}' for a,b in EDL)); sys.exit()
json.dump(EDL,open('work/edl_v.json','w'))
tot=sum(b-a for a,b in EDL); print('vertical length',round(tot,2))
def remap(a,b):
    out=[]; o=0
    for x,y in EDL:
        s,e=max(a,x),min(b,y)
        if e-s>0.25: out.append((o+s-x,o+e-x))
        o+=y-x
    return out
O=json.load(open('work/ovv/ov_src.json')); caps=[]
for n,a,b in O['caps']:
    for s,e in remap(a,b): caps.append((n,round(s,2),round(e,2)))
json.dump({'caps':caps,'tags':[('hk',0.0,2.6)],'cards':[],'DUR':tot},open('work/ovv/ov.json','w'))
