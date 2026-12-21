// ================= hook concepts: draw(k), k = opening*3 + beat =================
const grade = new ShaderPass({ uniforms: { tDiffuse: { value: null } }, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: 'uniform sampler2D tDiffuse; varying vec2 vUv; void main(){ vec4 c = texture2D(tDiffuse, vUv); vec3 x = c.rgb; float l = dot(x, vec3(0.299,0.587,0.114)); x = mix(vec3(l), x, 1.05); x = mix(x, smoothstep(-0.02, 1.02, x), 0.12); float v = smoothstep(1.35, 0.45, length((vUv - 0.5) * vec2(1.0, 1.6)) * 1.2); x *= mix(0.94, 1.0, v); gl_FragColor = vec4(clamp(x, 0.0, 1.0), c.a); }' });
composer.addPass(grade); bokeh.enabled = false;
const shoot = (x, y, vh, yaw = 0, pitch = 0, fov = 30, z = 0, roll = 0) => { const d = vh / (2 * Math.tan(fov * Math.PI / 360)); cam.fov = fov; cam.position.set(x + Math.sin(yaw) * d * Math.cos(pitch), y + Math.sin(pitch) * d, z + Math.cos(yaw) * d * Math.cos(pitch)); cam.up.set(Math.sin(roll), Math.cos(roll), 0); cam.lookAt(x, y, z); cam.updateProjectionMatrix(); };
const holdUp = (p, i, up, out = 0, fwd = 0) => p.arms[i].rotation.set(-up, 0, (i ? 1 : -1) * out + fwd);
window.NFRAMES = 9;
window.draw = (k) => { PEOPLE.forEach((p) => { p.pupils.forEach((e) => e.scale.set(0.027, 0.0324, 0.0162)); poseReset(p); away(p.g); p.g.scale.setScalar(1); }); PROPS.forEach((o) => { away(o); o.rotation.set(0, 0, 0); o.scale.setScalar(1); }); goldFrame.visible = true; smock.scale.set(1, 1, 0.85); trunk.userData.lid.rotation.x = 0;
  const op = Math.floor(k / 3), b = k % 3, X = (op === 1 || (op === 0 && b === 2)) ? 60 : 0; S.background.setHex(X ? 0x2fc0c0 : 0xe8483f);
  L.hemi.intensity = 1.3; L.key.intensity = 2.6; L.key.target.position.set(X, 0, 0); L.key.position.set(X + 3.5, 8, 9); RIM.position.set(X - 6, 6, -8); RIM.target.position.set(X, 0, 0);
  const at = (p, x, z, ry = 0, y = 0) => { p.g.position.set(X + x, y, z); p.g.rotation.y = ry; };
  const sweat = (p, s = 1) => { p.g.updateMatrixWorld(true); [[-0.2, 0.2], [0.21, 0.16], [-0.25, 0.06], [0.26, 0.02]].forEach(([x, y], i) => { const v = new THREE.Vector3(x, y, 0.12).applyMatrix4(p.head.matrixWorld); drops[i].position.copy(v); drops[i].scale.set(0.018 * s, 0.03 * s, 0.018 * s); }); };
  const scared = (p, a = 1) => { browDown(p, 1.0 * a); mouthShape(p, 1.2, 1.8 * a); };
  const hug = (p, spread = 0.12, up = 1.0) => { p.arms[0].rotation.set(-up, 0, -spread); p.arms[1].rotation.set(-up, 0, spread); };
  if (op === 0) { // A: snatched off the wall
    if (b === 0) { drawMona(0.1, 0.9, 'shock'); paint.position.set(0, 1.3, -0.45); paint.rotation.set(0, 0, 0.07); paint.scale.setScalar(0.95); at(THIEF, 0, -0.1, 0, -0.44); THIEF.arms[0].rotation.set(-2.75, 0, -0.28); THIEF.arms[1].rotation.set(-2.75, 0, 0.28); look(THIEF, 0.1, 0.9); browDown(THIEF, -0.6); mouthShape(THIEF, 1.7, 1.2); shoot(0, 1.12, 1.62, 0, 0, 30, -0.3, -0.03); }
    if (b === 1) { ghost.position.set(-0.02, 1.62, -0.975); hooks.position.set(-0.02, 1.62, -0.965); drawMona(-0.9, 0, 'shock'); goldFrame.visible = false; at(THIEF, 0, 0.1, 0); paint.position.set(0, 0.5, 0.46); paint.rotation.set(-0.08, 0, 0.04); paint.scale.setScalar(0.86); hug(THIEF); look(THIEF, 0.9, 0); browDown(THIEF, 0.4); mouthShape(THIEF, 1.8, 1.3); shoot(0, 1.0, 1.75, 0, 0.0); }
    if (b === 2) { at(COP, -0.02, 0.5, 0); COP.arms[1].rotation.set(-1.95, 0, -0.18); browDown(COP, -0.8); mouthShape(COP, 1, 0.6); look(COP, 0, 0); COP.pupils[1].scale.setScalar(0.036); COP.g.updateMatrixWorld(true); const h = handPos(COP, 1); mag.position.set(h.x - 0.05, h.y + 0.23, h.z + 0.02); mag.rotation.z = 0.12; shoot(X, 1.02, 1.12, 0, 0, 30, 0.5); }
  }
  if (op === 1) { // B: she is under the policeman
    drawMona(b === 0 ? 0 : 0.7, b === 0 ? -0.2 : -0.9, b === 0 ? 'smile' : 'shock'); goldFrame.visible = false; trunk.position.set(X, 0, 0.25); const lid = trunk.userData.lid;
    if (b === 0) { lid.rotation.x = -0.75; paint.position.set(X, 0.53, 0.44); paint.rotation.x = -0.1; paint.scale.setScalar(1.05); at(THIEF, 0, -0.62, 0, 0.13); look(THIEF, 0.95, 0.1); scared(THIEF, 0.7); sweat(THIEF); shoot(X, 0.83, 1.32, 0, 0.03, 30, 0.2); }
    if (b >= 1) { lid.rotation.x = -0.24; peek.position.set(X, 0.52, 0.42); at(COP, 0.2, 0.0, -0.12, 0.36); COP.legs.forEach((l) => (l.rotation.x = -1.5)); at(THIEF, -0.3, -0.45, 0.3, 0.12); scared(THIEF, 1); look(THIEF, 0.7, -0.9); sweat(THIEF, 1.2); THIEF.arms.forEach((a, i) => a.rotation.set(-0.5, 0, (i ? 1 : -1) * 0.1)); browDown(COP, -0.7); look(COP, -0.9, 0.2); mouthShape(COP, 1, 0.8); COP.arms.forEach((a, i) => a.rotation.set(-0.55, 0, (i ? 1 : -1) * 0.12));
      if (b === 1) shoot(X, 1.0, 1.95, 0, 0.0, 30, 0.1); else { drawMona(0, -1, 'shock'); shoot(X, 0.53, 0.52, 0, 0.0, 30, 0.5); } }
  }
  if (op === 2) { // C: she walks out under the coat
    drawMona(b === 1 ? 0.9 : 0, b === 1 ? 0 : -0.7, b === 1 ? 'shock' : 'smile'); goldFrame.visible = false;
    if (b < 2) { const tx = b ? -0.29 : 0; at(THIEF, tx, 0.3, b ? 0.12 : 0); smock.scale.set(1.35, 1, 1.2); paint.scale.setScalar(0.8); paint.position.set(tx + (b ? 0.03 : 0), 0.55, 0.68); paint.rotation.set(-0.05, b ? 0.12 : 0, 0.05); hug(THIEF, 0.06); look(THIEF, 0.9, b ? 0 : 0.1); browDown(THIEF, -0.6); mouthShape(THIEF, 0.8, 1.2); sweat(THIEF); }
    if (b === 0) shoot(0, 0.86, 1.32, 0, 0, 30, 0.3);
    if (b === 1) { at(GUARD, 0.3, -0.15, -0.2); GUARD.arms[1].rotation.set(-2.75, 0, 0.12); mouthShape(GUARD, 1.6, 0.8); look(GUARD, -0.6, 0); shoot(0, 0.95, 2.15, 0, 0, 30, 0.1); }
    if (b === 2) { ghost.position.set(0, 1.62, -0.975); hooks.position.set(0, 1.62, -0.965); at(GUARD, 0, 0.0, 0); scared(GUARD, 1.4); GUARD.arms.forEach((a, i) => a.rotation.set(-0.2, 0, (i ? 1 : -1) * 2.75)); look(GUARD, 0, 0); shoot(0, 1.12, 1.75); }
  }
  peekTex.needsUpdate = true; composer.render(); };
window.ready = true;
