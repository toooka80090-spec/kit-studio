import numpy as np, wave
R=48000; rng=np.random.default_rng(8); T=lambda d: np.arange(int(d*R))/R
def save(n,x):
    x=x/np.abs(x).max()*.7; w=wave.open(f'sfx/lib/{n}.wav','w'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(R); w.writeframes((np.repeat(x[:,None],2,1)*32767).astype(np.int16).tobytes())
def at(b,x,t): i=int(t*R); n=min(len(x),len(b)-i); b[i:i+n]+=x[:n]
def lp(x,k): return np.convolve(x,np.ones(k)/k,'same')
def hit(f,d,q): t=T(d); return sum(np.sin(2*np.pi*f*m*t)*np.exp(-t*q*(1+.4*i))/(i+1) for i,m in enumerate((1,2.76,5.4,8.9)))
b=np.zeros(int(1.8*R)); 
for i in range(5): at(b,hit(620,.2,38)+lp(rng.normal(size=int(.2*R)),6)*np.exp(-T(.2)*70),i*np.pi/9+.05)
save('taps',b)
t=T(1.0); save('squeak',np.sin(2*np.pi*np.cumsum(1500+500*np.sin(2*np.pi*4.2*t))/R)*np.abs(np.sin(2*np.pi*4.2*t))**2*(1+.3*rng.normal(size=len(t))))
save('clank',np.pad(hit(210,1.1,5)+hit(337,1.1,7)*.8,(0,4800))+np.pad(lp(rng.normal(size=int(.1*R)),12)*np.exp(-T(.1)*40)*3,(0,int(1.1*R)+4800-int(.1*R))))
b=np.zeros(int(3.3*R)); th=lambda f:np.sin(2*np.pi*f*T(.2))*np.exp(-T(.2)*22)+.35*np.sin(2*np.pi*f*3*T(.2))*np.exp(-T(.2)*40)
for i in range(6): at(b,th(68),i*.52); at(b,th(58)*.7,i*.52+.17)
save('heart',b)
b=np.zeros(int(.6*R))
for i in range(7): at(b,np.diff(rng.normal(size=int(.03*R)+1))*np.exp(-T(.03)*90),i*.02+.05*(i>4))
save('flip',b)
t=T(1.1); tone=lambda f:np.sin(2*np.pi*f*t+.03*np.sin(2*np.pi*6*t)*8)
save('sparkle',sum(np.concatenate([np.zeros(int(i*.06*R)),(np.sin(2*np.pi*f*t)*np.exp(-t*7))])[:len(t)] for i,f in enumerate((1568,1976,2349,3136))))
