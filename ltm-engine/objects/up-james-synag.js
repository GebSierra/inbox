// ---------- UP-JAMES-SYNAG: the owner's picks for James 2:1-16 (2026-12-22, james-ltm/INSTRUCTIONS.md #57) ----------
// Never calls R() or rnd(): variation comes from upRng(). Every identifier starts js2. In a room's own frame +z points at the viewer.
const js2V = (x, y, z) => new THREE.Vector3(x, y, z);
const js2G = (g, x, y, z, ry = 0, s = 1) => { const q = new THREE.Group(); q.position.set(x, y, z); q.rotation.y = ry; q.scale.setScalar(s); g.add(q); return q; };
const js2Free = m => { m.userData.nocol = 1; m.userData.dyn = 1; m.castShadow = false; return m; };
const js2M = {
  oak: () => mat('js2Oak', '#7a4526', { map: jcGrainTex2(), roughness: .6 }), oakDk: () => mat('js2OakDk', '#53301c', { map: jcGrainTex2(), roughness: .6 }),
  gold: () => mat('js2Gold', '#e8b63c', { metalness: .55, roughness: .3, emissive: '#5a3c08', emissiveIntensity: .45 }),
  mud: () => mat('js2Mud', '#4a2f1a', { roughness: .35 }), red: () => mat('js2Heart', '#d8202c', { roughness: .35, emissive: '#8a0a14', emissiveIntensity: .7 }) };
function jcGrainTex2() { return upTex('js2Grain', 128, 128, (c, w, h, r) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); for (let i = 0; i < 46; i++) { const y = r() * h; c.strokeStyle = `rgba(60,30,10,${.08 + r() * .2})`; c.lineWidth = 1 + r() * 2; c.beginPath(); c.moveTo(0, y); c.bezierCurveTo(w * .3, y + r() * 8 - 4, w * .6, y + r() * 8 - 4, w, y); c.stroke(); } }); }
function js2Tube(g, pts, r, m, seg = 24) { const t = add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), seg, r, 6, false), m, 0, 0, 0, g); t.userData.nocol = 1; return t; }

// the ragged man of 2:3, 2:5 (and the far end of 2:6's rope): always the same tunic, hair, skin and patches
function js2Ragged(g, opts) { upPerson(g, '#8a7a62', { hair: 2, skin: 1, ...opts }); const lo = opts.floor ? -.79 : opts.pose === 'sit' ? -.38 : 0;
  for (const [px, py, pz, w, h, c] of [[.08, 1.12, .125, .1, .1, '#5f5138'], [-.09, .98, .13, .08, .1, '#b09a72'], ...(lo ? [] : [[.07, .68, .15, .11, .13, '#b09a72'], [-.1, .62, .145, .1, .1, '#5f5138']])]) { const p = add(new THREE.BoxGeometry(w, h, .012), mat('js2P' + c, c, { map: TEX.cloth }), px, py + lo, pz, g); p.rotation.z = px * 2; p.userData.nocol = 1; } }

// a judge's gavel: a banded head resting on its sounding block, the handle rising to one side. broken: the handle has snapped and the head lies on its side
function js2Gavel(g, x, y, z, s = 1, broken = false) { const q = js2G(g, x, y, z, 0, s), ok = js2M.oak(), dk = js2M.oakDk(), gd = js2M.gold();
  cyl(.5, .56, .1, 20, dk, 0, 0, 0, q); cyl(.44, .5, .09, 20, ok, 0, .1, 0, q); cyl(.505, .505, .025, 20, gd, 0, .085, 0, q);
  const head = js2G(q, broken ? -.12 : 0, .19 + .24, 0); head.rotation.z = broken ? .12 : 0; const H = new THREE.Group(); H.rotation.z = Math.PI / 2; head.add(H);
  for (const [r0, r1, h, yy, m] of [[.2, .2, .5, -.25, ok], [.24, .24, .13, -.4, ok], [.24, .24, .13, .27, ok], [.25, .25, .035, -.27, gd], [.25, .25, .035, .235, gd], [.21, .24, .05, -.45, dk], [.24, .21, .05, .4, dk]]) cyl(r0, r1, h, 16, m, 0, yy, 0, H);
  const rod = (p, len) => { cyl(.05, .042, len, 10, ok, 0, 0, 0, p); };
  if (!broken) { const h = js2G(head, 0, 0, 0); h.rotation.set(.95, .5, 0); rod(h, 1.15); add(new THREE.SphereGeometry(.075, 10, 8), dk, 0, 1.17, 0, h); cyl(.056, .056, .04, 10, gd, 0, .95, 0, h); }
  else { const jag = (p, y0, up) => { for (let k = 0; k < 5; k++) { const c = add(new THREE.ConeGeometry(.02, .1 + (k % 3) * .04, 4), mat('js2Splint', '#d8b078'), Math.cos(k * 1.26) * .026, y0, Math.sin(k * 1.26) * .026, p); if (!up) c.rotation.x = Math.PI; } };
    const a = js2G(head, 0, 0, 0); a.rotation.set(.95, .5, 0); rod(a, .42); jag(a, .45, true);
    const b = js2G(q, .62, .06, .5); b.rotation.set(0, .5, Math.PI / 2); rod(b, .62); jag(b, .65, true); add(new THREE.SphereGeometry(.075, 10, 8), dk, 0, 0, 0, b); }
  return y + .9 * s; }

// the two stone tablets of the law, round-topped, I-V and VI-X; cracked: deep dark cracks run right through both
function js2Tablets(g, x, y, z, s = 1, cracked = false) { const q = js2G(g, x, y, z, 0, s);
  for (const [i, sd] of [[0, -1], [1, 1]]) { const sh = new THREE.Shape(); sh.moveTo(-.24, 0); sh.lineTo(.24, 0); sh.lineTo(.24, .6); sh.absarc(0, .6, .24, 0, Math.PI); sh.lineTo(-.24, 0);
    const tex = upTex('js2Tab' + i + cracked, 256, 448, (c, w, h, r) => { c.fillStyle = '#c9beaa'; c.fillRect(0, 0, w, h); for (let k = 0; k < 700; k++) { c.fillStyle = `rgba(${r() < .5 ? '90,80,64' : '240,232,214'},.16)`; c.fillRect(r() * w, r() * h, 2 + r() * 5, 2 + r() * 4); }
      c.fillStyle = '#4a4034'; c.font = 'bold 50px Georgia, serif'; c.textAlign = 'center'; (i ? ['VI', 'VII', 'VIII', 'IX', 'X'] : ['I', 'II', 'III', 'IV', 'V']).forEach((t, k) => c.fillText(t, w / 2, 122 + k * 72));
      if (cracked) { const run = (a, b, wd, d) => { c.strokeStyle = '#17110c'; c.lineWidth = wd; c.lineJoin = 'miter'; c.beginPath(); c.moveTo(a, b); const pts = []; for (let k = 0; k < 9; k++) { a += d[0] * (14 + r() * 26); b += d[1] * (18 + r() * 24) + (r() - .5) * 30; c.lineTo(a, b); pts.push([a, b]); } c.stroke(); return pts; };
        const m = run(w * (i ? .8 : .2), 0, 9, [i ? -.55 : .55, 1.6]); run(...m[2], 5, [i ? 1 : -1, .5]); run(...m[4], 5, [i ? -1 : 1, .35]); run(...m[5], 4, [i ? .9 : -.9, .9]); run(i ? w : 0, h * .3, 5, [i ? -1 : 1, .15]); } });
    const geo = new THREE.ExtrudeGeometry(sh, { depth: .11, bevelEnabled: true, bevelSize: .015, bevelThickness: .015, bevelSegments: 1, curveSegments: 10 }); const uv = geo.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setXY(k, (uv.getX(k) + .24) / .48, uv.getY(k) / .84);
    const t = add(geo, mat('js2Tablet' + i + cracked, '#ffffff', { map: tex, roughness: .95 }), sd * .28, 0, -.055, q); t.rotation.y = -sd * .14; t.rotation.z = -sd * .03; }
  return y + .86 * s; }

// shafts of golden light falling from a height; gap: a blank vertical strip straight down the middle, so the light is split in two
function js2Beams(g, x, y, z, { h = 3, w0 = .5, w1 = 1.6, gap = 0, op = .5, seed = 3 } = {}) { const q = js2G(g, x, y, z), r = upRng(seed);
  const tex = upTex('js2Beam', 32, 128, (c, w, hh) => { const im = c.createImageData(w, hh); for (let j = 0; j < hh; j++) for (let i = 0; i < w; i++) { const u = 1 - Math.abs(i / (w - 1) * 2 - 1), v = j / (hh - 1), k = (j * w + i) * 4; im.data[k] = 255; im.data[k + 1] = 232; im.data[k + 2] = 168; im.data[k + 3] = 255 * Math.pow(u, 1.3) * (.95 - .6 * v) * Math.min(1, (1 - v) * 7); } c.putImageData(im, 0, 0); });
  if (typeof ufxSoftAO === 'function') ufxSoftAO();
  const M = mat('js2BeamM' + op, '#ffe3a0', { map: tex, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, emissive: '#ffd070', emissiveIntensity: .7, emissiveMap: tex });
  for (const sd of [-1, 1]) for (let k = 0; k < 4; k++) { const a = gap / 2 + (w0 / 2) * (k / 4), b = gap / 2 + (w0 / 2) * ((k + 1) / 4), c = gap / 2 + (w1 / 2) * (k / 4), d = gap / 2 + (w1 / 2) * ((k + 1) / 4 + .04), zz = (k % 2 ? .08 : -.08) + r() * .04;
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute([sd * a, h, zz, sd * b, h, zz, sd * d, 0, zz, sd * c, 0, zz], 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 1, 1, 1, 1, 0, 0, 0], 2)); geo.setIndex([0, 1, 2, 0, 2, 3]); geo.computeVertexNormals();
    const m = js2Free(add(geo, M, 0, 0, 0, q)); m.receiveShadow = false; m.renderOrder = 4; if (typeof UFX !== 'undefined') UFX.soft.add(m); }
  return y + h; }

function js2HeartGeo(s, d = .3) { const h = new THREE.Shape(); h.moveTo(0, -.5); h.bezierCurveTo(-.2, -.3, -.56, -.05, -.5, .22); h.bezierCurveTo(-.44, .5, -.1, .5, 0, .24); h.bezierCurveTo(.1, .5, .44, .5, .5, .22); h.bezierCurveTo(.56, -.05, .2, -.3, 0, -.5); return new THREE.ExtrudeGeometry(h, { depth: d * .5, bevelEnabled: true, bevelSize: .06, bevelThickness: d * .3, bevelSegments: 3, curveSegments: 8 }).translate(0, 0, -d * .25).scale(s, s, s); }
const js2Bob = (o, y0, amp, sp, ph = 0) => { o.userData.dyn = 1; o.traverse(q => { q.userData.dyn = 1; q.userData.nocol = 1; }); FIRES.push({ update(t) { o.position.y = y0 + Math.sin(t * sp + ph) * amp; } }); };

// 2:1 a blindfolded greeter, arms wide to everyone, under light that is split down the middle
function js2Greeter(g, x, y, z) { js2Beams(g, x, y, z - .35, { h: 3.6, w0: 1.0, w1: 1.7, gap: .34, op: .6 });
  const q = js2G(g, x, y, z, 0, 1.08); upPerson(q, '#e6dcc0', { hair: 1, skin: 2, cloak: '#2f5a8a', wrists: s => [UPV(s * .5, 1.17, .24), UPV(s * .4, -1, -.3), [0, .4, 1]] });
  const b = add(new THREE.CylinderGeometry(.1, .1, .06, 14, 1, true), mat('js2Blind', '#a01c24', { side: THREE.DoubleSide, map: TEX.cloth }), 0, 1.44, .022, q); b.scale.set(.92, 1, 1.15);
  for (const s of [-1, 1]) { const t = add(new THREE.BoxGeometry(.035, .2, .012), mat('js2Blind', '#a01c24'), s * .03, 1.35, -.11, q); t.rotation.set(.2, 0, s * .25); }
  return y + 1.75; }

// 2:3 the ragged man on the floor at the foot of an empty, cushioned footstool. A rope is tied round his waist (2:6 has the other end)
function js2FloorMan(g, x, y, z) { const m = js2G(g, x - .25, y, z + .05, .1, 1.1); js2Ragged(m, { pose: 'sit', floor: true, wrists: s => [UPV(s * .13, 1.12, .34), UPV(s, -.3, -.2), [0, 1, 0]] });
  add(new THREE.LatheGeometry([[0, 0], [.07, 0], [.11, .05], [.12, .08]].map(p => new THREE.Vector2(...p)), 12), mat('js2Bowl', '#8a4a2a', { side: THREE.DoubleSide }), .38, 0, .3, m);
  const ro = mat('js2Rope', '#d2b070', { roughness: .9 }); for (const k of [0, 1]) { const t = add(new THREE.TorusGeometry(.19, .024, 6, 16), ro, 0, .15 + k * .045, .0, m); t.rotation.x = Math.PI / 2; t.scale.y = .8; t.userData.nocol = 1; }
  const f = js2G(g, x + .68, y, z - .1, -.2), w = js2M.oak(); box(.62, .07, .5, w, 0, .4, 0, f); for (const a of [-.25, .25]) for (const b of [-.19, .19]) cyl(.03, .04, .4, 8, w, a, 0, b, f);
  const c = add(new THREE.SphereGeometry(.3, 14, 8), mat('js2Cush', '#9a2434', { map: TEX.cloth }), 0, .53, 0, f); c.scale.set(1, .32, .8); for (const a of [-1, 1]) for (const b of [-1, 1]) add(new THREE.SphereGeometry(.035, 6, 5), js2M.gold(), a * .27, .5, b * .2, f);
  return y + 1.15; }

// 2:4 a big gavel, and over it a blood-red thought cloud with evil eyes and a jagged grin
function js2EvilThought(g, x, y, z) { js2Gavel(g, x, y, z, .95);
  const A = mat('js2Ev', '#a80f16', { roughness: .8, emissive: '#6a0208', emissiveIntensity: .75 }), B = mat('js2EvDk', '#5a060c', { roughness: .9, emissive: '#2a0004', emissiveIntensity: .6 }), Y = mat('js2EvEye', '#ffd23a', { emissive: '#ffae00', emissiveIntensity: 1 }), K = mat('js2EvK', '#120204');
  const ball = (r, px, py, pz, m, p) => add(new THREE.IcosahedronGeometry(r, 1), m, px, py, pz, p);
  const tr = js2G(g, x, y, z); ball(.06, .1, 1.18, .05, A, tr); ball(.1, .02, 1.36, .02, A, tr); tr.traverse(o => { o.userData.nocol = 1; });
  const c = js2G(g, x, y + 1.95, z, 0, .86); for (const [px, py, pz, r, d] of [[0, 0, 0, .4, 0], [-.4, -.04, 0, .29, 0], [.42, -.02, 0, .3, 0], [-.22, .24, -.03, .29, 0], [.2, .27, -.03, .31, 0], [-.62, -.1, -.04, .18, 1], [.65, -.08, -.04, .18, 1], [-.2, -.24, -.02, .24, 1], [.22, -.24, -.02, .24, 1], [0, .4, -.1, .2, 1]]) ball(r, px, py, pz, d ? B : A, c);
  for (const s of [-1, 1]) { const e = add(new THREE.CircleGeometry(.13, 3), Y, s * .19, .1, .41, c); e.rotation.z = s > 0 ? .55 : Math.PI - .55 + Math.PI / 3 * 0; e.scale.y = .8; add(new THREE.CircleGeometry(.035, 8), K, s * .17, .09, .425, c); const bw = box(.27, .05, .04, K, s * .2, .2, .4, c); bw.rotation.z = s * .5; }
  { const s = new THREE.Shape(), n = 7; s.moveTo(-.28, -.08); for (let k = 1; k <= n; k++) s.lineTo(-.28 + .56 * k / n, k % 2 ? -.15 : -.08); for (let k = n; k >= 0; k--) s.lineTo(-.28 + .56 * k / n, k % 2 ? -.27 : -.19); add(new THREE.ShapeGeometry(s), K, 0, 0, .42, c); }
  js2Bob(c, y + 1.95, .05, 1.1); return y + 2.6; }

// 2:5 the same ragged man, standing now, hugging a gold key as tall as he is: heir of the kingdom
function js2KeyMan(g, x, y, z) { const m = js2G(g, x, y, z); js2Ragged(m, { wrists: s => [UPV(s > 0 ? .33 : .22, s > 0 ? 1.2 : .95, .3), UPV(s, -.6, -.3), [0, 0, 1]] });
  const k = js2G(m, .27, 0, .34), gd = js2M.gold(); k.rotation.z = -.1; cyl(.045, .045, 1.45, 12, gd, 0, .04, 0, k);
  for (const h of [.32, 1.28, 1.44]) cyl(.075, .075, .05, 12, gd, 0, h, 0, k); add(new THREE.TorusGeometry(.2, .05, 10, 22), gd, 0, 1.7, 0, k); for (const s of [-1, 1]) add(new THREE.TorusGeometry(.1, .038, 8, 16), gd, s * .24, 1.6, 0, k);
  for (const [h, w] of [[.06, .28], [.19, .2]]) box(w, .085, .06, gd, w / 2, h, 0, k); box(.06, .2, .06, gd, .25, .06, 0, k);
  return y + 1.2; }

// 2:6 the rich man of 2:2 hauling on a rope, heels dug into a puddle of mud. to: [dx, dy, dz] from here to the man at the other end
function js2RopePull(g, x, y, z, to) { const [dx, dy, dz] = to || [2.6, .2, 0], yaw = Math.atan2(dx, dz), md = js2M.mud(), r = upRng(26);
  const sh = new THREE.Shape(); for (let k = 0; k <= 22; k++) { const a = k / 22 * Math.PI * 2, q = .82 + .13 * Math.sin(a * 3) + .07 * Math.sin(a * 7 + 1); k ? sh.lineTo(Math.cos(a) * q, Math.sin(a) * q * .8) : sh.moveTo(q, 0); }
  const p = add(new THREE.ExtrudeGeometry(sh, { depth: .02, bevelEnabled: true, bevelSize: .03, bevelThickness: .015, bevelSegments: 1 }), md, x, y + .005, z, g); p.rotation.x = -Math.PI / 2; p.userData.nocol = 1;
  for (let k = 0; k < 9; k++) { const a = r() * 6.3, b = add(new THREE.SphereGeometry(.05 + r() * .06, 7, 5), md, x + Math.cos(a) * .7, y + .03, z + Math.sin(a) * .55, g); b.scale.y = .5; b.userData.nocol = 1; }
  const m = js2G(g, x, y + .02, z, yaw, 1.08), lean = js2G(m, 0, 0, 0); lean.rotation.x = -.3; upPerson(lean, '#5a2a6a', { cloak: '#c9a24a', hair: 1, ring: true, pose: 'walk', wrists: s => [UPV(s * .05, 1.02, s > 0 ? .42 : .3), UPV(s, -.5, -.3), [0, 1, 0]] });
  for (const s of [-1, 1]) { const b = add(new THREE.SphereGeometry(.1, 8, 6), md, s * .09, .05, .2 * -s + .05, m); b.scale.set(.9, .7, 1.5); }
  lean.updateWorldMatrix(true, false); g.updateWorldMatrix(true, false); const inv = g.matrixWorld.clone().invert(), W = (a, b, c) => js2V(a, b, c).applyMatrix4(lean.matrixWorld).applyMatrix4(inv), h1 = W(0, 1.03, .5), h0 = W(0, 1.0, .26), tail = W(.06, .7, .1), e = js2V(x + dx, y + dy, z + dz), ro = mat('js2Rope', '#d2b070', { roughness: .9 });
  js2Tube(g, [js2V(x + .2, y + .06, z + .55), tail, h0, h1, h1.clone().lerp(e, .5).add(js2V(0, -.05, 0)), e], .03, ro, 48);
  return y + 1.7; }

// 2:7 a great gold plaque with the honourable name, and the mud the rich man kicks up flying at it. from: [dx, dy, dz] to the puddle
function js2NamePlaque(g, x, y, z, from, sc = 1) { const q = js2G(g, x, y, z, 0, sc), gd = js2M.gold(), md = js2M.mud(), W = 1.9, H = .85, B = .75;
  for (const s of [-1, 1]) { cyl(.05, .06, B + H + .12, 10, js2M.oakDk(), s * (W / 2 - .12), 0, -.09, q); box(.34, .07, .34, js2M.oakDk(), s * (W / 2 - .12), 0, -.09, q); }
  const tex = upTex('js2Name', 512, 224, (c, w, h) => { const gr = c.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#f6d676'); gr.addColorStop(.5, '#e2ae3a'); gr.addColorStop(1, '#f2cc62'); c.fillStyle = gr; c.fillRect(0, 0, w, h); c.strokeStyle = '#8a5c10'; c.lineWidth = 7; c.strokeRect(16, 16, w - 32, h - 32); c.font = 'bold 128px Georgia, serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff0b0'; c.fillText('JESUS', w / 2 + 3, h / 2 + 11); c.fillStyle = '#5a3606'; c.fillText('JESUS', w / 2, h / 2 + 7); });
  box(W, H, .08, gd, 0, B, 0, q); const f = add(new THREE.PlaneGeometry(W - .06, H - .06), mat('js2NameM', '#ffffff', { map: tex, metalness: .25, roughness: .4, emissive: '#4a3208', emissiveIntensity: .35 }), 0, B + H / 2, .046, q); f.userData.nocol = 1;
  const splat = (px, py, s, sd) => { const r = upRng(sd), P = []; for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2, R = s * (k % 2 ? .62 : .85 + r() * .35); P.push(new THREE.Vector2(Math.cos(a) * R, Math.sin(a) * R)); } P.push(P[0].clone()); const sh = new THREE.Shape(); sh.moveTo(P[0].x, P[0].y); sh.splineThru(P.slice(1));
    const m = add(new THREE.ExtrudeGeometry(sh, { depth: .012, bevelEnabled: true, bevelSize: .012, bevelThickness: .012, bevelSegments: 1, curveSegments: 3 }), md, px, py, .055, q); m.userData.nocol = 1; for (let k = 0; k < 2; k++) { const l = .12 + r() * .2; const d = add(new THREE.CapsuleGeometry(.016, l, 2, 6), md, px + (r() - .5) * s, py - s * .5 - l / 2, .062, q); d.userData.nocol = 1; } };
  splat(-.72, B + .66, .17, 3); splat(.66, B + .24, .2, 5); splat(-.3, B + .1, .11, 8); splat(.34, B + .74, .1, 11); splat(.84, B + .64, .09, 14);
  if (from) { const r = upRng(77), a = js2V(from[0] / sc, from[1] + .15, from[2] / sc), b = js2V(-.72, B + .66, .1); const n = Math.round(12 + a.distanceTo(b) * 2.2); for (let k = 0; k < n; k++) { const t = .05 + .92 * k / n, c = a.clone().lerp(b, t); c.y += Math.sin(t * Math.PI) * 1.25; c.x -= Math.sin(t * Math.PI) * .45; c.add(js2V((r() - .5) * .45, (r() - .5) * .4, (r() - .5) * .3)); const s = .035 + r() * .06, m = add(new THREE.SphereGeometry(s, 6, 5), md, c.x, c.y, c.z, q); m.scale.set(1, 1, 1.5); m.lookAt(q.localToWorld(b.clone())); m.userData.nocol = 1; } }
  return y + (B + H) * sc; }

// 2:8 two neighbours hugging under a royal banner (the royal law), hearts floating over it
// a woman's long black hair, falling loose down her back over an upPerson figure (hair: 1), with a thin gold headband
function js2LongHair(m) { const h = mat('js2LongHair', '#1e1612', { roughness: .55, side: THREE.DoubleSide });
  add(upLoft([[1.5, .094, .116, .008, 1.75], [1.42, .1, .118, .004, 1.6], [1.34, .112, .124, -.004, 1.4, .02], [1.24, .135, .135, -.008, 1.15, .03], [1.1, .13, .15, -.008, 1.05, .04], [.98, .105, .15, -.01, .95, .05], [.9, .06, .14, -.012, .8, .04]], 14, { freq: 9 }), h, 0, 0, 0, m);
  const b = add(new THREE.TorusGeometry(.104, .007, 5, 22), js2M.gold(), 0, 1.492, .012, m); b.rotation.x = Math.PI / 2 + .12; b.scale.set(.95, 1.14, 1); }
function js2Hug(g, x, y, z, sc = 1) { const q = js2G(g, x, y, z, 0, sc), W = 1.7;
  for (const [s, t, o] of [[-1, '#3f7a5a', { hair: 1, skin: 1, fem: true }], [1, '#c06a2e', { hair: 2, skin: 2 }]]) { const m = js2G(q, s * .19, 0, s * .02, -s * Math.PI / 2, s < 0 ? .99 : 1.05); upPerson(m, t, { ...o, wrists: k => [UPV(k * .15, k * s > 0 ? 1.28 : 1.06, .4), UPV(k, -.2, .2), [-k, 0, 0]] }); if (s < 0) js2LongHair(m); }
  for (const s of [-1, 1]) { cyl(.035, .045, 2.75, 8, js2M.oakDk(), s * W / 2, 0, -.3, q); add(new THREE.SphereGeometry(.07, 10, 8), js2M.gold(), s * W / 2, 2.8, -.3, q); }
  const bar = cyl(.03, .03, W, 8, js2M.oakDk(), 0, 0, 0, q); bar.rotation.z = Math.PI / 2; bar.position.set(0, 2.7, -.3);
  const tex = upTex('js2Royal', 256, 128, (c, w, h) => { c.fillStyle = '#5b1f7c'; c.fillRect(0, 0, w, h); c.strokeStyle = '#e8b63c'; c.lineWidth = 6; c.strokeRect(8, 8, w - 16, h - 16); c.fillStyle = '#f0c040'; c.beginPath(); c.moveTo(84, 92); c.lineTo(76, 40); c.lineTo(104, 62); c.lineTo(128, 28); c.lineTo(152, 62); c.lineTo(180, 40); c.lineTo(172, 92); c.closePath(); c.fill(); c.fillRect(84, 96, 88, 8); for (const [a, b] of [[76, 36], [128, 24], [180, 36]]) { c.beginPath(); c.arc(a, b, 6, 0, 7); c.fill(); } });
  const pl = new THREE.PlaneGeometry(W - .12, .72, 14, 4), p = pl.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 7) * .035 * (1 - p.getY(i))); pl.computeVertexNormals(); add(pl, mat('js2RoyalM', '#ffffff', { map: tex, side: THREE.DoubleSide }), 0, 2.33, -.3, q).userData.nocol = 1;
  for (const [hx, hy, s, ph] of [[-.5, 3.1, .2, 0], [0, 3.32, .3, 1.7], [.5, 3.12, .2, 3.1], [-.26, 3.62, .15, 4.2], [.3, 3.68, .15, 5.3]]) { const h = js2G(q, hx, hy, -.25); add(js2HeartGeo(s), js2M.red(), 0, 0, 0, h); js2Bob(h, hy, .06, 1.4, ph); }
  return y + 1.75 * sc; }

// 2:10 the two tablets of the law floating in the air, cracked all through
function js2CrackedLaw(g, x, y, z) { const q = js2G(g, x, y + .95, z); js2Tablets(q, 0, 0, 0, 1.5, true); js2Bob(q, y + .95, .05, .8); return y + 2.3; }

// a wooden reading lectern with an open scroll lying on its sloping top, rollers and all. The reader's side is +z. (Owner 2026-12-22: the old one's rollers floated)
function js2Lectern(g, x, y, z) { const q = js2G(g, x, y, z), w = js2M.oakDk(); box(.52, .08, .52, w, 0, 0, 0, q); box(.4, .05, .4, w, 0, .08, 0, q); box(.12, 1.0, .12, w, 0, .12, 0, q);
  const t = js2G(q, 0, 1.16, 0); t.rotation.x = .42; box(.95, .06, .62, w, 0, -.03, 0, t); box(.95, .06, .05, w, 0, .03, .3, t);
  const pg = add(new THREE.PlaneGeometry(.68, .46), mat('js2LecPage', '#ffffff', { map: upTex('js2LecInk', 256, 176, (c, W, H, r) => { c.fillStyle = '#e8d6a8'; c.fillRect(0, 0, W, H); for (let k = 0; k < 3; k++) upInk(c, r, 14 + k * 82, 18, 66, 10, 15, 7, '#3a2a18'); }), roughness: .9 }), 0, .036, -.01, t); pg.rotation.x = -Math.PI / 2; pg.userData.nocol = 1;
  for (const s of [-1, 1]) { const a = cyl(.05, .05, .48, 10, mat('js2Pap', '#e2cc98', { roughness: .9 }), 0, 0, 0, t); a.rotation.x = Math.PI / 2; a.position.set(s * .37, .08, -.01); const b = cyl(.018, .018, .6, 8, w, 0, 0, 0, t); b.rotation.x = Math.PI / 2; b.position.set(s * .37, .08, -.01); for (const e of [-1, 1]) add(new THREE.SphereGeometry(.03, 7, 5), w, s * .37, .08, -.01 + e * .3, t); }
  return y + 1.3; }

// 2:11 a dagger driven down into the lectern's top, blood on the blade and pooling on the scroll
function js2Dagger(g, x, y, z) { const q = js2G(g, x, y, z), st = mat('js2Steel', '#c8ced6', { metalness: .6, roughness: .25, emissive: '#3a3e46', emissiveIntensity: .4 }), bl = mat('js2Blood', '#a00a10', { roughness: .15, emissive: '#4a0004', emissiveIntensity: .5 });
  const d = js2G(q, 0, 0, 0); d.rotation.z = -.2; d.rotation.x = -.12; const s = new THREE.Shape(); s.moveTo(0, -.06); s.lineTo(.055, .1); s.lineTo(.06, .42); s.lineTo(-.06, .42); s.lineTo(-.055, .1); add(new THREE.ExtrudeGeometry(s, { depth: .012, bevelEnabled: true, bevelSize: .008, bevelThickness: .01, bevelSegments: 1 }), st, 0, 0, -.006, d);
  { const b = new THREE.Shape(); b.moveTo(0, -.06); b.lineTo(.062, .1); b.lineTo(.06, .2); b.lineTo(.03, .15); b.lineTo(.01, .27); b.lineTo(-.02, .17); b.lineTo(-.06, .24); b.lineTo(-.06, .1); add(new THREE.ExtrudeGeometry(b, { depth: .04, bevelEnabled: false }), bl, 0, 0, -.02, d); }
  box(.26, .045, .06, js2M.gold(), 0, .42, 0, d); cyl(.028, .032, .2, 10, mat('js2Grip', '#3a1c14'), 0, .46, 0, d); for (let k = 0; k < 4; k++) cyl(.034, .034, .012, 10, js2M.gold(), 0, .49 + k * .045, 0, d); add(new THREE.SphereGeometry(.05, 10, 8), js2M.gold(), 0, .69, 0, d);
  const t = js2G(q, 0, 0, 0); t.rotation.x = .42; const pool = new THREE.Shape(); for (let k = 0; k <= 20; k++) { const a = k / 20 * Math.PI * 2, r = .11 + .03 * Math.sin(a * 3) + .015 * Math.sin(a * 5); k ? pool.lineTo(Math.cos(a) * r, Math.sin(a) * r) : pool.moveTo(r, 0); } const p = add(new THREE.ShapeGeometry(pool), bl, 0, .012, .02, t); p.rotation.x = -Math.PI / 2; for (const [a, l] of [[-.03, .16], [.05, .11]]) { const m = box(.025, .008, l, bl, a, .008, .1 + l / 2, t); m.userData.nocol = 1; }
  q.traverse(o => { o.userData.nocol = 1; }); return y + .75; }

// 2:12 the gavel under the law, glory raining down out of the tablets: the law of liberty
function js2LibertyLaw(g, x, y, z) { js2Gavel(g, x, y, z, .9); const q = js2G(g, x, y + 1.75, z - .1); js2Tablets(q, 0, 0, 0, 1.15, false); js2Bob(q, y + 1.75, .04, .8); js2Beams(g, x, y + .05, z + .04, { h: 1.85, w0: 1.1, w1: 1.9, op: .75, seed: 9 }); if (typeof upGlow === 'function') upGlow(g, x, y + 3.4, z - .35, { size: 2.3, opacity: .5 }); return y + .9; }

// 2:13 mercy triumphs over judgment: the gavel lies snapped in two, and a shining heart in a victor's laurel wreath hovers over it
function js2MercyWins(g, x, y, z) { js2Gavel(g, x, y, z, .9, true); const c = js2G(g, x, y + 1.75, z), lf = mat('js2Laurel', '#5f9a34', { roughness: .6, emissive: '#1c3408', emissiveIntensity: .5 });
  add(js2HeartGeo(.62), js2M.red(), 0, .02, 0, c); for (let k = 0; k < 30; k++) for (const o of [0, 1]) { const a = -Math.PI / 2 + .16 + (Math.PI * 2 - .7) * (Math.floor(k / 2) / 14.5) * (k % 2 ? 1 : 1), sd = k % 2 ? 1 : -1, t = -Math.PI / 2 + sd * (.1 + (Math.PI - .34) * Math.floor(k / 2) / 14), R = .54 + (o ? .05 : -.05), m = add(new THREE.SphereGeometry(.085, 6, 4), lf, Math.cos(t) * R, Math.sin(t) * R, o * .04, c); m.scale.set(.42, 1.15, .22); m.rotation.z = t + (sd > 0 ? 0 : Math.PI) + sd * (o ? -.5 : .5); void a; }
  const rb = js2M.gold(); for (const s of [-1, 1]) { const b = box(.05, .24, .02, rb, s * .06, -.76, .05, c); b.rotation.z = s * .35; } add(new THREE.SphereGeometry(.055, 8, 6), rb, 0, -.54, .06, c);
  js2Bob(c, y + 1.75, .06, 1.2); if (typeof upGlow === 'function') upGlow(g, x, y + 2.95, z - .3, { size: 2.4, color: '#ffd9a0', opacity: .7 }); return y + 2.35; }

// an eaten apple lying on its side: red skin left at both ends, browning flesh bitten in between, a stalk. sc 1 = .24 m long
let js2CoreTx = null;
function js2AppleCore(g, x, y, z, sc) { const a = js2G(g, x, y, z, -.25, sc), NA = 30, PI2 = Math.PI * 2;
  if (!js2CoreTx) { const c = document.createElement('canvas'); c.width = 256; c.height = 128; const k = c.getContext('2d'), r = upRng(215); k.fillStyle = '#c9a566'; k.fillRect(0, 0, 256, 128);
    for (let i = 0; i < 46; i++) { const px = r() * 256, py = 14 + r() * 100, R = 7 + r() * 22; for (const o of [-256, 0, 256]) { const q = k.createRadialGradient(px + o, py, 0, px + o, py, R); q.addColorStop(0, i % 3 ? 'rgba(112,66,26,.5)' : 'rgba(66,36,16,.62)'); q.addColorStop(1, 'rgba(112,66,26,0)'); k.fillStyle = q; k.fillRect(px + o - R, py - R, R * 2, R * 2); } }
    js2CoreTx = new THREE.CanvasTexture(c); js2CoreTx.colorSpace = THREE.SRGBColorSpace; js2CoreTx.wrapS = THREE.RepeatWrapping; }
  const skin = mat('js2ApSkin', '#6e1a16', { roughness: .45, side: THREE.DoubleSide }), flesh = mat('js2ApFlesh', '#ffffff', { roughness: .85, map: js2CoreTx, side: THREE.DoubleSide });
  const eT = t => .052 + .016 * Math.sin(t * 2 + .6) + .009 * Math.sin(t * 5 + 1), eB = t => -.062 + .013 * Math.sin(t * 3 + 2) + .007 * Math.sin(t * 5);
  const out = h => h > 0 ? .108 * Math.sqrt(Math.max(0, 1 - Math.pow(Math.max(0, h - .03) / .088, 2.4))) : .088 * Math.sqrt(Math.max(0, 1 - Math.pow(-h / .122, 3)));
  const grid = (nv, f, m) => { const P = [], U = [], I = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= NA; i++) { const t = i / NA * PI2, [r, h] = f(t, j / nv); P.push(Math.cos(t) * r, h, Math.sin(t) * r); U.push(i / NA, j / nv); }
    for (let j = 0; j < nv; j++) for (let i = 0; i < NA; i++) { const q = j * (NA + 1) + i; I.push(q, q + NA + 1, q + 1, q + 1, q + NA + 1, q + NA + 2); }
    const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); G.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); G.setIndex(I); G.computeVertexNormals(); return add(G, m, 0, 0, 0, a); };
  const cap = (e, tip, dip) => (t, v) => { const h0 = e(t), k = Math.min(1, v / .7), h = h0 + (tip * .93 - h0) * k, r = out(h); return v <= .7 ? [r, h] : [r * (1 - (v - .7) / .3), h - Math.sign(tip) * dip * (1 - Math.pow(1 - (v - .7) / .3, 2)) + Math.sign(tip) * .006 * Math.sin((v - .7) / .3 * Math.PI)]; };
  grid(12, cap(eT, .118, .022), skin); grid(12, cap(eB, -.122, .012), skin);
  grid(14, (t, v) => { const b = eB(t), h = b + (eT(t) - b) * v, w = Math.pow(Math.abs(v * 2 - 1), 2.2), c = .036 + .007 * Math.sin(t * 3 + h * 30) + .004 * Math.sin(t * 5 - h * 50); return [c + (out(h) - .003 - c) * w, h]; }, flesh);
  const st = cyl(.005, .007, .06, 6, js2M.oakDk(), 0, .09, 0, a); st.rotation.z = -.22;
  a.rotation.order = 'YXZ'; a.rotation.z = 1.42; a.position.y = y + .098 * sc; return a; }
// 2:15 a shivering child in rags hugging himself, a rotten apple core on the floor in front of him
function js2ShiverChild(g, x, y, z) { const c = js2G(g, x, y, z - .1, 0, .74); upPerson(c, '#7d725e', { hair: 0, skin: 2, wrists: s => [UPV(-s * .1, 1.1 + s * .035, .17), UPV(s * .8, -.7, .3), [0, 0, 1]] });
  for (const [px, py, pz, w, h, co] of [[.08, .74, .15, .13, .13, '#4e4434'], [-.1, .62, .15, .11, .12, '#a8987a'], [.02, .6, .155, .06, .16, '#3a3226']]) add(new THREE.BoxGeometry(w, h, .012), mat('js2P' + co, co, { map: TEX.cloth }), px, py, pz, c).rotation.z = px * 3;
  c.traverse(o => { o.userData.dyn = 1; }); FIRES.push({ update(t) { const on = .55 + .45 * Math.sin(t * 1.3); c.position.x = x + Math.sin(t * 47) * .009 * on; c.rotation.z = Math.sin(t * 41) * .012 * on; } });
  const a = js2AppleCore(g, x + .1, y, z + .5, .62);
  a.traverse(o => { o.userData.nocol = 1; }); return y + 1.2; }

// 2:16 the warm brazier, and a well-dressed man waving goodbye beside it: "be warmed and filled"
function js2WaveOff(g, x, y, z) { const top = OBJECTS.get('brazier').fn(g, x, y, z); const m = js2G(g, x + .62, y, z - .42, -.1, 1.05); upPerson(m, '#2f6a8a', { cloak: '#e0d2b0', hair: 1, skin: 0, arms: 'wave' }); return top; }

defObject('greeter-blindfolded', js2Greeter, { label: 'Blindfolded greeter with open arms under split beams of light', origin: 'james 2:1', tags: ['partiality', 'welcome', 'glory', 'man'], kind: 'person' });
defObject('ragged-man-at-footstool', js2FloorMan, { label: 'Ragged man on the floor beside an empty footstool', origin: 'james 2:3', tags: ['poor', 'footstool', 'man'], kind: 'person' });
defObject('gavel-evil-thought', js2EvilThought, { label: 'Big gavel with an evil red thought cloud over it', origin: 'james 2:4', tags: ['judge', 'gavel', 'evil', 'cloud'], kind: 'object' });
defObject('ragged-man-gold-key', js2KeyMan, { label: 'Ragged man hugging a huge gold key', origin: 'james 2:5', tags: ['poor', 'heir', 'kingdom', 'key', 'man'], kind: 'person' });
defObject('rich-man-pulling-rope', (g, x, y, z, ...to) => js2RopePull(g, x, y, z, to.length === 3 ? to : null), { label: 'Rich man in a mud puddle hauling on a rope', origin: 'james 2:6', tags: ['rich', 'rope', 'court', 'mud', 'man'], kind: 'person' });
defObject('gold-name-plaque-muddy', (g, x, y, z, ...f) => js2NamePlaque(g, x, y, z, f.length >= 3 ? f : null, f[3] || 1), { label: 'Great gold plaque with the name JESUS, splattered with mud', origin: 'james 2:7', tags: ['name', 'plaque', 'gold', 'mud'], kind: 'object' });
defObject('neighbors-hugging-banner', js2Hug, { label: 'Two neighbours, a woman and a man, hugging under a royal banner, hearts above', origin: 'james 2:8', tags: ['love', 'neighbour', 'royal', 'banner', 'heart'], kind: 'person' });
defObject('law-tablets-cracked', js2CrackedLaw, { label: 'Two stone tablets of the law, cracked through, floating', origin: 'james 2:10', tags: ['law', 'commandments', 'tablets', 'cracked'], kind: 'object' });
defObject('law-tablets', (g, x, y, z) => js2Tablets(g, x, y, z, 1.2), { label: 'Two stone tablets of the law', origin: 'james 2:12', tags: ['law', 'commandments', 'tablets'], kind: 'object' });
defObject('judges-gavel', (g, x, y, z) => js2Gavel(g, x, y, z), { label: 'Big judge’s gavel on its block', origin: 'james 2', tags: ['judge', 'gavel', 'judgment'], kind: 'object' });
defObject('scroll-lectern', js2Lectern, { label: 'Wooden reading lectern with an open scroll', origin: 'james 2 (synagogue)', tags: ['lectern', 'scroll', 'synagogue'], kind: 'object' });
defObject('bloody-dagger', js2Dagger, { label: 'Dagger driven into a sloping top, blood on it', origin: 'james 2:11', tags: ['murder', 'dagger', 'blood'], kind: 'object' });
defObject('gavel-law-of-liberty', js2LibertyLaw, { label: 'Gavel under the law tablets, glory beams raining down', origin: 'james 2:12', tags: ['law', 'liberty', 'gavel', 'glory'], kind: 'object' });
defObject('mercy-over-broken-gavel', js2MercyWins, { label: 'Shining heart in a laurel wreath over a snapped gavel', origin: 'james 2:13', tags: ['mercy', 'judgment', 'heart', 'wreath', 'gavel'], kind: 'object' });
defObject('shivering-child', js2ShiverChild, { label: 'Shivering child in rags with a rotten apple core', origin: 'james 2:15', tags: ['poor', 'child', 'hungry', 'cold'], kind: 'person' });
defObject('brazier-man-waving', js2WaveOff, { label: 'Warm brazier with a man waving goodbye', origin: 'james 2:16', tags: ['warm', 'brazier', 'goodbye', 'man'], kind: 'person' });
