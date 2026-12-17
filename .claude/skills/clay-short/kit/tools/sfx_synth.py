# synthesized comedy SFX -> sfx/lib/*.ogg (48 kHz mono)
import numpy as np, subprocess, os
SR=48000; R=np.random.default_rng(7); OUT=os.path.join(os.path.dirname(__file__),'lib')
def T(d): return np.arange(int(SR*d))/SR
def env(t,a,d): return np.minimum(1,t/max(a,1e-4))*np.exp(-t/d)
def lp(x,f):
    a=np.broadcast_to(np.exp(-2*np.pi*np.asarray(f,float)/SR),x.shape); y=np.zeros_like(x); s=0.
    for i,v in enumerate(x): s=a[i]*s+(1-a[i])*v; y[i]=s
    return y
def bp(x,f,q=5):  # biquad bandpass
    w=2*np.pi*f/SR; al=np.sin(w)/(2*q); b0,b2=al,-al; a0,a1,a2=1+al,-2*np.cos(w),1-al
    y=np.zeros_like(x); x1=x2=y1=y2=0.
    for i,v in enumerate(x):
        o=(b0*v+b2*x2-a1*y1-a2*y2)/a0; x2,x1=x1,v; y2,y1=y1,o; y[i]=o
    return y
def saw(f,t): ph=np.cumsum(np.broadcast_to(f,t.shape))/SR; return 2*(ph%1)-1
def sq(f,t): ph=np.cumsum(np.broadcast_to(f,t.shape))/SR; return np.sign(np.sin(2*np.pi*ph))
def sine(f,t): ph=np.cumsum(np.broadcast_to(f,t.shape))/SR; return np.sin(2*np.pi*ph)
def save(n,x):
    x=x/ (np.max(np.abs(x))+1e-9)*0.9
    p=f'/tmp/_s_{n}.wav'; import wave
    w=wave.open(p,'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*32767).astype(np.int16).tobytes()); w.close()
    subprocess.run(['ffmpeg','-v','error','-y','-i',p,'-c:a','libvorbis','-q:a','6',f'{OUT}/{n}.ogg']); os.remove(p)
N=lambda d: R.standard_normal(int(SR*d))
# clapperboard: two wood slaps 20 ms apart
t=T(0.35); c=N(0.35)*env(t,0.0005,0.012); c=bp(c,1900,2)+bp(c,700,3)*0.6; c2=np.roll(c,int(0.018*SR))*0.5; save('clapper',c+c2)
# studio light clunk + hum
t=T(1.6); x=bp(N(1.6),120,4)*env(t,0.001,0.05)*3+bp(N(1.6),3200,6)*env(t,0.0005,0.01)+ (sine(100,t)+0.5*sine(200,t)+0.25*sine(300,t))*0.12*np.minimum(1,t/0.05)*np.exp(-t/0.9); save('lightclunk',x)
# record scratch
t=T(0.6); f=900+700*np.sin(2*np.pi*3.2*t); x=bp(N(0.6),1,1)*0; x=np.concatenate([bp(N(0.3),1200,2)*np.linspace(1,0.2,int(SR*0.3)), bp(N(0.3),600,2)*np.linspace(0.8,0,int(SR*0.3))]); x+=saw(f,t)*0.15*np.exp(-t/0.3); save('scratch',x)
# sad trombone wah-wah-wah-waaah
notes=[(311,0.38),(294,0.38),(277,0.38),(262,1.4)]; seg=[]
for i,(f0,d) in enumerate(notes):
    t=T(d); vib=1+0.012*np.sin(2*np.pi*(5.5 if i==3 else 0)*t)*np.minimum(1,t/0.3)
    s=saw(f0*vib,t); wah=0.35+0.65*(0.5-0.5*np.cos(2*np.pi*min(1/d,2.6)*t)); s=lp(s,500+1800*wah)*np.minimum(1,t/0.03)*np.minimum(1,(d-t)/0.06); seg.append(s)
save('trombone',np.concatenate(seg))
# slide whistle up / down
for n,(a,b) in {'slideup':(500,1700),'slidedown':(1700,450)}.items():
    t=T(0.55); f=a+(b-a)*(t/0.55)**1.4; save(n,sine(f*(1+0.01*np.sin(2*np.pi*7*t)),t)*np.minimum(1,t/0.02)*np.minimum(1,(0.55-t)/0.04)+bp(N(0.55),2500,3)*0.03)
# angry kettle whistle
t=T(1.5); f=1900+500*np.minimum(1,t/1.0); x=sine(f,t)*np.minimum(1,t/0.6)*0.8+bp(N(1.5),3000,1.5)*0.25*np.minimum(1,t/0.3); save('kettle',x*np.minimum(1,(1.5-t)/0.1))
# whip pan whoosh
t=T(0.45); fs=np.linspace(400,4000,len(t)); x=N(0.45); y=np.zeros_like(x)
for k in range(0,len(t),480): y[k:k+480]=bp(x[k:k+480],fs[k],1.5)
save('whip',y*np.sin(np.pi*t/0.45)**2)
# ka-ching
t=T(1.2); bell=sum(np.sin(2*np.pi*f*t)*np.exp(-t/dd)*a for f,a,dd in [(2093,1,0.5),(2637,0.7,0.4),(3136,0.5,0.35),(4186,0.3,0.25)]); dr=bp(N(1.2),800,2)*env(t,0.001,0.04)*1.5; save('kaching',np.concatenate([dr[:int(0.08*SR)],np.zeros(1)])[:len(t)] if False else dr+np.roll(bell,int(0.09*SR))*np.r_[np.zeros(int(0.09*SR)),np.ones(len(t)-int(0.09*SR))])
# calculator beeps (5 quick)
x=np.concatenate([np.r_[sq(np.full(int(0.05*SR),2400),T(0.05))*0.4,np.zeros(int(0.06*SR))] for _ in range(6)]); save('calc',x)
# rolling metal shutter (rattle)
t=T(1.4); x=np.zeros(len(t))
for k in np.arange(0,1.4,0.045): i=int(k*SR); n=min(len(t)-i,2400); x[i:i+n]+=bp(N(n/SR),2200+R.random()*800,8)*np.exp(-np.arange(n)/SR/0.012)
x+=bp(N(1.4),180,2)*0.4; save('shutter',x*np.minimum(1,(1.4-t)/0.1))
# rimshot ba-dum-tss
def drum(f,d,a=1): t=T(d); return sine(f*np.exp(-t*8),t)*np.exp(-t/0.12)*a+bp(N(d),180,1)*np.exp(-t/0.04)*0.4*a
t=T(1.3); x=np.zeros(len(t)); s1=drum(200,0.3); x[:len(s1)]+=s1; i=int(0.16*SR); s2=drum(140,0.4); x[i:i+len(s2)]+=s2
i=int(0.36*SR); ct=T(0.9); cy=bp(N(0.9),7000,0.8)*np.exp(-ct/0.35)*0.8+bp(N(0.9),1200,4)*np.exp(-ct/0.05)*0.6; x[i:i+len(cy)]+=cy; save('rimshot',x)
# egg crack
t=T(0.3); x=np.zeros(len(t))
for k in [0,0.03,0.07,0.1]: i=int(k*SR); s=bp(N(0.05),3500,4)*np.exp(-T(0.05)/0.006); x[i:i+len(s)]+=s
save('eggcrack',x)
# lighter flick + flame
t=T(0.9); x=bp(N(0.9),5000,3)*env(t,0.0005,0.01)*2+bp(N(0.9),900,0.7)*0.25*np.minimum(1,np.maximum(0,t-0.08)/0.05)*np.exp(-np.maximum(0,t-0.3)/0.3); save('lighter',x)
# glug glug (drinking)
t=T(1.2); x=np.zeros(len(t))
for k in np.arange(0.0,1.1,0.18): i=int(k*SR); tt=T(0.12); s=sine(220+600*tt/0.12,tt)*np.sin(np.pi*tt/0.12)+bp(N(0.12),400,3)*0.3; x[i:i+len(s)]+=s
save('glug',x)
# gulp / crunch (bear eats cigarette)
t=T(0.5); x=bp(N(0.5),1500,1)*np.abs(np.sin(2*np.pi*9*t))**3*np.exp(-t/0.3); save('crunch',x)
# door bang
t=T(0.8); x=bp(N(0.8),90,1.5)*env(t,0.001,0.12)*3+bp(N(0.8),700,3)*env(t,0.0005,0.05); save('doorbang',x)
# stampede of small paws
t=T(3.0); x=np.zeros(len(t)); 
for k in R.uniform(0,2.95,260): i=int(k*SR); s=bp(N(0.03),R.uniform(500,1400),3)*np.exp(-T(0.03)/0.006)*R.uniform(0.3,1); x[i:i+len(s)]+=s
save('stampede',x*np.minimum(1,t/0.3))
# tumbleweed rustle (dry)
t=T(2.4); x=bp(N(2.4),2500,1.2)*(0.4+0.6*np.abs(np.sin(2*np.pi*2.2*t)))*0.6; save('rustle',x*np.minimum(1,t/0.2)*np.minimum(1,(2.4-t)/0.4))
# dramatic sting (orchestral hit-ish)
t=T(1.6); x=sum(saw(f,t)*0.25 for f in [98,147,196,233,294])*np.exp(-t/0.5)+drum(60,1.6,2); x=lp(x,2500); save('sting',x)
# tiny "pop" bubble
t=T(0.12); save('bubble',sine(600+2000*t/0.12,t)*np.sin(np.pi*t/0.12))
# cartoon zip-out (vanish) 
t=T(0.35); save('zip',sine(2000-1700*(t/0.35),t)*np.exp(-t/0.2)+sine(4000-3400*(t/0.35),t)*0.3*np.exp(-t/0.15))
# kazoo "huh?" 
t=T(0.6); f=220*(1+0.3*np.minimum(1,t/0.4)); x=lp(saw(f,t)+bp(N(0.6),900,4)*0.3,1800)*np.minimum(1,t/0.03)*np.minimum(1,(0.6-t)/0.05); save('kazoo',x)
print('ok')
