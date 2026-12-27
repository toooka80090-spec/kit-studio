#!/bin/bash
# setup.sh DIR : rebuild a vertical toon episode folder on a fresh machine (three.js, engine, font, sfx).
# Then add _scene_*.js / _shots_*.js, asm.sh etc. from the latest example (examples/ep10_cup).
set -e
K="$(cd "$(dirname "$0")/../.." && pwd)"; D="${1:?episode folder}"; mkdir -p "$D"/{web/jsm,work/ov,sfx/lib,out,frames,stills} ~/shorts/fonts
cp "$K"/engine/toon_v/{_head.js,_parts.js,index.html,env.json} "$K"/engine/clay_lib.js "$D"/web/; cp "$K"/engine/toon_v/*.mjs "$D"/
FT="$K/../../cartoon-audio-short/kit/fonts/Lalezar-Regular.ttf"; cp "$FT" "$D"/web/; cp "$FT" ~/shorts/fonts/
T=$(mktemp -d); (cd "$T" && npm pack three@0.160.0 >/dev/null 2>&1 && tar xzf three-0.160.0.tgz); cp "$T"/package/build/three.module.js "$D"/web/; cp -r "$T"/package/examples/jsm/* "$D"/web/jsm/
ln -sfn "$(npm root -g)" "$D"/node_modules
ls "$K"/sfx/lib/*.ogg | xargs -P4 -I{} sh -c 'ffmpeg -v error -y -i "$1" -ar 48000 -ac 2 "$2/sfx/lib/$(basename "$1" .ogg).wav"' _ {} "$D"
cd "$D"; python3 "$K"/examples/ep8_mona_v5/sfx/synth4.py; python3 "$K"/examples/ep10_cup/sfx/synth5.py
python3 -c 'import faster_whisper' 2>/dev/null || pip install -q faster-whisper
echo "ready: $D"
