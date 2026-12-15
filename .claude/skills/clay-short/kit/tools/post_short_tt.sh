#!/usr/bin/env bash
# post_short.sh PROJECT OUTNAME CTA_START_SEC CTA_LINE "HOOK TEXT"
# Optional work/capy.json moves captions off a face at given times (see the motion skill).
# out/<OUTNAME>.mp4 (from finish) -> out/<OUTNAME>_FINAL.mp4 with captions v2 + top hook text (0-2.2s) + subscribe CTA.
set -euo pipefail
P=$1; N=$2; CS=$3; LINE=$4; HOOK=$5
cd "$P"; DUR=$(python3 -c "import json;print(json.load(open('work/phrases.json'))['duration'])")
python3 - "$HOOK" <<'PY'
import json, sys; import os; json.dump([{"s": 0.0, "e": float(os.environ.get("HOOK_DUR", 2.2)), "text": sys.argv[1], "color": [255, 214, 40]}], open('work/hook.json', 'w'))
PY
rm -rf work/caps work/cta; python3 -I ~/shorts/tools/captions_ar.py work/phrases.json work/caps work/hook.json 1080 1920 >/dev/null
FR=$(python3 -c "print(max(50, int(($DUR - $CS) * 30)))")
python3 -I ~/shorts/tools/cta_tt.py work/cta 1080 1920 --frames $FR --line "$LINE" --y 0.2 --scale 1.2 >/dev/null
if [ "${NOCTA:-0}" = 1 ]; then cd work/caps && ffmpeg -v error -y -i "../../out/$N.mp4" -f concat -safe 0 -i list.ffconcat -filter_complex "[1:v]format=rgba,fps=30[c];[0:v][c]overlay=0:0:shortest=1:format=auto,format=yuv420p[v]" -map "[v]" -map 0:a -c:v libx264 -crf 17 -preset medium -c:a copy -movflags +faststart "../../out/${N}_FINAL.mp4"; cd ../..; ffprobe -v error -show_entries format=duration -of csv=p=0 "out/${N}_FINAL.mp4"; exit 0; fi
cd work/caps && ffmpeg -v error -y -i "../../out/$N.mp4" -f concat -safe 0 -i list.ffconcat -itsoffset "$CS" -framerate 30 -i ../cta/c%04d.png \
  -filter_complex "[1:v]format=rgba,fps=30[c];[0:v][c]overlay=0:0:shortest=1:format=auto[v1];[v1][2:v]overlay=0:0:eof_action=pass,format=yuv420p[v]" \
  -map "[v]" -map 0:a -c:v libx264 -crf 17 -preset medium -c:a copy -movflags +faststart "../../out/${N}_FINAL.mp4"
cd ../..; ffprobe -v error -show_entries format=duration -of csv=p=0 "out/${N}_FINAL.mp4"
