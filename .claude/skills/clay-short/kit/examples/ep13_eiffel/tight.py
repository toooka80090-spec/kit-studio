import re,subprocess,json
r=subprocess.run(['ffmpeg','-hide_banner','-i','in.wav','-af','silencedetect=noise=-38dB:d=0.25','-f','null','-'],capture_output=True,text=True).stderr
st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',r)]; en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',r)]
D=34.90; keep=[]; a=0.0
import numpy as np
raw=subprocess.run(['ffmpeg','-v','error','-i','in.wav','-ac','1','-ar','48000','-f','s16le','-'],capture_output=True).stdout
x=np.frombuffer(raw,np.int16)/32768.; e=np.array([np.sqrt((x[i:i+480]**2).mean())+1e-9 for i in range(0,len(x)-480,480)]); db=20*np.log10(e); v=np.where(db>db.max()-38)[0]
a=max(0,v[0]*.01-.03); end=min(D,v[-1]*.01+.10)
GASP=(1.44,1.96); keep=[(a,1.40),(*GASP,),]; a=2.24   # quiet gasp in the hook, lifted on its own
for s,f in zip(st,en):
    if s<a+.1 or f>end: continue
    gap=.20
    if f-s>gap: keep.append((a,s+gap*.6)); a=f-gap*.4
keep.append((a,end)); print(len(keep),'segments', round(sum(b-a for a,b in keep),2)); G=[11 if (a,b)==GASP else 0 for a,b in keep]
fc=''.join(f'[0:a]atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS,volume={G[i]}dB,afade=t=in:d=0.008,afade=t=out:st={b-a-.008:.3f}:d=0.008[a{i}];' for i,(a,b) in enumerate(keep))+''.join(f'[a{i}]' for i in range(len(keep)))+f'concat=n={len(keep)}:v=0:a=1,afftdn=nr=10:nf=-60,highpass=f=75,equalizer=f=3500:t=q:w=1.2:g=2,acompressor=threshold=-20dB:ratio=2:attack=8:release=120,loudnorm=I=-18:TP=-2:LRA=7,aresample=48000[o]'
subprocess.run(['ffmpeg','-v','error','-y','-i','in.wav','-filter_complex',fc,'-map','[o]','voice.wav'],check=True)
subprocess.run('ffmpeg -v error -y -i voice.wav -b:a 192k voice.mp3',shell=True,check=True)
