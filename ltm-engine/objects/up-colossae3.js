// ---------- UP-COLOSSAE3 (owner, 2026-12-23): Colossians 4:1, "Masters... you also have a Master in heaven" ----------
// mean-master: a rich, scowling master pointing an order. foreman-hat: a yellow hard hat. foreman-hat-glory: the hat floating, light falling from it.
// boat-servant-master: the 4:1 scene (the servant in the boat, the master on a mooring stone beside it, the hat above them both).
// Never calls R(). Every identifier starts uc3. Uses the uc2 helpers (up-colossae2.js), so list this file after it.

function uc3MeanMaster(g, x, y, z, ry = 0, sc = 1.12) {
  const p = new THREE.Group(); p.position.set(x, y, z); p.rotation.y = ry; p.scale.setScalar(sc); g.add(p);
  const sm = { flatShading: false }, sk = mat('uc3Skin', '#b9805a', { roughness: .6, ...sm }), skD = mat('uc3SkinDk', '#8e5638', { roughness: .7, ...sm }),
    robe = mat('uc3Robe', '#7c1826', { map: TEX.cloth, ...sm }), mantle = mat('uc3Mantle', '#2c2030', { map: TEX.cloth, side: THREE.DoubleSide, ...sm }),
    gold = mat('uc3Gold', '#d9a83a', { metalness: .55, roughness: .35, ...sm }), hair = mat('uc3Hair', '#17110f', { roughness: .85, ...sm }),
    white = mat('uc3EyeW', '#f3ead8', sm), pupil = mat('uc3Pupil', '#120c0a', sm), mouth = mat('uc3Mouth', '#3c100e', sm), sole = mat('upSole', '#3a2616'), rod = mat('uc3Rod', '#4a2c18', sm);
  // legs and sandals, planted wide
  for (const s of [-1, 1]) { uc2Taper(p, [s * .13, .5, 0], [s * .15, .08, 0], .075, .05, sk);
    add(new THREE.BoxGeometry(.12, .04, .27), sole, s * .16, .02, .05, p); uc2Ball(p, .055, sk, s * .16, .06, .08, .95, .6, 1.9); add(new THREE.BoxGeometry(.125, .03, .03), gold, s * .16, .085, .09, p); }
  // the robe: a big belly under a broad chest, flattened front to back, gold at the hem
  const b = new THREE.Group(); b.scale.set(1, 1, .8); p.add(b);
  uc2Lathe(b, [[.33, .3], [.33, .36], [.31, .6], [.315, .8], [.34, .95], [.34, 1.08], [.31, 1.22], [.29, 1.36], [.25, 1.45], [.13, 1.51], [.08, 1.53]], robe, 0, 0, 0, 28);
  uc2Lathe(b, [[.338, .3], [.34, .37]], gold, 0, 0, 0, 28); uc2Lathe(b, [[.352, .86], [.358, .95]], gold, 0, 0, 0, 28);
  // folds in the skirt
  for (let k = 0; k < 9; k++) { const a = -1.3 + k * .325; uc2Taper(b, [Math.sin(a) * .325, .38, Math.cos(a) * .325], [Math.sin(a) * .31, .82, Math.cos(a) * .31], .018, .006, robe, 6); }
  // a dark mantle: down the back, and a broad band across the chest from one shoulder
  { const c = add(new THREE.CylinderGeometry(.31, .43, 1.12, 20, 1, true, Math.PI * .58, Math.PI * .84), mantle, 0, .9, -.03, p); c.scale.z = .85; }
  for (const s of [-1, 1]) uc2Ball(p, .12, mantle, s * .25, 1.42, -.03, 1.25, .7, 1.2);
  // a gold chain with a medallion
  { const pts = []; for (let i = 0; i <= 16; i++) { const t = i / 8 - 1, yy = 1.17 + .29 * t * t, xx = t * .15 * (1.15 - .15 * t * t), R0 = yy < 1.22 ? .325 : yy < 1.36 ? .31 - (yy - 1.22) / .14 * .02 : .29 - (yy - 1.36) / .09 * .06; pts.push(uc2V(xx, yy, .8 * Math.sqrt(Math.max(R0 * R0 - xx * xx, .002)) + .012)); }
    add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, .014, 6, false), gold, 0, 0, 0, p); uc2Ball(p, .058, gold, 0, 1.13, .275, 1, 1, .35); }
  // his left arm thrust out, pointing an order; his right fist on his hip, a rod in it
  uc2Ball(p, .115, robe, .3, 1.38, 0); uc2Taper(p, [.3, 1.38, 0], [.5, 1.3, .12], .105, .085, robe); uc2Taper(p, [.48, 1.31, .11], [.74, 1.25, .26], .06, .042, sk);
  add(new THREE.TorusGeometry(.055, .014, 6, 14), gold, .67, 1.266, .22, p).rotation.y = 1.05;
  uc2Ball(p, .055, sk, .79, 1.24, .29, 1.1, .85, 1); uc2Taper(p, [.8, 1.25, .3], [.95, 1.22, .385], .02, .015, sk, 8); for (let k = 0; k < 3; k++) uc2Ball(p, .02, skD, .82, 1.215 - k * .012, .33 - k * .02, 1, 1, 1, 8);
  uc2Ball(p, .115, robe, -.3, 1.38, 0); uc2Taper(p, [-.3, 1.38, 0], [-.54, 1.16, -.02], .105, .085, robe); uc2Taper(p, [-.53, 1.17, -.01], [-.36, .98, .17], .06, .045, sk); uc2Ball(p, .062, sk, -.34, .97, .2);
  uc2Taper(p, [-.325, 1.12, .215], [-.42, .012, .24], .02, .016, rod, 8); uc2Ball(p, .036, gold, -.322, 1.15, .213);
  // head, larger than life so the scowl reads from the standing spot
  uc2Taper(p, [0, 1.46, 0], [0, 1.6, .03], .095, .09, sk);
  const h = new THREE.Group(); h.position.set(0, 1.74, .05); h.rotation.set(.1, .3, 0); p.add(h);
  uc2Ball(h, .15, sk, 0, 0, 0, .94, 1.12, 1, 22); uc2Ball(h, .1, sk, 0, -.09, .035, 1.15, .8, 1);
  uc2Ball(h, .153, hair, 0, .03, -.03, 1.0, 1.02, .98, 20);
  uc2Lathe(h, [[.15, .055], [.155, .07], [.15, .088]], gold, 0, 0, 0, 28);
  for (const s of [-1, 1]) { uc2Ball(h, .03, sk, s * .143, -.01, 0, .5, 1.2, .8, 10);
    uc2Ball(h, .027, white, s * .053, .008, .13, 1.15, .62, .5, 12); uc2Ball(h, .013, pupil, s * .047, .004, .144, 1, 1, .5, 10);
    // heavy brows driving down to the nose, with the lid under them
    uc2Taper(h, [s * .018, .022, .158], [s * .1, .062, .122], .015, .011, hair, 8); uc2Taper(h, [s * .022, .015, .148], [s * .088, .036, .124], .011, .008, skD, 8);
    uc2Ball(h, .035, sk, s * .075, -.04, .105, 1, .75, .7, 10); uc2Taper(h, [s * .032, -.042, .143], [s * .062, -.088, .122], .006, .005, skD, 6); }
  for (const s of [-1, 1]) uc2Taper(h, [s * .009, .05, .148], [s * .007, .024, .158], .004, .004, skD, 6);
  uc2Taper(h, [0, .01, .14], [0, -.032, .175], .015, .026, sk, 10); for (const s of [-1, 1]) uc2Ball(h, .015, sk, s * .02, -.038, .158, 1, .9, 1, 8);
  // beard round the jaw, a hard mouth turned down at the corners
  uc2Ball(h, .105, hair, 0, -.13, .045, 1.14, .8, .92, 16); { const c = add(new THREE.ConeGeometry(.07, .15, 12), hair, 0, -.225, .075, h); c.rotation.x = Math.PI - .2; }
  uc2Ball(h, .036, sk, 0, -.082, .128, 1.45, .65, .6, 12);
  for (const s of [-1, 1]) { uc2Taper(h, [0, -.078, .152], [s * .042, -.1, .137], .008, .007, mouth, 6); uc2Taper(h, [s * .005, -.057, .156], [s * .058, -.085, .13], .011, .006, hair, 6); }
  return y + 2.0 * sc;
}

// a builder's yellow hard hat, about .8 m long when s = 1: smooth shell, raised ridges front to back, a peak at the front (+z), hollow underneath
function uc3HardHat(g, x, y, z, s = 1, tilt = 0, turn = 0) {
  const h = new THREE.Group(); h.position.set(x, y, z); h.rotation.set(tilt, turn, 0, 'YXZ'); h.scale.setScalar(s); g.add(h);
  const ye = mat('uc3HatYellow', '#ffc80a', { roughness: .32, metalness: .02, flatShading: false, side: THREE.DoubleSide, emissive: '#b87800', emissiveIntensity: .28 }), dk = mat('uc3HatIn', '#5a4310', { side: THREE.DoubleSide, flatShading: false }), web = mat('uc3HatWeb', '#e9e2d0', { flatShading: false });
  const R = .3, H = .29, L = 1.17, prof = [...Array(19)].map((_, i) => [Math.max(.001, R * Math.cos(i / 18 * Math.PI / 2)), H * Math.sin(i / 18 * Math.PI / 2)]);
  const shell = uc2Lathe(h, prof, ye, 0, 0, 0, 40); shell.scale.z = L; const inn = uc2Lathe(h, prof.map(([r, k]) => [r * .95, k * .95]), dk, 0, 0, 0, 32); inn.scale.z = L;
  // the rolled rim and the peak
  const rim = add(new THREE.TorusGeometry(R + .012, .017, 8, 44), ye, 0, .005, 0, h); rim.rotation.x = Math.PI / 2; rim.scale.y = L;
  { const sh = new THREE.Shape(); const N = 24, a0 = .28, a1 = Math.PI - .28; for (let i = 0; i <= N; i++) { const a = a0 + (a1 - a0) * i / N, r = R + .02 + .13 * Math.sin((a - a0) / (a1 - a0) * Math.PI); sh[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r * L); }
    for (let i = N; i >= 0; i--) { const a = a0 + (a1 - a0) * i / N; sh.lineTo(Math.cos(a) * (R - .01), Math.sin(a) * (R - .01) * L); }
    const pk = add(new THREE.ExtrudeGeometry(sh, { depth: .012, bevelEnabled: true, bevelSize: .008, bevelThickness: .008, bevelSegments: 2, curveSegments: 4 }), ye, 0, .016, .0, h); pk.rotation.x = Math.PI / 2 + .1; }
  // ridges over the crown: a broad one in the middle, one on either side
  for (const [px, r, top] of [[0, .027, 1.03], [-.105, .015, .965], [.105, .015, .965]]) { const pts = []; for (let i = 0; i <= 20; i++) { const a = .3 + (Math.PI - .6) * i / 20, k = Math.sqrt(1 - (px / R) ** 2); pts.push(uc2V(px, Math.sin(a) * H * top + .004, Math.cos(a) * R * L * k)); }
    add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 28, r, 8, false), ye, 0, 0, 0, h); }
  const band = add(new THREE.TorusGeometry(R * .82, .02, 6, 28), web, 0, .02, 0, h); band.rotation.x = Math.PI / 2; band.scale.y = L;
  return h;
}

// the hat floating in the air with shafts of golden light pouring down from it; y is the ground, lift the hat's height, len the length of the shafts
function uc3HatGlory(g, x, y, z, o = {}) {
  const lift = o.lift ?? 2.5, s = o.s ?? 1.3, len = o.len ?? 2.3, spread = o.spread ?? .62, n = o.n ?? 9;
  const G = new THREE.Group(); G.position.set(x, y + lift, z); G.userData.dyn = 1; g.add(G);
  const hat = uc3HardHat(G, 0, 0, 0, s, o.tilt ?? .3, o.turn ?? .5); hat.traverse(q => { q.userData.dyn = 1; });
  const c = document.createElement('canvas'); c.width = 64; c.height = 128; const k = c.getContext('2d'), im = k.createImageData(64, 128);
  for (let j = 0; j < 128; j++) for (let i = 0; i < 64; i++) { const u = (i + .5) / 64, v = 1 - (j + .5) / 128, q = (j * 64 + i) * 4, wd = .3 + .7 * v, e = Math.max(0, 1 - Math.abs(u - .5) * 2 / wd);
    im.data[q] = im.data[q + 1] = im.data[q + 2] = 255; im.data[q + 3] = 255 * Math.pow(e, 1.7) * Math.pow(1 - v, 1.05) * Math.min(1, v * 12); }
  k.putImageData(im, 0, 0); const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; const rays = [];
  for (let i = 0; i < n; i++) { const t = i / (n - 1) * 2 - 1, a = Math.PI + t * spread, m = new THREE.SpriteMaterial({ map: tex, color: i % 2 ? '#ffe9a0' : '#ffc83c', transparent: true, opacity: .8, depthWrite: false, blending: THREE.AdditiveBlending, fog: true, rotation: a });
    const r = new THREE.Sprite(m); r.center.set(.5, 0); r.position.set(t * .22 * s, .02, 0); r.scale.set(i % 2 ? .34 : .52, len * (i % 2 ? .8 : 1), 1); r.userData.dyn = 1; r.castShadow = false; r.renderOrder = 3; G.add(r); UC2SOFT.add(r); rays.push([r, i % 2 ? .6 : .8, i * 1.7]); }
  uc2SoftAO(); uc2Glow(G, 0, .12 * s, -.1, 2.0 * s, '#ffd86a', .55);
  FIRES.push({ update: t => { hat.position.y = Math.sin(t * .9) * .04; for (const [r, op, ph] of rays) r.material.opacity = op * (.82 + .18 * Math.sin(t * .8 + ph)); } });
  G.userData.frameBox = [2.6, lift + .6]; return y + lift + .4 * s;
}

function uc3BoatServantMaster(g, x, y, z) {
  const sub = new THREE.Group(); g.add(sub); const top = uc2BoatWithServant(sub, x, y, z);
  g.updateWorldMatrix(true, true); let c = null, v = 0;
  sub.traverse(o => { if (!o.isMesh) return; const bb = new THREE.Box3().setFromObject(o), q = bb.getSize(uc2V(0, 0, 0)); if (q.x * q.z > v) { v = q.x * q.z; c = g.worldToLocal(bb.getCenter(uc2V(0, 0, 0))); } });
  // the mooring stone he stands on, rising out of the water left of the boat
  const mx = c.x - 1.72, mz = c.z - .95, my = c.y + .12, st = mat('uc3Stone', '#a89a84', { roughness: .95 });
  cyl(.58, .68, 1.5, 9, st, mx, my - 1.5, mz, g); cyl(.62, .6, .1, 9, mat('uc3StoneTop', '#c0b299', { roughness: .95 }), mx, my - .06, mz, g);
  uc3MeanMaster(g, mx, my + .04, mz, .3, .98);
  uc3HatGlory(g, c.x - .85, c.y, c.z - 1.6, { lift: 2.75, len: 2.7, s: 1.25, spread: .36 });   // behind the two figures, so the light frames them and never washes out a face
  return top;
}

// ---- 4:2 "Continue steadfastly in prayer": a person kneeling in prayer by the drying fish (the rack without its crate) ----
// kneeling low, sitting back on the heels: folded legs, bowed head, palms pressed together in front of the face
function uc3Kneeler(g, x, y, z, ry = 0, sc = 1) {
  const p = new THREE.Group(); p.position.set(x, y, z); p.rotation.y = ry; p.scale.setScalar(sc); g.add(p);
  const sm = { flatShading: false }, robe = mat('uc3KnRobe', '#2f7f92', { map: TEX.cloth, ...sm }), robeD = mat('uc3KnRobeD', '#1f5d6c', { map: TEX.cloth, ...sm }), sk = mat('uc3KnSkin', '#b87e56', { roughness: .65, ...sm }), hair = mat('uc3KnHair', '#2a1a12', sm),
    sash = mat('uc3KnSash', '#e6c15a', sm), dark = mat('uc3KnLid', '#3a2018', sm);
  for (const s of [-1, 1]) {
    uc2Taper(p, [s * .11, .075, .3], [s * .1, .065, -.3], .07, .045, sk); uc2Ball(p, .05, sk, s * .1, .06, -.38, .9, .75, 1.9);   // shins flat on the ground, bare feet behind
    uc2Taper(p, [s * .1, .27, -.17], [s * .125, .15, .31], .15, .12, robe, 16); }   // thighs folded forward over the shins, robe over the knees
  uc2Ball(p, .19, robe, 0, .28, -.17, 1.15, .95, 1.05, 20); uc2Ball(p, .15, robeD, 0, .2, .1, 1.1, .75, 1.5, 16);
  const t = new THREE.Group(); t.position.set(0, .3, -.15); t.rotation.x = .2; p.add(t);   // the trunk, leaning a little forward
  const b = new THREE.Group(); b.scale.z = .74; t.add(b);
  uc2Lathe(b, [[.205, -.04], [.19, .1], [.18, .2], [.2, .34], [.21, .44], [.17, .52], [.08, .57], [.06, .6]], robe, 0, 0, 0, 24); uc2Lathe(b, [[.198, .1], [.196, .13], [.192, .17]], sash, 0, 0, 0, 24);
  uc2Taper(t, [0, .55, 0], [0, .66, .03], .055, .05, sk);
  for (const s of [-1, 1]) { uc2Ball(t, .085, robe, s * .185, .47, 0); uc2Taper(t, [s * .19, .47, 0], [s * .2, .27, .17], .078, .07, robe); uc2Taper(t, [s * .2, .27, .17], [s * .035, .46, .33], .05, .034, sk);
    const h = uc2Ball(t, .05, sk, s * .017, .535, .355, .38, 1.55, .8, 12); h.rotation.x = -.1; }   // palms together, fingers up
  const h = new THREE.Group(); h.position.set(0, .76, .07); h.rotation.x = .42; t.add(h);   // the bowed head, eyes closed
  uc2Ball(h, .115, sk, 0, 0, 0, .92, 1.12, 1, 20); uc2Ball(h, .121, hair, 0, .03, -.025, 1, 1.02, 1, 18); uc2Taper(h, [0, .01, .108], [0, -.022, .135], .012, .018, sk, 8);
  for (const s of [-1, 1]) { uc2Taper(h, [s * .022, -.002, .112], [s * .06, .002, .096], .005, .004, dark, 6); uc2Taper(h, [s * .02, .032, .112], [s * .065, .034, .094], .008, .006, hair, 6); uc2Ball(h, .022, sk, s * .108, -.01, 0, .5, 1.2, .8, 8); }
  uc2Taper(h, [-.022, -.062, .102], [.022, -.062, .102], .005, .005, dark, 6);
  return y + 1.15 * sc;
}
function uc3PrayerAtRack(g, x, y, z) {
  if (typeof placePart === 'function') placePart(g, 'stall', ['Jemuran_low003', 'Fish_low002', 'Fish_low004', 'Fish_low014'], x, y, z, .6, Math.PI / 2);
  uc3Kneeler(g, x, y, z + .2, 1.15, .95);   // side-on, so the folded legs show; in front of the rack, clear of the fish
  return y + 1.35;
}

// ---- 4:4 "that I may make it clear": a tall standing mirror, spotless, with a bright clear sky in it and a glint of light ----
function uc3ClearMirror(g, x, y, z, ry = 0, s = 1) {
  const p = new THREE.Group(); p.position.set(x, y, z); p.rotation.y = ry; p.scale.setScalar(s); g.add(p);
  const gold = mat('uc3MirrorGold', '#cf9f3e', { metalness: .55, roughness: .32, flatShading: false }), wood = mat('uc3MirrorWood', '#5c3a22', { map: TEX.wood });
  const tex = upTex('uc3mirror', 256, 384, (c, w, h) => { const sk = c.createLinearGradient(0, 0, 0, h * .62); sk.addColorStop(0, '#5fa9dc'); sk.addColorStop(1, '#e4f5fb'); c.fillStyle = sk; c.fillRect(0, 0, w, h);
    c.fillStyle = '#ffffff'; for (const [cx, cy, r] of [[70, 120, 22], [98, 112, 28], [128, 122, 20], [185, 176, 14], [205, 172, 18]]) { c.beginPath(); c.ellipse(cx, cy, r * 1.3, r * .62, 0, 0, 6.3); c.fill(); }
    c.fillStyle = '#8fb27a'; c.beginPath(); c.moveTo(0, h * .64); c.quadraticCurveTo(w * .3, h * .54, w * .6, h * .63); c.quadraticCurveTo(w * .8, h * .57, w, h * .62); c.lineTo(w, h); c.lineTo(0, h); c.fill();
    const wa = c.createLinearGradient(0, h * .68, 0, h); wa.addColorStop(0, '#a9e0e6'); wa.addColorStop(1, '#3f9fb4'); c.fillStyle = wa; c.fillRect(0, h * .68, w, h);
    c.fillStyle = 'rgba(255,255,255,.42)'; for (const [a, b] of [[.12, .3], [.36, .42]]) { c.beginPath(); c.moveTo(w * (a + .42), 0); c.lineTo(w * (b + .42), 0); c.lineTo(w * (b - .3), h); c.lineTo(w * (a - .3), h); c.fill(); } });
  // the glass: an upright oval leaning back a little in its gold frame, hung between two posts
  const H = .56, W = .36, cy = .78, m = new THREE.Group(); m.position.set(0, cy, 0); m.rotation.x = -.1; p.add(m);
  const gl = add(new THREE.CircleGeometry(1, 48), new THREE.MeshBasicMaterial({ map: tex }), 0, 0, .02, m); gl.scale.set(W, H, 1);
  const bk = add(new THREE.CylinderGeometry(1, 1, .03, 40), wood, 0, 0, -.005, m); bk.rotation.x = Math.PI / 2; bk.scale.set(W, 1, H);
  { const pts = []; for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; pts.push(uc2V(Math.cos(a) * (W + .015), Math.sin(a) * (H + .015), .015)); } add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 72, .032, 8, true), gold, 0, 0, 0, m); }
  uc2Ball(m, .055, gold, 0, H + .06, .015); for (const e of [-1, 1]) uc2Ball(m, .034, gold, e * .07, H + .04, .015);
  for (const e of [-1, 1]) { cyl(.026, .032, 1.0, 10, wood, e * .45, .06, 0, p); uc2Ball(p, .045, gold, e * .45, 1.09, 0); uc2Taper(p, [e * .45, cy, 0], [e * .37, cy, 0], .018, .018, gold, 8);
    uc2Taper(p, [e * .45, .1, 0], [e * .45, .03, .24], .03, .026, wood, 8); uc2Taper(p, [e * .45, .1, 0], [e * .45, .03, -.24], .03, .026, wood, 8); }
  uc2Taper(p, [-.45, .14, 0], [.45, .14, 0], .02, .02, wood, 8);
  // a four-pointed glint that slowly twinkles
  const c = document.createElement('canvas'); c.width = c.height = 128; const k = c.getContext('2d'); k.translate(64, 64); k.fillStyle = '#fff'; for (let i = 0; i < 4; i++) { k.rotate(Math.PI / 2); k.beginPath(); k.moveTo(0, -62); k.quadraticCurveTo(5, -5, 62, 0); k.quadraticCurveTo(5, 5, 0, 0); k.fill(); }
  const st = new THREE.CanvasTexture(c), sp = [[.15, .28, .2], [-.17, -.2, .13]].map(([sx, sy, q], i) => { const o = new THREE.Sprite(new THREE.SpriteMaterial({ map: st, color: '#ffffff', transparent: true, depthWrite: false, fog: false })); o.position.set(sx, sy, .035); o.scale.setScalar(q); o.userData.dyn = 1; o.castShadow = false; m.add(o); UC2SOFT.add(o); return [o, q, i * 2]; });
  uc2SoftAO(); FIRES.push({ update: t => { for (const [o, q, ph] of sp) o.scale.setScalar(q * (.8 + .25 * Math.sin(t * 1.3 + ph))); } });
  return y + 1.45 * s;
}

// ---- 4:8 and 4:9 Tychicus and Onesimus, side by side with their arms linked. Each is its own object (one verse each); they are built to meet when
// both face UC3PAIR and Onesimus's spot is Tychicus's spot plus .66 m (times the room's "big" scale) along their shared shoulder line ----
const UC3PAIR = -.55;
function uc3Beard(p, m) { uc2Ball(p, .062, m, 0, 1.352, .098, 1.12, .95, .62, 14); for (const s of [-1, 1]) uc2Taper(p, [s * .078, 1.42, .05], [s * .045, 1.345, .1], .017, .026, m, 8); uc2Taper(p, [-.034, 1.385, .124], [.034, 1.385, .124], .011, .011, m, 6); }
// a linked arm, elbows hooked like two links of a chain: hand on his own hip, the elbow out in the open gap between the two men (they stand .66 m
// apart) and just through the crook of the partner's arm. s: the side the partner is on; front: this arm's upper half passes in front, its forearm
// behind (the partner's the other way round); long: a sleeve to the wrist, otherwise a short sleeve and a bare arm, so each arm can be followed
function uc3HookArm(p, s, sleeve, skin, front, long) {
  const zu = front ? .1 : .0, zf = front ? .0 : .1, S = [s * .165, 1.225, zu * .6], E = [s * .405, 1.0, .05], H = [s * .16, .885, front ? .08 : .17], at = (A, B, k) => A.map((q, i) => q + (B[i] - q) * k), fo = long ? sleeve : skin;
  const U = at(S, E, .6); U[2] = zu; const F = at(E, H, .4); F[2] = zf;
  uc2Taper(p, S, U, .06, .05, sleeve, 14); uc2Taper(p, U, E, long ? .05 : .042, long ? .047 : .042, fo, 14); uc2Taper(p, E, F, long ? .047 : .042, long ? .045 : .038, fo, 14); uc2Taper(p, F, H, long ? .045 : .038, long ? .04 : .03, fo, 14);
  const h = uc2Ball(p, .042, skin, s * .135, .875, front ? .125 : .185, 1.2, .8, .7); h.rotation.z = s * .4;
}
// a short cape hanging straight down the back, so nothing fills the gap between the two
function uc3BackCape(p, col) { const m = mat('uc3Cape' + col, col, { map: TEX.cloth, side: THREE.DoubleSide, flatShading: false }); const c = add(new THREE.CylinderGeometry(.17, .235, .82, 16, 1, true, Math.PI * .56, Math.PI * .88), m, 0, .87, -.01, p); c.scale.z = .75; for (const s of [-1, 1]) uc2Ball(p, .062, m, s * .12, 1.275, -.02, 1.2, .55, 1.2); }
function uc3Tychicus(g, x, y, z) {
  const p = new THREE.Group(); p.position.set(x, y, z); p.rotation.y = UC3PAIR; g.add(p);
  // right arm holds up the letter, left arm goes through Onesimus's arm and rests on it
  upPerson(p, '#4a6a8a', { hair: 2, skin: 2, fem: false, noArm: 1, wrists: () => [UPV(-.13, 1.12, .4), UPV(-1, -.5, -.2), [0, 1, 0]] });   // the linked arm is drawn by uc3HookArm
  uc3HookArm(p, 1, mat('uc3TySleeve', '#5580ab', { map: TEX.cloth, flatShading: false }), mat('skin2', '#d9a57c'), true, true); uc3BackCape(p, '#8a6a3a');
  uc3Beard(p, mat('uc3TyBeard', '#5a3a20', { roughness: .9, flatShading: false }));
  const L = new THREE.Group(); L.position.set(-.09, 1.1, .5); L.rotation.y = .15; p.add(L);
  box(.32, .22, .012, mat('uc2Letter', '#f2e6c8', { roughness: .9 }), 0, -.06, 0, L); const fl = box(.32, .012, .1, mat('uc2LetterFold', '#e2d2ae'), 0, .16, .03, L); fl.rotation.x = .9;
  const sh = new THREE.Shape(); sh.moveTo(0, -.045); sh.bezierCurveTo(-.02, -.025, -.055, -.005, -.055, .02); sh.bezierCurveTo(-.055, .045, -.02, .05, 0, .028); sh.bezierCurveTo(.02, .05, .055, .045, .055, .02); sh.bezierCurveTo(.055, -.005, .02, -.025, 0, -.045);
  const hm = add(new THREE.ExtrudeGeometry(sh, { depth: .012, bevelEnabled: true, bevelThickness: .006, bevelSize: .006, bevelSegments: 2 }), new THREE.MeshStandardMaterial({ color: '#b8141e', emissive: '#4a0408', emissiveIntensity: .5, roughness: .35 }), 0, .04, .008, L); hm.scale.set(1.15, 1.15, 1);
  uc2Glow(L, 0, .04, .05, .4, '#ff8090', .35);
  uc2Ball(L, .036, mat('skin2', '#d9a57c'), -.16, -.06, .012, .8, 1.2, .8); uc2Taper(L, [-.165, -.05, .02], [-.12, -.03, .03], .014, .012, mat('skin2', '#d9a57c'), 6);   // his hand and thumb on the edge of the letter
  box(.2, .19, .08, mat('uc2Satchel', '#6a4428'), -.24, .74, .04, p);   // the satchel at his free side
  uc2Limb(p, [-.4, 0, .02], [-.37, 1.75, 0], .022, mat('uc2Staff', '#8a6a42'));
  return y + 1.95;
}
function uc3Onesimus(g, x, y, z) {
  const p = new THREE.Group(); p.position.set(x, y, z); p.rotation.y = UC3PAIR; g.add(p);
  upPerson(p, '#8a6a43', { hair: 3, skin: 0, noArm: -1 });   // one step off the old tunic colour: upPerson hangs a belt pouch by colour, and it sat under his hand
  uc3HookArm(p, -1, mat('uc3OnSleeve', '#a98452', { map: TEX.cloth, flatShading: false }), mat('skin0', '#c08a62'), false, true); uc3BackCape(p, '#4a5a3a');
  add(new THREE.ConeGeometry(.26, .14, 16), mat('uc2Straw', '#d8b870'), 0, 1.565, 0, p);
  uc2Taper(p, [-.024, 1.372, .135], [.024, 1.372, .135], .007, .007, mat('uc3Mouth', '#3c100e'), 6);
  // "#One" across his chest (One-simus): cream letters on a curved patch that follows the tunic
  const tex = upTex('uc3one', 512, 256, (c, w, h) => { c.clearRect(0, 0, w, h); c.font = 'bold 170px Georgia, serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.strokeStyle = '#3a2414'; c.lineWidth = 16; c.strokeText('#One', w / 2, h / 2 + 6, w - 30); c.fillStyle = '#fff3d2'; c.fillText('#One', w / 2, h / 2 + 6, w - 30); });
  const a = .98, sh = add(new THREE.CylinderGeometry(1, 1, .165, 20, 1, true, -a + .06, a * 2), new THREE.MeshStandardMaterial({ map: tex, transparent: true, alphaTest: .35, roughness: .8, emissive: '#fff3d2', emissiveMap: tex, emissiveIntensity: .25 }), 0, 1.175, 0, p); sh.scale.set(.196, 1, .128); sh.castShadow = false;
  return y + 1.95;
}

// ---- 1:13 "delivered us from the domain of darkness and transferred us to the kingdom": a small bright castle floating in the air, and dark
// smoke that billows from a lamp to the foot of it ----
function uc3Castle(g, x, y, z, ry = 0, sc = 1) {
  const G = new THREE.Group(); G.position.set(x, y, z); G.userData.dyn = 1; g.add(G); const p = new THREE.Group(); p.rotation.y = ry; p.scale.setScalar(sc); G.add(p);
  const sm = { flatShading: false }, wall = mat('uc3CaWall', '#f4e6c2', { roughness: .8, emissive: '#c89040', emissiveIntensity: .28 }), wallD = mat('uc3CaWallD', '#dcc48e', { roughness: .85, emissive: '#a06a28', emissiveIntensity: .22 }), gold = mat('uc3CaGold', '#e8b63c', { metalness: .45, roughness: .35, emissive: '#a86a10', emissiveIntensity: .35, ...sm }),
    lit = new THREE.MeshBasicMaterial({ color: '#ffd873' }), dark = mat('uc3CaGate', '#5a3414', { roughness: .8 }), rock = mat('uc3CaRock', '#8d7f6c', { roughness: .95 }), grass = mat('uc3CaGrass', '#7fa348', { roughness: .95 }), flag = mat('uc3CaFlag', '#b3202c', { side: THREE.DoubleSide, emissive: '#5a0a10', emissiveIntensity: .4 });
  const rnd = upRng(113);
  // the piece of ground it floats on: grass on top, broken rock tapering below
  cyl(.92, .86, .09, 14, grass, 0, -.09, 0, p);
  { const q = add(new THREE.ConeGeometry(.86, .62, 11, 3), rock, 0, -.4, 0, p); q.rotation.x = Math.PI; const a = q.geometry.attributes.position; for (let i = 0; i < a.count; i++) { const h = a.getY(i); if (h > -.3 && h < .3) { const k = 1 + .16 * Math.sin(i * 2.7); a.setX(i, a.getX(i) * k); a.setZ(i, a.getZ(i) * k); } } q.geometry.computeVertexNormals(); }
  const crown = (r, n, y0, cx, cz, m = wall) => { for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, b = box(r * .5, .1, .07, m, cx + Math.sin(a) * r, y0, cz + Math.cos(a) * r, p); b.rotation.y = a; } };
  const tower = (cx, cz, r, h) => { cyl(r, r * 1.08, h, 14, wall, cx, 0, cz, p); cyl(r * 1.24, r * 1.02, .09, 14, wallD, cx, h - .06, cz, p); cyl(r * 1.24, r * 1.24, .05, 14, wall, cx, h + .03, cz, p); crown(r * 1.12, 7, h + .08, cx, cz); };
  // four corner towers, curtain walls with battlements between them, a taller keep behind
  for (const [cx, cz] of [[-.55, .45], [.55, .45], [-.55, -.45], [.55, -.45]]) { tower(cx, cz, .17, .78); for (const [wy, s] of [[.52, 1]]) { box(.05, .13, .02, lit, cx, wy, cz + .172 * Math.sign(cz || 1), p); } }
  for (const s of [-1, 1]) { box(1.0, .5, .12, wall, 0, 0, s * .45, p); box(.12, .5, .8, wall, s * .55, 0, 0, p); for (let i = 0; i < 5; i++) { box(.09, .09, .12, wall, -.32 + i * .16, .5, s * .45, p); box(.12, .09, .09, wall, s * .55, .5, -.24 + i * .12, p); } }
  box(.52, 1.02, .46, wall, 0, 0, -.1, p); box(.6, .07, .54, wallD, 0, 1.0, -.1, p); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { box(.09, .1, .07, wall, -.24 + i * .16, 1.07, -.1 + s * .235, p); if (i % 3) box(.07, .1, .09, wall, s * .265, 1.07, -.26 + i * .16 - .08, p); }
  for (const wx of [-.13, .13]) { box(.075, .17, .02, lit, wx, .7, .135, p); const t = add(new THREE.CircleGeometry(.0375, 10), lit, wx, .87, .146, p); t.renderOrder = 1; }
  // the gate: an arch of gold round dark wooden doors, light showing between them
  { const sh = new THREE.Shape(); sh.moveTo(-.13, 0); sh.lineTo(-.13, .22); sh.absarc(0, .22, .13, Math.PI, 0, true); sh.lineTo(.13, 0); const d = add(new THREE.ExtrudeGeometry(sh, { depth: .03, bevelEnabled: false, curveSegments: 12 }), dark, 0, 0, .5, p); d.castShadow = false; box(.025, .33, .01, lit, 0, 0, .532, p);
    const ar = add(new THREE.TorusGeometry(.15, .028, 6, 18, Math.PI), gold, 0, .22, .52, p); for (const s of [-1, 1]) box(.05, .22, .05, gold, s * .15, 0, .52, p); }
  // the king's banner over the keep, with a gold crown on the pole
  cyl(.014, .014, .62, 8, gold, 0, 1.06, -.1, p); { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(.4, -.06); sh.lineTo(.3, -.13); sh.lineTo(.4, -.21); sh.lineTo(0, -.24); add(new THREE.ShapeGeometry(sh), flag, .012, 1.62, -.1, p); }
  uc2Ball(p, .035, gold, 0, 1.7, -.1);
  uc2Glow(G, 0, .5 * sc, -.7 * sc, 3.1 * sc, '#ffdc80', .5);
  const y0 = y; FIRES.push({ update: t => { G.position.y = y0 + Math.sin(t * .7) * .06; } });
  p.traverse(q => { q.userData.dyn = 1; }); return y + 1.75 * sc;
}

// dark billows of smoke along a curve through pts (world or group metres): they leave small at the first point, swell, roll and gather at the last
function uc3DarkSmoke(g, pts, o = {}) {
  const n = o.n ?? 30, size = o.size ?? 1.25, speed = o.speed ?? .045, rnd = upRng(o.seed ?? 1312), cv = new THREE.CatmullRomCurve3(pts.map(q => uc2V(...q)));
  const texs = [0, 1, 2].map(k => { const c = document.createElement('canvas'); c.width = c.height = 128; const q = c.getContext('2d'), r = upRng(77 + k * 31);
    for (let i = 0; i < 30; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * 32, cx = 64 + Math.cos(a) * d, cy = 64 + Math.sin(a) * d, R0 = 16 + r() * 15, hi = q.createRadialGradient(cx - R0 * .25, cy - R0 * .35, 0, cx, cy, R0), v = 72 + (r() * 30 | 0) - (cy - 64) * .7;
      const V = k => `${v * k | 0},${v * k * .96 | 0},${v * k * 1.04 | 0}`; hi.addColorStop(0, `rgba(${V(1.15)},.5)`); hi.addColorStop(.6, `rgba(${V(.75)},.34)`); hi.addColorStop(1, `rgba(${V(.55)},0)`); q.fillStyle = hi; q.beginPath(); q.arc(cx, cy, R0, 0, 6.3); q.fill(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; });
  const P = []; for (let i = 0; i < n; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: texs[i % 3], color: '#8c8792', transparent: true, depthWrite: false, fog: true })); s.userData.dyn = 1; s.castShadow = false; s.renderOrder = 2; g.add(s); UC2SOFT.add(s); P.push([s, i / n, rnd() * 6.283, (rnd() - .5) * 2, (rnd() - .5) * 2, rnd() > .5 ? 1 : -1]); }
  const v = uc2V(0, 0, 0), step = t => { for (const [s, ph, a, dx, dy, dir] of P) { const u = (ph + t * speed) % 1, w = .12 + .88 * Math.pow(u, .75); cv.getPoint(u, v); const j = .24 * size * w;
    s.position.set(v.x + dx * j + Math.sin(t * .5 + a) * .05, v.y + dy * j + Math.sin(t * .4 + a * 2) * .06, v.z + dx * dy * j); s.scale.setScalar(size * w * (.85 + .2 * Math.sin(a))); s.material.rotation = a + dir * t * .12; s.material.opacity = .92 * Math.min(1, u * 14) * Math.min(1, (1 - u) * 4); } };
  uc2SoftAO(); step(0); FIRES.push({ update: step }); return P.length;
}
function uc3SmokeToKingdom(g, x, y, z) {
  oilLampStand(g, x + 1.1, y, z, Math.PI); uc3DarkSmoke(g, [[x + .24, y + 1.85, z], [x + .15, y + 2.3, z + .05], [x - .3, y + 2.65, z], [x - .8, y + 2.95, z]], { size: 1.0, n: 26 }); uc3Castle(g, x - .75, y + 3.3, z, .35, .8); return y + 2.1;
}

{ const T = (id, label, tags, kind, fn) => defObject(id, fn, { label, origin: 'colossae ' + tags[0], tags: tags.slice(1), kind });
  T('mean-master', 'Mean-looking rich master, scowling and pointing an order', ['4.1', 'man', 'master', 'mean', 'rich'], 'person', (g, x, y, z) => uc3MeanMaster(g, x, y, z));
  T('foreman-hat', 'Yellow foreman hard hat', ['4.1', 'hat', 'foreman', 'work', 'master'], 'object', (g, x, y, z) => { uc3HardHat(g, x, y + .03, z, 1.3); return y + .45; });
  T('foreman-hat-glory', 'Foreman hat floating in the air, glory shining down from it', ['4.1', 'hat', 'foreman', 'glory', 'heaven', 'light', 'master'], 'object', (g, x, y, z) => uc3HatGlory(g, x, y, z));
  T('boat-servant-master', 'Servant in a boat, a mean master giving orders, the Master in heaven’s hat above them', ['4.1', 'boat', 'servant', 'master', 'heaven', 'river'], 'object', uc3BoatServantMaster);
  T('praying-by-fish-rack', 'Person kneeling in prayer by a rack of drying fish', ['4.2', 'man', 'prayer', 'fish', 'river'], 'person', uc3PrayerAtRack);
  T('kneeling-in-prayer', 'Person kneeling low in prayer, head bowed, palms together', ['4.2', 'prayer', 'person', 'kneel'], 'person', (g, x, y, z) => uc3Kneeler(g, x, y, z));
  T('clear-mirror', 'Spotless standing mirror with a clear sky in it', ['4.4', 'mirror', 'clear', 'house'], 'object', (g, x, y, z) => uc3ClearMirror(g, x + .12, y, z, 0, .8));
  T('messenger-arm-linked', 'Tychicus: bearded messenger with a heart-sealed letter, his arm linked with the man beside him', ['4.8', 'man', 'messenger', 'letter', 'love', 'river'], 'person', uc3Tychicus);
  T('onesimus-one', 'Onesimus: old man in a straw hat with "#One" on his tunic, his arm crooked to link', ['4.9', 'man', 'onesimus', 'river'], 'person', uc3Onesimus);
  T('floating-castle', 'Small golden castle floating in the air: the kingdom', ['1.13', 'castle', 'kingdom', 'heaven', 'light'], 'object', (g, x, y, z) => { uc3Castle(g, x, y + 1.1, z, .35); return y + 2.9; });
  T('smoke-to-kingdom', 'Dark smoke billowing from a lamp up to a bright floating castle', ['1.13', 'castle', 'kingdom', 'darkness', 'smoke', 'lamp'], 'object', uc3SmokeToKingdom); }
