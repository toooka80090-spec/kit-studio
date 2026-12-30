import json,wave
C=[]
def c(n,t,d,g,i=0):
    w=wave.open(f'sfx/lib/{n}.wav'); L=w.getnframes()/w.getframerate()
    if L<d: print('short',n,round(L,2),d); d=round(L-.02,2)
    C.append([n,round(t,3),d,g,.02,round(min(.2,d/2.2),3),i])
for a in [('glass',.04,1.0,-1),('thud',.08,.3,-4),('whoosh',.76,.3,-8),('sting',1.3,.7,-6),('whip',1.72,.3,-9),
('slidedown',2.5,.32,-10),('bubble',2.82,.12,-6),('bubble',2.98,.12,-6),('bubble',3.14,.12,-6),('squeak',3.1,.3,-14),('slideup',3.82,.3,-10),('pop',4.05,.2,-6)]: c(*a)
json.dump(C,open('sfx/cues.json','w'))
