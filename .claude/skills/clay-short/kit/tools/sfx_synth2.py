import numpy as np, sys, os
sys.path.insert(0, os.path.dirname(__file__))
exec(open(os.path.join(os.path.dirname(__file__),'synth.py')).read().split('# clapperboard')[0])
# counter tick-roll (fast mechanical ticks)
t=T(1.6); x=np.zeros(len(t))
for k in np.arange(0,1.55,0.035): i=int(k*SR); s=bp(N(0.012),3800,5)*np.exp(-T(0.012)/0.002); x[i:i+len(s)]+=s
save('tickroll',x)
# snore (inhale rasp + exhale whistle)
t=T(2.2); f=60+20*np.sin(2*np.pi*0.5*t); ras=bp(N(2.2),180,1.2)*(np.sin(np.pi*np.minimum(t,1.1)/1.1)**2)*(t<1.1); wh=sine(900-500*np.maximum(0,t-1.2),t)*0.25*np.exp(-np.maximum(0,t-1.2)*2)*(t>1.2)
save('snore',ras*(0.6+0.4*np.abs(np.sin(2*np.pi*28*t)))+wh)
# party popper + paper flutter
t=T(1.5); x=bp(N(1.5),1800,1)*env(t,0.0005,0.02)*2+bp(N(1.5),5500,1.5)*0.25*np.exp(-t/0.6)*(0.5+0.5*np.abs(np.sin(2*np.pi*13*t))); save('popper',x)
# phone notification ding-ding (soft)
t=T(0.9); x=np.zeros(len(t))
for k,f in [(0,1568),(0.14,2093)]: i=int(k*SR); tt=T(0.7); s=(np.sin(2*np.pi*f*tt)+0.3*np.sin(2*np.pi*2*f*tt))*np.exp(-tt/0.18); x[i:i+len(s)]+=s[:len(x)-i]
save('phoneding',x)
# dun-dun-duuun (dramatic, soft brass)
seg=[]
for f0,d in [(196,0.32),(185,0.32),(155,1.4)]:
    t=T(d); s=lp(saw(f0,t)+saw(f0*1.5,t)*0.5+saw(f0/2,t)*0.6,900)*np.minimum(1,t/0.02)*np.minimum(1,(d-t)/0.08); seg.append(s)
save('dundun',np.concatenate(seg))
# keyboard typing
t=T(1.6); x=np.zeros(len(t))
for k in np.cumsum(R.uniform(0.05,0.14,20)):
    if k>1.55: break
    i=int(k*SR); s=bp(N(0.02),R.uniform(2200,3400),3)*np.exp(-T(0.02)/0.004); x[i:i+len(s)]+=s
save('typing',x)
# chalk/marker squeak (director writes "3")
t=T(0.6); f=2400+500*np.sin(2*np.pi*4*t); save('marker',sine(f,t)*0.4*(np.abs(np.sin(2*np.pi*6*t))>0.3)+bp(N(0.6),3000,2)*0.2)
# soft lo-fi room bed (office) – gentle hum, very quiet
t=T(6); save('roomtone',bp(N(6),300,0.6)*0.3+sine(60,t)*0.05)
# owl/night crickets light (night meeting): reuse crickets lib; add soft 'hoot'
t=T(1.2); x=np.zeros(len(t))
for k in [0,0.45]: i=int(k*SR); tt=T(0.35); s=sine(420-40*tt/0.35,tt)*np.sin(np.pi*tt/0.35)**2; x[i:i+len(s)]+=s
save('hoot',x)
print('ok')
