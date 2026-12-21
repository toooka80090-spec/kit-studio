import json
W=json.load(open('work/words.json'))
B=[0,8.20,15.70,22.00,26.02,31.82,36.30,43.54,47.26,99]
LINES=['بريطانيا وإسبانيا دخلوا|حرب تسع سنين..|والحرب لحد النهارده|متسمية على حتة صغيرة|من جسم راجل واحد',
'سنة ١٧٣١|قبطان إنجليزي|اسمه روبرت جنكينز|كان راجع بمركبه|جنب كوبا',
'خفر السواحل الإسباني|طلعوا على المركب|وقائدهم طلّع سيفه..|وقطع حتة منه',
'وقاله:|ودّيها لملكك|وقوله هيحصله زيها',
'الحكاية نامت سبع سنين..|لحد ما المعارضة|في البرلمان|جابت جنكينز يحكي بنفسه',
'والحكاوي بتقول|إنه طلّع من جيبه برطمان..|والحتة دي جوّاه',
'البلد اتجننت|والحرب اتعلنت سنة ١٧٣٩|وكمّلت لحد ١٧٤٨',
'وعشان كده اسمها|في كتب التاريخ|لحد النهارده..',
'«حرب ودن جنكينز»']
def groups(line, maxw=4, maxc=24):
    return line.split('|')
    ws=line.split(); g=[]; cur=[]
    for w in ws:
        if cur and (len(cur)>=maxw or len(' '.join(cur+[w]))>maxc): g.append(cur); cur=[]
        cur.append(w)
        if w.endswith('..') or w.endswith(':'): g.append(cur); cur=[]
    if cur: g.append(cur)
    return [' '.join(x) for x in g]
caps=[]
for li,line in enumerate(LINES):
    ww=[x for x in W if B[li]<=x['s']<B[li+1]]
    if not ww: continue
    lens=[max(1,len(x['w'])) for x in ww]; tot=sum(lens); cum=[0]
    for L in lens: cum.append(cum[-1]+L)
    gs=groups(line); glen=[len(g.replace(' ','').replace('١٧٣١','الفسبعميةواحد').replace('١٧٣٩','الفسبعميةتسعة').replace('١٧٤٨','الفسبعميةتمانية')) for g in gs]; gt=sum(glen); acc=0
    for g,gl in zip(gs,glen):
        f0=acc/gt; f1=(acc+gl)/gt; acc+=gl
        i0=max(k for k in range(len(ww)) if cum[k]/tot<=f0+1e-6); i1=min(k for k in range(1,len(ww)+1) if cum[k]/tot>=f1-1e-6)-1
        caps.append({'t':g,'s':ww[i0]['s'],'e':ww[i1]['e'],'big':li==8})
for k in range(len(caps)-1):
    caps[k]['e']=min(max(caps[k]['e'],caps[k]['s']+0.35), caps[k+1]['s'])  # never overlap / never run ahead
json.dump(caps,open('work/caps.json','w'),ensure_ascii=False)
for c in caps: print(f"{c['s']:6.2f}-{c['e']:6.2f}  {c['t']}")
