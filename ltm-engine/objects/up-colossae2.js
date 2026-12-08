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
function uc2StrongMan(g, x, y, z, ry = 0, sc = 1.3) {
  const p = new THREE.Group(); p.position.set(x, y, z); p.rotation.y = ry; p.scale.setScalar(sc); g.add(p);
  const sk = mat('uc2SkinStrong2', '#b37a4e', { roughness: .55, flatShading: false }), skD = mat('uc2SkinStrongDk2', '#94603c', { roughness: .6, flatShading: false }),
    kilt = mat('uc2Kilt', '#7a2a20', { map: TEX.cloth }), belt = mat('uc2Belt', '#5a3a22'), brass = mat('uc2Brass', '#c99a3a', { metalness: .55, roughness: .35 }),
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
  uc2Lathe(p, [[.32, .74], [.3, .84], [.28, 1.0], [.28, 1.04]], kilt, 0, 0, 0, 18);
  uc2Lathe(p, [[.295, 1.0], [.3, 1.08], [.29, 1.11]], belt, 0, 0, 0, 18); add(new THREE.BoxGeometry(.12, .09, .03), brass, 0, 1.06, .21, p);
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
  const ax = new THREE.Group(); ax.position.set(x + .42, y, z + .12); ax.rotation.set(0, -.5, .35); g.add(ax);
  cyl(.022, .025, .62, 7, mat('uc2Haft', '#a07a4c'), 0, 0, 0, ax);
  const hd = new THREE.Shape(); hd.moveTo(0, -.04); hd.lineTo(.16, -.08); hd.quadraticCurveTo(.2, 0, .16, .08); hd.lineTo(0, .04);
  const hg = new THREE.ExtrudeGeometry(hd, { depth: .03, bevelEnabled: false }); hg.translate(0, 0, -.015); add(hg, iron, .02, .55, 0, ax);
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

// the wooden stand of the laurel wreath (objects/up-d.js), on its own: a turned post on a round foot with a head block on top
function uc2Stand(g, x, y, z) {
  const wood = 'woodLt';
  uc2Lathe(g, [[0, 0], [.27, 0], [.285, .03], [.25, .06], [.16, .09], [.075, .13], [.06, .22], [.08, .27], [.055, .33], [.04, .5], [.046, .8], [.04, 1.0], [.062, 1.06], [.05, 1.1], [.06, 1.16]], wood, x, y, z, 10);
  const sh = add(new THREE.IcosahedronGeometry(.22, 1), wood, x, y + 1.2, z, g); sh.scale.set(1, .32, .62);
  cyl(.075, .09, .12, 8, wood, x, y + 1.24, z, g);
  return y + 1.33;
}
// ---- 2:13 a skull on the wreath's stand ----
function uc2SkullOnStand(g, x, y, z) {
  const top = uc2Stand(g, x, y, z), bone = mat('uc2Bone', '#e8dfc6', { roughness: .7, flatShading: false }), boneDk = mat('uc2BoneDk', '#bfb291', { flatShading: false }), hole = mat('uc2Hole', '#1a1410');
  const sk = new THREE.Group(); sk.position.set(x, top + .13, z); g.add(sk);
  // cranium, cheekbones, upper jaw and a separate lower jaw
  uc2Ball(sk, .14, bone, 0, .04, -.01, 1, 1.02, 1.15, 20);
  for (const s of [-1, 1]) uc2Ball(sk, .05, bone, s * .085, -.04, .08, 1, .8, 1, 12);
  uc2Ball(sk, .085, bone, 0, -.07, .07, 1, .8, .9, 14);
  const jaw = add(new THREE.TorusGeometry(.065, .022, 6, 14, Math.PI), boneDk, 0, -.13, .06, sk); jaw.rotation.set(Math.PI / 2 + .2, 0, Math.PI);
  uc2Ball(sk, .03, boneDk, 0, -.15, .12, 1.4, .7, .8, 10);
  // eye sockets, nose hole, teeth
  for (const s of [-1, 1]) uc2Ball(sk, .042, hole, s * .05, 0, .125, 1, 1.1, .5, 12);
  const ns = add(new THREE.ConeGeometry(.02, .05, 3), hole, 0, -.055, .148, sk); ns.rotation.x = Math.PI;
  for (let i = 0; i < 6; i++) add(new THREE.BoxGeometry(.014, .022, .012), bone, -.035 + i * .014, -.105, .14 - Math.abs(i - 2.5) * .006, sk);
  add(new THREE.BoxGeometry(.09, .004, .01), hole, 0, -.118, .14, sk);
  return top + .3;
}

// ---- 2:14 a record of debt nailed to a wooden pole: a tall rough post with a written sheet fixed by a big iron nail ----
function uc2DebtRecord(g, x, y, z) {
  const wood = mat('uc2Post', '#7a5638', { map: TEX.wood }), iron = mat('uc2Nail', '#2e2c2a', { metalness: .6, roughness: .5 });
  cyl(.3, .34, .1, 10, mat('uc2PostFoot', '#9a8a72'), x, y, z, g);
  cyl(.07, .085, 2.05, 8, wood, x, y + .08, z, g);
  const tex = upTex('uc2debt', 256, 340, (c, w, h, r) => { c.fillStyle = '#ead9b0'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(120,90,50,${r() * .08})`; c.fillRect(r() * w, r() * h, 2, 2); }
    c.fillStyle = 'rgba(150,110,60,.35)'; c.fillRect(0, 0, w, 6); c.fillRect(0, h - 6, w, 6);
    c.fillStyle = '#2a1c12'; c.font = 'bold 30px serif'; c.textAlign = 'center'; c.fillText('ΧΕΙΡΟΓΡΑΦΟΝ', w / 2, 52);
    c.font = '17px serif'; c.textAlign = 'left';
    for (let i = 0; i < 9; i++) { const yy = 84 + i * 25; c.fillStyle = '#3a2a1a'; let xx = 18; while (xx < w - 70) { const L = 10 + r() * 34; c.fillRect(xx, yy, L, 3); xx += L + 7; } c.font = 'bold 18px serif'; c.fillText(['Δ', 'Χ', 'ΔΔ', 'Η', 'Π', 'ΧΧ', 'Δ', 'Η', 'Π'][i] + '·', w - 58, yy + 5); }
    c.strokeStyle = '#3a2a1a'; c.lineWidth = 2; c.beginPath(); c.moveTo(20, h - 40); c.lineTo(w - 20, h - 40); c.stroke(); c.font = 'italic 18px serif'; c.fillText('ὀφείλημα', w - 110, h - 18);
    c.fillStyle = '#8a1a14'; c.beginPath(); c.arc(38, h - 22, 13, 0, 6.3); c.fill(); });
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
  OBJECTS.get('hanging-scales').fn(g, x + .2, y, z - .55);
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
  T('glowing-statue-basin', 'Water basin with a small glowing statue', ['2.9', 'statue', 'water', 'temple', 'glow'], 'object', uc2GlowingStatueBasin); }
