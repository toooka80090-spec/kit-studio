#!/bin/bash
# asm.sh SHOTSFILE -> web/story.js (with colour fix)
python3 - "$1" <<'P'
import sys
r=lambda f:open('web/'+f).read()
pre,post=r('_parts.js').split('//POST')
open('web/story.js','w').write(pre+r('_head.js')+r('_scene_c.js')+r('_scene_c2.js')+post+'\n'+r(sys.argv[1]))
P
python3 /home/user/kit-studio/.claude/skills/clay-short/kit/tools/color_fix.py web/story.js && node --check --input-type=module < web/story.js
