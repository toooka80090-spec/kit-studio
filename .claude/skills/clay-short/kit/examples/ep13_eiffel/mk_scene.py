src=open('../ep12_scream/web/_scene_s.js').read().split('\n')
pick=lambda p:[l for l in src if l.startswith(p)]
i=next(k for k,l in enumerate(src) if 'EP12 THE SCREAM' in l)
out=src[:i]
out+=pick('const pcap')+pick('const T = ')
cast=r'''
// ================= EP13 EIFFEL: CAST =================
const LUS = extra('LUS', { shirt: 0x7a3af0, pants: 0x4a1fb0, skin: 0xf6c49c, hair: 0x1c1440 }); { const c1 = F(0x7a3af0), bd = F(0xffc42e), h = new THREE.Group(); h.position.set(0.02, 0.17, -0.03); h.rotation.set(-0.08, 0, -0.1); LUS.head.add(h); mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.035, 40), c1, 0, 0, 0, h); mesh(new THREE.CylinderGeometry(0.215, 0.185, 0.3, 36), c1, 0, 0.16, 0, h); mesh(new THREE.CylinderGeometry(0.196, 0.192, 0.06, 36), bd, 0, 0.045, 0, h); LUS.hat = h;
  for (const s of [-1, 1]) { const m = capsule(0.013, 0.085, F(0x1c1440), LUS.head); m.position.set(s * 0.055, -0.045, 0.222); m.rotation.z = Math.PI / 2 + s * 0.12; const t = mesh(new THREE.TorusGeometry(0.024, 0.01, 8, 18, Math.PI * 1.3), F(0x1c1440), s * 0.122, -0.022, 0.2, LUS.head); t.rotation.z = s > 0 ? -2.0 : 1.1; }
  const V1 = mesh(roundedBox(0.15, 0.36, 0.02, 0.01), F(0xffffff), 0, 0.66, 0.138, LUS.g); for (const s of [-1, 1]) { const l = mesh(roundedBox(0.06, 0.34, 0.025, 0.01), F(0x5a22d0), s * 0.085, 0.68, 0.146, LUS.g); l.rotation.z = s * 0.2; const b = blob(0.042, F(0xff3a5a), s * 0.045, 0.83, 0.165, LUS.g, 1.15, 0.85, 0.5); } blob(0.022, F(0xffd23a), 0, 0.83, 0.18, LUS.g); LUS.mouth.position.y = -0.112; LUS.smile.position.y = -0.098; }
const TWR = grp(); { const G1 = F(0xff9a1a), G2 = F(0xffc42e), prof = [[0, 0.74], [0.3, 0.6], [0.62, 0.48], [0.95, 0.4], [1.35, 0.33], [1.62, 0.26], [1.9, 0.14], [2.2, 0.075]];
  const sh = new THREE.Shape(); sh.moveTo(-0.74, 0); prof.slice(1).forEach(([y, w]) => sh.lineTo(-w, y)); [...prof].reverse().forEach(([y, w]) => sh.lineTo(w, y)); sh.lineTo(0.44, 0); sh.quadraticCurveTo(0.36, 0.46, 0, 0.47); sh.quadraticCurveTo(-0.36, 0.46, -0.44, 0); sh.closePath();
  mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.26, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2 }), G1, 0, 0, -0.13, TWR);
  const X2 = F(0xd8480a), W = (y) => { for (let i = 1; i < prof.length; i++) if (y <= prof[i][0]) { const [a, b] = [prof[i - 1], prof[i]]; return lerp(a[1], b[1], (y - a[0]) / (b[0] - a[0])); } return 0.07; }; const bar = (x0, y0, x1, y1, r = 0.011) => { const d = Math.hypot(x1 - x0, y1 - y0), m = mesh(roundedBox(r * 2, d, 0.02, 0.004), X2, (x0 + x1) / 2, (y0 + y1) / 2, 0.155, TWR); m.rotation.z = -Math.atan2(x1 - x0, y1 - y0); m.castShadow = false; m.userData.ink = true; };
  for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { const y0 = 0.04 + k * 0.13, y1 = y0 + 0.13, i0 = 0.44 - y0 * 0.12, i1 = 0.44 - y1 * 0.12; bar(s * (i0 + 0.03), y0, s * (W(y1) - 0.04), y1); bar(s * (W(y0) - 0.04), y0, s * (i1 + 0.03), y1); } for (let k = 0; k < 4; k++) { const y0 = 1.64 + k * 0.13, y1 = y0 + 0.12; bar(-W(y0) + 0.03, y0, W(y1) - 0.03, y1); bar(W(y0) - 0.03, y0, -W(y1) + 0.03, y1); }
  for (const [y, w, h] of [[0.58, 1.16, 0.085], [1.58, 0.68, 0.075], [2.2, 0.27, 0.06]]) mesh(roundedBox(w, h, 0.38, 0.025), G2, 0, y, 0, TWR); mesh(new THREE.SphereGeometry(0.085, 24, 16), G2, 0, 2.28, 0, TWR); capsule(0.018, 0.2, G2, TWR).position.set(0, 2.44, 0);
  const u = TWR.userData; u.ey = [-1, 1].map((s) => { const g = new THREE.Group(); g.position.set(s * 0.15, 1.28, 0.16); TWR.add(g); blob(0.13, WHT, 0, 0, 0, g, 1, 1.15, 0.45); const p = blob(0.052, F(0x15100c), 0, 0, 0.052, g, 1, 1.15, 0.45); blob(0.016, WHT, 0.018, 0.024, 0.078, g, 1, 1, 0.5); return [g, p]; }); u.br = [-1, 1].map((s) => { const m = capsule(0.02, 0.13, F(0xa8280a), TWR); m.position.set(s * 0.15, 1.48, 0.2); m.rotation.z = Math.PI / 2; return m; });
  u.mo = new THREE.Group(); u.mo.position.set(0, 0.98, 0.15); TWR.add(u.mo); blob(0.13, F(0x5a0a1a), 0, 0, 0, u.mo, 1, 1, 0.25); blob(0.075, F(0xff5a7a), 0, -0.06, 0.015, u.mo, 1, 0.6, 0.2); u.sm = new THREE.Group(); u.sm.position.set(0, 1.0, 0.17); TWR.add(u.sm); { const m = mesh(new THREE.TorusGeometry(0.11, 0.018, 10, 30, Math.PI * 0.8), F(0x5a0a1a), 0, 0.06, 0, u.sm); m.rotation.z = Math.PI * 1.1; }
  u.ck = [-1, 1].map((s) => blob(0.05, F(0xff5a5a), s * 0.29, 1.1, 0.14, TWR, 1, 0.7, 0.3));
  u.arm = [-1, 1].map((s) => { const g = new THREE.Group(); g.position.set(s * 0.4, 0.95, 0.02); TWR.add(g); const a = capsule(0.055, 0.3, G1, g); a.position.y = -0.2; blob(0.085, G2, 0, -0.43, 0.01, g, 1, 1.05, 0.8); return g; }); }
// shocked k: 0 calm smile .. 1 gasp ; brow<0 angry
TWR.userData.face = (k, o = {}) => { const u = TWR.userData; u.mo.visible = k > 0.08; u.sm.visible = !u.mo.visible; u.mo.scale.set(lerp(0.5, 1, k), lerp(0.25, 1.15, k), 1); u.ey.forEach(([g, p]) => { g.scale.set(lerp(0.92, 1.15, k), lerp(0.88, 1.2, k), 1); p.position.x = (o.x || 0) * 0.05; p.position.y = (o.y || 0) * 0.06; p.scale.set(0.052 * lerp(1.1, 0.7, k), 0.06 * lerp(1.1, 0.7, k), 0.024); }); u.br.forEach((b, i) => { const s = i ? 1 : -1; b.position.y = 1.46 + k * 0.06; b.rotation.z = Math.PI / 2 + s * (o.b === undefined ? -0.28 * k : o.b); }); };
const tag = grp(); { const s = new THREE.Shape(); s.moveTo(-0.3, -0.2); s.lineTo(0.3, -0.2); s.lineTo(0.3, 0.14); s.lineTo(0.1, 0.3); s.lineTo(-0.1, 0.3); s.lineTo(-0.3, 0.14); s.closePath(); mesh(new THREE.ExtrudeGeometry(s, { depth: 0.04, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.01, bevelSegments: 2 }), F(0xff2a4a), 0, 0, 0, tag); const r = mesh(new THREE.TorusGeometry(0.035, 0.013, 8, 22), F(0xffffff), 0, 0.22, 0.055, tag); const m = plane(0.5, 0.4, canvasTex(400, 320, (c) => { c.fillStyle = '#ffffff'; c.font = '900 290px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('$', 200, 172); }), 0, -0.02, 0.062, tag, true); m.material.transparent = true; m.castShadow = false; }
const bills = []; for (let i = 0; i < 18; i++) { const g = grp(); mesh(roundedBox(0.2, 0.105, 0.012, 0.004), F(0x2ad070), 0, 0, 0, g); blob(0.032, F(0xd8ffd0), 0, 0, 0.005, g, 1, 1, 0.2); blob(0.032, F(0xd8ffd0), 0, 0, -0.005, g, 1, 1, 0.2); bills.push(g); }
PEOPLE.forEach((p) => p.lids.forEach((l) => (l.visible = false)));
'''
out+=cast.strip().split('\n')
j=next(k for k,l in enumerate(src) if l.startswith('const floor = '))
out+=pick('const zone')+pick('const floor = ')+pick('const rays')+pick('const wall = ')
z=r'''
const park = zone('park', 0); { mesh(new THREE.PlaneGeometry(80, 40), MB(0x1fc4e8), 0, 6, -12, park).castShadow = false; floor(park, 0x3ad060); for (const [x, y, s] of [[-1.5, 2.7, 1], [1.7, 3.1, 1.2], [3.4, 2.1, 1], [-3.6, 3.3, 1.2]]) for (const [dx, r] of [[-0.35, 0.24], [0, 0.36], [0.38, 0.26]]) blob(r * s, MB(0xffffff), x + dx * s, y, -7, park, 1, 0.75, 0.4).castShadow = false; for (let i = -5; i <= 5; i++) { blob(0.42, F(i % 2 ? 0x22b04a : 0x2ac85a), i * 0.62, 0.12, -3.2, park, 1, 0.9 + (Math.abs(i * 7) % 3) * 0.15, 0.7); } mesh(roundedBox(1.5, 0.01, 9, 0.004), F(0xffd88a), 0, -0.006, 2, park); }
const RP = (() => { const R = rays(park, 0x4ad8f4, 1.2, 12); R.position.z = -8.5; R.scale.setScalar(2.4); return R; })();
const sun = zone('sun', 120); wall(sun, 0xffb81a, -2.2); floor(sun, 0xff5a7a); const RY2 = rays(sun, 0xffd84a, 1.0);
[park, sun].forEach((z) => z.traverse((o) => { if (o.isMesh && !o.material.isMeshBasicMaterial) { o.material = o.material.clone(); o.material.map = null; o.material.bumpMap = null; } }));
'''
open('web/_scene_e.js','w').write('\n'.join(l for l in out if not l.startswith('const pink'))+z)
s=open('../ep12_scream/web/_shots_s.js').read()
a=s.index("  if (id === 'o1')"); b=s.index("  if (window.__thumb)")
head=s[:a]; tail=s[b:]
import re
head=head.replace('DUR = 33.62','DUR = 31.31')
head=re.sub(r"const ZX = .*?\n","const ZX = { park: 0, sun: 120 }, ZB = { park: 0x1fc4e8, sun: 0xffb81a };\n",head,1)
head=re.sub(r"\[\['o1', 0, 'win'\].*?\]\]\.forEach","[['o1', 0, 'park'], ['o2', 1.28, 'park'], ['o3', 1.84, 'sun']].forEach",head,1)
head=head.replace("...shards, ...snow","...bills")
head=re.sub(r"PIC\.userData\.gasp\(1\);.*\n","TWR.userData.face(0); TWR.userData.arm.forEach((a, i) => a.rotation.set(0, 0, (i ? 1 : -1) * 0.35)); RY2.rotation.z = t * 0.3; RP.rotation.z = t * 0.12;\n",head,1)
head=re.sub(r"  const snowF = .*\n","",head)
tail=tail.replace("qs.forEach((m) => (m.position.y = -300)); ","")
sh=r'''
  const tw = (x, z, sc = 1, ry = 0) => { TWR.position.set(X + x, 0, z); TWR.scale.setScalar(sc); TWR.rotation.y = ry; };
  const tArm = (a, b) => { TWR.userData.arm[0].rotation.z = -a; TWR.userData.arm[1].rotation.z = b; };
  const rain = (h, x0 = 0, r = 1.9) => bills.forEach((m, i) => { const a = Math.abs(Math.sin(i * 12.98) * 43758.5) % 1, b = Math.abs(Math.sin(i * 78.2) * 12543.1) % 1, u = t - h; if (u < 0) return; const an = i * 2.4, v = 1.3 + b * 1.1; m.position.set(X + x0 + Math.cos(an) * (0.25 + u * v) * r * 0.5, 1.0 + Math.sin(an) * 0.3 + u * v * 1.5 - u * u * 2.6, -0.45 + (i % 3) * 0.1); m.rotation.set(t * 7 + i, t * 5 + i, i); });
  if (id === 'o1') { const H = 0.42, k = K(t, [[0, 0], [0.2, 0.25], [H, 1, EZ.in]]), po = K(t, [[H, 0], [H + 0.1, 1, EZ.out], [H + 0.35, 0]]); tw(0.42, -0.75, 0.98); TWR.rotation.z = t > H ? Math.sin(t * 26) * 0.03 * Math.exp(-(t - H) * 2.2) : 0; TWR.scale.y = 0.98 * (1 - po * 0.07); TWR.userData.face(t < H ? 0 : 0.35, { x: t < H ? -0.6 : -0.3, y: t < H ? 0 : -0.9 }); tArm(0.35, 0.35 + po * 0.8);
    at(LUS, -0.29, 0.35, 0.25 * k); LUS.g.scale.setScalar(1.03); evil(LUS, 0.3); grin(LUS, 1.15); LUS.smile.position.y = -0.098; look(LUS, t < 0.3 ? 0 : 0.7, 0); arms(LUS, [-0.3, 0, -0.5], [lerp(-2.0, -1.55, k), 0, lerp(0.1, 0.35, k)]);
    tag.position.set(X + lerp(0.22, 0.42, k), lerp(0.84, 0.56, k), lerp(0.75, -0.5, k)); tag.scale.setScalar(lerp(0.9, 0.85, k)); tag.rotation.z = lerp(0.35, -0.08, k) + Math.sin(t * 24) * 0.06 * Math.exp(-Math.max(0, t - H) * 6); burst(0.42, 0.6, -0.3, H, 2.6); shake = t > H && t < H + 0.2 ? 0.05 : 0; shoot(X, 1.17, lerp(2.3, 2.38, ease(q)), 0, 0, 0); }
  if (id === 'o2') { const k = K(s, [[0, 0.3], [0.16, 1, EZ.back]]); tw(0, 0, 1); TWR.scale.set(1 + 0.03 * k, 1 + 0.05 * k, 1); TWR.userData.face(k, { y: s < 0.1 ? -0.8 : 0 }); tArm(lerp(0.35, 2.75, k), lerp(0.35, 2.75, k)); TWR.rotation.z = Math.sin(t * 55) * 0.008; tag.position.set(X, 0.6, 0.24); tag.scale.setScalar(0.78); tag.rotation.z = Math.sin(t * 20) * 0.08; burst(0, 1.3, 0.5, 1.3, 3.2); shake = s < 0.18 ? 0.03 : 0; shoot(X, 1.12, lerp(2.3, 2.16, EZ.out(q)), 0, 0, 0); }
  if (id === 'o3') { const H = 0.92, up = K(s, [[H - 0.02, 0], [H + 0.14, 1, EZ.back]]); at(LUS, 0, 0); LUS.g.scale.setScalar(1.15); LUS.head.rotation.x = lerp(0.3, 0, up); LUS.head.rotation.z = Math.sin(t * 9) * 0.09 * (1 - up); LUS.g.rotation.z = Math.sin(t * 9 + 1) * 0.03 * (1 - up); LUS.hat.position.set(0.02, lerp(0.03, 0.17, up), lerp(0.16, -0.03, up)); LUS.hat.rotation.x = lerp(0.75, -0.08, up); arms(LUS, [-0.3, 0, -0.5], s < H ? [-2.75, 0, -0.12] : [lerp(-2.6, -0.2, up), 0, lerp(0, 2.72, up)]); evil(LUS, 0.3); if (s > H) { grin(LUS, 1.25); LUS.smile.position.y = -0.1; if (s > H + 0.3 && s < H + 0.62) { shut(LUS, 1); } } else mouthShape(LUS, 0.4, 0.5); rain(1.84 + H); burst(0, 1.1, 0.5, 1.84 + H, 3); shake = s > H && s < H + 0.16 ? 0.04 : 0; shoot(X, 1.1, s < H ? lerp(2.1, 2.0, s / H) : lerp(1.95, 1.88, Math.min(1, (s - H) / 0.7)), 0, 0, 0); }

'''
open('web/_shots_e.js','w').write(head+sh+tail)
