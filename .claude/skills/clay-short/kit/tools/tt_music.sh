#!/usr/bin/env bash
# tt_music.sh PROJECT MUSIC.wav DUR  -> PROJECT/work/mix_tt.wav (voice+sfx mix + trend song, ducked under the voice, -14.5 LUFS)
# Song sits ~20 dB under the narrator while he speaks and ~12 dB under in pauses (sidechain on voice.wav).
set -euo pipefail
P=$1; M=$2; DUR=$3; cd "$P"
MI=$(ffmpeg -hide_banner -nostats -i "$M" -af ebur128 -f null - 2>&1 | grep -E "^\s+I:" | tail -1 | awk '{print $2}')
MG=$(python3 -c "print(-24.5-($MI))"); FO=$(python3 -c "print(max(0,$DUR-1.75))")
ffmpeg -v error -y -i work/mix_m.wav -i "$M" -i voice.wav -filter_complex "[1:a]atrim=0:$DUR,asetpts=PTS-STARTPTS,volume=${MG}dB,afade=t=in:d=0.3,afade=t=out:st=$FO:d=1.75,aformat=sample_rates=48000:channel_layouts=stereo[m];[2:a]aformat=sample_rates=48000:channel_layouts=stereo[vk];[m][vk]sidechaincompress=threshold=0.02:ratio=4:attack=25:release=400[md];[0:a]aformat=sample_rates=48000:channel_layouts=stereo[base];[base][md]amix=inputs=2:duration=first:normalize=0[out]" -map "[out]" work/mix_tt_raw.wav
I=$(ffmpeg -hide_banner -nostats -i work/mix_tt_raw.wav -af ebur128 -f null - 2>&1 | grep -E "^\s+I:" | tail -1 | awk '{print $2}'); G=$(python3 -c "print(-14.5-($I))")
ffmpeg -v error -y -i work/mix_tt_raw.wav -af "volume=${G}dB,alimiter=limit=0.78:level=false" -ar 48000 work/mix_tt.wav && echo "work/mix_tt.wav (music gain ${MG} dB)"
