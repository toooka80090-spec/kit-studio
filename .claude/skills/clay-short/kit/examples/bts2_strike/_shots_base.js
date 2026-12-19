
const grade = new ShaderPass({ uniforms: { tDiffuse: { value: null }, red: { value: 0 }, night: { value: 0 } }, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }', fragmentShader: 'uniform sampler2D tDiffuse; uniform float red; uniform float night; varying vec2 vUv; void main(){ vec4 c = texture2D(tDiffuse, vUv); vec3 x = c.rgb; float l = dot(x, vec3(0.299,0.587,0.114)); x = mix(vec3(l), x, 0.88); x = x * 0.93 + vec3(0.045, 0.035, 0.06) * (1.0 - l); x = mix(x, smoothstep(0.0, 1.05, x), 0.35); x = x * vec3(1.02, 1.0, 0.985); x = mix(x, x * vec3(1.18, 0.82, 0.78), red); x = mix(x, x * vec3(0.62, 0.7, 1.0) + vec3(0.02, 0.02, 0.06), night); float v = smoothstep(1.3, 0.4, length((vUv - 0.5) * vec2(1.6, 1.0)) * 1.2); x *= mix(0.9, 1.0, v); gl_FragColor = vec4(x, c.a); }' });
composer.addPass(grade);

// ================= SHOTS (16:9) =================
// whip: 'in'/'out' -> fast pan smear at the cut
const SH = [
  { t: [0.00, 2.95], z: 'stage', id: 'hook', cam: [[0, 1.5, 6.9], [0, 1.45, 6.2]], look: [[0, 1.2, -0.9], [0, 1.2, -0.9]], fov: 30, ap: 0.0008 },
  { t: [2.95, 5.90], z: 'stage', id: 'reveal', cam: [[0.2, 1.7, 6.6], [-1.2, 2.3, 9.6]], look: [[0, 1.1, -0.9], [0.3, 1.2, 0.4]], fov: 32, ap: 0.0006 },
  { t: [5.90, 6.95], z: 'stage', id: 'action', cam: [[-0.2, 1.35, 1.5], [-0.25, 1.33, 1.35]], look: [[-0.6, 1.2, 3.4], [-0.6, 1.2, 3.4]], fov: 30, ap: 0.0016 },
  { t: [6.95, 9.10], z: 'stage', id: 'empty', cam: [[-1.6, 1.7, 7.2], [-1.3, 1.65, 6.8]], look: [[0, 0.9, -0.6], [0.3, 0.9, -0.6]], fov: 32, ap: 0.0007, whipOut: 1 },
  { t: [9.10, 11.80], z: 'trailer', id: 'emu1', cam: [[0.7, 1.45, 4.0], [0.5, 1.4, 3.5]], look: [[-0.1, 1.05, -0.4], [-0.1, 1.05, -0.4]], fov: 30, ap: 0.0012, whipIn: 1 },
  { t: [11.80, 14.40], z: 'trailer', id: 'emu2', cam: [[1.4, 1.5, 4.4], [1.1, 1.45, 4.0]], look: [[-0.9, 1.0, -1.0], [-0.9, 1.05, -1.0]], fov: 32, ap: 0.0009 },
  { t: [14.40, 16.00], z: 'trailer', id: 'react1', cam: [[0.9, 1.3, 3.9], [0.85, 1.28, 3.5]], look: [[2.0, 1.05, 1.0], [2.0, 1.05, 1.0]], fov: 28, ap: 0.0016, whipOut: 1 },
  { t: [16.00, 21.70], z: 'alley', id: 'bear', cam: [[0.9, 1.2, 3.9], [0.55, 1.15, 3.3]], look: [[0.25, 0.9, -0.6], [0.25, 0.95, -0.6]], fov: 30, ap: 0.0012, whipIn: 1 },
  { t: [21.70, 23.10], z: 'alley', id: 'react2', cam: [[2.8, 1.3, 4.4], [2.85, 1.28, 4.0]], look: [[3.1, 1.05, 1.6], [3.1, 1.05, 1.6]], fov: 28, ap: 0.0016, whipOut: 1 },
  { t: [23.10, 26.70], z: 'shop', id: 'seller', cam: [[-0.3, 0.95, 2.6], [-0.5, 0.9, 2.1]], look: [[-0.85, 0.65, -1.4], [-0.85, 0.6, -1.4]], fov: 30, ap: 0.0012, whipIn: 1 },
  { t: [26.70, 27.95], z: 'shop', id: 'react3', cam: [[0.3, 1.3, 2.6], [0.25, 1.28, 2.4]], look: [[-0.6, 1.05, -0.6], [-0.6, 1.05, -0.6]], fov: 30, ap: 0.0014, whipOut: 1 },
  { t: [27.95, 32.10], z: 'dress', id: 'baker', cam: [[0.6, 1.35, 4.0], [0.3, 1.3, 3.6]], look: [[-0.2, 1.0, 0.0], [-0.2, 0.98, 0.2]], fov: 30, ap: 0.0012, whipIn: 1 },
  { t: [32.10, 34.60], z: 'stage', id: 'collapse', cam: [[-0.4, 1.8, 6.2], [-0.8, 1.6, 5.4]], look: [[-1.4, 0.8, 2.3], [-1.4, 0.75, 2.3]], fov: 30, ap: 0.0012 },
  { t: [34.60, 38.70], z: 'stage', id: 'nap', cam: [[1.6, 1.8, 8.6], [1.0, 1.7, 8.2]], look: [[1.3, 0.85, 1.2], [0.2, 0.85, 1.4]], fov: 32, ap: 0.0006 },
  { t: [38.70, 39.60], z: 'stage', id: 'final', cam: [[-0.6, 1.6, 5.4], [-0.7, 1.55, 5.0]], look: [[-1.4, 1.15, 2.3], [-1.4, 1.15, 2.3]], fov: 31, ap: 0.0016 },
];
const DUR = 39.6; window.DUR = DUR; window.NFRAMES = Math.round(DUR * FPS);
const PROPS = [mega, bottle, cig, clapper, tumble, sweat, invoice, calc, bonkSign, ...stars, ...smoke, ...steam, ...dust];
function resetAll() { PEOPLE.forEach((p) => { poseReset(p); away(p.g); p.g.rotation.x = 0; }); [EMU1, EMU2].forEach((e) => { emuReset(e); away(e.g); e.lowBeak.position.y = -0.07; }); bearReset(bear); away(bear.g); rabbits.forEach((r) => { rReset(r); away(r.g); }); PROPS.forEach(away);
  shades.visible = true; grade.uniforms.red.value = 0; clapper.userData.arm.rotation.z = 0; shutter.position.y = 0; hangSign.visible = true; eggs.forEach((e) => e.rotation.set(0, 0, 0)); bear.arms.forEach((a) => (a.userData.stripes.visible = true)); doorL.rotation.y = 0; doorR.rotation.y = 0; invStrip.scale.y = 0.001; cigTip.visible = true; }
const puff = (arr, i0, n, x, y, z, s, age, spread = 0.3, rise = 0.6, r0 = 0.08) => { for (let i = 0; i < n; i++) { const p = arr[i0 + i]; if (!p) continue; const a = age - i * 0.04; if (a < 0 || a > 1.1) continue; const r = rng(i * 13 + 5); p.position.set(x + (r() - 0.5) * spread * (1 + a), y + a * rise * (0.6 + r() * 0.6), z + (r() - 0.5) * spread * 0.5); p.scale.setScalar(r0 + a * s); p.material.opacity = Math.max(0, 0.7 * (1 - a / 1.1)); } };
const sitP = (p, seatY) => { p.legs.forEach((l) => l.rotation.set(-1.45, 0, 0)); p.g.position.y = seatY - 0.36; };

window.draw = (j) => {
  const t = j / FPS; const sh = SH.find((s) => t >= s.t[0] && t < s.t[1]) || SH[SH.length - 1];
  const dur = sh.t[1] - sh.t[0], q = (t - sh.t[0]) / dur, u = ease(q), s = t - sh.t[0], kk = Math.floor(j / 2), X = zones[sh.z].position.x;
  let C = lerp3(sh.cam[0], sh.cam[1], u), Lk = lerp3(sh.look[0], sh.look[1], u), fov = sh.fov, shake = 0;
  resetAll(); EMU1.legs.forEach((l) => l.scale.setScalar(1)); clapper.scale.setScalar(1); C = [C[0] + X, C[1], C[2]]; Lk = [Lk[0] + X, Lk[1], Lk[2]];
  L.key.target.position.set(X, 0, 0); L.key.position.set(X + 5, 11, 9); RIM.position.set(X - 6, 6, -8); RIM.target.position.set(X, 0, 0);
  S.background.setHex({ stage: 0x2a2430, trailer: 0xf6d8e4, alley: 0xf0c890, shop: 0xbfe0f4, dress: 0xf8e4d0 }[sh.z]);
  const at = (p, x, z, ry = 0, y = 0) => { p.g.position.set(X + x, y, z); p.g.rotation.y = ry; blink(p, kk, p.seed % 7); p.body.scale.y = 1 + Math.sin(t * 2.2 + p.seed) * 0.012; };
  const eAt = (e, x, z, ry = 0) => { e.g.position.set(X + x, 0, z); e.g.rotation.y = ry; e.lids.forEach((l) => (l.position.y = (Math.floor(t * 12 + e.g.id * 7) % 41) < 2 ? 0.03 : 0.09)); e.neck.rotation.x = jig(t, 0.04, 0.4); };
  const bAt = (x, z, ry = 0) => { bear.g.position.set(X + x, 0, z); bear.g.rotation.y = ry; bBlink(bear, kk, 3); bear.body.scale.y = 1 + Math.sin(t * 2) * 0.015; };
  const rAt = (r, x, z, ry = 0) => { r.g.position.set(X + x, 0, z); r.g.rotation.y = ry; };
  // ---- studio lighting: dark hook with pop-on spotlights, then full lights ----
  const lit = sh.z === 'stage' ? (t < 2.95 ? 0.06 : (sh.id === 'collapse' ? 0.55 : 1)) : 1;
  L.hemi.intensity = 1.35 * lit; L.key.intensity = 2.4 * lit; RIM.intensity = t < 2.95 ? 2.2 : 1.1;
  const pops = [0.05, 0.75, 1.55, 2.3];
  spots.forEach((sp, i) => { if (VERT) { const x = (-2.4 + i * 1.6) * 1.5; sp.position.x = x; sp.target.position.x = x; beams[i].position.x = x; beams[i].userData.lamp.position.x = x; } const on = sh.id === 'hook' ? (t >= pops[i] ? 1 : 0) : 0; sp.intensity = on * 22; beams[i].material.opacity = on * 0.16 * (1 - Math.max(0, (t - pops[i] - 0.05)) * 0.05); beams[i].userData.lamp.userData.lens.material.color.setHex(on ? 0xfff6d8 : 0x404048); });
  if (sh.id === 'collapse') { spots[0].intensity = 26; spots[0].position.set(-1.4, 5.8, 2.3); spots[0].target.position.set(-1.4, 0, 2.3); } else { const x0 = VERT ? -2.4 * 1.5 : -2.4; spots[0].position.set(x0, 5.8, -0.4); spots[0].target.position.set(x0, 0, -0.9); }
  stage.userData.vhide = stage.userData.vhide || stage.children.filter((o) => o.isGroup && Math.abs(o.position.x) > 3.4 && o.position.z > 0.5 && o !== filmCam && o !== dChair); stage.userData.vhide.forEach((o) => (o.visible = !(VERT && sh.id === 'hook')));
  for (const k of ['soft-4.8', 'soft4.8']) stage.userData[k].material.color.setHex(t < 2.95 ? 0x2a2a30 : 0xfff6e0);
  filmCam.userData['reel-0.2'].rotation.x = t * 3; filmCam.userData['reel0.3'].rotation.x = t * 3;
  const early = sh.id === 'hook' || sh.id === 'nap' || sh.id === 'final'; filmCam.position.set(early ? 30 : 1.6, 0, early ? 0 : 4.4); filmCam.rotation.y = -0.15; dChair.position.set(early || sh.id === 'reveal' ? 30 : -1.4, 0, 2.3); dChair.rotation.y = 0.35;

  // ================= HOOK: four stars lit one by one =================
  if (sh.id === 'hook' || (sh.id === 'reveal')) {
    const R = 0.25; const run = sh.id === 'reveal' ? Math.max(0, t - 4.85) : 0; // dash-off at «ورا الكاميرا»
    const SPV = VERT ? 1.5 : 1; const dash = (x0, dir) => x0 * SPV + dir * (run > 0 ? Math.pow(run, 1.6) * 7 : 0);
    // anticipation squash before the dash
    const ant = sh.id === 'reveal' ? K(t, [[4.6, 0], [4.8, 1, EZ.out], [4.9, 0, EZ.in]]) : 0;
    // EMU (diva, curlers)
    eAt(EMU1, dash(-2.4, -1), -0.9, 0.25); EMU1.g.position.y = R; EMU1.head.rotation.z = t >= pops[0] ? SP(t, [[0, 0], [pops[0] + 0.05, 0.35]], 2.6, 5) : 0; EMU1.neck.rotation.x = 0.1 - ant * 0.4;
    if (run > 0) { emuRun(EMU1, t, 18, 0.8); EMU1.g.rotation.y = -Math.PI / 2; EMU1.body.position.y = 1.0; }
    // BEAR waves
    bAt(dash(-0.8, 1), -0.9, -0.1); bear.g.position.y = R; const wv = t >= pops[1] ? 1 : 0; bear.arms[1].rotation.set(0, 0, wv * (2.4 + Math.sin(t * 9) * 0.3)); bHappy(bear); bLook(bear, -0.3, 0); bear.body.scale.y = 1 - ant * 0.12;
    if (run > 0) { bear.g.rotation.y = Math.PI / 2; bear.legs.forEach((l, i) => (l.rotation.x = Math.sin(t * 16 + i * 3) * 0.8)); bear.arms.forEach((a, i) => a.rotation.set(Math.sin(t * 16 + i * 3) * 0.8, 0, 0)); }
    // SELLER pushes up glasses
    at(SELLER, dash(0.8, -1), -0.9, 0, R); SELLER.arms[1].rotation.set(t >= pops[2] ? K(t, [[pops[2], 0], [pops[2] + 0.2, -2.7, EZ.back], [pops[2] + 0.7, -2.7], [pops[2] + 0.9, 0]]) : 0, 0, 0.25); look(SELLER, 0.2, 0.2); mouthShape(SELLER, 1.2, 0.5);
    if (run > 0) { SELLER.g.rotation.y = -Math.PI / 2; walk(SELLER, t, 16, 0.9); }
    // BAKER twirls mustache, chest out
    at(BAKER, dash(2.4, 1), -0.9, -0.2, R); if (t >= pops[3]) { BAKER.arms[0].rotation.set(-2.5, 0, -0.6 + Math.sin(t * 14) * 0.15); browDown(BAKER, -0.4); mouthShape(BAKER, 1.4, 0.5); BAKER.g.scale.setScalar(SP(t, [[0, 1], [pops[3], 1.06]], 3, 5)); }
    if (run > 0) { BAKER.g.rotation.y = Math.PI / 2; walk(BAKER, t, 16, 0.9); }
    [EMU1.g, bear.g, SELLER.g, BAKER.g].forEach((g, i) => { if (run > 0) { const gx = g.position.x; dust[i * 5] && puff(dust, i * 5, 5, gx - Math.sign(i % 2 ? 1 : -1) * 0.3, 0.3, -0.9, 0.35, run * 1.6, 0.4, 0.3); } });
    if (sh.id === 'reveal') { at(DIR, VERT ? 0.1 : -0.6, 3.2, Math.PI + 0.2); DIR.arms[1].rotation.set(-0.3, 0, 0.2); mega.position.set(X - 0.85, 0.62, 3.25); mega.rotation.set(0, 0.5, -1.3); look(DIR, 0, 0); }
  }
  // ================= ACTION! =================
  if (sh.id === 'action') {
    at(DIR, -0.6, 3.4, Math.PI + 0.25); const raise = K(t, [[5.95, 0], [6.15, 1, EZ.back]]); DIR.arms[1].rotation.set(-1.6 * raise, 0, 0.15); DIR.g.updateMatrixWorld(true); const h = handPos(DIR, 1); mega.position.copy(h); mega.position.y += 0.05; mega.rotation.set(0, Math.PI / 2 + 0.25, 0); mega.position.add(new THREE.Vector3(Math.sin(Math.PI + 0.25) * -0.12, 0, Math.cos(Math.PI + 0.25) * -0.12));
    talkP(DIR, vox('DIR', t) * 1.3); browDown(DIR, 0.8 * vox('DIR', t)); DIR.head.rotation.x = -0.15 * vox('DIR', t); DIR.g.scale.setScalar(1 + vox('DIR', t) * 0.04);
    // clapper in front of lens, snaps at 6.25
    clapper.position.set(X + 0.15, 1.05, 2.4); clapper.scale.setScalar(0.55); clapper.rotation.set(0, Math.PI - 0.35, 0.1); clapper.userData.arm.rotation.z = K(t, [[5.9, 0.55], [6.1, 0.55], [6.25, 0, EZ.in]]); clapper.position.y += K(t, [[6.3, 0], [6.75, -1.2, EZ.in]]); if (t > 6.25) shake = 0.03 * Math.max(0, 1 - (t - 6.25) * 4);
  }
  // ================= EMPTY STAGE (tumbleweed) =================
  if (sh.id === 'empty') {
    at(DIR, -0.8, 3.0, Math.PI + 0.1); DIR.g.position.x = X + K(t, [[8.45, -0.8], [9.1, 1.2, EZ.in]]); if (t > 8.45) { walk(DIR, t, 12, 0.6); DIR.g.rotation.y = Math.PI / 2 + 0.3; }
    DIR.head.rotation.y = K(t, [[7.2, 0], [7.45, 0.7, EZ.back], [7.85, 0.7], [8.05, -0.7, EZ.back], [8.4, -0.7], [8.5, 0]]); DIR.arms[1].rotation.set(-0.4, 0, 0.3); mega.position.set(0, -300, 0);
    tumble.position.set(X + K(t, [[7.0, -6], [9.1, 5.5, EZ.lin]]), 0.22 + Math.abs(Math.sin(t * 5)) * 0.25, -0.6); tumble.rotation.z = -t * 6; tumble.scale.setScalar(2.2); tumble.position.y += 0.2;
  }
  // ================= EMU TRAILER =================
  if (sh.id === 'emu1' || sh.id === 'emu2' || sh.id === 'react1') {
    // EMU1 broods in the nest
    eAt(EMU1, 0.0, -0.4, 0.15); EMU1.body.position.y = 0.52; EMU1.legs.forEach((l) => l.scale.setScalar(0.001)); EMU1.body.scale.set(1.05, 0.95, 1.05);
    const v1 = vox('EMU', t, 9.5, 11.5); EMU1.lowBeak.position.y = -0.07 - v1 * 0.045; EMU1.head.rotation.y = K(t, [[9.4, 0.9], [9.6, -0.25, EZ.back]]); EMU1.head.rotation.x = -v1 * 0.15; EMU1.neck.rotation.x = K(t, [[9.4, 0.3], [9.6, -0.05, EZ.back]]) + jig(t, 0.03, 0.5);
    EMU1.lids.forEach((l) => (l.position.y = t > 9.6 ? 0.06 : 0.09)); // unimpressed half-lids
    eggs.forEach((e, i) => { const w = i === 2 ? K(t, [[10.9, 0], [11.0, 1], [11.6, 0]]) : 0; e.rotation.z = Math.sin(t * 40) * 0.15 * w; });
    // EMU2 at the vanity, turns around on «يووه»
    eAt(EMU2, -1.9, -1.3, 0); const turn = SP(t, [[0, Math.PI], [12.0, 0.35]], 2.2, 5.5); EMU2.g.rotation.y = turn; const v2 = vox('EMU', t, 11.6, 14.4); EMU2.lowBeak.position.y = -0.07 - v2 * 0.045;
    EMU2.head.rotation.z = t > 13.2 ? K(t, [[13.2, 0], [13.5, 0.35, EZ.back]]) : 0; EMU2.neck.rotation.x = -0.1 + v2 * 0.08; EMU2.head.rotation.x = K(t, [[12.6, 0], [12.9, -0.4, EZ.back], [13.4, -0.4], [13.6, 0]]); // eye-roll tilt
    if (sh.id === 'react1') {
      at(DIR, 2.1, 1.0, -0.55); look(DIR, -0.6, 0); shades.visible = true;
      DIR.lids.forEach((l, i) => (l.position.y = i && (kk % 3 === 0) && t < 15.0 ? 0.11 : 0.145)); // eye twitch
      const fp = K(t, [[14.85, 0], [15.0, 1, EZ.back]]); DIR.arms[1].rotation.set(-2.35 * fp, 0, -0.8 * fp); DIR.head.rotation.x = fp * 0.3 + K(t, [[15.0, 0], [15.8, 0.12]]); DIR.head.rotation.z = fp * 0.12; mouthShape(DIR, 1.0, 0.4);
      DIR.g.updateMatrixWorld(true); const hw = new THREE.Vector3(); DIR.head.getWorldPosition(hw); sweat.position.set(hw.x - 0.2 * 0.85 - 0.05, hw.y + 0.12 - K(t, [[14.5, 0], [15.6, 0.22]]), hw.z + 0.2 * 0.85 - 0.1); sweat.scale.set(0.035, 0.05, 0.035);
    }
  }
  // ================= ALLEY: the bear =================
  if (sh.id === 'bear' || sh.id === 'react2') {
    bAt(0.3, -0.45, 0.1); bear.legs.forEach((l) => l.rotation.set(-1.3, 0, 0)); bear.g.position.y = 0.45 - 0.32 + 0.12; bear.body.rotation.x = -0.05;
    const vb = vox('BEAR', t, 16, 21.5); bear.mouth.scale.set(0.06 + vb * 0.03, 0.02 + vb * 0.06, 0.025); bLook(bear, 0.15, 0.05);
    bear.g.updateMatrixWorld(true); const pR = new THREE.Vector3(), pL = new THREE.Vector3(); bear.arms[1].userData.paw.getWorldPosition(pR); bear.arms[0].userData.paw.getWorldPosition(pL);
    // right paw: cigarette (lit at 16.05), tossed into mouth at 18.45
    const toMouth = K(t, [[18.3, 0], [18.5, 1, EZ.back]]); bear.arms[1].rotation.set(K(t, [[16.0, -0.9], [18.3, -0.9], [18.5, -2.3, EZ.back], [18.8, -0.6]]), 0, K(t, [[16.0, 0.6], [18.5, 0.15]]));
    if (t < 18.5) { cig.position.copy(pR); cig.position.y += 0.06; cig.rotation.set(0, -0.3, 0.3); cigTip.visible = t > 16.05; smoke.forEach((sm, i) => { if (t > 16.1 && t < 18.5) { const a = ((t - 16.1) * 0.5 + i / smoke.length) % 1; const r = rng(i + 3); sm.position.set(pR.x + 0.07 + Math.sin(a * 6 + i) * 0.05, pR.y + 0.1 + a * 0.8, pR.z); sm.scale.setScalar(0.02 + a * 0.06); sm.material.opacity = 0.5 * (1 - a); } }); }
    const chew = t > 18.5 && t < 19.15 ? Math.abs(Math.sin((t - 18.5) * 22)) : 0; if (chew) bear.mouth.scale.set(0.08, 0.02 + chew * 0.03, 0.025);
    // left paw: beer, swig at 18.7
    const swig = K(t, [[18.6, 0], [18.75, 1, EZ.out], [19.15, 1], [19.35, 0]]); bear.arms[0].rotation.set(-0.7 - swig * 1.6, 0, -0.3 - swig * 0.3); bear.head.rotation.x = -swig * 0.35;
    bottle.position.copy(pL); bottle.position.y += 0.1; bottle.rotation.set(-swig * 2.2, 0, 0);
    // smoke puffs out of ears after eating the cigarette
    if (t > 19.0 && t < 20.3) { bear.head.updateMatrixWorld(true); const hp = new THREE.Vector3(); bear.head.getWorldPosition(hp); puff(smoke, 0, 6, hp.x - 0.25, hp.y + 0.25, hp.z, 0.12, (t - 19.0) * 1.2, 0.1, 0.5, 0.03); puff(smoke, 6, 6, hp.x + 0.25, hp.y + 0.25, hp.z, 0.12, (t - 19.05) * 1.2, 0.1, 0.5, 0.03); }
    // «عريف…» proud: chest up, taps rank stripes
    const proud = K(t, [[19.15, 0], [19.45, 1, EZ.back]]); bear.body.rotation.x = -0.05 - proud * 0.12; bear.head.rotation.x += -proud * 0.12; bear.brows.forEach((b) => (b.position.y = 0.17 + proud * 0.02));
    if (t > 20.4) { const tap = K(t, [[20.4, 0], [20.6, 1, EZ.back]]); bear.arms[1].rotation.set(-1.2 * tap, 0, -0.9 * tap); }
    if (sh.id === 'react2') {
      at(DIR, 3.1, 1.6, -0.35); look(DIR, 0.3, 0); const boil = K(t, [[21.7, 0], [22.4, 1]]); grade.uniforms.red.value = boil * 0.35; DIR.g.scale.y = 1 - boil * 0.05; browDown(DIR, boil); mouthShape(DIR, 1.3, 0.3); DIR.arms.forEach((a, i) => a.rotation.set(0, 0, (i ? 1 : -1) * 0.25)); DIR.g.position.x += Math.sin(t * 60) * 0.01 * boil;
      DIR.g.updateMatrixWorld(true); const hp = new THREE.Vector3(); DIR.head.getWorldPosition(hp); for (let k = 0; k < 2; k++) puff(steam, k * 6, 6, hp.x + (k ? 0.25 : -0.25), hp.y + 0.05, hp.z, 0.06, ((t - 21.9 - k * 0.05) * 1.5) % 1.1, 0.05, 0.4, 0.02);
    }
  }
  // ================= BOOKSHOP =================
  if (sh.id === 'seller' || sh.id === 'react3') {
    const slam = K(t, [[26.05, 0], [26.2, 1, EZ.in]]); shutter.position.y = lerp(0.95, 0, slam);
    if (sh.id === 'seller') {
      at(SELLER, -0.9, -1.75 + K(t, [[23.1, -0.4], [23.35, 0, EZ.back]]), 0); SELLER.legs.forEach((l) => l.rotation.set(-1.5, 0, 0)); SELLER.g.rotation.x = 0.45; plant(SELLER.g, 0); // kneeling peek under the shutter (feet planted)
      const vs = vox('SELLER', t, 23.1, 26.2); talkP(SELLER, vs); look(SELLER, 0.25, 0.1); SELLER.head.rotation.z = jig(t, 0.06, 0.6); SELLER.arms[1].rotation.set(-2.6, 0, 0.2); // hand holding shutter
      if (t > 25.6) { SELLER.g.position.z -= K(t, [[25.6, 0], [26.0, 0.9, EZ.in]]); }
      if (t > 26.05) shake = 0.05 * Math.max(0, 1 - (t - 26.15) * 3);
      if (t > 26.15) puff(dust, 0, 10, X - 0.9, 0.1, -1.35, 0.25, (t - 26.15) * 1.5, 1.4, 0.25);
    }
    if (sh.id === 'react3') {
      at(DIR, -0.6, -0.6, 0.1); look(DIR, 0, 0.6); DIR.head.rotation.x = -0.2; mouthShape(DIR, 0.8, 0.4);
      hangSign.visible = t < 27.0; const fall = K(t, [[26.95, 0], [27.12, 1, EZ.in]]); bonkSign.position.set(X - 0.6, lerp(1.85, 1.42, fall), -0.6 + 0.05); bonkSign.rotation.z = SP(t, [[0, 0], [27.12, 0.15]], 2, 3);
      if (t > 27.12) { DIR.g.scale.y = SP(t, [[0, 1], [27.12, 0.9], [27.25, 1]], 4, 5); stars.forEach((st, i) => { const a = t * 6 + i * 1.57; st.position.set(X - 0.6 + Math.cos(a) * 0.3, 1.62 + Math.sin(a * 2) * 0.03, -0.6 + Math.sin(a) * 0.3); st.rotation.y = t * 5; }); DIR.head.rotation.z = Math.sin(t * 8) * 0.1; lidsDown(DIR, 0.5); }
    }
  }
  // ================= DRESSING ROOM: the pastry chef =================
  if (sh.id === 'baker') {
    at(BAKER, -0.2, 0.05, 0.05); const stand = K(t, [[30.75, 0], [31.0, 1, EZ.back]]); if (stand < 0.5) sitP(BAKER, 0.58); BAKER.g.position.y = lerp(0.22, 0, stand);
    const vk = vox('BAKER', t, 27.9, 32.1); talkP(BAKER, vk, 1.2); browDown(BAKER, 0.5 * vk); look(BAKER, 0.1, 0.1);
    // calculator taps until 28.6, then «مخدتش التعويض؟» leans forward pointing
    BAKER.g.updateMatrixWorld(true); const hR = handPos(BAKER, 1); calc.position.copy(hR); calc.position.y += 0.08; calc.position.z += 0.05; calc.rotation.set(-0.9, 0, 0);
    BAKER.arms[1].rotation.set(-1.1, 0, 0.1); BAKER.arms[0].rotation.set(K(t, [[28.0, -1.0], [28.6, -1.0], [29.5, -0.2], [29.7, -1.7, EZ.back], [30.6, -1.7], [30.8, -0.3]]) + (t < 28.6 ? Math.sin(t * 30) * 0.08 : 0), 0, -0.2);
    BAKER.g.rotation.x = K(t, [[29.5, 0], [29.7, 0.12, EZ.back], [30.6, 0.12], [30.8, 0]]);
    if (stand > 0.5) { BAKER.arms.forEach((a, i) => a.rotation.set(-0.4, 0, (i ? 1 : -1) * SP(t, [[0, 0.3], [30.9, 2.3]], 2.5, 4))); BAKER.head.rotation.x = -0.25; calc.position.set(0, -300, 0); }
    // invoice unrolls across the floor toward camera on «ستين ألف بيزوووو»
    const unr = K(t, [[30.9, 0], [31.9, 1, EZ.out]]); if (unr > 0) { invoice.position.set(X - 0.05, 0.02, 0.4 + unr * 1.2); invoice.rotation.set(-Math.PI / 2, 0, 0); invStrip.scale.y = 0.01 + unr * 2.4; invStrip.position.y = -invStrip.scale.y / 2 + 0.0; invRoll.position.y = -invStrip.scale.y; invRoll.rotation.x = 0; invTex.repeat.y = 1; }
  }
  // ================= COLLAPSE =================
  if (sh.id === 'collapse') {
    at(DIR, -1.4, 2.3, 0.35); const drop = K(t, [[32.15, -0.8], [32.7, 0, EZ.in]]); DIR.g.position.x = X - 1.4 + drop; walk(DIR, t, 6, drop < 0 ? 0.3 : 0);
    if (t > 32.6) { sitP(DIR, 0.62); DIR.g.position.y = 0.62 - 0.36 - SP(t, [[0, 0], [32.7, 0.05], [32.85, 0]], 3, 6); DIR.head.rotation.x = K(t, [[32.7, 0], [33.4, 0.45]]); DIR.arms.forEach((a, i) => a.rotation.set(-0.5, 0, (i ? 1 : -1) * 0.2)); lidsDown(DIR, 0.5); mouthShape(DIR, 0.9, 0.3); }
  }
  // ================= NAPOLEON + RABBIT FLOOD =================
  if (sh.id === 'nap' || sh.id === 'final') {
    const burst = K(t, [[34.62, 0], [34.75, 1, EZ.out]]); doorL.rotation.y = -burst * 1.6; doorR.rotation.y = burst * 1.6; if (t > 34.62 && t < 35.1) shake = 0.06 * (1 - (t - 34.62) * 2);
    // director in chair jolts up
    at(DIR, -1.4, 2.3, 0.35); const jolt = SP(t, [[0, 0], [34.7, 1]], 3, 5); sitP(DIR, 0.62); DIR.g.position.y = 0.26 + Math.max(0, jolt) * 0.25; DIR.arms.forEach((a, i) => a.rotation.set(-0.3, 0, (i ? 1 : -1) * 1.6 * Math.min(1, jolt))); mouthShape(DIR, 1.1, 2.0 * Math.min(1, jolt)); browDown(DIR, -0.8); look(DIR, 0.8, 0); DIR.head.rotation.y = 0.6;
    // Napoleon sprints in from the doors (right) across stage
    const nx = K(t, [[34.7, 5.8], [37.6, -5.5, EZ.lin]]); at(NAP, nx, K(t, [[34.7, 1.2], [35.4, 1.6], [37.6, 1.6]]), -Math.PI / 2); walk(NAP, t, 18, 0.95); NAP.arms.forEach((a, k) => a.rotation.set(-1.2 + Math.sin(t * 18 + k * 3) * 0.7, 0, (k ? 1 : -1) * 1.4)); talkP(NAP, Math.max(0.6, vox('NAP', t)) * 1.1, 1.3); browDown(NAP, -0.9); look(NAP, 0, 0); napHat.rotation.z = Math.sin(t * 17) * 0.25; NAP.g.rotation.z = Math.sin(t * 9) * 0.05;
    if (t > 37.6) away(NAP.g);
    // rabbits flood through the doors
    rabbits.forEach((r, i) => { const t0 = 35.6 + i * 0.065; if (t < t0) return; const rr = rng(i * 31 + 7); const age = t - t0; const tx = -1.4 + (rr() - 0.5) * 3.2, tz = 2.3 + (rr() - 0.5) * 2.2; const d = Math.min(1, age / (1.2 + rr() * 0.8));
      rAt(r, lerp(5.6, tx, d), lerp(1.2 + (rr() - 0.5) * 0.6, tz, d), Math.atan2(tx - 5.6, tz - 1.2) ); hop(r, t, i, d < 1 ? 1 : 0.3); r.g.scale.setScalar(1.25); r.head.rotation.x = d >= 1 ? -0.3 : 0; });
    // a few rabbits pile on the director
    if (t > 37.4) { DIR.g.updateMatrixWorld(true); const hp = new THREE.Vector3(); DIR.head.getWorldPosition(hp); [0, 1, 2].forEach((k) => { const r = rabbits[k]; const land = K(t, [[37.4 + k * 0.35, 0], [37.65 + k * 0.35, 1, EZ.out]]); if (land <= 0) return; r.g.position.set(hp.x + [0.05, -0.24, 0.26][k], lerp(0.3, hp.y + [0.3, -0.25, -0.3][k], land), hp.z + [0, 0.15, 0.1][k]); r.g.rotation.y = 0.5; r.body.position.y = 0.12; }); }
    if (sh.id === 'final') { DIR.head.rotation.x = -0.1; look(DIR, 0, 0.3); }
  }

  // ---- vertical (9:16) camera overrides ----
  if (VERT) {
    if (sh.id === 'hook') { const xs = [-2.4, -0.8, 0.8, 2.4].map((v) => v * 1.5); const cx = K(t, [[0, xs[0]], [0.55, xs[0]], [0.8, xs[1], EZ.back], [1.35, xs[1]], [1.6, xs[2], EZ.back], [2.1, xs[2]], [2.35, xs[3], EZ.back]]); C = [X + cx, 1.35, 4.4 - q * 0.3]; Lk = [X + cx, 1.15, -0.9]; }
    if (sh.id === 'reveal') { C = [X + lerp(0.2, -0.6, u), lerp(1.7, 2.8, u), lerp(6.5, 14.5, u)]; Lk = [X + lerp(0, 0.3, u), 1.15, lerp(-0.9, 0.6, u)]; }
    if (sh.id === 'emu1') { C = [C[0] + 0.9, C[1] + 0.1, C[2] + 0.6]; Lk = [Lk[0] + 0.5, Lk[1], Lk[2]]; }
    if (sh.id === 'empty') { C = [C[0], C[1] + 0.3, C[2] + 2.0]; }
    if (sh.id === 'emu2') { C = [C[0] + 0.1, C[1] + 0.1, C[2] + 0.5]; }
    if (sh.id === 'nap') { const nx = NAP.g.position.y > -50 ? NAP.g.position.x - X : -2; const fx = t < 37.4 ? Math.max(-2.2, Math.min(4.2, nx)) : -1.4; C = [X + fx + 0.3, 1.7, 7.4]; Lk = [X + fx, 0.9, 1.6]; }
    if (sh.id === 'collapse' || sh.id === 'final') { C = [C[0], C[1] + 0.2, C[2] + 1.0]; }
    if (sh.id === 'baker' || sh.id === 'bear') { C = [C[0], C[1] + 0.15, C[2] + 0.8]; }
  }
  // ---- camera: whips, shake, handheld drift ----
  if (sh.whipIn && s < 0.22) { const w = Math.pow(1 - s / 0.22, 3); Lk = [Lk[0] - w * 4, Lk[1], Lk[2]]; }
  if (sh.whipOut && dur - s < 0.22) { const w = Math.pow(1 - (dur - s) / 0.22, 3); Lk = [Lk[0] + w * 4, Lk[1], Lk[2]]; }
  if (shake) { const r = rng(j * 97 + 3); C = [C[0] + (r() - 0.5) * shake, C[1] + (r() - 0.5) * shake, C[2]]; }
  { const hh = 0.01; C = [C[0] + Math.sin(t * 1.3) * hh + Math.sin(t * 2.9) * hh * 0.5, C[1] + Math.sin(t * 1.7 + 1) * hh * 0.8, C[2]]; }
  if (sh.id === 'action') { const c = new THREE.Vector3(...C), d = new THREE.Vector3(...Lk).sub(c).normalize(), r = new THREE.Vector3().crossVectors(d, new THREE.Vector3(0, 1, 0)).normalize(); clapper.position.copy(c).addScaledVector(d, 0.95).addScaledVector(r, 0.3).add(new THREE.Vector3(0, -0.16 - K(t, [[6.35, 0], [6.8, 0.9, EZ.in]]), 0)); clapper.lookAt(c); clapper.rotateZ(0.15); clapper.scale.setScalar(0.6); }
  cam.position.set(...C); cam.lookAt(...Lk); cam.fov = Math.min(88, fov * FOVK); cam.updateProjectionMatrix();
  bokeh.uniforms.focus.value = cam.position.distanceTo(new THREE.Vector3(...Lk)); bokeh.uniforms.aperture.value = sh.ap;
  window.__k = j; if (window.DBG) window.DBG(); composer.render(); return true;
};
window.__S = S; window.__cam = cam;
window.__shot = () => { const t = (window.__k || 0) / FPS; return (SH.find((s) => t >= s.t[0] && t < s.t[1]) || SH[SH.length - 1]).id; };
DIR.g.name = 'DIR'; SELLER.g.name = 'SELLER'; BAKER.g.name = 'BAKER'; NAP.g.name = 'NAP'; bear.g.name = 'BEAR'; EMU1.g.name = 'EMU1'; EMU2.g.name = 'EMU2';
const MAIN = { hook: ['EMU1', 'BEAR', 'SELLER', 'BAKER'], action: ['DIR'], emu1: ['EMU1'], emu2: ['EMU1', 'EMU2'], react1: ['DIR'], bear: ['BEAR'], react2: ['DIR'], seller: ['SELLER'], react3: ['DIR'], baker: ['BAKER'], collapse: ['DIR'], final: ['DIR'] };
window.__subjects = () => { const m = MAIN[window.__shot()] || []; return [DIR, SELLER, BAKER, NAP].map((p) => ({ name: p.g.name, obj: p.g, main: m.includes(p.g.name) })).concat([bear, EMU1, EMU2].map((c) => ({ name: c.g.name, obj: c.g, main: m.includes(c.g.name) }))); };
window.ready = true;
