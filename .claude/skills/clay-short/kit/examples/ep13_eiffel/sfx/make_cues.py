import json,wave
C=[]
def c(n,t,d,g,i=0):
    w=wave.open(f'sfx/lib/{n}.wav'); L=w.getnframes()/w.getframerate()
    if L<d: print('short',n,round(L,2),d); d=round(L-.02,2)
    C.append([n,round(t,3),d,g,.02,round(min(.2,d/2.2),3),i])
for a in [('whoosh',.14,.3,-7),('thud',.41,.3,-1),('kaching',.44,.8,-5),('boing',1.28,.4,-12),('sting',1.34,.6,-10),('whip',1.8,.2,-9),('tension',1.9,.8,-14),
('pop',2.76,.2,-3),('dundun',2.78,.7,-7),('paper',2.85,.4,-8),('ding',3.1,.3,-6),
('creak',3.6,.5,-10),('squeak',4.3,.3,-13),('paper',4.78,.4,-5),('coins',5.0,.8,-9),('slidedown',5.9,.32,-11),
('calc',7.0,.5,-15),('ding',8.34,.4,-4),('kaching',8.4,.7,-6),('zip',9.97,.3,-4),('chime',10.37,.6,-8),
('bell',11.1,.5,-10),('pop',11.16,.15,-6),('pop',11.3,.15,-6),('pop',11.44,.15,-6),('sparkle',12.0,.8,-11),
('taps',13.1,.5,-9),('crumple',14.98,.3,-6),('clank',15.05,.35,-3),('tension',15.7,1.2,-13),('shh',16.35,.4,-9),
('ding',17.94,.4,-6),('boing',17.96,.4,-10),('thud',18.95,.25,-4),('coins',19.0,.6,-6),('slidedown',19.57,.3,-10),('kaching',19.88,.6,-4),
('chug',20.5,1.2,-9),('chug',21.7,1.1,-9),('whistle',20.6,.4,-9),('pop',21.82,.2,-5),
('paper',23.0,.4,-8),('heart',23.3,.8,-7),('flip',24.24,.18,-3),('crickets',24.45,.6,-7),
('steps',25.08,.7,-8),('kettle',26.1,.6,-14),('trombone',26.55,.6,-9),
('whistle',27.25,.35,-14),('slideup',27.74,.3,-8),('dundun',27.95,.7,-7),
('whoosh',29.4,.3,-8),('thud',29.64,.3,-1),('kaching',29.68,.6,-6),('snareroll',30.3,.55,-9),('thud',30.92,.25,0),('sting',30.94,.35,-5)]: c(*a)
json.dump(C,open('sfx/cues.json','w'))
