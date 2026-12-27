import json,wave
C=[]
def c(n,t,d,g,i=0):
    w=wave.open(f'sfx/lib/{n}.wav'); L=w.getnframes()/w.getframerate()
    if L<d: print('short',n,round(L,2),d); d=round(L-.02,2)
    C.append([n,round(t,3),d,g,.02,round(min(.2,d/2.2),3),i])
for a in [('sparkle',0.0,.45,-7),('dundun',.42,1.0,-1),('creak',.5,.4,-13),('thunder',1.24,1.2,-4),('heart',1.5,.9,-9),
('whip',2.68,.3,-10),('chime',2.78,.7,-10),('sparkle',5.25,.8,-8),('slideup',5.2,.3,-12),('whip',6.96,.3,-9),('cheer',7.05,.8,-14),
('kaching',8.24,.6,-4),('coins',8.4,.9,-9),('tension',9.5,.8,-9),('dundun',9.75,1.0,-7),('squeak',10.4,.4,-15),
('bubble',11.12,.12,-6),('bubble',11.32,.12,-6),('bubble',11.52,.12,-6),('ticks',11.4,.8,-13),
('paper',12.42,.5,-2),('crumple',12.62,.35,-5),('pop',12.99,.3,-3),('whip',13.66,.3,-10),('creak',13.76,.3,-9),('clank',14.28,.4,-3),('ding',14.4,.4,-11),
('siren',14.9,.5,-11),('trombone',15.32,.55,-9),('thud',16.04,.3,-1),('thud',16.54,.3,-1),('thud',16.97,.3,-1),('thud',17.34,.3,-1),('kaching',17.45,.6,-6),
('chug',18.5,.9,-9),('steps',19.44,.45,-7),('rustle',19.9,.45,-5),('pop',20.24,.25,-4),('sparkle',21.4,.8,-10),('chime',21.8,.7,-10),
('whistle',22.7,.5,-11),('steps',22.66,.9,-10),('thunder',22.95,.6,-12),
('squeal',23.62,.32,-6),('doorbang',23.93,.4,0),('crunch',23.95,.35,-3),('boing',24.15,.5,-9),('splash',24.86,.8,-3),('slideup',24.88,.35,-9),
('fire',25.76,1.3,-5),('splash',26.3,.5,-12),('dundun',28.1,.9,-4),('crickets',29.3,.9,-14),('pop',29.1,.2,-10),
('slidedown',31.02,.32,-8),('crack',31.33,.35,0),('thud',31.33,.3,-2)]: c(*a)
for i in range(3): c('flip',18.52+i*.3,.18,-3)
json.dump(C,open('sfx/cues.json','w'))
