
// ================= «يوم H» — SHOTS (9:16) =================
const grade = new ShaderPass({ uniforms: { tDiffuse: { value: null }, red: { value: 0 } }, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: 'uniform sampler2D tDiffuse; uniform float red; varying vec2 vUv; void main(){ vec4 c = texture2D(tDiffuse, vUv); vec3 x = c.rgb; float l = dot(x, vec3(0.299,0.587,0.114)); float sat = max(x.r, max(x.g, x.b)) - min(x.r, min(x.g, x.b)); float skin = smoothstep(0.08, 0.0, abs(x.r - x.g - 0.12)) * step(x.b, x.g); x = mix(vec3(l), x, mix(1.12, 1.0, skin) + (1.0 - sat) * 0.06); x = mix(x, smoothstep(-0.02, 1.02, x), 0.22); x = mix(x, vec3(l) * vec3(1.25, 0.72, 0.68) + 0.05, red); float v = smoothstep(1.35, 0.45, length((vUv - 0.5) * vec2(1.0, 1.6)) * 1.2); x *= mix(0.93 - red * 0.2, 1.0, v); gl_FragColor = vec4(clamp(x, 0.0, 1.0), c.a); }' });
composer.addPass(grade);
const DUR = 45.79; window.DUR = DUR; window.NFRAMES = Math.round(DUR * FPS);
const SH = []; const add = (id, t0, t1, z, o = {}) => SH.push({ id, t: [t0, t1], z, ...o });
add('hook', 0, 2.02, 'street', { cam: [[0.6, 3.2, 9.0], [0.5, 3.0, 8.4]], look: [[0.6, 0.9, 0.4], [0.6, 0.9, 0.4]], fov: 32 });
add('clock', 2.02, 3.94, 'street', { cam: [[2.2, 2.75, -0.2], [2.2, 2.75, -0.5]], look: [[2.2, 2.75, -2.2], [2.2, 2.75, -2.2]], fov: 30 });
add('driver', 3.94, 6.7, 'street', { cam: [[1.75, 1.12, 3.4], [1.75, 1.1, 3.15]], look: [[1.75, 0.98, 1.65], [1.75, 0.98, 1.65]], fov: 30 });
add('left', 6.7, 11.1, 'street', { cam: [[0, 2.6, 9.5], [0, 2.5, 9.0]], look: [[0, 0.8, 0.4], [0, 0.8, 0.4]], fov: 34 });
add('vote', 11.1, 16.35, 'hall', { cam: [[0, 1.7, 4.8], [0, 1.65, 4.3]], look: [[0, 1.1, -0.6], [0, 1.15, -0.6]], fov: 32 });
add('gov', 16.35, 19.95, 'hall', { cam: [[0.3, 2.05, 2.6], [0.25, 2.0, 2.3]], look: [[0, 1.05, -1.3], [0, 1.05, -1.3]], fov: 30 });
add('cal', 19.95, 21.86, 'hall', { cam: [[2.6, 1.6, 0.6], [2.6, 1.6, 0.4]], look: [[2.6, 1.6, -1.8], [2.6, 1.6, -1.8]], fov: 26 });
add('dday', 21.86, 28.1, 'street', { cam: [[-1.5, 2.4, 8.2], [0.5, 2.3, 7.8]], look: [[-0.5, 0.9, 0.6], [1.0, 0.9, 0.6]], fov: 32 });
add('cross', 28.1, 30.55, 'street', { cam: [[0.6, 3.6, 7.6], [0.6, 3.5, 7.2]], look: [[0.6, 0.6, 0.4], [0.6, 0.6, 0.4]], fov: 32 });
add('go', 30.55, 32.66, 'street', { cam: [[0.6, 2.8, 8.0], [0.6, 2.6, 7.4]], look: [[0.6, 1.2, 0.0], [0.6, 1.2, 0.0]], fov: 32 });
add('imagine', 32.66, 37.1, 'street', { cam: [[0.0, 1.9, 5.6], [0.0, 1.8, 5.0]], look: [[0, 0.7, 0.6], [0, 0.7, 0.6]], fov: 30 });
add('result', 37.1, 42.55, 'hall', { cam: [[1.6, 1.6, 1.4], [1.6, 1.58, 1.2]], look: [[1.6, 1.5, -1.6], [1.6, 1.5, -1.6]], fov: 28 });
add('end', 42.55, DUR + 0.1, 'street', { cam: [[1.55, 1.12, 1.6], [1.6, 1.1, 1.35]], look: [[1.55, 0.98, -0.15], [1.6, 0.98, -0.15]], fov: 30 });

function resetAll() { PEOPLE.forEach((p) => { poseReset(p); away(p.g); p.g.rotation.x = 0; p.g.scale.setScalar(1); }); PROPS.forEach(away); cars.forEach((c) => { away(c.g); c.g.rotation.set(0, 0, 0); c.body.rotation.set(0, 0, 0); c.drv.rotation.set(0, 0, 0); c.hd.rotation.set(0, 0, 0); c.eyes.forEach((e) => e.scale.set(0.02 * 0.6, 0.02 * 1.2, 0.02)); }); carMeet.forEach((c) => c.g.rotation.set(0, 0, 0)); grade.uniforms.red.value = 0; rsBoard.rotation.y = 0; setClock(4, 50); flagSE.visible = false; flagNO.visible = false; }
const puff = (arr, i0, n, x, y, z, s, age, spread = 0.3, rise = 0.6, r0 = 0.08) => { for (let i = 0; i < n; i++) { const p = arr[i0 + i]; if (!p) continue; const a = age - i * 0.04; if (a < 0 || a > 1.4) continue; const r = rng(i * 13 + i0 * 7 + 5); p.position.set(x + (r() - 0.5) * spread * (1 + a), y + a * rise * (0.6 + r() * 0.6), z + (r() - 0.5) * spread * 0.6); p.scale.setScalar(r0 + a * s); p.material.opacity = Math.max(0, 0.85 * (1 - a / 1.4)); } };
const _tc = cam.clone(), _cb = new THREE.Box3(), _cv = new THREE.Vector3();

window.draw = (j) => {
  const t = j / FPS; const sh = SH.find((s) => t >= s.t[0] && t < s.t[1]) || SH[SH.length - 1];
  const dur = sh.t[1] - sh.t[0], q = Math.min(1, (t - sh.t[0]) / dur), u = ease(q), s = t - sh.t[0], kk = Math.floor(j / 2), X = zones[sh.z].position.x;
  resetAll(); let shake = 0;
  S.background.setHex({ street: 0xcfe2f6, hall: 0xf6f2ea }[sh.z]); L.key.target.position.set(X, 0, 0); L.key.position.set(X + 5, 11, 9); RIM.position.set(X - 6, 6, -8); RIM.target.position.set(X, 0, 0);
  L.key.shadow.camera.left = -14; L.key.shadow.camera.right = 14; L.key.shadow.camera.top = 12; L.key.shadow.camera.bottom = -8; L.key.shadow.camera.updateProjectionMatrix();
  const at = (p, x, z, ry = 0, y = 0) => { p.g.position.set(X + x, y, z); p.g.rotation.y = ry; blink(p, kk, p.seed % 7); p.body.scale.y = 1 + Math.sin(t * 2.2 + p.seed) * 0.012; };
  const carAt = (c, x, z, ry = 0, moving = 0) => { c.g.position.set(X + x, 0, z); c.g.rotation.y = ry; c.body.position.y = moving ? Math.abs(Math.sin(t * 14 + x)) * 0.012 : 0; c.hd.rotation.z = Math.sin(t * 1.5 + x) * 0.04; };
  const nervous = (c, k = 1) => { c.eyes.forEach((e) => e.scale.set(0.02 * 0.6, 0.02 * (1.2 + 0.6 * k), 0.02 * (1 + 0.3 * k))); c.mouth.scale.set(0.03 * 0.5, 0.03 * (0.45 + 0.5 * k), 0.03 * 1.2); c.drv.rotation.z = -0.12 * k; c.hd.rotation.z = -0.15 * k; };
  const lineCars = (lane, xs, ry, moving) => xs.forEach((x, i) => carAt(cars[i], x, lane, ry, moving));
  // ================= HOOK: the whole country stops =================
  if (sh.id === 'hook' || sh.id === 'clock' || sh.id === 'driver') {
    lineCars(1.5, [-5.4, -3.0, -0.6, 1.8, sh.id === 'driver' ? 5.6 : 4.2], 0, 0); lineCars(-0.3, [], 0, 0); [5, 6, 7].forEach((k, i) => carAt(cars[k], -4.2 + i * 2.6, -0.3, Math.PI, 0));
    cars.forEach((c, i) => { c.hd.rotation.y = Math.sin(t * 1.2 + i) * 0.6; });
    setClock(4, 50); const pop = K(t, [[0.9, 0], [1.15, 1, EZ.back]]); if (sh.id === 'hook' && pop > 0.01) { qmark.position.set(X + 0.6, 2.4 + Math.sin(t * 3) * 0.05, 0.8); qmark.scale.setScalar(pop * 4); }
    if (sh.id === 'driver') { const c = cars[3]; nervous(c, 0.8); c.hd.rotation.y = 0.5 + Math.sin(t * 3) * 0.4; }
  }
  // ================= LEFT vs everyone else =================
  if (sh.id === 'left') { const v = (t - 6.7) * 1.6; carAt(cars[1], -6 + v, 1.5, 0, 1); carAt(cars[7], 6 - v, 1.5, Math.PI, 1); carAt(cars[5], 6.5 - v * 0.9, -0.3, Math.PI, 1);
    const near = Math.abs((-6 + v) - (6 - v)); if (near < 2.2) { const k = 1 - near / 2.2; nervous(cars[1], k); nervous(cars[7], k); cars[7].g.position.z += k * 0.8; cars[7].g.rotation.y = Math.PI - k * 0.5; shake = 0.02 * k; }
    flagSE.visible = true; flagNO.visible = true; }
  // ================= REFERENDUM 1955 =================
  if (sh.id === 'vote') { board.position.set(X + 1.6, 1.55, -1.6); drawBoard('vote', K(t, [[12.6, 0], [14.0, 1, EZ.out]])); ballot.position.set(X - 0.2, 0, -1.2);
    VOTERS.forEach((p, i) => { at(p, -2.2 + i * 0.75, -0.2 + (i % 2) * 0.55, 0.15); p.arms[1].rotation.set(-2.55, 0, 0.15); p.g.updateMatrixWorld(true); const h = handPos(p, 1); noSigns[i].position.set(h.x, h.y + 0.45, h.z); noSigns[i].rotation.z = Math.sin(t * 6 + i) * 0.1; const shake2 = t > 14.4 ? Math.sin(t * 14 + i) * 0.35 : 0; p.head.rotation.y = shake2; browDown(p, 0.6); mouthShape(p, 1.1, t > 14.4 ? 1.4 : 0.6); }); }
  // ================= GOVERNMENT: «heard you» … did it anyway =================
  if (sh.id === 'gov') { at(MIN, 0, -1.55, 0); MIN.g.scale.setScalar(1.18); const nod = t < 18.0 ? Math.sin(t * 6) * 0.15 : 0; MIN.head.rotation.x = nod; mouthShape(MIN, 1.1, 0.5); look(MIN, 0, 0);
    if (t > 18.2) { MIN.mouth.rotation.z = 0.25; mouthShape(MIN, 1.3, 0.5); browDown(MIN, 0.5); look(MIN, 0.4, 0); }
    decree.position.set(X - 0.05, 0.755, -1.05); decree.rotation.set(-Math.PI / 2, 0, 0); decreeMark.visible = t > 18.7;
    const sd = K(t, [[18.35, 0], [18.6, 1, EZ.in], [18.9, 0, EZ.out]]); MIN.arms[1].rotation.set(-1.2 - (1 - sd) * 0.4, 0, -0.1); MIN.g.updateMatrixWorld(true); const h = handPos(MIN, 1); stamp.position.set(h.x, h.y - 0.05, h.z); if (t > 18.6 && t < 18.8) shake = 0.03; }
  if (sh.id === 'cal') { calendar.position.set(X + 2.6, 1.6, -1.85); drawCal(1955 + Math.min(12, Math.floor(Math.max(0, t - 20.1) / 0.11))); }
  // ================= D-DAY: 3 Sept 1967, 04:50 =================
  if (sh.id === 'dday') { const stopT = 26.3; const v = (tt) => Math.min(tt, stopT) - 21.86; cars.slice(0, 5).forEach((c, i) => { carAt(c, -7 + i * 2.6 + v(t) * 0.9, 1.5, 0, t < stopT ? 1 : 0); if (t > stopT) { c.body.rotation.z = SP(t, [[0, 0], [stopT, 0.05]], 3, 6); nervous(c, 0.5); } }); setClock(4, t < stopT ? 46 + Math.floor((t - 21.86) * 0.9) : 50); }
  if (sh.id === 'cross') { const k = K(t, [[28.3, 0], [29.3, 1, EZ.io]]); cars.slice(0, 5).forEach((c, i) => { const x0 = -7 + i * 2.6 + (26.3 - 21.86) * 0.9; carAt(c, x0 + k * 0.3, lerp(1.5, -0.3, k), -Math.sin(k * Math.PI) * 0.35, k > 0 && k < 1 ? 1 : 0); nervous(c, 0.6); }); rsBoard.rotation.y = K(t, [[28.6, 0], [29.2, Math.PI, EZ.back]]); at(WORKER, -1.25, -1.55, 0.3); WORKER.arms[1].rotation.set(-2.3, 0, -0.3); setClock(4, 55); }
  if (sh.id === 'go') { const goT = 31.8; const x0 = (i) => -7 + i * 2.6 + (26.3 - 21.86) * 0.9 + 0.3; setClock(t < goT ? 4 : 5, t < goT ? 59 : 0); cars.slice(0, 5).forEach((c, i) => { const d = t > goT ? Math.pow(t - goT, 1.5) * 1.2 : 0; carAt(c, x0(i) + d, -0.3, 0, t > goT ? 1 : 0); nervous(c, 0.9); });
    const pop = K(t, [[goT, 0], [goT + 0.25, 1, EZ.back]]); if (pop > 0.01) { hBan.position.set(X + 0.6, 2.3, 1.0); hBan.scale.setScalar(pop * 1.3); hBan.rotation.z = Math.sin(t * 8) * 0.06; } }
  // ================= THE IMAGINED CATASTROPHE (red, dreamy) =================
  if (sh.id === 'imagine') { grade.uniforms.red.value = K(t, [[32.66, 0], [32.9, 0.75], [36.8, 0.75], [37.1, 0]]); const hit = 35.6; const v = Math.min(t, hit) - 32.66;
    carAt(carMeet[0], -3.2 + v * 1.05, 0.6, 0, 1); carAt(carMeet[1], 3.2 - v * 1.05, 0.6, Math.PI, 1); carMeet.forEach((c) => (c.g.visible = true));
    if (t > hit) { const a = t - hit; const tilt = SP(t, [[0, 0], [hit, 0.25]], 2.5, 4); carMeet[0].g.rotation.z = tilt; carMeet[1].g.rotation.z = -tilt; carMeet.forEach((c) => (c.g.position.y = Math.abs(tilt) * 1.0)); carMeet.forEach((c) => nervous(c, 1)); shake = 0.06 * Math.max(0, 1 - a * 2); puff(smoke, 0, 10, X, 0.9, 0.6, 0.5, a, 0.6, 0.6, 0.15); starsP.forEach((s2, i) => { const ang = t * 6 + i * 1.57; s2.position.set(X + Math.cos(ang) * 0.6, 1.6, 0.6 + Math.sin(ang) * 0.3); s2.rotation.y = t * 5; }); } else carMeet.forEach((c) => nervous(c, Math.max(0, 1 - Math.abs(carMeet[0].g.position.x - carMeet[1].g.position.x) / 3))); }
  // ================= RESULT: accidents went DOWN =================
  if (sh.id === 'result') { board.position.set(X + 1.6, 1.5, -1.6); drawBoard('acc', K(t, [[37.4, 0], [39.2, 1, EZ.out]])); }
  // ================= END: first time all of Sweden drives… focused =================
  if (sh.id === 'end') { const c = cars[3]; carAt(c, 1.2 + (t - 42.55) * 0.15, -0.3, 0, 1); nervous(c, 1); c.drv.rotation.z = -0.25; c.drv.position.x = 0.02; c.hd.rotation.set(0, 0, -0.2); c.arms.forEach((a) => (a.rotation.z = Math.PI / 2 - 0.1)); c.g.updateMatrixWorld(true); const hp = new THREE.Vector3(); c.hd.getWorldPosition(hp); sweat.position.set(hp.x + 0.05, hp.y + 0.05 - ((t * 0.5) % 0.25), hp.z + 0.16); sweat.scale.set(0.03, 0.045, 0.03);
    carAt(cars[6], -3.0 + (t - 42.55) * 0.15, -0.3, 0, 1); nervous(cars[6], 1); }

  // ---------- camera + cut-culling (characters only) ----------
  let C = lerp3(sh.cam[0], sh.cam[1], u), Lk = lerp3(sh.look[0], sh.look[1], u), fov = sh.fov;
  C = [C[0] + X, C[1], C[2]]; Lk = [Lk[0] + X, Lk[1], Lk[2]];
  if (sh.id === 'driver' || sh.id === 'end') { const c = cars[3]; c.g.updateMatrixWorld(true); const hp = new THREE.Vector3(); c.hd.getWorldPosition(hp); const back = sh.id === 'end' ? lerp(1.9, 1.65, u) : lerp(1.75, 1.6, u); C = [hp.x + back, hp.y + 0.0, hp.z + 0.1]; Lk = [hp.x - 0.1, hp.y - 0.1, hp.z]; }
  if (shake) { const r = rng(j * 97 + 3); C = [C[0] + (r() - 0.5) * shake, C[1] + (r() - 0.5) * shake, C[2]]; }
  { const hh = 0.008; C = [C[0] + Math.sin(t * 1.3) * hh + Math.sin(t * 2.9) * hh * 0.5, C[1] + Math.sin(t * 1.7 + 1) * hh * 0.8, C[2]]; }
  cam.position.set(...C); cam.lookAt(...Lk); cam.fov = Math.min(88, fov * FOVK); cam.updateProjectionMatrix();
  bokeh.uniforms.focus.value = cam.position.distanceTo(new THREE.Vector3(...Lk)); bokeh.uniforms.aperture.value = 0.0006;
  window.__k = j; composer.render(); return true;
};
window.__S = S; window.__cam = cam;
window.__shot = () => { const t = (window.__k || 0) / FPS; return (SH.find((s) => t >= s.t[0] && t < s.t[1]) || SH[SH.length - 1]).id; };
MIN.g.name = 'MIN'; VOTERS.forEach((p, i) => (p.g.name = 'VOTER' + i)); WORKER.g.name = 'WORKER'; cars.forEach((c, i) => (c.g.name = 'CAR' + i)); carMeet.forEach((c, i) => (c.g.name = 'MEET' + i));
const MAIN = { gov: ['MIN'], driver: ['CAR3'], end: ['CAR3'], imagine: ['MEET0', 'MEET1'] };
window.__subjects = () => { const m = MAIN[window.__shot()] || []; return [...PEOPLE.map((p) => ({ name: p.g.name, obj: p.g, main: m.includes(p.g.name) })), ...cars.map((c) => ({ name: c.g.name, obj: c.g, main: m.includes(c.g.name) })), ...carMeet.map((c) => ({ name: c.g.name, obj: c.g, main: m.includes(c.g.name) }))]; };
window.ready = true;
