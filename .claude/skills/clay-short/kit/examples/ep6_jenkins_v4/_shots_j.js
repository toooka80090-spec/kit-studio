
// ================= «حرب ودن جنكينز» — SHOTS (9:16) =================
const grade = new ShaderPass({ uniforms: { tDiffuse: { value: null }, red: { value: 0 } }, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: 'uniform sampler2D tDiffuse; uniform float red; varying vec2 vUv; void main(){ vec4 c = texture2D(tDiffuse, vUv); vec3 x = c.rgb; float l = dot(x, vec3(0.299,0.587,0.114)); float sat = max(x.r, max(x.g, x.b)) - min(x.r, min(x.g, x.b)); float skin = smoothstep(0.08, 0.0, abs(x.r - x.g - 0.12)) * step(x.b, x.g); x = mix(vec3(l), x, mix(1.12, 1.0, skin) + (1.0 - sat) * 0.06); x = mix(x, smoothstep(-0.02, 1.02, x), 0.22); x = mix(x, x * vec3(1.18, 0.84, 0.8), red); float v = smoothstep(1.35, 0.45, length((vUv - 0.5) * vec2(1.0, 1.6)) * 1.2); x *= mix(0.93, 1.0, v); gl_FragColor = vec4(clamp(x, 0.0, 1.0), c.a); }' });
composer.addPass(grade);
const DUR = 49.46; window.DUR = DUR; window.NFRAMES = Math.round(DUR * FPS);
const sitP = (p, seatY) => { p.legs.forEach((l) => l.rotation.set(-1.45, 0, 0)); p.g.position.y = seatY - 0.36; };
const SH = []; const add = (id, t0, t1, z, o = {}) => SH.push({ id, t: [t0, t1], z, ...o });
add('hook', 0, 3.19, 'sea', { cam: [[0, 3.6, 12.5], [0, 3.4, 11.5]], look: [[0, 2.2, -0.4], [0, 2.2, -0.4]], fov: 34 });
add('hook2', 3.19, 8.2, 'sea', { cam: [[-3.0, 3.6, 9.5], [-2.3, 3.2, 6.0]], look: [[-2.8, 2.5, 0.2], [-2.6, 2.4, 0.2]], fov: 32 });
add('ship', 8.2, 12.0, 'sea', { cam: [[9, 3.2, 12], [7, 3.4, 11]], look: [[0, 2.0, 0], [-1, 2.1, 0]], fov: 34 });
add('helm', 12.0, 15.75, 'sea', { cam: [[0.8, 2.75, 4.4], [0.6, 2.7, 4.0]], look: [[-0.4, 2.15, 0.2], [-0.4, 2.15, 0.2]], fov: 30 });
add('board', 15.75, 18.34, 'sea', { cam: [[2.0, 3.6, 8.5], [1.6, 3.4, 7.8]], look: [[1.2, 1.9, 0.6], [1.0, 1.9, 0.8]], fov: 34 });
add('sword', 18.34, 22.0, 'sea', { cam: [[0.3, 2.65, 4.4], [0.25, 2.62, 4.0]], look: [[0.0, 2.15, 0.2], [0.0, 2.15, 0.2]], fov: 32 });
add('king', 22.0, 26.1, 'sea', { cam: [[0.5, 2.6, 4.4], [0.4, 2.58, 4.1]], look: [[-0.1, 2.2, 0.2], [-0.1, 2.2, 0.2]], fov: 30 });
add('cal', 26.1, 28.0, 'parl', { cam: [[3.0, 3.4, -1.0], [3.0, 3.4, -1.4]], look: [[3.0, 3.4, -4.1], [3.0, 3.4, -4.1]], fov: 26 });
add('parl', 28.0, 31.85, 'parl', { cam: [[0.3, 2.6, 6.4], [0.2, 2.3, 5.2]], look: [[0.0, 1.0, 0.4], [0.0, 1.0, -0.2]], fov: 32 });
add('jar', 31.85, 36.3, 'parl', { cam: [[0.6, 1.55, 2.4], [0.45, 1.52, 2.1]], look: [[0, 1.2, 0.1], [0, 1.22, 0.1]], fov: 30 });
add('crazy', 36.3, 37.34, 'parl', { cam: [[0, 2.4, 5.0], [0, 2.5, 4.7]], look: [[0, 1.2, -0.5], [0, 1.3, -0.5]], fov: 34 });
add('war', 37.34, 43.54, 'sea', { cam: [[-1.5, 3.2, 10.5], [1.5, 3.0, 9.0]], look: [[0, 2.0, -0.5], [0, 2.0, -0.5]], fov: 34 });
add('book', 43.54, 47.3, 'parl', { cam: [[0.0, 2.45, 0.75], [0.0, 2.25, 0.5]], look: [[0, 0.93, -0.8], [0, 0.93, -0.8]], fov: 26 });
add('payoff', 47.3, DUR + 0.1, 'parl', { cam: [[0.22, 1.32, 2.8], [0.2, 1.3, 2.6]], look: [[0.03, 1.15, 0.35], [0.03, 1.17, 0.35]], fov: 26 });

function resetAll() { PEOPLE.forEach((p) => { poseReset(p); away(p.g); p.g.rotation.x = 0; p.g.rotation.z = 0; p.g.scale.setScalar(1); if (p.wig) { p.wig.position.set(0, 0, 0); p.wig.rotation.set(0, 0, 0); } }); PROPS.forEach(away); SHIPS.forEach((s) => { away(s); s.rotation.set(0, 0, 0); });
  bandage.visible = false; ear.visible = false; jar.scale.setScalar(1); jenHat.position.set(0, 0.2, -0.01); grade.uniforms.red.value = 0; capSword.scale.setScalar(1); }
const puff = (arr, i0, n, x, y, z, s, age, spread = 0.3, rise = 0.6, r0 = 0.08) => { for (let i = 0; i < n; i++) { const p = arr[i0 + i]; if (!p) continue; const a = age - i * 0.04; if (a < 0 || a > 1.4) continue; const r = rng(i * 13 + i0 * 7 + 5); p.position.set(x + (r() - 0.5) * spread * (1 + a), y + a * rise * (0.6 + r() * 0.6), z + (r() - 0.5) * spread * 0.6); p.scale.setScalar(r0 + a * s); p.material.opacity = Math.max(0, 0.85 * (1 - a / 1.4)); } };
let C0 = () => [0, 0, 0]; const _tc = cam.clone(), _cb = new THREE.Box3(), _cv = new THREE.Vector3();

window.draw = (j) => {
  const t = j / FPS; const sh = SH.find((s) => t >= s.t[0] && t < s.t[1]) || SH[SH.length - 1];
  const dur = sh.t[1] - sh.t[0], q = Math.min(1, (t - sh.t[0]) / dur), u = ease(q), s = t - sh.t[0], kk = Math.floor(j / 2), X = zones[sh.z].position.x;
  resetAll(); let shake = 0;
  S.background.setHex({ sea: 0xbfe8ff, parl: 0xf6efe0 }[sh.z]); L.key.target.position.set(X, 0, 0); L.key.position.set(X + 5, 11, 9); RIM.position.set(X - 6, 6, -8); RIM.target.position.set(X, 0, 0);
  L.key.shadow.camera.left = -14; L.key.shadow.camera.right = 14; L.key.shadow.camera.top = 12; L.key.shadow.camera.bottom = -8; L.key.shadow.camera.updateProjectionMatrix();
  const at = (p, x, z, ry = 0, y = 0) => { p.g.position.set(X + x, y, z); p.g.rotation.y = ry; blink(p, kk, p.seed % 7); p.body.scale.y = 1 + Math.sin(t * 2.2 + p.seed) * 0.012; };
  const bob = Math.sin(t * 1.4) * 0.05, roll = Math.sin(t * 1.1) * 0.012;
  // sea life
  foam.forEach((f, i) => { f.position.x = f.userData.base.x + ((t * (0.6 + (i % 5) * 0.15)) % 6) - 3; f.scale.x = 0.7 + Math.sin(t * 2 + i) * 0.3; });
  const shipAt = (sp, x, z, ry = 0) => { sp.position.set(X + x, bob, z); sp.rotation.set(roll, ry, 0); sp.userData.sails.forEach((sl, i) => (sl.rotation.y = Math.sin(t * 1.6 + i) * 0.08)); sp.userData.flag.rotation.y = Math.sin(t * 5) * 0.25; };
  const DY = shipUK.userData.deckY + bob; // deck height (local ship y=1.25, scale 1)
  const vN = vox('NARR', t);

  // ================= HOOK: two navies face off =================
  if (sh.id === 'hook' || sh.id === 'hook2') {
    shipAt(shipUK2, -3.2, 0, 0.18); shipAt(shipES2, 3.4, -1.2, Math.PI - 0.15); const dU = shipUK2.userData.deckY * 0.95 + bob, dE = shipES2.userData.deckY * 0.95 + bob;
    RED.forEach((p, i) => { at(p, -4.9 + i * 0.85, 0.25 + (i % 2) * 0.3, 0.25, dU); p.arms[1].rotation.set(-1.2 + Math.sin(t * 3 + i) * 0.1, 0, 0.1); browDown(p, 0.6); });
    ESP.forEach((p, i) => { at(p, 2.0 + i * 0.85, -1.0 + (i % 2) * 0.3, -0.25, dE); p.arms[1].rotation.set(-1.2 + Math.sin(t * 3 + i) * 0.1, 0, 0.1); browDown(p, 0.6); });
    if (sh.id === 'hook2') { at(JEN, -2.7, 0.2, 0.2, dU); look(JEN, 0, 0.1); RED.forEach((p, i) => { if (Math.abs(p.g.position.x - X + 2.7) < 0.6) away(p.g); }); const pop = K(t, [[6.1, 0], [6.35, 1, EZ.back]]); if (pop > 0.01) { qmark.position.set(X - 2.7, dU + 1.65 + Math.sin(t * 3) * 0.03, 0.2); qmark.scale.setScalar(pop * 3.2); } JEN.head.rotation.z = Math.sin(t * 2) * 0.06; }
    if (sh.id === 'hook') for (let k = 0; k < 2; k++) { const tf = 0.4 + k * 1.3; const a = t - tf; if (a > 0 && a < 1.4) { const sx = k ? 3.4 : -3.2; const f = flashes[k]; f.position.set(X + sx + (k ? -2.4 : 2.4), 0.9, (k ? -0.1 : 1.0)); f.scale.setScalar(0.25 + Math.min(1, a * 6) * 0.25); f.material.opacity = Math.max(0, 0.9 - a * 3); puff(smoke, k * 8, 8, f.position.x, 0.9, f.position.z, 0.45, a, 0.5, 0.5, 0.15); shake = Math.max(shake, 0.04 * Math.max(0, 1 - a * 3)); } }
  }
  // ================= 1731: the ship near Cuba =================
  if (sh.id === 'ship' || sh.id === 'helm' || sh.id === 'board' || sh.id === 'sword' || sh.id === 'king') {
    shipAt(shipUK, 0, 0, 0); at(JEN, -0.4, 0.2, 0.3, DY); at(SAIL[0], -2.2, -0.3, 0.6, DY); at(SAIL[1], 1.9, -0.4, -0.5, DY);
    if (sh.id === 'ship') { SAIL[0].arms[1].rotation.set(-2.6 + Math.sin(t * 4) * 0.2, 0, 0.3); }
    if (sh.id === 'helm') { JEN.arms[1].rotation.set(-0.3, 0, 2.3 + Math.sin(t * 5) * 0.25); mouthShape(JEN, 1.3, 1.0); browDown(JEN, -0.4); look(JEN, 0.3, 0.1); }
    // Spanish boat comes alongside, soldiers + captain jump aboard
    if (sh.id === 'board' || sh.id === 'sword' || sh.id === 'king') {
      const bx = sh.id === 'board' ? K(t, [[15.75, 9], [17.0, 2.6, EZ.out]]) : 2.6; shipAt(shipES, bx, 2.3, Math.PI);
      const jmp = (i) => K(t, [[17.0 + i * 0.25, 0], [17.45 + i * 0.25, 1, EZ.io]]);
      SPS.forEach((p, i) => { const k = sh.id === 'board' ? jmp(i) : 1; const x0 = bx - 1.25 + i * 0.85, x1 = 1.35 + i * 0.82; at(p, lerp(x0, x1, k), lerp(2.2, [-0.45, -0.7, -0.3][i], k), -Math.PI / 2 - 0.4, lerp(shipES.userData.deckY * 0.62 + bob, DY, k) + Math.sin(Math.PI * k) * 0.6); p.arms[1].rotation.set(-0.9, 0, 0.2); browDown(p, 0.8); });
      const kc = sh.id === 'board' ? jmp(3) : 1; at(CAP, lerp(bx + 1.2, 0.55, kc), lerp(2.2, 0.35, kc), -Math.PI / 2 - 0.25, lerp(shipES.userData.deckY * 0.62 + bob, DY, kc) + Math.sin(Math.PI * kc) * 0.6); browDown(CAP, 0.7);
      if (sh.id === 'board') { JEN.arms.forEach((a, i) => a.rotation.set(-0.4, 0, (i ? 1 : -1) * 0.9 * K(t, [[16.6, 0], [16.9, 1, EZ.back]]))); mouthShape(JEN, 1.2, 1.6); browDown(JEN, -0.8); look(JEN, 0.8, 0); }
      if (sh.id === 'board') away(SAIL[1].g);
    }
    if (sh.id === 'sword' || sh.id === 'king') { away(SAIL[0].g); away(SAIL[1].g); at(JEN, -0.45, 0.2, 0.35, DY); at(CAP, 0.55, 0.3, -Math.PI / 2 + 0.2 + Math.PI / 2 - 0.9, DY); CAP.g.rotation.y = -0.9; SPS.forEach((p, i) => { at(p, 1.35 + i * 0.75, [-0.45, -0.7, -0.3][i], -0.7, DY); });
      const draw = K(t, [[18.85, 0], [19.25, 1, EZ.back]]), raise = K(t, [[19.6, 0], [20.1, 1, EZ.out]]), slash = K(t, [[20.38, 0], [20.52, 1, EZ.in]]);
      CAP.arms[1].rotation.set(-0.3 - draw * 1.0 - raise * 1.6 + slash * 2.2, 0, 0.2 + raise * 0.2); browDown(CAP, 0.9);
      CAP.g.updateMatrixWorld(true); const h = handPos(CAP, 1); if (sh.id === 'sword' && t > 18.85) { capSword.position.copy(h); capSword.quaternion.copy(CAP.arms[1].getWorldQuaternion(new THREE.Quaternion())); capSword.rotateX(Math.PI); }
      if (t > 20.5) { const ow = SP(t, [[0, 0], [20.5, 1]], 3, 5); JEN.arms[0].rotation.set(-2.5, 0, -0.9); JEN.head.rotation.z = -0.15 * ow; mouthShape(JEN, 1.2, 2.2); browDown(JEN, -1); lidsDown(JEN, 0.3); JEN.g.position.x -= 0.05 * ow; shake = Math.max(shake, 0.05 * Math.max(0, 1 - (t - 20.5) * 3));
        if (sh.id === 'sword') { starsP.forEach((st, i) => { const a = t * 6 + i * 1.57; st.position.set(X - 0.45 + Math.cos(a) * 0.32, DY + 1.35, 0.2 + Math.sin(a) * 0.32); st.rotation.y = t * 5; }); for (let i = 0; i < 6; i++) { const a = t - 20.5; if (a < 0.6) { sparkle[i].position.set(X - 0.62 + Math.cos(i) * a * 0.8, DY + 1.05 + Math.sin(i * 2) * a * 0.6, 0.25); sparkle[i].scale.setScalar(1 - a); } } } }
      if (t > 21.6) bandage.visible = true;
      if (sh.id === 'king') { capSword.position.set(0, -300, 0); const hold = K(t, [[22.0, 0], [22.35, 1, EZ.back]]); CAP.arms[1].rotation.set(-1.5 * hold, 0, 0.1); CAP.arms[0].rotation.set(-0.3 - (t > 23.0 ? 1.5 : 0), 0, -0.4 - (t > 23.0 ? 0.6 : 0)); talkP(CAP, vN, 1.2); CAP.g.updateMatrixWorld(true); const hh = handPos(CAP, 1); bundle.position.set(hh.x, hh.y + 0.04, hh.z); browDown(CAP, 0.6); CAP.mouth.rotation.z = 0.2; JEN.arms[0].rotation.set(-2.5, 0, -0.9); look(JEN, 0.5, 0); browDown(JEN, -0.6); mouthShape(JEN, 1.0, 1.2); }
    }
  }
  // ================= PARLIAMENT =================
  if (sh.z === 'parl') {
    drawCal(sh.id === 'cal' ? 1731 + Math.min(7, Math.floor(Math.max(0, t - 26.3) / 0.22)) : 1738);
    at(SPEAKER, 0, -3.15, 0); sitP(SPEAKER, 0.6); SPEAKER.g.position.y = 0.24;
    MPS.forEach((p, i) => { const sx = i < 3 ? -1 : 1; at(p, sx * 2.55, -1.4 + (i % 3) * 1.4, sx > 0 ? -Math.PI / 2 : Math.PI / 2); sitP(p, 0.535); look(p, 0, 0); });
    if (sh.id === 'parl') { const wz = K(t, [[28.0, 3.0], [30.4, 0.6, EZ.out]]); const wx = wz; at(JEN, 0, wz, K(t, [[30.4, Math.PI], [30.9, 0, EZ.io]])); if (wz > 0.65) { const s2 = Math.sin(t * 8); JEN.legs[0].rotation.x = s2 * 0.45; JEN.legs[1].rotation.x = -s2 * 0.45; } bandage.visible = true; MPS.forEach((p) => p.head.rotation.y = (p.g.rotation.y > 0 ? -1 : 1) * 0.5); }
    if (sh.id === 'jar' || sh.id === 'crazy' || sh.id === 'payoff' || sh.id === 'book') { at(JEN, 0.0, 0.25, 0); bandage.visible = true; }
    if (sh.id === 'jar') { const pull = K(t, [[33.0, 0], [33.4, 1, EZ.back]]), up = K(t, [[34.0, 0], [34.35, 1, EZ.back]]); JEN.arms[1].rotation.set(-0.5 - pull * 0.6 - up * 0.9, 0, 0.15); JEN.g.updateMatrixWorld(true); if (t > 33.0) { const h = handPos(JEN, 1); jar.position.set(h.x, h.y + 0.25, h.z + 0.05); qmark.position.set(h.x, h.y + 0.53 + Math.sin(t * 4) * 0.02, h.z + 0.1); qmark.scale.setScalar(K(t, [[34.0, 0.01], [34.3, 1.6, EZ.back]])); for (let i = 0; i < 6; i++) { const a = (t * 1.5 + i / 6) % 1; sparkle[i].position.set(h.x + Math.cos(i * 1.05 + t) * 0.18, h.y + 0.14 + a * 0.3, h.z + 0.05 + Math.sin(i * 1.05 + t) * 0.18); sparkle[i].scale.setScalar(0.6 + Math.sin(a * Math.PI) * 0.6); } } browDown(JEN, 0.5); mouthShape(JEN, 1.2, 0.6); JEN.mouth.rotation.z = 0.15; }
    if (sh.id === 'crazy' || sh.id === 'jar') { const lean = sh.id === 'jar' ? K(t, [[34.2, 0], [34.6, 1]]) : 1; MPS.forEach((p) => { p.g.rotation.x = 0; mouthShape(p, 1.2, 0.5 + lean * 1.8); browDown(p, -0.8 * lean); look(p, 0, 0.2); p.head.rotation.y = (p.g.rotation.y > 0 ? -1 : 1) * 0.45; }); }
    if (sh.id === 'crazy') { MPS.forEach((p, i) => { const jmp = Math.max(0, Math.sin(t * 10 + i)); p.legs.forEach((l) => l.rotation.set(0, 0, 0)); p.g.position.y = jmp * 0.25; p.arms.forEach((a, k) => a.rotation.set(-0.3, 0, (k ? 1 : -1) * (2.3 + Math.sin(t * 10 + i) * 0.2))); if (p.wig) { const fly = K(t, [[36.45 + i * 0.07, 0], [37.0 + i * 0.07, 1, EZ.out]]); p.wig.position.y = fly * 0.55; p.wig.rotation.z = fly * (i % 2 ? 1 : -1) * 0.8; } }); papers.forEach((pp, i) => { const r = rng(i * 5 + 3); const a = t - 36.35 - r() * 0.3; if (a < 0) return; pp.position.set(X + (r() - 0.5) * 5, 1.0 + a * (2.5 + r() * 2) - a * a * 1.2, -1 + r() * 2); pp.rotation.set(a * 5 * r(), a * 4, a * 3); }); JEN.arms[1].rotation.set(-2.6, 0, 0.1); JEN.g.updateMatrixWorld(true); const h = handPos(JEN, 1); jar.position.set(h.x, h.y + 0.25, h.z + 0.05); }
    if (sh.id === 'book') { book.position.set(X, 0.9, -0.8); book.rotation.set(0, 0, 0); away(JEN.g); away(SPEAKER.g); }
    if (sh.id === 'payoff') { JEN.arms[1].rotation.set(-1.45, 0, 0.55); JEN.g.updateMatrixWorld(true); const h = handPos(JEN, 1); jar.scale.setScalar(1.25); jar.position.set(h.x - 0.06, h.y + 0.27, h.z + 0.14); jar.rotation.y = 0.15; ear.visible = true; ear.position.y = -0.03 + Math.sin(t * 3) * 0.01; JEN.mouth.rotation.z = 0.25; mouthShape(JEN, 1.4, 0.7); browDown(JEN, -0.5); look(JEN, 0.3, -0.4); JEN.head.rotation.z = 0.1; for (let i = 0; i < 4; i++) { const a = (t * 1.2 + i / 4) % 1; sparkle[i].position.set(h.x + Math.cos(i * 1.6 + t * 2) * 0.17, h.y + 0.16 + Math.sin(i * 1.6 + t * 2) * 0.17, h.z + 0.12); sparkle[i].scale.setScalar(0.5 + Math.sin(a * Math.PI)); } }
  }
  // ================= WAR (1739-1748) =================
  if (sh.id === 'war') {
    shipAt(shipUK2, -3.4, 0.3, 0.12); shipAt(shipES2, 3.6, -1.6, Math.PI - 0.1); const dU = shipUK2.userData.deckY * 0.95 + bob, dE = shipES2.userData.deckY * 0.95 + bob;
    RED.slice(0, 3).forEach((p, i) => { at(p, -4.8 + i * 1.15, 0.35, 0.3, dU); p.arms.forEach((a, k) => a.rotation.set(-0.3, 0, (k ? 1 : -1) * (1.6 + Math.sin(t * 6 + i) * 0.4))); mouthShape(p, 1.3, 1.8); });
    ESP.slice(0, 3).forEach((p, i) => { at(p, 2.3 + i * 1.15, -1.3, -0.3, dE); p.arms.forEach((a, k) => a.rotation.set(-0.3, 0, (k ? 1 : -1) * (1.6 + Math.sin(t * 6 + i + 1) * 0.4))); mouthShape(p, 1.3, 1.8); });
    for (let k = 0; k < 6; k++) { const tf = 37.5 + k * 0.95; const a = t - tf; if (a > 0 && a < 1.4) { const side = k % 2; const f = flashes[k]; f.position.set(X + (side ? 3.6 - 2.6 : -3.4 + 2.6), 0.85, side ? -0.6 : 1.3); f.scale.setScalar(0.25 + Math.min(1, a * 6) * 0.3); f.material.opacity = Math.max(0, 0.9 - a * 3); puff(smoke, (k % 3) * 8, 8, f.position.x, 0.9, f.position.z, 0.5, a, 0.6, 0.6, 0.18); shake = Math.max(shake, 0.04 * Math.max(0, 1 - a * 3)); } }
  }

  // ---------- camera ----------
  let C = lerp3(sh.cam[0], sh.cam[1], u), Lk = lerp3(sh.look[0], sh.look[1], u), fov = sh.fov;
  C = [C[0] + X, C[1], C[2]]; Lk = [Lk[0] + X, Lk[1], Lk[2]];
  if (shake) { const r = rng(j * 97 + 3); C = [C[0] + (r() - 0.5) * shake, C[1] + (r() - 0.5) * shake, C[2]]; }
  { const hh = 0.008; C = [C[0] + Math.sin(t * 1.3) * hh + Math.sin(t * 2.9) * hh * 0.5, C[1] + Math.sin(t * 1.7 + 1) * hh * 0.8, C[2]]; }
  { const main = MAIN[sh.id] || []; const ends = [[C, Lk]]; for (const uu of [0, 1]) { const c = lerp3(sh.cam[0], sh.cam[1], uu), l = lerp3(sh.look[0], sh.look[1], uu); ends.push([[c[0] + X, c[1], c[2]], [l[0] + X, l[1], l[2]]]); }
    if (!['board', 'hook', 'war', 'ship'].includes(sh.id)) for (const p of PEOPLE) { const g = p.g; if (main.includes(g.name) || g.position.y < -50) continue; _cb.setFromObject(g); let cut = false;
      for (const [c, l] of ends) { _tc.position.set(...c); _tc.lookAt(...l); _tc.fov = Math.min(88, fov * FOVK); _tc.aspect = W / H; _tc.updateProjectionMatrix(); _tc.updateMatrixWorld(true); let x0 = 9, x1 = -9, y0 = 9, y1 = -9, beh = false; for (let i = 0; i < 8; i++) { _cv.set(i & 1 ? _cb.max.x : _cb.min.x, i & 2 ? _cb.max.y : _cb.min.y, i & 4 ? _cb.max.z : _cb.min.z); const d = _cv.clone().applyMatrix4(_tc.matrixWorldInverse); if (d.z > -0.05) { beh = true; continue; } _cv.project(_tc); x0 = Math.min(x0, _cv.x); x1 = Math.max(x1, _cv.x); y0 = Math.min(y0, _cv.y); y1 = Math.max(y1, _cv.y); }
        const vis = x1 > -1 && x0 < 1 && y1 > -1 && y0 < 1; const inside = x0 > -0.97 && x1 < 0.97 && y1 < 0.97; if ((vis && !inside) || beh) cut = true; }
      if (cut) away(g); } }
  cam.position.set(...C); cam.lookAt(...Lk); cam.fov = Math.min(88, fov * FOVK); cam.updateProjectionMatrix();
  bokeh.uniforms.focus.value = cam.position.distanceTo(new THREE.Vector3(...Lk)); bokeh.uniforms.aperture.value = 0.0006;
  window.__k = j; composer.render(); return true;
};
window.__S = S; window.__cam = cam;
window.__shot = () => { const t = (window.__k || 0) / FPS; return (SH.find((s) => t >= s.t[0] && t < s.t[1]) || SH[SH.length - 1]).id; };
JEN.g.name = 'JEN'; CAP.g.name = 'CAP'; SPS.forEach((p, i) => (p.g.name = 'SPS' + i)); SAIL.forEach((p, i) => (p.g.name = 'SAIL' + i)); RED.forEach((p, i) => (p.g.name = 'RED' + i)); ESP.forEach((p, i) => (p.g.name = 'ESP' + i)); MPS.forEach((p, i) => (p.g.name = 'MP' + i)); SPEAKER.g.name = 'SPEAKER';
const MAIN = { book: [], hook2: ['JEN'], helm: ['JEN'], sword: ['JEN', 'CAP'], king: ['JEN', 'CAP'], jar: ['JEN'], payoff: ['JEN'], parl: ['JEN'] };
window.__subjects = () => { const m = MAIN[window.__shot()] || []; return PEOPLE.map((p) => ({ name: p.g.name, obj: p.g, main: m.includes(p.g.name) })); };
window.ready = true;
