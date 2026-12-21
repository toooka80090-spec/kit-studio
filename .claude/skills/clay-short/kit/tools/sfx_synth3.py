import numpy as np, sys, os
exec(open('/root/shorts/bts_wide/sfx/synth.py').read().split('# clapperboard')[0].replace("OUT=os.path.join(os.path.dirname(__file__),'lib')","OUT='sfx/lib'"))
t=T(0.6); save('horn', (sq(np.full(len(t),392.0),t)*0.5+sq(np.full(len(t),494.0),t)*0.5)*np.minimum(1,t/0.02)*np.minimum(1,(0.6-t)/0.05)*0.6)
t=T(2.0); f=38+10*np.minimum(1,t/0.4); x=lp(saw(f,t)+saw(f*2.01,t)*0.5,600)*(0.5+0.5*np.abs(np.sin(2*np.pi*f/4*t)))*np.minimum(1,t/0.1); save('engine',x*np.minimum(1,(2-t)/0.3))
t=T(1.2); save('brake', sine(2600+300*np.sin(2*np.pi*9*t),t)*0.35*np.exp(-t/0.6)+bp(N(1.2),3000,4)*0.2*np.exp(-t/0.5))
t=T(1.4); x=bp(N(1.4),300,1)*env(t,0.001,0.15)*2+bp(N(1.4),2500,2)*env(t,0.001,0.3)*0.8
for k in range(6): i=int((0.05+k*0.09)*SR); s=bp(N(0.1),R.uniform(2000,5000),6)*np.exp(-T(0.1)/0.03); x[i:i+len(s)]+=s
save('crash',x)
t=T(2.6); bell=sum(np.sin(2*np.pi*f*t)*np.exp(-t/d)*a for f,a,d in [(523,1,1.2),(1046,0.5,0.8),(1568,0.25,0.5),(659,0.6,1.0)]); save('chime',bell)
t=T(0.5); save('stamp', bp(N(0.5),120,1.2)*env(t,0.001,0.06)*3+bp(N(0.5),900,2)*env(t,0.0005,0.02))
print('ok')
