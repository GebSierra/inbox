// ---------- UP-COLOSSAE2 (owner, 2026-12-08): objects that picture the verses of Colossians 1–2 ----------
// Broken pottery (1:2 "peace" / pieces), a man kneeling in prayer (1:3), a very strong man (1:14), an evil alien (1:21), a giant potato (1:24),
// a treasure chest is the library's open-coin-chest (2:3), stepping stones round the statue (2:6), a tall cypress (2:7),
// a glowing little statue standing in the water basin (2:9). The crowned philosopher (2:10) and the triumphant warrior (2:15) are statue.js options.
// Never calls R(): all variation comes from upRng(seed) (objects/up-c.js), so the towns' layout stream does not move. Every identifier starts uc2.

const uc2V = (x, y, z) => new THREE.Vector3(x, y, z);
// a capsule limb between two points
function uc2Limb(g, a, b, r, m) {
  const A = uc2V(...a), B = uc2V(...b), d = B.clone().sub(A), L = d.length();
  const mesh = add(new THREE.CapsuleGeometry(r, Math.max(L - r * 2, .001), 4, 10), m, (A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2, g);
  mesh.quaternion.setFromUnitVectors(uc2V(0, 1, 0), d.normalize()); return mesh;
}
function uc2Ball(g, r, m, x, y, z, sx = 1, sy = 1, sz = 1, seg = 14) { const b = add(new THREE.SphereGeometry(r, seg, Math.max(8, seg * .7 | 0)), m, x, y, z, g); b.scale.set(sx, sy, sz); return b; }
function uc2Lathe(g, pts, m, x, y, z, seg = 16) { return add(new THREE.LatheGeometry(pts.map(([r, h]) => new THREE.Vector2(r, h)), seg), m, x, y, z, g); }
// glow sprites are hidden from the ambient-occlusion pass (as in up-effects.js), or AO draws them as a dark square
const UC2SOFT = new Set(); let uc2Patched = false;
function uc2SoftAO() { if (uc2Patched || typeof ao === 'undefined' || !ao || !ao.overrideVisibility) return; uc2Patched = true;
  const ov = ao.overrideVisibility.bind(ao); ao.overrideVisibility = () => { ov(); for (const o of UC2SOFT) if (o.parent) o.visible = false; else UC2SOFT.delete(o); }; }
function uc2Glow(g, x, y, z, size, color, op) {
  const c = document.createElement('canvas'); c.width = c.height = 64; const k = c.getContext('2d'), gr = k.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.35, 'rgba(255,255,255,.4)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); k.fillStyle = gr; k.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, color, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending, fog: true }));
  s.position.set(x, y, z); s.scale.set(size, size, 1); s.userData.dyn = 1; s.castShadow = false; g.add(s); UC2SOFT.add(s); uc2SoftAO(); return s;
}

// ---- 1:2 broken pottery: curved sherds of a painted jar scattered round the foot of the big pot, one with its neck still on ----
function uc2BrokenPottery(g, x, y, z, sc = 1) {
  const rnd = upRng(1202), clay = mat('uc2Sherd', '#b8673e', { side: THREE.DoubleSide, roughness: .85 }), band = mat('uc2SherdBand', '#3a2418', { side: THREE.DoubleSide }), inside = mat('uc2SherdIn', '#7a4128', { side: THREE.DoubleSide });
  const grp = new THREE.Group(); grp.position.set(x, y, z); grp.scale.setScalar(sc); g.add(grp);
  for (let i = 0; i < 11; i++) {
    const a = i / 11 * Math.PI * 2 + rnd() * .4, d = .42 + rnd() * .38, w = .5 + rnd() * .7, h = .1 + rnd() * .14, R0 = .2 + rnd() * .08;
    // a curved piece of the jar wall, re-centred on its own middle and laid down on its outside (or, every third one, on its inside)
    const sh = new THREE.Group(); sh.position.set(Math.cos(a) * d, 0, Math.sin(a) * d); sh.rotation.y = rnd() * 6.28; grp.add(sh);
    const lay = new THREE.Group(); sh.add(lay); const m = w / 2, mid = uc2V(R0 * Math.sin(m), 0, R0 * Math.cos(m)), up = i % 3 ? uc2V(0, -1, 0) : uc2V(0, 1, 0);
    lay.quaternion.setFromUnitVectors(mid.clone().normalize(), up); lay.position.y = i % 3 ? .03 : .01;
    const part = new THREE.Group(); part.position.copy(mid).multiplyScalar(-1); lay.add(part);
    add(new THREE.CylinderGeometry(R0, R0, h, 8, 1, true, 0, w), clay, 0, 0, 0, part);
    add(new THREE.CylinderGeometry(R0 - .012, R0 - .012, h, 8, 1, true, 0, w), inside, 0, 0, 0, part);
    if (i % 2 === 0) add(new THREE.CylinderGeometry(R0 + .003, R0 + .003, .025, 8, 1, true, 0, w), band, 0, h * .2, 0, part);
  }
  // the neck and handle of the broken jar, lying on its side
  const nk = new THREE.Group(); nk.position.set(.55, .09, .35); nk.rotation.set(0, .6, Math.PI / 2 - .25); grp.add(nk);
  uc2Lathe(nk, [[.13, 0], [.1, .06], [.075, .14], [.09, .2], [.08, .21]], clay, 0, 0, 0, 14);
  const hd = add(new THREE.TorusGeometry(.07, .016, 5, 10, Math.PI), clay, .1, .1, 0, nk); hd.rotation.z = -Math.PI / 2;
  // crumbs of clay
  for (let i = 0; i < 14; i++) { const r = .2 + rnd() * .8, a = rnd() * 6.28; add(new THREE.TetrahedronGeometry(.025 + rnd() * .03, 0), clay, Math.cos(a) * r, .015, Math.sin(a) * r, grp); }
  return y + .2 * sc;
}

// ---- 1:3 a man kneeling in prayer, hands together (upPerson's kneel + pray pose, a man's tunic and cloak) ----
function uc2PrayingMan(g, x, y, z, ry = 0, sc = 1) {
  const p = new THREE.Group(); p.position.set(x, y, z); p.rotation.y = ry; p.scale.setScalar(sc); g.add(p);
  upPerson(p, '#ece2cc', { pose: 'kneel', arms: 'pray', hair: 1, cloak: '#3f6f9a', fem: false });
  return y + 1.4 * sc;
}

// ---- 1:14 a very strong man, bigger than anyone in town: bare-chested in a red kilt, arms flexed in a double-biceps pose ----
// (rebuilt after the owner's notes: a smooth tapering trunk instead of balls, flat square pectorals, a six-pack of flat blocks,
// a thick neck that grows out of the shoulders, tapered limbs with long biceps)
function uc2Taper(g, a, b, r0, r1, m, seg = 10) {
  const A = uc2V(...a), B = uc2V(...b), d = B.clone().sub(A), L = d.length();
  const c = add(new THREE.CylinderGeometry(r1, r0, L, seg), m, (A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2, g); c.quaternion.setFromUnitVectors(uc2V(0, 1, 0), d.normalize());
  uc2Ball(g, r0, m, ...a, 1, 1, 1, seg); uc2Ball(g, r1, m, ...b, 1, 1, 1, seg); return c;
}
function uc2Along(g, r, m, a, b, len, thick) {   // an ellipsoid lying along the line a→b, centred between them
  const A = uc2V(...a), B = uc2V(...b), d = B.clone().sub(A).normalize();
  const e = uc2Ball(g, r, m, (A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2, thick, len, thick, 14); e.quaternion.setFromUnitVectors(uc2V(0, 1, 0), d); return e;
}
function uc2StrongMan(g, x, y, z, ry = 0, sc = 1.3, mean = false) {
  const p = new THREE.Group(); p.position.set(x, y, z); p.rotation.y = ry; p.scale.setScalar(sc); g.add(p);
  const sk = mat('uc2SkinStrong2', '#b37a4e', { roughness: .55, flatShading: false }), skD = mat('uc2SkinStrongDk2', '#94603c', { roughness: .6, flatShading: false }),
    kilt = mean ? mat('uc2KiltMean', '#2a2626', { map: TEX.cloth }) : mat('uc2Kilt', '#7a2a20', { map: TEX.cloth }), belt = mat('uc2Belt', '#5a3a22'), brass = mat('uc2Brass', '#c99a3a', { metalness: .55, roughness: .35 }),
    hair = mat('uc2Hair', '#2a1a10'), eye = mat('uc2Eye', '#1a120c'), sole = mat('upSole', '#3a2616');
  // legs: tapered thighs, knees, calves with a calf muscle, sandals
  for (const s of [-1, 1]) {
    uc2Taper(p, [s * .15, .98, 0], [s * .17, .53, .03], .165, .11, sk);
    uc2Along(p, .13, sk, [s * .15, .95, .04], [s * .17, .6, .07], 1.8, 1.05);
    uc2Taper(p, [s * .17, .53, .03], [s * .18, .1, 0], .105, .07, sk);
    uc2Along(p, .1, sk, [s * .18, .48, -.04], [s * .18, .25, -.04], 1.7, 1);
    add(new THREE.BoxGeometry(.13, .05, .27), sole, s * .18, .025, .05, p); add(new THREE.BoxGeometry(.13, .025, .02), belt, s * .18, .07, .05, p);
  }
  // kilt and belt
  uc2Lathe(p, [[.37, .72], [.355, .84], [.34, 1.0], [.335, 1.05]], kilt, 0, 0, 0, 20);   // wide enough to cover the thighs (owner: hips popping out)
  uc2Lathe(p, [[.345, 1.0], [.345, 1.08], [.3, 1.12]], belt, 0, 0, 0, 20); add(new THREE.BoxGeometry(.12, .09, .03), brass, 0, 1.06, .34, p);
  // trunk: one smooth lathe, narrow waist widening to a broad chest and shoulders, flattened front to back
  const tr = new THREE.Group(); tr.scale.set(1, 1, .66); p.add(tr);
  uc2Lathe(tr, [[.27, 1.04], [.26, 1.14], [.29, 1.28], [.35, 1.42], [.37, 1.52], [.33, 1.62], [.2, 1.69], [.1, 1.71]], sk, 0, 0, 0, 24);
  // pectorals: two broad flat plates, squared off at the bottom, with a shadow line under them
  for (const s of [-1, 1]) { const pc = uc2Ball(p, .16, sk, s * .125, 1.5, .195, 1.2, .62, .3, 16); pc.rotation.z = s * .12;
    const ln = add(new THREE.BoxGeometry(.21, .012, .02), skD, s * .125, 1.405, .2, p); ln.rotation.z = -s * .1; }
  add(new THREE.BoxGeometry(.012, .2, .02), skD, 0, 1.49, .225, p);
  // six-pack: flat, slightly rounded blocks on a darker belly, in two columns of three
  uc2Ball(p, .16, skD, 0, 1.22, .14, 1, 1.15, .45, 14);
  for (let r = 0; r < 3; r++) for (const s of [-1, 1]) { const ab = add(new THREE.BoxGeometry(.085, .07, .04), sk, s * .05, 1.14 + r * .083, .2 - r * .004, p); ab.rotation.x = -.05; }
  // traps and a thick neck rising out of them
  for (const s of [-1, 1]) uc2Along(p, .1, sk, [s * .07, 1.74, -.02], [s * .3, 1.64, -.02], 1.9, .85);
  uc2Taper(p, [0, 1.62, 0], [0, 1.88, .02], .11, .09, sk);
  if (mean) {
    // arms folded hard across the chest
    for (const s of [-1, 1]) {
      uc2Ball(p, .15, sk, s * .4, 1.6, 0, 1.1, 1, 1);
      uc2Taper(p, [s * .42, 1.58, 0], [s * .4, 1.3, .2], .1, .088, sk); uc2Along(p, .095, sk, [s * .42, 1.52, .06], [s * .41, 1.36, .16], 1.5, 1.05);
      uc2Taper(p, [s * .4, 1.3, .2 + (s > 0 ? .02 : 0)], [-s * .22, 1.4, .3 + (s > 0 ? .03 : 0)], .095, .075, sk);
      uc2Ball(p, .075, sk, -s * .26, 1.41, .3 + (s > 0 ? .03 : 0), 1, .9, 1);
      add(new THREE.TorusGeometry(.085, .02, 6, 14), brass, s * .41, 1.34, .18, p).rotation.x = .3;
    }
  } else
  // arms in a double-biceps flex: round shoulders, upper arm out sideways, a long bicep along it, forearm up, fist by the head
  for (const s of [-1, 1]) {
    uc2Ball(p, .15, sk, s * .4, 1.6, 0, 1.1, 1, 1);
    uc2Taper(p, [s * .42, 1.6, 0], [s * .76, 1.65, .02], .1, .085, sk);
    uc2Along(p, .1, sk, [s * .45, 1.66, .04], [s * .72, 1.7, .04], 1.6, 1.1);
    uc2Taper(p, [s * .76, 1.65, .02], [s * .74, 1.97, .05], .11, .075, sk);
    // a clenched fist: a squared block of four knuckles with the thumb wrapped across the front
    const fx = s * .74, fy = 2.04, fz = .06; add(new THREE.BoxGeometry(.13, .12, .11), sk, fx, fy, fz, p);
    for (let k = 0; k < 4; k++) uc2Ball(p, .026, sk, fx - .045 + k * .03, fy + .05, fz + .045, 1, 1, 1, 8);
    add(new THREE.BoxGeometry(.03, .025, .09), skD, fx, fy + .035, fz + .045, p);
    const th = add(new THREE.CapsuleGeometry(.022, .06, 3, 6), sk, fx - s * .02, fy - .01, fz + .065, p); th.rotation.z = Math.PI / 2;
    add(new THREE.TorusGeometry(.09, .02, 6, 14), brass, s * .755, 1.83, .035, p).rotation.x = Math.PI / 2;
  }
  // head: jaw, short hair, full beard, brow, eyes, nose
  uc2Ball(p, .12, sk, 0, 1.97, .02, 1, 1.12, 1.05); uc2Ball(p, .122, hair, 0, 2.02, -.005, 1.02, 1, 1.05);
  uc2Ball(p, .1, hair, 0, 1.89, .06, 1.05, .95, .8);
  for (const s of [-1, 1]) uc2Ball(p, .016, eye, s * .042, 1.99, .118, 1, .7, .6, 8);
  uc2Ball(p, .02, sk, 0, 1.96, .13, .8, 1.5, 1, 8);
  add(new THREE.BoxGeometry(.13, .018, .05), skD, 0, 2.03, .11, p);
  if (mean) {
    // a scowl: brows slanting down to the nose, a downturned mouth, a scar across one eye, a shaved head with a dark stubble cap
    for (const s of [-1, 1]) { const b = add(new THREE.BoxGeometry(.075, .02, .03), hair, s * .045, 2.015, .122, p); b.rotation.z = s * .45; }
    for (const s of [-1, 1]) { const m = add(new THREE.BoxGeometry(.04, .012, .02), mat('uc2Mouth', '#3a1a12'), s * .018, 1.905, .128, p); m.rotation.z = -s * .4; }
    const sc2 = add(new THREE.BoxGeometry(.012, .09, .01), mat('uc2Scar', '#7a3a2a'), .048, 1.99, .123, p); sc2.rotation.z = .3;
  }
  return y + 2.2 * sc;
}

// ---- 1:21 an evil alien: a hunched grey-green creature in a black hooded robe, a huge bulging head, big black slanted eyes with red glints,
// a lipless grin of needle teeth, long thin arms reaching out with three hooked claws ----
function uc2Alien(g, x, y, z, ry = 0, sc = 1) {
  const p = new THREE.Group(); p.position.set(x, y, z); p.rotation.y = ry; p.scale.setScalar(sc); g.add(p);
  const sk = mat('uc2AlienSkin', '#7d9468', { roughness: .45 }), skD = mat('uc2AlienSkinDk', '#4e6343', { roughness: .6 }), robe = mat('uc2AlienRobe', '#231829', { map: TEX.cloth, roughness: .95 }),
    trim = mat('uc2AlienTrim', '#6a1420'), eye = mat('uc2AlienEye', '#050505', { roughness: .05, metalness: .3 }), red = new THREE.MeshStandardMaterial({ color: '#ff2a1a', emissive: '#ff1a0a', emissiveIntensity: 2.2 }),
    tooth = mat('uc2AlienTooth', '#e8e2c8'), claw = mat('uc2AlienClaw', '#1c1a14', { roughness: .3 });
  // robe: a long flared lathe, a red hem band, a high pointed hood behind the head
  uc2Lathe(p, [[.42, 0], [.4, .05], [.3, .55], [.22, 1.0], [.2, 1.3], [.24, 1.42], [.1, 1.5]], robe, 0, 0, 0, 18);
  uc2Lathe(p, [[.425, 0], [.42, .07], [.405, .07]], trim, 0, 0, 0, 18);
  const hood = new THREE.SphereGeometry(.27, 16, 12, 0, Math.PI * 2, 0, Math.PI * .62); hood.scale(1, 1.35, 1);
  const hm = add(hood, robe, 0, 1.68, -.08, p); hm.rotation.x = -.5;
  const tip = add(new THREE.ConeGeometry(.09, .3, 8), robe, 0, 2.04, -.3, p); tip.rotation.x = -.9;
  // hunched: the head pushed forward on a thin neck
  uc2Limb(p, [0, 1.45, 0], [0, 1.62, .1], .045, skD);
  const hd = new THREE.Group(); hd.position.set(0, 1.78, .14); hd.rotation.x = .18; p.add(hd);
  const skull = new THREE.SphereGeometry(.17, 24, 18); { const q = skull.attributes.position; for (let i = 0; i < q.count; i++) { const yy = q.getY(i); const k = yy > 0 ? 1 + yy * 2.4 : 1 - yy * .6; q.setX(i, q.getX(i) * (yy > 0 ? 1 + yy * 1.6 : 1 + yy * 1.8)); q.setZ(i, q.getZ(i) * (yy > 0 ? 1 + yy * 1.2 : 1)); q.setY(i, yy * (yy > 0 ? 1.15 : k)); } skull.computeVertexNormals(); }
  add(skull, sk, 0, 0, 0, hd);
  for (const s of [-1, 1]) { const v = add(new THREE.CylinderGeometry(.008, .008, .2, 5), skD, s * .07, .16, .1, hd); v.rotation.set(.4, 0, s * .3); }
  // eyes: big black almonds slanting up and outwards, a red glint in each
  for (const s of [-1, 1]) {
    const e = uc2Ball(hd, .075, eye, s * .085, .01, .15, 1.5, .62, .45, 16); e.rotation.set(0, s * .35, s * .55);
    uc2Ball(hd, .016, red, s * .095, .02, .185, 1, 1, .5, 8);
    const br = add(new THREE.BoxGeometry(.12, .02, .04), skD, s * .08, .07, .15, hd); br.rotation.z = -s * .55;
  }
  // a wide grin of needle teeth
  add(new THREE.BoxGeometry(.13, .03, .02), mat('uc2AlienMouth', '#2a0a0a'), 0, -.12, .135, hd);
  for (let i = 0; i < 7; i++) { const t = add(new THREE.ConeGeometry(.007, .03, 4), tooth, -.055 + i * .018, -.11, .145, hd); t.rotation.x = Math.PI; }
  for (let i = 0; i < 6; i++) add(new THREE.ConeGeometry(.007, .026, 4), tooth, -.046 + i * .018, -.132, .145, hd);
  // arms reaching forward, three long hooked claws on each hand
  for (const s of [-1, 1]) {
    uc2Ball(p, .08, robe, s * .24, 1.38, 0);
    uc2Limb(p, [s * .25, 1.37, 0], [s * .36, 1.1, .2], .065, robe);
    uc2Limb(p, [s * .36, 1.1, .2], [s * .32, 1.28, .52], .04, sk);
    uc2Ball(p, .05, sk, s * .32, 1.29, .55, 1, .7, 1.1);
    for (let f = -1; f <= 1; f++) {
      const a = [s * .32 + f * .03, 1.29, .58], b = [s * .32 + f * .05, 1.33 + Math.abs(f) * .01, .72];
      uc2Limb(p, a, b, .011, sk);
      const c = add(new THREE.ConeGeometry(.012, .07, 5), claw, b[0], b[1] - .02, b[2] + .03, p); c.rotation.x = 2.1;
    }
  }
  uc2Glow(p, 0, 1.8, .3, .55, '#a0ff80', .12);
  return y + 2.15 * sc;
}

// ---- 1:24 a giant potato: a smooth long oval tuber, pale golden-brown skin with dark eyes and a few sprouts,
// and one half lying beside it cut open to show the pale yellow flesh (rebuilt: the first one read as a rock) ----
function uc2GiantPotato(g, x, y, z, s = 1) {
  const rnd = upRng(124), geo = new THREE.SphereGeometry(.5, 40, 28), q = geo.attributes.position;
  const bumps = []; for (let i = 0; i < 5; i++) { const v = uc2V(rnd() - .5, (rnd() - .5) * .6, rnd() - .5).normalize(); bumps.push([v, .025 + rnd() * .03, .5 + rnd() * .3]); }
  for (let i = 0; i < q.count; i++) { const v = uc2V(q.getX(i), q.getY(i), q.getZ(i)), n = v.clone().normalize(); let k = 1;
    for (const [b, h, w] of bumps) { const d = n.distanceTo(b); if (d < w) k += h * (1 - d / w) * (1 - d / w) * 3; }
    const pinch = 1 - .06 * Math.sin(n.x * 3.1);   // a slightly kidney-shaped waist
    v.multiplyScalar(k); q.setXYZ(i, v.x * 1.6, v.y * .68 * pinch, v.z * .9 * pinch); }
  geo.computeVertexNormals(); geo.computeBoundingBox(); const c0 = -geo.boundingBox.min.y - .02;
  const tex = upTex('uc2potato2', 256, 256, (c, w, h, r) => { c.fillStyle = '#c4985e'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 1800; i++) { const v = 150 + r() * 50 | 0; c.fillStyle = `rgba(${v},${v * .74 | 0},${v * .45 | 0},${.18 + r() * .25})`; c.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2); }
    for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(120,85,45,${.12 + r() * .15})`; c.beginPath(); c.ellipse(r() * w, r() * h, 8 + r() * 18, 4 + r() * 8, r() * 3, 0, 6.3); c.fill(); } });
  const skin = new THREE.MeshStandardMaterial({ map: tex, roughness: .75, flatShading: false });
  const grp = new THREE.Group(); grp.position.set(x, y, z); grp.scale.setScalar(s); g.add(grp);
  const body = add(geo, skin, 0, c0, 0, grp); body.rotation.y = .35;
  // eyes: little dark crescents all over, pale sprouts from three of them
  const dk = mat('uc2PotEye2', '#5a3c1c', { flatShading: false }), spr = mat('uc2Sprout2', '#e6dcae', { flatShading: false });
  for (let i = 0; i < 12; i++) { const n = uc2V(rnd() - .5, rnd() * 1 - .25, rnd() - .5).normalize(); const pt = n.clone().multiply(uc2V(.8, .34, .45)).applyAxisAngle(uc2V(0, 1, 0), .35);
    const e = uc2Ball(grp, .028, dk, pt.x, c0 + pt.y, pt.z, 1.6, .5, 1, 8); e.lookAt(grp.localToWorld(uc2V(pt.x * 2, c0 + pt.y * 2, pt.z * 2)));
    if (i < 3) { const sp = add(new THREE.CapsuleGeometry(.014, .09, 3, 6), spr, pt.x * 1.06, c0 + pt.y * 1.06 + .05, pt.z * 1.06, grp); sp.rotation.set(n.z * .9, 0, -n.x * .9); } }
  // the cut half beside it: skin on the round side, a flat pale-yellow face turned up
  const half = new THREE.Group(); half.position.set(.95, 0, .25); half.rotation.y = -.6; grp.add(half);
  const hg = new THREE.SphereGeometry(.24, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2); hg.scale(1.5, .8, 1);
  add(hg, skin, 0, .19, 0, half);
  const face = add(new THREE.CircleGeometry(.24, 24), mat('uc2PotFlesh', '#f1dc96', { roughness: .55, flatShading: false }), 0, .192, 0, half); face.rotation.x = -Math.PI / 2; face.scale.set(1.5, 1, 1);
  const ring = add(new THREE.RingGeometry(.2, .23, 24), mat('uc2PotRing', '#e4c878', { flatShading: false }), 0, .193, 0, half); ring.rotation.x = -Math.PI / 2; ring.scale.set(1.5, 1, 1);
  // soil crumbs
  const soil = mat('uc2Soil', '#5a4128');
  for (let i = 0; i < 8; i++) { const a = rnd() * 6.28, r = .7 + rnd() * .3; add(new THREE.DodecahedronGeometry(.025 + rnd() * .03, 0), soil, Math.cos(a) * r, .02, Math.sin(a) * r * .6, grp); }
  return y + (c0 + geo.boundingBox.max.y) * s;
}

// ---- 2:6 stepping stones: from this spot two stones lead in to a ring of stones that walks all the way round the statue in the
// middle of the room (owner: "go around the statue rather than around the tree"). The ring's centre is the room's own centre
// (the parent group of a vignette spot); with no room around it (the library page), the defaults put it 1.5 m away.
function uc2SteppingStones(g, x, y, z, cx = 1.16, cz = -.94, ring = 1.0, n = 13, lift = .1) {   // lift: the courtyard paving stands a little above a room's floor
  const rnd = upRng(206), st = mat('uc2StepS', '#6e675c', { roughness: .95 }), st2 = mat('uc2StepSDk', '#5a544b', { roughness: .95 }), moss = mat('uc2StepMoss', '#6a7448');
  if (g.parent && g.parent.isGroup && g.parent !== scene) { g.updateWorldMatrix(true, false); const c = g.worldToLocal(g.parent.getWorldPosition(uc2V(0, 0, 0))); cx = c.x - x; cz = c.z - z; }
  const a0 = Math.atan2(-cz, -cx), r0 = Math.hypot(cx, cz);
  const stone = (px, pz, w, k, rot) => { const s = add(new THREE.DodecahedronGeometry(w, 0), k % 3 ? st : st2, px, y + lift, pz, g); s.scale.set(1, .28, .75 + rnd() * .25); s.rotation.y = rot;
    if (k % 2) add(new THREE.SphereGeometry(.035, 6, 4), moss, px + w * .8, y + lift - .01, pz, g).scale.set(1.6, .4, 1); };
  // the lead-in from the spot towards the statue
  for (let i = 0; i < 2; i++) { const t = i / 2 * (1 - ring / r0); stone(x + cx * t, z + cz * t, .19 + rnd() * .05, i, a0 + rnd()); }
  // the ring round the statue, starting where the lead-in meets it and turning towards the viewer first
  for (let i = 0; i < n; i++) { const a = a0 - i / n * Math.PI * 2; stone(x + cx + Math.cos(a) * ring, z + cz + Math.sin(a) * ring, .16 + rnd() * .06, i + 2, -a + (rnd() - .5) * .5); }
  return y + lift + .06;
}

// ---- 2:7 a tall cypress (the flame-shaped tree of the courtyard, much bigger), rooted in a ring of stones ----
function uc2TallCypress(g, x, y, z, s = 1.15) {
  const sub = new THREE.Group(); sub.position.set(x, y, z); g.add(sub);
  const n0 = scene.children.length; UD.cypress(0, 0, s, 0); for (const o of scene.children.slice(n0)) sub.add(o);
  const st = mat('uc2Step', '#9c9282', { roughness: .95 }), soil = mat('uc2Soil', '#5a4128');
  add(new THREE.CylinderGeometry(.55, .6, .06, 14), soil, x, y + .03, z, g);
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; add(new THREE.DodecahedronGeometry(.13, 0), st, x + Math.cos(a) * .62, y + .07, z + Math.sin(a) * .62, g).scale.y = .7; }
  // roots gripping the ground
  const bark = mat('uc2Bark', '#5a4030');
  for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 + .3; uc2Limb(g, [x, y + .25, z], [x + Math.cos(a) * .5, y + .02, z + Math.sin(a) * .5], .05, bark); }
  return y + .12;   // the spot is the foot of the tree, on its ring of soil
}

// ---- 2:9 the water basin with a small marble figure standing in it, glowing gold from within ----
function uc2GlowingStatueBasin(g, x, y, z) {
  const top = P.basin(g, x, y, z), H = .55;
  const st = makeStatue(THREE, { pose: 'festival', height: H });
  st.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); o.material.emissive = new THREE.Color('#ffc860'); o.material.emissiveIntensity = .75; o.castShadow = false; o.userData.dyn = 1; } });
  st.position.set(x, top - .05, z); st.userData.mergeInside = 1; g.add(st);
  uc2Glow(g, x, top + H * .55, z, 1.25, '#ffd27a', .55);
  uc2Glow(g, x, top + H * .5, z, .5, '#fff2c0', .6);
  return top + H + .12;
}

// ---- 2:11 a short sword driven point-down into a wooden chopping block, with a small axe resting against the block ----
function uc2SwordInBlock(g, x, y, z) {
  const rnd = upRng(211), wood = mat('uc2Block', '#8a6440', { map: TEX.wood }), endg = mat('uc2BlockEnd', '#b08a5c'), steel = mat('uc2Steel', '#c9ced4', { metalness: .8, roughness: .25 }),
    steelDk = mat('uc2SteelDk', '#6c7278', { metalness: .7, roughness: .35 }), grip = mat('uc2Grip', '#4a2c18'), brass = mat('uc2Brass', '#c99a3a', { metalness: .55, roughness: .35 }), iron = mat('uc2AxeIron', '#4a4846', { metalness: .6, roughness: .45 });
  // the block: a thick round of log with rings on top
  cyl(.34, .37, .5, 14, wood, x, y, z, g); const top = add(new THREE.CylinderGeometry(.34, .34, .01, 14), endg, x, y + .505, z, g);
  for (const r of [.1, .2, .28]) { const t = add(new THREE.TorusGeometry(r, .006, 4, 20), mat('uc2Ring', '#8a6440'), x, y + .512, z, g); t.rotation.x = Math.PI / 2; }
  // the sword, blade stuck in the block, hilt up: a leaf-shaped blade, a broad guard, a ribbed grip and a round pommel
  const sw = new THREE.Group(); sw.position.set(x + .03, y + .5, z); sw.rotation.z = .06; g.add(sw);
  const bl = new THREE.Shape(); bl.moveTo(-.035, -.15); bl.lineTo(-.045, .25); bl.quadraticCurveTo(-.05, .5, -.03, .62); bl.lineTo(.03, .62); bl.quadraticCurveTo(.05, .5, .045, .25); bl.lineTo(.035, -.15);
  const bg = new THREE.ExtrudeGeometry(bl, { depth: .012, bevelEnabled: true, bevelThickness: .006, bevelSize: .008, bevelSegments: 1 }); bg.translate(0, 0, -.006);
  add(bg, steel, 0, 0, 0, sw); add(new THREE.BoxGeometry(.012, .72, .016), steelDk, 0, .25, 0, sw);
  add(new THREE.BoxGeometry(.2, .035, .06), brass, 0, .64, 0, sw);
  for (let i = 0; i < 4; i++) cyl(.026, .026, .035, 8, grip, 0, .66 + i * .038, 0, sw);
  add(new THREE.SphereGeometry(.045, 12, 8), brass, 0, .83, 0, sw);
  // a small axe leaning against the block
  // the axe leans against the block from outside it: the foot of the haft on the ground, the head up against the block's rim
  const ax = new THREE.Group(); ax.position.set(x + .62, y, z + .18); ax.rotation.set(0, -.35, .42); g.add(ax);
  cyl(.026, .03, .62, 8, mat('uc2Haft2', '#c8a070', { flatShading: false }), 0, 0, 0, ax);
  const hd = new THREE.Shape(); hd.moveTo(0, -.04); hd.lineTo(.16, -.08); hd.quadraticCurveTo(.2, 0, .16, .08); hd.lineTo(0, .04);
  const hg = new THREE.ExtrudeGeometry(hd, { depth: .035, bevelEnabled: true, bevelThickness: .006, bevelSize: .006, bevelSegments: 1 }); hg.translate(0, 0, -.0175); add(hg, mat('uc2AxeIron2', '#8e949a', { metalness: .7, roughness: .3 }), .02, .52, 0, ax);
  return y + 1.35;
}

// ---- 2:12 an immersion pool (a mikveh, as in the James synagogue court): a stone tank with steps going down into clear water ----
function uc2ImmersionPool(g, x, y, z) {
  // pale dressed stone, a broad coping rim, clear water filling the tank almost to the top, and a stair of five steps along the left
  // wall going from the rim down under the water (rebuilt: the first version read as a crate)
  const st = mat('uc2PoolStone2', '#e2d6c0', { roughness: .85 }), lip = mat('uc2PoolLip2', '#f1e8d6', { roughness: .8 }), stepM = mat('uc2PoolStep', '#d6c8ae', { roughness: .85 }),
    water = new THREE.MeshStandardMaterial({ color: '#6fc3d0', roughness: .05, metalness: .15, transparent: true, opacity: .78, emissive: '#1a4a52', emissiveIntensity: .25 });
  const W = 1.7, D = 1.2, H = .5, t = .14;
  for (const [w, d, px, pz] of [[W, t, 0, -D / 2 + t / 2], [W, t, 0, D / 2 - t / 2], [t, D, -W / 2 + t / 2, 0], [t, D, W / 2 - t / 2, 0]]) box(w, H, d, st, x + px, y, z + pz, g);
  for (const [w, d, px, pz] of [[W + .16, .22, 0, -D / 2], [W + .16, .22, 0, D / 2], [.22, D + .16, -W / 2, 0], [.22, D + .16, W / 2, 0]]) box(w, .07, d, lip, x + px, y + H, z + pz, g);
  // joints between the blocks
  for (let i = 1; i < 4; i++) box(.012, H - .02, .01, mat('uc2PoolJoint', '#b8a98e'), x - W / 2 + i * W / 4, y, z + D / 2 + .001, g);
  // the stair: five steps from the rim down along the left wall, the top two dry, the rest under the water
  for (let k = 0; k < 5; k++) box(.2, H - .02 - k * .1, D - 2 * t, stepM, x - W / 2 + t + .1 + k * .2, y, z, g);
  box(W - 2 * t, .03, D - 2 * t, mat('uc2PoolFloor', '#9fd0d4'), x, y, z, g);
  const wt = box(W - 2 * t - .01, .015, D - 2 * t - .01, water, x, y + H - .16, z, g); wt.userData.nocol = 1;
  // a step up to the rim outside, centred on the front
  box(.6, .22, .32, st, x - .3, y, z + D / 2 + .16, g);
  return y + H + .1;
}

// ---- 2:12 the immersion pool sunk into the ground: only a low stone kerb shows; inside, steps go down from the side nearest the
// viewer into clear water that deepens toward the far end. The courtyard paving is solid, so the depth is painted on the water
// surface (steps fading into blue) rather than dug out. lift: the courtyard paving stands this far above the room's floor ----
function uc2SunkenPool(g, x, y, z, lift = .1) {
  const W = 1.2, D = 1.25, yy = y + lift;
  const tex = upTex('uc2poolDepth', 256, 320, (c, w, h, r) => {
    const gr = c.createLinearGradient(0, h, 0, 0); gr.addColorStop(0, '#9fd8d8'); gr.addColorStop(.45, '#4aa6b6'); gr.addColorStop(1, '#1a5a78'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
    // five steps, the top one at the near (bottom) edge, each one narrower, bluer and darker as it goes down
    for (let k = 0; k < 5; k++) { const y0 = h - k * h * .1, th = h * .1, a = 1 - k * .18;
      c.fillStyle = `rgba(${226 - k * 30},${214 - k * 12},${192 - k * 2},${a})`; c.fillRect(w * .06, y0 - th, w * .88, th - 4);
      c.fillStyle = `rgba(20,60,80,${.35 + k * .08})`; c.fillRect(w * .06, y0 - 6, w * .88, 5); }
    // ripples and highlights on the surface
    for (let i = 0; i < 40; i++) { c.strokeStyle = `rgba(255,255,255,${.15 + r() * .25})`; c.lineWidth = 1.5; c.beginPath(); const cx = r() * w, cy = r() * h * .7; c.ellipse(cx, cy, 8 + r() * 18, 2 + r() * 3, 0, 0, Math.PI * (1 + r())); c.stroke(); } });
  const water = new THREE.MeshStandardMaterial({ map: tex, roughness: .08, metalness: .1, emissive: '#0a3040', emissiveIntensity: .2 });
  const surf = add(new THREE.PlaneGeometry(W, D), water, x, yy + .03, z, g); surf.rotation.x = -Math.PI / 2;
  // the stone kerb round it, only a hand's breadth high
  const kerb = mat('uc2PoolLip2', '#f1e8d6', { roughness: .8 }), t = .18;
  box(W + 2 * t, .07, t, kerb, x, yy, z - D / 2 - t / 2, g); box(W + 2 * t, .07, t, kerb, x, yy, z + D / 2 + t / 2, g);
  box(t, .07, D, kerb, x - W / 2 - t / 2, yy, z, g); box(t, .07, D, kerb, x + W / 2 + t / 2, yy, z, g);
  for (const k of [-1, 1]) add(new THREE.CylinderGeometry(.05, .05, .5, 8), mat('uc2Rail', '#c99a3a', { metalness: .5, roughness: .4 }), x + k * (W / 2 - .05), yy + .25, z + D / 2 + .02, g);
  return yy + .1;
}

// the wooden stand of the laurel wreath (objects/up-d.js), on its own: a turned post on a round foot with a head block on top
function uc2Stand(g, x, y, z) {
  const wood = 'woodLt';
  uc2Lathe(g, [[0, 0], [.27, 0], [.285, .03], [.25, .06], [.16, .09], [.075, .13], [.06, .22], [.08, .27], [.055, .33], [.04, .5], [.046, .8], [.04, 1.0], [.062, 1.06], [.05, 1.1], [.06, 1.16]], wood, x, y, z, 10);
  const sh = add(new THREE.IcosahedronGeometry(.22, 1), wood, x, y + 1.2, z, g); sh.scale.set(1, .32, .62);
  cyl(.075, .09, .12, 8, wood, x, y + 1.24, z, g);
  return y + 1.33;
}
// ---- 2:13 a skull on the wreath's stand ----
// a skull on its own (used on the stand, in the sewing chest and on the spindle stool); s scales it; returns its top
function uc2Skull(g, x, y, z, s = 1, ry = 0) {
  const bone = mat('uc2Bone', '#e8dfc6', { roughness: .7, flatShading: false }), boneDk = mat('uc2BoneDk', '#bfb291', { flatShading: false }), hole = mat('uc2Hole', '#1a1410');
  const sk = new THREE.Group(); sk.position.set(x, y + .15 * s, z); sk.scale.setScalar(s); sk.rotation.y = ry; g.add(sk);
  uc2Ball(sk, .14, bone, 0, .04, -.01, 1, 1.02, 1.15, 20);
  for (const k of [-1, 1]) uc2Ball(sk, .05, bone, k * .085, -.04, .08, 1, .8, 1, 12);
  uc2Ball(sk, .085, bone, 0, -.07, .07, 1, .8, .9, 14);
  const jaw = add(new THREE.TorusGeometry(.065, .022, 6, 14, Math.PI), boneDk, 0, -.13, .06, sk); jaw.rotation.set(Math.PI / 2 + .2, 0, Math.PI);
  uc2Ball(sk, .03, boneDk, 0, -.15, .12, 1.4, .7, .8, 10);
  for (const k of [-1, 1]) uc2Ball(sk, .042, hole, k * .05, 0, .125, 1, 1.1, .5, 12);
  const ns = add(new THREE.ConeGeometry(.02, .05, 3), hole, 0, -.055, .148, sk); ns.rotation.x = Math.PI;
  for (let i = 0; i < 6; i++) add(new THREE.BoxGeometry(.014, .022, .012), bone, -.035 + i * .014, -.105, .14 - Math.abs(i - 2.5) * .006, sk);
  add(new THREE.BoxGeometry(.09, .004, .01), hole, 0, -.118, .14, sk);
  return y + .34 * s;
}
// ---- 2:13 a skull on the wreath's stand ----
function uc2SkullOnStand(g, x, y, z) { const top = uc2Stand(g, x, y, z); return uc2Skull(g, x, top - .02, z) + .02; }

// the written record of debt (shared by the sheet on the pole and the sheet on the ground)
function uc2DebtTex() {
  return upTex('uc2debt', 256, 340, (c, w, h, r) => { c.fillStyle = '#ead9b0'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(120,90,50,${r() * .08})`; c.fillRect(r() * w, r() * h, 2, 2); }
    c.fillStyle = 'rgba(150,110,60,.35)'; c.fillRect(0, 0, w, 6); c.fillRect(0, h - 6, w, 6);
    c.fillStyle = '#2a1c12'; c.font = 'bold 30px serif'; c.textAlign = 'center'; c.fillText('ΧΕΙΡΟΓΡΑΦΟΝ', w / 2, 52);
    c.font = '17px serif'; c.textAlign = 'left';
    for (let i = 0; i < 9; i++) { const yy = 84 + i * 25; c.fillStyle = '#3a2a1a'; let xx = 18; while (xx < w - 70) { const L = 10 + r() * 34; c.fillRect(xx, yy, L, 3); xx += L + 7; } c.font = 'bold 18px serif'; c.fillText(['Δ', 'Χ', 'ΔΔ', 'Η', 'Π', 'ΧΧ', 'Δ', 'Η', 'Π'][i] + '·', w - 58, yy + 5); }
    c.strokeStyle = '#3a2a1a'; c.lineWidth = 2; c.beginPath(); c.moveTo(20, h - 40); c.lineTo(w - 20, h - 40); c.stroke(); c.font = 'italic 18px serif'; c.fillText('ὀφείλημα', w - 110, h - 18);
    c.fillStyle = '#8a1a14'; c.beginPath(); c.arc(38, h - 22, 13, 0, 6.3); c.fill(); });
}
// ---- 2:20 the same record of debt lying on the ground, curling up at both ends (lift: the Locked Chest floor height) ----
function uc2DebtOnGround(g, x, y, z, lift = .28) {
  const sheet = new THREE.PlaneGeometry(.62, .82, 8, 12), q = sheet.attributes.position;
  for (let i = 0; i < q.count; i++) { const yy = q.getY(i); const e = Math.max(0, Math.abs(yy) - .28); q.setZ(i, e * e * 1.6 + .004); }
  sheet.computeVertexNormals();
  const sh = add(sheet, new THREE.MeshStandardMaterial({ map: uc2DebtTex(), roughness: .9, side: THREE.DoubleSide }), x, y + lift + .01, z, g); sh.rotation.set(-Math.PI / 2, 0, .35);
  return y + lift + .08;
}

// ---- 2:20 the skull lying on the ground, no stand (lift: the Locked Chest floor height) ----
function uc2SkullOnGround(g, x, y, z, lift = .28) { return uc2Skull(g, x, y + lift - .02, z, 1.25, .4); }

// ---- 2:14 a record of debt nailed to a wooden pole: a tall rough post with a written sheet fixed by a big iron nail ----
function uc2DebtRecord(g, x, y, z) {
  const wood = mat('uc2Post', '#7a5638', { map: TEX.wood }), iron = mat('uc2Nail', '#2e2c2a', { metalness: .6, roughness: .5 });
  cyl(.3, .34, .1, 10, mat('uc2PostFoot', '#9a8a72'), x, y, z, g);
  cyl(.07, .085, 2.05, 8, wood, x, y + .08, z, g);
  const tex = uc2DebtTex();
  const _unused = (0 && upTex('uc2debt-old', 256, 340, (c, w, h, r) => { c.fillStyle = '#ead9b0'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(120,90,50,${r() * .08})`; c.fillRect(r() * w, r() * h, 2, 2); }
    c.fillStyle = 'rgba(150,110,60,.35)'; c.fillRect(0, 0, w, 6); c.fillRect(0, h - 6, w, 6);
    c.fillStyle = '#2a1c12'; c.font = 'bold 30px serif'; c.textAlign = 'center'; c.fillText('ΧΕΙΡΟΓΡΑΦΟΝ', w / 2, 52);
    c.font = '17px serif'; c.textAlign = 'left';
    for (let i = 0; i < 9; i++) { const yy = 84 + i * 25; c.fillStyle = '#3a2a1a'; let xx = 18; while (xx < w - 70) { const L = 10 + r() * 34; c.fillRect(xx, yy, L, 3); xx += L + 7; } c.font = 'bold 18px serif'; c.fillText(['Δ', 'Χ', 'ΔΔ', 'Η', 'Π', 'ΧΧ', 'Δ', 'Η', 'Π'][i] + '·', w - 58, yy + 5); }
    c.strokeStyle = '#3a2a1a'; c.lineWidth = 2; c.beginPath(); c.moveTo(20, h - 40); c.lineTo(w - 20, h - 40); c.stroke(); c.font = 'italic 18px serif'; c.fillText('ὀφείλημα', w - 110, h - 18);
    c.fillStyle = '#8a1a14'; c.beginPath(); c.arc(38, h - 22, 13, 0, 6.3); c.fill(); }));
  const sheet = new THREE.PlaneGeometry(.62, .82, 6, 6), q = sheet.attributes.position;
  for (let i = 0; i < q.count; i++) { const yy = q.getY(i), xx = q.getX(i); q.setZ(i, .03 * Math.max(0, -yy - .15) * 4 * (1 + Math.abs(xx)) + .01 * Math.sin(xx * 9)); }
  sheet.computeVertexNormals();
  const sh = add(sheet, new THREE.MeshStandardMaterial({ map: tex, roughness: .9, side: THREE.DoubleSide }), x, y + 1.42, z + .09, g); sh.rotation.x = -.04;
  // the nail through the top of the sheet, its head proud of the paper
  const nl = add(new THREE.CylinderGeometry(.006, .006, .14, 6), iron, x, y + 1.815, z + .06, g); nl.rotation.x = Math.PI / 2;
  const nh = add(new THREE.CylinderGeometry(.026, .022, .016, 10), iron, x, y + 1.815, z + .13, g); nh.rotation.x = Math.PI / 2;
  return y + 1.9;
}

// ---- 2:16 food and drink: the library honey jar, half again as big, beside a board of round scored loaves and a broken loaf ----
function uc2HoneyAndBread(g, x, y0, z, lift = .12) {
  const y = y0 + lift;   // lift: the Locked Chest's floor stands above the room's ground
  g.userData.uc2Food = [x, z];   // so the 2:17 shadow can find it
  const rnd = upRng(216), jg = new THREE.Group(); jg.position.set(x - .2, y, z - .05); jg.scale.setScalar(1.6); g.add(jg);
  const jt = OBJECTS.get('honey-jar').fn(jg, 0, 0, 0), jarTop = y + (jt || .5) * 1.6;
  const crust = mat('uc2Crust', '#c98a42', { roughness: .9, flatShading: false }), crustDk = mat('uc2CrustDk', '#9a6028', { flatShading: false }),
    crumb = mat('uc2Crumb', '#f0dcaa', { roughness: 1, flatShading: false }), board = mat('uc2Board', '#9c7148', { map: TEX.wood });
  const bx = x + .52, bz = z + .12; cyl(.42, .42, .06, 18, board, bx, y, bz, g);
  for (const [dx, dz, r] of [[-.14, -.08, .21], [.16, .07, .18]]) { const lx = bx + dx, lz = bz + dz;
    uc2Ball(g, r, crust, lx, y + .06 + r * .45, lz, 1, .62, 1, 18);
    for (let k = -1; k <= 1; k++) { const cut = add(new THREE.BoxGeometry(r * 1.3, .012, .018), crustDk, lx, y + .05 + r * .45 + r * .6, lz + k * r * .38, g); cut.rotation.y = .3; } }
  // a loaf broken open, its pale crumb showing
  const hx = bx + .05, hz = bz + .32; const hl = add(new THREE.SphereGeometry(.15, 16, 10, 0, Math.PI), crust, hx, y + .13, hz, g); hl.rotation.set(0, -.4, Math.PI / 2); hl.scale.set(1, .65, 1);
  const face = add(new THREE.CircleGeometry(.15, 16), crumb, hx + .002, y + .13, hz, g); face.rotation.set(0, -.4 + Math.PI / 2, 0); face.scale.set(1, .65, 1);
  for (let i = 0; i < 6; i++) add(new THREE.DodecahedronGeometry(.012 + rnd() * .01, 0), crumb, hx + (rnd() - .5) * .25, y + .06, hz + .08 + rnd() * .1, g);
  // the library's hanging scales (the money-changer's balance), standing behind the food (owner: "put the scales there")
  OBJECTS.get('hanging-scales').fn(g, x + .2, y + .2, z - .55);   // raised to stand on top of the 2:17 shadow
  return Math.max(jarTop, y + .3);
}

// ---- 2:17 a shadow: the long dark shadow of the honey jar and the loaves, stretching across the ground from the 2:16 spot to here ----
// toward: where the food stands, relative to this spot; defaults to the Locked Chest room's near-left spot when there is no room around it
function uc2CastShadow(g, x, y, z, tx = 0, tz = 1.98, lift = .3) {
  // in a room, aim at the 2:16 food (a sibling spot group); otherwise use the defaults
  const sib = g.parent && g.parent !== scene && g.parent.children.find(c => c !== g && c.userData.uc2Food);
  if (sib) { g.updateWorldMatrix(true, false); sib.updateWorldMatrix(true, false); const w = sib.localToWorld(uc2V(sib.userData.uc2Food[0], 0, sib.userData.uc2Food[1])), l = g.worldToLocal(w); tx = l.x - x; tz = l.z - z; }
  const L = Math.hypot(tx, tz) + .45, ang = Math.atan2(tx, tz);
  const tex = upTex('uc2shadow4', 256, 512, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = '#fff';
    // drawn from the foot of the objects (bottom of the canvas) out to the far end (top), stretched long like a low evening sun:
    // the jug (wide belly, narrow neck, flared lip, a loop handle) and two round loaves beside it
    const S = (px, py) => [px * w, (1 - py) * h];
    c.beginPath(); c.moveTo(...S(.2, 0));
    for (const [px, py] of [[.12, .1], [.08, .25], [.12, .4], [.22, .5], [.25, .62], [.23, .74], [.18, .8], [.2, .84], [.4, .84], [.42, .8], [.37, .74], [.35, .62], [.38, .5], [.48, .4], [.52, .25], [.48, .1], [.4, 0]]) c.lineTo(...S(px, py));
    c.fill();
    c.lineWidth = w * .045; c.strokeStyle = '#fff'; c.beginPath(); c.moveTo(...S(.36, .72)); c.bezierCurveTo(...S(.58, .74), ...S(.6, .5), ...S(.46, .46)); c.stroke();
    for (const [cx, cy, rx, ry] of [[.66, .16, .2, .15], [.84, .27, .15, .13], [.8, .06, .16, .08]]) { c.beginPath(); c.ellipse(...S(cx, cy), rx * w, ry * h, 0, 0, 6.3); c.fill(); }
    c.globalCompositeOperation = 'destination-out'; const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,255,255,.25)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gr; c.fillRect(0, 0, w, h); });
  // a solid cut-out (alphaTest), not a transparent sheet: the town's render passes drop thin transparent ground sheets
  const m = new THREE.MeshLambertMaterial({ map: tex, alphaTest: .35, color: '#5e4e3d', polygonOffset: true, polygonOffsetFactor: -2 });
  const pl = add(new THREE.PlaneGeometry(1.4, L), m, x + tx / 2, y + lift, z + tz / 2, g);
  pl.rotation.set(-Math.PI / 2, 0, -ang); pl.userData.nocol = 1; pl.userData.dyn = 1; pl.renderOrder = 2;
  // a flat dark stone under the far end so the spot has something to stand on
  const st = add(new THREE.CylinderGeometry(.16, .18, .04, 10), mat('uc2ShadowStone', '#bfb39b'), x, y + lift - .01, z, g);
  return y + lift + .04;
}

// ---- 2:18 a floating, glorious angel: a figure in a white and gold robe hovering above the ground, arms reaching out,
// two great feathered wings raised behind, a golden halo, a warm glow and sparkles round it, its shadow on the ground below ----
function uc2Angel(g, x, y, z, ry = 0, lift = .95) {
  const rnd = upRng(218), p = new THREE.Group(); p.position.set(x, y + lift, z); p.rotation.y = ry; g.add(p);
  upPerson(p, '#f7f3e8', { arms: 'reach', hair: 2, cloak: '#e9cf7a', fem: false });
  const feather = mat('uc2Feather', '#fbfaf4', { roughness: .7, side: THREE.DoubleSide, flatShading: false }), featherSh = mat('uc2FeatherSh', '#e6e1d2', { roughness: .8, side: THREE.DoubleSide, flatShading: false }),
    goldE = new THREE.MeshStandardMaterial({ color: '#f2c64a', emissive: '#c98a10', emissiveIntensity: .9, metalness: .6, roughness: .3 });
  // wings: three rows of long feathers fanned up and out from each shoulder blade
  for (const s of [-1, 1]) {
    const w = new THREE.Group(); w.position.set(s * .1, 1.3, -.14); w.rotation.set(-.25, s * -.35, 0); p.add(w);
    const rows = [[11, .95, .12, feather], [9, .62, .13, featherSh], [7, .36, .12, feather]];
    rows.forEach(([n, len, wid, m], r) => { for (let k = 0; k < n; k++) { const t = k / (n - 1), a = (.15 + t * 1.45) * s;
      const f = new THREE.SphereGeometry(.5, 10, 6); f.scale(wid, len * (.75 + .25 * Math.sin(t * Math.PI)), .03); f.translate(0, len * .45, 0);
      const fm = add(f, m, 0, 0, -.01 * r, w); fm.rotation.z = -a + s * (-.2); fm.position.set(s * (.06 + t * .18), r * .05, -.02 * r); } });
  }
  // halo and glow
  const halo = add(new THREE.TorusGeometry(.13, .018, 8, 32), goldE, 0, 1.86, -.03, p); halo.rotation.x = Math.PI / 2 - .25;
  uc2Glow(p, 0, 1.25, -.1, 2.6, '#ffe7a8', .45); uc2Glow(p, 0, 1.85, 0, .7, '#fff4c8', .7);
  for (let i = 0; i < 9; i++) { const a = rnd() * 6.28, r = .5 + rnd() * .5; add(new THREE.OctahedronGeometry(.025, 0), goldE, Math.cos(a) * r, .2 + rnd() * 1.8, Math.sin(a) * r * .6, p); }
  // a soft round shadow on the ground under it
  const sh = add(new THREE.CircleGeometry(.4, 20), new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: .22, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), x, y + .11, z, g); sh.rotation.x = -Math.PI / 2;
  add(new THREE.CylinderGeometry(.22, .24, .05, 14), mat('uc2AngelStone', '#d8cdb8'), x, y + .08, z, g);
  return y + lift + 2.05;
}

// ---- an empty spot: a plain round paving stone, for a spot whose object the owner took away ----
function uc2EmptySpot(g, x, y, z, lift = .28) { add(new THREE.CylinderGeometry(.24, .27, .05, 14), mat('uc2SpotStone', '#b8ab92', { roughness: .9 }), x, y + lift, z, g); return y + lift + .05; }   // lift: the Locked Chest floor stands above the room's ground

// ---- 2:22 a spread of food on a low wooden tray: the library's bowl of offerings, round loaves, grapes, pomegranates, figs and a cheese ----
function uc2FoodSpread(g, x, y, z) {
  const rnd = upRng(222), wood = mat('uc2Tray', '#8a6440', { map: TEX.wood });
  box(1.3, .22, .8, wood, x, y, z, g); box(1.38, .04, .88, wood, x, y + .22, z, g);
  const ty = y + .26, bt = OBJECTS.get('bowl-of-offerings').fn(g, x, ty, z - .08);
  const crust = mat('uc2Crust', '#c98a42', { roughness: .9, flatShading: false }), crustDk = mat('uc2CrustDk', '#9a6028', { flatShading: false });
  for (const [dx, dz, r] of [[-.45, -.18, .12], [-.42, .16, .1]]) { uc2Ball(g, r, crust, x + dx, ty + r * .45, z + dz, 1, .62, 1, 16);
    for (let k = -1; k <= 1; k++) add(new THREE.BoxGeometry(r * 1.2, .01, .015), crustDk, x + dx, ty + r * 1.05, z + dz + k * r * .35, g).rotation.y = .3; }
  // grapes hanging over the edge
  const grape = mat('uc2Grape', '#5a2a5e', { roughness: .35, flatShading: false });
  for (let i = 0; i < 16; i++) { const row = Math.floor(Math.sqrt(i * 2)); uc2Ball(g, .032, grape, x + .42 + (rnd() - .5) * .1 * (4 - row * .5), ty + .2 - row * .04, z + .22 + (rnd() - .5) * .06, 1, 1, 1, 8); }
  add(new THREE.CylinderGeometry(.008, .008, .08, 5), mat('uc2Stem', '#5a4a22'), x + .42, ty + .25, z + .22, g);
  // pomegranates and figs
  const pom = mat('uc2Pom', '#a8242a', { roughness: .5, flatShading: false }), fig = mat('uc2Fig', '#6a3a5a', { roughness: .6, flatShading: false });
  for (const [dx, dz] of [[.22, -.25], [.36, -.12]]) { uc2Ball(g, .07, pom, x + dx, ty + .065, z + dz, 1, .95, 1, 12); add(new THREE.ConeGeometry(.025, .04, 6), pom, x + dx, ty + .14, z + dz, g); }
  for (let i = 0; i < 4; i++) { const f = uc2Ball(g, .04, fig, x - .15 + i * .07, ty + .04, z + .3, 1, 1.2, 1, 10); }
  // a round cheese with a wedge cut out
  const ch = add(new THREE.CylinderGeometry(.11, .11, .08, 18, 1, false, .5, 5.4), mat('uc2Cheese', '#ecd27a', { flatShading: false }), x + .5, ty + .04, z + .05, g);
  return Math.max(bt || ty + .3, ty + .3);
}

// ---- 3:1 the loom standing straight up (the library loom leans back), with a stool behind it: the seat where Christ is seated ----
function uc2LoomUpright(g, x, y, z) {
  const sub = new THREE.Group(); g.add(sub); const top = OBJECTS.get('loom').fn(sub, x, y, z);
  for (const c of sub.children) if (Math.abs(c.rotation.x + .22) < .01) c.rotation.x = 0;
  // the seat: a turned stool with a purple cushion and gold tassels, behind the loom
  const wood = mat('uc2Seat', '#7a5236', { map: TEX.wood }), purple = mat('uc2Cushion', '#5a2a6e', { roughness: .8, flatShading: false }), gold = mat('uc2Tassel', '#d9a93a', { metalness: .5, roughness: .4 });
  const sx = x, sz = z - .75; cyl(.26, .24, .07, 14, wood, sx, y + .48, sz, g);
  for (let k = 0; k < 4; k++) { const a = k / 4 * Math.PI * 2 + .78; const lg = uc2Limb(g, [sx + Math.cos(a) * .17, y + .48, sz + Math.sin(a) * .17], [sx + Math.cos(a) * .23, y, sz + Math.sin(a) * .23], .028, wood); }
  uc2Ball(g, .25, purple, sx, y + .6, sz, 1, .28, 1, 18);
  for (let k = 0; k < 4; k++) { const a = k / 4 * Math.PI * 2 + .78; add(new THREE.ConeGeometry(.02, .07, 6), gold, sx + Math.cos(a) * .24, y + .55, sz + Math.sin(a) * .24, g).rotation.x = Math.PI; }
  return top;
}

// ---- 3:2 a brain resting on top of the pile of cloth bolts: pink, two halves with a groove down the middle, folded all over ----
function uc2Brain(g, x, y, z, s = 1) {
  const geo = new THREE.SphereGeometry(.2, 48, 32), q = geo.attributes.position;
  for (let i = 0; i < q.count; i++) { const v = uc2V(q.getX(i), q.getY(i), q.getZ(i)), n = v.clone().normalize();
    let k = 1 + .055 * Math.sin(n.x * 23 + Math.sin(n.z * 9) * 2.2) * Math.sin(n.y * 19 + n.z * 7) + .03 * Math.sin(n.z * 31 + n.y * 11);
    k -= .2 * Math.exp(-Math.pow(n.x / .07, 2)) * Math.max(0, n.y + .3);
    v.multiplyScalar(k); q.setXYZ(i, v.x * 1.05, v.y * .72, v.z * 1.3); }
  geo.computeVertexNormals();
  const pink = new THREE.MeshStandardMaterial({ color: '#e7a3a6', roughness: .45, metalness: 0, flatShading: false });
  const b = add(geo, pink, x, y + .14 * s, z, g); b.scale.setScalar(s);
  const stem = add(new THREE.CylinderGeometry(.04, .03, .1, 10), mat('uc2Stem2', '#d08a8e', { flatShading: false }), x, y + .04 * s, z - .1 * s, g); stem.scale.setScalar(s);
  return y + .3 * s;
}
function uc2BoltsWithBrain(g, x, y, z) { const top = OBJECTS.get('cloth-bolt-pyramid').fn(g, x, y, z); return uc2Brain(g, x, top - .04, z, 1.15); }

// ---- 3:3 the open sewing chest with the skull lying inside it; 3:5 the spindle stool with a skull on top ----
function uc2SewingChestSkull(g, x, y, z) { const top = OBJECTS.get('open-sewing-chest').fn(g, x, y, z); return Math.max(top, uc2Skull(g, x, y + .34, z + .02, 1, .3)); }   // raised so it shows over the chest's rim
function uc2SpindleStoolSkull(g, x, y, z) { const top = OBJECTS.get('stool-with-spindle').fn(g, x, y, z); return uc2Skull(g, x - .05, top - .1, z, 1.1, -.3); }

// ---- 3:6 the bed under an eerie red light: a red lamp-glow hanging over it and a red light washing the covers ----
function uc2BedRedLight(g, x, y, z) {
  const sub = new THREE.Group(); g.add(sub); const top = OBJECTS.get('bed').fn(sub, x, y, z);
  { g.updateWorldMatrix(true, true); const b = new THREE.Box3().setFromObject(sub), c = b.getCenter(uc2V(0, 0, 0)); const l = g.worldToLocal(c); x = l.x; z = l.z; }
  // no lamp and no chain: a slow, pulsing cloud of deep red light hanging over the bed, like smouldering wrath, with a faint red haze
  // around it and a red light that throbs on the covers
  const L = new THREE.PointLight('#ff1a0a', 5, 3.4, 1.6); L.position.set(x, top + .6, z); L.userData.dyn = 1; g.add(L);
  const rnd = upRng(306), puffs = [];
  for (let k = 0; k < 7; k++) { const px = x + (rnd() - .5) * .9, py = top + .3 + rnd() * .4, pz = z + (rnd() - .5) * .7, sz = .8 + rnd() * .7;
    puffs.push([uc2Glow(g, px, py, pz, sz, k % 3 ? '#b80a06' : '#ff2a10', .28 + rnd() * .14), px, py, sz, k]); }
  const core = uc2Glow(g, x, top + .5, z, 1.1, '#ff3a1a', .5), haze = uc2Glow(g, x, top + .3, z, 2.6, '#7a0402', .3);
  FIRES.push({ update: t => { const p = .75 + .25 * Math.sin(t * 1.3) + .08 * Math.sin(t * 3.7);
    L.intensity = 5 * p; core.material.opacity = .5 * p; haze.material.opacity = .3 * p;
    for (const [s, px, py, sz, k] of puffs) { s.position.y = py + Math.sin(t * .6 + k * 1.9) * .06; s.position.x = px + Math.sin(t * .4 + k) * .05; const q = sz * (1 + .12 * Math.sin(t * .9 + k * 2.3)); s.scale.set(q, q, 1); } } });
  return top;
}

// ---- 3:8 a wardrobe standing open: a tall wooden cupboard with both doors swung wide, shelves of folded clothes and robes hanging inside ----
function uc2OpenWardrobe(g, x, y, z) {
  const wood = mat('uc2Ward', '#6e4a30', { map: TEX.wood }), dark = mat('uc2WardIn', '#3e2a1c'), brass = mat('uc2Brass', '#c99a3a', { metalness: .55, roughness: .35 });
  const W = 1.1, H = 1.9, D = .5, t = .05;
  box(W, t, D, wood, x, y, z, g); box(W + .06, .07, D + .04, wood, x, y + H, z, g);
  box(t, H, D, wood, x - W / 2 + t / 2, y, z, g); box(t, H, D, wood, x + W / 2 - t / 2, y, z, g); box(W, H, t, dark, x, y, z - D / 2 + t / 2, g);
  for (const k of [-1, 1]) box(.07, .1, .07, wood, x + k * (W / 2 - .05), y - .1, z + .18, g);
  box(.02, H - .1, D - .08, wood, x, y + .05, z, g);
  // left side: shelves of folded cloth; right side: a rail of hanging robes
  const cols = ['#a8323a', '#3a5a8a', '#d6b24a', '#e8e0cc', '#4a6a3a', '#7a3a6a'];
  for (let r = 0; r < 3; r++) { box(W / 2 - .07, .025, D - .08, wood, x - W / 4, y + .35 + r * .5, z, g);
    for (let k = 0; k < 2; k++) box(.18, .07 + (r + k) % 2 * .03, .3, mat('uc2Fold' + ((r * 2 + k) % 6), cols[(r * 2 + k) % 6], { map: TEX.cloth }), x - W / 4 - .1 + k * .2, y + .375 + r * .5, z, g); }
  cyl(.012, .012, W / 2 - .08, 6, brass, x + W / 4, y + H - .18, z, g).rotation.z = Math.PI / 2;
  for (let k = 0; k < 3; k++) { const rx = x + .1 + k * .14, c = mat('uc2Robe' + k, cols[(k * 2 + 1) % 6], { map: TEX.cloth, flatShading: false });
    uc2Lathe(g, [[.0, 0], [.13, .02], [.1, .55], [.07, 1.15], [.03, 1.2]], c, rx, y + .5, z, 10).scale.set(1, 1, .45);
    add(new THREE.TorusGeometry(.04, .008, 5, 10, Math.PI), brass, rx, y + H - .2, z, g); }
  // the two doors swung open wide, with brass ring pulls
  for (const k of [-1, 1]) { const d = new THREE.Group(); d.position.set(x + k * W / 2, y, z + D / 2); d.rotation.y = k * 1.9; g.add(d);   // hinged at the outer edge, swung out toward the viewer
    box(W / 2, H - .04, .04, wood, -k * W / 4, .02, 0, d);
    for (const yy of [.3, 1.1]) box(W / 2 - .12, .55, .012, mat('uc2Panel', '#5c3d26'), -k * W / 4, yy, .025, d);
    const pull = add(new THREE.TorusGeometry(.035, .008, 5, 12), brass, -k * (W / 2 - .06), H / 2, .045, d); }
  return y + H + .1;
}

// ---- 3:12–15 a hovering heart: a plump red heart, gently glowing, floating in the air ----
function uc2Heart(g, x, y, z, s = 1, ry = 0) {
  const sh = new THREE.Shape(); sh.moveTo(0, -.16); sh.bezierCurveTo(-.06, -.09, -.2, -.02, -.2, .08); sh.bezierCurveTo(-.2, .18, -.08, .21, 0, .12); sh.bezierCurveTo(.08, .21, .2, .18, .2, .08); sh.bezierCurveTo(.2, -.02, .06, -.09, 0, -.16);
  const geo = new THREE.ExtrudeGeometry(sh, { depth: .06, bevelEnabled: true, bevelThickness: .05, bevelSize: .04, bevelSegments: 6, curveSegments: 20 }); geo.translate(0, 0, -.03);
  const red = new THREE.MeshStandardMaterial({ color: '#d4202e', emissive: '#7a0810', emissiveIntensity: .6, roughness: .25, metalness: .1, flatShading: false });
  const h = add(geo, red, x, y + .2 * s, z, g); h.scale.setScalar(s); h.rotation.y = ry; h.userData.dyn = 1;
  uc2Glow(g, x, y + .2 * s, z, .9 * s, '#ff6070', .35);
  return y + .42 * s;
}
// ---- 3:11 a group of people of every kind standing together: an old man with a staff, a dark-skinned man, a woman, a child ----
function uc2Gathering(g, x, y, z, face = 0) {
  // upPerson has three skin tones (0-2); the fourth, darker one is swapped in after building
  const dark = mat('uc2SkinDark', '#5e3a24');
  const who = [[-.85, 0, '#2a5a9a', { skin: 2, hair: 3, cloak: '#e8e0cc', carry: 'staff' }, 1, 0], [-.28, -.1, '#e8d8a8', { skin: 1, hair: 1, cloak: '#2e7a4a' }, 1.04, 1],
    [.3, -.05, '#7a3a8a', { skin: 0, hair: 2, fem: true, cloak: '#e0b040' }, .96, 0], [.8, .05, '#e0c040', { skin: 0, hair: 2 }, .62, 0]];
  for (const [dx, dz, col, o, sc, dk] of who) { const p = new THREE.Group(); p.position.set(x + Math.cos(face) * dx + Math.sin(face) * dz, y, z - Math.sin(face) * dx + Math.cos(face) * dz); p.rotation.y = face + dx * .15; p.scale.setScalar(sc); g.add(p); upPerson(p, col, o);
    if (dk) { const sm = mat('skin1', '#a8714c'); p.traverse(m => { if (m.isMesh && m.material === sm) m.material = dark; }); } }
  return y + 1.85;
}

// the angle that turns a figure at (x, z) in spot group g to face its room's centre (or the viewer side when there is no room)
function uc2FaceCentre(g, x, z) {
  if (!g.parent || g.parent === scene) return 0;
  g.updateWorldMatrix(true, false); const c = g.worldToLocal(g.parent.getWorldPosition(uc2V(0, 0, 0))); return Math.atan2(c.x - x, c.z - z);
}

// ---- 3:16 the bread oven with musical notes floating over it, bobbing and turning slowly ----
function uc2Note(g, m, kind) {
  const n = new THREE.Group(); g.add(n);
  const head = (hx) => { const h = add(new THREE.SphereGeometry(.055, 14, 10), m, hx, 0, 0, n); h.scale.set(1.3, .9, .5); h.rotation.z = .45; };
  head(0); add(new THREE.BoxGeometry(.016, .26, .02), m, .062, .13, 0, n);
  if (kind === 1) { head(.2); add(new THREE.BoxGeometry(.016, .26, .02), m, .262, .13, 0, n); add(new THREE.BoxGeometry(.22, .04, .02), m, .162, .255, 0, n); }
  else { const f = add(new THREE.BoxGeometry(.016, .13, .02), m, .1, .2, 0, n); f.rotation.z = .9; }
  return n;
}
function uc2OvenWithMusic(g, x, y, z) {
  const top = OBJECTS.get('bread-oven').fn(g, x, y, z);
  const m = new THREE.MeshStandardMaterial({ color: '#1e1a2a', emissive: '#3a2a6a', emissiveIntensity: .5, roughness: .3, metalness: .2, flatShading: false });
  const notes = [];
  for (let k = 0; k < 4; k++) { const n = uc2Note(g, m, k % 2); const bx = x + (k - 1.5) * .26, by = top + .3 + (k % 2) * .18, bz = z + (k % 3 - 1) * .1; n.position.set(bx, by, bz); n.scale.setScalar(1.1);
    n.traverse(o => { if (o.isMesh) o.userData.dyn = 1; }); notes.push([n, bx, by, k]); }
  uc2Glow(g, x, top + .45, z, 1.3, '#c8b8ff', .25);
  FIRES.push({ update: t => { for (const [n, bx, by, k] of notes) { n.position.y = by + Math.sin(t * 1.6 + k * 1.7) * .06; n.position.x = bx + Math.sin(t * .9 + k) * .03; n.rotation.y = Math.sin(t * .7 + k * 2) * .5; n.rotation.z = Math.sin(t * 1.1 + k) * .12; } } });
  return top + .62;
}

// ---- 3:17 a stack of books: leather-bound codices of different sizes piled up, one lying open on top, a scroll leaning on them ----
function uc2BookStack(g, x, y, z) {
  const rnd = upRng(317), cols = ['#7a2a22', '#2a4a6a', '#4a5a2a', '#6a3a1a', '#3a2a4a', '#8a6a2a'], page = mat('uc2Page', '#efe4c6'), gilt = mat('uc2Gilt', '#d4a63a', { metalness: .5, roughness: .4 });
  let yy = y;
  for (let k = 0; k < 6; k++) { const w = .42 - k * .025 + rnd() * .05, d = .3 - k * .012 + rnd() * .03, h = .06 + rnd() * .04, c = mat('uc2Book' + k, cols[k], { roughness: .6 });
    const b = new THREE.Group(); b.position.set(x + (rnd() - .5) * .06, yy, z + (rnd() - .5) * .05); b.rotation.y = (rnd() - .5) * .5; g.add(b);
    box(w, h, d, c, 0, 0, 0, b); box(w - .03, h - .02, d - .015, page, .012, .01, .012, b); box(.012, h + .004, d * .9, gilt, -w / 2 + .03, -.002, 0, b); yy += h; }
  // an open book on top
  const ob = new THREE.Group(); ob.position.set(x, yy, z); ob.rotation.y = .3; g.add(ob);
  for (const k of [-1, 1]) { const pg = box(.18, .025, .26, page, k * .095, 0, 0, ob); pg.rotation.z = -k * .12; box(.19, .012, .27, mat('uc2Book0', cols[0]), k * .095, -.012, 0, ob).rotation.z = -k * .12; }
  // a scroll leaning against the pile
  const sc = add(new THREE.CylinderGeometry(.035, .035, .45, 10), page, x + .3, y + .2, z + .05, g); sc.rotation.z = .35;
  return yy + .06;
}

// ---- 3:18 a woman and 3:19 her husband, standing and facing the middle of the kitchen ----
function uc2Wife(g, x, y, z) { const p = new THREE.Group(); p.position.set(x, y, z); p.rotation.y = uc2FaceCentre(g, x, z) * .35; g.add(p); upPerson(p, '#6a8a5a', { fem: true, hair: 2, skin: 2, cloak: '#c88a4a' }); return y + 1.75; }
function uc2Husband(g, x, y, z) { const p = new THREE.Group(); p.position.set(x, y, z); p.rotation.y = uc2FaceCentre(g, x, z) * .35; p.scale.setScalar(.95); g.add(p); upPerson(p, '#5a6a8a', { hair: 3, skin: 0, cloak: '#6a4a32' }); return y + 1.9; }

// ---- 3:20 the stew pot over the fire, with a small boy beside it reaching his arm out toward the flames ----
function uc2PotWithChild(g, x, y, z) {
  const top = OBJECTS.get('stew-pot-on-tripod').fn(g, x, y, z);
  const cx = x + .75, cz = z + .45, p = new THREE.Group(); p.position.set(cx, y, cz); p.rotation.y = Math.atan2(x - cx, z - cz); p.scale.setScalar(.62); g.add(p);
  upPerson(p, '#c8a040', { arms: 'reach', hair: 1, skin: 2 });
  return top;
}

// ---- 3:22 a servant: a plain undyed tunic with a leather apron, a cloth over one shoulder, carrying a basket; 4:1 the same servant in the boat ----
function uc2Servant(g, x, y, z, ry = null, apron = true) {
  const p = new THREE.Group(); p.position.set(x, y, z); p.rotation.y = ry ?? uc2FaceCentre(g, x, z) * .35; g.add(p);
  upPerson(p, '#b8a888', { hair: 1, skin: 1, carry: 'basket' });
  if (apron) add(new THREE.BoxGeometry(.3, .42, .02), mat('uc2Apron', '#6a4a2e'), 0, .85, .16, p);
  const tw = add(new THREE.BoxGeometry(.1, .5, .03), mat('uc2Towel', '#e8e2d2', { map: TEX.cloth }), -.17, 1.2, .05, p); tw.rotation.z = .25;
  return y + 1.8;
}
function uc2BoatWithServant(g, x, y, z) {
  const sub = new THREE.Group(); g.add(sub); const top = OBJECTS.get('fishing-boat').fn(sub, x, y, z);
  // stand him in the middle of the boat, wherever the boat builder put it, on its floor boards
  g.updateWorldMatrix(true, true); let hull = null, hv = 0; sub.traverse(o => { if (!o.isMesh) return; const bb = new THREE.Box3().setFromObject(o), sz = bb.getSize(uc2V(0, 0, 0)), v = sz.x * sz.z; if (v > hv) { hv = v; hull = bb; } });
  const b = hull || new THREE.Box3().setFromObject(sub), c = g.worldToLocal(b.getCenter(uc2V(0, 0, 0)));
  uc2Servant(g, c.x, c.y - .05, c.z, 0, false);   // no apron here (owner 2026-12-23: "does not look like an apron... get rid of it")
  return top + 1.3;
}

// ---- 4:3 a door: a wooden plank door standing a little open in a stone frame, on its own ----
function uc2Door(g, x, y, z) {
  const st = mat('uc2DoorStone', '#cbbba0', { roughness: .9 }), wood = mat('uc2DoorWood', '#7a5234', { map: TEX.wood }), iron = mat('uc2DoorIron', '#2e2c2a', { metalness: .6, roughness: .5 });
  const W = 1.0, H = 2.0;
  box(W + .5, .08, .5, st, x, y, z, g);
  for (const k of [-1, 1]) box(.22, H, .32, st, x + k * (W / 2 + .11), y + .08, z, g);
  box(W + .6, .26, .36, st, x, y + H + .08, z, g);
  const d = new THREE.Group(); d.position.set(x - W / 2, y + .08, z + .1); d.rotation.y = -.55; g.add(d);
  for (let k = 0; k < 5; k++) box(W / 5 - .006, H - .02, .06, wood, W / 10 + k * W / 5, 0, 0, d);
  for (const yy of [.35, 1.6]) { box(W - .04, .08, .025, iron, W / 2, yy, .04, d); for (let k = 0; k < 5; k++) add(new THREE.SphereGeometry(.014, 6, 4), iron, .1 + k * .2, yy + .04, .056, d); }
  const ring = add(new THREE.TorusGeometry(.06, .012, 6, 14), iron, W - .14, 1.0, .07, d);
  add(new THREE.CylinderGeometry(.025, .025, .02, 10), iron, W - .14, 1.06, .045, d).rotation.x = Math.PI / 2;
  return y + H + .4;
}

// ---- 4:7 the drying laundry, crawling with ticks: many tiny dark dots scattered over the cloth ----
function uc2LaundryTicks(g, x, y, z) {
  const sub = new THREE.Group(); g.add(sub); const top = OBJECTS.get('laundry-rack').fn(sub, x, y, z);
  const rnd = upRng(407), tick = mat('uc2Tick2', '#4a2014', { roughness: .35 }), leg = mat('uc2TickLeg', '#3a2418');
  const tris = []; let total = 0;
  sub.traverse(o => { if (!o.isMesh || o.material.map === TEX.wood || /[Ww]ood|[Rr]ope|[Pp]ost/.test(o.material.name || '')) return; const pos = o.geometry.attributes.position, idx = o.geometry.index, n = idx ? idx.count / 3 : pos.count / 3;
    for (let t = 0; t < n; t++) { const a = idx ? idx.getX(t * 3) : t * 3, b = idx ? idx.getX(t * 3 + 1) : t * 3 + 1, c = idx ? idx.getX(t * 3 + 2) : t * 3 + 2;
      const A = uc2V().fromBufferAttribute(pos, a), B = uc2V().fromBufferAttribute(pos, b), C = uc2V().fromBufferAttribute(pos, c); const area = B.clone().sub(A).cross(C.clone().sub(A)).length() / 2;
      if (area > 1e-5) { tris.push([o, A, B, C, area]); total += area; } } });
  sub.updateWorldMatrix(true, true); g.updateWorldMatrix(true, false);
  for (let k = 0; k < 260 && tris.length; k++) { let r = rnd() * total, t = tris[0]; for (const tr of tris) { r -= tr[4]; if (r <= 0) { t = tr; break; } }
    let u = rnd(), v = rnd(); if (u + v > 1) { u = 1 - u; v = 1 - v; }
    const [o, A, B, C] = t, pnt = A.clone().add(B.clone().sub(A).multiplyScalar(u)).add(C.clone().sub(A).multiplyScalar(v)), nrm = B.clone().sub(A).cross(C.clone().sub(A)).normalize();
    o.localToWorld(pnt); const wn = nrm.transformDirection(o.matrixWorld); const lp = g.worldToLocal(pnt.add(wn.multiplyScalar(.006 * (rnd() < .5 ? 1 : -1))));
    const tk = uc2Ball(g, .006 + rnd() * .003, tick, lp.x, lp.y, lp.z, 1, .7, 1.3, 6); tk.rotation.y = rnd() * 6.3; }
  return top;
}

// ---- 4:9 a man: a working man in a short brown tunic and a straw hat ----
function uc2Man(g, x, y, z) { const p = new THREE.Group(); p.position.set(x, y, z); p.rotation.y = uc2FaceCentre(g, x, z) * .35; g.add(p); upPerson(p, '#8a6a42', { hair: 3, skin: 0, cloak: '#4a5a3a' });
  const hat = add(new THREE.ConeGeometry(.26, .14, 16), mat('uc2Straw', '#d8b870'), 0, 1.6, 0, p); return y + 1.95; }

// ---- 3:23 the servant hard at work: bent over a spade, digging into a heap of earth, with a heart hovering over him ----
function uc2DiggingServant(g, x, y, z) {
  // after the owner's reference picture: feet planted wide, one forward, body bent forward from the hips, both hands low on a
  // pickaxe whose head bites into the ground in front. Built from limbs (not the stock figure tilted), facing +z in its own frame.
  const w = new THREE.Group(); w.position.set(x, y, z); w.rotation.y = uc2FaceCentre(g, x, z) - .5; g.add(w);   // swinging toward the middle of the room, not into the wall (owner)
  const sk = mat('skin1', '#a8714c'), tun = mat('uc2ServTunic', '#b8a888', { map: TEX.cloth, flatShading: false }), apron = mat('uc2Apron', '#6a4a2e'), hair = mat('uc2Hair', '#2a1a10'),
    sole = mat('upSole', '#3a2616'), haft = mat('uc2Haft2', '#c8a070', { flatShading: false }), iron = mat('uc2Spade', '#6e7276', { metalness: .6, roughness: .4 });
  const hip = [0, .9, -.05];
  // legs: back leg straight, front leg bent at the knee
  uc2Taper(w, [-.1, .9, -.08], [-.14, .48, -.3], .075, .06, sk); uc2Taper(w, [-.14, .48, -.3], [-.15, .06, -.42], .058, .045, sk);
  uc2Taper(w, [.1, .9, -.02], [.14, .5, .22], .075, .06, sk); uc2Taper(w, [.14, .5, .22], [.15, .06, .2], .058, .045, sk);
  for (const [fx, fz] of [[-.15, -.38], [.15, .25]]) add(new THREE.BoxGeometry(.1, .05, .24), sole, fx, .025, fz, w);
  // body bent forward ~35 degrees from the hips: a tunic skirt, then the trunk leaning over
  uc2Lathe(w, [[.25, .66], [.22, .8], [.19, .95]], tun, 0, 0, -.05, 14);
  const tr = new THREE.Group(); tr.position.set(...hip); tr.rotation.x = .62; w.add(tr);
  uc2Lathe(tr, [[.19, 0], [.18, .15], [.2, .38], [.17, .5], [.08, .56]], tun, 0, 0, 0, 14);
  add(new THREE.BoxGeometry(.28, .4, .02), apron, 0, .2, .16, tr);
  // the same towel over the shoulder as the servant at 3:22
  const tw = add(new THREE.BoxGeometry(.1, .42, .03), mat('uc2Towel', '#e8e2d2', { map: TEX.cloth }), -.16, .3, .06, tr); tw.rotation.z = .25;
  uc2Taper(tr, [0, .52, 0], [0, .62, .03], .05, .045, sk);
  uc2Ball(tr, .1, sk, 0, .72, .05, 1, 1.12, 1.02); uc2Ball(tr, .102, hair, 0, .76, .02, 1.02, 1, 1.04);
  // shoulders in world terms, then both arms reaching down to the handle
  tr.updateMatrix(); const S = (lx, ly, lz) => uc2V(lx, ly, lz).applyMatrix4(tr.matrix).toArray();
  const hand1 = [-.04, .78, .6], hand2 = [.06, .66, .82];
  uc2Taper(w, S(-.2, .48, 0), hand1, .05, .04, sk); uc2Taper(w, S(.2, .48, 0), hand2, .05, .04, sk);
  uc2Ball(w, .045, sk, ...hand1); uc2Ball(w, .045, sk, ...hand2);
  // the pickaxe: the haft through both hands, its iron head striking the ground ahead
  const H0 = uc2V(-.12, .86, .44), H1 = uc2V(.2, .3, 1.36); uc2Limb(w, H0.toArray(), H1.toArray(), .022, haft);
  const ph = new THREE.Group(); ph.position.copy(H1); w.add(ph); ph.lookAt(w.localToWorld(H1.clone().add(H1.clone().sub(H0))));
  const head = new THREE.Shape(); head.moveTo(-.32, -.04); head.quadraticCurveTo(0, .06, .32, -.04); head.lineTo(.3, .0); head.quadraticCurveTo(0, .1, -.3, 0);
  const hg = new THREE.ExtrudeGeometry(head, { depth: .035, bevelEnabled: false }); hg.translate(0, 0, -.0175);
  const hm = add(hg, iron, 0, 0, 0, ph); hm.rotation.set(0, Math.PI / 2, Math.PI / 2);
  // the broken ground where it strikes
  const soil = mat('uc2Soil', '#5a4128'), soil2 = mat('uc2Soil2', '#6e5032'), rnd = upRng(323);
  uc2Ball(w, .32, soil, .2, .0, 1.45, 1.2, .25, 1, 12);
  for (let i = 0; i < 8; i++) add(new THREE.DodecahedronGeometry(.035 + rnd() * .04, 0), soil2, .2 + (rnd() - .5) * .8, .04, 1.3 + (rnd() - .5) * .7, w);
  return uc2Heart(g, x, y + 2.0, z, 1.15);
}

// ---- 3:24 the painted jar overflowing with gold: coins heaped up out of its mouth and spilling down round its foot ----
function uc2JarOfGold(g, x, y, z) {
  const top = OBJECTS.get('painted-jar').fn(g, x, y, z), rnd = upRng(324);
  const gold = new THREE.MeshStandardMaterial({ color: '#f2c444', metalness: .35, roughness: .35, emissive: '#6a4a08', emissiveIntensity: .5 }), coin = new THREE.CylinderGeometry(.045, .045, .012, 14);
  // the heap in the mouth
  for (let i = 0; i < 70; i++) { const a = rnd() * 6.28, r = Math.sqrt(rnd()) * .2, h = (1 - r / .2) * .16;
    const c = add(coin, gold, x + Math.cos(a) * r, top - .04 + h + rnd() * .04, z + Math.sin(a) * r, g); c.rotation.set((rnd() - .5) * 1.4, rnd() * 3, (rnd() - .5) * 1.4); }
  // coins sliding down the side and lying round the foot
  for (let i = 0; i < 14; i++) { const t = rnd(), a = .5 + (rnd() - .5) * .9; const r = .2 + t * .2;
    const c = add(coin, gold, x + Math.cos(a) * r, top - .05 - t * (top - y - .1), z + Math.sin(a) * r, g); c.rotation.set(1.2 + (rnd() - .5) * .6, rnd() * 3, 0); }
  for (let i = 0; i < 40; i++) { const a = rnd() * 6.28, r = .3 + Math.pow(rnd(), 1.5) * .45; const c = add(coin, gold, x + Math.cos(a) * r, y + .007 + (rnd() < .3 ? .012 : 0), z + Math.sin(a) * r, g); c.rotation.set((rnd() - .5) * .3, rnd() * 3, (rnd() - .5) * .3); }
  uc2Glow(g, x, top + .1, z, .9, '#ffd860', .3);
  return top + .2;
}

// ---- 3:25 a mean-looking man: the strongman's build, a little smaller, in a black kilt, arms folded, scowling, with a scar ----
function uc2MeanMan(g, x, y, z) { return uc2StrongMan(g, x, y, z, uc2FaceCentre(g, x, z) * .3, .88, true); }

// ---- 1:26 the mystery hidden for ages: a square paving slab prised up on one edge and propped at about 50 degrees, a dark hole
// beneath it, and a glowing question mark rising out of the dark ----
function uc2HiddenMystery(g, x, y, z, ry = 0) {
  const grp = new THREE.Group(); grp.position.set(x, y, z); grp.rotation.y = ry; g.add(grp);
  const stone = mat('uc2Slab', '#d8ccb4', { roughness: .9 }), stoneDk = mat('uc2SlabEdge', '#a8987c'), dark = mat('uc2Hole2', '#0e0a08');
  const S = .62;
  // the hole: a dark pit with stone sides, just below the paving
  box(S, .02, S, dark, 0, .085, 0, grp);   // just above the paving, so the opening reads as a dark hole
  for (const [w, d, px, pz] of [[S + .04, .02, 0, -S / 2 - .01], [S + .04, .02, 0, S / 2 + .01], [.02, S, -S / 2 - .01, 0], [.02, S, S / 2 + .01, 0]]) box(w, .1, d, dark, px, 0, pz, grp);
  // the slab, hinged on its far edge and lifted toward the viewer
  // hinged on its left edge so it swings aside and the question mark stays in view from the front
  const hinge = new THREE.Group(); hinge.position.set(-S / 2, .09, 0); hinge.rotation.z = 1.0; grp.add(hinge);
  box(S, .1, S, mat('uc2Slab2', '#e6dcc6', { roughness: .9 }), S / 2, 0, 0, hinge);
  for (let k = 0; k < 3; k++) box(.01, .004, S - .04, stoneDk, .12 + k * .18, .072, 0, hinge);
  // a stick propping it open
  // the question mark: a hook of tube with a dot, glowing violet-gold, rising from the hole
  const qm = new THREE.MeshStandardMaterial({ color: '#8a4aff', emissive: '#7a30ff', emissiveIntensity: 1.4, roughness: .3, flatShading: false });
  const curve = new THREE.CatmullRomCurve3([uc2V(0, .42, 0), uc2V(0, .52, 0), uc2V(.02, .62, 0), uc2V(.12, .7, 0), uc2V(.14, .82, 0), uc2V(.08, .92, 0), uc2V(-.04, .94, 0), uc2V(-.12, .86, 0)]);
  const tube = add(new THREE.TubeGeometry(curve, 40, .05, 10, false), qm, 0, .0, 0, grp); tube.userData.dyn = 1; tube.scale.setScalar(1.35);
  const dot = add(new THREE.SphereGeometry(.065, 14, 10), qm, 0, .38, 0, grp); dot.userData.dyn = 1;
  // a column of violet light rising out of the hole
  for (let k = 0; k < 4; k++) uc2Glow(grp, 0, .15 + k * .22, 0, .55 - k * .06, '#9a6aff', .35);
  uc2Glow(grp, 0, .6, 0, 1.0, '#b48cff', .45); uc2Glow(grp, 0, .1, 0, .7, '#6a40c0', .5);
  const qg = [tube, dot]; FIRES.push({ update: t => { const b = Math.sin(t * 1.4) * .03; tube.position.y = b; dot.position.y = .38 + b; tube.rotation.y = Math.sin(t * .6) * .4; } });
  return y + 1.4;
}

// ---- 1:5 a clock set into the paving: a big round face of pale stone in a brass rim, twelve Roman numerals, two hands, a little raised ----
function uc2PavingClock(g, x, y, z, R = .5) {
  const tex = upTex('uc2clock', 512, 512, (c, w, h) => { const m = w / 2; c.fillStyle = '#f2e8d2'; c.beginPath(); c.arc(m, m, m, 0, 6.3); c.fill();
    c.strokeStyle = '#3a2a1a'; c.lineWidth = 6; c.beginPath(); c.arc(m, m, m * .9, 0, 6.3); c.stroke();
    const N = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI']; c.fillStyle = '#2a1c12'; c.textAlign = 'center'; c.textBaseline = 'middle';
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; c.save(); c.translate(m + Math.sin(a) * m * .72, m - Math.cos(a) * m * .72); c.rotate(a); c.font = `bold ${i % 3 ? 44 : 56}px Georgia, serif`; c.fillText(N[i], 0, 0); c.restore();
      c.save(); c.translate(m, m); c.rotate(a); c.fillRect(-3, -m * .9, 6, i % 3 ? 18 : 30); c.restore(); }
    for (let i = 0; i < 60; i++) { if (i % 5 === 0) continue; c.save(); c.translate(m, m); c.rotate(i / 60 * Math.PI * 2); c.fillRect(-1.5, -m * .9, 3, 10); c.restore(); } });
  // on a short stone pedestal, the face tilted back toward the viewer (the -z side) so it reads from the standing spot
  const stoneM = mat('uc2ClockBase', '#9a8a72'), brass = mat('uc2Brass', '#c99a3a', { metalness: .55, roughness: .35 }), dark = mat('uc2Hand', '#1e1610', { metalness: .3, roughness: .4 });
  cyl(.42, .5, .12, 16, stoneM, x, y, z, g); cyl(.2, .26, .62, 12, stoneM, x, y + .12, z, g); cyl(.34, .28, .1, 16, stoneM, x, y + .72, z, g);
  const grp = new THREE.Group(); grp.position.set(x, y + .82 + R * .55, z - .05); grp.rotation.order = 'YXZ'; grp.rotation.set(-.75, 0, 0); g.add(grp);
  add(new THREE.CylinderGeometry(R + .08, R + .08, .1, 48), stoneM, 0, 0, -.06, grp).rotation.x = Math.PI / 2;
  add(new THREE.CircleGeometry(R, 48), new THREE.MeshStandardMaterial({ map: tex, roughness: .6 }), 0, 0, .002, grp);
  add(new THREE.TorusGeometry(R + .02, .045, 8, 48), brass, 0, 0, .01, grp);
  // hands at ten past ten, and a brass boss in the middle
  for (const [a, L, wd] of [[-Math.PI / 3, R * .5, .06], [Math.PI / 3, R * .75, .04]]) { const h = add(new THREE.BoxGeometry(wd, L, .02), dark, Math.sin(a) * L / 2, Math.cos(a) * L / 2, .03, grp); h.rotation.z = -a; }
  add(new THREE.CylinderGeometry(.06, .06, .05, 16), brass, 0, 0, .04, grp).rotation.x = Math.PI / 2;
  return y + .82 + R * 1.25;
}

// ---- 4:11 a chopping stump with the 2:11 axe sunk in its top, and a small wooden cross standing up out of the stump (Jesus) ----
function uc2AxeStumpCross(g, x, y, z) {
  const bark = mat('uc2StumpBark', '#7a6046', { map: TEX.wood }), cut = mat('uc2StumpCut', '#ecd29c'), ring = mat('uc2StumpRing', '#c09a62'),
    haft = mat('uc2Haft2', '#c8a070', { flatShading: false }), head = mat('uc2AxeIron2', '#8e949a', { metalness: .7, roughness: .3 }), cw = mat('uc2CrossWood', '#6a4428', { map: TEX.wood });
  // the stump: a short log flaring into the ground, a pale cut face with rings
  uc2Lathe(g, [[0, 0], [.62, 0], [.5, .08], [.42, .2], [.4, .55], [0, .55]], bark, x, y - .02, z, 14);
  add(new THREE.CylinderGeometry(.39, .39, .02, 14), cut, x, y + .54, z, g);
  for (const r of [.1, .2, .3]) add(new THREE.TorusGeometry(r, .006, 3, 18), ring, x, y + .552, z, g).rotation.x = Math.PI / 2;
  // the axe (owner 2026-12-08: "make the axe head look more real"): a forged head in the same plane as the haft: a squared poll
  // round the eye, a narrow neck, and a flared blade with a curved cutting edge whose bright sharpened strip is sunk in the wood;
  // the haft runs out of the eye and slants up away from the stump
  const ax = new THREE.Group(); ax.position.set(x + .1, y + .74, z + .06); ax.rotation.order = 'YXZ'; ax.rotation.set(-.5, -.6, 0); g.add(ax);
  const steel = mat('uc2AxeSteel2', '#a4aab0', { metalness: .4, roughness: .35, flatShading: false }), poll = mat('uc2AxePoll2', '#6e7276', { metalness: .35, roughness: .5 }),
    edge = mat('uc2AxeEdge', '#d8dde2', { metalness: .9, roughness: .15, flatShading: false });
  const hd = new THREE.Shape();   // x along the haft, y down toward the edge (the edge at about y -.2)
  hd.moveTo(-.045, .035); hd.lineTo(.045, .035); hd.lineTo(.045, -.02); hd.lineTo(.03, -.075); hd.quadraticCurveTo(.07, -.13, .11, -.2);
  hd.quadraticCurveTo(0, -.245, -.11, -.2); hd.quadraticCurveTo(-.07, -.13, -.03, -.075); hd.lineTo(-.045, -.02); hd.lineTo(-.045, .035);
  const hg = new THREE.ExtrudeGeometry(hd, { depth: .03, bevelEnabled: true, bevelThickness: .012, bevelSize: .006, bevelSegments: 2, curveSegments: 10 }); hg.translate(0, 0, -.015);
  // taper the blade toward the edge: squeeze z as y goes down
  { const q = hg.attributes.position; for (let i = 0; i < q.count; i++) { const yy = q.getY(i); q.setZ(i, q.getZ(i) * Math.max(.25, 1 + Math.min(0, yy + .02) * 3.6)); } hg.computeVertexNormals(); }
  const axHead = add(hg, steel, 0, 0, 0, ax); axHead.rotation.y = Math.PI / 2;
  add(new THREE.BoxGeometry(.075, .05, .1), poll, 0, .012, 0, ax);   // the thick poll round the eye
  const eg = new THREE.Shape(); eg.moveTo(.11, -.2); eg.quadraticCurveTo(0, -.245, -.11, -.2); eg.lineTo(-.1, -.185); eg.quadraticCurveTo(0, -.225, .1, -.185); eg.lineTo(.11, -.2);
  const em = add(new THREE.ExtrudeGeometry(eg, { depth: .012, bevelEnabled: false }), edge, 0, 0, -.006, ax); em.rotation.y = Math.PI / 2;
  // the haft through the eye, its end flared into a knob, rising away from the stump
  const hgeo = new THREE.CylinderGeometry(.024, .03, .72, 10); hgeo.translate(0, .36, 0);
  const hm = add(hgeo, haft, 0, 0, 0, ax); hm.rotation.x = -Math.PI / 2 + .0; hm.rotation.set(Math.PI / 2, 0, 0);
  add(new THREE.SphereGeometry(.036, 10, 8), haft, 0, 0, .72, ax).scale.set(1, .8, 1.2);
  // a split in the cut face where the blade bites
  add(new THREE.BoxGeometry(.24, .006, .02), mat('uc2Split', '#3a2416'), x + .1, y + .552, z + .06, g).rotation.y = -.6 + Math.PI / 2;
  // the little cross growing up out of the back-left of the stump, with a soft warm glow
  const cx = x - .12, cz = z - .1, cy0 = y + .55;
  box(.07, .62, .07, cw, cx, cy0, cz, g); box(.36, .07, .07, cw, cx, cy0 + .42, cz, g);
  uc2Glow(g, cx, cy0 + .4, cz, .9, '#ffd98a', .45);
  return y + 1.2;
}

// ---- 4:12 a mature, bearded man, smiling and waving a big hello with his right hand ----
function uc2WavingElder(g, x, y, z) {
  const p = new THREE.Group(); p.position.set(x, y, z); p.rotation.y = uc2FaceCentre(g, x, z) * .35; g.add(p);
  upPerson(p, '#3f6f8a', { hair: 3, skin: 0, cloak: '#8a5a2e', arms: 'wave' });
  // a full, greying beard from ear to ear down to a rounded point, and a moustache
  const bd = mat('uc2BeardGrey', '#9a9384', { roughness: .95 }), hy = 1.307, fz = .1;
  uc2Ball(p, .075, bd, 0, hy + .035, fz - .005, 1.12, 1.05, .62, 12);
  uc2Ball(p, .05, bd, 0, hy - .02, fz + .005, .95, 1.1, .7, 10);
  for (const s of [-1, 1]) uc2Ball(p, .035, bd, s * .055, hy + .075, fz - .02, .7, 1.3, .7, 8);
  const mo = add(new THREE.BoxGeometry(.07, .014, .02), bd, 0, hy + .068, fz + .01, p);
  // a broad smile showing just under the moustache
  const sm = add(new THREE.TorusGeometry(.022, .005, 4, 10, Math.PI), mat('uc2Smile', '#5a2a1e'), 0, hy + .06, fz + .017, p); sm.rotation.z = Math.PI;
  return y + 2.0;
}

// ---- 4:15 a little whitewashed house with a red tiled roof, a blue door and a window: a church meeting in a house ----
function uc2MiniHouse(g, x, y, z) {
  const wall = mat('uc2MiniWall', '#f0e8d8', { roughness: .9 }), roof = mat('uc2MiniRoof', '#b8523a', { roughness: .8 }), door = mat('uc2MiniDoor', '#3a6a9a', { map: TEX.wood }),
    trim = mat('uc2MiniTrim', '#7a5234', { map: TEX.wood }), win = mat('uc2MiniWin', '#2a2420'), base = mat('uc2MiniBase', '#a8987e');
  const W = .9, D = .75, H = .6;
  box(W + .1, .06, D + .1, base, x, y, z, g);
  box(W, H, D, wall, x, y + .06, z, g);
  // pitched roof: two sloping slabs meeting at a ridge, with a ridge beam
  const pitch = .55, half = D / 2 + .08, slope = half / Math.cos(pitch);
  for (const s of [-1, 1]) { const r = add(new THREE.BoxGeometry(W + .14, .05, slope), roof, x, y + .06 + H + Math.tan(pitch) * half / 2, z + s * half / 2, g); r.rotation.x = s * pitch; }
  box(W + .16, .05, .06, trim, x, y + .06 + H + Math.tan(pitch) * half - .02, z, g);
  // gable ends filled in
  for (const s of [-1, 1]) { const tri = new THREE.Shape(); tri.moveTo(-D / 2, 0); tri.lineTo(D / 2, 0); tri.lineTo(0, Math.tan(pitch) * D / 2); const tg = new THREE.ShapeGeometry(tri);
    const m = add(tg, wall, x + s * (W / 2 - .001), y + .06 + H, z, g); m.rotation.y = s * Math.PI / 2; m.material = wall; }
  // front: a blue door with a frame, a little window with shutters, a step
  box(.2, .36, .02, door, x - .15, y + .06, z + D / 2 + .005, g); box(.24, .03, .03, trim, x - .15, y + .43, z + D / 2 + .01, g);
  box(.16, .14, .02, win, x + .2, y + .28, z + D / 2 + .005, g);
  for (const s of [-1, 1]) box(.07, .15, .02, door, x + .2 + s * .12, y + .275, z + D / 2 + .012, g);
  box(.28, .04, .1, base, x - .15, y + .02, z + D / 2 + .08, g);
  return y + .06 + H + Math.tan(pitch) * half + .05;
}

// ---- 4:15 (second version) a little ancient house: mud-brick walls under ochre plaster, a flat roof of poles and packed earth with
// the pole ends sticking out, a low parapet, a plank door, a small dark window slit, and a ladder up to the roof ----
function uc2MiniHouseAncient(g, x, y, z) {
  const plaster = mat('uc2AncPlaster', '#d8bf94', { roughness: .95 }), brick = mat('uc2AncBrick', '#b89468', { roughness: .95 }), earth = mat('uc2AncRoof', '#9a7c58', { roughness: 1 }),
    pole = mat('uc2AncPole', '#6a4a2e', { map: TEX.wood }), plank = mat('uc2AncDoor', '#5a3c24', { map: TEX.wood }), dark = mat('uc2AncDark', '#1e1812'), stone = mat('uc2AncStone', '#9a907e', { roughness: .9 });
  const W = .95, D = .75, H = .62;
  // a stone footing, then the plastered walls, with patches where the plaster has fallen off to show the bricks
  box(W + .06, .08, D + .06, stone, x, y, z, g);
  box(W, H, D, plaster, x, y + .08, z, g);
  for (const [px, py, w, h] of [[-.3, .45, .12, .08], [.33, .2, .1, .07], [.1, .55, .08, .05]]) box(w, h, .01, brick, x + px, y + .08 + py - h / 2, z + D / 2 + .002, g);
  for (const [k, py] of [[0, .45], [1, .48], [2, .46]]) { const xx = x + .3 + k * .04; box(.035, .02, .01, mat('uc2AncJoint', '#8a6a48'), xx, y + .08 + py, z + D / 2 + .008, g); }
  // the flat roof: a slab of packed earth on poles whose ends stick out of the front and back walls, and a low parapet round the top
  box(W + .04, .06, D + .04, earth, x, y + .08 + H, z, g);
  for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { const c = add(new THREE.CylinderGeometry(.022, .022, .1, 6), pole, x - W / 2 + .1 + i * (W - .2) / 5, y + .08 + H - .03, z + s * (D / 2 + .04), g); c.rotation.x = Math.PI / 2; }
  for (const [w, d, px, pz] of [[W + .04, .04, 0, -(D + .04) / 2 + .02], [W + .04, .04, 0, (D + .04) / 2 - .02], [.04, D + .04, -(W + .04) / 2 + .02, 0], [.04, D + .04, (W + .04) / 2 - .02, 0]]) box(w, .07, d, plaster, x + px, y + .08 + H + .06, z + pz, g);
  // front: a heavy plank door under a wooden lintel, a high narrow window slit, a worn stone threshold
  box(.22, .4, .02, plank, x - .18, y + .08, z + D / 2 + .006, g);
  for (let i = 1; i < 4; i++) box(.004, .4, .022, dark, x - .18 - .11 + i * .055, y + .08, z + D / 2 + .007, g);
  box(.3, .045, .06, pole, x - .18, y + .5, z + D / 2 + .02, g);
  box(.06, .14, .02, dark, x + .24, y + .4, z + D / 2 + .004, g);
  box(.3, .03, .1, stone, x - .18, y, z + D / 2 + .07, g);
  // a ladder leaning against the right wall, up to the roof
  const lad = new THREE.Group(); lad.position.set(x + W / 2 + .12, y, z + .05); lad.rotation.set(0, 0, .2); g.add(lad);
  for (const s of [-1, 1]) cyl(.014, .014, .9, 5, pole, 0, 0, s * .1, lad);
  for (let i = 0; i < 5; i++) { const r = add(new THREE.CylinderGeometry(.01, .01, .2, 5), pole, 0, .14 + i * .16, 0, lad); r.rotation.x = Math.PI / 2; }
  // a water jar by the door
  uc2Lathe(g, [[0, 0], [.05, 0], [.08, .06], [.085, .13], [.05, .2], [.035, .23], [.045, .25], [0, .25]], mat('uc2AncJar', '#b8673e', { roughness: .85 }), x + .08, y + .02, z + D / 2 + .1, 12);
  return y + .08 + H + .14;
}

// ---- 4:14 Luke the beloved physician in a white robe, waving, his raised hand wrapped in a bandage, a red heart over him; and a little
// cartoon red imp at his feet (Demas: "dee-mas", a demon) ----
function uc2Physician(g, x, y, z) {
  const p = new THREE.Group(); p.position.set(x, y, z); p.rotation.y = uc2FaceCentre(g, x, z) * .35; g.add(p);
  upPerson(p, '#f4f0e4', { hair: 2, skin: 2, cloak: '#e6e0d0', arms: 'wave' });
  const wrap = mat('uc2Bandage', '#fbfaf4', { roughness: .9 });
  for (let i = 0; i < 3; i++) { const t = add(new THREE.TorusGeometry(.036, .012, 5, 10), wrap, .44 + i * .008, 1.63 + i * .03, .12, p); t.rotation.set(Math.PI / 2, 0, .1); }
  // a short brown beard
  const bd = mat('uc2BeardBrown', '#5a3a22', { roughness: .95 }); uc2Ball(p, .062, bd, 0, 1.335, .095, 1.1, .95, .6, 10);
  // owner 2026-12-08 ("look more like a physician"): a stethoscope round his neck and a doctor's bag with a red cross in his lowered hand
  { const tube = mat('uc2Steth', '#2a2a30', { roughness: .4, flatShading: false }), chrome = mat('uc2Chrome', '#c8ccd0', { metalness: .85, roughness: .2, flatShading: false });
    const loop = new THREE.CatmullRomCurve3([uc2V(-.1, 1.19, .12), uc2V(-.12, 1.29, .04), uc2V(-.06, 1.35, -.06), uc2V(.06, 1.35, -.06), uc2V(.12, 1.29, .04), uc2V(.1, 1.19, .12)]);
    add(new THREE.TubeGeometry(loop, 24, .011, 6, false), tube, 0, 0, 0, p);
    const tail = new THREE.CatmullRomCurve3([uc2V(-.1, 1.19, .12), uc2V(-.07, 1.08, .15), uc2V(-.05, 0.95, .16)]); add(new THREE.TubeGeometry(tail, 12, .011, 6, false), tube, 0, 0, 0, p);
    const tail2 = new THREE.CatmullRomCurve3([uc2V(.1, 1.19, .12), uc2V(.08, 1.11, .15), uc2V(.07, 1.03, .155)]); add(new THREE.TubeGeometry(tail2, 12, .011, 6, false), tube, 0, 0, 0, p);
    add(new THREE.CylinderGeometry(.04, .04, .02, 16), chrome, -.05, .93, .17, p).rotation.x = Math.PI / 2;
    for (const k of [-1, 1]) add(new THREE.SphereGeometry(.013, 8, 6), chrome, k * .1, 1.19, .12, p); }
  { const bag = new THREE.Group(); bag.position.set(-.27, .62, .08); p.add(bag);
    const lea = mat('uc2DocBag', '#2a1a14', { roughness: .55, flatShading: false }), redX = mat('uc2RedCross', '#c81e24'), brass = mat('uc2Brass', '#c99a3a', { metalness: .55, roughness: .35 });
    const b = new THREE.SphereGeometry(.17, 16, 10); b.scale(1, .72, .55); add(b, lea, 0, 0, 0, bag);
    box(.32, .018, .17, lea, 0, .1, 0, bag); add(new THREE.TorusGeometry(.06, .012, 6, 14, Math.PI), lea, 0, .12, 0, bag);
    box(.2, .022, .012, brass, 0, .1, .093, bag);
    // a full red cross on a white patch, below the clasp so none of it is hidden (it read as a "T")
    add(new THREE.CircleGeometry(.05, 20), mat('uc2CrossPatch', '#f6f2ea'), 0, .0, .096, bag);
    box(.066, .02, .01, redX, 0, -.01, .098, bag); box(.02, .066, .01, redX, 0, -.033, .098, bag); }
  // a heart hovering over his head (beloved)
  const hs = new THREE.Shape(); hs.moveTo(0, -.12); hs.bezierCurveTo(-.2, .02, -.12, .14, 0, .06); hs.bezierCurveTo(.12, .14, .2, .02, 0, -.12);
  const hg = new THREE.ExtrudeGeometry(hs, { depth: .04, bevelEnabled: true, bevelThickness: .015, bevelSize: .015, bevelSegments: 2 });
  add(hg, mat('uc2HeartRed', '#d42a3a', { roughness: .35, emissive: '#5a0810' }), 0, 2.02, 0, p);
  uc2Glow(p, 0, 2.02, .03, .6, '#ff8a8a', .35);
  // the imp: knee-high, red, two little horns, a pointed tail, a cheeky grin, standing by his left foot
  const imp = new THREE.Group(); imp.position.set(-.42, 0, .15); imp.rotation.y = .3; p.add(imp);
  const red = mat('uc2ImpRed', '#c8281e', { roughness: .5 }), horn = mat('uc2ImpHorn', '#f0e6c8'), black = mat('uc2ImpEye', '#111');
  uc2Ball(imp, .1, red, 0, .2, 0, 1, 1.15, .9); uc2Ball(imp, .09, red, 0, .4, .01);
  for (const s of [-1, 1]) { const h = add(new THREE.ConeGeometry(.025, .09, 6), horn, s * .05, .5, 0, imp); h.rotation.z = -s * .4;
    uc2Ball(imp, .014, black, s * .03, .42, .08); cyl(.022, .02, .1, 6, red, s * .05, 0, 0, imp); const a = add(new THREE.CylinderGeometry(.018, .016, .13, 6), red, s * .12, .23, .02, imp); a.rotation.z = s * .7; }
  add(new THREE.TorusGeometry(.03, .007, 4, 8, Math.PI), black, 0, .385, .082, imp).rotation.z = Math.PI;
  const tl = add(new THREE.CylinderGeometry(.008, .012, .2, 5), red, 0, .15, -.12, imp); tl.rotation.x = -1.0;
  add(new THREE.ConeGeometry(.025, .05, 4), red, 0, .24, -.2, imp).rotation.x = -1.0;
  return y + 2.2;
}

// ---- 4:8 the messenger (Tychicus, sent "that he may encourage your hearts"): a traveller with a satchel and a walking staff,
// holding out a folded letter sealed with a red wax heart ----
function uc2Messenger(g, x, y, z) {
  const p = new THREE.Group(); p.position.set(x, y, z); p.rotation.y = uc2FaceCentre(g, x, z) * .3; g.add(p);
  upPerson(p, '#4a6a8a', { hair: 1, skin: 2, cloak: '#8a6a3a', arms: 'reach' });
  // the reaching hand (upPerson's 'reach' arm points straight out in front at shoulder height)
  const hand = uc2V(-.04, 1.4, .5);
  // the letter: a folded sheet in the hand, turned to face out, with a big red wax heart on it
  const L = new THREE.Group(); L.position.copy(hand); L.position.z += .02; L.position.y -= .2; p.add(L);   // held up, facing out the way he faces
  box(.3, .2, .012, mat('uc2Letter', '#f2e6c8', { roughness: .9 }), 0, -.12, 0, L);
  const fl = box(.3, .012, .1, mat('uc2LetterFold', '#e2d2ae'), 0, .09, .03, L); fl.rotation.x = .9;
  const sh = new THREE.Shape(); sh.moveTo(0, -.045); sh.bezierCurveTo(-.02, -.025, -.055, -.005, -.055, .02); sh.bezierCurveTo(-.055, .045, -.02, .05, 0, .028); sh.bezierCurveTo(.02, .05, .055, .045, .055, .02); sh.bezierCurveTo(.055, -.005, .02, -.025, 0, -.045);
  const hg = new THREE.ExtrudeGeometry(sh, { depth: .012, bevelEnabled: true, bevelThickness: .006, bevelSize: .006, bevelSegments: 2 });
  add(hg, new THREE.MeshStandardMaterial({ color: '#b8141e', emissive: '#4a0408', emissiveIntensity: .5, roughness: .35 }), 0, -.02, .008, L);
  uc2Glow(L, 0, -.02, .05, .4, '#ff8090', .35);
  // the satchel on a strap, and a walking staff
  const lea = mat('uc2Satchel', '#6a4428');
  box(.22, .2, .08, lea, -.2, .82, .06, p); const st = add(new THREE.BoxGeometry(.03, .7, .015), lea, -.06, 1.15, .1, p); st.rotation.z = -.55;
  uc2Limb(p, [.32, 0, .12], [.3, 1.75, .1], .022, mat('uc2Staff', '#8a6a42'));
  return y + 1.95;
}

// ---- 4:10 the donkey as an aristocrat: a tall black silk top hat between its ears and round gold spectacles on its face ----
function uc2AristocratDonkey(g, x, y, z) {
  const sub = new THREE.Group(); g.add(sub); const top = OBJECTS.get('grey-donkey').fn(sub, x, y, z);
  // find the head from the donkey's own shape: the top tenth of its height is the head and ears; forward is body centre -> head
  sub.updateWorldMatrix(true, true); const inv = sub.matrixWorld.clone().invert(), pts = [], v = uc2V(0, 0, 0);
  sub.traverse(o => { if (!o.isMesh) return; const q = o.geometry.attributes.position; for (let i = 0; i < q.count; i += 3) { v.fromBufferAttribute(q, i).applyMatrix4(o.matrixWorld).applyMatrix4(inv); pts.push(v.clone()); } });
  let ymax = -1e9, ymin = 1e9; for (const p of pts) { ymax = Math.max(ymax, p.y); ymin = Math.min(ymin, p.y); }
  const H = ymax - ymin, topPts = pts.filter(p => p.y > ymax - H * .22), c = uc2V(0, 0, 0); topPts.forEach(p => c.add(p)); c.divideScalar(topPts.length || 1);
  const body = uc2V(0, 0, 0); pts.forEach(p => body.add(p)); body.divideScalar(pts.length || 1);
  const fwd = uc2V(c.x - body.x, 0, c.z - body.z).normalize(), yaw = Math.atan2(fwd.x, fwd.z);
  // the head's front: the farthest-forward point near head height
  let front = c.clone(), fd = -1e9; for (const p of pts) { if (p.y < ymax - H * .45) continue; const d = (p.x - c.x) * fwd.x + (p.z - c.z) * fwd.z; if (d > fd) { fd = d; front = p; } }
  const silk = mat('uc2Silk', '#16141a', { roughness: .35, metalness: .1, flatShading: false }), band = mat('uc2HatBand', '#6a1420'), gold = mat('uc2SpecGold', '#d9a93a', { metalness: .7, roughness: .3 }),
    glass = new THREE.MeshStandardMaterial({ color: '#cfe6f2', transparent: true, opacity: .35, roughness: .05, metalness: .2 });
  // the top hat, sat between the ears and tipped back a little
  const hat = new THREE.Group(); hat.position.set(c.x - fwd.x * .02, ymax - H * .12, c.z - fwd.z * .02); hat.rotation.set(-.15, yaw, 0, 'YXZ'); sub.add(hat);
  cyl(.15, .15, .015, 24, silk, 0, 0, 0, hat); cyl(.095, .1, .26, 20, silk, 0, .012, 0, hat); cyl(.1, .1, .045, 20, band, 0, .02, 0, hat);
  // round spectacles on the face, a little behind the front of the muzzle, on the bridge of the nose
  const sp = new THREE.Group(); const t = .72; sp.position.set(c.x + (front.x - c.x) * t + fwd.x * .05, c.y + (front.y - c.y) * t + .04, c.z + (front.z - c.z) * t + fwd.z * .05); sp.rotation.set(0, yaw, 0); sub.add(sp);
  for (const k of [-1, 1]) { const r = add(new THREE.TorusGeometry(.042, .011, 8, 20), gold, k * .048, 0, .0, sp); add(new THREE.CircleGeometry(.04, 16), glass, k * .048, 0, .002, sp);
    const arm = add(new THREE.BoxGeometry(.009, .009, .14), gold, k * .09, 0, -.07, sp); }
  add(new THREE.BoxGeometry(.012, .01, .01), gold, 0, .01, 0, sp);
  return Math.max(top, y + ymax - H * .12 + .3);
}

// ---- 4:12 Epaphras ("a puffy grass"): the bearded man kneeling in prayer, face lifted, brows raised in earnest, among clumps of
// tall grass topped with soft white puffy plumes ----
function uc2Epaphras(g, x, y, z) {
  const p = new THREE.Group(); p.position.set(x, y, z); p.rotation.y = uc2FaceCentre(g, x, z) * .35; g.add(p);
  upPerson(p, '#3f6f8a', { pose: 'kneel', arms: 'pray', hair: 3, skin: 0, cloak: '#8a5a2e' });
  // find the head: the topmost part of the figure
  p.updateWorldMatrix(true, true); const inv = p.matrixWorld.clone().invert(); let top = 0, hx = 0, hz = 0;
  p.traverse(o => { if (!o.isMesh) return; const b = new THREE.Box3().setFromObject(o); const t = uc2V(0, b.max.y, 0).applyMatrix4(inv).y; if (t > top) { top = t; const c = b.getCenter(uc2V(0, 0, 0)).applyMatrix4(inv); hx = c.x; hz = c.z; } });
  const hy = top - .13, fz = hz + .1;
  // grey beard and moustache, as before
  const bd = mat('uc2BeardGrey', '#9a9384', { roughness: .95 });
  uc2Ball(p, .062, bd, hx, hy - .1, fz - .015, 1.1, 1, .6, 12); uc2Ball(p, .045, bd, hx, hy - .155, fz - .005, .95, 1.1, .7, 10);
  for (const k of [-1, 1]) uc2Ball(p, .03, bd, hx + k * .055, hy - .06, fz - .03, .7, 1.3, .7, 8);
  add(new THREE.BoxGeometry(.06, .013, .02), bd, hx, hy - .055, fz + .005, p);
  // earnest: brows raised and drawn up toward the middle, eyes lifted
  const brow = mat('uc2Brow', '#5a5248');
  for (const k of [-1, 1]) { const b = add(new THREE.BoxGeometry(.05, .013, .015), brow, hx + k * .032, hy + .06, fz + .003, p); b.rotation.z = -k * .35; }
  // puffy grass: clumps of long blades with soft white plumes on tall stems, round his knees and beside him
  const rnd = upRng(412), blade = mat('uc2Blade', '#7a9a48', { side: THREE.DoubleSide }), blade2 = mat('uc2Blade2', '#5e7e36', { side: THREE.DoubleSide }), plume = mat('uc2Plume', '#f4efe0', { roughness: 1, flatShading: false }), stem = mat('uc2Stem3', '#b8a870');
  for (const [cx, cz, n] of [[-.42, .2, 1], [.45, .15, 1.2], [-.3, -.3, .9], [.38, -.32, .8], [.62, .42, .65]]) {
    for (let k = 0; k < 14; k++) { const a = rnd() * 6.28, L = (.35 + rnd() * .3) * n; const bl = add(new THREE.ConeGeometry(.02, L, 3), k % 2 ? blade : blade2, cx + Math.cos(a) * .05, L / 2, cz + Math.sin(a) * .05, p); bl.rotation.set(Math.sin(a) * .5, 0, -Math.cos(a) * .5); }
    for (let k = 0; k < 3; k++) { const a = rnd() * 6.28, L = (.6 + rnd() * .3) * n, tx = cx + Math.cos(a) * .1, tz = cz + Math.sin(a) * .1;
      uc2Limb(p, [cx, 0, cz], [tx, L, tz], .006, stem); const pl = uc2Ball(p, .07 * n, plume, tx, L + .06 * n, tz, .75, 1.5, .75, 10); pl.rotation.set(Math.sin(a) * .2, 0, -Math.cos(a) * .2); }
  }
  return y + top + .1;
}

// ---- 4:18 "I, Paul, write this greeting with my own hand. Remember my chains": a forearm rising from a stone plinth, an iron manacle
// on the wrist chained to a ring in the stone, the hand holding a fountain pen over a sheet of writing ----
// 4:17 "Archippus, fulfil the ministry": an archer (ARCH-ippus) drawing his bow, his quiver so full of arrows it overflows (FULfil)
function uc2Archer(g, x, y, z) {
  const add = (geo, m, px, py, pz, par = g) => { const o = new THREE.Mesh(geo, m); o.position.set(px, py, pz); o.castShadow = true; par.add(o); return o; };
  const p = new THREE.Group(); p.position.set(x, y, z); p.rotation.y = -.45; g.add(p);
  upPerson(p, '#4f6b3a', { arms: 'draw', hair: 2, skin: 1, cloak: '#7a5a34' });
  const wood = mat('uc2BowW', '#6a3f1e', { roughness: .7 }), str = mat('uc2BowS', '#e8dcc0'), shaft = mat('uc2ArrW', '#c8a46a'), fl = [mat('uc2FlR', '#b8322a'), mat('uc2FlW', '#efe8d8'), mat('uc2FlG', '#3a6a3a')], tip = mat('uc2ArrT', '#8a8f96', { metalness: .6, roughness: .35 }), lea = mat('uc2Quiv', '#5a3418', { roughness: .8 }), brass = mat('upBrass', '#b8893a', { metalness: .5, roughness: .4 });
  // bow: a curved limb in the left hand, string to the drawn right hand
  const L = new THREE.Vector3(-.66, 1.33, .07), R = new THREE.Vector3(.0, 1.4, .1), pts = [];
  for (let i = 0; i <= 12; i++) { const t = i / 12 * 2 - 1; pts.push(new THREE.Vector3(L.x - .16 * (1 - t * t) + .16, L.y + t * .62, L.z)); }
  const curve = new THREE.CatmullRomCurve3(pts); add(new THREE.TubeGeometry(curve, 24, .016, 6), wood, 0, 0, 0, p);
  add(new THREE.CylinderGeometry(.024, .024, .12, 8), lea, L.x, L.y, L.z, p);
  const top = pts[0], bot = pts[12];
  for (const e of [top, bot]) { const d = R.clone().sub(e), m = add(new THREE.CylinderGeometry(.004, .004, d.length(), 4), str, (e.x + R.x) / 2, (e.y + R.y) / 2, (e.z + R.z) / 2, p); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); }
  const arrow = (par, a, b, k) => { const d = b.clone().sub(a), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
    const s = add(new THREE.CylinderGeometry(.007, .007, len, 5), shaft, (a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2, par); s.quaternion.copy(q);
    const h = add(new THREE.ConeGeometry(.018, .06, 6), tip, b.x, b.y, b.z, par); h.quaternion.copy(q);
    for (let j = 0; j < 3; j++) { const f = add(new THREE.BoxGeometry(.002, .08, .03), fl[k % 3], 0, 0, 0, par); f.position.copy(a.clone().add(d.clone().normalize().multiplyScalar(.05))); f.quaternion.copy(q); f.rotateY(j * 2.09); f.translateZ(.016); } };
  arrow(p, R.clone().add(new THREE.Vector3(.04, 0, 0)), new THREE.Vector3(-.78, 1.34, .08), 0);
  // quiver on the back, crammed and spilling
  const qv = new THREE.Group(); qv.position.set(.1, 1.05, -.2); qv.rotation.set(-.15, 0, -.35); p.add(qv);
  add(new THREE.CylinderGeometry(.085, .065, .52, 12, 1, true), lea, 0, 0, 0, qv).material.side = THREE.DoubleSide;
  add(new THREE.CylinderGeometry(.066, .066, .02, 12), lea, 0, -.26, 0, qv);
  add(new THREE.TorusGeometry(.086, .01, 6, 16), brass, 0, .25, 0, qv).rotation.x = Math.PI / 2;
  add(new THREE.TorusGeometry(.078, .008, 6, 16), brass, 0, -.1, 0, qv).rotation.x = Math.PI / 2;
  const rng = upRng(417);
  for (let i = 0; i < 16; i++) { const a = rng() * 6.28, r = rng() * .06, lean = .1 + rng() * .5; const b0 = new THREE.Vector3(Math.cos(a) * r, -.2, Math.sin(a) * r);
    const top = b0.clone().add(new THREE.Vector3(Math.cos(a) * lean * .5, .62 + rng() * .12, Math.sin(a) * lean * .5)); arrow(qv, top, b0, i); }
  add(new THREE.BoxGeometry(.03, .5, .01), lea, -.12, 1.1, .02, p).rotation.z = -.75;   // strap across the chest
  // arrows that spilled out at his feet
  for (let i = 0; i < 5; i++) { const ax = .25 + rng() * .3, az = -.35 + rng() * .3, an = rng() * 6.28; arrow(p, new THREE.Vector3(ax, .02, az), new THREE.Vector3(ax + Math.cos(an) * .6, .02, az + Math.sin(an) * .6), i + 1); }
  return y + 2.0; }
// a glowing violet question mark floating in the air (the 1:26 mystery), gently bobbing and turning
function uc2QMark(g, x, y, z, sc = 1) {
  const grp = new THREE.Group(); grp.position.set(x, y, z); grp.scale.setScalar(sc); g.add(grp);
  const qm = new THREE.MeshStandardMaterial({ color: '#8a4aff', emissive: '#7a30ff', emissiveIntensity: 1.4, roughness: .3, flatShading: false });
  const curve = new THREE.CatmullRomCurve3([uc2V(0, .06, 0), uc2V(0, .14, 0), uc2V(.02, .22, 0), uc2V(.12, .3, 0), uc2V(.14, .42, 0), uc2V(.08, .52, 0), uc2V(-.04, .54, 0), uc2V(-.12, .46, 0)]);
  const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 40, .045, 10, false), qm), dot = new THREE.Mesh(new THREE.SphereGeometry(.06, 14, 10), qm);
  dot.position.y = -.06; for (const m of [tube, dot]) { m.userData.dyn = 1; grp.add(m); }
  uc2Glow(grp, 0, .25, 0, .8, '#b48cff', .45);
  FIRES.push({ update: t => { grp.position.y = y + Math.sin(t * 1.3 + x) * .04; grp.rotation.y = Math.sin(t * .6) * .5; } });
  return y + .6 * sc; }
// ---- 2:1 the dove cages with a brain floating over them and a glowing question mark beside it (the mind, and the mystery of God, 2:2) ----
// only the top cage is kept, sitting on the ground: the whole stack is built (so the random stream is unchanged), the two bottom cages are dropped
function uc2DoveCagesMind(g, x, y, z) { const sub = new THREE.Group(); g.add(sub); const top = OBJECTS.get('dove-cages').fn(sub, x, y, z);
  const cages = sub.children.filter(c => c.isGroup && Math.abs(c.position.y - y) < .01); for (const c of cages) sub.remove(c); sub.position.y = -.62 + .14;
  const t = top - .62 + .14; const b = uc2Brain(g, x - .13, t - .1, z, .95); uc2QMark(g, x + .3, t - .25, z + .05, .9); return b; }
// ---- 2:8 a slave in a large wooden cage: thick bars, an iron lock, a man kneeling inside with an iron collar and chained wrists ----
function uc2CagedSlave(g, x, y, z) {
  x += .55;   // nudged right, away from the statue
  const wd = mat('uc2CageW', '#6a4a2c', { map: TEX.wood, roughness: .85 }), iron = mat('uc2CageI', '#3a3a3e', { metalness: .6, roughness: .45 });
  const W = 1.25, D = 1.35, H = 1.6, add = (geo, m, px, py, pz, par = g) => { const o = new THREE.Mesh(geo, m); o.position.set(px, py, pz); o.castShadow = true; par.add(o); return o; };
  const bx = (w, h, d, m, px, py, pz) => add(new THREE.BoxGeometry(w, h, d), m, px, py + h / 2, pz);
  bx(W + .1, .1, D + .1, wd, x, y, z); bx(W + .1, .1, D + .1, wd, x, y + H, z);
  for (const [cx, cz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) bx(.1, H, .1, wd, x + cx * W / 2, y + .1, z + cz * D / 2);
  for (let i = 1; i < 7; i++) for (const cz of [-1, 1]) add(new THREE.CylinderGeometry(.022, .022, H - .1, 6), iron, x - W / 2 + i * W / 7, y + .1 + (H - .1) / 2, z + cz * D / 2);
  for (let i = 1; i < 6; i++) for (const cx of [-1, 1]) add(new THREE.CylinderGeometry(.022, .022, H - .1, 6), iron, x + cx * W / 2, y + .1 + (H - .1) / 2, z - D / 2 + i * D / 6);
  for (const hy of [.55, 1.15]) for (const cz of [-1, 1]) bx(W, .05, .05, wd, x, y + hy, z + cz * D / 2);
  // the padlock on the front
  add(new THREE.BoxGeometry(.13, .15, .05), iron, x + .2, y + .85, z + D / 2 + .05); const sh = add(new THREE.TorusGeometry(.045, .013, 6, 12, Math.PI), iron, x + .2, y + .93, z + D / 2 + .05);
  // the prisoner kneeling, head bowed, collar and chain
  const p = new THREE.Group(); p.position.set(x, y + .1, z + .12); p.rotation.y = .2; g.add(p);
  upPerson(p, '#8a7a62', { pose: 'kneel', arms: 'pray', hair: 1, skin: 1 });
  add(new THREE.TorusGeometry(.06, .016, 6, 14), iron, 0, 1.24 - .32, .01, p).rotation.x = Math.PI / 2;
  add(new THREE.TorusGeometry(.04, .012, 6, 12), iron, 0, 1.16 - .32, .24, p).rotation.x = Math.PI / 2;   // shackle round the wrists
  const a = uc2V(x, y + .1 + .84, z + .36), b = uc2V(x - .3, y + .12, z - D / 2 + .1);
  for (let i = 0; i < 12; i++) { const t = i / 11, q = a.clone().lerp(b, t); q.y -= Math.sin(t * Math.PI) * .12; const l = add(new THREE.TorusGeometry(.025, .007, 5, 10), iron, q.x, q.y, q.z); l.rotation.set(i % 2 ? Math.PI / 2 : 0, .6, 0); }
  add(new THREE.TorusGeometry(.05, .012, 6, 12), iron, b.x, b.y, b.z).rotation.x = Math.PI / 2;
  return y + H + .1; }
// ---- 2:4 a man being hypnotised: a gold pocket watch swings on a chain hanging out of thin air, his eyes are spirals ----
function uc2Hypnotised(g, x, y, z) {
  const add = (geo, m, px, py, pz, par = g) => { const o = new THREE.Mesh(geo, m); o.position.set(px, py, pz); par.add(o); return o; };
  const p = new THREE.Group(); p.position.set(x - .2, y + .16, z - .1); p.rotation.y = .75; g.add(p);
  upPerson(p, '#b89a6a', { hair: 2, skin: 2, cloak: '#8a5a3a' });
  // spiral eyes: white discs with dark rings, a little proud of the face
  const eyeTex = upTex('uc2spiral', 128, 128, (c, w) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, w); c.strokeStyle = '#1a1410'; c.lineWidth = 7; c.beginPath();
    for (let a = 0; a < 6 * Math.PI; a += .1) { const r = 4 + a * 3.1; c.lineTo(64 + Math.cos(a) * r, 64 + Math.sin(a) * r); } c.stroke(); });
  const em = new THREE.MeshBasicMaterial({ map: eyeTex });
  const eyes = []; for (const s of [-1, 1]) { const e = add(new THREE.CircleGeometry(.03, 20), em, s * .036, 1.43, .124, p); e.userData.dyn = 1; eyes.push(e); }
  // a dazed, slack open mouth
  const mo = add(new THREE.CircleGeometry(.022, 16), new THREE.MeshBasicMaterial({ color: '#2a0e0a' }), 0, 1.356, .108, p); mo.scale.set(1, 1.5, 1); mo.rotation.x = -.15; mo.userData.dyn = 1;
  // the watch: hanging from nothing, in front of his face, swinging
  const gold = mat('uc2WatchG', '#d4a83a', { metalness: .75, roughness: .28 });
  const piv = new THREE.Group(); piv.position.set(x + .28, y + 2.25, z + .38); g.add(piv);
  uc2Glow(g, x + .28, y + 2.2, z + .38, .25, '#fff2c0', .6);
  for (let i = 0; i < 14; i++) { const l = add(new THREE.TorusGeometry(.018, .005, 5, 10), gold, 0, -.03 - i * .045, 0, piv); l.rotation.y = i % 2 ? Math.PI / 2 : 0; l.userData.dyn = 1; }
  const wy = -.72, face = upTex('uc2watch', 256, 256, (c, w) => { const m = w / 2; c.fillStyle = '#f4ecd6'; c.fillRect(0, 0, w, w); c.fillStyle = '#2a1c10';
    for (let i = 0; i < 12; i++) { c.save(); c.translate(m, m); c.rotate(i / 12 * 6.283); c.fillRect(-4, -m * .9, 8, i % 3 ? 18 : 30); c.restore(); }
    c.lineWidth = 9; c.strokeStyle = '#2a1c10'; c.beginPath(); c.moveTo(m, m); c.lineTo(m, m - 70); c.moveTo(m, m); c.lineTo(m + 50, m + 20); c.stroke(); });
  const body = add(new THREE.CylinderGeometry(.13, .13, .045, 24), gold, 0, wy - .13, 0, piv); body.rotation.x = Math.PI / 2; body.userData.dyn = 1;
  for (const sz of [1, -1]) { const f = add(new THREE.CircleGeometry(.11, 24), new THREE.MeshStandardMaterial({ map: face, roughness: .5 }), 0, wy - .13, sz * .024, piv); if (sz < 0) f.rotation.y = Math.PI; f.userData.dyn = 1; }
  const crown = add(new THREE.CylinderGeometry(.025, .025, .04, 10), gold, 0, wy + .015, 0, piv); crown.userData.dyn = 1;
  const bow = add(new THREE.TorusGeometry(.03, .007, 6, 12), gold, 0, wy + .05, 0, piv); bow.userData.dyn = 1;
  piv.rotation.y = -.75 + Math.PI;
  FIRES.push({ update: t => { piv.rotation.z = Math.sin(t * 1.8) * .5; for (const e of eyes) e.rotation.z = -t * 3; } });
  return y + 2.45; }
function uc2ChainedHand(g, x, y, z) {
  const stone = mat('uc2Plinth', '#c9bca4', { roughness: .9 }), sk = mat('skin2', '#d6a47c', { flatShading: false }), skD = mat('uc2SkinShade', '#b88a64', { flatShading: false }),
    iron = mat('uc2Iron', '#3a3836', { metalness: .6, roughness: .45, flatShading: false }), pen = mat('uc2PenBlack', '#121014', { metalness: .3, roughness: .2, flatShading: false }),
    gold = mat('uc2PenGold', '#e0b040', { metalness: .8, roughness: .25, flatShading: false }), ink = mat('uc2Ink', '#1a2244');
  // the plinth, and a sheet of writing on its top
  box(.7, .7, .55, stone, x, y, z, g); box(.78, .06, .62, stone, x, y + .7, z, g);
  const tex = upTex('uc2greeting', 256, 200, (c, w, h, r) => { c.fillStyle = '#f1e6c8'; c.fillRect(0, 0, w, h); c.fillStyle = '#1a2244';
    for (let i = 0; i < 6; i++) { let xx = 16; const yy = 28 + i * 26; while (xx < w - 30 - (i === 5 ? 90 : 0)) { const L = 8 + r() * 30; c.fillRect(xx, yy, L, 3); xx += L + 6; } } c.font = 'italic 22px Georgia, serif'; c.fillText('Paul', w - 80, h - 18); });
  const sh = add(new THREE.PlaneGeometry(.42, .32), new THREE.MeshStandardMaterial({ map: tex, roughness: .9 }), x - .08, y + .762, z + .04, g); sh.rotation.set(-Math.PI / 2, 0, .1);
  // the arm: rising from behind the sheet, leaning forward over it; forearm, wrist, hand
  const arm = new THREE.Group(); arm.position.set(x + .12, y + .76, z - .2); arm.rotation.set(1.0, 0, .2); g.add(arm);
  uc2Taper(arm, [0, 0, 0], [0, .32, 0], .055, .042, sk);
  // the manacle: a thick iron cuff with a rivet, and a chain of links curving down to a ring in the plinth
  const cuff = add(new THREE.CylinderGeometry(.058, .058, .07, 16, 1, true), iron, 0, .22, 0, arm); cuff.material.side = THREE.DoubleSide;
  add(new THREE.TorusGeometry(.058, .009, 6, 18), iron, 0, .255, 0, arm).rotation.x = Math.PI / 2; add(new THREE.TorusGeometry(.058, .009, 6, 18), iron, 0, .185, 0, arm).rotation.x = Math.PI / 2;
  add(new THREE.SphereGeometry(.014, 8, 6), iron, 0, .22, .06, arm);
  arm.updateMatrix(); const A = uc2V(.06, .22, 0).applyMatrix4(arm.matrix), B = uc2V(x + .33, y + .74, z - .2);
  const ring = add(new THREE.TorusGeometry(.04, .01, 6, 14), iron, B.x, B.y + .01, B.z, g); ring.rotation.x = Math.PI / 2;
  const N = 9; for (let i = 0; i <= N; i++) { const t = i / N, P = A.clone().lerp(B, t); P.y -= Math.sin(t * Math.PI) * .12;
    const lk = add(new THREE.TorusGeometry(.022, .006, 5, 10), iron, P.x, P.y, P.z, g); lk.scale.set(1.4, 1, 1); lk.rotation.set(i % 2 ? Math.PI / 2 : 0, Math.atan2(B.x - A.x, B.z - A.z), 0); }
  // the hand: back of the hand, curled fingers and a thumb pinching the pen
  const hand = new THREE.Group(); hand.position.set(0, .34, 0); hand.rotation.set(.5, 0, 0); arm.add(hand);
  uc2Ball(hand, .05, sk, 0, .04, 0, 1, 1.15, .55, 12);
  for (let f = 0; f < 4; f++) { const fx = -.03 + f * .02; uc2Taper(hand, [fx, .09, .0], [fx, .12, .035], .012, .011, sk); uc2Taper(hand, [fx, .12, .035], [fx, .1, .06], .011, .01, skD); }
  uc2Taper(hand, [.04, .04, .02], [.03, .085, .06], .014, .012, sk);
  // the fountain pen: black barrel, gold band and clip, a gold nib touching the page
  const pg = new THREE.Group(); pg.position.set(-.005, .1, .06); pg.rotation.set(1.6, 0, -.15); hand.add(pg);
  cyl(.011, .011, .15, 10, pen, 0, 0, 0, pg); cyl(.012, .012, .012, 10, gold, 0, .1, 0, pg); cyl(.012, .009, .05, 10, pen, 0, .11, 0, pg);
  add(new THREE.BoxGeometry(.004, .07, .006), gold, .012, .09, 0, pg);
  const nib = add(new THREE.ConeGeometry(.009, .035, 6), gold, 0, -.017, 0, pg); nib.rotation.x = Math.PI;
  return y + 1.35;
}

{ const T = (id, label, tags, kind, fn) => defObject(id, fn, { label, origin: 'colossae ' + tags[0], tags: tags.slice(1), kind });
  T('broken-pottery', 'Broken pottery: sherds round the foot of a jar', ['1.2', 'pottery', 'gate', 'market'], 'object', uc2BrokenPottery);
  T('man-praying', 'Man kneeling in prayer', ['1.3', 'man', 'prayer', 'gate'], 'person', uc2PrayingMan);
  T('strong-man', 'Very strong man flexing his arms', ['1.14', 'man', 'strength', 'market'], 'person', uc2StrongMan);
  T('evil-alien', 'Evil alien in a black hooded robe', ['1.21', 'creature', 'evil', 'market'], 'person', uc2Alien);
  T('giant-potato', 'Giant potato', ['1.24', 'food', 'market', 'vegetable'], 'object', uc2GiantPotato);
  T('stepping-stones', 'Stepping stones curving round a statue, sandals on the first', ['2.6', 'path', 'walking', 'temple'], 'object', uc2SteppingStones);
  T('tall-cypress', 'Tall cypress rooted in a ring of stones', ['2.7', 'tree', 'temple'], 'plant', uc2TallCypress);
  T('sword-in-block', 'Short sword stuck in a chopping block, with an axe', ['2.11', 'weapon', 'sword', 'axe', 'temple'], 'object', uc2SwordInBlock);
  T('immersion-pool', 'Immersion pool (mikveh) with steps down into the water', ['2.12', 'water', 'baptism', 'temple', 'synagogue'], 'structure', uc2ImmersionPool);
  T('skull-on-stand', 'Skull on a turned wooden stand', ['2.13', 'death', 'temple'], 'object', uc2SkullOnStand);
  T('debt-record-on-pole', 'Record of debt nailed to a wooden pole', ['2.14', 'writing', 'debt', 'temple'], 'object', uc2DebtRecord);
  T('honey-and-bread', 'Big honey jar beside a board of loaves, with a pair of scales', ['2.16', 'food', 'drink', 'temple'], 'object', uc2HoneyAndBread);
  T('cast-shadow', 'Long shadow of a jar and loaves on the ground', ['2.17', 'shadow', 'temple'], 'object', uc2CastShadow);
  T('floating-angel', 'Floating, glorious angel with raised wings and a halo', ['2.18', 'angel', 'heaven', 'temple', 'glow'], 'person', uc2Angel);
  T('empty-spot', 'Plain round paving stone (an empty spot)', ['2.19', 'stone', 'temple'], 'object', uc2EmptySpot);
  T('food-spread', 'Tray of food: offerings bowl, loaves, grapes, pomegranates, figs, cheese', ['2.22', 'food', 'temple', 'feast'], 'object', uc2FoodSpread);
  T('loom-upright-with-seat', 'Upright loom with a cushioned stool behind it', ['3.1', 'textile', 'house', 'seat'], 'object', uc2LoomUpright);
  T('brain', 'Brain', ['3.2', 'body', 'mind'], 'object', uc2Brain);
  T('cloth-bolts-with-brain', 'Pile of cloth bolts with a brain on top', ['3.2', 'textile', 'house', 'mind'], 'object', uc2BoltsWithBrain);
  T('sewing-chest-with-skull', 'Open sewing chest with a skull inside', ['3.3', 'house', 'death'], 'object', uc2SewingChestSkull);
  T('spindle-stool-with-skull', 'Stool with a spindle and a skull on top', ['3.5', 'house', 'death'], 'object', uc2SpindleStoolSkull);
  T('bed-red-light', 'Bed under an eerie red light', ['3.6', 'house', 'furniture', 'glow'], 'object', uc2BedRedLight);
  T('open-wardrobe', 'Wardrobe with its doors open, clothes inside', ['3.8', 'house', 'furniture', 'textile'], 'object', uc2OpenWardrobe);
  T('hovering-heart', 'Red heart hovering in the air', ['3.14', 'love', 'house', 'glow'], 'object', uc2Heart);
  T('gathering-of-people', 'Four different people standing together', ['3.11', 'people', 'house'], 'person', uc2Gathering);
  T('oven-with-music', 'Bread oven with musical notes floating over it', ['3.16', 'music', 'house', 'kitchen'], 'object', uc2OvenWithMusic);
  T('book-stack', 'Stack of books with an open book and a scroll', ['3.17', 'books', 'house', 'writing'], 'object', uc2BookStack);
  T('wife', 'Woman in a green dress and orange shawl', ['3.18', 'woman', 'house'], 'person', uc2Wife);
  T('husband', 'Man in a blue tunic and brown cloak', ['3.19', 'man', 'house'], 'person', uc2Husband);
  T('stew-pot-with-child', 'Stew pot over the fire, a child reaching toward it', ['3.20', 'child', 'house', 'kitchen', 'fire'], 'object', uc2PotWithChild);
  T('servant', 'Servant in an apron with a basket', ['3.22', 'person', 'house', 'servant'], 'person', uc2Servant);
  T('axe-stump-cross', 'Chopping stump with the axe in it and a small cross rising from it', ['4.11', 'axe', 'cross', 'wood', 'river'], 'object', uc2AxeStumpCross);
  T('waving-elder', 'Bearded older man smiling and waving', ['4.12', 'man', 'greeting', 'river'], 'person', uc2WavingElder);
  T('mini-house', 'Little modern-looking whitewashed house with a red roof', ['4.15', 'house', 'church', 'river'], 'structure', uc2MiniHouse);
  T('mini-house-ancient', 'Little ancient house: mud-brick, flat roof, ladder', ['4.15', 'house', 'church', 'river'], 'structure', uc2MiniHouseAncient);
  T('physician-with-imp', 'Physician in white waving a bandaged hand, a heart above him, a little red imp at his feet', ['4.14', 'man', 'doctor', 'river'], 'person', uc2Physician);
  T('boat-with-servant', 'Fishing boat with a servant standing in it', ['4.1', 'river', 'boat', 'servant'], 'object', uc2BoatWithServant);
  T('door-in-frame', 'Wooden door standing ajar in a stone frame', ['4.3', 'door', 'structure'], 'structure', uc2Door);
  T('laundry-with-ticks', 'Drying laundry covered in ticks', ['4.7', 'river', 'textile', 'insects'], 'object', uc2LaundryTicks);
  T('working-man', 'Working man in a straw hat', ['4.9', 'man', 'river'], 'person', uc2Man);
  T('sunken-immersion-pool', 'Immersion pool sunk into the ground, steps going down into the water', ['2.12', 'water', 'baptism', 'temple'], 'structure', uc2SunkenPool);
  T('debt-record-on-ground', 'Record of debt lying on the ground', ['2.20', 'writing', 'debt', 'temple'], 'object', uc2DebtOnGround);
  T('skull-on-ground', 'Skull lying on the ground', ['2.20', 'death', 'temple'], 'object', uc2SkullOnGround);
  T('digging-servant', 'Servant bent over a spade, digging, a heart above him', ['3.23', 'servant', 'work', 'house', 'love'], 'person', uc2DiggingServant);
  T('jar-of-gold', 'Painted jar overflowing with gold coins', ['3.24', 'gold', 'reward', 'house'], 'object', uc2JarOfGold);
  T('mean-man', 'Mean-looking muscular man, arms folded, scowling', ['3.25', 'man', 'wrong', 'house'], 'person', uc2MeanMan);
  T('hidden-mystery', 'Paving slab lifted up, a glowing question mark under it', ['1.26', 'mystery', 'market'], 'object', uc2HiddenMystery);
  T('paving-clock', 'Clock with Roman numerals on a short stone pedestal', ['1.5', 'time', 'gate', 'market'], 'object', uc2PavingClock);
  T('messenger-heart-letter', 'Messenger holding out a letter with a red heart seal', ['4.8', 'messenger', 'letter', 'love', 'river'], 'person', uc2Messenger);
  T('aristocrat-donkey', 'Donkey in a top hat and round spectacles', ['4.10', 'animal', 'donkey', 'river', 'aristocrat'], 'animal', uc2AristocratDonkey);
  T('epaphras-praying-grass', 'Bearded man kneeling in earnest prayer among puffy grass', ['4.12', 'man', 'prayer', 'grass', 'river'], 'person', uc2Epaphras);
  T('archer-full-quiver', 'Archer drawing his bow with an overflowing quiver', ['4.17', 'archippus', 'fulfil', 'archer', 'bow'], 'object', uc2Archer);
  T('dove-cages-mind-mystery', 'Dove cages with a brain and a question mark floating above', ['2.1', 'birds', 'mind', 'mystery'], 'object', uc2DoveCagesMind);
  T('caged-slave', 'Slave kneeling in chains inside a large wooden cage', ['2.8', 'captive', 'slave', 'cage', 'prison'], 'object', uc2CagedSlave);
  T('hypnotised-man-watch', 'Man hypnotised by a pocket watch swinging from thin air', ['2.4', 'deceive', 'hypnosis', 'watch', 'person'], 'object', uc2Hypnotised);
  T('chained-hand-pen', 'Chained hand holding a fountain pen over a letter', ['4.18', 'writing', 'chains', 'paul', 'letter'], 'object', uc2ChainedHand);
  T('glowing-statue-basin', 'Water basin with a small glowing statue', ['2.9', 'statue', 'water', 'temple', 'glow'], 'object', uc2GlowingStatueBasin); }
