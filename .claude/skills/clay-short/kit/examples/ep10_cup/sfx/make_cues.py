import json,wave
C=[]
def c(n,t,d,g,i=0):
    w=wave.open(f'sfx/lib/{n}.wav'); L=w.getnframes()/w.getframerate()
    if L<d: print('short',n,round(L,2),d); d=round(L-.02,2)
    C.append([n,round(t,3),d,g,.02,round(min(.2,d/2.2),3),i])
for a in [('rustle',0.0,.25,-6),('whoosh',.3,.35,-3),('clank',.62,.4,-6),('squeak',.8,.3,-12),('whip',1.24,.3,-9),('paper',1.33,.45,-4),('sparkle',1.55,.7,-6),('sting',2.0,.5,-9),
('whip',2.5,.3,-10),('sparkle',2.75,1.0,-13),('steps',4.6,.45,-7),('snareroll',4.65,.7,-14),('slideup',5.7,.3,-11),('boing',6.12,.35,-12),
('ticks',6.5,.4,-8),('crack',6.9,.3,-3),('clank',7.3,.4,-4),('creak',7.5,.35,-11),('steps',7.55,.8,-9),
('whip',8.38,.3,-10),('whoosh',8.5,.45,-8),('pop',9.0,.25,-3),('paper',9.05,.4,-9),('dundun',9.98,.8,-7),('kaching',10.62,.6,-5),('tension',11.4,.7,-13),
('whip',12.2,.3,-10),('squeak',12.4,.7,-15),('creak',13.0,.4,-12),('rustle',13.9,.4,-5),('pop',13.95,.25,-6),('pop',14.18,.25,-6),('crickets',14.45,.6,-13),
('whistle',15.18,.45,-6),('thud',15.38,.35,-3),('doorbang',16.2,.3,-9),('trombone',16.55,.85,-10),
('ticks',17.5,1.4,-7),('steps',19.1,1.5,-10),('whip',19.04,.3,-10),('bubble',19.6,.25,-9),('steps',20.75,1.9,-10),('whip',22.8,.35,-5),('stampede',22.85,1.1,-10),('slideup',22.9,.35,-12),
('steps',24.12,.35,-8),('rustle',24.55,.6,-7),('ding',25.24,.45,-6),('paper',25.95,.45,-4),('fanfare',26.32,1.1,-8),('sparkle',26.35,.9,-8),
('steps',27.6,.4,-9),('boing',28.05,.35,-11),('dundun',28.95,.8,-6),('clank',29.22,.4,-4),('heart',29.3,.7,-9),
('ticks',30.1,.6,-14),('ding',30.8,.5,-3),('cheer',30.85,.6,-14),('sparkle',31.55,.7,-11),('slidedown',32.0,.4,-10),('pop',32.42,.3,-3),('cheer',32.5,.95,-9),('chime',32.55,.8,-8)]: c(*a)
for i in range(7): c('flip',17.5+i*.2,.18,-3)
json.dump(C,open('sfx/cues.json','w'))
