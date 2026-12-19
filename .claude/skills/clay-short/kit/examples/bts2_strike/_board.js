
// ================= STORYBOARD PREVIEW (static key poses, one frame per beat) =================
const grade = new ShaderPass({ uniforms: { tDiffuse: { value: null }, night: { value: 0 }, vib: { value: TH.vib }, lift: { value: new THREE.Vector3(...TH.lift) } }, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: 'uniform sampler2D tDiffuse; uniform float night; uniform float vib; uniform vec3 lift; varying vec2 vUv; void main(){ vec4 c = texture2D(tDiffuse, vUv); vec3 x = c.rgb; float l = dot(x, vec3(0.299,0.587,0.114)); float mx = max(x.r, max(x.g, x.b)), mn = min(x.r, min(x.g, x.b)); float sat = mx - mn; float skin = smoothstep(0.08, 0.0, abs(x.r - x.g - 0.12)) * step(x.b, x.g); x = mix(vec3(l), x, mix(vib, 1.0, skin) + (1.0 - sat) * 0.08); x += lift * (1.0 - l); x = mix(x, smoothstep(-0.02, 1.02, x), 0.25); x = mix(x, x * vec3(0.6, 0.7, 1.0) + vec3(0.03, 0.03, 0.08), night); float v = smoothstep(1.35, 0.45, length((vUv - 0.5) * vec2(1.6, 1.0)) * 1.2); x *= mix(0.93, 1.0, v); gl_FragColor = vec4(clamp(x, 0.0, 1.0), c.a); }' });
composer.addPass(grade);
const sitP = (p, seatY) => { p.legs.forEach((l) => l.rotation.set(-1.45, 0, 0)); p.g.position.y = seatY - 0.36; };
const PROPS = [mega, bottle, cig, clapper, tumble, sweat, invoice, calc, bonkSign, ...stars, ...smoke, ...steam, ...dust, ...PROPS2];
const B = [
  { z: 'stage', cam: [0, 1.7, 6.6], look: [0, 1.1, -0.4], fov: 32, id: 'strike' },
  { z: 'office', cam: [1.5, 1.55, 2.6], look: [-0.1, 1.15, -0.9], fov: 32, id: 'office' },
  { z: 'stage', cam: [0.3, 1.6, 6.2], look: [0, 1.0, 0.6], fov: 32, id: 'meeting' },
  { z: 'stage', cam: [-0.3, 1.35, 4.6], look: [-0.6, 1.1, 2.6], fov: 30, id: 'explode' },
  { z: 'stage', cam: [0.6, 1.3, 3.6], look: [0.0, 0.9, 0.4], fov: 30, id: 'take' },
  { z: 'trailer', cam: [0.4, 1.3, 3.2], look: [0, 0.75, -0.2], fov: 32, id: 'night', night: 1 },
  { z: 'stage', cam: [0.4, 1.7, 7.0], look: [0, 1.1, 0.4], fov: 32, id: 'negotiate' },
  { z: 'stage', cam: [-1.1, 1.9, 3.4], look: [-1.3, 1.6, -0.2], fov: 30, id: 'appeal' },
  { z: 'stage', cam: [0, 2.4, 8.2], look: [0, 2.4, -1.5], fov: 36, id: 'counter' },
  { z: 'stage', cam: [-0.7, 1.25, 4.9], look: [-1.4, 0.85, 2.3], fov: 28, id: 'rabbit' },
];
window.NFRAMES = B.length;
window.draw = (j) => { const sh = B[j]; const X = zones[sh.z].position.x;
  PEOPLE.forEach((p) => { poseReset(p); away(p.g); p.g.rotation.x = 0; }); [EMU1, EMU2].forEach((e) => { emuReset(e); away(e.g); }); bearReset(bear); away(bear.g); rabbits.forEach((r) => { rReset(r); away(r.g); }); PROPS.forEach(away);
  sunnies.visible = false; nightcap.visible = false; candleLight.intensity = 0; filmCam.position.set(30, 0, 0); dChair.position.set(sh.id === 'rabbit' ? -1.4 : 30, 0, 2.3); dChair.rotation.y = 0.35;
  S.background.setHex(TH.bg[sh.z] ?? 0xf0f0f0); L.hemi.intensity = sh.night ? 0.12 : 1.45; L.key.intensity = sh.night ? 0.08 : 2.5; grade.uniforms.night.value = sh.night ? 0.85 : 0;
  spots.forEach((s, i) => { s.intensity = 0; beams[i].material.opacity = 0; }); L.key.target.position.set(X, 0, 0); L.key.position.set(X + 5, 11, 9); RIM.position.set(X - 6, 6, -8); RIM.target.position.set(X, 0, 0);
  const at = (p, x, z, ry = 0, y = 0) => { p.g.position.set(X + x, y, z); p.g.rotation.y = ry; };
  const lineup = (y = 0.25, z = -0.6, xs = [-2.6, -1.3, 0, 1.3, 2.6]) => { EMU1.g.position.set(X + xs[0], y, z); bear.g.position.set(X + xs[1], y, z); at(SELLER, xs[2], z, 0, y); at(BAKER, xs[3], z, 0, y); at(NAP, xs[4], z, 0, y); };
  if (sh.id === 'strike' || sh.id === 'negotiate') { lineup(); [EMU1.g, bear.g, SELLER.g, BAKER.g, NAP.g].forEach((g, i) => { SIGNS[i].position.set(g.position.x + 0.28, 1.6 + (i === 0 ? 0.65 : 0), -0.45); SIGNS[i].rotation.z = (i % 2 ? 1 : -1) * 0.12; }); [SELLER, BAKER, NAP].forEach((p) => { p.arms[1].rotation.set(-2.6, 0, 0.1); mouthShape(p, 1.3, 1.8); browDown(p, 0.6); }); bear.mouth.scale.set(0.09, 0.07, 0.03); bear.arms[1].rotation.set(0, 0, 2.6);
    if (sh.id === 'negotiate') { at(DIR, 0.3, 2.2, Math.PI); DIR.arms[1].rotation.set(-1.4, 0, 0.1); DIR.g.updateMatrixWorld(true); mega.position.copy(handPos(DIR, 1)); mega.rotation.set(0, -Math.PI / 2, 0); } }
  if (sh.id === 'office') { at(DIR, 0.0, 0.25, Math.PI + 0.35); sitP(DIR, 0.56); look(DIR, 0, 0.3); mouthShape(DIR, 1.2, 2.2); DIR.arms.forEach((a, i) => a.rotation.set(-2.4, 0, (i ? 1 : -1) * 0.5)); drawMonitor(1, true); offChair.position.set(0, 0, 0.35); }
  if (sh.id === 'meeting') { lineup(0, 0.4, [-2.4, -1.2, 0, 1.2, 2.4]); sunnies.visible = true; beachBag.position.set(X - 2.15, 0.85, 0.55); EMU2.g.position.set(X + 3.4, 0, -0.2); babyBlanket.position.set(X + 3.4, 1.0, 0.15); babyEgg.position.set(X + 3.4, 1.05, 0.22);
    nightcap.visible = true; pillow.position.set(X - 0.85, 0.9, 0.55); novel.position.set(X + 0.18, 0.75, 0.6); novel.rotation.x = -0.3; SELLER.arms[1].rotation.set(-1.2, 0, 0); cake.position.set(X + 1.2, 0.85, 0.65); BAKER.arms.forEach((a) => a.rotation.set(-1.3, 0, 0)); look(NAP, -0.8, 0); browDown(NAP, -0.6); mouthShape(NAP, 0.9, 1.4); NAP.head.rotation.y = 0.6; }
  if (sh.id === 'explode') { at(DIR, -0.6, 2.6, Math.PI + 0.2); mouthShape(DIR, 1.5, 2.6); browDown(DIR, 1); DIR.arms.forEach((a, i) => a.rotation.set(-0.3, 0, (i ? 1 : -1) * 2.4)); for (let k = 0; k < 2; k++) { const s = steam[k]; s.position.set(X - 0.6 + (k ? 0.28 : -0.28), 1.2, 2.6); s.scale.setScalar(0.08); } }
  if (sh.id === 'take') { bear.g.position.set(X, 0.25, -0.2); nightcap.visible = true; bear.lids.forEach((l) => (l.position.y = 0.08)); bear.head.rotation.z = 0.25; takeCard.position.set(X + 0.75, 1.1, 1.2); takeCard.rotation.y = -0.4; setTake(27); for (let k = 0; k < 3; k++) { const z = smoke[k]; z.position.set(X + 0.35 + k * 0.1, 1.55 + k * 0.12, 0); z.scale.setScalar(0.03 + k * 0.012); z.material.opacity = 0.7; } }
  if (sh.id === 'night') { candle.position.set(X, 0, 0.15); candleLight.intensity = 2.2; [[SELLER, -0.75, 0.6], [BAKER, -0.45, -0.85], [NAP, 0.6, 0.7]].forEach(([p, x, ry]) => at(p, x, -0.2 + Math.abs(x) * 0.1, ry)); bear.g.position.set(X + 0.95, 0, -0.45); bear.g.rotation.y = -0.5; EMU1.g.position.set(X - 0.1, 0, -1.2); look(SELLER, 0.6, -0.3); mouthShape(SELLER, 0.9, 0.9); }
  if (sh.id === 'appeal') { EMU1.g.position.set(X - 1.3, 0.25, -0.2); sunnies.visible = true; EMU1.head.rotation.z = 0.25; }
  if (sh.id === 'counter') { lineup(0.25, -0.2); drawCounter(1000); [EMU1.g, bear.g, SELLER.g, BAKER.g, NAP.g].forEach((g) => (g.position.y += 0.25)); [SELLER, BAKER, NAP].forEach((p) => { p.arms.forEach((a, i) => a.rotation.set(-0.3, 0, (i ? 1 : -1) * 2.5)); mouthShape(p, 1.4, 2.0); }); bear.arms.forEach((a, i) => a.rotation.set(0, 0, (i ? 1 : -1) * 2.6)); for (let i = 0; i < 90; i++) { const r = rng(i); confetti[i].position.set(X + (r() - 0.5) * 8, 0.6 + r() * 4, (r() - 0.5) * 3); confetti[i].rotation.set(r() * 6, r() * 6, 0); } }
  if (sh.id === 'rabbit') { const r = rabbits[0]; r.g.position.set(X - 1.4, 0.62, 2.3); r.g.rotation.y = 0.35; r.g.scale.setScalar(1.6); r.body.position.y = 0.12; rabPhone.position.set(X - 1.36, 0.95, 2.48); rabPhone.rotation.set(-0.3, 0.35, 0); r.pupils.forEach((p) => p.scale.copy(p.userData.base).multiplyScalar(0.8)); }
  cam.position.set(X + sh.cam[0], sh.cam[1], sh.cam[2]); cam.lookAt(X + sh.look[0], sh.look[1], sh.look[2]); cam.fov = sh.fov; cam.updateProjectionMatrix(); bokeh.uniforms.focus.value = cam.position.distanceTo(new THREE.Vector3(X + sh.look[0], sh.look[1], sh.look[2])); bokeh.uniforms.aperture.value = 0.0008;
  for (const g of [EMU1.g, EMU2.g, bear.g, SELLER.g, BAKER.g, NAP.g, DIR.g]) if (g.position.y > -50 && g !== DIR.g) plant(g, g.position.y > 0.2 ? 0.25 : 0);
  composer.render(); return true; };
window.ready = true;
