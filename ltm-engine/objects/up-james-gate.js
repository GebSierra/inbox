// ---------- UP-JAMES-GATE: owner's object ideas for James 1 (2026-12-10), see james-ltm/PLAN.md N ----------
// 1:1 tribal servant with a spear, 1:2 the same man leaping for joy, 1:3 a notice board with a test marked A+, 1:5 a bewildered man with an empty cup.
// Never calls R() or rnd(): variation comes from upRng(). Every identifier starts jg.

const jgV = (x, y, z) => new THREE.Vector3(x, y, z);
function jgLimb(g, a, b, r, m) {
  const A = jgV(...a), B = jgV(...b), d = B.clone().sub(A), L = d.length();
  const me = add(new THREE.CapsuleGeometry(r, Math.max(L - r * 2, .001), 3, 7), m, (A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2, g);
  me.quaternion.setFromUnitVectors(jgV(0, 1, 0), d.normalize()); return me;
}
function jgBall(g, r, m, x, y, z, sx = 1, sy = 1, sz = 1) { const b = add(new THREE.SphereGeometry(r, 9, 7), m, x, y, z, g); b.scale.set(sx, sy, sz); return b; }
function jgStripeTex() { return upTex('jgStripeMantle', 128, 64, (c, w, h) => {
  const cols = ['#e8dcc0', '#8a3a22', '#e8dcc0', '#2f4a6a', '#e8dcc0', '#8a3a22', '#c9a46a', '#2f4a6a'], widths = [14, 6, 4, 14, 8, 6, 4, 14];
  let x = 0, i = 0; while (x < w) { c.fillStyle = cols[i % 8]; c.fillRect(x, 0, widths[i % 8], h); x += widths[i % 8]; i++; }
  for (let y = 0; y < h; y += 3) { c.fillStyle = 'rgba(60,40,20,.08)'; c.fillRect(0, y, w, 1); } }); }
function jgSoftTex() { return upTex('jgSoftShadow', 64, 64, (c, w, h) => { const gr = c.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(0,0,0,.55)'); gr.addColorStop(.6, 'rgba(0,0,0,.25)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); c.clearRect(0, 0, w, h); c.fillStyle = gr; c.fillRect(0, 0, w, h); }); }

// a spear built along local +y: butt at -below, tip at +above
function jgSpear(g, below, above) {
  const wd = mat('jgSpearW', '#7a5434', { roughness: .9 }), iron = mat('jgIron', '#9a9a94', { metalness: .6, roughness: .35 }), leaf = mat('jgLeather', '#4a2e1a');
  cyl(.017, .017, below + above - .3, 6, wd, 0, -below, 0, g);
  cyl(.022, .02, .08, 6, iron, 0, -below, 0, g);
  const bl = add(new THREE.ConeGeometry(.045, .3, 4), iron, 0, above - .15 + .15, 0, g); bl.scale.z = .35; bl.position.y = above - .15;
  cyl(.026, .026, .05, 6, leaf, 0, above - .33, 0, g);
}

// the man. o: { tunic, mantle (bool), cloth (headcloth), face: 'calm'|'joy'|'puzzled', flare, beard }
function jgMan(g, o) {
  const skin = mat('jgSkin' + (o.skin || 0), ['#b98258', '#a8714c'][o.skin || 0]), tun = mat('jgTun' + o.tunic, o.tunic, { map: TEX.cloth, side: THREE.DoubleSide }),
    hairM = mat('jgHair', '#2a1c14'), eyeM = mat('jgEye', '#1c1410'), white = mat('jgWhite', '#f2ecdc'), sand = mat('jgSand', '#4a2e1a');
  const fl = o.flare || 0;
  // tunic: a lathe, narrower than the body is deep
  const hem = o.hem || .55, prof = [[.3 + fl, hem], [.26 + fl * .5, Math.max(.8, hem + .17)], [.2, 1.0], [.2, 1.24], [.15, 1.35], [.065, 1.4]];
  const tn = add(new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r, y)), 12), tun, 0, 0, 0, g); tn.scale.z = .68;
  jgLimb(g, [0, 1.28, 0], [0, 1.4, .01], .04, skin);
  // belt cord with a hanging end
  const belt = add(new THREE.TorusGeometry(.2, .015, 4, 14), mat('jgCord', '#4a2e1a'), 0, 1.0, 0, g); belt.rotation.x = Math.PI / 2; belt.scale.y = .68;
  if (o.mantle) {
    const ms = mat('jgMantle', '#ffffff', { map: jgStripeTex(), side: THREE.DoubleSide });
    const mp = [[.345 + fl, hem + .05], [.3 + fl * .5, Math.max(.85, hem + .22)], [.25, 1.05], [.245, 1.27], [.17, 1.38], [.09, 1.4]];
    const mg = new THREE.LatheGeometry(mp.map(([r, y]) => new THREE.Vector2(r, y)), 12, .55, Math.PI * 2 - 1.1);
    const mm = add(mg, ms, 0, 0, 0, g); mm.scale.z = .72;
    // a striped fold thrown over the left shoulder and down the chest
    jgBall(g, .085, ms, -.2, 1.36, .02, 1, .6, 1);
  }
  const head = new THREE.Group(); head.position.set(0, 1.62, .01); head.scale.setScalar(1.2); g.add(head);
  jgHead(head, o, skin, hairM, eyeM, white);
  return { head, skin, tun, sand, ms: null };
}
function jgLegs(g, o, skin, pose) {
  const sand = mat('jgSand', '#4a2e1a'), tunM = mat('jgTun' + o.tunic, o.tunic, { map: TEX.cloth, side: THREE.DoubleSide });
  for (const s of [-1, 1]) {
    if (pose === 'leap') {
      // knees bent and splayed: thigh out and forward to a clear knee, shin back in and down, toes pointing down
      const hip = [s * .1, .86, 0], knee = [s * .27, .6, .3], ank = [s * .2, .28, .02];
      jgLimb(g, hip, knee, .066, skin);   // bare thigh under the kicked-up tunic
      jgBall(g, .066, skin, ...knee); jgLimb(g, knee, ank, .052, skin);
      const ft = new THREE.Group(); ft.position.set(...ank); ft.rotation.x = 1.05; g.add(ft);   // the foot hangs, toes down and forward
      add(new THREE.BoxGeometry(.09, .03, .24), sand, 0, -.02, .08, ft); add(new THREE.BoxGeometry(.075, .03, .2), skin, 0, .01, .08, ft);
      add(new THREE.BoxGeometry(.085, .012, .03), sand, 0, .03, .05, ft);
    } else {
      jgLimb(g, [s * .09, .6, 0], [s * .09, .07, .01], .048, skin);
      box(.09, .03, .25, sand, s * .09, 0, .06, g); box(.075, .03, .2, skin, s * .09, .03, .05, g);
      box(.085, .012, .03, sand, s * .09, .06, .05, g);
    }
  }
}
// arms: shoulder, elbow, hand per side
function jgArm(g, s, el, ha, tunM, skin, r = .05) {
  const sh = [s * .2, 1.3, 0]; jgLimb(g, sh, el, r + .008, tunM); jgLimb(g, el, ha, r - .01, skin); jgBall(g, r - .002, skin, ha[0], ha[1], ha[2]);
}
function jgHead(h, o, skin, hairM, eyeM, white) {
  const sk = jgBall(h, .115, skin, 0, 0, 0, .95, 1.1, 1);
  for (const s of [-1, 1]) { jgBall(h, .026, skin, s * .105, .0, 0, .6, 1, 1); }
  add(new THREE.ConeGeometry(.02, .05, 4), skin, 0, -.01, .118, h).rotation.x = 1.4;
  const dk = mat('jgBrow', '#2a1c14'), f = o.face;
  if (o.beard !== false) { jgBall(h, .09, hairM, 0, -.1, .03, 1.05, .62, .8); jgBall(h, .07, hairM, 0, -.09, .05, 1.2, .5, .6);
    for (const s of [-1, 1]) jgBall(h, .05, hairM, s * .085, -.05, .0, .6, 1.2, .9);
    box(.07, .012, .02, hairM, 0, -.033, .108, h); }    // moustache
  if (f === 'joy') {
    // closed happy eyes: arcs that curve upward, raised brows, rosy cheeks, a very wide open smile with white teeth
    for (const s of [-1, 1]) {
      const e = add(new THREE.TorusGeometry(.024, .0075, 4, 8, Math.PI), eyeM, s * .045, .022, .109, h); e.scale.z = .5;
      const b = add(new THREE.BoxGeometry(.06, .013, .02), dk, s * .045, .075, .105, h); b.rotation.z = s * -.12;
      const ch = add(new THREE.CircleGeometry(.026, 8), mat('jgBlush', '#d8705a', { transparent: true, opacity: .7 }), s * .072, -.022, .1, h); ch.rotation.y = s * .45;
    }
    const mo = add(new THREE.CircleGeometry(.062, 12, Math.PI, Math.PI), mat('jgMouthD', '#5a1a14', { side: THREE.DoubleSide }), 0, -.027, .124, h); mo.scale.set(1.15, 1.1, 1);
    box(.108, .018, .012, mat('jgTeeth', '#f6f0e0'), 0, -.034, .128, h);
    const tg = add(new THREE.CircleGeometry(.03, 8, Math.PI, Math.PI), mat('jgTongue', '#c8564a', { side: THREE.DoubleSide }), 0, -.075, .127, h); tg.scale.set(1.1, .7, 1);
  } else if (f === 'puzzled') {
    // wide eyes looking up, one brow high and one low, mouth hanging open in an O
    for (const s of [-1, 1]) { jgBall(h, .021, white, s * .045, .025, .106, 1, 1.1, .5); jgBall(h, .011, eyeM, s * .043, .032, .118, 1, 1, .5);
      const b = add(new THREE.BoxGeometry(.065, .013, .02), dk, s * .045, s < 0 ? .088 : .066, .106, h); b.rotation.z = s < 0 ? .22 : -.18; }
    const mo = jgBall(h, .03, mat('jgMouthO', '#3a0e0a'), 0, -.05, .118, .95, 1.2, .35); mo.rotation.z = 0;
    box(.034, .01, .01, white, 0, -.028, .126, h);
  } else {
    // calm and humble: eyes cast down, level brows, a small closed mouth
    for (const s of [-1, 1]) { jgBall(h, .015, eyeM, s * .045, .02, .11, 1, .6, .5); box(.055, .011, .02, dk, s * .045, .052, .106, h); }
    box(.04, .008, .012, mat('jgLip', '#7a3a2a'), 0, -.05, .12, h);
  }
  if (o.cloth) {
    // headcloth: a cap of cream cloth tied with a dark cord, one tail down the back
    const cm = mat('jgHeadcloth', '#e6dcc4', { map: TEX.cloth, side: THREE.DoubleSide });
    const cap = add(new THREE.SphereGeometry(.14, 10, 7, 0, Math.PI * 2, 0, Math.PI * .56), cm, 0, .03, -.005, h); cap.scale.set(1, 1.02, 1.04);
    const cord = add(new THREE.TorusGeometry(.128, .017, 5, 14), mat('jgHCord', '#3a2418'), 0, .075, -.003, h); cord.rotation.x = Math.PI / 2 - .12; cord.scale.y = 1.04;
    for (const s of [-1, 1]) { const fl = add(new THREE.BoxGeometry(.05, .17, .05), cm, s * .115, -.03, -.01, h); fl.rotation.z = s * .12; }
    const tail = add(new THREE.BoxGeometry(.2, .24, .035), cm, 0, -.06, -.125, h); tail.rotation.x = -.2;
  } else {
    // bare head, rough dark hair standing up
    const cap = add(new THREE.SphereGeometry(.122, 10, 7, 0, Math.PI * 2, 0, Math.PI * .5), hairM, 0, .03, -.01, h); cap.scale.set(.98, 1.05, 1.02);
    for (let i = 0; i < 7; i++) { const a = i * .9, t = add(new THREE.ConeGeometry(.02, .08, 4), hairM, Math.sin(a) * .07, .14, Math.cos(a) * .06 - .01, h); t.rotation.set(Math.cos(a) * .5, 0, -Math.sin(a) * .5); }
  }
}

// ---- 1:1 the servant: a tribal man in a striped mantle and headcloth, spear upright in his right hand, left hand on his chest, head bowed a little ----
function jgServant(g, x, y, z) {
  const p = new THREE.Group(); p.position.set(x, y, z); g.add(p);
  const o = { tunic: '#d9c9a0', mantle: true, cloth: true, face: 'calm' }, m = jgMan(p, o);
  const tunM = mat('jgTun' + o.tunic, o.tunic, { map: TEX.cloth, side: THREE.DoubleSide });
  jgLegs(p, o, m.skin, 'stand');
  jgArm(p, 1, [.32, 1.08, -.02], [.3, .98, .15], tunM, m.skin);
  jgArm(p, -1, [-.28, 1.1, .08], [-.07, 1.2, .19], tunM, m.skin);
  m.head.rotation.x = .14;
  const sp = new THREE.Group(); sp.position.set(.3, .98, .15); p.add(sp); jgSpear(sp, .98, 1.12);
  return y + 2.18;
}
defObject('tribal-servant-spear', (g, x, y, z) => jgServant(g, x, y, z), { label: 'Tribal servant standing with a spear', origin: 'james 1:1', tags: ['servant', 'james 1:1', 'spear', 'tribe'], kind: 'person' });

// ---- 1:2 the same man leaping for joy: clear of the ground, knees bent, back arched, both arms flung up in a V, the spear gripped upright in his right fist, a huge smile ----
function jgLeaper(g, x, y, z) {
  const p = new THREE.Group(); p.position.set(x, y, z); g.add(p);
  const b = new THREE.Group(); b.position.y = .32; p.add(b);
  const body = new THREE.Group(); body.position.set(0, .86, 0); body.rotation.x = -.13; b.add(body);   // arched back from the hips
  const up = new THREE.Group(); up.position.set(0, -.86, 0); body.add(up);
  const o = { tunic: '#d9c9a0', mantle: true, cloth: true, face: 'joy', flare: .1, hem: .7 }, m = jgMan(up, o);
  const tunM = mat('jgTun' + o.tunic, o.tunic, { map: TEX.cloth, side: THREE.DoubleSide });
  jgLegs(b, o, m.skin, 'leap');
  // arms: thick sleeves, bare forearms, flung up and out in a V
  const arm = (s, el, ha) => { const sh = [s * .21, 1.3, 0]; jgBall(up, .075, tunM, ...sh); jgLimb(up, sh, el, .07, tunM); jgBall(up, .058, m.skin, ...el); jgLimb(up, el, ha, .052, m.skin); };
  const fR = [.46, 1.92, .1], fL = [-.5, 1.9, .1];
  arm(1, [.38, 1.58, .05], fR); arm(-1, [-.4, 1.58, .05], fL);
  // right fist closed round the shaft: a knuckled ball, the thumb wrapped over
  jgBall(up, .062, m.skin, ...fR, 1, 1.15, 1); for (let k = 0; k < 4; k++) jgBall(up, .022, m.skin, fR[0] - .01, fR[1] - .045 + k * .03, fR[2] + .055, 1, 1, 1);
  add(new THREE.TorusGeometry(.03, .016, 5, 8, Math.PI * 1.2), m.skin, fR[0] - .035, fR[1] + .04, fR[2] + .01, up).rotation.y = Math.PI / 2;
  // left hand open, fingers spread to the sky
  jgBall(up, .055, m.skin, ...fL, 1, 1.1, .6);
  for (let k = 0; k < 5; k++) { const a = -.9 + k * .4; jgLimb(up, [fL[0] + Math.sin(a) * .03, fL[1] + .03, fL[2]], [fL[0] + Math.sin(a) * .1, fL[1] + .03 + Math.cos(a) * .09, fL[2]], .014, m.skin); }
  m.head.rotation.x = -.15;
  const sp = new THREE.Group(); sp.position.set(...fR); sp.rotation.z = -.16; up.add(sp); jgSpear(sp, .62, 1.0);
  // a puff of dust kicked up where he left the ground
  const dust = mat('jgDust2', '#e8dcc2', { transparent: true, opacity: .4, roughness: 1, depthWrite: false }), puffs = [], r = upRng(1702);
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + r() * .4, rr = .2 + r() * .08, s0 = .1 + r() * .04;
    const q = add(new THREE.SphereGeometry(s0, 10, 7), dust, Math.cos(a) * rr, s0 * .6, Math.sin(a) * rr, p); q.scale.y = .6; q.userData.dyn = 1; q.userData.nocol = 1; q.castShadow = false; puffs.push([q, a, rr, s0, i]); }
  // joy marks: little gold stars round him
  const gold = new THREE.MeshBasicMaterial({ color: '#ffd24a' }), stars = [];
  [[-.78, 1.45, .15], [.8, 1.25, .2], [-.6, .8, .25], [.64, .6, .3], [-.15, 2.2, .35]].forEach(([sx, sy, sz], i) => {
    const s = add(new THREE.OctahedronGeometry(.055 + (i % 2) * .02, 0), gold, sx, sy, sz, b); s.scale.y = 1.5; s.userData.dyn = 1; s.userData.nocol = 1; s.castShadow = false; stars.push(s); });
  FIRES.push({ update: t => { const k = Math.sin(t * 2.6); b.position.y = .32 + .035 * k;
    puffs.forEach(([q, a, rr, s0, i]) => { const f = 1 + .12 * Math.sin(t * 1.4 + i); q.scale.set(f, .6 * f, f); q.position.set(Math.cos(a) * rr * f, s0 * .6, Math.sin(a) * rr * f); });
    stars.forEach((s, i) => { s.rotation.y = t * 1.5 + i; s.scale.setScalar(1 + .18 * Math.sin(t * 3 + i * 1.7)); }); } });
  return y + 2.68;
}
defObject('servant-leaping-for-joy', (g, x, y, z) => jgLeaper(g, x, y, z), { label: 'The same servant leaping in the air for joy', origin: 'james 1:2', tags: ['servant', 'joy', 'james 1:2', 'leap'], kind: 'person' });

// ---- 1:3 a free-standing wooden notice board with a big parchment test pinned to it, marked A+ in red ----
function jgTestTex() { return upTex('jgTestScroll', 512, 640, (c, w, h, r) => {
  c.fillStyle = '#ead9ae'; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(150,110,50,${.04 + r() * .06})`; c.beginPath(); c.ellipse(r() * w, r() * h, 20 + r() * 60, 10 + r() * 40, r() * 3, 0, 7); c.fill(); }
  const ink = '#3a2616'; c.fillStyle = ink; c.textBaseline = 'alphabetic';
  c.font = 'bold 66px Georgia, serif'; c.textAlign = 'left'; c.fillText('TEST', 40, 84); c.fillRect(40, 100, 200, 5);
  const rows = [['I.', 'Why count it joy?', 'trials'], ['II.', 'Testing makes?', 'steadfastness'], ['III.', 'Lacking nothing?', 'complete']];
  let y = 160;
  rows.forEach(([n, q, a]) => { c.fillStyle = ink; c.font = 'bold 40px Georgia, serif'; c.fillText(n + ' ' + q, 40, y); c.font = 'italic 36px Georgia, serif'; c.fillStyle = '#5a3a20'; c.fillText('A: ' + a, 80, y + 48);
    c.strokeStyle = 'rgba(58,38,22,.5)'; c.lineWidth = 2; c.beginPath(); c.moveTo(80, y + 60); c.lineTo(400, y + 60); c.stroke();
    c.strokeStyle = '#1f7a3a'; c.lineWidth = 8; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(430, y - 12); c.lineTo(450, y + 10); c.lineTo(488, y - 36); c.stroke(); y += 98; });
  c.save(); c.translate(290, 510); c.rotate(-.12); c.strokeStyle = '#d01818'; c.fillStyle = '#d01818'; c.lineWidth = 18; c.lineCap = 'round';
  c.beginPath(); c.ellipse(0, 0, 200, 118, 0, 0, 6.3); c.stroke(); c.font = 'bold 210px Georgia, serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('A+', 0, 10); c.restore();
  const gr = c.createRadialGradient(w / 2, h / 2, h * .3, w / 2, h / 2, h * .8); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(110,76,30,.3)'); c.fillStyle = gr; c.fillRect(0, 0, w, h); }); }
function jgTestBoard(g, x, y, z) {
  const p = new THREE.Group(); p.position.set(x, y, z); g.add(p);
  const wd = mat('jgBoardW', '#7a5434', { map: TEX.wood }), wdD = mat('jgBoardD', '#5a3a22', { map: TEX.wood }), bronze = mat('jgNail', '#b8893a', { metalness: .6, roughness: .4 });
  for (const s of [-1, 1]) { box(.12, 1.9, .1, wd, s * .56, 0, 0, p); box(.12, .06, .5, wdD, s * .56, 0, 0, p); }   // posts and feet
  box(1.28, .12, .12, wd, 0, 1.78, 0, p); box(1.1, .1, .1, wdD, 0, .1, 0, p);   // top beam and low rail
  box(1.0, 1.4, .04, mat('jgBoardBack', '#5e422a', { map: TEX.wood }), 0, .3, -.03, p);   // backing planks
  box(1.3, .06, .16, wdD, 0, 1.9, 0, p);
  // the parchment, slightly bowed, with rolled bars at top and bottom
  const sg = new THREE.PlaneGeometry(.92, 1.2, 8, 8), q = sg.attributes.position; for (let i = 0; i < q.count; i++) q.setZ(i, .02 * Math.cos(q.getX(i) * 3.2) + .008 * Math.sin(q.getY(i) * 7));
  const sc = add(sg, mat('jgTestMat', '#ffffff', { map: jgTestTex(), side: THREE.DoubleSide, roughness: .9 }), 0, .86, .02, p);
  const rl = mat('jgRoll', '#d6bf8a'); for (const yy of [1.46, .26]) { add(new THREE.CylinderGeometry(.035, .035, .98, 8), rl, 0, yy, .03, p).rotation.z = Math.PI / 2; for (const s of [-1, 1]) add(new THREE.CylinderGeometry(.025, .025, .07, 6), wdD, s * .5, yy, .03, p).rotation.z = Math.PI / 2; }
  for (const [nx, ny] of [[-.4, 1.38], [.4, 1.38], [-.4, .34], [.4, .34]]) add(new THREE.SphereGeometry(.022, 6, 4), bronze, nx, ny, .045, p);
  return y + 2.0;
}
defObject('test-scroll-a-plus', (g, x, y, z) => jgTestBoard(g, x, y, z), { label: 'Notice board with a test scroll marked A+ in red', origin: 'james 1:3', tags: ['test', 'trials', 'james 1:3', 'scroll', 'A+'], kind: 'object' });

// ---- 1:5 a bewildered man lacking wisdom: scratching his head, mouth hanging open, an empty cup held out, a glowing question mark over his head ----
function jgGlow(g, x, y, z, size, color, op) {   // own copy: up-colossae2 is not loaded in James
  const c = document.createElement('canvas'); c.width = c.height = 64; const k = c.getContext('2d'), gr = k.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.35, 'rgba(255,255,255,.4)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); k.fillStyle = gr; k.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, color, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending }));
  s.position.set(x, y, z); s.scale.set(size, size, 1); s.userData.dyn = 1; s.userData.nocol = 1; g.add(s); return s;
}
function jgBewildered(g, x, y, z) {
  const p = new THREE.Group(); p.position.set(x, y, z); g.add(p);
  const o = { tunic: '#8a8a64', mantle: false, cloth: false, face: 'puzzled', skin: 1 }, m = jgMan(p, o);
  const tunM = mat('jgTun' + o.tunic, o.tunic, { map: TEX.cloth, side: THREE.DoubleSide });
  jgLegs(p, o, m.skin, 'stand');
  const scratch = new THREE.Group(); p.add(scratch);
  jgArm(p, 1, [.38, 1.5, .0], [.14, 1.7, .06], tunM, m.skin);
  for (let i = 0; i < 3; i++) jgLimb(scratch, [.12 + i * .005, 1.72, .08 - i * .03], [.07, 1.78 + i * .008, .06 - i * .03], .009, m.skin);
  jgArm(p, -1, [-.36, 1.12, .12], [-.3, 1.16, .44], tunM, m.skin);
  // the empty clay cup on the open left palm: a hollow you can see into, nothing in it
  const cup = new THREE.Group(); cup.position.set(-.3, 1.2, .46); cup.rotation.x = -.35; p.add(cup);
  const cm = mat('jgCup', '#b8673e', { side: THREE.DoubleSide, roughness: .85 });
  add(new THREE.LatheGeometry([[.0, 0], [.04, 0], [.07, .04], [.085, .1], [.075, .105]].map(([a, b]) => new THREE.Vector2(a, b)), 10), cm, 0, 0, 0, cup);
  add(new THREE.CircleGeometry(.074, 10), mat('jgCupIn', '#3a1c10'), 0, .085, 0, cup).rotation.x = -Math.PI / 2;
  m.head.rotation.set(-.08, 0, .16);
  // question mark: a gold arc, stem and dot, glowing
  const q = new THREE.Group(); q.position.set(0, 2.22, .03); p.add(q);
  const gm = new THREE.MeshStandardMaterial({ color: '#ffb81c', emissive: '#ff9a10', emissiveIntensity: 1.2, roughness: .4 });
  const arc = add(new THREE.TorusGeometry(.105, .03, 6, 14, 5.06), gm, 0, 0, 0, q); arc.rotation.z = -Math.PI / 2;
  const st = jgLimb(q, [0, -.105, 0], [0, -.2, 0], .028, gm); jgBall(q, .038, gm, 0, -.3, 0);
  [q, arc, st, q.children[q.children.length - 1]].forEach(o2 => { o2.userData.dyn = 1; o2.userData.nocol = 1; });
  const gl = jgGlow(q, 0, -.02, -.06, .6, '#ffc040', .3);
  FIRES.push({ update: t => { q.position.y = 2.22 + .035 * Math.sin(t * 1.8); q.rotation.y = .25 * Math.sin(t * .9); m.head.rotation.z = .16 + .03 * Math.sin(t * 1.2); gl.material.opacity = .26 + .08 * Math.sin(t * 2.2); } });
  return y + 2.48;
}
defObject('bewildered-man', (g, x, y, z) => jgBewildered(g, x, y, z), { label: 'Bewildered man scratching his head, holding an empty cup', origin: 'james 1:5', tags: ['wisdom', 'lacking', 'james 1:5', 'cup', 'question'], kind: 'person' });
