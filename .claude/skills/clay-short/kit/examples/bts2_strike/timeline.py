import json, wave, numpy as np
FK={'NARR':'راوي','DIR':'مخرج','EMU1':'ايمو1','EMU2':'ايمو2','BEAR':'دب','SELLER':'كتب','BAKER':'حلويات','NAP':'نابليون'}
def dur(sp,k):
    w=wave.open(f'work/lines/{FK[sp]}_{k}.wav'); return w.getnframes()/w.getframerate()
CH=lambda ks: [('EMU1',ks[0]),('EMU2',ks[1]),('BEAR',ks[2]),('SELLER',ks[3]),('BAKER',ks[4]),('NAP',ks[5])]
# (id, [(speaker,line)...] simultaneous, gap_after, offset_into_prev (negative overlap))
SEQ=[('chant',CH([1,1,1,1,1,1]),-1.0),('narr',[('NARR',1)],0.9),
 ('rewind',[],1.0),
 ('d1',[('DIR',1)],0.6),('d2',[('DIR',2)],0.45),('d3',[('DIR',3)],0.5),('d4',[('DIR',4)],0.9),
 ('d5',[('DIR',5)],1.3),('e1_2',[('EMU1',2)],0.3),('e2_2',[('EMU2',2)],0.35),('b2',[('BEAR',2)],0.35),('s2',[('SELLER',2)],0.35),('k2',[('BAKER',2)],0.35),('n2',[('NAP',2)],0.7),
 ('d6',[('DIR',6)],0.3),('d7',[('DIR',7)],0.45),('e1_3',[('EMU1',3)],0.3),('b3',[('BEAR',3)],0.3),('s3',[('SELLER',3)],0.55),('d8',[('DIR',8)],0.25),
 ('three',CH([4,3,4,4,3,3]),1.1),
 ('d9',[('DIR',9)],0.2),('e1_5',[('EMU1',5)],0.5),('d10',[('DIR',10)],1.2),('b5',[('BEAR',5)],0.5),('d11',[('DIR',11)],0.2),('s5',[('SELLER',5)],0.1),('d12',[('DIR',12)],0.5),
 ('k4',[('BAKER',4)],0.5),('d13',[('DIR',13)],0.2),('n4',[('NAP',4)],1.2),
 ('s6',[('SELLER',6)],0.45),('b6',[('BEAR',6)],0.45),('k5',[('BAKER',5)],0.3),('n5',[('NAP',5)],0.35),('e1_6',[('EMU1',6)],0.2),('e2_4',[('EMU2',4)],1.1),
 ('chant2',CH([1,1,1,1,1,1]),-0.6),('d14',[('DIR',14)],0.4),('b7',[('BEAR',7)],0.5),('d15',[('DIR',15)],0.3),('d16',[('DIR',16)],0.3),
 ('alf',CH([7,5,8,7,6,6]),1.1),
 ('e1_8',[('EMU1',8)],0.2),('e2_6',[('EMU2',6)],0.6),('b9',[('BEAR',9)],0.6),('s8',[('SELLER',8)],0.6),('k7',[('BAKER',7)],0.6),('n7',[('NAP',7)],0.4),
 ('count',[],2.6),('hey',[('EMU1',9),('EMU2',7),('BEAR',10),('SELLER',9),('BAKER',8),('NAP',8)],2.0),('drop',[],0.8),
 ('d17',[('DIR',17)],2.4),('n9',[('NAP',9)],0.25)]
t=0.0; ev={}; SR=48000; clips=[]
for name,items,gap in SEQ:
    d=max([dur(sp,k) for sp,k in items], default=0)
    if name=='rewind': d=0.0
    ev[name]={'t':round(t,3),'e':round(t+d,3),'items':items}
    for sp,k in items: clips.append((t,sp,k))
    t=t+d+gap if gap>=0 else t+d+gap
DUR=round(t,2); print('DUR',DUR)
mix=np.zeros(int((DUR+0.5)*SR)); envs={sp:np.zeros(int((DUR+0.5)*24)+2) for sp in FK}
for t0,sp,k in clips:
    w=wave.open(f'work/lines/{FK[sp]}_{k}.wav'); x=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768
    g = 0.55 if len([c for c in clips if abs(c[0]-t0)<0.01])>1 else 1.0  # chorus lines quieter each
    i=int(t0*SR); mix[i:i+len(x)]+=x[:len(mix)-i]*g
    fr=SR//24; e=np.array([np.sqrt(np.mean(x[q:q+fr]**2)) for q in range(0,len(x)-fr,fr)]); e=np.clip(e/(np.percentile(e,95)+1e-9),0,1.2)
    j=int(round(t0*24)); envs[sp][j:j+len(e)]=np.maximum(envs[sp][j:j+len(e)],e[:len(envs[sp])-j])
mix=mix[:int(DUR*SR)]; mix=np.clip(mix,-1,1)
w=wave.open('voice.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype(np.int16).tobytes()); w.close()
json.dump({sp:{'at':0,'e':[round(float(v),3) for v in envs[sp]]} for sp in FK},open('web/env.json','w'))
json.dump({'DUR':DUR,'ev':{k:{'t':v['t'],'e':v['e']} for k,v in ev.items()}},open('web/tl.json','w'))
for k,v in ev.items(): print(k,v['t'],v['e'])
