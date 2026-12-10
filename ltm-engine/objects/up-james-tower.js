// ---------- UP-JAMES-TOWER: owner's object ideas for James 1 (2026-12-10), see james-ltm/PLAN.md N ----------
// Objects for the Tower of the Winds and the Tholos halls (about 5.5 m of headroom). Every identifier starts with jt. Never calls R() or rnd(): variety comes from upRng(seed).
const jtM = (k, c, o) => mat('jt' + k, c, o);
const jtV = (x, y, z) => new THREE.Vector3(x, y, z);
const jtSm = { flatShading: false };
const jtLimb = (g, a, b, r, m) => { const A = jtV(...a), B = jtV(...b), d = B.clone().sub(A), L = d.length();
  const q = add(new THREE.CapsuleGeometry(r, Math.max(L - r * 2, .001), 4, 8), m, (A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2, g); q.quaternion.setFromUnitVectors(jtV(0, 1, 0), d.normalize()); return q; };
const jtBall = (g, r, m, x, y, z, sx = 1, sy = 1, sz = 1, seg = 10) => { const b = add(new THREE.SphereGeometry(r, seg, Math.max(6, seg * .7 | 0)), m, x, y, z, g); b.scale.set(sx, sy, sz); return b; };
const jtLathe = (g, pts, m, x, y, z, seg = 14) => add(new THREE.LatheGeometry(pts.map(([r, h]) => new THREE.Vector2(r, h)), seg), m, x, y, z, g);
// glows and shafts stay out of the collision grid and the ambient-occlusion pass
const jtSoft = o => { o.userData.nocol = 1; 
  o.castShadow = false; o.receiveShadow = false; if (typeof UFX !== 'undefined' && typeof ufxSoftAO === 'function') { ufxSoftAO(); UFX.soft.add(o); } return o; };
const jtRad = () => upTex('jtRad', 128, 128, c => { const gr = c.createRadialGradient(64, 64, 0, 64, 64, 62); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.5, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gr; c.fillRect(0, 0, 128, 128); });
const jtDisc = (g, r, x, y, z, color, op, additive) => { const m = new THREE.MeshBasicMaterial({ map: jtRad(), color, transparent: true, opacity: op, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending, fog: false });
  return jtSoft(add(new THREE.CircleGeometry(r, 28).rotateX(-Math.PI / 2), m, x, y, z, g)); };
// a soft shaft of light: three nested open frusta fading from the top (iTop) to the bottom (iBot); returns the group
function jtBeam(g, x, y0, z, rTop, rBot, h, rgb, iTop, iBot, layers = [[1, 1], [.68, 1], [.4, 1]]) {
  const G = new THREE.Group(); G.position.set(x, y0, z); g.add(G);
  layers.forEach(([s, w]) => { const geo = new THREE.CylinderGeometry(rTop * s, rBot * s, h, 24, 8, true), p = geo.attributes.position, col = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) { const t = Math.min(1, Math.max(0, (p.getY(i) + h / 2) / h)), k = (iBot + (iTop - iBot) * Math.pow(t, 1.3)) * w * .5; col.set([rgb[0] * k, rgb[1] * k, rgb[2] * k], i * 3); }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const m = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
    jtSoft(add(geo, m, 0, h / 2, 0, G)); });
  return G; }

// ---------------- 1:11 the scorched sundial with a sunbeam from the ceiling and a wilted flower ----------------
// A waist-high stone pedestal carrying a big round dial tilted towards the viewer: hour lines, a bronze triangular gnomon and its shadow line.
function jtSundial(g, x, y, z) {
  const pl = jtM('sunP', '#e8dabb', { roughness: .85 }), pd = jtM('sunPd', '#cdbb94', { roughness: .9 }), face = jtM('sunFace', '#efe3c4', { roughness: .8 }), scorch = jtM('sunScorch', '#a88a5c', { roughness: .9 }),
    ink = jtM('sunLine', '#4a3626'), bronze = jtM('gnomB', '#c08a40', { ...jtSm, metalness: .15, roughness: .5 }), shade = jtM('sunShade', '#5a4a3a', { roughness: 1 });
  cyl(.3, .34, .08, 10, pd, x, y, z, g); cyl(.25, .28, .06, 10, pl, x, y + .08, z, g);   // stepped base
  cyl(.12, .16, .62, 10, pl, x, y + .14, z, g);                                         // column
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + .31; box(.02, .58, .02, pd, x + Math.cos(a) * .135, y + .16, z + Math.sin(a) * .135, g).rotation.y = -a; }   // flutes
  cyl(.2, .12, .08, 10, pl, x, y + .76, z, g); cyl(.22, .22, .04, 10, pd, x, y + .84, z, g);   // capital
  // the dial: a thick round stone plate tilted so its face looks at the viewer
  const D = new THREE.Group(); D.position.set(x, y + .9, z + .02); D.rotation.x = .62; g.add(D);
  cyl(.2, .22, .08, 10, pd, 0, -.1, 0, D);   // seat under the plate
  cyl(.44, .44, .06, 28, face, 0, -.03, 0, D);
  add(new THREE.TorusGeometry(.44, .022, 5, 32), scorch, 0, .03, 0, D).rotation.x = Math.PI / 2;   // a darker, scorched rim
  add(new THREE.RingGeometry(.33, .345, 32).rotateX(-Math.PI / 2), ink, 0, .032, 0, D);           // the hour circle
  // hour lines fan out from the gnomon's root over the half nearest the viewer
  for (let k = 0; k <= 12; k++) { const a = k / 12 * Math.PI, l = k % 3 ? .3 : .36, w = k % 3 ? .012 : .02, cx = Math.cos(a), cz = Math.sin(a);
    const ln = box(w, .006, l - .06, ink, cx * (.06 + (l - .06) / 2), .03, cz * (.06 + (l - .06) / 2), D); ln.rotation.y = Math.PI / 2 - a;
    if (k % 3 === 0) jtBall(D, .022, ink, cx * .4, .032, cz * .4, 1, .3, 1, 6); }
  // the gnomon: a bronze right triangle standing across the dial (seen side-on from the front)
  const sh = new THREE.Shape(); sh.moveTo(-.34, 0); sh.lineTo(.26, 0); sh.lineTo(.26, .3); sh.lineTo(.2, .3); sh.closePath();
  const gn = add(new THREE.ExtrudeGeometry(sh, { depth: .035, bevelEnabled: false }), bronze, 0, .03, -.0175, D);
  box(.62, .02, .05, bronze, -.04, .03, 0, D);   // its foot
  // the gnomon's shadow line, thrown across the dial towards the viewer
  const sl = add(new THREE.PlaneGeometry(.05, .34).rotateX(-Math.PI / 2), shade, 0, .034, 0, D); sl.geometry.translate(0, 0, .17); sl.rotation.y = -.75; sl.material.transparent = true; sl.material.opacity = .75;
  // scorch marks on the dial face
  for (const [a, r, s] of [[-.6, .2, .09], [2.4, .25, .07], [3.6, .3, .06]]) { const m = add(new THREE.CircleGeometry(s, 8).rotateX(-Math.PI / 2), jtM('sunBurn', '#b49a6c', { transparent: true, opacity: .55 }), Math.cos(a) * r, .031, Math.sin(a) * r, D); m.userData.nocol = 1; }
  // a few short dry tufts at the foot (small: the dial is the subject)
  const gs = jtM('grassD', '#b89a4a'), r = upRng(1101);
  for (let i = 0; i < 9; i++) { const a = -2.6 + i * .5 + (r() - .5) * .2, rr = .32 + r() * .08, h = .08 + r() * .07;
    add(new THREE.ConeGeometry(.018, h, 3), gs, x + Math.cos(a) * rr, y + h / 2, z + Math.sin(a) * rr, g).rotation.set(Math.sin(a) * .35, 0, -Math.cos(a) * .35); }
  return { top: y + 1.28, D }; }
// a wilted flower about 0.5 m tall: the stem rises then bends right over; the faded head hangs face-down towards the viewer; two fallen petals
function jtWiltedFlower(g, x, y, z) {
  const stem = jtM('wiltStem', '#7a8a3a', jtSm), dry = jtM('wiltPetal', '#dcb040', { ...jtSm, side: THREE.DoubleSide }), dry2 = jtM('wiltPetal2', '#a8743a', { ...jtSm, side: THREE.DoubleSide }), core = jtM('wiltCore', '#4a3018', jtSm), lfM = jtM('wiltLeaf', '#8a8a3c', { ...jtSm, side: THREE.DoubleSide });
  const pts = [[0, 0, 0], [0, .22, 0], [.01, .4, .01], [.06, .5, .05], [.14, .5, .1], [.18, .42, .14]].map(p => jtV(x + p[0], y + p[1], z + p[2]));
  add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 18, .016, 6), stem, 0, 0, 0, g);
  for (const [s, hgt] of [[1, .14], [-1, .24]]) { const lf = add(new THREE.SphereGeometry(.06, 6, 4), lfM, x + s * .06, y + hgt - .04, z, g); lf.scale.set(1.3, .35, .5); lf.rotation.z = -s * .7; }   // limp leaves
  // the head: hangs from the stem end, face pointing down and towards the viewer
  const head = new THREE.Group(); head.position.set(x + .19, y + .38, z + .15); head.quaternion.setFromUnitVectors(jtV(0, 1, 0), jtV(.15, -.75, .65).normalize()); g.add(head);
  add(new THREE.CylinderGeometry(.045, .03, .05, 10), jtM('wiltCalyx', '#6e7a34', jtSm), 0, -.03, 0, head);
  add(new THREE.CylinderGeometry(.05, .052, .03, 10), core, 0, .005, 0, head);
  for (let i = 0; i < 11; i++) { const a = i / 11 * Math.PI * 2, pv = new THREE.Group(), φ = Math.PI / 2 + .45 + (i % 3) * .2; pv.rotation.y = a; head.add(pv);
    const p = add(new THREE.SphereGeometry(.07, 6, 4), i % 3 === 1 ? dry2 : dry, .05 + .07 * Math.sin(φ), .07 * Math.cos(φ), 0, pv); p.scale.set(1, .22, .45); p.rotation.z = -φ + Math.PI / 2; }
  // fallen petals on the floor
  for (const [dx, dz, ry, m] of [[.05, .2, .6, dry], [.25, .12, 2.1, dry2], [-.08, .1, 1.2, dry]]) { const p = add(new THREE.SphereGeometry(.045, 6, 4), m, x + dx, y + .008, z + dz, g); p.scale.set(1, .15, .5); p.rotation.y = ry; } }
defObject('sundial-sunbeam', (g, x, y, z) => {
  const { top, D } = jtSundial(g, x, y, z), FL = new THREE.Group(); FL.position.set(x + .3, y, z + .38); FL.scale.setScalar(1.15); g.add(FL);
  // a slim, faint shaft from high above, landing on the dial face
  jtBeam(g, x, y + .95, z + .05, .1, .28, 3.2, [1, .82, .5], .002, .026, [[1, 1], [.6, 1]]);
  jtDisc(D, .4, 0, .045, 0, '#fff0b8', .35, true);
  jtDisc(g, .55, x, y + .012, z + .15, '#ffd27a', .18, true);
  jtWiltedFlower(FL, 0, 0, 0);
  const r = upRng(1102), motes = [];
  for (let i = 0; i < 12; i++) { const m = add(new THREE.OctahedronGeometry(.015 + r() * .01, 0), new THREE.MeshBasicMaterial({ color: '#fff0c0', transparent: true, opacity: .7, fog: false }), x, y, z, g); jtSoft(m).userData.dyn = 1; motes.push({ m, ph: r(), a: r() * 6.3, rr: r(), sp: .015 + r() * .02 }); }
  FIRES.push({ update(t) { for (const o of motes) { const ph = (o.ph + t * o.sp) % 1, h = 4.0 - ph * 2.9, w = (.1 + .18 * (1 - (h - 1) / 3.2)) * o.rr, a = o.a + t * .15;
    o.m.position.set(x + Math.cos(a) * w, y + h, z + .05 + Math.sin(a) * w * .8); o.m.rotation.y = t + o.a; } } });
  return top; }, { label: 'Scorched sundial lit by a sunbeam from the ceiling, wilted flower at its foot', origin: 'james 1:11', tags: ['sun', 'light', 'stone', 'plants', 'tower'], kind: 'object' });

// ---------------- 1:12 a man straining under a huge, heavy crown ----------------
defObject('crown-bearer-straining', (g, x, y, z) => {
  const sk = jtM('skinB', '#c08a62', { ...jtSm, roughness: .7 }), tn = jtM('tunicB', '#5f7f8f', { ...jtSm, map: TEX.cloth }), tnD = jtM('tunicBd', '#3f5a68', { ...jtSm, map: TEX.cloth }),
    hair = jtM('hairB', '#2c1e14', jtSm), leather = jtM('leatherB', '#5a3a22'), dark = jtM('eyeB', '#1c1410'), gold = jtM('crownGold', '#e8b93a', { ...jtSm, metalness: .6, roughness: .32 }),
    leaf = jtM('crownLeaf', '#d9a52a', { ...jtSm, metalness: .55, roughness: .4 });
  const P = (a, b, c) => [x + a, y + b, z + c];
  for (const s of [-1, 1]) {   // legs: wide bent knees, shins forward, sandals
    jtLimb(g, P(s * .13, .78, -.1), P(s * .3, .5, .34), .1, tn); jtLimb(g, P(s * .3, .5, .34), P(s * .2, .09, .1), .052, sk); jtBall(g, .058, sk, ...P(s * .3, .5, .34));
    box(.11, .035, .27, leather, x + s * .2, y, z + .06, g); box(.1, .03, .05, sk, x + s * .2, y + .035, z + .06, g);
    jtLimb(g, P(s * .23, 1.22, -.03), P(s * .5, 1.5, -.02), .062, tn); jtLimb(g, P(s * .5, 1.5, -.02), P(s * .37, 1.74, .02), .046, sk); jtBall(g, .075, tn, ...P(s * .23, 1.22, -.03));   // arms up
    jtBall(g, .05, sk, ...P(s * .37, 1.74, .03), 1, 1.1, 1); }
  // torso: tunic, leaning a little forward with the strain, belt, skirt
  jtLimb(g, P(0, .86, -.12), P(0, 1.22, -.03), .2, tn); jtBall(g, .2, tn, ...P(0, 1.14, -.04), 1.15, .8, .8);
  add(new THREE.CylinderGeometry(.22, .3, .34, 12), tn, x, y + .66, z - .02, g); add(new THREE.CylinderGeometry(.3, .305, .05, 12), tnD, x, y + .5, z - .02, g);
  add(new THREE.TorusGeometry(.2, .02, 5, 14), leather, x, y + .93, z - .1, g).rotation.x = Math.PI / 2;
  jtLimb(g, P(0, 1.24, -.03), P(0, 1.36, .0), .05, sk);
  // head: a strained face looking up at the weight
  const H = new THREE.Group(); H.position.set(x, y + 1.46, z + .02); H.rotation.x = -.18; g.add(H);
  jtBall(H, .13, sk, 0, 0, 0, 1, 1.1, 1.05, 12); jtBall(H, .134, hair, 0, .035, -.035, 1.02, .95, 1.05, 10); jtBall(H, .095, hair, 0, -.08, .05, 1.05, .75, .8, 8);
  for (const s of [-1, 1]) { box(.045, .01, .015, dark, s * .05, .02, .125, H).rotation.z = s * -.12; box(.06, .014, .016, dark, s * .05, .062, .122, H).rotation.z = s * -.35; add(new THREE.BoxGeometry(.016, .045, .03), sk, s * .13, 0, 0, H); }   // squinting eyes, brows pulled down
  add(new THREE.ConeGeometry(.022, .06, 4), sk, 0, -.01, .14, H).rotation.x = 1.3;
  box(.075, .045, .02, dark, 0, -.066, .12, H); box(.06, .012, .016, jtM('teethB', '#f2eadc'), 0, -.052, .13, H); box(.07, .014, .02, hair, 0, -.035, .125, H);   // gritted teeth in an open grimace
  for (const [a, b] of [[-.1, .1], [.11, .03]]) jtBall(H, .012, jtM('sweatB', '#bfe4f2'), a, b, .12, .8, 1.5, .8, 6);   // sweat
  // the crown: a thick laurel wreath of gold, set with gems
  const C = new THREE.Group(); C.position.set(x, y + 1.76, z + .02); C.rotation.x = .1; g.add(C);
  add(new THREE.TorusGeometry(.37, .085, 7, 22), gold, 0, 0, 0, C).rotation.x = Math.PI / 2;
  const gems = ['#c4202c', '#2a56b8', '#1f9a58', '#c4202c', '#6a2a9a', '#1f9a58', '#2a56b8', '#6a2a9a'];
  for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2, up = i % 2, lf = add(new THREE.ConeGeometry(.05, .2, 4), leaf, Math.cos(a) * .37, up ? .08 : -.01, Math.sin(a) * .37, C);
    lf.scale.set(1, 1, .4); lf.rotation.set(0, -a, 0); lf.rotateX(Math.PI / 2); lf.rotateZ(up ? -.55 : .55); }
  gems.forEach((c, i) => { const a = i / 8 * Math.PI * 2 + .39; add(new THREE.OctahedronGeometry(.062, 0), jtM('gem' + c, c, { metalness: .2, roughness: .15, emissive: c, emissiveIntensity: .35 }), Math.cos(a) * .405, .02, Math.sin(a) * .405, C).scale.set(1, 1.2, 1); });
  return y + 1.98; }, { label: 'Man in a straining squat holding up a huge, heavy gold crown', origin: 'james 1:12', tags: ['crown', 'person', 'strain', 'gold'], kind: 'person' });

// ---------------- 1:13 a giant fish hook dangling from a line ----------------
defObject('giant-fish-hook', (g, x, y, z) => {
  // a thick round bronze hook about 1.35 m tall: ring eye on top, straight shank, a deep round bend whose lowest point hangs 0.6 m above the floor, the point rising with a barb
  const low = .6, R = .3, tr = .068, pivotY = 5, bronze = jtM('hookBronze', '#b27a38', { ...jtSm, metalness: .7, roughness: .32 }), line = jtM('hookLine2', '#efe4c8', jtSm);
  const P = new THREE.Group(); P.position.set(x, y + pivotY, z); P.rotation.y = .3; g.add(P);   // pivot above the eye; the bend is centred under the object's point
  const ly = wy => wy - pivotY, yb = low + R, shTop = low + 1.2, ringY = shTop + .1;
  const pts = [];
  for (let k = 0; k <= 6; k++) pts.push(jtV(0, ly(shTop - (shTop - yb) * k / 6), 0));                                   // shank
  for (let k = 1; k <= 14; k++) { const th = Math.PI + (k / 14) * Math.PI; pts.push(jtV(R + R * Math.cos(th), ly(yb + R * Math.sin(th)), 0)); }   // the bend
  for (let k = 1; k <= 4; k++) pts.push(jtV(2 * R - .012 * k, ly(yb + .09 * k), 0));                                      // the point's shaft, leaning in a little
  add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 64, tr, 10), bronze, 0, 0, 0, P);
  jtBall(P, tr, bronze, 0, ly(shTop), 0, 1, 1, 1, 10);
  const tipBase = pts[pts.length - 1], tip = add(new THREE.ConeGeometry(tr, .2, 10), bronze, tipBase.x - .01, tipBase.y + .1, 0, P); tip.rotation.z = .1;
  const barb = add(new THREE.ConeGeometry(.05, .22, 8), bronze, tipBase.x - .08, tipBase.y + .02, 0, P); barb.rotation.z = Math.PI - .55;   // the barb: a spike pointing back down, inside the point
  const ring = add(new THREE.TorusGeometry(.09, .038, 8, 18), bronze, 0, ly(ringY), 0, P);   // the ring eye
  add(new THREE.CylinderGeometry(.075, .075, .05, 10), bronze, 0, ly(shTop + .01), 0, P);       // a collar under the eye
  // the fishing line: knotted through the eye and up to the ceiling
  jtBall(P, .03, line, 0, ly(ringY + .085), 0, 1.2, 1, 1.2, 8);
  // it rises solid for 1.5 m, then fades away into the dim heights of the hall
  const l0 = ringY + .1, segs = [[l0, l0 + 1.5, 1], [l0 + 1.5, l0 + 1.8, .55], [l0 + 1.8, l0 + 2.1, .25]];
  segs.forEach(([a, b, op], i) => { const m = op < 1 ? new THREE.MeshBasicMaterial({ color: '#e6dcc0', transparent: true, opacity: op, depthWrite: false }) : line;
    const ln = add(new THREE.CylinderGeometry(.02, .02, b - a, 6), m, 0, ly((a + b) / 2), 0, P); ln.userData.nocol = 1; ln.castShadow = false; });
  P.traverse(o => { o.userData.dyn = 1; });
  FIRES.push({ update(t) { P.rotation.z = .03 * Math.sin(t * .8); P.rotation.x = .022 * Math.sin(t * .55 + 1.3); P.rotation.y = .3 + .08 * Math.sin(t * .35); } });
  return y + ringY + .12; }, { label: 'Giant barbed fish hook dangling from a long fishing line', origin: 'james 1:13', tags: ['hook', 'fishing', 'bronze', 'hanging'], kind: 'object' });

// ---------------- 1:15 a skull, and a cradle with a swaddled newborn ----------------
// a bone-white human skull resting on the floor, about 0.35 m long, looking at the viewer
function jtSkull(g, x, y, z, ry) {
  const S = new THREE.Group(); S.position.set(x, y, z); S.rotation.y = ry; g.add(S);
  const bone = jtM('skullBone', '#ece2c8', { ...jtSm, roughness: .75 }), boneD = jtM('skullBoneD', '#d6c8a6', { ...jtSm, roughness: .8 }), hole = jtM('skullHole', '#24180f'), tooth = jtM('skullTooth', '#f6efdc', jtSm);
  jtBall(S, .15, bone, 0, .175, -.05, 1, .95, 1.18, 14);          // cranium
  jtBall(S, .12, bone, 0, .1, .04, 1.05, .72, 1.05, 12);           // skull base / cheek mass
  jtBall(S, .1, bone, 0, .115, .1, .92, .8, .7, 12);               // the face (maxilla)
  jtBall(S, .1, bone, 0, .205, .07, 1.08, .32, .62, 12);   // brow ridge: a ledge over the eye sockets
  for (const s of [-1, 1]) {
    jtBall(S, .046, hole, s * .055, .16, .128, 1.05, .95, .55, 10);   // eye sockets
    add(new THREE.TorusGeometry(.046, .012, 5, 12), boneD, s * .055, .16, .132, S);   // socket rims
    jtBall(S, .035, bone, s * .1, .115, .105, 1.2, .8, 1, 8);            // cheekbones
    add(new THREE.CapsuleGeometry(.013, .07, 3, 6), bone, s * .112, .11, .04, S).rotation.x = Math.PI / 2;   // zygomatic arches
  }
  const nose = add(new THREE.ConeGeometry(.024, .055, 3), hole, 0, .118, .17, S); nose.rotation.x = -.25; nose.scale.z = .5;   // nasal hole
  // upper teeth: a row following the arch
  for (let i = 0; i < 8; i++) { const a = (i - 3.5) / 3.5 * .85, tx = Math.sin(a) * .07, tz = .09 + Math.cos(a) * .065; const t = box(.02, .03, .018, tooth, tx, .055, tz, S); t.rotation.y = a; }
  // the jaw: a U-shaped mandible under the teeth, rami rising to the skull at the back, lower teeth
  const J = new THREE.Group(); J.position.set(0, .012, .055); S.add(J);
  const arc = add(new THREE.TorusGeometry(.08, .022, 6, 14, Math.PI), bone, 0, .02, 0, J); arc.rotation.x = Math.PI / 2; arc.rotation.z = Math.PI; arc.scale.set(1, 1.15, 1.2);   // body of the jaw
  jtBall(J, .03, bone, 0, .022, .095, 1.3, .9, .9, 8);   // chin
  for (const s of [-1, 1]) jtLimb(J, [s * .08, .02, -.005], [s * .095, .1, -.06], .022, bone);   // rami
  for (let i = 0; i < 6; i++) { const a = (i - 2.5) / 2.5 * .8, t = box(.018, .022, .016, tooth, Math.sin(a) * .068, .03, Math.cos(a) * .078, J); t.rotation.y = a; }
  box(.1, .014, .02, hole, 0, .045, .14, S);   // the dark gap between the teeth
  return S; }
// a plain wooden cradle on two rockers, open on top, a pillow at the head (right) end
function jtCradle(g, x, y, z) {
  const w = jtM('crW', '#9a6a3c', { roughness: .85, map: TEX.wood }), wd = jtM('crWd', '#6e4626', { roughness: .85, map: TEX.wood }), straw = jtM('crMat', '#e6cf8a', { map: TEX.cloth }), pil = jtM('crPillow', '#f1e6cc', { ...jtSm, map: TEX.cloth });
  const L = .76, W = .42;
  // rockers: curved planks under each end
  for (const sx of [-1, 1]) { const sh = new THREE.Shape(), R = .75, hw = .29; sh.moveTo(-hw, R - Math.sqrt(R * R - hw * hw)); for (let k = 1; k <= 12; k++) { const t = -hw + 2 * hw * k / 12; sh.lineTo(t, R - Math.sqrt(R * R - t * t)); } sh.lineTo(hw, .1); sh.lineTo(-hw, .1); sh.closePath();
    const rk = add(new THREE.ExtrudeGeometry(sh, { depth: .05, bevelEnabled: false }), wd, x + sx * (L / 2 - .09) - .025, y, z, g); rk.rotation.y = Math.PI / 2; }
  box(L, .04, W, wd, x, y + .1, z, g);                                             // floor of the cradle
  box(L, .2, .035, w, x, y + .14, z - W / 2 + .0175, g); box(L, .16, .035, w, x, y + .14, z + W / 2 - .0175, g);   // long sides (front one lower)
  box(L + .04, .03, .05, wd, x, y + .34, z - W / 2 + .0175, g); box(L + .04, .03, .05, wd, x, y + .3, z + W / 2 - .0175, g);   // top rails
  box(.04, .3, W, w, x - L / 2 + .02, y + .14, z, g);                              // foot board
  box(.045, .4, W, w, x + L / 2 - .022, y + .14, z, g);                            // head board, taller
  const hb = new THREE.Shape(); hb.absarc(0, 0, W / 2 - .02, 0, Math.PI, false); hb.closePath();
  add(new THREE.ExtrudeGeometry(hb, { depth: .045, bevelEnabled: false }), w, x + L / 2 - .045, y + .53, z, g).rotation.y = Math.PI / 2;   // rounded top of the head board
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) jtBall(g, .03, wd, x + sx * (L / 2 + .005), y + (sx > 0 ? .56 : .46), z + sz * (W / 2 - .01), 1, 1, 1, 8);   // corner knobs
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.04, sx > 0 ? .44 : .34, .04, wd, x + sx * (L / 2 - .005), y + .1, z + sz * (W / 2 - .01), g);   // corner posts
  box(L - .1, .05, W - .08, straw, x, y + .14, z, g);                                // straw mattress
  jtBall(g, .1, pil, x + L / 2 - .13, y + .23, z, .8, .45, 1.6, 10);       // pillow
  return { top: y + .6, my: y + .19 }; }
defObject('skull-and-newborn', (g, x, y, z) => {
  jtSkull(g, x - .44, y, z + .16, .3);
  const cx = x + .2, { top, my } = jtCradle(g, cx, y, z);
  const sk = jtM('skinN', '#e8b994', { ...jtSm, roughness: .7 }), cloth = jtM('swaddleN', '#f6f0e2', { ...jtSm, map: TEX.cloth }), band = jtM('swaddleB', '#c9a86a', { ...jtSm, map: TEX.cloth }), dark = jtM('eyeN', '#1c1410'), hair = jtM('hairN', '#5a3a22', jtSm);
  const by = my + .1, bz = z + .03;   // the swaddled body lies along the mattress, head on the pillow at the right
  jtLimb(g, [cx - .26, by, bz], [cx + .12, by + .02, bz], .1, cloth);
  for (const dx of [-.18, -.06, .06]) add(new THREE.TorusGeometry(.1, .016, 5, 14), band, cx + dx, by + .005, bz, g).rotation.y = Math.PI / 2;
  const H = new THREE.Group(); H.position.set(cx + .24, by + .08, bz + .02); H.rotation.set(-.55, .35, 0); g.add(H);   // head propped up, face turned to the viewer
  jtBall(H, .13, cloth, 0, .01, -.03, 1.1, 1.1, 1, 12);   // the swaddling hood behind the head
  jtBall(H, .11, sk, 0, 0, .02, 1, 1.02, 1, 14);
  jtBall(H, .1, hair, 0, .05, -.0, 1, .55, 1, 10);
  for (const s of [-1, 1]) { add(new THREE.TorusGeometry(.017, .005, 4, 8, Math.PI), dark, s * .04, .01, .124, H).rotation.z = Math.PI;   // sleeping eyes: little downward arcs
    jtBall(H, .025, jtM('cheekN', '#ec9a88'), s * .062, -.03, .105, 1, .8, .5, 6); }
  jtBall(H, .014, jtM('noseN', '#dca07e'), 0, -.012, .13, 1, 1, 1, 6);
  jtBall(H, .012, jtM('mouthN', '#b45a4a'), 0, -.05, .122, 1.4, .8, .6, 6);
  return Math.max(top, by + .3); }, { label: 'Cradle with a swaddled newborn beside a human skull (birth and death)', origin: 'james 1:15', tags: ['skull', 'cradle', 'baby', 'birth', 'death'], kind: 'object' });

// ---------------- 1:16 the conjurer's table, improved, and a sly man leaning over it ----------------
function jtIK(S, W, hint, L1 = .36, L2 = .36) { const d = W.clone().sub(S); let D = d.length(); const dir = d.clone().divideScalar(D); D = Math.min(D, L1 + L2 - .004);
  const a = (L1 * L1 - L2 * L2 + D * D) / (2 * D), hh = Math.sqrt(Math.max(L1 * L1 - a * a, 0)), hn = hint.clone().sub(dir.clone().multiplyScalar(hint.dot(dir))).normalize();
  return S.clone().add(dir.clone().multiplyScalar(a)).add(hn.multiplyScalar(hh)); }
defObject('conjurer-and-schemer', (g, x, y, z) => {
  const w = jtM('tblL', '#c49464', { roughness: .9 }), wd = jtM('tblM', '#a87846', { roughness: .9 }), brass = jtM('brassC', '#e6b85a', { ...jtSm, metalness: .65, roughness: .28 }), pewter = jtM('pewterC', '#c9ccd2', { ...jtSm, metalness: .6, roughness: .3, side: THREE.DoubleSide });
  const tz = z + .22, h = .72, tt = y + h + .07, th = .0;
  box(1.15, .07, .7, w, x, y + h, tz, g);
  [[-.5, -.28], [.5, -.28], [-.5, .28], [.5, .28]].forEach(([a, b]) => box(.09, h, .09, wd, x + a, y, tz + b, g));
  box(1, .05, .05, wd, x, y + .2, tz - .28, g); box(1, .05, .05, wd, x, y + .2, tz + .28, g); box(.05, .05, .5, wd, x - .5, y + .2, tz, g); box(.05, .05, .5, wd, x + .5, y + .2, tz, g);
  // three neat upturned brass cups (a small red ball peeps out from under the right one)
  const cupPts = [[0, .17], [.03, .172], [.055, .155], [.07, .09], [.095, .012], [.102, 0], [.088, 0], [.0, .0]];
  [-.25, 0, .25].forEach((a, i) => { const lift = i === 2 ? .045 : 0, cup = jtLathe(g, cupPts, brass, x + a, tt + lift, tz + .12, 16); if (i === 2) cup.rotation.x = .12;
    jtBall(g, .022, brass, x + a, tt + .175 + lift, tz + .12, 1, .8, 1, 8); });
  jtBall(g, .037, jtM('ballR', '#d42a22', { ...jtSm, roughness: .4 }), x + .25, tt + .036, tz + .2, 1, 1, 1, 10);
  // two clean goblets
  [[-.46, .2], [.44, .38]].forEach(([a, b]) => jtLathe(g, [[0, 0], [.05, 0], [.05, .012], [.014, .024], [.014, .1], [.032, .112], [.058, .16], [.062, .22], [.054, .22], [.05, .16], [.02, .12], [0, .115]], pewter, x + a, tt, tz + b - .22 + .22, 14));
  // the schemer: a dark hooded cloak, leaning over the table from behind
  const TH = .32, S = Math.sin(TH), C = Math.cos(TH), pz = z - .36, lean = (lx, ly, lz) => jtV(x + lx, y + ly * C - lz * S, pz + ly * S + lz * C);
  const L = new THREE.Group(); L.position.set(x, y, pz); L.rotation.x = TH; g.add(L);
  const cloak = jtM('cloakC', '#4a3d5a', { ...jtSm, side: THREE.DoubleSide, map: TEX.cloth }), cloakD = jtM('cloakCd', '#33283f', { ...jtSm, side: THREE.DoubleSide }), sk = jtM('skinC', '#b98a64', { ...jtSm, roughness: .7 }), dark = jtM('eyeC', '#150f0c'), hairC = jtM('beardC', '#1c1410', jtSm);
  jtLathe(L, [[.0, 0], [.32, 0], [.29, .5], [.25, 1.0], [.22, 1.32], [.17, 1.48], [.08, 1.55], [0, 1.56]], cloak, 0, 0, 0, 12);
  jtBall(L, .24, cloak, 0, 1.36, 0, 1.2, .35, .8, 10);   // shoulders
  jtBall(L, .175, cloakD, 0, 1.66, -.035, 1, 1.05, 1.05, 12);   // hood
  add(new THREE.ConeGeometry(.12, .24, 6), cloakD, 0, 1.76, -.15, L).rotation.x = -.9;
  add(new THREE.TorusGeometry(.125, .036, 5, 14), cloakD, 0, 1.64, .105, L).scale.set(1, 1.15, 1);
  jtBall(L, .113, sk, 0, 1.63, .065, 1, 1.08, 1, 12);   // the face
  for (const s of [-1, 1]) { box(.042, .012, .014, jtM('eyeW', '#efe6d4'), s * .045, 1.655, .172, L).rotation.z = s * -.1; box(.014, .012, .016, dark, s * .045 + .012, 1.655, .176, L); }   // eyes, pupils shifted sideways
  box(.06, .013, .016, dark, -.048, 1.69, .166, L).rotation.z = -.4; box(.06, .013, .016, dark, .048, 1.7, .166, L).rotation.z = .35;   // one brow down, one arched up
  add(new THREE.ConeGeometry(.022, .08, 4), sk, 0, 1.62, .19, L).rotation.x = 1.25;
  [[-.045, 1.568, -.25, .026], [-.015, 1.558, -.05, .026], [.02, 1.56, .2, .026], [.05, 1.576, .55, .026], [.07, 1.6, .95, .02]].forEach(([a, b, r, wd2]) => box(wd2, .01, .012, dark, a, b, .172, L).rotation.z = r);   // a crooked grin
  box(.045, .008, .01, jtM('teethC', '#f1e8d6'), .018, 1.568, .172, L).rotation.z = .1;
  box(.1, .014, .014, hairC, .0, 1.592, .176, L).rotation.z = .08; add(new THREE.ConeGeometry(.03, .09, 4), hairC, .0, 1.505, .15, L).rotation.x = Math.PI;   // moustache and goatee
  // arms: the right hand lies flat on the table, the left is raised, fingers curled
  const SR = lean(.24, 1.36, 0), SL = lean(-.24, 1.36, 0), WR = jtV(x + .36, tt + .012, tz - .02), WL = lean(-.1, 1.16, .3);
  const ER = jtIK(SR, WR, jtV(1, -.2, -.6)), EL = jtIK(SL, WL, jtV(-1, -.4, -.5));
  const arm = (S0, E0, W0) => { jtBall(g, .07, cloak, S0.x, S0.y, S0.z); jtLimb(g, [S0.x, S0.y, S0.z], [E0.x, E0.y, E0.z], .062, cloak); jtLimb(g, [E0.x, E0.y, E0.z], [W0.x, W0.y, W0.z], .05, cloak); jtBall(g, .054, cloak, E0.x, E0.y, E0.z); };
  arm(SR, ER, WR); arm(SL, EL, WL);
  box(.09, .022, .11, sk, WR.x, WR.y - .004, WR.z + .04, g);   // the flat hand
  for (let k = 0; k < 4; k++) box(.016, .016, .07, sk, WR.x - .033 + k * .022, WR.y, WR.z + .11 + (k === 1 || k === 2 ? .01 : 0), g).rotation.y = (k - 1.5) * .06;
  box(.03, .016, .06, sk, WR.x - .06, WR.y, WR.z + .06, g).rotation.y = .6;
  jtBall(g, .05, sk, WL.x, WL.y, WL.z + .02, 1, .9, 1, 8);
  return y + 1.98; }, { label: 'Conjurer\'s table (brass cups, red ball, goblets) with a sly hooded man leaning over it', origin: 'james 1:16', tags: ['table', 'cups', 'trickery', 'person', 'wood'], kind: 'object' });

// ---------------- 1:17 a big gift slowly descending from the ceiling in rays of light, with a shadow beneath ----------------
defObject('gift-from-above', (g, x, y, z) => {
  const cloth = jtM('giftCloth', '#2f4a8a', { ...jtSm, map: TEX.cloth }), wood = jtM('giftWood', '#6a4328', { roughness: .85 }), gold = jtM('giftGold', '#e2b13c', { ...jtSm, metalness: .6, roughness: .35 }),
    rib = jtM('giftRibbon', '#c01f35', { ...jtSm, roughness: .55, side: THREE.DoubleSide });
  const G = new THREE.Group(); G.position.set(x, y + 1.8, z); G.scale.setScalar(1.3); g.add(G);
  // a wooden casket wrapped in rich blue cloth, banded with a crimson ribbon and a bow
  box(.64, .36, .44, cloth, 0, 0, 0, G); box(.68, .07, .48, wood, 0, .36, 0, G); box(.68, .04, .48, gold, 0, -.02, 0, G); box(.7, .025, .5, gold, 0, .43, 0, G);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.05, .45, .05, wood, sx * .33, -.02, sz * .23, G);
  box(.1, .38, .46, rib, 0, 0, 0, G).scale.set(1, 1, 1); box(.66, .38, .1, rib, 0, 0, 0, G); box(.12, .05, .5, rib, 0, .43, 0, G); box(.7, .05, .12, rib, 0, .43, 0, G);
  const bow = new THREE.Group(); bow.position.set(0, .5, .02); G.add(bow);
  for (const s of [-1, 1]) { const lp = add(new THREE.TorusGeometry(.11, .032, 6, 12), rib, s * .12, .08, 0, bow); lp.scale.set(1.15, 1, .75); lp.rotation.y = s * .35; lp.rotation.z = s * .5;
    const tail = box(.07, .2, .015, rib, s * .07, -.17, .0, bow); tail.rotation.z = s * .28; tail.position.z = .05; }
  jtBall(bow, .052, rib, 0, .04, .0, 1, .8, 1, 8);
  add(new THREE.CylinderGeometry(.06, .06, .015, 12), gold, 0, .02, .235, G).rotation.x = Math.PI / 2;   // a seal on the front
  G.traverse(o => { o.userData.dyn = 1; });
  // light: a wide soft shaft from the ceiling to the floor around it, a few rays, a pool on the floor, and the shadow beneath
  const sh = jtBeam(g, x, y, z, .35, 1.05, 5.5, [1, .85, .5], .035, .012, [[1, 1], [.65, 1]]);
  const rays = [];
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2 + .3, rr = .55 + (i % 3) * .22, A = jtV(Math.cos(a) * .12, 5.4, Math.sin(a) * .12), B = jtV(Math.cos(a) * rr, .03, Math.sin(a) * rr), d = B.clone().sub(A);
    const geo = new THREE.CylinderGeometry(.012, .07, d.length(), 4, 6, true), p = geo.attributes.position, col = new Float32Array(p.count * 3);
    for (let k = 0; k < p.count; k++) { const t = Math.min(1, Math.max(0, (p.getY(k) + d.length() / 2) / d.length())), v = (.01 + .06 * Math.pow(t, 1.2)) * .5; col.set([v, v * .85, v * .5], k * 3); }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const r = jtSoft(add(geo, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }), x + (A.x + B.x) / 2, y + (A.y + B.y) / 2, z + (A.z + B.z) / 2, g));
    r.quaternion.setFromUnitVectors(jtV(0, -1, 0), d.clone().normalize().negate().negate()); rays.push(r); }
  jtDisc(g, 1.15, x, y + .015, z, '#ffd890', .35, true);
  const shadow = jtDisc(g, .72, x, y + .02, z, '#000000', .5, false);
  FIRES.push({ update(t) { const b = .5 + .5 * Math.sin(t * .45); G.position.y = y + 1.6 + .4 * b; G.rotation.y = .12 * Math.sin(t * .3); shadow.scale.setScalar(1.12 - .28 * b); shadow.material.opacity = .62 - .22 * b; } });
  return y + 2.55; }, { label: 'Big gift (a cloth-wrapped casket with a crimson bow) slowly descending in rays of light, with a shadow beneath', origin: 'james 1:17', tags: ['gift', 'light', 'ribbon', 'descending'], kind: 'object' });

// ---------------- 1:18 a baby sitting on a big open Bible ----------------
function jtBaby(g, x, y, z) {
  const sk = jtM('skinBb', '#e8b994', { ...jtSm, roughness: .7 }), sh = jtM('shirtBb', '#f6f1e6', { ...jtSm, map: TEX.cloth }), hair = jtM('hairBb', '#6a4428', jtSm), dark = jtM('eyeBb', '#1c1410'), pink = jtM('cheekBb', '#ec9c8a');
  const P = (a, b, c) => [x + a, y + b, z + c];
  for (const s of [-1, 1]) { jtLimb(g, P(s * .075, .06, .02), P(s * .14, .06, .22), .06, sk); jtBall(g, .066, sk, ...P(s * .145, .06, .25), 1, .8, 1); jtBall(g, .028, sk, ...P(s * .15, .05, .3), 1, .7, 1, 6); }
  jtBall(g, .13, sh, ...P(0, .14, 0), 1.05, 1.1, .95, 12); jtBall(g, .125, sh, ...P(0, .1, .01), 1.05, .8, 1, 12);
  for (const s of [-1, 1]) jtBall(g, .05, sh, ...P(s * .135, .22, .01), 1, 1, 1, 8);
  jtLimb(g, P(.14, .22, .02), P(.17, .1, .13), .042, sk); jtBall(g, .047, sk, ...P(.175, .08, .14));   // right hand resting on the page
  jtLimb(g, P(-.14, .22, .02), P(-.2, .38, .08), .042, sk); jtBall(g, .05, sk, ...P(-.205, .42, .09));   // left hand up, waving
  const H = new THREE.Group(); H.position.set(x, y + .39, z + .01); g.add(H);
  jtBall(H, .125, sk, 0, 0, 0, 1, 1.02, 1, 14); jtBall(H, .13, hair, 0, .03, -.03, 1, .8, 1, 10);
  for (const s of [-1, 1]) { jtBall(H, .017, dark, s * .047, .008, .113, 1, 1.1, .6, 8); jtBall(H, .03, pink, s * .075, -.035, .1, 1, .8, .5, 8); jtBall(H, .028, sk, s * .125, -.005, -.005, .5, 1, 1, 6); }
  jtBall(H, .014, jtM('noseBb', '#dba282'), 0, -.02, .125, 1, 1, 1, 6);
  add(new THREE.TorusGeometry(.04, .008, 4, 10, Math.PI), jtM('mouthBb', '#8a3a30'), 0, -.045, .115, H).rotation.z = Math.PI;
  jtBall(H, .02, hair, .01, .125, .02, 1, 1.2, 1, 6); return y + .39 + .13; }
defObject('baby-on-open-bible', (g, x, y, z) => {
  const leather = jtM('bibleLeather', '#5a2e1c', { roughness: .8 }), leatherD = jtM('bibleLeatherD', '#43210f', { roughness: .8 }), gold = jtM('bibleGold', '#dcb04a', { ...jtSm, metalness: .5, roughness: .4 }),
    wood = jtM('bibleStand', '#a47a4c', { roughness: .9 }), woodD = jtM('bibleStandD', '#7a5434', { roughness: .9 });
  const tex = upTex('jtBiblePages', 512, 360, (c, w, h, r) => {
    c.fillStyle = '#efe0b8'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 700; i++) { c.fillStyle = `rgba(150,110,50,${r() * .07})`; c.fillRect(r() * w, r() * h, 3, 3); }
    for (const [x0, x1] of [[26, 124], [136, 240], [272, 376], [388, 486]]) { let yy = 40;
      c.fillStyle = '#9a1f1a'; c.fillRect(x0, yy - 4, 20, 20); c.fillStyle = '#3a2614';
      for (let i = 0; yy < h - 30; i++, yy += 16) { let xx = x0 + (i === 0 ? 24 : 0); while (xx < x1 - 10) { const L = 8 + r() * 26; c.fillRect(xx, yy, Math.min(L, x1 - xx), 5); xx += L + 6; } }
      c.fillStyle = '#9a1f1a'; c.fillRect(x0, 14, x1 - x0, 5); }
    const gr = c.createLinearGradient(w / 2 - 36, 0, w / 2 + 36, 0); gr.addColorStop(0, 'rgba(70,40,10,0)'); gr.addColorStop(.5, 'rgba(70,40,10,.55)'); gr.addColorStop(1, 'rgba(70,40,10,0)'); c.fillStyle = gr; c.fillRect(w / 2 - 36, 0, 72, h); });
  // a low slanted lectern: lower at the front so the pages face the viewer
  const tilt = .26, by = .46;
  for (const [sx, sz, hh] of [[-1, 1, .36], [1, 1, .36], [-1, -1, .56], [1, -1, .56]]) box(.07, hh, .07, woodD, x + sx * .4, y, z + sz * .27, g);
  box(.9, .04, .05, woodD, x, y + .2, z + .27, g); box(.9, .04, .05, woodD, x, y + .25, z - .27, g);
  const B = new THREE.Group(); B.position.set(x, y + by, z); B.rotation.x = tilt; g.add(B);
  box(1.0, .035, .7, wood, 0, -.04, 0, B); box(1.02, .03, .05, woodD, 0, -.01, .35, B);   // the stand's board and its front lip
  box(.96, .045, .66, leather, 0, 0, 0, B);   // thick leather boards
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) cyl(.025, .025, .02, 8, gold, sx * .43, .045, sz * .29, B);
  box(.07, .06, .66, leatherD, 0, 0, 0, B);   // spine
  for (const sx of [-1, 1]) box(.44, .08, .58, gold, sx * .235, .045, 0, B);   // gold-edged page blocks
  for (const sx of [-1, 1]) { const p = add(new THREE.PlaneGeometry(.405, .54), new THREE.MeshStandardMaterial({ map: tex, roughness: .9 }), sx * .235, .127, 0, B); p.rotation.x = -Math.PI / 2;
    const uv = p.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, (uv.getX(i) + (sx > 0 ? 1 : 0)) / 2); }
  const rb = box(.035, .006, .34, jtM('bibleRibbon', '#a8182a', jtSm), .08, .1285, .17, B); box(.035, .22, .006, jtM('bibleRibbon', '#a8182a'), .08, -.1, .34, B);
  const babyG = new THREE.Group(); babyG.position.set(0, .13, .0); babyG.rotation.x = -tilt; B.add(babyG);
  jtBaby(babyG, 0, 0, 0);
  // the baby's world top: lectern + page + baby
  return y + by + .13 + .52 + .05; }, { label: 'Chubby baby sitting on a big open leather Bible lying on a lectern', origin: 'james 1:18', tags: ['baby', 'book', 'bible', 'lectern'], kind: 'object' });

// ---------------- 1:19 a giant white marble ear that unmistakably reads as an ear (sculpted from a height field) ----------------
// A right ear seen from the side: outer helix rim, the Y of the antihelix, the concha bowl with the ear-canal hole, tragus and antitragus, a plain fleshy lobe.
function jtEarSurface() {
  const WM = [[.09, 0], [.12, .03], [.15, .09], [.19, .2], [.235, .35], [.28, .55], [.3, .75], [.26, .9], [.18, .97], [.09, 1.0], [0, 1.02]];
  const EH = 1.2, sx = t => -(t - .5) * .1;
  const right = new THREE.SplineCurve(WM.map(([w, t]) => new THREE.Vector2(w, t * EH))).getPoints(60).map(p => [p.x + sx(p.y / EH), p.y]);
  const poly = [...right, ...right.slice(1, -1).reverse().map(([x, y]) => [-(x - sx(y / EH)) + sx(y / EH), y])];
  const inside = (x, y) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, yi] = poly[i], [xj, yj] = poly[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
  const dseg = (x, y, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(x - a[0] - t * dx, y - a[1] - t * dy); };
  const dline = (x, y, pts) => { let m = 9; for (let i = 0; i < pts.length - 1; i++) m = Math.min(m, dseg(x, y, pts[i], pts[i + 1])); return m; };
  const dedge = (x, y) => { let m = 9; for (let i = 0; i < poly.length; i++) m = Math.min(m, dseg(x, y, poly[i], poly[(i + 1) % poly.length])); return m; };
  const gau = (v, w) => Math.exp(-(v / w) * (v / w));
  const anti = [[.06, .3], [.0, .42], [-.06, .55], [-.09, .68]], sup = [[-.09, .68], [-.13, .82], [-.12, .96]], inf = [[-.09, .68], [.0, .79], [.1, .86]], crus = [[.27, .64], [.12, .63], [0, .61]];
  const f = (x, y) => { const d = dedge(x, y), e = Math.min(1, d / .06), edge = Math.sqrt(1 - (1 - e) * (1 - e));
    let v = .1 + .03 * Math.min(1, d / .2);
    v += .09 * gau(d - .06, .04);                        // the helix: a thick rolled rim all round the edge
    v -= .06 * gau(d - .16, .04);                        // the deep groove inside it
    v += Math.max(.12 * gau(dline(x, y, anti), .036), .1 * gau(dline(x, y, sup), .03), .095 * gau(dline(x, y, inf), .03));   // antihelix and its two arms (the Y)
    v -= .06 * gau(Math.hypot(x + .0, y - .84), .07);    // the triangular hollow between the arms
    v += .07 * gau(dline(x, y, crus), .022);             // the crus of the helix crossing into the bowl
    v -= .2 * Math.exp(-(((x - .06) / .14) ** 2 + ((y - .48) / .17) ** 2));   // the deep concha bowl
    v -= .14 * Math.exp(-(((x - .075) / .04) ** 2 + ((y - .5) / .045) ** 2));  // the ear canal
    v += .1 * Math.exp(-(((x - .21) / .055) ** 2 + ((y - .53) / .08) ** 2));   // the tragus
    v += .1 * Math.exp(-(((x - .1) / .05) ** 2 + ((y - .3) / .045) ** 2));     // the antitragus
    v -= .06 * Math.exp(-(((x - .17) / .03) ** 2 + ((y - .39) / .03) ** 2));   // the notch between them
    v += .06 * Math.exp(-(((x + .0) / .13) ** 2 + ((y - .1) / .12) ** 2));     // the plump lobe
    return edge * Math.max(-.14, v); };
  const nx = 32, ny = 52, pos = [], col = [], idx = [], hwAt = y => { let k = 0; while (k < right.length - 2 && right[k + 1][1] < y) k++; const [xa, ya] = right[k], [xb, yb] = right[k + 1], t = Math.min(1, Math.max(0, (y - ya) / ((yb - ya) || 1)));
    const c = sx(y / EH); return [c, Math.max(0, xa + (xb - xa) * t - sx(ya / EH) * (1 - t) - sx(yb / EH) * t)]; };
  const grid = (j, i) => { const y = EH * 1.018 * j / ny, [c, w] = hwAt(y); return [c - w + 2 * w * i / nx, y]; };
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const [x, y] = grid(j, i), z = f(x, y); pos.push(x, y, z);
    let sh = .66 + .34 * Math.min(1, Math.max(0, (z + .08) / .26)); const ch = Math.hypot((x - .075) / .045, (y - .5) / .05); if (ch < 1.4) sh *= .35 + .65 * Math.min(1, Math.max(0, ch - .6) / .8); col.push(sh * .98, sh * .97, sh * .95); }
  const V = (i, j) => j * (nx + 1) + i;
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) idx.push(V(i, j), V(i + 1, j), V(i + 1, j + 1), V(i, j), V(i + 1, j + 1), V(i, j + 1));
  const front = new THREE.BufferGeometry(); front.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); front.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); front.setIndex(idx); front.computeVertexNormals();
  // the back: a rounded shell (the cranial side of the auricle), on a coarser grid, meeting the front at the rim
  const bp = [], bi = [], sj = 2, si = 2, bnx = nx / si, bny = ny / sj;
  for (let j = 0; j <= bny; j++) for (let i = 0; i <= bnx; i++) { const [x, y] = grid(j * sj, i * si), d = dedge(x, y), e = Math.min(1, d / .1), ed = Math.sqrt(1 - (1 - e) * (1 - e)); bp.push(x, y, -ed * (.05 + .05 * Math.min(1, d / .2) + .3 * Math.exp(-(((x - .07) / .2) ** 2 + ((y - .5) / .3) ** 2)))); }   // thin at the rim, bulging behind the bowl into the head
  for (let j = 0; j < bny; j++) for (let i = 0; i < bnx; i++) { const a = j * (bnx + 1) + i, b = a + 1, c = b + bnx + 1, d = a + bnx + 1; bi.push(a, c, b, a, d, c); }
  const back = new THREE.BufferGeometry(); back.setAttribute('position', new THREE.Float32BufferAttribute(bp, 3)); back.setIndex(bi); back.computeVertexNormals();
  return { front, back, tris: idx.length / 3 + bi.length / 3 }; }
defObject('marble-ear-clear', (g, x, y, z) => {
  const st = jtM('earPlinth', '#cdbf9e', { roughness: 1 }), stD = jtM('earPlinthD', '#b6a888', { roughness: 1 });
  box(1.05, .12, .86, stD, x, y, z - .06, g); box(.9, .2, .74, st, x, y + .12, z - .06, g);
  const E = jtEarSurface(), top = y + .32, ez = z + .12;
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, color: '#fbf8f2', roughness: .42, metalness: 0 });
  // the ear, turned a touch to the viewer's left so its depth shows
  for (const me of [add(E.front, m, x, top, ez, g), add(E.back, jtM('earBack', '#f1ece2', { roughness: .45, side: THREE.DoubleSide }), x, top, ez, g)]) me.rotation.y = -.12;
  // (owner-facing critic: the rough slab of head behind the ear clashed; removed, the ear's own rounded back shows)
  g.userData.tris = (g.userData.tris || 0) + E.tris;
  return top + 1.2; }, { label: 'Giant white marble ear on a plinth: helix rim, Y-shaped antihelix, concha bowl, tragus and lobe', origin: 'james 1:19', tags: ['ear', 'marble', 'statue', 'listening'], kind: 'object' });
