
// ================= «حرب توليدو» — SHOTS (9:16) =================
const grade = new ShaderPass({ uniforms: { tDiffuse: { value: null }, night: { value: 0 } }, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: 'uniform sampler2D tDiffuse; uniform float night; varying vec2 vUv; void main(){ vec4 c = texture2D(tDiffuse, vUv); vec3 x = c.rgb; float l = dot(x, vec3(0.299,0.587,0.114)); float sat = max(x.r, max(x.g, x.b)) - min(x.r, min(x.g, x.b)); float skin = smoothstep(0.08, 0.0, abs(x.r - x.g - 0.12)) * step(x.b, x.g); x = mix(vec3(l), x, mix(1.12, 1.0, skin) + (1.0 - sat) * 0.06); x = mix(x, smoothstep(-0.02, 1.02, x), 0.22); x = mix(x, x * vec3(0.7, 0.78, 1.0) + vec3(0.02, 0.02, 0.06), night); float v = smoothstep(1.35, 0.45, length((vUv - 0.5) * vec2(1.0, 1.6)) * 1.2); x *= mix(0.93, 1.0, v); gl_FragColor = vec4(clamp(x, 0.0, 1.0), c.a); }' });
composer.addPass(grade);
const DUR = 49.86; window.DUR = DUR; window.NFRAMES = Math.round(DUR * FPS);
const SH = []; const add = (id, t0, t1, z, o = {}) => SH.push({ id, t: [t0, t1], z, ...o });
add('hook', 0, 3.45, 'field', { cam: [[0, 2.6, 9.5], [0, 2.4, 8.6]], look: [[0, 1.0, -0.5], [0, 1.0, -0.5]], fov: 32 });
add('hook2', 3.45, 6.86, 'field', { cam: [[3.1, 1.45, 3.0], [2.95, 1.42, 2.7]], look: [[2.6, 1.1, 0.0], [2.6, 1.12, 0.0]], fov: 28 });
add('map_a', 6.86, 12.86, 'field', { cam: [[14.0, 1.9, 3.6], [14.0, 1.8, 3.1]], look: [[14.0, 1.05, 0.0], [14.0, 1.05, 0.0]], fov: 30 });
add('map_b', 12.86, 15.9, 'field', { cam: [[14.0, 2.2, 0.55], [14.0, 2.05, 0.45]], look: [[14.0, 0.84, -0.05], [14.0, 0.84, -0.05]], fov: 30 });
add('march', 15.9, 19.82, 'field', { cam: [[-3.4, 1.9, 6.6], [-0.2, 1.8, 6.2]], look: [[-4.6, 1.0, 0.8], [-1.2, 1.0, 0.8]], fov: 32 });
add('court', 19.82, 22.75, 'tavern', { cam: [[0.3, 1.6, 3.0], [0.2, 1.55, 2.7]], look: [[0, 1.0, -0.6], [0, 1.0, -0.6]], fov: 30, night: 1 });
add('flee', 22.75, 24.82, 'tavern', { cam: [[0.4, 1.9, 5.0], [0.4, 1.85, 4.8]], look: [[0.7, 1.0, -0.8], [0.7, 1.0, -0.8]], fov: 32, night: 1 });
add('stab', 24.82, 29.4, 'field', { cam: [[-3.65, 1.4, 3.9], [-3.65, 1.35, 3.6]], look: [[-3.65, 1.0, 0.0], [-3.65, 1.0, 0.0]], fov: 30 });
add('names', 29.4, 32.98, 'field', { cam: [[-6.0, 1.65, 4.7], [-6.0, 1.6, 4.4]], look: [[-6.0, 1.1, 0.0], [-6.0, 1.15, 0.0]], fov: 30 });
add('cong_a', 32.98, 35.66, 'capitol', { cam: [[-0.5, 1.7, 3.2], [-0.6, 1.65, 2.9]], look: [[-0.9, 1.05, -0.8], [-0.9, 1.05, -0.8]], fov: 30 });
add('cong_b', 35.66, 38.9, 'capitol', { cam: [[0.9, 1.35, 1.7], [0.9, 1.33, 1.5]], look: [[0.9, 1.35, -0.75], [0.9, 1.35, -0.75]], fov: 30 });
add('paper', 38.9, 41.6, 'capitol', { cam: [[3.5, 1.5, 2.2], [3.5, 1.5, 1.7]], look: [[3.5, 1.5, 0.0], [3.5, 1.5, 0.0]], fov: 30 });
add('mine', 41.6, 46.4, 'mine', { cam: [[0.6, 1.6, 4.6], [0.3, 1.5, 4.0]], look: [[0, 1.0, -0.6], [0, 1.0, -0.6]], fov: 32 });
add('end', 46.4, DUR + 0.1, 'mine', { cam: [[0.0, 1.55, 4.5], [0.0, 1.5, 4.1]], look: [[0.0, 1.0, 0.5], [0.0, 1.02, 0.5]], fov: 30 });

function resetAll() { PEOPLE.forEach((p) => { poseReset(p); away(p.g); p.g.rotation.x = 0; p.g.rotation.z = 0; p.g.scale.setScalar(1); }); PROPS.forEach(away); candleL.intensity = 0; grade.uniforms.night.value = 0; }
const _tc = cam.clone(), _cb = new THREE.Box3(), _cv = new THREE.Vector3();

window.draw = (j) => {
  const t = j / FPS; const sh = SH.find((s) => t >= s.t[0] && t < s.t[1]) || SH[SH.length - 1];
  const dur = sh.t[1] - sh.t[0], q = Math.min(1, (t - sh.t[0]) / dur), u = ease(q), s = t - sh.t[0], kk = Math.floor(j / 2), X = zones[sh.z].position.x;
  resetAll(); let shake = 0;
  S.background.setHex({ field: 0xcfeeff, tavern: 0x1a2040, capitol: 0xf6efe2, mine: 0xdceeff }[sh.z]);
  L.hemi.intensity = sh.night ? 0.25 : 1.45; L.key.intensity = sh.night ? 0.15 : 2.5; grade.uniforms.night.value = sh.night ? 0.6 : 0;
  L.key.target.position.set(X, 0, 0); L.key.position.set(X + 5, 11, 9); RIM.position.set(X - 6, 6, -8); RIM.target.position.set(X, 0, 0);
  L.key.shadow.camera.left = -14; L.key.shadow.camera.right = 14; L.key.shadow.camera.top = 12; L.key.shadow.camera.bottom = -8; L.key.shadow.camera.updateProjectionMatrix();
  const at = (p, x, z, ry = 0, y = 0) => { p.g.position.set(X + x, y, z); p.g.rotation.y = ry; blink(p, kk, p.seed % 7); p.body.scale.y = 1 + Math.sin(t * 2.2 + p.seed) * 0.012; };
  const gunUp = (p, raise = 1) => { p.arms[1].rotation.set(-1.0 - raise * 0.3, 0, 0.2); p.arms[0].rotation.set(-1.1 - raise * 0.2, 0, -0.35); p.g.updateMatrixWorld(true); const h = handPos(p, 1); p.gun.position.copy(h); p.gun.rotation.set(-0.15 - raise * 0.3, p.g.rotation.y, 0); };
  const vN = vox('NARR', t);
  // ================= HOOK =================
  if (sh.id === 'hook' || sh.id === 'hook2') {
    OHIO.forEach((p, i) => { at(p, -1.6 - (i % 2) * 0.75, 0.6 - Math.floor(i / 2) * 0.9 + (i % 2) * 0.2, Math.PI / 2 - 0.15); gunUp(p, 0.6 + Math.sin(t * 3 + i) * 0.2); browDown(p, 0.8); mouthShape(p, 1.2, 1.2 + Math.abs(Math.sin(t * 6 + i))); });
    MICH.slice(0, 4).forEach((p, i) => { at(p, 1.6 + (i % 2) * 0.75, 0.6 - Math.floor(i / 2) * 0.9 + (i % 2) * 0.2, -Math.PI / 2 + 0.15); gunUp(p, 0.6 + Math.sin(t * 3 + i + 1) * 0.2); browDown(p, 0.8); mouthShape(p, 1.2, 1.2 + Math.abs(Math.sin(t * 6 + i + 2))); });
    const pop = K(t, [[1.5, 0], [1.75, 1, EZ.back]]); if (pop > 0.01 && sh.id === 'hook') { qmark.position.set(X, 2.5 + Math.sin(t * 3) * 0.05, 0.2); qmark.scale.setScalar(pop * 4.5); }
    if (sh.id === 'hook2') { at(MIG, 2.6, 0.2, -0.35); const v = 1; MIG.arms.forEach((a, i) => a.rotation.set(-0.3, 0, (i ? 1 : -1) * 0.8 * K(t, [[3.6, 0], [3.9, 1, EZ.back]]))); mouthShape(MIG, 0.9, 0.7); browDown(MIG, -0.6); MIG.head.rotation.z = 0.15; if (t > 5.5) { MIG.mouth.rotation.z = 0.3; mouthShape(MIG, 1.4, 0.5); look(MIG, 0.6, 0.3); MIG.lids[1].position.y = 0.11; browDown(MIG, -0.3); } MICH.slice(0, 4).forEach((p) => { if (Math.abs(p.g.position.x - X - 2.6) < 0.8) { away(p.g); away(p.gun); } }); }
  }
  // ================= MAP (1835) =================
  if (sh.id === 'map_a' || sh.id === 'map_b') {
    const TX = 14; mapBoard.position.set(X + TX, 0.84, 0); mapBoard.rotation.set(-Math.PI / 2, 0, 0); mapBoard.scale.setScalar(0.6);
    drawMap(0, 0, K(t, [[13.2, 0], [13.6, 1]]));
    at(OHG, TX - 0.55, -0.75, 0.25); at(MIG, TX + 0.55, -0.75, -0.25); const ang = (i) => Math.sin(t * 7 + i) * 0.25;
    OHG.arms[1].rotation.set(-1.2 + ang(0), 0, -0.2); MIG.arms[1].rotation.set(-1.2 + ang(1), 0, 0.2); browDown(OHG, 0.9); browDown(MIG, 0.9); mouthShape(OHG, 1.3, 1.2 + Math.abs(Math.sin(t * 9))); mouthShape(MIG, 1.3, 1.2 + Math.abs(Math.sin(t * 8 + 1))); look(OHG, 0.6, 0); look(MIG, -0.6, 0);
    if (t > 9.2 && t < 12.8) { OHG.g.rotation.y = 0.25 + Math.sin(t * 2) * 0.05; MIG.g.position.x += Math.sin(t * 30) * 0.004; }
  }
  // ================= MARCH (1200 soldiers) =================
  if (sh.id === 'march') {
    MICH.forEach((p, i) => { const x0 = -6.2 + (i % 3) * 0.95 + (t - 15.9) * 0.9, z0 = 0.4 + Math.floor(i / 3) * 0.9; at(p, x0, z0, Math.PI / 2); const s2 = Math.sin(t * 8 + (i % 2) * 0.4); p.legs[0].rotation.x = s2 * 0.45; p.legs[1].rotation.x = -s2 * 0.45; p.g.position.y = Math.abs(Math.cos(t * 8)) * 0.03; gunUp(p, 0.9); browDown(p, 0.6); });
    at(MIG, -6.2 + 3 * 0.95 + (t - 15.9) * 0.9 + 0.4, 1.3, Math.PI / 2); { const s2 = Math.sin(t * 8); MIG.legs[0].rotation.x = s2 * 0.45; MIG.legs[1].rotation.x = -s2 * 0.45; MIG.arms[1].rotation.set(-2.6, 0, 0.1); mouthShape(MIG, 1.2, 1.6); }
    MICH[1].g.updateMatrixWorld(true); drum.position.set(MICH[4].g.position.x + 0.2, 0.62, MICH[4].g.position.z + 0.05); MICH[4].arms.forEach((a, k) => a.rotation.set(-1.0 + Math.abs(Math.sin(t * 12 + k * 3)) * 0.4, 0, 0)); away(MICH[4].gun);
  }
  // ================= SECRET MIDNIGHT COURT =================
  if (sh.z === 'tavern') {
    candle.position.set(X, 0.83, -0.6); candleL.intensity = 2.0 + Math.sin(t * 13) * 0.25; flame.scale.set(0.02, 0.04 + Math.sin(t * 15) * 0.004, 0.02);
    if (sh.id === 'court') { JUDGES.forEach((p, i) => { at(p, -0.6 + i * 0.6, -1.15, 0); p.arms[1].rotation.set(-1.1 + Math.sin(t * 12 + i) * 0.1, 0, 0.1); look(p, 0, -0.7); p.head.rotation.x = 0.2; mouthShape(p, 0.9, 0.5); }); docP.position.set(X, 0.835, -0.5); docP.rotation.set(-Math.PI / 2, 0, 0); if (t > 21.4) { const st = K(t, [[21.4, 0], [21.6, 1, EZ.back]]); JUDGES[1].arms[1].rotation.set(-1.6 * st, 0, 0.1); } }
    if (sh.id === 'flee') { JUDGES.forEach((p, i) => { const run = K(t, [[22.8 + (2 - i) * 0.28, 0], [23.6 + (2 - i) * 0.28, 1, EZ.in]]); at(p, lerp(-0.6 + i * 0.6, 3.6, run), lerp(-1.15, -0.2 - i * 0.6, Math.min(1, run * 3)), run > 0.05 ? Math.PI / 2 : 0); if (run > 0.05) { const s2 = Math.sin(t * 16 + i); p.legs[0].rotation.x = s2 * 0.8; p.legs[1].rotation.x = -s2 * 0.8; p.arms.forEach((a, k) => a.rotation.set(Math.sin(t * 16 + i + k * 3) * 0.8, 0, 0)); mouthShape(p, 1.2, 1.8); } if (run >= 1) away(p.g); });
      const burst = K(t, [[23.7, 0], [24.0, 1, EZ.out]]); if (burst > 0) { MICH.slice(0, 3).forEach((p, i) => { at(p, lerp(-1.2 + i * 0.65, -0.2 + i * 0.65, burst), 0.4 + (i % 2) * 0.3, Math.PI / 2 - 0.3 + (t > 24.2 ? Math.sin(t * 4 + i) * 0.8 : 0)); gunUp(p, 0.8); browDown(p, -0.5); look(p, Math.sin(t * 3 + i), 0); mouthShape(p, 1.0, 1.4); }); } }
  }
  // ================= THE ONLY INJURY =================
  if (sh.id === 'stab' || sh.id === 'names') {
    if (sh.id === 'stab') { at(SHERIFF, -3.2, -0.1, -Math.PI / 2 + 0.3); at(TWO, -4.1, 0.1, Math.PI / 2 - 0.3); TWO.g.updateMatrixWorld(true);
      const poke = K(t, [[27.35, 0], [27.55, 1, EZ.back], [27.9, 0.6]]); TWO.arms[1].rotation.set(-1.3 * poke - 0.3, 0, 0.1); browDown(TWO, 0.5); mouthShape(TWO, 1.0, 0.6); TWO.g.updateMatrixWorld(true); const h = handPos(TWO, 1); knife.position.copy(h); knife.rotation.set(-1.4, 0, 0); knife.scale.setScalar(1.3);
      const jmp = SP(t, [[0, 0], [27.6, 1]], 3, 4); if (t > 27.6) { SHERIFF.g.position.y = Math.max(0, Math.sin(Math.min(1, (t - 27.6) / 0.4) * Math.PI)) * 0.35; SHERIFF.arms.forEach((a, k) => a.rotation.set(-0.3, 0, (k ? 1 : -1) * 2.2)); mouthShape(SHERIFF, 1.3, 2.2); browDown(SHERIFF, -1); shake = 0.03 * Math.max(0, 1 - (t - 27.6) * 3); starsP.forEach((st, i) => { const a = t * 6 + i * 1.57; st.position.set(X - 3.2 + Math.cos(a) * 0.3, 1.5 + SHERIFF.g.position.y, -0.1 + Math.sin(a) * 0.3); st.rotation.y = t * 5; }); } else { look(SHERIFF, -0.5, 0); browDown(SHERIFF, 0.5); } }
    if (sh.id === 'names') { at(TWO, -6.45, 0.0, 0.25); at(ONE, -5.55, 0.0, -0.25); [TWO, ONE].forEach((p, i) => { p.arms[1].rotation.set(-0.3, 0, 0.5); mouthShape(p, 1.3, 0.6); browDown(p, -0.3); });
      const a = K(t, [[29.55, 0], [29.8, 1, EZ.back]]), b = K(t, [[31.05, 0], [31.3, 1, EZ.back]]); if (a > 0.01) { tagTwo.position.set(X - 6.45, 1.62 + Math.sin(t * 3) * 0.02, 0.05); tagTwo.scale.setScalar(a); TWO.arms[0].rotation.set(-0.4, 0, -1.6 * a); } if (b > 0.01) { tagOne.position.set(X - 5.55, 1.62 + Math.sin(t * 3 + 1) * 0.02, 0.05); tagOne.scale.setScalar(b); ONE.arms[1].rotation.set(-0.4, 0, 1.6 * b); } }
  }
  // ================= CONGRESS + MAP =================
  if (sh.id === 'cong_a' || sh.id === 'cong_b' || sh.id === 'paper') {
    mapBoard.position.set(X + 0.9, 1.35, -0.75); mapBoard.rotation.set(-0.08, 0, 0); mapBoard.scale.setScalar(0.85);
    drawMap(K(t, [[35.8, 0], [36.4, 1]]), K(t, [[37.0, 0], [37.6, 1]]), 0);
    at(CONG, -0.9, -1.0, 0.15); talkP(CONG, vN, 1.2); CONG.arms[1].rotation.set(-0.6 - vN * 0.8, 0, 0.3 + vN * 0.2); browDown(CONG, 0.3); CONG.g.position.y = 0;
    if (sh.id === 'cong_b') { CONG.arms[1].rotation.set(-1.4, 0, -0.6); }
    if (sh.id === 'paper') { const zin = K(t, [[38.9, 0], [39.3, 1, EZ.back]]); newspaper.position.set(X + 3.5, 1.5, 0); newspaper.rotation.set(0, 0, lerp(0.5, -0.04, zin)); newspaper.scale.setScalar(lerp(0.2, 1, zin)); }
  }
  // ================= THE MINE + ENDING =================
  if (sh.z === 'mine') {
    if (sh.id === 'mine') { MINERS.forEach((p, i) => { at(p, -0.7 + i * 1.4, -0.75, i ? -0.35 : 0.35); const sw = Math.max(0, Math.sin((t - 41.8) * 7 + i * 1.5)); p.arms[1].rotation.set(-2.6 + sw * 2.0, 0, 0.1); p.arms[0].rotation.set(-2.4 + sw * 1.9, 0, -0.1); p.g.updateMatrixWorld(true); const h = handPos(p, 1); picks[i].position.copy(h); picks[i].quaternion.copy(p.arms[1].getWorldQuaternion(new THREE.Quaternion())); picks[i].rotateX(Math.PI); });
      if (t > 43.6) { const cheer = K(t, [[43.6, 0], [43.9, 1, EZ.back]]); MINERS.forEach((p, i) => { p.arms.forEach((a, k) => a.rotation.set(-0.3, 0, (k ? 1 : -1) * 2.4 * cheer)); mouthShape(p, 1.4, 1.8); p.g.position.y = Math.max(0, Math.sin(t * 9 + i)) * 0.2; away(picks[i]); }); ores.forEach((o, i) => { const r = rng(i + 3); const a = t - 43.6 - i * 0.05; if (a < 0) return; o.position.set(X + (r() - 0.5) * 2.4, Math.max(0.12, 1.4 + a * 2.5 - a * a * 6), -0.6 + r() * 1.2); }); sparkle.forEach((sp2, i) => { const a = (t * 1.3 + i / 8) % 1; sp2.position.set(X + Math.cos(i * 0.8 + t) * 1.2, 0.5 + a * 1.6, -0.4 + Math.sin(i * 0.8 + t) * 0.6); sp2.scale.setScalar(0.6 + Math.sin(a * Math.PI) * 0.8); }); } }
    if (sh.id === 'end') { at(MIG, 0.45, 0.5, -0.2); at(OHG, -0.55, 0.45, 0.2); const lift = K(t, [[48.6, 0], [48.9, 1, EZ.back]]);
      MIG.arms.forEach((a, k) => a.rotation.set(-0.95 - lift * 0.9, 0, (k ? 1 : -1) * (0.45 - lift * 0.1))); MIG.g.updateMatrixWorld(true); const h0 = handPos(MIG, 0), h1 = handPos(MIG, 1); nugget.position.set((h0.x + h1.x) / 2, (h0.y + h1.y) / 2 + 0.05, (h0.z + h1.z) / 2 + 0.16); nugget.scale.setScalar(0.85); mouthShape(MIG, 1.5, 1.0 + lift); browDown(MIG, -0.6);
      OHG.arms[1].rotation.set(-1.0, 0, 0.1); OHG.g.updateMatrixWorld(true); const hh = handPos(OHG, 1); sign.position.set(hh.x, hh.y + 0.3, hh.z + 0.05); sign.scale.setScalar(0.6); mouthShape(OHG, 0.9, 0.5); browDown(OHG, 0.3); look(OHG, 0.7, 0); OHG.lids.forEach((l) => (l.position.y = 0.12));
      sparkle.forEach((sp2, i) => { const a = (t * 1.5 + i / 8) % 1; sp2.position.set(nugget.position.x + Math.cos(i * 0.8 + t * 2) * 0.35, nugget.position.y + Math.sin(i * 0.8 + t * 2) * 0.3, nugget.position.z + 0.1); sp2.scale.setScalar(0.6 + Math.sin(a * Math.PI)); }); }
  }

  // ---------- camera + cut-culling ----------
  let C = lerp3(sh.cam[0], sh.cam[1], u), Lk = lerp3(sh.look[0], sh.look[1], u), fov = sh.fov;
  C = [C[0] + X, C[1], C[2]]; Lk = [Lk[0] + X, Lk[1], Lk[2]];
  if (shake) { const r = rng(j * 97 + 3); C = [C[0] + (r() - 0.5) * shake, C[1] + (r() - 0.5) * shake, C[2]]; }
  { const hh = 0.008; C = [C[0] + Math.sin(t * 1.3) * hh + Math.sin(t * 2.9) * hh * 0.5, C[1] + Math.sin(t * 1.7 + 1) * hh * 0.8, C[2]]; }
  { const main = MAIN[sh.id] || []; const ends = [[C, Lk]]; for (const uu of [0, 1]) { const c = lerp3(sh.cam[0], sh.cam[1], uu), l = lerp3(sh.look[0], sh.look[1], uu); ends.push([[c[0] + X, c[1], c[2]], [l[0] + X, l[1], l[2]]]); }
    if (!['march', 'flee', 'hook'].includes(sh.id)) for (const p of PEOPLE) { const g = p.g; if (main.includes(g.name) || g.position.y < -50) continue; _cb.setFromObject(g); let cut = false;
      for (const [c, l] of ends) { _tc.position.set(...c); _tc.lookAt(...l); _tc.fov = Math.min(88, fov * FOVK); _tc.aspect = W / H; _tc.updateProjectionMatrix(); _tc.updateMatrixWorld(true); let x0 = 9, x1 = -9, y0 = 9, y1 = -9, beh = false; for (let i = 0; i < 8; i++) { _cv.set(i & 1 ? _cb.max.x : _cb.min.x, i & 2 ? _cb.max.y : _cb.min.y, i & 4 ? _cb.max.z : _cb.min.z); const d = _cv.clone().applyMatrix4(_tc.matrixWorldInverse); if (d.z > -0.05) { beh = true; continue; } _cv.project(_tc); x0 = Math.min(x0, _cv.x); x1 = Math.max(x1, _cv.x); y0 = Math.min(y0, _cv.y); y1 = Math.max(y1, _cv.y); }
        const vis = x1 > -1 && x0 < 1 && y1 > -1 && y0 < 1; const inside = x0 > -0.97 && x1 < 0.97 && y1 < 0.97; if ((vis && !inside) || beh) cut = true; }
      if (cut) { away(g); if (p.gun) away(p.gun); } } }
  cam.position.set(...C); cam.lookAt(...Lk); cam.fov = Math.min(88, fov * FOVK); cam.updateProjectionMatrix();
  bokeh.uniforms.focus.value = cam.position.distanceTo(new THREE.Vector3(...Lk)); bokeh.uniforms.aperture.value = 0.0006;
  window.__k = j; composer.render(); return true;
};
window.__S = S; window.__cam = cam;
window.__shot = () => { const t = (window.__k || 0) / FPS; return (SH.find((s) => t >= s.t[0] && t < s.t[1]) || SH[SH.length - 1]).id; };
OHG.g.name = 'OHG'; MIG.g.name = 'MIG'; MICH.forEach((p, i) => (p.g.name = 'MICH' + i)); OHIO.forEach((p, i) => (p.g.name = 'OHIO' + i)); JUDGES.forEach((p, i) => (p.g.name = 'JUDGE' + i)); SHERIFF.g.name = 'SHERIFF'; TWO.g.name = 'TWO'; ONE.g.name = 'ONE'; CONG.g.name = 'CONG'; MINERS.forEach((p, i) => (p.g.name = 'MINER' + i));
const MAIN = { hook2: ['MIG'], map_a: ['OHG', 'MIG'], court: ['JUDGE0', 'JUDGE1', 'JUDGE2'], stab: ['SHERIFF', 'TWO'], names: ['TWO', 'ONE'], cong_a: ['CONG'], mine: ['MINER0', 'MINER1'], end: ['MIG', 'OHG'] };
window.__subjects = () => { const m = MAIN[window.__shot()] || []; return PEOPLE.map((p) => ({ name: p.g.name, obj: p.g, main: m.includes(p.g.name) })); };
window.ready = true;
