# python3 transcribe_ar.py file1 [file2 ...]  -> prints segments + word timings (Arabic)
import sys, subprocess, numpy as np, os
os.environ.setdefault('HF_HUB_DISABLE_XET', '1')
from faster_whisper import WhisperModel
m = WhisperModel('medium', device='cpu', compute_type='int8')
for f in sys.argv[1:]:
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout
    a = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
    segs, _ = m.transcribe(a, language='ar', word_timestamps=True, vad_filter=False, beam_size=5)
    print('==', f)
    for s in segs: print(f'  [{s.start:.2f}-{s.end:.2f}]', s.text.strip(), '|', ' '.join(f'{w.word.strip()}@{w.start:.2f}' for w in s.words))
