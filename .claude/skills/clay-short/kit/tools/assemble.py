"""assemble.py EDL.json SHOTS.json CLIPDIR OUT.mp4 [END_SEC]
EDL rows: [clip_name, timeline_start_sec, clip_in_sec]. Each shot lasts until the next shot's start (or END/last shots.json end).
Scales every clip to 1080x1920 (lanczos, cover-crop), 30 fps, direct cuts. Video only."""
import json, subprocess, sys
edl = json.load(open(sys.argv[1])); shots = json.load(open(sys.argv[2])); cd = sys.argv[3]; out = sys.argv[4]
end = float(sys.argv[5]) if len(sys.argv) > 5 else shots[-1][1]
ins, fl = [], []
for i, (name, t0, cin) in enumerate(edl):
    t1 = edl[i + 1][1] if i + 1 < len(edl) else end; d = t1 - t0
    ins += ['-ss', f'{cin:.3f}', '-t', f'{d + 0.2:.3f}', '-i', f'{cd}/{name}.mp4']
    fl.append(f'[{i}:v]fps=30,scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920,setsar=1,trim=duration={d:.4f},setpts=PTS-STARTPTS[v{i}]')
fl.append(''.join(f'[v{i}]' for i in range(len(edl))) + f'concat=n={len(edl)}:v=1:a=0,format=yuv420p[v]')
subprocess.run(['ffmpeg', '-v', 'error', '-y', *ins, '-filter_complex', ';'.join(fl), '-map', '[v]', '-c:v', 'libx264', '-crf', '17', '-preset', 'medium', out], check=True)
print('wrote', out)
