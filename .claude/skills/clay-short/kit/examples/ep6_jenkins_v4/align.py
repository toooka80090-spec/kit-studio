import json, re, difflib
W=json.load(open('work/words.json'))
exec(open('caps.py').read().split("def groups")[0].split("W=json.load")[1].split('\n',1)[1])  # loads B, LINES
def norm(w):
    w=re.sub(r'[\u064B-\u0652«»:.!؟?،,]','',w); w=w.translate(str.maketrans('٠١٢٣٤٥٦٧٨٩','0123456789'))
    w=re.sub('[إأآ]','ا',w).replace('ة','ه').replace('ى','ي'); return w
sw=[]; gid=[]
for li,line in enumerate(LINES):
    for gi,g in enumerate(line.split('|')):
        for w in g.split(): sw.append(norm(w)); gid.append((li,gi,g))
ww=[norm(x['w']) for x in W]
sm=difflib.SequenceMatcher(None, sw, ww, autojunk=False)
T=[None]*len(sw)
for a,b,n in sm.get_matching_blocks():
    for k in range(n): T[a+k]=(W[b+k]['s'],W[b+k]['e'])
for op,i1,i2,j1,j2 in sm.get_opcodes():
    if op in ('replace',) and i2>i1 and j2>j1:
        s0,e0=W[j1]['s'],W[j2-1]['e']
        for k in range(i1,i2): f0=(k-i1)/(i2-i1); f1=(k-i1+1)/(i2-i1); T[k]=(s0+(e0-s0)*f0, s0+(e0-s0)*f1)
# interpolate any remaining gaps
for k in range(len(T)):
    if T[k] is None:
        p=next((T[j] for j in range(k-1,-1,-1) if T[j]),(0,0)); n=next((T[j] for j in range(k+1,len(T)) if T[j]),(p[1]+0.3,p[1]+0.3))
        T[k]=(p[1],max(p[1]+0.1,n[0]))
caps=[]; cur=None
for k,(li,gi,g) in enumerate(gid):
    if cur and cur['key']==(li,gi): cur['e']=T[k][1]
    else:
        cur={'key':(li,gi),'t':g,'s':T[k][0],'e':T[k][1],'big':li==8}; caps.append(cur)
for k in range(len(caps)-1): caps[k]['e']=min(max(caps[k]['e'],caps[k]['s']+0.4), caps[k+1]['s'])
for c in caps: c.pop('key'); c['s']=round(c['s'],2); c['e']=round(c['e'],2)
json.dump(caps,open('work/caps.json','w'),ensure_ascii=False)
for c in caps: print(f"{c['s']:6.2f}-{c['e']:6.2f}  {c['t']}")
