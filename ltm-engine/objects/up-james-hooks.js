// ---------- UP-JAMES-HOOKS: verse-hook objects for James (owner, 2026-12-10) ----------
// 1:26 "does not bridle his tongue": the library's grey donkey wearing a leather bridle, the bronze bit in its mouth and the reins hanging.
// 1:27 "visit orphans and widows in their affliction": a poor, worn widow and a ragged child sitting side by side (on the exedra's seat in town).
// Loaded after obj:up-quad (grey-donkey) and obj:up-c (upPerson). Every identifier starts with jh. No random calls: the town layout never moves.

// the donkey's head from its own shape (the same method as the aristocrat donkey in up-colossae2.js): forward = body centre -> head and ears.
// Returns the frame and the head's own points, so the bridle's straps can follow the face instead of cutting through it.
function jhHeadFrame(sub) {
  sub.updateWorldMatrix(true, true); const inv = sub.matrixWorld.clone().invert(), pts = [], v = new THREE.Vector3();
  sub.traverse(o => { if (!o.isMesh || o.userData.jhBridle) return; const q = o.geometry.attributes.position; for (let i = 0; i < q.count; i++) { v.fromBufferAttribute(q, i).applyMatrix4(o.matrixWorld).applyMatrix4(inv); pts.push(v.clone()); } });
  let ymax = -1e9, ymin = 1e9; for (const p of pts) { ymax = Math.max(ymax, p.y); ymin = Math.min(ymin, p.y); }
  const H = ymax - ymin, top = pts.filter(p => p.y > ymax - H * .22), c = new THREE.Vector3(); top.forEach(p => c.add(p)); c.divideScalar(top.length || 1);
  const body = new THREE.Vector3(); pts.forEach(p => body.add(p)); body.divideScalar(pts.length || 1);
  const fwd = new THREE.Vector3(c.x - body.x, 0, c.z - body.z).normalize(), lat = new THREE.Vector3(-fwd.z, 0, fwd.x);
  const F = p => p.x * fwd.x + p.z * fwd.z, L = p => p.x * lat.x + p.z * lat.z;
  const upper = pts.filter(p => p.y > ymin + H * .45); let best = -1e9; for (const p of upper) best = Math.max(best, F(p));
  const tip = upper.filter(p => F(p) > best - .07), m = new THREE.Vector3(); tip.forEach(p => m.add(p)); m.divideScalar(tip.length || 1);
  let my = 1e9; for (const p of tip) my = Math.min(my, p.y);
  const head = upper.filter(p => F(p) > best - .75), lat0 = L(m);
  // half-width of the head at a distance s back from the muzzle tip and a height yy (the widest point of that small slice)
  const halfW = (s, yy) => { let w = 0, n = 0; for (const p of head) if (Math.abs(best - F(p) - s) < .07 && Math.abs(p.y - yy) < .09) { w = Math.max(w, Math.abs(L(p) - lat0)); n++; } return n ? w : null; };
  // top of the head at a distance s back (for the strap over the poll)
  const topAt = s => { let t = -1e9; for (const p of head) if (Math.abs(best - F(p) - s) < .08) t = Math.max(t, p.y); return t > -1e9 ? t : null; };
  return { fwd, lat, muzzle: m, mouthY: my + .06, poll: c, ymax, best, lat0, halfW, topAt, F }; }

// args: [face] the direction the donkey looks, as a yaw in the room's own frame (0 = towards +z); omit to keep the library donkey's own angle
function jhBridledDonkey(g, x, y, z, face) {
  const pivot = new THREE.Group(); pivot.position.set(x, y, z); g.add(pivot);
  const sub = new THREE.Group(); pivot.add(sub); OBJECTS.get('grey-donkey').fn(sub, 0, 0, 0);
  if (face !== undefined && face !== null) { const f0 = jhHeadFrame(sub); pivot.rotation.y = face - Math.atan2(f0.fwd.x, f0.fwd.z); }
  const f = jhHeadFrame(sub);
  const leather = mat('jhLeather2', '#7a4a26', { roughness: .75 }), bronze = mat('jhBit', '#d29a44', { metalness: .45, roughness: .35 }), tassel = mat('jhTassel', '#b2392a');
  const back = Math.max(.34, f.best - f.F(f.poll)), up = Math.max(.16, f.poll.y - f.mouthY);
  // a point on the head's surface: s back from the muzzle tip, u above the mouth, on side sd (+1/-1), lifted 2.5 cm off the hide
  const P = (s, u, sd, extra = .025) => { const yy = f.mouthY + u, hw = f.halfW(s, yy) ?? f.halfW(s, yy + .06) ?? .14, l = f.lat0 + sd * (hw + extra), fw = f.best - s;
    return new THREE.Vector3(f.fwd.x * fw + f.lat.x * l, yy, f.fwd.z * fw + f.lat.z * l); };
  const strap = (pts, r = .016, m = leather) => { const t = add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), Math.max(8, pts.length * 4), r, 5, false), m, 0, 0, 0, sub); t.userData.jhBridle = 1; return t; };
  // the bit: a bronze bar through the corners of the mouth, a ring at each end
  const r0 = P(.1, 0, -1, .04), r1 = P(.1, 0, 1, .04);
  strap([r0, r1], .017, bronze);
  for (const rr of [r0, r1]) { const ring = add(new THREE.TorusGeometry(.055, .013, 6, 14), bronze, rr.x, rr.y, rr.z, sub); ring.rotation.y = Math.atan2(f.fwd.x, f.fwd.z); ring.userData.jhBridle = 1; }
  // the noseband: a loop round the muzzle, hugging it
  { const s = .17, ring = []; for (let k = 0; k <= 12; k++) { const a = k / 12 * Math.PI * 2, sd = Math.cos(a) >= 0 ? 1 : -1, u = up * (.18 + .16 * Math.sin(a)), p = P(s, u, sd, .02);
      const c = P(s, up * .18, 1, 0), c2 = P(s, up * .18, -1, 0), mid = c.clone().add(c2).multiplyScalar(.5), half = c.distanceTo(c2) / 2 + .02;
      ring.push(new THREE.Vector3(mid.x + f.lat.x * Math.cos(a) * half, f.mouthY + up * .18 + Math.sin(a) * (up * .2 + .03), mid.z + f.lat.z * Math.cos(a) * half)); void p; void sd; void u; }
    strap(ring); }
  // the cheekpieces: from each bit ring back along the jaw, then up behind the eye to the poll
  for (const sd of [-1, 1]) strap([P(.1, 0, sd, .04), P(back * .32, up * .12, sd), P(back * .62, up * .32, sd), P(back * .86, up * .7, sd), P(back * .96, up * .98, sd)]);
  // the headpiece over the poll, behind the ears
  { const s = back * .97, t = f.topAt(s) ?? f.poll.y, a = P(s, up * .98, -1), b = P(s, up * .98, 1), mid = a.clone().add(b).multiplyScalar(.5); mid.y = t + .03; strap([a, mid, b]); }
  // a red tassel on the headpiece, so the bridle reads from afar
  { const s = back * .97, t = f.topAt(s) ?? f.poll.y, c = P(s, 0, 1, -1e-3), cc = P(s, 0, -1, -1e-3); const tq = add(new THREE.ConeGeometry(.04, .12, 6), tassel, (c.x + cc.x) / 2, t + .09, (c.z + cc.z) / 2, sub); tq.userData.jhBridle = 1; }
  // the reins: from each ring in a slack loop back over the neck
  for (const sd of [-1, 1]) { const a = P(.1, 0, sd, .05), b = P(back * .7, -.2, sd, .08), c = P(back * 1.4, -.12, sd, .1), d = P(back * 1.9, .1, sd, .1); strap([a, b, c, d], .013); }
  return y + f.ymax + .05; }

// a poor, worn widow with a ragged child beside her, both sitting on a 0.5 m seat, turned a little towards each other. args: [turn]
function jhWidowAndChild(g, x, y, z, turn = 0) {
  const root = new THREE.Group(); root.position.set(x, y, z); root.rotation.y = turn; root.scale.setScalar(1.09); g.add(root);   // seated figures' seat is 0.46: x1.09 = a 0.5 m bench
  const patch = (p, col, px, py, pz, w, hh) => { const m = add(new THREE.BoxGeometry(w, hh, .012), mat('jhPatch' + col, col, { map: TEX.cloth }), px, py, pz, p); return m; };
  // the widow: grey hair under a dark, worn mantle, a faded patched tunic, an empty bowl in her lap
  const w = new THREE.Group(); w.position.set(-.3, 0, 0); w.rotation.y = .25; root.add(w);
  upPerson(w, '#5e5a54', { pose: 'sit', fem: true, veil: '#3e3c3a', hair: 3, skin: 1, arms: 'reach' });   // dark grey rags against the sandstone, one hand held out
  { const bowl = add(new THREE.SphereGeometry(.09, 10, 5, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat('jhBowl', '#9a6a3c', { side: THREE.DoubleSide }), .15, 1.0, .52, w); bowl.rotation.x = .2; }   // an empty begging bowl in that hand
  patch(w, '#8a7a5c', .1, .66, .21, .12, .11); patch(w, '#7a6a4c', -.12, .5, .23, .1, .13);
  // the child: smaller, a torn, too-big tunic in dun brown, bare head, leaning in at her side
  const c = new THREE.Group(); c.position.set(.36, .46 - .46 * .66, .02); c.rotation.y = -.3; c.scale.setScalar(.66); root.add(c);   // raised so the child sits ON the seat, feet dangling
  upPerson(c, '#d6c7a4', { pose: 'sit', hair: 2, skin: 1 });   // a pale, too-big, ragged tunic that stands out beside her
  patch(c, '#7a6a4c', .08, .78, .19, .14, .12); patch(c, '#9a8a6a', -.1, .6, .2, .1, .1);
  return y + 1.45; }

defObject('bridled-donkey', (g, x, y, z, face) => jhBridledDonkey(g, x, y, z, face), { label: 'Grey donkey wearing a leather bridle, the bronze bit in its mouth, reins hanging', origin: 'james 1:26', tags: ['donkey', 'bridle', 'bit', 'tongue', 'animal'], kind: 'animal' });
defObject('widow-and-child-seated', (g, x, y, z, turn) => jhWidowAndChild(g, x, y, z, turn || 0), { label: 'A poor, worn widow and a ragged child sitting side by side', origin: 'james 1:27', tags: ['widow', 'orphan', 'poor', 'child', 'woman', 'people'], kind: 'person' });
