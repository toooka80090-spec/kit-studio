#!/usr/bin/env python3
"""Fix washed-out colour in an assembled toon story.js.  color_fix.py story.js [out.js]
ACES -> Khronos PBR Neutral (keeps hue and saturation), exposure 1.0, bloom almost off, neutral-white lights.
Set colours (walls/floor/sky) are NOT touched: pick saturated ones, see the toon-color skill."""
import sys, re
src = sys.argv[1]; dst = sys.argv[2] if len(sys.argv) > 2 else src
s = open(src).read()
if 'PBR_NEUTRAL' in s: sys.exit('already fixed')
N = '''{ /*PBR_NEUTRAL*/ const N='vec3 ACESFilmicToneMapping( vec3 color ) { color *= toneMappingExposure; const float S=0.8-0.04; const float D=0.15; float x=min(color.r,min(color.g,color.b)); float o=x<0.08?x-6.25*x*x:0.04; color-=o; float p=max(color.r,max(color.g,color.b)); if(p<S) return color; float d=1.0-S; float np=1.0-d*d/(p+d-S); color*=np/p; float g=1.0-1.0/(D*(p-np)+1.0); return mix(color,vec3(np),g); }';
const C=THREE.ShaderChunk.tonemapping_pars_fragment, i=C.indexOf('vec3 ACESFilmicToneMapping'); let d=0,j=C.indexOf('{',i); do { if(C[j]==='{')d++; if(C[j]==='}')d--; j++; } while(d>0); THREE.ShaderChunk.tonemapping_pars_fragment=C.slice(0,i)+N+C.slice(j); }
'''
def must(a, b):
    global s
    if a not in s: sys.exit('pattern not found: ' + a)
    s = s.replace(a, b)
must('renderer.outputColorSpace =', N + 'renderer.outputColorSpace =')
must('toneMappingExposure = 1.25', 'toneMappingExposure = 1.0')
must('0.25, 0.5, 0.86)', '0.05, 0.4, 1.0)')
s, n = re.subn(r'lights\(S, \{ sky: 0x\w+, ground: 0x\w+, key: 0x\w+', 'lights(S, { sky: 0xffffff, ground: 0xb8b4c8, key: 0xfffaf2', s)
print('lights() neutralised:', n, '| day levels to use: hemi 1.3, key 2.6')
open(dst, 'w').write(s)
