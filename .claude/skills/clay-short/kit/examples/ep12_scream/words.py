import os,json,subprocess,numpy as np
os.environ['HF_HUB_DISABLE_XET']='1'
from faster_whisper import WhisperModel
raw=subprocess.run(['ffmpeg','-v','error','-i','voice.wav','-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout
a=np.frombuffer(raw,np.int16).astype(np.float32)/32768
segs,_=WhisperModel('medium',device='cpu',compute_type='int8').transcribe(a,language='ar',word_timestamps=True,beam_size=5)
W=[]
for s in segs:
    print(f'[{s.start:.2f}-{s.end:.2f}]',s.text)
    for w in s.words: W.append({'w':w.word.strip(),'s':w.start,'e':w.end})
h=160; e=20*np.log10(np.array([np.sqrt((a[i:i+h]**2).mean())+1e-9 for i in range(0,len(a)-h,h)])); thr=e.max()-34
for w in W:
    i=int(w['s']*100); j=int(w['e']*100)
    while i<j and i<len(e) and e[i]<thr: i+=1
    w['s']=round(i/100,2)
json.dump(W,open('work/words.json','w'),ensure_ascii=False); print(' '.join(f"{w['w']}@{w['s']}" for w in W))
n=int(len(a)/16000*24)+2; E=[float(np.sqrt((a[int(k*16000/24):int((k+1)*16000/24)]**2).mean())) if int(k*16000/24)<len(a) else 0 for k in range(n)]; m=np.percentile(E,92)
json.dump({'NARR':{'at':0,'e':[round(min(1.2,v/m),3) for v in E]}},open('web/env.json','w'))
