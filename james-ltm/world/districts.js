// ---------- the districts beyond the agora: models first, rooms later (owner, 2026-11-12) ----------
// Loaded after world/town.js (so nothing here moves the town's seeded random layout). Builders live in ltm-engine/objects/up-james-civic.js.
// Route: gate -> agora (1) -> south passage onto the avenue -> synagogue (2, off the avenue's east side) -> down to the harbour gate (3) ->
// west along the craftsmen's street (4) -> west gate -> the rich man's house at the head of the farm and vineyard (5).
{ // the two new gates in the city wall (openings cut in world/gate.js)
  jcWallGate(WALL_OPEN[1][0].a, WALL_OPEN[1][0].b);   // the west gate, out to the farm
  jcWallGate(WALL_OPEN[2][0].a, WALL_OPEN[2][0].b);   // the harbour gate, onto the quay
  WALKWAYS.push([-72, -34, -68, -24.5], [-4.6, -42, 4.6, -38]);
}
{ // roads: the craftsmen's street inside the west gate, the road out to the farm, the lane to the rich man's gate
  drape(-70, -30.5, -2.5, -27.5, 'path', .03); drape(-92, -30.5, -70, -27.5, 'path', .03); drape(-83.5, -27.5, -80.5, -21.5, 'path', .03);
}
// Paving that hugs the ground as it is drawn (owner 2026-12-23: bare earth showed through the avenue). drape() follows heightAt(), but the
// ground is a coarse mesh (1.73 m cells) whose flat faces rise above that curve in the hollows. half(z): optional half-width, for a road that narrows.
const jrGround = (x, z) => { const S = 520 / 300, a = (x + 245) / S, b = (z + 245) / S, i = Math.floor(a), j = Math.floor(b), u = a - i, v = b - j, h = (m, n) => heightAt(m * S - 245, n * S - 245);
  return u + v <= 1 ? h(i, j) + (h(i + 1, j) - h(i, j)) * u + (h(i, j + 1) - h(i, j)) * v : h(i + 1, j + 1) + (h(i, j + 1) - h(i + 1, j + 1)) * (1 - u) + (h(i + 1, j) - h(i + 1, j + 1)) * (1 - v); };
function jrPave(x0, z0, x1, z1, half) { const w = x1 - x0, d = z1 - z0, cx = (x0 + x1) / 2, g = new THREE.PlaneGeometry(w, d, Math.ceil(w / .5), Math.ceil(d / .5)); g.rotateX(-Math.PI / 2);
  const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const z = p.getZ(i) + z0 + d / 2, x = cx + p.getX(i) * (half ? half(z) / (w / 2) : 1); p.setXYZ(i, x, Math.max(heightAt(x, z), jrGround(x, z)) + .085, z); }
  g.computeVertexNormals(); const m = add(g, 'path'); m.castShadow = false; m.userData.nocol = 1; return m; }
{ jrPave(-4.1, -26, 4.1, 33.2, z => 2.55 + 1.55 * THREE.MathUtils.smoothstep(z, -7, -1));   // the avenue, narrowing smoothly into the harbour street
  jrPave(4, 27.4, 31, 30.4); jrPave(-62, 25, -4, 28.5); jrPave(-62, 45, -32, 48.5); jrPave(-48, -26, -44.5, 70); jrPave(-22, -26, -18.5, 22); }   // the lanes
{ // chapter 2: the synagogue, its courtyard steps on the avenue
  const syn = jcSynagogue(20, 14);
  RAISED.push(...syn.raised);
  drape(2.5, 27.4, 31, 30.4, 'path', .03);   // the lane from the back steps to the avenue
  WALKWAYS.push([15.2, 10.3, 16.8, 11.7], [21.9, 19, 23, 20.2], [23.9, 8.4, 28.1, 9.6]);   // the main door, the side door to the portico, the storeroom doorway
  RAISED.push([11, 1.2, 15.1, .9, heightAt(18.5, 14) + 1.3]);   // the steps up to the main door
  zoneLabel(2, 'The Synagogue', 24, 14);
  // walking routes into each room (world x, z); the synagogue's local frame is world - (20, 14)
  VIA['2.1'] = [[6, 50], [4, 40], [2, 34], [-.8, 27], [-.8, 18], [-2, 12]];                       // from the agora's south passage down the avenue to the steps
  VIA['2.2'] = [[1, 7.2], [5.2, 7]];                                                    // up the steps onto the courtyard
  VIA['2.3'] = [[13.5, 11], [17.2, 11]];                                                // through the main door into the hall
  VIA['2.4'] = [[26.1, 12.8]];                                                          // across the hall to the storeroom doorway
  VIA['2.5'] = [[27, 15], [24.4, 16.4], [22.6, 16.8], [22.4, 19.5], [22.4, 20.9]];   // round the hall, out by the side door onto the porch (you stand with your back to the building)
  VIA['2.6'] = [[29.7, 22], [29.7, 26.4]];                                                            // out between the columns, round the window wall, down the back steps
  buildRooms(2);
}
{ // chapter 5: the rich man's walled house, just outside the west gate among his fields
  jcRichHouse(-82, -13);
  WALKWAYS.push([-83.6, -23, -80.4, -21]);
}
{ // chapter 3: the harbour. The quay and mole are in world/harbour.js (deck top HARB_QT); here: walking on them, the rooms' built details, the rooms
  const QT = HARB_QT;
  RAISED.push([-44.35, 3.75, -11, 55, QT], [-60, 17.2, 31, 3.2, QT]);   // the quay deck (out over the water) and the mole
  { const sh = TN.ship(-1, -.35, -51, Math.PI / 2); sh.userData.moored = 1; }   // a ship moored along the quay, its stern (steering oar) at x -7: The Moorings
  { const g = new THREE.Group(); g.position.set(-10, QT, -44.65); scene.add(g);  // the fisherman's small fire: a ring of stones, embers and three flames
    for (let k = 0; k < 9; k++) { const a = k / 9 * Math.PI * 2, st = add(new THREE.DodecahedronGeometry(.13, 0), 'stoneDk', Math.cos(a) * .42, .06, Math.sin(a) * .42, g); st.scale.y = .7; }
    cyl(.32, .36, .05, 8, mat('ember', '#ff8a3a', { emissive: '#ff5a1a', emissiveIntensity: .8 }), 0, 0, 0, g);
    for (const [fx, fz, fs] of [[0, 0, 2.2], [.12, .08, 1.5], [-.1, -.06, 1.6]]) flame(g, fx, .04, fz, fs); }
  for (let k = 0; k < 5; k++) box(2.2, QT + 2.2 - (k + 1) * .32, .5, 'stone', -23, -2.2, -48.25 - k * .5);   // landing steps down to the water: The Landing Steps
  cyl(.22, .26, .7, 6, 'stoneDk', 32.9, QT, -66.55);                                                       // a bollard on the mole's edge: The Lighthouse
  zoneLabel(3, 'The Harbour', 0, -55);
  VIA['3.1'] = [[20, 29.2], [4.5, 29.2], [-.8, 24], [-.8, -38], [0, -41.5], [-3, -43.5]];        // from the back steps along the lane, down the avenue, out of the harbour gate
  VIA['3.2'] = [[-5.5, -43.5], [-16, -43.5]];                                                    // west along the quay, round the fire
  VIA['3.3'] = [[-16, -43.5], [-5.5, -43.5], [10, -43.5], [29, -44.2], [30.6, -50]];             // back east along the quay and out along the mole
  buildRooms(3);
}
{ // chapter 4: the craftsmen's street (owner approved the plan 2026-11-18, refs/plan/plan-ch4.png). A colonnaded street of open-fronted shops (Sardis), from the avenue
  // to the west gate: roadway z -30.5..-27.5 (paved above), porticoes on both sides, shop rows behind them (the south row backs onto the city wall).
  drape(-66, -33, -6, -30.5, 'path', .04); drape(-66, -27.5, -6, -25, 'path', .04);
  const cols = []; for (let x = -64; x <= -8; x += 4) cols.push(x);
  jcColonnade(cols, -27.3, -25, -66, -6); jcColonnade(cols, -30.7, -33, -66, -6);
  const units = [[-66, -60], [-60, -54], [-54, -48], [-48, -42], [-42, -34, 1], [-30, -22, 1], [-18, -12], [-12, -6]];
  const tints = ['#e2cfaa', '#d8b98c', '#e8dcc0', '#cfa77a', '#e6d2b0', '#d9c09a'];
  for (const [zf, zb] of [[-25, -19], [-33, -39]]) units.forEach(([xa, xb, open], i) => {
    const joined = i > 0 && units[i - 1][1] === xa;
    jcShopUnit(xa, xb, zf, zb, { open: !!open, left: !joined, col: open ? '#ecdcbe' : tints[(i + (zf > -30 ? 0 : 3)) % tints.length] }); });
  jcDressShop('smith', -26, -22, 1); jcDressShop('fuller', -38, -22, 1); jcDressShop('merchant', -38, -36, -1); jcDressShop('potter', -26, -36, -1);   // each trade's clutter, clear of the spots
  zoneLabel(4, "The Craftsmen's Street", -36, -29);
  VIA['4.1'] = [[30.6, -50], [29, -44.2], [10, -43.5], [0, -42.5], [0, -38], [-.8, -29.5], [-20, -29], [-26, -28.6]];   // back along the pier and quay, in at the harbour gate, west along the street
  VIA['4.2'] = [[-26, -28.8], [-38, -28.8]];
  VIA['4.3'] = [[-38, -29]];                                                     // across the street
  VIA['4.4'] = [[-38, -29.6], [-26, -29.6]];
  buildRooms(4);
}
{ // chapter 5: the rich man's house and the farm and vineyard, outside the west gate (owner 2026-11-18: "build chapter 5").
  // The road runs on west past the rich man's walled house (room 1) to his field (room 2, north of the road); across the road a low wall closes his vineyard,
  // with the winepress (room 3, far) and the watchtower (room 4, near) in it: you look over the wall from the road. Coming back east, the west gate is close.
  drape(-118, -30.5, -92, -27.5, 'path', .03);
  { const g = new THREE.Group(); scene.add(g); jcWinepress(g, -114.4, heightAt(-114.4, -40.3), -40.3); jcWatchtower(g, -98, heightAt(-98, -44), -44); }
  const soilT = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const k = c.getContext('2d'); k.fillStyle = '#fff'; k.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 900; i++) { const v = 120 + jcRand() * 110 | 0; k.fillStyle = `rgba(${v},${v * .85 | 0},${v * .7 | 0},.5)`; k.fillRect(jcRand() * 128, jcRand() * 128, 1 + jcRand() * 3, 1 + jcRand() * 2); }
    for (let i = 0; i < 8; i++) { k.fillStyle = 'rgba(90,60,35,.25)'; k.fillRect(0, i * 16 + 6, 128, 4); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; })();
  { const t2 = soilT.clone(); t2.needsUpdate = true; t2.repeat.set(17, 5.5); drape(-121, -45.6, -87, -34.6, mat('jcSoilT', '#9a7a52', { roughness: 1, map: t2 }), .02); }   // the vineyard's tilled soil, inside its wall
  { const g = new THREE.Group(); scene.add(g); const spots = [[-112, -38.5], [-98, -38.5], [-101, -22]]; const stone = jcPlasterMat('#b8a888'), tuft = mat('jcTuft', '#8a9a4a');   // stones and grass tufts in the vineyard and the field, clear of the rooms' squares
    for (let i = 0; i < 260; i++) { const inV = i < 150, x = inV ? -120 + jcRand() * 32 : -108 + jcRand() * 16, z = inV ? -45 + jcRand() * 10 : -27 + jcRand() * 10;
      if (spots.some(([sx, sz]) => Math.abs(x - sx) < 3.4 && Math.abs(z - sz) < 2.6)) continue; const y = heightAt(x, z);
      if (i % 3) { const st = add(new THREE.DodecahedronGeometry(.06 + jcRand() * .1, 0), stone, x, y + .03, z, g); st.scale.y = .6; st.userData.nocol = 1; }
      else { for (let k = 0; k < 4; k++) { const c = add(new THREE.ConeGeometry(.03, .25 + jcRand() * .15, 3), tuft, x + (k % 2) * .06, y + .12, z + (k > 1 ? .06 : 0), g); c.rotation.z = (k - 1.5) * .25; c.userData.nocol = 1; } } } }   // the vineyard's tilled soil, inside its wall
  upWheat(-96.6, -18.0, 7.5, 5.5, 0);                                                                 // the standing wheat in the field: room 2
  { const tr = OBJECTS.get('grapevine-trellis'); const g = new THREE.Group(); scene.add(g);      // rows of vines behind the winepress and the watchtower
    for (const zr of [-43.2, -44.8]) for (let x = -120; x <= -88; x += 3.2) { if (Math.abs(x + 98) < 2.4 && zr > -46) continue; tr.fn(g, x, heightAt(x, zr), zr, ...tr.args); } }
  { const g = new THREE.Group(); scene.add(g); const leaf = mat('jcCypress', '#3a5a2a', { roughness: .9 }), olive = mat('jcOliveLf', '#7a8a5a', { roughness: .9 });   // a dry-stone wall and a line of cypress and olive along the vineyard's far side
    for (let x = -121; x <= -87; x += 2.2) { const z = -46.6 + Math.sin(x) * .2, y = heightAt(x, z); box(2.3, .9, .6, jcPlasterMat('#a8987a'), x, y, -46.0, g);
      if ((Math.round(x * 10) % 3) === 0) { const c = add(new THREE.ConeGeometry(.9, 6.4, 7), leaf, x, y + 3.6, z, g); cyl(.12, .14, .5, 6, jcM.beam(), x, y, z, g); }
      else { cyl(.15, .2, 1.4, 6, mat('jcFigBark', '#8a8070'), x, y, z, g); const o = add(new THREE.IcosahedronGeometry(1.9, 0), olive, x, y + 2.9, z, g); o.scale.y = .8; const o2 = add(new THREE.IcosahedronGeometry(1.5, 0), olive, x + 1.1, y + 2.5, z - 1.2, g); o2.scale.y = .8; } } }
  zoneLabel(5, 'The Farm & Vineyard', -100, -30);
  VIA['5.1'] = [[-26, -29.4], [-66, -29], [-72, -29], [-82, -28.5], [-82, -22.8]];   // west along the street, out of the west gate, in at the rich man's gate
  VIA['5.2'] = [[-82, -23], [-82, -28.8], [-101, -28.8]];                              // back out of his gate and west along the road to his field
  VIA['5.3'] = [[-101, -29], [-112, -29]];                                             // on west, then turn to look over the vineyard wall
  buildRooms(5);
}