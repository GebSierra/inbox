// ---------- the six districts of Galatians and the town round them (layout A, PLAN.md) ----------
// Each district is a walled plot on its own terrace. Its front wall faces the street and has two openings: the entrance on the
// left (plan x 228-300) and the exit on the right (460-532). Rooms (books/galatians.json): the first under the entrance
// (owner's rule), then up the left side, across the back and down the right side (clockwise), the last by the exit.
// Rooms are parts of one real structure (RULES.md): bays under one roof, one house round a courtyard, sections of one tent.
const GT = Math.PI / 2;
const gateOpen = i => { for (const [a, b] of [[228, 300], [460, 532]]) { const p = GW(i, a, 380), q = GW(i, b, 420);
  WALKWAYS.push([Math.min(p[0], q[0]), Math.min(p[1], q[1]), Math.max(p[0], q[0]), Math.max(p[1], q[1])]); } };
function plotWalls(i, h, th, m) { const t = th / GS / 2;
  pbox(i, 24, 736, 56 - t, 56 + t, -.15, h, m); pbox(i, 24 - t, 24 + t, 56, 400, -.15, h, m); pbox(i, 736 - t, 736 + t, 56, 400, -.15, h, m);
  for (const [a, b] of [[24, 228], [300, 460], [532, 736]]) pbox(i, a, b, 400 - t, 400 + t, -.15, h, m);
  gateOpen(i); }
const lintels = (i, h, m) => { pbox(i, 220, 308, 392, 408, h, .8, m); pbox(i, 452, 540, 392, 408, h, .8, m); };
const column = (i, px, py, h, r = .24) => { const [x, y, z] = GPOS(i, px, py); cyl(r, r * 1.08, h, 12, 'marble', x, y, z); };
const marker = (i, px, py, id, s = 1) => { const [x, y, z] = GPOS(i, px, py); galPut(id, x, z, GYAW(i), s, y); };

// ===== 1. THE TOWN GATE: a gate court inside the town wall; guard house, toll booth and stable are bays built against its walls =====
{
  const i = 0; plotWalls(i, 5, 1.4, stoneM);
  for (const [a, b] of [[204, 228], [300, 324], [436, 460], [532, 556]]) pbox(i, a, b, 384, 416, -.15, 7.5, stoneDkM);
  pbox(i, 204, 324, 384, 416, 5.4, 1.6, stoneDkM); pbox(i, 436, 556, 384, 416, 5.4, 1.6, stoneDkM);
  // bays under one roof against the side walls, partition walls between them, columns on the dividing lines
  pbox(i, 24, 222, 176, 394, 4, .4, roofM); pbox(i, 538, 736, 176, 304, 4, .4, roofM);
  for (const [a, b, y] of [[24, 214, 180], [24, 214, 280], [24, 214, 384], [546, 736, 180], [546, 736, 280]]) pbox(i, a, b, y - 4, y + 4, 0, 4, plasterM);
  for (const y of [180, 280, 384]) column(i, 214, y, 4); for (const y of [180, 280]) column(i, 546, y, 4);
  marker(i, 264, 190, 'street-lamp'); marker(i, 496, 190, 'street-lamp');
  zoneLabel(1, 'The Town Gate', ...GW(i, 380, 230));
}
// ===== 2. THE GREAT HOUSE: one house, roofed rooms round an open courtyard with columns =====
{
  const i = 1; plotWalls(i, 4, .6, plasterM); lintels(i, 3.4, 'wood');
  for (const [a, b, y] of [[24, 214, 176], [24, 214, 280], [546, 736, 176], [546, 736, 280]]) pbox(i, a, b, y - 4, y + 4, 0, 3.4, plasterM);
  for (const x of [214, 300, 460, 546]) pbox(i, x - 4, x + 4, 56, 168, 0, 3.4, plasterM);
  pbox(i, 24, 214, 56, 176, 0, 3.4, plasterM); pbox(i, 546, 736, 56, 176, 0, 3.4, plasterM); pbox(i, 546, 736, 280, 394, 0, 3.4, plasterM);
  pbox(i, 24, 736, 56, 176, 3.4, .35, roofM); pbox(i, 24, 222, 176, 400, 3.4, .35, roofM); pbox(i, 538, 736, 176, 400, 3.4, .35, roofM);
  for (const y of [176, 280, 394]) for (const x of [214, 546]) column(i, x, y, 3.4, .2);
  for (const x of [214, 300, 460, 546]) column(i, x, 170, 3.4, .2);
  { const [x, y, z] = GPOS(i, 380, 300); drape(x - 4.8, z - 3, x + 4.8, z + 3, 'path', .04); cyl(1, 1.05, .5, 20, stoneM, x, y, z); }   // the courtyard pavement and its basin
  marker(i, 264, 190, 'fig-tree-broad', .7); marker(i, 496, 190, 'big-jar');
  zoneLabel(2, 'The Great House', ...GW(i, 380, 230));
}
// ===== 3. THE OAK SQUARE: a public square, building fronts all round, the old oak and altar on its left, standing stones at its back =====
{
  const i = 2; plotWalls(i, 6, .8, plasterM); lintels(i, 4.2, stoneDkM);
  for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI, [x, y, z] = GPOS(i, 380 + Math.cos(a) * 70, 80 + Math.sin(a) * 10); box(.7, 1.9, .45, stoneDkM, x, y, z).rotation.y = a; }
  for (const y of [200, 260, 330]) column(i, 560, y, 4.5, .3);
  marker(i, 264, 190, 'street-lamp'); marker(i, 496, 190, 'street-lamp'); marker(i, 380, 190, 'stone-bench');
  zoneLabel(3, 'The Oak Square', ...GW(i, 380, 230));
}
// ===== the town round districts 1-3: walls with a gate at the bottom and a side gate at the top, houses up the east side of the street, the fortress at the top =====
{
  const H = 6, seg = (x0, z0, x1, z1, gaps = []) => { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.ceil(L / 6);
    for (let q = 0; q < n; q++) { const ax = x0 + (x1 - x0) * q / n, az = z0 + (z1 - z0) * q / n, bx = x0 + (x1 - x0) * (q + 1) / n, bz = z0 + (z1 - z0) * (q + 1) / n;
      if (gaps.some(([gx, gz]) => Math.hypot((ax + bx) / 2 - gx, (az + bz) / 2 - gz) < 4)) continue; wallSeg(ax, az, bx, bz, H, 1.6, stoneM, Math.min(heightAt(ax, az), heightAt(bx, bz)) - .6); } };
  seg(-26, 25, 45, 25, [[4.8, 25]]); seg(-26, -182, 45, -182); seg(-26, -182, -26, 25); seg(45, -182, 45, 25, [[45, -148]]);
  for (const [x, z] of [[-26, 25], [45, 25], [-26, -182], [45, -182], [.3, 25], [9.3, 25], [45, -152.5], [45, -143.5]]) box(3.4, H + 3, 3.4, stoneDkM, x, heightAt(x, z) - .6, z);
  box(9.6, 1.4, 1.8, stoneDkM, 4.8, heightAt(4.8, 25) + H - .6, 25); box(1.8, 1.4, 9.6, stoneDkM, 45, heightAt(45, -148) + H - .6, -148);
  WALKWAYS.push([1, 22, 8.6, 28], [42, -151.6, 48, -144.4]);
  // the fortress closing the top of the street
  { const y = heightAt(10, -168); wallSeg(-18, -180, 38, -180, 7, 1.4, stoneDkM, y); wallSeg(-18, -158, -4, -158, 7, 1.4, stoneDkM, y); wallSeg(24, -158, 38, -158, 7, 1.4, stoneDkM, y);
    wallSeg(-18, -180, -18, -158, 7, 1.4, stoneDkM, y); wallSeg(38, -180, 38, -158, 7, 1.4, stoneDkM, y); box(16, 12, 12, stoneM, 10, y, -171);
    for (const [x, z] of [[-18, -180], [38, -180], [-18, -158], [38, -158]]) box(4, 10, 4, stoneDkM, x, y, z); }
  // houses packed up the east side of the street, fronts to the street
  const hr = gRng(77); for (let z = 16; z > -142; z -= 8) for (let x = 13; x <= 38; x += 8.5) { if (hr() < .12) continue;
    flatHouse(x + hr(), z, 5 + hr() * 2.2, 5 + hr() * 2, 3 + hr() * 2.5, -GT, hr() < .5 ? mudM : plasterM, {}); }
  drape(2.4, -150.4, 7.2, 30, 'cobble', .05); drape(7.2, -150.4, 45, -145.6, 'cobble', .05);
}
// ===== 4. THE CARAVANSERAI: a walled yard outside the town; three goat-hair tents in it, each one tent split by curtains =====
{
  const i = 3; plotWalls(i, 4.5, 1, mudM); lintels(i, 3.8, 'wood');
  const tent = (x0, x1, y0, y1, open, curt, rug) => {
    pbox(i, x0 - 6, x1 + 6, y0 - 6, y1 + 6, 2.4, .12, tentRoofM); pbox(i, x0 + 4, x1 - 4, y0 + 4, y1 - 4, 0, .04, rug);
    if (open === 'S') { pbox(i, x0, x1, y0 - 1, y0 + 1, 0, 1.8, tentM); pbox(i, x0 - 1, x0 + 1, y0, y1, 0, 1.8, tentM); pbox(i, x1 - 1, x1 + 1, y0, y1, 0, 1.8, tentM);
      for (let k = 0; k < 4; k++) { const [x, y, z] = GPOS(i, x0 + (x1 - x0) * k / 3, y1); cyl(.08, .08, 2.5, 6, 'wood', x, y, z); }
      for (const px of curt) pbox(i, px - .5, px + .5, y0, y1 - 15, 0, 1.6, curtainM); }
    else { const xb = open === 'E' ? x0 : x1, xf = open === 'E' ? x1 : x0; pbox(i, xb - 1, xb + 1, y0, y1, 0, 1.8, tentM); pbox(i, x0, x1, y0 - 1, y0 + 1, 0, 1.8, tentM); pbox(i, x0, x1, y1 - 1, y1 + 1, 0, 1.8, tentM);
      for (let k = 0; k < 4; k++) { const [x, y, z] = GPOS(i, xf, y0 + (y1 - y0) * k / 3); cyl(.08, .08, 2.5, 6, 'wood', x, y, z); }
      for (const py of curt) pbox(i, open === 'E' ? x0 : x0 + 15, open === 'E' ? x1 - 15 : x1, py - .5, py + .5, 0, 1.6, curtainM); } };
  tent(30, 214, 176, 384, 'E', [280], rugRedM); tent(214, 546, 62, 168, 'S', [], reedM); tent(546, 730, 176, 384, 'W', [280], rugBlueM);
  { const [x, y, z] = GPOS(i, 380, 300); galPut('altar-smoke', x, z, 0, .6, y); cyl(.8, .9, .3, 10, stoneDkM, x, y, z); }
  { const [x, y, z] = GPOS(i, 380, 250); galPut('camel', x, z, GYAW(i) + 1.2, 1, y); }   // a camel resting in the yard
  zoneLabel(4, 'The Caravanserai', ...GW(i, 380, 230));
}
// ===== 5. THE VINEYARD TERRACES: low walls, a tower you walk into on the left, the thorn hedge along the back, vines on the right, the press in the middle =====
{
  const i = 4; plotWalls(i, 1.2, .5, stoneM);
  for (const p of [228, 300, 460, 532]) { const [x, y, z] = GPOS(i, p, 400); box(.6, 2.4, .6, stoneDkM, x, y, z); }
  // the wall tower (room 3): stone walls round the room, a doorway on the path side, a floor above
  pbox(i, 40, 208, 190, 194, 0, 8, stoneM); pbox(i, 40, 208, 266, 270, 0, 8, stoneM); pbox(i, 40, 44, 190, 270, 0, 8, stoneM);
  pbox(i, 204, 208, 190, 214, 0, 8, stoneM); pbox(i, 204, 208, 246, 270, 0, 8, stoneM); pbox(i, 204, 208, 214, 246, 3, 5, stoneM); pbox(i, 36, 212, 186, 274, 8, .4, stoneDkM);
  { const p = GW(i, 200, 214), q = GW(i, 212, 246); WALKWAYS.push([Math.min(p[0], q[0]), Math.min(p[1], q[1]), Math.max(p[0], q[0]), Math.max(p[1], q[1])]); }
  marker(i, 264, 190, 'olive-tree', .6); marker(i, 496, 190, 'stone-bench');
  zoneLabel(5, 'The Vineyard Terraces', ...GW(i, 380, 230));
}
// ===== 6. THE FARM QUARTER: low walls, the threshing floor on the left, the farmhouse with its porch at the back, the sheepfold on the right =====
{
  const i = 5; plotWalls(i, 1.2, .5, stoneM);
  for (const p of [228, 300, 460, 532]) { const [x, y, z] = GPOS(i, p, 400); box(.6, 2.4, .6, stoneDkM, x, y, z); }
  pbox(i, 300, 460, 60, 90, 0, 3.2, mudM); pbox(i, 296, 464, 56, 150, 3.2, .3, roofM);
  for (const x of [300, 353, 407, 460]) column(i, x, 148, 3.2, .18);
  { const [x, y, z] = GPOS(i, 124, 280); cyl(3.2, 3.2, .1, 28, mat('galThresh', '#b79f6b'), x, y, z); }
  { const [x, y, z] = GPOS(i, 636, 280); for (let k = 0; k < 12; k++) { if (k === 3) continue; const a = k / 12 * Math.PI * 2; box(1.3, .6, .5, stoneDkM, x + Math.cos(a) * 3.2, y, z + Math.sin(a) * 2.6).rotation.y = -a + GT; } }
  marker(i, 264, 190, 'olive-tree', .6); marker(i, 496, 190, 'som-plough');
  zoneLabel(6, 'The Farm Quarter', ...GW(i, 380, 230));
}
// ===== the open country outside the town: olive trees, cypresses, vineyards and fields; the road paved as a track =====
{
  const keep = [[-28, -184, 47, 27], ...[3, 4, 5].map(i => { const a = GW(i, 24, 56), b = GW(i, 736, 500); return [Math.min(a[0], b[0]) - 3, Math.min(a[1], b[1]) - 3, Math.max(a[0], b[0]) + 3, Math.max(a[1], b[1]) + 3]; })];
  scatter(48, -200, 160, 60, 90, keep, (x, z) => grnd() < .25 ? cypress(x, z, GR(.8, 1.1)) : tree(x, z, GR(.8, 1.15)));
  scatter(-60, -200, -30, 60, 30, [], (x, z) => tree(x, z, GR(.8, 1.1)));
  for (const [x, z] of [[100, -60], [104, -40], [100, -80], [108, 0], [104, 20]]) galPut('vineyard-rows', x, z, 0, 1);
  for (const [x, z] of [[100, 40], [118, 30]]) galPut('wheat-field', x, z, 0, 1.4);
  drape(63, -150.4, 67.4, 40, 'path', .05);
}
// ===== walking routes between districts (Next / Prev): out of one district's exit, along the street, in at the next one's entrance =====
for (let i = 1; i < 6; i++) { const pts = [GW(i - 1, 496, 480)]; if (i === 3) pts.push([4.8, -148], [45, -148], [65.2, -148]); pts.push(GW(i, 264, 480)); VIA[`${i + 1}.1`] = pts; }

for (let ch = 1; ch <= 6; ch++) buildRooms(ch);
