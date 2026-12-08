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

// ---- 1:14 a very strong man, bigger than anyone in town: bare arms flexed in a double-biceps pose, broad chest, thick neck, beard ----
function uc2StrongMan(g, x, y, z, ry = 0, sc = 1.3) {
  const p = new THREE.Group(); p.position.set(x, y, z); p.rotation.y = ry; p.scale.setScalar(sc); g.add(p);
  const sk = mat('uc2SkinStrong', '#b37a4e', { roughness: .6 }), skD = mat('uc2SkinStrongDk', '#8e5c38', { roughness: .7 }), kilt = mat('uc2Kilt', '#7a2a20', { map: TEX.cloth }), belt = mat('uc2Belt', '#5a3a22'),
    brass = mat('uc2Brass', '#c99a3a', { metalness: .55, roughness: .35 }), hair = mat('uc2Hair', '#2a1a10'), eye = mat('uc2Eye', '#1a120c'), sole = mat('upSole', '#3a2616');
  // legs: thick thighs and calves, sandals
  for (const s of [-1, 1]) {
    uc2Limb(p, [s * .15, .95, 0], [s * .18, .52, .03], .12, sk); uc2Ball(p, .1, sk, s * .18, .52, .04);
    uc2Limb(p, [s * .18, .52, .03], [s * .19, .1, 0], .095, sk); uc2Ball(p, .1, sk, s * .18, .34, -.04, 1, 1.4, 1);
    add(new THREE.BoxGeometry(.13, .05, .27), sole, s * .19, .025, .05, p); add(new THREE.BoxGeometry(.13, .025, .02), belt, s * .19, .07, .05, p);
  }
  // kilt and a broad belt with a brass buckle
  uc2Lathe(p, [[.31, .74], [.29, .84], [.27, 1.0], [.27, 1.04]], kilt, 0, 0, 0, 18);
  uc2Lathe(p, [[.285, 1.0], [.29, 1.07], [.28, 1.1]], belt, 0, 0, 0, 18); add(new THREE.BoxGeometry(.12, .09, .03), brass, 0, 1.055, .285, p);
  // torso: a V-shaped trunk, big chest, abdominals, traps
  uc2Ball(p, .3, sk, 0, 1.17, 0, 1, .55, .7); uc2Ball(p, .34, sk, 0, 1.43, 0, 1.3, .62, .72);
  for (const s of [-1, 1]) { uc2Ball(p, .15, sk, s * .14, 1.49, .15, 1.15, .78, .55); uc2Ball(p, .16, sk, s * .25, 1.62, -.02, 1, .5, .8); }
  for (let r = 0; r < 3; r++) for (const s of [-1, 1]) uc2Ball(p, .055, skD, s * .065, 1.07 + r * .1, .2, 1, .8, .5, 8);
  // arms raised and flexed: huge shoulders, biceps balls, forearms up, fists by the head
  for (const s of [-1, 1]) {
    uc2Ball(p, .16, sk, s * .44, 1.6, 0);
    uc2Limb(p, [s * .44, 1.6, 0], [s * .8, 1.66, .02], .11, sk); uc2Ball(p, .15, sk, s * .63, 1.71, .03, 1.1, 1, 1);
    uc2Ball(p, .1, sk, s * .8, 1.66, .02);
    uc2Limb(p, [s * .8, 1.66, .02], [s * .76, 2.04, .06], .1, sk); uc2Ball(p, .1, sk, s * .77, 2.1, .06, 1, 1.1, 1);
    add(new THREE.TorusGeometry(.085, .02, 6, 14), brass, s * .79, 1.86, .04, p).rotation.x = Math.PI / 2;
  }
  // neck, head, beard
  uc2Limb(p, [0, 1.7, 0], [0, 1.84, .01], .1, sk);
  uc2Ball(p, .12, sk, 0, 1.96, .01, 1, 1.12, 1.05); uc2Ball(p, .12, hair, 0, 2.01, -.015, 1.02, 1.02, 1.05);
  uc2Ball(p, .1, hair, 0, 1.88, .05, 1.05, 1, .8);
  for (const s of [-1, 1]) uc2Ball(p, .016, eye, s * .042, 1.98, .108, 1, .7, .6, 8);
  uc2Ball(p, .02, sk, 0, 1.95, .12, .8, 1.5, 1, 8);
  add(new THREE.BoxGeometry(.13, .018, .05), skD, 0, 2.02, .1, p);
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

// ---- 1:24 a giant potato: a lumpy brown tuber as big as a barrel, earthy skin with eyes, pale sprouts and soil ----
function uc2GiantPotato(g, x, y, z, s = 1) {
  const rnd = upRng(124), geo = new THREE.IcosahedronGeometry(.5, 4), q = geo.attributes.position;
  const bumps = []; for (let i = 0; i < 9; i++) { const v = uc2V(rnd() - .5, rnd() - .5, rnd() - .5).normalize(); bumps.push([v, .06 + rnd() * .08, .35 + rnd() * .3]); }
  for (let i = 0; i < q.count; i++) { const v = uc2V(q.getX(i), q.getY(i), q.getZ(i)), n = v.clone().normalize(); let k = 1;
    for (const [b, h, w] of bumps) { const d = n.distanceTo(b); if (d < w) k += h * (1 - d / w) * (1 - d / w) * 3; }
    v.multiplyScalar(k); q.setXYZ(i, v.x * 1.45, v.y * .82, v.z); }
  geo.computeVertexNormals(); geo.computeBoundingBox(); const c0 = -geo.boundingBox.min.y - .03;
  const tex = upTex('uc2potato', 256, 256, (c, w, h, r) => { c.fillStyle = '#a77a4a'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) { const v = 60 + r() * 90 | 0; c.fillStyle = `rgba(${v + 40},${v + 10},${v - 30},${.25 + r() * .3})`; c.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 3); }
    for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(70,45,25,${.3 + r() * .3})`; c.beginPath(); c.ellipse(r() * w, r() * h, 3 + r() * 6, 1 + r() * 2, r() * 3, 0, 6.3); c.fill(); }
    for (let i = 0; i < 25; i++) { c.fillStyle = 'rgba(90,70,40,.35)'; c.beginPath(); c.arc(r() * w, r() * h, 6 + r() * 14, 0, 6.3); c.fill(); } });
  const skin = new THREE.MeshStandardMaterial({ map: tex, roughness: .95, bumpMap: tex, bumpScale: 2 });
  const grp = new THREE.Group(); grp.position.set(x, y, z); grp.scale.setScalar(s); g.add(grp);
  const body = add(geo, skin, 0, c0, 0, grp); body.rotation.y = .5;
  // eyes (dark dimples) and pale sprouts growing from a few of them
  const dk = mat('uc2PotEye', '#4a3018'), spr = mat('uc2Sprout', '#d8d0a0');
  for (let i = 0; i < 9; i++) { const n = uc2V(rnd() - .5, rnd() * .9 - .2, rnd() - .5).normalize(); const pt = n.clone().multiply(uc2V(.72, .44, .52));
    uc2Ball(grp, .03, dk, pt.x, c0 + pt.y, pt.z, 1.4, .6, 1, 8);
    if (i < 3) { const sp = add(new THREE.ConeGeometry(.018, .14, 5), spr, pt.x * 1.08, c0 + pt.y * 1.1 + .04, pt.z * 1.08, grp); sp.rotation.set(n.z * 1.2, 0, -n.x * 1.2); } }
  // soil crumbs at its foot
  const soil = mat('uc2Soil', '#5a4128');
  for (let i = 0; i < 10; i++) { const a = rnd() * 6.28, r = .55 + rnd() * .35; add(new THREE.DodecahedronGeometry(.03 + rnd() * .04, 0), soil, Math.cos(a) * r, .02, Math.sin(a) * r * .7, grp); }
  return y + (c0 + geo.boundingBox.max.y) * s;
}

// ---- 2:6 stepping stones: a curving path of flat stones that walks from this spot round the front of the statue ----
// arc: [cx, cz] the statue's centre relative to the spot, the sweep in radians (positive turns towards the viewer)
function uc2SteppingStones(g, x, y, z, cx = 1.16, cz = -.94, sweep = -1.9, n = 7) {
  const rnd = upRng(206), st = mat('uc2StepS', '#6e675c', { roughness: .95 }), st2 = mat('uc2StepSDk', '#5a544b', { roughness: .95 }), moss = mat('uc2StepMoss', '#6a7448');
  const r0 = Math.hypot(-cx, -cz), a0 = Math.atan2(-cz, -cx);
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1), a = a0 + sweep * t, rr = r0 + (rnd() - .5) * .08;
    const px = x + cx + Math.cos(a) * rr, pz = z + cz + Math.sin(a) * rr, w = .17 + rnd() * .09;
    const s = add(new THREE.DodecahedronGeometry(w, 0), i % 3 ? st : st2, px, y + .035, pz, g); s.scale.set(1, .28, .75 + rnd() * .25); s.rotation.y = -a + (rnd() - .5) * .5;
    if (i % 2) add(new THREE.SphereGeometry(.04, 6, 4), moss, px + w * .8, y + .02, pz, g).scale.set(1.6, .4, 1);
  }
  return y + .1;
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

{ const T = (id, label, tags, kind, fn) => defObject(id, fn, { label, origin: 'colossae ' + tags[0], tags: tags.slice(1), kind });
  T('broken-pottery', 'Broken pottery: sherds round the foot of a jar', ['1.2', 'pottery', 'gate', 'market'], 'object', uc2BrokenPottery);
  T('man-praying', 'Man kneeling in prayer', ['1.3', 'man', 'prayer', 'gate'], 'person', uc2PrayingMan);
  T('strong-man', 'Very strong man flexing his arms', ['1.14', 'man', 'strength', 'market'], 'person', uc2StrongMan);
  T('evil-alien', 'Evil alien in a black hooded robe', ['1.21', 'creature', 'evil', 'market'], 'person', uc2Alien);
  T('giant-potato', 'Giant potato', ['1.24', 'food', 'market', 'vegetable'], 'object', uc2GiantPotato);
  T('stepping-stones', 'Stepping stones curving round a statue, sandals on the first', ['2.6', 'path', 'walking', 'temple'], 'object', uc2SteppingStones);
  T('tall-cypress', 'Tall cypress rooted in a ring of stones', ['2.7', 'tree', 'temple'], 'plant', uc2TallCypress);
  T('glowing-statue-basin', 'Water basin with a small glowing statue', ['2.9', 'statue', 'water', 'temple', 'glow'], 'object', uc2GlowingStatueBasin); }
