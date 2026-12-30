import json,wave
C=[]
def c(n,t,d,g,i=0):
    w=wave.open(f'sfx/lib/{n}.wav'); L=w.getnframes()/w.getframerate()
    if L<d: print('short',n,round(L,2),d); d=round(L-.02,2)
    C.append([n,round(t,3),d,g,.02,round(min(.2,d/2.2),3),i])
for a in [('glass',.04,1.0,-1),('thud',.08,.3,-4),('whoosh',.76,.3,-8),('sting',1.3,.7,-6),('whip',1.72,.3,-9),
('slidedown',2.5,.32,-10),('bubble',2.82,.12,-6),('bubble',2.98,.12,-6),('bubble',3.14,.12,-6),('squeak',3.1,.3,-14),('slideup',3.82,.3,-10),('pop',4.05,.2,-6),
('wind',4.4,1.6,-16),('steps',4.5,1.0,-8),('steps',5.6,1.0,-8),('clank',7.52,.35,-4),('taps',7.75,1.0,-7),('creak',8.0,.4,-13),
('whip',9.12,.2,-7),('glass',9.28,1.0,-1),('thud',9.3,.3,-5),('creak',10.05,.4,-10),('sparkle',10.4,.8,-10),
('whistle',11.66,.3,-12),('steps',11.65,1.1,-6),('ticks',11.7,1.2,-9),('ding',12.75,.4,-7),
('steps',13.05,.4,-8),('thud',13.75,.3,-3),('paper',13.6,.3,-6),('dundun',14.4,.8,-7),('trombone',15.6,.55,-10),
('siren',16.5,.6,-13),('clank',16.9,.3,-9),('clank',17.5,.3,-10),('squeak',17.2,.3,-14),('kazoo',18.3,.8,-15),
('pop',19.8,.2,-5),('squeal',19.98,.3,-11),('sparkle',20.0,.6,-12),('paper',20.42,.4,-4),
('whip',21.7,.3,-9),('sting',22.74,.7,-6),('squeal',22.8,.32,-10),('slidedown',24.55,.32,-12),('thud',24.94,.3,-5),('chime',25.05,.7,-7),
('steps',25.8,.7,-6),('doorbang',26.52,.3,-2),('clank',26.68,.35,-3),('cheer',27.3,1.0,-13),('cheer',29.6,1.0,-9),('thud',29.6,.25,-3),('whoosh',29.64,.3,-9),
('snareroll',30.2,.5,-9),('pop',30.78,.25,0),('dundun',30.8,.9,-4),('fanfare',32.66,.9,-8)]: c(*a)
for f in (.1,.34,.58): c('flip',23.58+f,.18,-3)
json.dump(C,open('sfx/cues.json','w'))
