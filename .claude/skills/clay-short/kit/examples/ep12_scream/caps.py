import json
G=[(2.1,4.3,'والحرامي.. لا يمكن تتخيله!',1700)]
json.dump([dict(s=g[0],e=g[1],t=g[2],y=g[3],big=len(g)>4) for g in G],open('work/caps.json','w'),ensure_ascii=False)
