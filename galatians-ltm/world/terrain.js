// ---------- Galatians: the hill street (layout A, approved 2026-12-11; see galatians-ltm/PLAN.md) ----------
// One street climbs north (towards -z) up a walled hill town on terraces: 1 the Town Gate, 2 the Great House, 3 the Oak Square,
// with a fortress at the top. A side gate in the east wall leads out, and the road comes back south down the far side of the hill
// through open country: 4 the Caravanserai, 5 the Vineyard Terraces, 6 the Farm Quarter, finishing on the road at the bottom.
// Each district is a walled plot whose front faces the street; its plan is 712 x 344 "plan pixels" (0.06 m each), the same as
// prototype/index.html, and tools/gen-book.mjs turns the same frames into the rooms of books/galatians.json.
const SO = [0, 400];                     // unused (the synagogue origin in other towns)
const GZ = 40, TZ = 0, HX = 0, HZ = 400;  // engine: the player starts near (0, GZ + 16) before after.js moves them
const RAISED = [];
const WALKWAYS = [];
// district frames: o = the middle of the district's front wall, f = the direction its front faces (towards the street), r = the walking direction
const GFR = [{ o: [0, 0], f: [1, 0], r: [0, -1] }, { o: [0, -60], f: [1, 0], r: [0, -1] }, { o: [0, -120], f: [1, 0], r: [0, -1] },
  { o: [70, -120], f: [-1, 0], r: [0, 1] }, { o: [70, -60], f: [-1, 0], r: [0, 1] }, { o: [70, 0], f: [-1, 0], r: [0, 1] }];
const GS = 0.06;
const GW = (i, px, py) => { const c = GFR[i], lx = (px - 380) * GS, lz = (py - 400) * GS; return [c.o[0] + c.r[0] * lx + c.f[0] * lz, c.o[1] + c.r[1] * lx + c.f[1] * lz]; };
// the street: up the town (x 4.8), across the top (z -148), out of the side gate and down the country road (x 65.2)
const ROADS = [[[4.8, 50], [4.8, -148], [65.2, -148], [65.2, 50]]];
const ROAD = ROADS[0];
const ROAD_D = (x, z) => { let d = 1e9; for (const ROAD of ROADS) for (let i = 0; i < ROAD.length - 1; i++) { const [ax, az] = ROAD[i], [bx, bz] = ROAD[i + 1], dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1))); d = Math.min(d, Math.hypot(x - ax - dx * t, z - az - dz * t)); } return d; };
// terraces: flat where each district stands, ramps between; the town side climbs to the fortress, the country side falls away
const KT = [[60, 0], [22, 0], [-22, 0], [-38, 4], [-82, 4], [-98, 8], [-142, 8], [-152, 11], [-400, 11]];
const KC = [[60, 0], [22, 0], [-22, 0], [-38, 3.5], [-82, 3.5], [-98, 7], [-142, 7], [-152, 9.5], [-400, 9.5]];
const gKn = (K, z) => { for (let k = 0; k < K.length - 1; k++) { const [a, ya] = K[k], [b, yb] = K[k + 1]; if (z <= a && z >= b) return ya + (yb - ya) * (a - z) / (a - b); } return z > K[0][0] ? K[0][1] : K[K.length - 1][1]; };
const gSm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
function hRaw(x, z) {
  const t = gKn(KT, z), c = gKn(KC, z); let h = t + (c - t) * gSm(45, 58, x);
  // the hill falls away outside the walls to the west and rolls gently in the open country
  h -= Math.max(0, -26 - x) * .12;
  if (x > 95) h += Math.sin(x * .05) * Math.cos(z * .04) * .8 + Math.max(0, x - 110) * .06;
  return h;
}
const FLAT = [];
const heightAt = (x, z) => { let h = hRaw(x, z);
  for (const [cx, cz, hw, hd] of FLAT) { const dx = Math.max(0, Math.abs(x - cx) - hw), dz = Math.max(0, Math.abs(z - cz) - hd), d = Math.hypot(dx, dz);
    const fl = hRaw(cx, cz); if (d === 0) { h = fl; continue; }
    if (d < 5) { const w = 1 - d / 5, s = w * w * (3 - 2 * w); h = h * (1 - s) + fl * s; } }
  return h; };
