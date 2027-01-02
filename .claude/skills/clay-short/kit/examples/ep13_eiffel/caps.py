import json
G=[(1.84,2.68,'واللي باعه..',1700),(2.74,3.42,'نصّاب!',1690,1)]
json.dump([dict(s=g[0],e=g[1],t=g[2],y=g[3],big=len(g)>4) for g in G],open('work/caps.json','w'),ensure_ascii=False)
