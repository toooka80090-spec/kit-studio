"""story_faded.js -> story.js : palette C kept, haze removed (colour only, no motion change)."""
import subprocess,re
s=open('web/story_faded.js').read()
def r(a,b,n=1):
    global s
    assert s.count(a)>=1,a; s=s.replace(a,b)
a=s.index("  C: { name: 'Bright Studio'"); b=s.index("}[THEME];")
s=s[:a]+"""  C: { name: 'Bright Studio', stage: { 0x8a6a4a: 0xffc04a, 0x6a4a34: 0xf0a030, 0x5a3a5a: 0x2f62e8, 0x3a2a1e: 0x2a3a8a, 0xb0202a: 0x2f62e8, 0x3a3444: 0x2a3a7a, 0x4a3444: 0x2a3a7a, 0x8a7a52: 0xffd860, 0xb08a52: 0xffd030, 0x6a4a2a: 0xff6a92 },
       office: { 0xb8a890: 0x4fd0a0, 0xa8c8b8: 0x2f62e8, 0x8a6a4a: 0xffc62e, 0x6a4a34: 0xf0a020, 0x6a8a7a: 0xff6a92, 0xd8b8a0: 0xff6a7a },
       trailer: { 0x9a6a8a: 0x2f62e8, 0xf6d8e4: 0x7a5cf0, 0xf0cce0: 0x6a4ce0, 0xe8bcd2: 0xa08cff, 0xfbf2f6: 0xff7aa6, 0xffffff: 0xffc84a, 0xc8e0f0: 0x6fd0ff }, bg: { stage: 0x4fb4ff, office: 0x58bcff, trailer: 0x1e2a6a },
       sky: ['#3fa4ff', '#62bcff', '#8fd4ff'], dune: '#ffd24a', pyr: '#ff7aa0', wall: ['#58bcff', '#3fa8f4'], vib: 1.05, lift: [0, 0, 0], shapes: true },
"""+s[b:]
r("['#6fb6ff', 560, 300, 120]","['#9ae2ff', 560, 300, 120]"); r("['#7fe0b0', 300, 380, 60]","['#4fe0a0', 300, 380, 60]"); r("g.globalAlpha = 0.85","g.globalAlpha = 1")
r("sh.night ? 0.12 : 1.45","sh.night ? 0.95 : 1.4"); r("sh.night ? 0.08 : 2.5;","sh.night ? 0.8 : 2.6;")
r("bokeh.uniforms.focus.value =","bokeh.enabled = false; bokeh.uniforms.focus.value =")
r("L.hemi.intensity = 0.22;","L.hemi.intensity = 0.9;",2); r("sh.night ? 0.85 : 0;","sh.night ? 0.6 : 0;"); r("candleLight.intensity = 2.0","candleLight.intensity = 3.2")
# overhead rig no longer throws its shadow over faces and backdrop
r("remapZone(stage, TH.stage);","stage.updateMatrixWorld(true); stage.traverse((m) => { if (m.isMesh) { const b = new THREE.Box3().setFromObject(m); if (b.min.y > 2.6 || m.material.transparent) m.castShadow = false; } });\nbeams.forEach((b) => (b.castShadow = false));\nremapZone(stage, TH.stage);")
r("m.material.isMeshBasicMaterial) return; const h","m.material.isMeshBasicMaterial || (m.material.map && m.geometry.type === 'PlaneGeometry')) return; const h")
# dashboard: dark screen, bright lines (was off-white)
r("g.fillStyle = '#f6f4ee'; g.fillRect(0, 0, 1024, 576); g.fillStyle = '#e4e0d4'","g.fillStyle = '#1c2a6e'; g.fillRect(0, 0, 1024, 576); g.fillStyle = '#2f62e8'")
r("g.fillStyle = '#5a5a66'; g.font = '46px","g.fillStyle = '#ffffff'; g.font = '46px"); r("g.strokeStyle = '#e0ddd2'","g.strokeStyle = '#34459a'"); r("'#7ab0d8'; g.beginPath()","'#3fd0ff'; g.beginPath()"); r("'#e8a0a8'; g.beginPath()","'#ff6a92'; g.beginPath()"); r("g.fillStyle = '#5a8ab0'","g.fillStyle = '#6fe0ff'"); r("shock ? '#d86a7a' : '#c88a92'","shock ? '#ffd23a' : '#ff8aa8'")
open('web/story.js','w').write(s)
print(subprocess.run(['python3','/home/user/kit-studio/.claude/skills/clay-short/kit/tools/color_fix.py','web/story.js'],capture_output=True,text=True))
