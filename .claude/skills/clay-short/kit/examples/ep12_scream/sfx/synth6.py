# glass shatter: noise crack + many inharmonic tinkles
import numpy as np, wave
R=48000; n=int(R*1.1); t=np.arange(n)/R; g=np.random.default_rng(7)
x=g.normal(0,1,n)*np.exp(-t*28)*.9; hp=np.diff(x,prepend=0)*.9+x*.35
for i in range(70):
    s=0 if i<16 else g.exponential(.16); f=g.uniform(2200,9500); d=g.uniform(14,45); k=t>=s
    hp+=np.where(k,np.sin(2*np.pi*f*(t-s))*np.exp(-(t-s)*d)*g.uniform(.06,.3),0)
hp/=np.abs(hp).max(); y=(np.stack([hp,np.roll(hp,90)],1)*.9*32767).astype(np.int16)
w=wave.open('sfx/lib/glass.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(R); w.writeframes(y.tobytes())
