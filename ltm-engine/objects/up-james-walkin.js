// ---------- UP-JAMES-WALKIN: walk-in versions of James's Tower of the Winds and the Tholos (owner, 2026-12-10) ----------
// "make the tower big enough that it still moves forward, but instead you kind of walk into the tower and those objects are inside of it.
//  The same thing with the dome: move the dome forward and make it walkable on the inside."
// Each is a hollow building about 10 m across with a doorway facing the square; a room's five objects stand inside, and you stop just inside the door.
// Walls are thin boxes (the collision grid draws them as lines), so the inside stays walkable; roofs and domes are double-sided so they read from inside.
// Loaded after obj:up-james-civic (uses jcWall). Every identifier starts with jw. No R(), no random calls at all: the town layout never moves.
// The older solid buildings (towerOfTheWinds, tholos in james-shared.js) stay in the library.

const jwM = {
  tower: () => mat('towerM', '#efe2c8'), towerIn: () => mat('jwTowerIn', '#ead9b8'), frieze: () => mat('jwFrieze', '#d9c39c'),
  roofIn: () => mat('jwRoofIn', '#c7a97c', { side: THREE.DoubleSide, emissive: '#3c2c1a', emissiveIntensity: .5 }), domeIn: () => mat('jwDomeIn', '#ead8b4', { side: THREE.DoubleSide, emissive: '#4a3a24', emissiveIntensity: .55 }),
  open: () => mat('jwOpenRing', '#e9dfcc', { side: THREE.DoubleSide }),
  band: () => mat('jcRed', '#a3402e'), plaster: () => mat('jcPlaster', '#eadbbd'),
};
// the sundial face (same drawing as the solid tower's)
function jwSundialTex() { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); x.fillStyle = '#e8dcc4'; x.fillRect(0, 0, 128, 128); x.strokeStyle = '#6a5a48'; x.lineWidth = 3;
  for (let k = 0; k <= 8; k++) { const a = Math.PI * (k / 8); x.beginPath(); x.moveTo(64, 30); x.lineTo(64 - Math.cos(a) * 60, 30 + Math.sin(a) * 60); x.stroke(); } x.beginPath(); x.arc(64, 30, 58, 0, Math.PI); x.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
// one ring of wall: n flat faces of inradius r round the group's origin, the face at angle 0 (+x, towards the square) holding a doorway dw wide and dh high
function jwRing(g, n, r, h, t, m, dw, dh) {
  const half = r * Math.tan(Math.PI / n) + t * .45;
  for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2, cx = Math.cos(a) * r, cz = Math.sin(a) * r, tx = -Math.sin(a), tz = Math.cos(a);
    const seg = (s0, s1, y0, hh) => jcWall(g, cx + tx * s0, cz + tz * s0, cx + tx * s1, cz + tz * s1, y0, hh, t, m);
    if (k === 0) { seg(-half, -dw / 2, 0, h); seg(dw / 2, half, 0, h); const l = seg(-dw / 2, dw / 2, dh, h - dh); l.userData.nocol = 1; }
    else seg(-half, half, 0, h); } }

// The Tower of the Winds, walk-in: an octagon of pale marble, 10 m across inside, 8 m high, with a pointed roof, a sundial over the door
// and the eight wind gods in a frieze inside and out. Returns the group; (tx, tz) is the centre of the floor, the door faces +x.
function jwTowerHall(tx, tz, o = {}) {
  const R = o.r || 5, H = o.h || 8, n = 8, y = heightAt(tx, tz), g = new THREE.Group(); g.position.set(tx, y, tz); g.rotation.y = o.rot || 0; scene.add(g);
  const out = R / Math.cos(Math.PI / n) + .35;
  jwRing(g, n, R, H, .6, jwM.tower(), 2.6, 3.6);
  // base course and cornice outside, a band and frieze inside
  { const c = add(new THREE.CylinderGeometry(out + .15, out + .15, .7, n, 1, true), jwM.open(), 0, H + .25, 0, g); c.rotation.y = Math.PI / n; c.userData.nocol = 1; }
  for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
    // wind god reliefs: a winged figure on every face, outside (high) and inside (above the door height)
    for (const [rr, yy, s] of [[R + .33, H - 1.35, 1], [R - .33, H - 2.4, .9]]) {
      const w = box(1.3 * s, .55 * s, .14, 'marble', ca * rr, yy, sa * rr, g); w.rotation.y = -a + Math.PI / 2; w.userData.nocol = 1;
      const bd = box(.34 * s, .8 * s, .16, 'stoneDk', ca * (rr + (rr > R ? .03 : -.03)), yy - .15, sa * (rr + (rr > R ? .03 : -.03)), g); bd.rotation.y = -a + Math.PI / 2; bd.userData.nocol = 1; } }
  // inside: a red band at eye height and a plain frieze course under the roof
  for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2, half = R * Math.tan(Math.PI / n);
    const cx = Math.cos(a) * (R - .31), cz = Math.sin(a) * (R - .31), tx2 = -Math.sin(a), tz2 = Math.cos(a);
    const pieces = k === 0 ? [[-half, -1.3], [1.3, half]] : [[-half, half]];
    for (const [s0, s1] of pieces) { const b = jcWall(g, cx + tx2 * s0, cz + tz2 * s0, cx + tx2 * s1, cz + tz2 * s1, 1.0, .22, .04, jwM.band()); b.userData.nocol = 1; }
    const f = jcWall(g, cx + tx2 * -half, cz + tz2 * -half, cx + tx2 * half, cz + tz2 * half, H - 1.0, .5, .05, jwM.frieze()); f.userData.nocol = 1; }
  // the roof: a low pyramid of eight faces, seen from inside too, with a finial
  const rf = add(new THREE.ConeGeometry(out + .3, 2.2, n, 1, true), jwM.roofIn(), 0, H + 1.1, 0, g); rf.rotation.y = Math.PI / n; rf.userData.nocol = 1;
  cyl(.14, .22, .7, 6, 'marble', 0, H + 2.1, 0, g).userData.nocol = 1;
  // the sundial over the door, outside
  const d = add(new THREE.PlaneGeometry(1.9, 1.9), new THREE.MeshStandardMaterial({ map: jwSundialTex(), roughness: .9 }), R + .32, 5.4, 0, g); d.rotation.y = Math.PI / 2; d.userData.nocol = 1;
  // door frame
  for (const s of [-1, 1]) box(.3, 3.7, .3, 'marble', R + .25, 0, s * 1.42, g).userData.nocol = 1;
  box(.4, .35, 3.3, 'marble', R + .27, 3.6, 0, g).userData.nocol = 1;
  // a warm light inside so the room reads under the roof
  const pl = new THREE.PointLight('#ffd9a8', o.light ?? 16, 13, 1.2); pl.position.set(-.5, H - 2.6, 0); g.add(pl);
  return g; }

// The Tholos, walk-in: a round hall, 10 m across inside, ringed by columns, under a dome; the door faces +x. Returns the group.
function jwDomeHall(tx, tz, o = {}) {
  const R = o.r || 5, H = o.h || 4.8, n = 20, y = heightAt(tx, tz), g = new THREE.Group(); g.position.set(tx, y, tz); g.rotation.y = o.rot || 0; scene.add(g);
  jwRing(g, n, R, H, .55, 'wall', 2.6, 3.4);
  // a low step and a ring of columns outside, a gap left before the door
  { const st = add(new THREE.CylinderGeometry(R + 1.35, R + 1.45, .3, 32, 1, true), jwM.open(), 0, .07, 0, g); st.userData.nocol = 1;
    const top = new THREE.Mesh(new THREE.RingGeometry(R + .25, R + 1.35, 32), jwM.open()); top.rotation.x = -Math.PI / 2; top.position.y = .22; g.add(top); top.userData.nocol = 1; }
  const nc = 16; for (let i = 0; i < nc; i++) { const a = (i + .5) / nc * Math.PI * 2; if (Math.cos(a) > .9) continue;
    cyl(.26, .3, H - .15, 10, 'marble', Math.cos(a) * (R + .95), .2, Math.sin(a) * (R + .95), g); }
  { const ent = add(new THREE.CylinderGeometry(R + 1.3, R + 1.3, .55, 32, 1, true), jwM.open(), 0, H + .27, 0, g); ent.userData.nocol = 1;
    const lid = new THREE.Mesh(new THREE.RingGeometry(R - .1, R + 1.3, 32), jwM.domeIn()); lid.rotation.x = Math.PI / 2; lid.position.y = H + .54; g.add(lid); lid.userData.nocol = 1; }
  // inside: plaster with a red dado band and a cornice ring
  for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2, half = R * Math.tan(Math.PI / n) + .02; if (k === 0) continue;
    const cx = Math.cos(a) * (R - .29), cz = Math.sin(a) * (R - .29), tx2 = -Math.sin(a), tz2 = Math.cos(a);
    const b = jcWall(g, cx - tx2 * half, cz - tz2 * half, cx + tx2 * half, cz + tz2 * half, .9, .26, .04, jwM.band()); b.userData.nocol = 1; }
  { const cor = add(new THREE.CylinderGeometry(R - .1, R - .1, .35, 32, 1, true), mat('jwCornice', '#e3d2b0', { side: THREE.DoubleSide }), 0, H - .17, 0, g); cor.userData.nocol = 1; }
  // the dome, seen from inside too, with an open eye of light at the top and a lantern over it
  const dm = add(new THREE.SphereGeometry(R + .4, 24, 8, 0, Math.PI * 2, .17, Math.PI / 2 - .17), jwM.domeIn(), 0, H + .5, 0, g); dm.userData.nocol = 1;
  { const oc = new THREE.Mesh(new THREE.RingGeometry(.9, 1.0, 20), mat('marble', '#efe7d8')); oc.rotation.x = Math.PI / 2; oc.position.set(0, H + .5 + (R + .4) * Math.cos(.17) - .02, 0); g.add(oc); oc.userData.nocol = 1; }
  // door frame
  for (const s of [-1, 1]) box(.3, 3.5, .3, 'marble', R + .22, 0, s * 1.42, g).userData.nocol = 1;
  box(.4, .35, 3.3, 'marble', R + .24, 3.4, 0, g).userData.nocol = 1;
  const pl = new THREE.PointLight('#ffe0b0', o.light ?? 14, 13, 1.2); pl.position.set(-.5, H + .6, 0); g.add(pl);
  return g; }

defObject('tower-of-the-winds-walkin', (g, x, y, z) => viaScene(g, x, y, z, () => jwTowerHall(0, 0)), { label: 'Tower of the Winds you can walk into: octagonal marble hall, wind-god frieze, sundial over the door', origin: 'james 1', tags: ['tower', 'winds', 'building', 'interior'], kind: 'structure' });
defObject('tholos-walkin', (g, x, y, z) => viaScene(g, x, y, z, () => jwDomeHall(0, 0)), { label: 'Round domed hall (tholos) you can walk into, ringed by columns', origin: 'james 1', tags: ['tholos', 'dome', 'building', 'interior'], kind: 'structure' });
