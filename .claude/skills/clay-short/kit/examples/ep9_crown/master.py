import subprocess,re
def L(p): return float(re.findall(r'I:\s+(-?[\d.]+) LUFS',subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',p,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr)[-1])
g=-14.6-L('work/mix.wav')
for _ in range(4):
    subprocess.run(['ffmpeg','-v','error','-y','-i','work/mix.wav','-af',f'volume={g:.2f}dB,alimiter=limit=0.84:attack=3:release=60:level=disabled','-ar','48000','work/mix_m.wav'],check=True)
    l=L('work/mix_m.wav'); print(g,l)
    if abs(l+14.6)<.12: break
    g+=-14.6-l
