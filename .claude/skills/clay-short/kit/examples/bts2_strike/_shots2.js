
// ================= «إضراب النجوم» — SHOTS (palette C, v4 motion) =================
const grade = new ShaderPass({ uniforms: { tDiffuse: { value: null }, night: { value: 0 }, red: { value: 0 }, vib: { value: TH.vib }, lift: { value: new THREE.Vector3(...TH.lift) } }, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: 'uniform sampler2D tDiffuse; uniform float night; uniform float red; uniform float vib; uniform vec3 lift; varying vec2 vUv; void main(){ vec4 c = texture2D(tDiffuse, vUv); vec3 x = c.rgb; float l = dot(x, vec3(0.299,0.587,0.114)); float mx = max(x.r, max(x.g, x.b)), mn = min(x.r, min(x.g, x.b)); float sat = mx - mn; float skin = smoothstep(0.08, 0.0, abs(x.r - x.g - 0.12)) * step(x.b, x.g); x = mix(vec3(l), x, mix(vib, 1.0, skin) + (1.0 - sat) * 0.08); x += lift * (1.0 - l); x = mix(x, smoothstep(-0.02, 1.02, x), 0.25); x = mix(x, x * vec3(1.18, 0.84, 0.8), red); x = mix(x, x * vec3(0.6, 0.7, 1.0) + vec3(0.03, 0.03, 0.08), night); float v = smoothstep(1.35, 0.45, length((vUv - 0.5) * vec2(1.6, 1.0)) * 1.2); x *= mix(0.93, 1.0, v); gl_FragColor = vec4(clamp(x, 0.0, 1.0), c.a); }' });
composer.addPass(grade);
const TL = await (await fetch('./tl.json')).json(); const E = TL.ev; const T = (n) => E[n].t, TE = (n) => E[n].e;
const DUR = TL.DUR; window.DUR = DUR; window.NFRAMES = Math.round(DUR * FPS);
const puff = (arr, i0, n, x, y, z, s, age, spread = 0.3, rise = 0.6, r0 = 0.08) => { for (let i = 0; i < n; i++) { const p = arr[i0 + i]; if (!p) continue; const a = age - i * 0.04; if (a < 0 || a > 1.1) continue; const r = rng(i * 13 + 5); p.position.set(x + (r() - 0.5) * spread * (1 + a), y + a * rise * (0.6 + r() * 0.6), z + (r() - 0.5) * spread * 0.5); p.scale.setScalar(r0 + a * s); p.material.opacity = Math.max(0, 0.7 * (1 - a / 1.1)); } };
const sitP = (p, seatY) => { p.legs.forEach((l) => l.rotation.set(-1.45, 0, 0)); p.g.position.y = seatY - 0.36; };
const PROPS = [mega, bottle, cig, clapper, tumble, sweat, invoice, calc, bonkSign, ...stars, ...smoke, ...steam, ...dust, ...PROPS2];
const HGT = { EMU1: 1.95, EMU2: 1.95, BEAR: 1.5, SELLER: 1.3, BAKER: 1.55, NAP: 1.4, DIR: 1.35 };
// stage lineup (riser y=0.25) and meeting arc (floor)
const VS = VERT ? 0.62 : 1; const LN = { EMU1: -3.0 * VS, BEAR: -1.8 * VS, SELLER: -0.6 * VS, BAKER: 0.6 * VS, NAP: 1.8 * VS, EMU2: 3.0 * VS };
const MT = { EMU1: [-3.0 * VS, 0.7], EMU2: [-1.9 * VS, 0.9], BEAR: [-0.75 * VS, 1.0], SELLER: [0.4 * VS, 1.0], BAKER: [1.5 * VS, 0.9], NAP: [2.6 * VS, 0.7] };
// shot list: cam / look are [x,y,z] relative to zone; 'on' = [char, dist, side, hfrac] auto medium shot on a character
const SH = [];
const add = (id, t0, t1, z, o = {}) => SH.push({ id, t: [t0, t1], z, ...o });
add('hook', 0, T('narr'), 'stage', { cam: [[0, 1.95, 9.4], [0, 1.9, 8.6]], look: [[0, 1.35, -0.6], [0, 1.35, -0.6]], fov: 32 });
add('hook2', T('narr'), T('narr') + 5.2, 'stage', { cam: [[-3.6, 1.5, 3.4], [1.0, 1.45, 3.0]], look: [[-2.6, 1.15, -0.6], [1.6, 1.1, -0.6]], fov: 30 });
add('hook3', T('narr') + 5.2, TE('narr') + 0.05, 'stage', { cam: [[0, 1.7, 6.2], [0, 1.75, 7.6]], look: [[0, 1.3, -0.6], [0, 1.3, -0.6]], fov: 32 });
add('rewind', TE('narr') + 0.05, T('d1') - 0.5, 'office', { cam: [[0, 2.6, 6.5], [0.4, 1.6, 3.2]], look: [[0, 1.3, -0.8], [0, 1.2, -0.8]], fov: 32 });
add('off_a', T('d1') - 0.5, T('d2') - 0.08, 'office', { cam: [[0.75, 1.42, 1.25], [0.6, 1.38, 1.0]], look: [[-0.05, 1.55, -1.15], [-0.05, 1.55, -1.15]], fov: 32 });
add('off_b', T('d2') - 0.08, T('d3') - 0.1, 'office', { cam: [[0.9, 1.3, 2.6], [0.6, 1.28, 2.3]], look: [[0, 1.0, 0.25], [0, 1.0, 0.25]], fov: 30 });
add('off_c', T('d3') - 0.1, T('d5') - 0.45, 'office', { cam: [[-0.8, 1.25, 2.1], [-0.6, 1.25, 1.8]], look: [[0, 1.15, 0.3], [0, 1.2, 0.4]], fov: 31 });
add('call', T('d5') - 0.45, T('e1_2') - 0.13, 'stage', { cam: [[0.5, 1.6, 7.6], [0.3, 1.6, 7.2]], look: [[0, 1.0, 1.6], [0, 1.0, 1.6]], fov: 32 });
add('m_e1', T('e1_2') - 0.13, T('e2_2') - 0.18, 'stage', { on: ['EMU1', 4.2, 0.35, 0.8] }); add('m_e2', T('e2_2') - 0.18, T('b2') - 0.15, 'stage', { on: ['EMU2', 4.2, -0.3, 0.8] }); add('m_b', T('b2') - 0.15, T('s2') - 0.17, 'stage', { on: ['BEAR', 3.9, 0.3, 0.76] });
add('m_s', T('s2') - 0.17, T('k2') - 0.16, 'stage', { on: ['SELLER', 2.7, -0.3] }); add('m_k', T('k2') - 0.16, T('n2') - 0.18, 'stage', { on: ['BAKER', 3.1, 0.3, 0.68] }); add('m_n', T('n2') - 0.18, T('d6') - 0.34, 'stage', { on: ['NAP', 2.8, -0.3] });
add('x_d6', T('d6') - 0.34, T('e1_3') - 0.2, 'stage', { cam: [[0.2, 1.4, 1.0], [0.1, 1.38, 1.25]], look: [[0, 1.15, 3.4], [0, 1.15, 3.4]], fov: 30 });
add('x_e1', T('e1_3') - 0.2, T('b3') - 0.14, 'stage', { on: ['EMU1', 4.0, 0.3, 0.8] }); add('x_b', T('b3') - 0.14, T('s3') - 0.13, 'stage', { on: ['BEAR', 3.1, -0.3, 0.7] }); add('x_s', T('s3') - 0.13, T('d8') - 0.23, 'stage', { on: ['SELLER', 2.5, 0.3] });
add('x_d8', T('d8') - 0.23, T('three') - 0.07, 'stage', { cam: [[-0.3, 1.35, 1.6], [-0.2, 1.33, 1.85]], look: [[0, 1.15, 3.4], [0, 1.2, 3.4]], fov: 28 });
add('three', T('three') - 0.07, T('d9') - 0.49, 'stage', { cam: [[0, 1.7, 9.0], [0, 1.68, 8.4]], look: [[0, 1.05, 0.9], [0, 1.05, 0.9]], fov: 32 });
add('t12', T('d9') - 0.49, T('e1_5') - 0.09, 'stage', { cam: [[-0.2, 1.4, 4.4], [-0.2, 1.38, 4.2]], look: [[0, 1.1, 2.4], [0, 1.1, 2.4]], fov: 30 });
add('t_e1', T('e1_5') - 0.09, T('d10') - 0.13, 'stage', { cam: [[0.8, 1.5, 4.2], [0.6, 1.45, 3.9]], look: [[0, 1.2, -0.6], [0, 1.2, -0.6]], fov: 32 });
add('t27', T('d10') - 0.13, T('d11') - 0.16, 'stage', { cam: [[0.6, 1.35, 4.2], [0.45, 1.32, 3.9]], look: [[0, 1.2, -0.4], [0, 1.2, -0.4]], fov: 32 });
add('t34', T('d11') - 0.16, T('d12') - 0.07, 'stage', { cam: [[-0.5, 1.2, 3.0], [-0.35, 1.18, 2.7]], look: [[0, 0.85, -0.4], [0, 0.85, -0.4]], fov: 30 });
add('t_d12', T('d12') - 0.07, T('k4') - 0.14, 'stage', { cam: [[0.3, 1.4, 0.5], [0.28, 1.38, 0.7]], look: [[0, 1.15, 2.6], [0, 1.15, 2.6]], fov: 28 });
add('t_k', T('k4') - 0.14, T('d13') - 0.16, 'stage', { cam: [[0.5, 1.35, 3.5], [0.35, 1.32, 3.2]], look: [[0, 1.05, -0.4], [0, 1.05, -0.4]], fov: 30 });
add('t47', T('d13') - 0.16, T('s6') - 0.58, 'stage', { follow: 1, cam: [[0.8, 1.7, 8.0], [-0.6, 1.6, 7.6]], look: [[1.6, 0.8, 0.8], [-1.2, 0.8, 0.8]], fov: 32 });
add('night_s', T('s6') - 0.58, T('b6') - 0.2, 'trailer', { on: ['SELLER', 2.4, 0.25, 0.7], night: 1 });
add('night_b', T('b6') - 0.2, T('k5') - 0.2, 'trailer', { on: ['BEAR', 2.8, -0.25, 0.72], night: 1 });
add('night_k', T('k5') - 0.2, T('n5') - 0.16, 'trailer', { on: ['BAKER', 2.5, 0.2, 0.68], night: 1 });
add('night_n', T('n5') - 0.16, T('e1_6') - 0.15, 'trailer', { on: ['NAP', 2.5, -0.2, 0.72], night: 1 });
add('night_e1', T('e1_6') - 0.15, T('e2_4') - 0.12, 'trailer', { on: ['EMU1', 3.2, 0.3, 0.78], night: 1 });
add('night_e2', T('e2_4') - 0.12, T('chant2') - 0.21, 'trailer', { on: ['EMU2', 3.2, -0.3, 0.78], night: 1 });
add('strike', T('chant2') - 0.21, T('d14') - 0.11, 'stage', { cam: [[-1.0, 1.7, 7.8], [-0.6, 1.7, 7.2]], look: [[0, 1.3, -0.4], [0, 1.3, -0.4]], fov: 34 });
add('s_d14', T('d14') - 0.11, T('d15') - 0.17, 'stage', { cam: [[2.8, 1.55, 5.6], [2.5, 1.5, 5.2]], look: [[0.2, 1.1, 0.9], [0.2, 1.1, 0.9]], fov: 32 });
add('s_d15', T('d15') - 0.17, T('alf') - 0.11, 'stage', { cam: [[0.3, 1.4, 0.1], [0.25, 1.38, 0.35]], look: [[0.2, 1.05, 2.4], [0.2, 1.05, 2.4]], fov: 28 });
add('alf', T('alf') - 0.11, T('e1_8') - 0.14, 'stage', { cam: [[0, 1.7, 8.0], [0, 1.65, 7.0]], look: [[0, 1.3, -0.4], [0, 1.3, -0.4]], fov: 32 });
add('a_e1', T('e1_8') - 0.14, T('e2_6') - 0.08, 'stage', { on: ['EMU1', 3.3, 0.08, 0.86] }); add('a_e2', T('e2_6') - 0.08, T('b9') - 0.16, 'stage', { on: ['EMU2', 3.3, -0.08, 0.86] });
add('a_b', T('b9') - 0.16, T('s8') - 0.21, 'stage', { on: ['BEAR', 3.1, 0.06, 0.8] }); add('a_s', T('s8') - 0.21, T('k7') - 0.23, 'stage', { on: ['SELLER', 1.9, -0.06, 0.8] });
add('a_k', T('k7') - 0.23, T('n7') - 0.2, 'stage', { on: ['BAKER', 2.0, 0.06, 0.78] }); add('a_n', T('n7') - 0.2, T('count') - 0.16, 'stage', { on: ['NAP', 2.0, -0.06, 0.8] });
add('count', T('count') - 0.16, T('d17') - 0.26, 'stage', { cam: [[0, 1.9, 9.2], [0, 2.1, 8.6]], look: [[0, 2.2, -1.2], [0, 2.2, -1.2]], fov: 36 });
add('who', T('d17') - 0.26, T('d17') + 4.69, 'stage', { cam: [[0.3, 1.4, 0.5], [0.25, 1.38, 0.8]], look: [[0, 1.15, 2.6], [0, 1.15, 2.6]], fov: 28 });
add('rabbit', T('d17') + 4.69, T('n9') - 0.06, 'stage', { cam: [[1.4, 1.35, 5.2], [-0.4, 1.0, 4.0]], look: [[-1.0, 0.9, 2.3], [-1.4, 0.95, 2.3]], fov: 28 });
add('scream', T('n9') - 0.06, DUR + 0.1, 'stage', { cam: [[2.4, 1.3, 3.6], [2.2, 1.28, 3.3]], look: [[1.8, 1.25, 0.9], [1.8, 1.3, 0.9]], fov: 31 });

const CH = { EMU1, EMU2, BEAR: { g: bear.g }, SELLER, BAKER, NAP, DIR };
function resetAll() { PEOPLE.forEach((p) => { poseReset(p); away(p.g); p.g.rotation.x = 0; p.g.scale.setScalar(1); }); [EMU1, EMU2].forEach((e) => { emuReset(e); away(e.g); e.lowBeak.position.y = -0.07; }); bearReset(bear); away(bear.g); rabbits.forEach((r) => { rReset(r); away(r.g); }); PROPS.forEach(away);
  sunnies.visible = false; nightcap.visible = false; candleLight.intensity = 0; grade.uniforms.red.value = 0; grade.uniforms.night.value = 0; bear.arms.forEach((a) => (a.userData.stripes.visible = true)); doorL.rotation.y = 0; doorR.rotation.y = 0; EMU1.legs.forEach((l) => l.scale.setScalar(1)); clapper.scale.setScalar(1); }
const floorY = (x, z, X) => (sh_z === 'stage' && Math.abs(x - X) < 4.45 && z > -3.35 && z < 0.78 ? 0.25 : 0); let sh_z = '';
const sp2 = (p, t, a, b, f) => (t >= a && t <= b ? f(Math.min(1, (t - a) / 0.25)) : 0);

window.draw = (j) => {
  const t = j / FPS; const sh = SH.find((s) => t >= s.t[0] && t < s.t[1]) || SH[SH.length - 1];
  const dur = sh.t[1] - sh.t[0], q = Math.min(1, (t - sh.t[0]) / dur), u = ease(q), s = t - sh.t[0], kk = Math.floor(j / 2), X = zones[sh.z].position.x;
  resetAll(); sh_z = sh.z;
  S.background.setHex(TH.bg[sh.z] ?? 0xf0f0f0); L.hemi.intensity = sh.night ? 0.12 : 1.45; L.key.intensity = sh.night ? 0.08 : 2.5; grade.uniforms.night.value = sh.night ? 0.85 : 0;
  spots.forEach((p, i) => { p.intensity = 0; beams[i].material.opacity = 0; }); L.key.target.position.set(X, 0, 0); L.key.position.set(X + 5, 11, 9); RIM.position.set(X - 6, 6, -8); RIM.target.position.set(X, 0, 0);
  filmCam.position.set(30, 0, 0); dChair.position.set(['who', 'rabbit', 'scream'].includes(sh.id) ? -1.4 : 30, 0, 2.3); dChair.rotation.y = 0.35; for (const k of ['soft-4.8', 'soft4.8']) stage.userData[k].material.color.setHex(0xfff6e0);
  stage.userData.hideFront = stage.userData.hideFront || stage.children.filter((o) => o.isGroup && o.position.z > 0.5 && Math.abs(o.position.x) > 3.4 && o !== filmCam && o !== dChair); stage.userData.hideFront.forEach((o) => (o.visible = false));
  let shake = 0; takeCard.userData.on = 0; clapper.userData.on = 0;
  // ---------- helpers ----------
  const at = (p, x, z, ry = 0, y = 0) => { p.g.position.set(X + x, y, z); p.g.rotation.y = ry; blink(p, kk, p.seed % 7); p.body.scale.y = 1 + Math.sin(t * 2.2 + p.seed) * 0.012; };
  const eAt = (e, x, z, ry = 0, y = 0) => { e.g.position.set(X + x, y, z); e.g.rotation.y = ry; e.lids.forEach((l) => (l.position.y = (Math.floor(t * 12 + e.g.id * 7) % 41) < 2 ? 0.03 : 0.09)); e.neck.rotation.x = jig(t, 0.04, 0.4, e.g.id); };
  const bAt = (x, z, ry = 0, y = 0) => { bear.g.position.set(X + x, y, z); bear.g.rotation.y = ry; bBlink(bear, kk, 3); bear.body.scale.y = 1 + Math.sin(t * 2) * 0.015; };
  const eTalk = (e, sp) => { const v = vox(sp, t); e.lowBeak.position.y = -0.07 - v * 0.045; e.head.rotation.x = -v * 0.12; return v; };
  const bTalk = () => { const v = vox('BEAR', t); bear.mouth.scale.set(0.06 + v * 0.03, 0.02 + v * 0.06, 0.025); return v; };
  const pTalk = (p, sp, w = 1.1) => { const v = vox(sp, t); talkP(p, v, w); p.head.rotation.x = -v * 0.06 + jig(t, 0.015, 0.7, p.seed); return v; };
  const gest = (p, v, k = 1) => { p.arms[1].rotation.set(-0.5 - v * 0.7 * k + jig(t, 0.12, 1.3, p.seed), 0, 0.25 + v * 0.3); };
  const lineup = (y = 0.25, z = -0.6) => { eAt(EMU1, LN.EMU1, z, 0.1, y); bAt(LN.BEAR, z, 0.05, y); at(SELLER, LN.SELLER, z, 0, y); at(BAKER, LN.BAKER, z, 0, y); at(NAP, LN.NAP, z, -0.05, y); eAt(EMU2, LN.EMU2, z, -0.1, y); };
  const meeting = () => { for (const k of ['EMU1', 'EMU2']) eAt(CH[k], MT[k][0], MT[k][1], 0.1 * Math.sign(-MT[k][0])); bAt(MT.BEAR[0], MT.BEAR[1], 0.1); at(SELLER, MT.SELLER[0], MT.SELLER[1], -0.05); at(BAKER, MT.BAKER[0], MT.BAKER[1], -0.15); at(NAP, MT.NAP[0], MT.NAP[1], -0.25); };
  const holdSigns = (pump) => { [[EMU1.g, 0.65], [bear.g, 0.1], [SELLER.g, 0], [BAKER.g, 0.15], [NAP.g, 0.05]].forEach(([g, dy], i) => { const ph = Math.max(0, Math.sin(t * 7 + i * 1.3)) * pump; SIGNS[i].position.set(g.position.x + 0.28, g.position.y + 1.4 + dy + ph * 0.18, g.position.z + 0.15); SIGNS[i].rotation.z = (i % 2 ? 1 : -1) * 0.1 + Math.sin(t * 7 + i) * 0.06 * pump; });
    [SELLER, BAKER, NAP].forEach((p, i) => { p.arms[1].rotation.set(-2.5 - Math.max(0, Math.sin(t * 7 + (i + 2) * 1.3)) * 0.3 * pump, 0, 0.12); }); bear.arms[1].rotation.set(0, 0, 2.5 + Math.max(0, Math.sin(t * 7 + 1.3)) * 0.3 * pump); };
  const chantFaces = (on) => { if (!on) return; [SELLER, BAKER, NAP].forEach((p, i) => { const v = vox(['SELLER', 'BAKER', 'NAP'][i], t); talkP(p, v); browDown(p, 0.7); }); bTalk(); eTalk(EMU1, 'EMU1'); eTalk(EMU2, 'EMU2'); };
  const dirStage = (x = 0, z = 3.4, ry = Math.PI) => { at(DIR, x, z, ry); };
  const megaInHand = (p, i = 1) => { p.g.updateMatrixWorld(true); const h = handPos(p, i); mega.position.copy(h); mega.position.y += 0.04; mega.rotation.set(0, -p.g.rotation.y + Math.PI / 2, 0); };
  const confettiFall = (t0) => { const a = t - t0; if (a < 0) return; confetti.forEach((c, i) => { const r = rng(i * 7 + 1); const x0 = (r() - 0.5) * 9, z0 = (r() - 0.5) * 3 - 0.2; const fall = Math.min(4.6, a * (0.9 + r() * 0.6)); c.position.set(X + x0 + Math.sin(a * 3 + i) * 0.25, 4.9 - fall + (a < 0.35 ? (0.35 - a) * 2 : 0), z0); c.rotation.set(a * (2 + r() * 3), a * (1 + r() * 2), a * 1.5); }); };
  const rabChase = (t0, fromX, toX, zc, n = 18) => { rabbits.slice(0, n).forEach((r, i) => { const rr = rng(i * 31 + 7); const a = t - t0 - i * 0.07; if (a < 0) return; const d = Math.min(1, a / (2.2 + rr() * 0.6)); { const rx = X + lerp(fromX, toX, d) + (rr() - 0.5) * 0.6, rz = zc + (rr() - 0.5) * 1.6; r.g.position.set(rx, floorY(rx, rz, X), rz); } r.g.rotation.y = toX < fromX ? -Math.PI / 2 : Math.PI / 2; hop(r, t, i, 1); r.g.scale.setScalar(1.25); }); };

  // ================= 1 HOOK: strike =================
  if (sh.id === 'hook' || sh.id === 'hook2' || sh.id === 'hook3') { lineup(); holdSigns(t < TE('chant') ? 1 : 0.25); chantFaces(true); if (t > TE('chant')) [SELLER, BAKER, NAP].forEach((p) => { browDown(p, 0.6); mouthShape(p, 1.0, 0.4); }); }
  // ================= 2 OFFICE =================
  if (sh.z === 'office') {
    at(DIR, 0, 0.3, Math.PI); sitP(DIR, 0.56); offChair.position.set(0, 0, 0.35); offChair.rotation.y = 0; drawMonitor(Math.min(1, Math.max(0.05, (t - T('d1') + 1.6) / 2.5)), t > T('d1'));
    const v = pTalk(DIR, 'DIR', 1.2); look(DIR, 0, 0.25);
    if (t >= T('d1') && t < T('d2')) { const shock = K(t, [[T('d1') - 0.2, 0], [T('d1'), 1, EZ.back]]); DIR.arms.forEach((a, i) => a.rotation.set(-0.6 - shock * 1.5, 0, (i ? 1 : -1) * 0.4 * shock)); DIR.head.rotation.x -= shock * 0.12; DIR.g.position.y += SP(t, [[0, 0], [T('d1'), 0.06]], 3, 6); }
    if (t >= T('d2') - 0.4) { const turn = SP(t, [[0, 0], [T('d2') - 0.3, 1]], 1.8, 6); offChair.rotation.y = turn * 2.6; DIR.g.rotation.y = Math.PI + turn * 2.6; gest(DIR, v, 1.3); DIR.arms[0].rotation.set(-0.4 - v * 0.6, 0, -0.3); browDown(DIR, 0.5 + v * 0.4); if (t > T('d2') + 2.6 && t < T('d2') + 4.6) { DIR.arms[1].rotation.set(-2.2, 0, -0.6 + Math.sin(t * 14) * 0.2); } } // mimes eating
    if (t >= T('d3') - 0.3 && t < T('d3') + 1.3) { DIR.head.rotation.x = 0.1; look(DIR, 0, -0.4); lidsDown(DIR, 0.45); } // squint
    if (t >= T('d3') + 1.3 && t < T('d4')) { const pt = K(t, [[T('d3') + 1.3, 0], [T('d3') + 1.5, 1, EZ.back]]); DIR.arms[1].rotation.set(-1.6 * pt, 0, 0.1); browDown(DIR, 1); }
    if (t >= T('d4') - 0.3) { const up = K(t, [[T('d4') - 0.3, 0], [T('d4') + 0.15, 1, EZ.back]]); DIR.legs.forEach((l) => l.rotation.set(-1.45 * (1 - up), 0, 0)); DIR.g.position.y = lerp(0.2, 0, up); offChair.position.z = 0.35 + up * 0.35; DIR.arms[1].rotation.set(-1.4 * up - v * 0.3, 0, 0.15); megaInHand(DIR); DIR.g.scale.setScalar(1 + v * 0.03); }
    if (sh.id === 'rewind') { DIR.g.position.y += 0; }
  }
  // ================= 3 CALL + MEETING =================
  if (sh.id === 'call' || sh.id.startsWith('m_') || sh.id.startsWith('x_') || sh.id === 'three') {
    meeting(); dirStage(0, 3.3, Math.PI); const dirVisible = ['call', 'x_d6', 'x_d8', 'three'].includes(sh.id);
    // arrival walk (38.0-39.3): stars walk in from the wings
    const arr = K(t, [[T('d5') + 1.6, 0], [T('d5') + 3.4, 1, EZ.out]]);
    if (sh.id === 'call') { [EMU1, EMU2].forEach((e, i) => { e.g.position.x = X + lerp(i ? -6.5 : -7.5, MT[i ? 'EMU2' : 'EMU1'][0], arr); if (arr < 1) emuRun(e, t, 12, 0.5); }); bear.g.position.x = X + lerp(-6, MT.BEAR[0], arr); [SELLER, BAKER, NAP].forEach((p, i) => { p.g.position.x = X + lerp(6 + i * 0.8, MT[['SELLER', 'BAKER', 'NAP'][i]][0], arr); if (arr < 1) walk(p, t, 9, 0.5); }); }
    // DIR with megaphone on «يا نجوم» / yelling
    const vd = pTalk(DIR, 'DIR', 1.25); gest(DIR, vd, 1.2); if (t < T('d6') - 0.3 || sh.id === 'call') { DIR.arms[1].rotation.set(-1.45, 0, 0.12); megaInHand(DIR); DIR.g.scale.setScalar(1 + vd * 0.04); }
    // interest props
    sunnies.visible = t < T('e1_3') + 0.4; EMU1.g.updateMatrixWorld(true); { const hp = new THREE.Vector3(); EMU1.body.getWorldPosition(hp); beachBag.position.set(hp.x + 0.42, hp.y - 0.25, hp.z + 0.1); }
    EMU2.g.updateMatrixWorld(true); { const hp = new THREE.Vector3(); EMU2.body.getWorldPosition(hp); babyBlanket.position.set(hp.x, hp.y + 0.05, hp.z + 0.38); babyEgg.position.set(hp.x, hp.y + 0.1, hp.z + 0.43); babyEgg.rotation.z = Math.sin(t * 1.5) * 0.15; }
    nightcap.visible = true; bear.g.updateMatrixWorld(true); { const pw = new THREE.Vector3(); bear.arms[0].userData.paw.getWorldPosition(pw); pillow.position.set(pw.x + 0.05, pw.y + 0.15, pw.z + 0.1); } bear.arms[0].rotation.set(-0.6, 0, -0.35);
    SELLER.arms[0].rotation.set(-1.25, 0, -0.1); SELLER.arms[1].rotation.set(-1.2, 0, 0.25); SELLER.g.updateMatrixWorld(true); novel.position.copy(handPos(SELLER, 0)); novel.position.y += 0.12; novel.position.z += 0.06; novel.rotation.set(-0.5, 0, 0.1); pen.position.copy(handPos(SELLER, 1)); pen.position.y += 0.06; pen.rotation.set(0.5, 0, 0.4 + Math.sin(t * 10) * 0.2);
    BAKER.arms.forEach((a) => a.rotation.set(-1.25, 0, 0)); BAKER.g.updateMatrixWorld(true); { const h0 = handPos(BAKER, 0), h1 = handPos(BAKER, 1); cake.position.set((h0.x + h1.x) / 2, h0.y + 0.13, h0.z + 0.08); }
    NAP.head.rotation.y = Math.sin(t * 1.7) > 0.6 ? 1.1 : 0; look(NAP, 0, 0); browDown(NAP, -0.6);
    // per-line performances
    const v1 = eTalk(EMU1, 'EMU1'), v2 = eTalk(EMU2, 'EMU2'), vb = bTalk(), vs = pTalk(SELLER, 'SELLER'), vk = pTalk(BAKER, 'BAKER'), vn = pTalk(NAP, 'NAP', 1.2);
    if (t > T('e1_2') && t < TE('e1_2')) { EMU1.head.rotation.z = Math.sin(t * 2) * 0.15; EMU1.neck.rotation.x = -0.15; }
    if (t > T('e2_2') && t < TE('e2_2')) { EMU2.neck.rotation.x = 0.25 + Math.sin(t * 3) * 0.05; } // looks down at the egg
    if (t > T('b2') - 0.5 && t < TE('b2')) { const yawn = K(t, [[T('b2') - 0.5, 0], [T('b2'), 1], [T('b2') + 1.0, 0]]); bear.mouth.scale.set(0.06 + yawn * 0.05, 0.02 + yawn * 0.09 + vb * 0.04, 0.03); bear.arms[1].rotation.set(0, 0, 0.3 + yawn * 2.5); bear.lids.forEach((l) => (l.position.y = 0.11)); }
    if (t > T('s2') && t < TE('s2')) { SELLER.head.rotation.x = 0.25; look(SELLER, 0, -0.6); }
    if (t > T('k2') && t < TE('k2')) { BAKER.head.rotation.z = 0.12; }
    if (t > T('n2') && t < TE('n2')) { NAP.head.rotation.y = Math.sin(t * 6) > 0 ? 0.9 : -0.9; NAP.g.position.x += Math.sin(t * 40) * 0.006; browDown(NAP, -0.9); }
    if (sh.id === 'x_d6') { const v = vox('DIR', t); browDown(DIR, 0.8 + v * 0.2); grade.uniforms.red.value = 0.12 + v * 0.08; if (t > T('d7')) { DIR.arms[1].rotation.set(-1.6, 0, 0.0); } DIR.arms[0].rotation.set(-0.3, 0, -0.2 - v * 0.8); }
    if (t > T('e1_3') - 0.4 && t < TE('e1_3')) { const off = K(t, [[T('e1_3') - 0.4, 0], [T('e1_3'), 1]]); sunnies.position.y = 0.04 + off * 0.12; EMU1.neck.rotation.x = -0.2; EMU1.head.rotation.z = 0.2; }
    if (t > T('b3') && t < TE('b3')) { const tap = K(t, [[T('b3'), 0], [T('b3') + 0.3, 1, EZ.back]]); bear.arms[1].rotation.set(-1.2 * tap, 0, -0.9 * tap); bear.body.rotation.x = -0.12 * tap; nightcap.visible = false; }
    if (t > T('s3') && t < TE('s3')) { const up = K(t, [[T('s3'), 0], [T('s3') + 0.3, 1, EZ.back]]); SELLER.arms[0].rotation.set(-1.25 - up * 1.4, 0, -0.1); SELLER.g.updateMatrixWorld(true); novel.position.copy(handPos(SELLER, 0)); novel.position.y += 0.12; }
    if (sh.id === 'x_d8') { const v = vox('DIR', t); browDown(DIR, 0.9); if (t > T('d8') + 1.1) { const th = K(t, [[T('d8') + 1.1, 0], [T('d8') + 1.35, 1, EZ.back]]); DIR.arms[1].rotation.set(-2.6 * th, 0, 0.1); } DIR.g.scale.setScalar(1 + v * 0.03); }
    if (!dirVisible) { away(DIR.g); away(mega); }
    if (t >= T('three')) { const jaw = K(t, [[T('three'), 0], [T('three') + 0.12, 1, EZ.back]]); [SELLER, BAKER, NAP].forEach((p) => { mouthShape(p, 1.3, 0.6 + jaw * 2.2); browDown(p, -0.8); p.g.position.y = SP(t, [[0, 0], [T('three'), 0.12]], 3, 5); }); bear.mouth.scale.set(0.1, 0.1, 0.03); [EMU1, EMU2].forEach((e) => { e.lowBeak.position.y = -0.11; e.neck.rotation.x = -0.35 * jaw; }); NAP.g.rotation.z = 0; }
  }
  // ================= 5 MONTAGE (takes) =================
  if (sh.id.startsWith('t') && sh.id !== 'three' && sh.z === 'stage') {
    const card = (n, t0) => { if (t < t0 - 0.1 || t > t0 + 1.6) return; setTake(n); const pop = K(t, [[t0 - 0.1, 0], [t0 + 0.1, 1, EZ.back], [t0 + 1.3, 1], [t0 + 1.6, 0]]); takeCard.userData.on = pop; };
    if (sh.id === 't12') { dirStage(0, 2.6, Math.PI); pTalk(DIR, 'DIR', 1.2); DIR.arms[1].rotation.set(-1.4, 0, 0.12); megaInHand(DIR); card(12, T('d9')); clapper.userData.arm.rotation.z = K(t, [[T('d9') + 1.0, 0.55], [T('d9') + 1.25, 0, EZ.in]]); clapper.userData.on = 1; }
    if (sh.id === 't_e1') { eAt(EMU1, 0, -0.6, 0.15, 0.25); emuRun(EMU1, t, 16, 0.75); EMU1.body.position.y += 0; eTalk(EMU1, 'EMU1'); EMU1.neck.rotation.x = 0.45 + Math.sin(t * 16) * 0.06; sweat.position.set(X + 0.25, 2.05 - ((t * 1.3) % 0.4), -0.3); sweat.scale.set(0.035, 0.05, 0.035); tumble.position.set(X + K(t, [[T('e1_5'), 4.5], [TE('e1_5') + 0.4, -4.5, EZ.lin]]), 0.5 + Math.abs(Math.sin(t * 5)) * 0.25, -0.2); tumble.rotation.z = t * 6; tumble.scale.setScalar(1.8); }
    if (sh.id === 't27') { bAt(0, -0.4, 0.05, 0.25); nightcap.visible = true; const wake = K(t, [[T('b5') - 0.1, 0], [T('b5') + 0.12, 1, EZ.back]]); bear.lids.forEach((l) => (l.position.y = lerp(0.08, 0.18, wake))); bear.head.rotation.z = lerp(0.3 + Math.sin(t * 1.5) * 0.04, 0, wake); bear.body.scale.y = 1 + (1 - wake) * Math.sin(t * 2.6) * 0.03; bTalk(); if (wake > 0.5) { bear.arms.forEach((a, i) => a.rotation.set(-0.3, 0, (i ? 1 : -1) * 0.6 * SP(t, [[0, 0], [T('b5'), 1]], 3, 4))); bear.g.position.y += SP(t, [[0, 0], [T('b5'), 0.1]], 3, 5); }
      card(27, T('d10')); if (wake < 0.5) puff(smoke, 0, 3, X + 0.35, 1.75, -0.35, 0.05, ((t - T('d10')) * 0.6) % 1.1, 0.05, 0.4, 0.02); }
    if (sh.id === 't34') { at(SELLER, 0, -0.4, 0, 0.25); const vs = pTalk(SELLER, 'SELLER'); SELLER.arms[0].rotation.set(-1.3, 0, -0.1); SELLER.arms[1].rotation.set(-0.6 - vs * 1.4, 0, 0.5 + vs * 0.3); SELLER.g.updateMatrixWorld(true); novel.position.copy(handPos(SELLER, 0)); novel.position.y += 0.12; novel.position.z += 0.06; novel.rotation.set(-0.5, 0, 0.1); SELLER.head.rotation.z = Math.sin(t * 1.2) * 0.1; lidsDown(SELLER, 0.35); card(34, T('d11')); }
    if (sh.id === 't_d12') { dirStage(0, 2.6, Math.PI); const v = pTalk(DIR, 'DIR', 1.3); browDown(DIR, 1); grade.uniforms.red.value = 0.15; DIR.arms.forEach((a, i) => a.rotation.set(-0.4, 0, (i ? 1 : -1) * (0.6 + v * 1.4))); DIR.g.position.x += Math.sin(t * 50) * 0.01; }
    if (sh.id === 't_k') { at(BAKER, 0, -0.4, 0, 0.25); const vk = pTalk(BAKER, 'BAKER', 1.2); BAKER.arms[1].rotation.set(-1.15, 0, 0.1); BAKER.arms[0].rotation.set(-0.9 + (vk > 0.2 ? Math.sin(t * 28) * 0.08 : 0), 0, -0.3); BAKER.g.updateMatrixWorld(true); calc.position.copy(handPos(BAKER, 1)); calc.position.y += 0.09; calc.position.z += 0.04; calc.rotation.set(-0.9, 0, 0); browDown(BAKER, -0.3); }
    if (sh.id === 't47') { const nx = K(t, [[T('n4') - 1.4, 4.8], [TE('n4') + 0.6, -5.0, EZ.lin]]); at(NAP, nx, 0.9, -Math.PI / 2); walk(NAP, t, 18, 0.95); NAP.arms.forEach((a, k) => a.rotation.set(-1.2 + Math.sin(t * 18 + k * 3) * 0.7, 0, (k ? 1 : -1) * 1.4)); pTalk(NAP, 'NAP', 1.3); talkP(NAP, Math.max(0.5, vox('NAP', t))); browDown(NAP, -0.9); napHat.rotation.z = Math.sin(t * 17) * 0.25;
      rabChase(T('n4') - 1.0, 5.6, -5.2, 1.0, 16); card(47, T('d13')); }
  }
  // ================= 6 NIGHT MEETING =================
  if (sh.z === 'trailer') {
    candle.position.set(X, 0, 0.15); candleLight.intensity = 2.0 + Math.sin(t * 13) * 0.25 + Math.sin(t * 7.3) * 0.15; flame.scale.set(0.024, 0.03 * (1.6 + Math.sin(t * 15) * 0.2), 0.024);
    at(SELLER, -0.8, 0.1, 0.5); at(BAKER, -0.3, -0.55, 0.2); at(NAP, 0.5, 0.15, -0.5); bAt(1.1, -0.35, -0.45); eAt(EMU1, -1.35, -0.75, 0.35); eAt(EMU2, 1.55, -0.95, -0.4); EMU1.legs.forEach((l) => l.scale.setScalar(1));
    const vs = pTalk(SELLER, 'SELLER'), vk = pTalk(BAKER, 'BAKER'), vn = pTalk(NAP, 'NAP', 1.2); bTalk(); eTalk(EMU1, 'EMU1'); eTalk(EMU2, 'EMU2');
    [SELLER, BAKER, NAP].forEach((p) => { look(p, 0, -0.3); p.head.rotation.x = 0.12; }); gest(SELLER, vs, 0.8); gest(BAKER, vk, 1);
    if (t > T('b6') && t < TE('b6')) { bear.lids.forEach((l) => (l.position.y = 0.12)); if (t > T('b6') + 3.2) { bear.mouth.scale.set(0.1, 0.09, 0.03); bear.brows.forEach((b) => (b.position.y = 0.15)); } }
    const rise = K(t, [[T('n5') - 0.15, 0], [T('n5') + 0.1, 1, EZ.back], [TE('n5') + 0.3, 1], [TE('n5') + 0.7, 0]]); NAP.g.position.y = rise * 0.15; NAP.arms[1].rotation.set(-2.8 * rise, 0, 0.1); browDown(NAP, 0.9 * rise); if (rise > 0.3) look(NAP, 0, 0.3);
    if (sh.id === 'night_e1') { away(SELLER.g); away(BAKER.g); L.hemi.intensity = 0.22; }
    if (sh.id === 'night_e2') { away(bear.g); away(NAP.g); L.hemi.intensity = 0.22; }
    if (t > T('e1_6')) { EMU1.neck.rotation.x = -0.1; EMU1.head.rotation.z = 0.15; }
    if (t > T('e2_4') - 0.1) { const lean = K(t, [[T('e2_4') - 0.1, 0], [T('e2_4') + 0.15, 1, EZ.back]]); EMU2.neck.rotation.x = 0.35 * lean; [SELLER, BAKER, NAP].forEach((p) => { browDown(p, 0.8 * lean); look(p, 0.3, 0.2); }); }
  }
  // ================= 7 STRIKE + NEGOTIATION =================
  if (sh.id === 'strike' || sh.id.startsWith('s_') || sh.id === 'alf') {
    lineup(); const chantOn = t < TE('chant2') - 0.3; holdSigns(chantOn ? 1 : 0.15); chantFaces(true);
    const dx = K(t, [[T('d14') - 0.6, 5.5], [T('d14') + 0.9, 0.2, EZ.out]]); dirStage(dx, 2.4, Math.PI + (dx > 1 ? -1.3 : 0)); if (dx > 0.3) walk(DIR, t, 10, 0.5); const vd = pTalk(DIR, 'DIR', 1.25); DIR.arms[1].rotation.set(-1.45, 0, 0.12); megaInHand(DIR);
    if (t > T('b7') - 0.3 && t < TE('b7') + 0.5) { const st = K(t, [[T('b7') - 0.3, 0], [T('b7') + 0.2, 1, EZ.back]]); bear.g.position.z += st * 0.9; bear.g.position.y = lerp(0.25, 0.25, st); bear.brows.forEach((b, i) => { b.rotation.z = -(i ? 1 : -1) * 0.45; b.position.y = 0.155; }); }
    if (t > T('d15') - 0.2 && t < T('alf')) { DIR.lids.forEach((l) => (l.position.y = 0.12)); browDown(DIR, 0.6); DIR.mouth.rotation.z = 0.25; if (t > T('d16')) { DIR.arms[0].rotation.set(-1.1, 0, -0.3 - vd * 0.6); } }
    if (t >= T('alf')) { const jaw = K(t, [[T('alf'), 0], [T('alf') + 0.12, 1, EZ.back]]); [SELLER, BAKER, NAP].forEach((p) => { mouthShape(p, 1.3, 0.8 + jaw * 2); browDown(p, -0.9); p.g.position.y = 0.25 + SP(t, [[0, 0], [T('alf'), 0.14]], 3, 5); }); SIGNS.forEach((g) => (g.position.y -= jaw * 0.3)); bear.mouth.scale.set(0.1, 0.1, 0.03); [EMU1, EMU2].forEach((e) => (e.lowBeak.position.y = -0.11)); shake = Math.max(0, 0.03 - (t - T('alf')) * 0.05); }
  }
  // ================= 8 APPEAL to camera (4th wall) =================
  if (sh.id.startsWith('a_')) {
    lineup(); sunnies.visible = sh.id === 'a_e1';
    const vv = { EMU1: eTalk(EMU1, 'EMU1'), EMU2: eTalk(EMU2, 'EMU2'), BEAR: bTalk(), SELLER: pTalk(SELLER, 'SELLER'), BAKER: pTalk(BAKER, 'BAKER', 1.2), NAP: pTalk(NAP, 'NAP', 1.2) };
    if (sh.id === 'a_e1') { EMU1.head.rotation.z = K(t, [[T('e1_8'), 0], [T('e1_8') + 0.4, 0.25, EZ.back]]) + Math.sin(t * 2) * 0.05; EMU1.neck.rotation.x = -0.2 + K(t, [[T('e1_8') + 1.5, 0], [T('e1_8') + 2.0, 0.35, EZ.back]]); sunnies.position.y = 0.04 + K(t, [[T('e1_8') + 3.5, 0], [T('e1_8') + 3.8, 0.13, EZ.back]]); }
    if (sh.id === 'a_e2') { EMU2.head.rotation.y = 0.2; EMU2.lids.forEach((l) => (l.position.y = 0.06)); }
    if (sh.id === 'a_b') { const pt = K(t, [[T('b9'), 0], [T('b9') + 0.3, 1, EZ.back], [T('b9') + 1.6, 1], [T('b9') + 1.9, 0]]); bear.arms[1].rotation.set(-1.4 * pt, 0, 0.2); if (t > T('b9') + 1.9) { nightcap.visible = true; bear.lids.forEach((l) => (l.position.y = 0.1)); bear.head.rotation.z = 0.2; } }
    if (sh.id === 'a_s') { SELLER.arms[0].rotation.set(-1.4, 0, -0.1); SELLER.g.updateMatrixWorld(true); novel.position.copy(handPos(SELLER, 0)); novel.position.y += 0.14; novel.position.z += 0.1; novel.rotation.set(0, 0, 0.05); if (t > TE('s8') - 1.6) { SELLER.head.rotation.y = 0.35; look(SELLER, 0.6, 0.3); SELLER.arms[1].rotation.set(-2.4, 0, -0.6); } }
    if (sh.id === 'a_k') { BAKER.arms[1].rotation.set(-1.1, 0, 0.1); BAKER.g.updateMatrixWorld(true); calc.position.copy(handPos(BAKER, 1)); calc.position.y += 0.09; calc.rotation.set(-0.6, 0, 0); if (t > TE('k7') - 1.2) { look(BAKER, 0.5, -0.4); BAKER.head.rotation.x = 0.2; } }
    if (sh.id === 'a_n') { NAP.head.rotation.y = t > T('n7') + 2.0 ? 0.85 : 0; browDown(NAP, -0.8); NAP.g.position.x += Math.sin(t * 35) * 0.004; if (t > T('n7') + 2.4) rabChase(T('n7') + 2.4, 6, 3.4, 0.3, 6); }
  }
  // ================= 9 COUNTER + CONFETTI =================
  if (sh.id === 'count') {
    lineup(); const n = t < T('count') ? 0 : Math.min(1000, Math.floor(Math.pow(Math.min(1, (t - T('count')) / 2.45), 0.6) * 1000)); drawCounter(t >= T('drop') ? 999 : n);
    [SELLER, BAKER, NAP].forEach((p) => { look(p, 0, 0.8); p.head.rotation.x = -0.35; }); [EMU1, EMU2].forEach((e) => (e.neck.rotation.x = -0.3)); bear.head.rotation.x = -0.3;
    const party = t > T('hey') - 0.1 && t < T('drop'); if (party) { const jmp = (i) => Math.max(0, Math.sin(t * 9 + i)) * 0.25; [SELLER, BAKER, NAP].forEach((p, i) => { p.g.position.y = 0.25 + jmp(i); p.arms.forEach((a, k) => a.rotation.set(-0.3, 0, (k ? 1 : -1) * (2.4 + Math.sin(t * 9 + i) * 0.2))); pTalk(p, ['SELLER', 'BAKER', 'NAP'][i]); mouthShape(p, 1.4, 1.6 + vox(['SELLER', 'BAKER', 'NAP'][i], t)); }); bear.arms.forEach((a, k) => a.rotation.set(0, 0, (k ? 1 : -1) * 2.6)); bear.g.position.y = 0.25 + jmp(3); bHappy(bear); [EMU1, EMU2].forEach((e, i) => { e.g.position.y = 0.25 + jmp(4 + i); }); confettiFall(T('hey') - 0.1); }
    if (t >= T('drop')) { const fz = 1; [SELLER, BAKER, NAP].forEach((p) => { mouthShape(p, 1.0, 1.2); browDown(p, -0.7); p.g.position.y = 0.25; }); bear.mouth.scale.set(0.07, 0.07, 0.03); confettiFall(T('hey') - 0.1); }
  }
  // ================= 10 WHO + RABBIT + SCREAM =================
  if (sh.id === 'who' || sh.id === 'rabbit' || sh.id === 'scream') {
    lineup(); drawCounter(999); dirStage(0, 2.6, Math.PI); const vd = pTalk(DIR, 'DIR', 1.3); browDown(DIR, 0.9); DIR.arms.forEach((a, i) => a.rotation.set(-0.4, 0, (i ? 1 : -1) * (0.5 + vd))); grade.uniforms.red.value = sh.id === 'who' ? 0.12 : 0;
    const r = rabbits[45]; r.g.position.set(X - 1.4, 0.62, 2.3); r.g.rotation.y = 0.35 + (t > T('n9') - 1.36 ? K(t, [[T('n9') - 1.36, 0], [T('n9') - 0.96, -0.6, EZ.back]]) : 0); r.g.scale.setScalar(1.6); r.body.position.y = 0.12; r.head.rotation.x = -0.15; r.pupils.forEach((p) => p.scale.copy(p.userData.base).multiplyScalar(0.85)); r.ears.forEach((e, i) => e.rotation.set(0, 0, (i ? 1 : -1) * 0.25));
    r.g.updateMatrixWorld(true); const rp = new THREE.Vector3(); r.head.getWorldPosition(rp); rabPhone.position.set(rp.x + 0.03, rp.y - 0.12, rp.z + 0.2); rabPhone.rotation.set(-0.4, r.g.rotation.y, 0); rabScreen.material.color.setHex(t > T('d17') + 4.9 ? 0xffd0d8 : 0xbfe0ff);
    if (sh.id === 'scream') { const vn = vox('NAP', t); talkP(NAP, Math.max(0.7, vn) * 1.2, 1.4); browDown(NAP, -1); NAP.arms.forEach((a, k) => a.rotation.set(-0.3, 0, (k ? 1 : -1) * 2.3)); NAP.g.position.y = 0.25 + SP(t, [[0, 0], [T('n9'), 0.12]], 3, 5); napHat.position.y = 0.19 + K(t, [[T('n9'), 0], [T('n9') + 0.25, 0.25, EZ.back]]); shake = 0.025;
      rabbits.slice(0, 40).forEach((rb, i) => { const rr = rng(i * 13 + 2); const a = t - T('n9') - i * 0.04; if (a < 0) return; const side = i % 2 ? 1 : -1; const d = Math.min(1, a / 1.6); { const rx = X + side * lerp(6, 0.6 + rr() * 3, d), rz = lerp(-1.5, 2.6, rr()); rb.g.position.set(rx, floorY(rx, rz, X), rz); } rb.g.rotation.y = -side * Math.PI / 2; hop(rb, t, i, 1); rb.g.scale.setScalar(1.25); }); }
  }

  // ---------- camera ----------
  let C, Lk, fov = sh.fov || 30;
  if (sh.on) { const [nm, dist, side, hf = 0.62] = sh.on; const g = (CH[nm].g); const gx = g.position.x - X, gz = g.position.z, gy = g.position.y; const h = HGT[nm]; const push = 1 - u * 0.08;
    Lk = [gx, gy + h * hf, gz]; C = [gx + side * dist * push * 0.6, gy + h * hf + 0.08, gz + dist * push]; fov = 30; }
  else if (sh.follow) { const nx = Math.max(-3.6, Math.min(3.8, NAP.g.position.x - X)); C = [nx + 0.9, 1.45, 5.6]; Lk = [nx - 0.3, 0.85, 0.9]; }
  else { C = lerp3(sh.cam[0], sh.cam[1], u); Lk = lerp3(sh.look[0], sh.look[1], u); }
  if (VERT) { // 9:16 overrides: pull wide shots back & up so whole bodies (and signs/counter) fit
    const wide = { hook: [0, 2.3, 10.5, 0, 1.55, -0.6], three: [0, 1.9, 9.2, 0, 1.15, 0.9], strike: [0, 2.2, 10.0, 0, 1.5, -0.4], alf: [0, 2.2, 10.0, 0, 1.5, -0.4], count: [0, 2.6, 10.8, 0, 2.6, -1.2] }[sh.id];
    if (wide) { C = [wide[0], wide[1] - q * 0.1, wide[2] - q * 0.5]; Lk = [wide[3], wide[4], wide[5]]; }
    if (sh.id === 'off_a') { C = [0.2, 1.35, 2.3]; Lk = [0, 1.15, 0.2]; }
    if (sh.on || ['off_c', 'x_d8', 's_d15', 'who', 't27', 'night2', 'rabbit', 'scream', 't_d12'].includes(sh.id)) { const dv = [C[0] - Lk[0], C[1] - Lk[1], C[2] - Lk[2]]; C = [Lk[0] + dv[0] * 1.25, Lk[1] + dv[1] * 1.25 + 0.05, Lk[2] + dv[2] * 1.25]; }
  }
  C = [C[0] + X, C[1], C[2]]; Lk = [Lk[0] + X, Lk[1], Lk[2]];
  C0 = () => C; L0 = () => Lk;
  if (shake) { const r = rng(j * 97 + 3); C = [C[0] + (r() - 0.5) * shake, C[1] + (r() - 0.5) * shake, C[2]]; }
  { const hh = 0.008; C = [C[0] + Math.sin(t * 1.3) * hh + Math.sin(t * 2.9) * hh * 0.5, C[1] + Math.sin(t * 1.7 + 1) * hh * 0.8, C[2]]; }
  // feet on the floor for every visible character (riser = 0.25)
  for (const g of [EMU1.g, EMU2.g, bear.g, SELLER.g, BAKER.g, NAP.g, DIR.g]) { if (g.position.y < -50) continue; }
  // crew-held take card + clapper in front of lens
    if (takeCard.userData.on > 0.01 || clapper.userData.on) { const c = new THREE.Vector3(...C), d = new THREE.Vector3(...Lk).sub(c).normalize(), r = new THREE.Vector3().crossVectors(d, new THREE.Vector3(0, 1, 0)).normalize(); const on = takeCard.userData.on || 0;
      if (on > 0.01) { takeCard.position.copy(c).addScaledVector(d, 1.1).addScaledVector(r, -0.42).add(new THREE.Vector3(0, -0.18 - (1 - on) * 0.6, 0)); takeCard.lookAt(c); takeCard.scale.setScalar(0.55); }
      if (clapper.userData.on) { clapper.position.copy(c).addScaledVector(d, 1.0).addScaledVector(r, 0.38).add(new THREE.Vector3(0, -0.2 - K(t, [[T('d9') + 1.4, 0], [T('d9') + 1.8, 0.9, EZ.in]]), 0)); clapper.lookAt(c); clapper.scale.setScalar(0.55); clapper.userData.on = 0; } }
  
  if (!['call', 't47', 'hook2'].includes(sh.id)) { const main = MAIN[sh.id] || []; const ends = [[C, Lk]];
    if (!sh.on) for (const uu of [0, 1]) { const c = lerp3(sh.cam[0], sh.cam[1], uu), l = lerp3(sh.look[0], sh.look[1], uu); ends.push([[c[0] + X, c[1], c[2]], [l[0] + X, l[1], l[2]]]); }
    for (const [nm, g] of [['EMU1', EMU1.g], ['EMU2', EMU2.g], ['BEAR', bear.g], ['SELLER', SELLER.g], ['BAKER', BAKER.g], ['NAP', NAP.g], ['DIR', DIR.g]]) { if (main.includes(nm) || g.position.y < -50) continue; _cb.setFromObject(g); let cut = false;
      for (const [c, l] of ends) { _tc.position.set(...c); _tc.lookAt(...l); _tc.fov = Math.min(88, fov * FOVK); _tc.aspect = W / H; _tc.updateProjectionMatrix(); _tc.updateMatrixWorld(true); let x0 = 9, x1 = -9, y0 = 9, y1 = -9, beh = false; for (let i = 0; i < 8; i++) { _cv.set(i & 1 ? _cb.max.x : _cb.min.x, i & 2 ? _cb.max.y : _cb.min.y, i & 4 ? _cb.max.z : _cb.min.z); const d = _cv.clone().applyMatrix4(_tc.matrixWorldInverse); if (d.z > -0.05) { beh = true; continue; } _cv.project(_tc); x0 = Math.min(x0, _cv.x); x1 = Math.max(x1, _cv.x); y0 = Math.min(y0, _cv.y); y1 = Math.max(y1, _cv.y); }
        const vis = x1 > -1 && x0 < 1 && y1 > -1 && y0 < 1; const inside = x0 > -0.97 && x1 < 0.97 && y1 < 0.97; if ((vis && !inside) || beh) cut = true; }
      if (cut) { away(g); if (nm === 'DIR') away(mega); if (nm === 'EMU1') { away(beachBag); } if (nm === 'EMU2') { away(babyEgg); away(babyBlanket); } if (nm === 'SELLER') { away(novel); away(pen); } if (nm === 'BAKER') { away(cake); away(calc); } if (nm === 'BEAR') away(pillow); const si = ['EMU1', 'BEAR', 'SELLER', 'BAKER', 'NAP'].indexOf(nm); if (si >= 0) away(SIGNS[si]); } } }
  cam.position.set(...C); cam.lookAt(...Lk); cam.fov = Math.min(88, fov * FOVK); cam.updateProjectionMatrix();
  bokeh.uniforms.focus.value = cam.position.distanceTo(new THREE.Vector3(...Lk)); bokeh.uniforms.aperture.value = 0.0007;
  window.__k = j; composer.render(); return true;
};
let C0 = () => [0, 0, 0], L0 = () => [0, 0, 0]; const _tc = cam.clone(), _cb = new THREE.Box3(), _cv = new THREE.Vector3();
window.__S = S; window.__cam = cam;
window.__shot = () => { const t = (window.__k || 0) / FPS; return (SH.find((s) => t >= s.t[0] && t < s.t[1]) || SH[SH.length - 1]).id; };
DIR.g.name = 'DIR'; SELLER.g.name = 'SELLER'; BAKER.g.name = 'BAKER'; NAP.g.name = 'NAP'; bear.g.name = 'BEAR'; EMU1.g.name = 'EMU1'; EMU2.g.name = 'EMU2';
const MAIN = { call: [], hook2: [], t47: ['NAP'], night_s: ['SELLER'], night_b: ['BEAR'], night_k: ['BAKER'], night_n: ['NAP'], night_e1: ['EMU1'], night_e2: ['EMU2'], x_d6: ['DIR'], x_d8: ['DIR'], t_d12: ['DIR'], s_d15: ['DIR'], who: ['DIR'], night: ['SELLER', 'BAKER', 'NAP'], night2: ['SELLER', 'BAKER', 'NAP', 'BEAR'], a_e1: ['EMU1'], a_e2: ['EMU2'], a_b: ['BEAR'], a_s: ['SELLER'], a_k: ['BAKER'], a_n: ['NAP'], scream: ['NAP'], hook: ['EMU1', 'BEAR', 'SELLER', 'BAKER', 'NAP', 'EMU2'], off_b: ['DIR'], off_c: ['DIR'], m_e1: ['EMU1'], m_e2: ['EMU2'], m_b: ['BEAR'], m_s: ['SELLER'], m_k: ['BAKER'], m_n: ['NAP'], x_e1: ['EMU1'], x_b: ['BEAR'], x_s: ['SELLER'], three: ['EMU1', 'EMU2', 'BEAR', 'SELLER', 'BAKER', 'NAP'], t_e1: ['EMU1'], t27: ['BEAR'], t34: ['SELLER'], t_k: ['BAKER'], strike: ['EMU1', 'BEAR', 'SELLER', 'BAKER', 'NAP'], alf: ['EMU1', 'BEAR', 'SELLER', 'BAKER', 'NAP', 'EMU2'], count: ['BEAR', 'SELLER', 'BAKER', 'NAP'] };
window.__subjects = () => { const m = MAIN[window.__shot()] || []; return [DIR, SELLER, BAKER, NAP].map((p) => ({ name: p.g.name, obj: p.g, main: m.includes(p.g.name) })).concat([bear, EMU1, EMU2].map((c) => ({ name: c.g.name, obj: c.g, main: m.includes(c.g.name) }))); };
window.ready = true;
