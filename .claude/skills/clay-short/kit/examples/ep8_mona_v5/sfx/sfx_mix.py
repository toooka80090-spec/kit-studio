"""sfx_mix.py VOICE CUES.json SFXDIR OUT.wav [BED_DB=-6]
cue row: [name, start_s, dur_s, gain_db, fade_in_s, fade_out_s, src_in_s] -> SFXDIR/name.wav (48k stereo)
Each cue segment is level-matched (RMS -> -20 dBFS) then gain_db applied; the bed is set BED_DB LU
below the voice, ducked under the voice (sidechain) and mixed with it."""
import json, re, subprocess, sys, wave
import numpy as np
voice, cues, d, out = sys.argv[1:5]; bed_db = float(sys.argv[5]) if len(sys.argv) > 5 else -6
cues = json.load(open(cues)); tmp = out + '.bed.wav'
def seg_rms_db(p, a, du):
    w = wave.open(p); sr = w.getframerate(); w.setpos(int(a * sr))
    x = np.frombuffer(w.readframes(int(du * sr)), np.int16).astype(float) / 32768
    return 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9)
ins, fl = [], []
for i, row in enumerate(cues):
    n, t0, du, g, fi, fo = row[:6]; si = row[6] if len(row) > 6 else 0
    p = f'{d}/{n}.wav'; ins += ['-i', p]; ms = int(t0 * 1000)
    lv = -20 - seg_rms_db(p, si, du) + g
    fl.append(f'[{i}:a]atrim={si}:{si+du},asetpts=PTS-STARTPTS,'
              f'afade=t=in:d={max(fi,0.005)},afade=t=out:st={du-fo:.3f}:d={max(fo,0.005)},volume={lv:.2f}dB,adelay={ms}|{ms}[c{i}]')
fl.append(''.join(f'[c{i}]' for i in range(len(cues))) + f'amix=inputs={len(cues)}:normalize=0:duration=longest[bed]')
dur = subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',voice],capture_output=True,text=True).stdout.strip()
subprocess.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',';'.join(fl)+f';[bed]apad,atrim=0:{dur}[o]','-map','[o]',tmp],check=True)
def lufs(p):
    r = subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',p,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1])
gain = lufs(voice) + bed_db - lufs(tmp)
subprocess.run(['ffmpeg','-v','error','-y','-i',voice,'-i',tmp,'-filter_complex',
  f'[0:a]aformat=sample_rates=48000:channel_layouts=stereo,asplit[v][sc];[1:a]volume={gain:.2f}dB[b];'
  f'[b][sc]sidechaincompress=threshold=0.05:ratio=4:attack=15:release=250[bd];[v][bd]amix=inputs=2:normalize=0[o]',
  '-map','[o]',out],check=True)
print(f'bed gain {gain:+.1f} dB -> {out}')
