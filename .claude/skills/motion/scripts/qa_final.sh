#!/usr/bin/env bash
# qa_final.sh FINAL.mp4 [SIZE=1080x1920] [TARGET_LUFS=-14.5]
# Final check on the DELIVERED file (after captions/badge/CTA): size, black frames, freezes, loudness, true peak,
# and a review sheet (one frame per second) with the overlay zones outlined, to check by eye that no face is covered.
set -euo pipefail
F=$1; SIZE=${2:-1080x1920}; TL=${3:--14.5}; OUT="${F%.mp4}_qa"; mkdir -p "$OUT"; FAIL=0
say() { echo "$*" | tee -a "$OUT/qa.txt"; }; : > "$OUT/qa.txt"
WH=$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0:s=x "$F")
say "size        $WH  $([ "$WH" = "$SIZE" ] && echo OK || { echo FAIL; FAIL=1; })"
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$F"); say "duration    ${D}s"
BF=$(ffmpeg -i "$F" -vf "blackdetect=d=0.05:pic_th=0.98" -an -f null - 2>&1 | grep -oE "black_start: ?[0-9.]+" || true)
FZ=$(ffmpeg -i "$F" -vf "freezedetect=n=0.0005:d=0.4" -an -f null - 2>&1 | grep -oE "freeze_start: ?[0-9.]+" || true)
[ -z "$BF" ] && say "black       none  OK" || { say "black       FAIL $BF"; FAIL=1; }
[ -z "$FZ" ] && say "freeze      none  OK" || { say "freeze      FAIL $FZ"; FAIL=1; }
L=$(ffmpeg -hide_banner -nostats -i "$F" -af ebur128=peak=true -f null - 2>&1)
LI=$(echo "$L" | awk '/Integrated loudness/{f=1} f&&/I:/{print $2; exit}'); TP=$(echo "$L" | awk '/True peak/{f=1} f&&/Peak:/{print $2; exit}')
LOK=$(python3 -c "print('OK' if abs($LI - ($TL)) <= 0.3 and $TP <= -1.0 else 'FAIL')"); [ "$LOK" = OK ] || FAIL=1
say "loudness    ${LI} LUFS (target ${TL} ±0.3)  true peak ${TP} dBFS  $LOK"
# publishing pack: hashtags are mandatory (>=3, including #shorts and #history) - content-writing §6
PUB=${PUBLISH:-$(dirname "$F")/publish.txt}
if [ ! -f "$PUB" ]; then say "hashtags    FAIL publishing pack missing: $PUB"; FAIL=1
else
  HT=$(python3 -c "import re,sys; t=open(sys.argv[1],encoding='utf-8').read().lower(); h=sorted(set(re.findall(r'#[a-z0-9_]+',t))); ok=len(h)>=3 and '#shorts' in h and '#history' in h; print(('OK ' if ok else 'FAIL ')+' '.join(h) if h else 'FAIL none')" "$PUB")
  say "hashtags    ${HT#* }  ${HT%% *}  ($PUB)"; [ "${HT%% *}" = OK ] || FAIL=1
fi
# review sheet: 1 fps, zones: badge (top 6-16%), CTA (top 13-30%), captions (63-77%)
W=${SIZE%x*}; H=${SIZE#*x}
ffmpeg -v error -y -i "$F" -vf "fps=1,drawbox=y=ih*0.63:h=ih*0.14:w=iw:x=0:color=red@0.9:t=4,drawbox=y=ih*0.13:h=ih*0.17:w=iw:x=0:color=yellow@0.9:t=4,scale=216:-1,drawtext=text='%{pts\:hms}':x=4:y=4:fontsize=14:fontcolor=white:box=1:boxcolor=black@0.6,tile=8x5" -frames:v 1 "$OUT/faces_sheet.jpg" 2>/dev/null || true
say "faces sheet $OUT/faces_sheet.jpg  (look: no face inside the red caption band or the yellow CTA band)"
[ $FAIL = 0 ] && say "RESULT      PASS (automatic checks) - now check faces_sheet.jpg by eye" || { say "RESULT      FAIL"; exit 1; }
