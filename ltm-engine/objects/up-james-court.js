// ---------- UP-JAMES-COURT: owner's object ideas for James 1 (2026-12-10), see james-ltm/PLAN.md N ----------

// ---- 1:6 the doubter like a wave of the sea: a sturdy iron-hooped barrel of choppy water with a toy ship rocking in the wind ----
function jkBarrelR(y) { const P = [[0, .38], [.2, .44], [.45, .48], [.7, .44], [.9, .4]]; for (let i = 1; i < P.length; i++) if (y <= P[i][0]) { const a = P[i - 1], b = P[i], f = (y - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * f; } return .4; }
function jkSeaBarrel(g, x, y, z) {
  const wd = mat('jkBarWood', '#b97a3e', { map: TEX.wood }), iron = mat('jkIron', '#34363b', { metalness: .5, roughness: .45 });
  const pts = [[0, 0], [.38, 0], [.44, .2], [.48, .45], [.44, .7], [.4, .9], [.35, .9], [.37, .82], [.4, .1], [0, .1]].map(p => new THREE.Vector2(p[0], p[1]));
  add(new THREE.LatheGeometry(pts, 14), mat('jkBarWoodD', '#b97a3e', { map: TEX.wood, side: THREE.DoubleSide }), x, y, z, g);
  for (const h of [.1, .3, .6, .82]) { const t = add(new THREE.TorusGeometry(jkBarrelR(h) + .012, .024, 5, 16), iron, x, y + h, z, g); t.rotation.x = Math.PI / 2; }
  const wy = y + .86, rnd = upRng(1601);
  add(new THREE.CylinderGeometry(.37, .37, .03, 14), mat('jkWater', '#2f8f9a', { roughness: .2 }), x, wy - .015, z, g);
  const wc = [mat('jkWv1', '#3aa6b0', { roughness: .2 }), mat('jkWv2', '#2a7fa8', { roughness: .2 }), mat('jkWv3', '#4cbf9c', { roughness: .2 })], foam = mat('jkFoam', '#f2fbfb', { roughness: .6 }), peaks = [];
  for (let i = 0; i < 11; i++) { const a = i * 2.4 + rnd(), r = i === 0 ? 0 : .1 + rnd() * .2, px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r, h = .09 + rnd() * .08, s = .1 + rnd() * .05;
    const c = add(new THREE.ConeGeometry(s, h, 5), wc[i % 3], px, wy + h / 2, pz, g); c.userData.dyn = 1; c.rotation.y = rnd() * 3;
    const f = add(new THREE.ConeGeometry(s * .45, h * .4, 5), foam, px, wy + h * .85, pz, g); f.userData.dyn = 1; peaks.push([c, f, wy, h, i]); }
  for (let i = 0; i < 6; i++) { const a = i * 1.1 + .4, r = .3 + rnd() * .05; add(new THREE.IcosahedronGeometry(.035, 0), foam, x + Math.cos(a) * r, wy + .015, z + Math.sin(a) * r, g).scale.set(1.5, .5, 1.5); }
  // the toy ship, bow towards the front right so the bellied sail shows
  const rock = new THREE.Group(); rock.position.set(x, wy + .02, z); rock.userData.dyn = 1; g.add(rock);
  const ship = new THREE.Group(); ship.rotation.y = -.7; ship.scale.setScalar(.78); rock.add(ship);
  const hullM = mat('jkHull', '#7a4a24', { map: TEX.wood, side: THREE.DoubleSide }), dkM = mat('jkHullD', '#4a2c14'), sailM = mat('jkSail', '#f3e8cc', { side: THREE.DoubleSide, map: TEX.cloth }), redM = mat('jkRed', '#b3262a', { side: THREE.DoubleSide });
  add(new THREE.SphereGeometry(1, 8, 5, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), hullM, 0, .07, 0, ship).scale.set(.34, .17, .13);
  const bow = add(new THREE.ConeGeometry(.08, .2, 4), hullM, .35, .095, 0, ship); bow.rotation.z = -Math.PI / 2 + .25; bow.scale.set(1, 1, .9);
  add(new THREE.CylinderGeometry(.13, .1, .05, 6), hullM, -.3, .12, 0, ship);
  box(.2, .1, .22, dkM, -.3, .1, 0, ship); box(.58, .025, .2, mat('jkDeck', '#c79a5c'), 0, .075, 0, ship);
  box(.6, .035, .02, dkM, 0, .14, .115, ship); box(.6, .035, .02, dkM, 0, .14, -.115, ship);
  cyl(.017, .02, .7, 5, mat('jkMast', '#4a2e16'), .02, .07, 0, ship);
  cyl(.012, .012, .5, 4, mat('jkMast', '#4a2e16'), .02, .62, 0, ship).rotation.x = Math.PI / 2;
  const sg = new THREE.PlaneGeometry(.46, .42, 6, 5), sp = sg.attributes.position; for (let i = 0; i < sp.count; i++) { const u = sp.getX(i) / .23, v = (sp.getY(i) + .21) / .42; sp.setZ(i, Math.max(0, (1 - u * u)) * .14 * Math.sin(v * Math.PI * .85 + .15)); }
  sg.computeVertexNormals(); const sail = add(sg, sailM, .04, .4, 0, ship); sail.rotation.y = Math.PI / 2;
  const pen = new THREE.Group(); pen.position.set(.02, .98, 0); ship.add(pen); pen.userData.dyn = 1;
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute([0, .05, 0, 0, -.02, 0, -.22, .015, 0], 3)); pg.computeVertexNormals(); add(pg, redM, 0, 0, 0, pen);
  FIRES.push({ update: t => {
    rock.position.y = wy + .02 + Math.sin(t * 1.3) * .03; rock.rotation.z = Math.sin(t * .9) * .07; rock.rotation.x = Math.sin(t * 1.1 + 1) * .05;
    pen.rotation.y = Math.sin(t * 5) * .25 + .2; sail.scale.z = 1 + Math.sin(t * 1.7) * .06;
    for (const [c, f, b, h, i] of peaks) { const k = 1 + Math.sin(t * 1.5 + i * 1.7) * .22; c.scale.y = k; c.position.y = b + h * k / 2; f.position.y = b + h * k * .85; } } });
  return wy + .84;
}
defObject('sea-barrel-rocking-ship', jkSeaBarrel, { label: 'Barrel of choppy sea with a rocking toy ship', origin: 'james 1:6', tags: ['water', 'container', 'ship'], kind: 'object' });

// ---- 1:9 the lowly brother, short and poor, who is nonetheless crowned ----
function jkLowlyMan(g, x, y, z) {
  const S = new THREE.Group(); S.position.set(x, y, z); S.scale.set(.95, .64, .95); g.add(S);
  upPerson(S, '#8a7a58', { skin: 1, hair: 1 });
  const sole = mat('upSole', '#3a2616'), leather = mat('upLeather', '#5a3a22');
  S.traverse(o => { if (o.isMesh && (o.material === sole || o.material === leather)) o.visible = false; });   // bare feet, no belt
  const rope = mat('jkRope', '#a8905a'), r = upRng(1602);
  const rb = add(new THREE.TorusGeometry(1, .02, 4, 14), rope, 0, .95, 0, S); rb.rotation.x = Math.PI / 2; rb.scale.set(.17, .11, 1);
  add(new THREE.CylinderGeometry(.014, .01, .22, 4), rope, .08, .84, .115, S).rotation.z = .1; add(new THREE.CylinderGeometry(.014, .01, .18, 4), rope, .12, .86, .1, S).rotation.z = -.15;
  const pc = ['#6a5a3c', '#9a8662', '#5e4e3a'];
  [[-.08, .7, .128, .1, .1], [.1, .6, .14, .09, .12], [-.06, .55, .146, .07, .06]].forEach(([px, py, pz, w, h], i) => { const p = box(w, h, .012, mat('jkPatch' + i, pc[i], { map: TEX.cloth }), px, py - h / 2, pz, S); p.rotation.z = (r() - .5) * .3; });
  box(.07, .1, .012, mat('jkPatch3', '#7e6a48', { map: TEX.cloth }), -.17, 1.1, .08, S).rotation.y = -.6;
  // the gold leaf crown, a little too big
  const gold = mat('jkGold', '#ffd23a', { metalness: .7, roughness: .25, emissive: '#aa7a10', emissiveIntensity: .35 });
  const C = new THREE.Group(); C.position.set(0, 1.58, .02); C.rotation.x = -.08; C.scale.set(1.15, 1.25, 1.15); S.add(C);
  const ring = add(new THREE.TorusGeometry(1, .02, 5, 16), gold, 0, 0, 0, C); ring.rotation.x = Math.PI / 2; ring.scale.set(.12, .13, 1);
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, big = Math.abs(Math.sin(a / 2 + Math.PI / 2)) > .98 || i === 3;
    const l = add(new THREE.ConeGeometry(.032, big ? .12 : .085, 4), gold, Math.sin(a) * .125, (big ? .06 : .04), Math.cos(a) * .135, C); l.scale.z = .35; l.rotation.set(Math.cos(a) * .35, a, -Math.sin(a) * .35); }
  return y + 1.17;
}
defObject('lowly-man-crowned', jkLowlyMan, { label: 'Short poor man proudly wearing a gold leaf crown', origin: 'james 1:9', tags: ['person', 'crown', 'humble'], kind: 'person' });

// ---- 1:10 the rich man fades like a flower: a patch of earth, one proud golden sunflower and three bowed down ----
function jkSunHead(g, x, y, z, R, petal, tilt, seedC) {
  const H = new THREE.Group(); H.position.set(x, y, z); H.rotation.x = tilt; g.add(H);
  const pm = mat('jkPet' + petal, petal, { side: THREE.DoubleSide }), n = 14;
  for (let k = 0; k < 2; k++) for (let i = 0; i < n; i++) { const a = (i + k * .5) / n * Math.PI * 2, rr = R * (k ? .78 : .86);
    const p = add(new THREE.ConeGeometry(R * .2, R * (k ? .8 : .95), 4), pm, Math.cos(a) * rr * .72, Math.sin(a) * rr * .72, -.01 * k, H); p.rotation.z = a - Math.PI / 2; p.scale.set(1, 1, .25); }
  const d = add(new THREE.CylinderGeometry(R * .5, R * .46, R * .22, 10), mat('jkSeed' + seedC, seedC, { roughness: .9 }), 0, 0, R * .08, H); d.rotation.x = Math.PI / 2;
  // the green back: a shallow dome of calyx with a ring of pointed green bracts behind the petals
  const cm = mat('jkCalyx', '#4f8a2e', { side: THREE.DoubleSide });
  const dome = add(new THREE.SphereGeometry(R * .55, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), cm, 0, 0, -R * .04, H); dome.rotation.x = -Math.PI / 2; dome.scale.y = .45;
  for (let i = 0; i < 12; i++) { const a = (i + .25) / 12 * Math.PI * 2, b = add(new THREE.ConeGeometry(R * .13, R * .45, 3), cm, Math.cos(a) * R * .55, Math.sin(a) * R * .55, -R * .07, H); b.rotation.z = a - Math.PI / 2; b.scale.z = .3; }
  return H;
}
function jkSunflowers(g, x, y, z) {
  const stem = mat('jkStem', '#4f8a2e'), leaf = mat('jkLeaf', '#3f7a28', { side: THREE.DoubleSide }), soil = mat('jkSoil', '#5a3b22', { roughness: 1 }), r = upRng(1603);
  add(new THREE.CylinderGeometry(.6, .66, .1, 10), soil, x, y + .05, z, g); add(new THREE.CylinderGeometry(.5, .6, .06, 10), mat('jkSoil2', '#6a4529'), x, y + .12, z, g);
  for (let i = 0; i < 7; i++) { const a = i * .9 + .3, rr = .35 + r() * .2; add(new THREE.IcosahedronGeometry(.06, 0), soil, x + Math.cos(a) * rr, y + .13, z + Math.sin(a) * rr, g).scale.y = .6; }
  // broad heart-shaped leaves on short stalks, in neat opposite pairs, tilted a little up
  const leafG = (() => { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.bezierCurveTo(-.09, -.04, -.17, .06, -.13, .16); sh.bezierCurveTo(-.1, .24, -.04, .3, 0, .36);
    sh.bezierCurveTo(.04, .3, .1, .24, .13, .16); sh.bezierCurveTo(.17, .06, .09, -.04, 0, 0); return new THREE.ShapeGeometry(sh, 6); })();
  const lf = (px, py, pz, s, ry) => { const G = new THREE.Group(); G.position.set(px, py, pz); G.rotation.y = ry; g.add(G);
    const st = add(new THREE.CylinderGeometry(.012, .016, .1, 5), stem, 0, .02, .05, G); st.rotation.x = 1.0;
    const l = add(leafG, leaf, 0, .04, .09, G); l.rotation.x = .8; l.scale.setScalar(s); };
  // the big one in the middle
  const T = 1.78; cyl(.04, .055, T, 6, stem, x, y + .1, z, g);
  for (const [h, a, s] of [[.45, .7, 1.35], [.9, .7 + Math.PI / 2, 1.15], [1.3, .7, .95]]) for (const k of [0, Math.PI]) lf(x + Math.sin(a + k) * .04, y + .1 + h, z + Math.cos(a + k) * .04, s, a + k);
  const head = jkSunHead(g, x, y + .1 + T, z + .05, .38, '#ffc61a', -.12, '#4a2a10');
  add(new THREE.SphereGeometry(.06, 6, 4), stem, x, y + .1 + T - .02, z - .02, g);
  // three bowed down
  [[-.46, .12, 1.15, -.2], [.46, .02, 1.05, .2], [-.05, .38, .95, 0]].forEach(([dx, dz, h, tw], i) => {
    const sx = x + dx, sz = z + dz, out = (dx || .05) < 0 ? -1 : 1, ex = sx + (i === 2 ? .05 : out * .22), ey = y + .1 + h - .42;
    const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(sx, y + .1, sz), new THREE.Vector3(sx, y + .1 + h * .6, sz), new THREE.Vector3(sx + (ex - sx) * .35, y + .1 + h + .02, sz + .1), new THREE.Vector3(ex, ey + .16, sz + .26)]);
    add(new THREE.TubeGeometry(curve, 12, .034, 6), stem, 0, 0, 0, g);
    for (const k of [0, Math.PI]) lf(sx + Math.sin(1.9 + k) * .03, y + .1 + h * .38, sz + Math.cos(1.9 + k) * .03, .9, 1.9 + k);
    const bh = jkSunHead(g, ex, ey, sz + .3, .35, ['#e0aa2a', '#d49e26', '#dba82c'][i], .45, '#3a2412'); bh.rotation.y = tw * 1.5;
  });
  return y + .1 + T + .4;
}
defObject('sunflowers-humbled', jkSunflowers, { label: 'Golden sunflower with three bowed-down sunflowers', origin: 'james 1:10', tags: ['plant', 'flower'], kind: 'plant' });
