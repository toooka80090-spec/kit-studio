import json,wave
C=[]
def c(n,t,d,g,i=0):
    w=wave.open(f'sfx/lib/{n}.wav'); L=w.getnframes()/w.getframerate()
    if L<d: print('short',n,round(L,2),d); d=round(L-.02,2)
    C.append([n,round(t,3),d,g,.02,round(min(.2,d/2.2),3),i])
for a in [('whoosh',.14,.3,-7),('thud',.41,.3,-1),('kaching',.44,.8,-5),('boing',1.28,.4,-12),('sting',1.34,.6,-10),('whip',1.8,.2,-9),('tension',1.9,.8,-14),
('pop',2.76,.2,-3),('dundun',2.78,.7,-7),('paper',2.85,.4,-8),('ding',3.1,.3,-6)]: c(*a)
json.dump(C,open('sfx/cues.json','w'))
