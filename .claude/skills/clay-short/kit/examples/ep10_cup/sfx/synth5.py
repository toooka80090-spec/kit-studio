import numpy as np, wave
R=48000; T=lambda d: np.arange(int(d*R))/R
def save(n,x):
    x=x/np.abs(x).max()*.7; w=wave.open(f'sfx/lib/{n}.wav','w'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(R); w.writeframes((np.repeat(x[:,None],2,1)*32767).astype(np.int16).tobytes())
b=np.zeros(int(1.6*R))
for f,t0,d,g in ((98,0,.35,.9),(73.4,.3,1.2,1.2)):
    t=T(d); x=sum(np.sin(2*np.pi*f*m*t)/m**1.1 for m in range(1,9))*np.exp(-t*(4 if d>.5 else 8))*np.minimum(1,t/.006)*g; i=int(t0*R); b[i:i+len(x)]+=x
save('dundun',b)
b=np.zeros(int(1.4*R))
for i,f in enumerate((1047,1319,1568,2093)):
    t=T(1.0); x=(np.sin(2*np.pi*f*t)+.3*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*6))*np.exp(-t*4.5); k=int(i*.09*R); b[k:k+len(x)]+=x
save('chime',b)
