// ---------- MODES: what the learner wants to do (engine/modes.js) ----------
// Opt-in per town: town.json "modes": { "default": "esv", "enabled": ["verse","ideas","test","free"],
//   "translations": [ { "id": "esv", "label": "ESV", "file": "verses.json", "credit": "..." }, { "id": "bsb", ... } ] }.
// A town without that block loads none of this (the part is not even listed) and behaves exactly as before.
//   verse  - the default: tutorial, stops, verse cards (everything the engine always did)
//   ideas  - "Big ideas": a guided tour of three ideas per chapter, each placed on a landmark of the chapter's district
//            (books/<book>.json: chapter.ideas[] + chapter.ideasOverview, see books/book.schema.json)
//   test   - flashcards, no typing: reference -> text, text -> reference
//   free   - just look around (no markers, verse numbers, banners or tutorial)
// The mode is remembered on the device (localStorage <store>-mode), the Bible version too (<store>-ver). URL: ?mode=verse|ideas|test|free (not remembered).
// Hooks into other parts: window.__mdHide (runtime.js hides gems / verse numbers / banners), window.__mdText + __mdLabel (tutorial.js verse cards).
// Names here start with md / Mode. Nothing here calls R(): the scene is unchanged; idea markers are only created when Big ideas is first used.
var MD = CFG.modes || null;
if (MD) {
  const Q = new URLSearchParams(location.search), $ = id => document.getElementById(id), esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const lsGet = k => store.get(`${STORE}-${k}`), lsSet = (k, v) => store.set(`${STORE}-${k}`, v);
  const cnum = ch => ch + (CFG.chOffset || 0);
  const ALL = ['verse', 'ideas', 'test', 'free'];
  const NAMES = { verse: 'Verse by verse', ideas: 'Big ideas', test: 'Test yourself', free: 'Free roam' }, SHORT = NAMES, DESC = { verse: 'Walk the rooms, five verses each', ideas: 'A guided tour of each chapter', test: 'Walk through and recall each spot', free: 'Look around, nothing on screen' };

  // ---- Bible versions ----
  const TR = MD.translations && MD.translations.length ? MD.translations : [{ id: 'esv', label: 'ESV', file: 'verses.json', credit: 'Scripture quotations from the ESV® Bible, © Crossway.' }];
  const TEXT = {}, LOADING = {}, TFAIL = {};
  let ver = lsGet('ver'); if (!TR.some(t => t.id === ver)) ver = MD.default && TR.some(t => t.id === MD.default) ? MD.default : TR[0].id;
  const trOf = id => TR.find(t => t.id === id) || TR[0], tShort = id => trOf(id).id.toUpperCase();
  const loadText = id => LOADING[id] ??= fetch('./' + trOf(id).file).then(r => r.ok ? r.json() : Promise.reject(r.status)).then(j => (TEXT[id] = j)).catch(() => { TFAIL[id] = 1; return null; });
  const textOK = () => !TFAIL[TR[0].id];
  window.__mdText = ref => { const t = TEXT[ver]; return t ? t[ref] : (trOf(ver).file === 'verses.json' ? VTEXT[ref] : undefined); };
  window.__mdLabel = () => tShort(ver);
  const syncCredit = () => { const c = $('scrcredit'); if (c) c.textContent = trOf(ver).credit || ''; };
  const verseLine = ref => window.__mdText(ref);

  // ---- state ----
  let MODE = 'verse', prevMode = 'verse', tour = null;
  const hasIdeas = () => !!BOOKDATA && BOOKDATA.chapters.some(c => c.ideas && c.ideas.length && c.chapter <= BUILT);
  const avail = m => (MD.enabled || ALL).includes(m) && (m !== 'ideas' || hasIdeas()) && (m !== 'test' || (textOK() && (MD.enabled || ALL).includes('test')));
  const cancelTut = () => { if (tutI >= 0) { const k = STORE + '-tut-done', had = store.get(k); tutEnd(); if (!had) try { localStorage.removeItem(k); } catch (e) {} } };
  const mapbtnEl = $('mapbtn');

  // ---- DOM ----
  const dom = document.createElement('div');
  dom.innerHTML = `<button id="mdbtn" aria-haspopup="true" aria-expanded="false" aria-label="Mode"><span id="mdcur"></span></button>
<div id="mdmenu" hidden></div>
<div id="mdcard" hidden><div class="card" id="mdcardin"></div></div>
<div id="mdstart" class="mdov" hidden><div class="mdbox"><div class="mdwm">${esc(CFG.name || '')}</div><h2>Welcome</h2>
  <p class="mdsub">This town uses location-triggered memory (LTM): each verse has its own spot, so picturing the spot helps you recall the verse.</p>
  <button class="mdbig mdgo" data-m="around">Show me around</button></div></div>
<div id="mdtour" hidden><span id="mdtourz"></span><button id="mdtourskip" type="button">Skip</button></div>
<div id="mdhint" hidden></div>
<div id="mdtest" class="mdov" hidden><div class="mdbox mdt" id="mdtestin"></div></div>`;
  while (dom.firstChild) document.body.appendChild(dom.firstChild);
  const cardEl = $('mdcard'), cardIn = $('mdcardin');

  // ---- the mode button and menu ----
  const syncBtn = () => { $('mdcur').textContent = SHORT[MODE]; };
  const closeMenu = () => { $('mdmenu').hidden = true; $('mdbtn').setAttribute('aria-expanded', 'false'); };
  function renderMenu() {
    const items = ALL.filter(avail).map(m => `<button class="mdrow${m === MODE ? ' on' : ''}" data-m="${m}"><span>${NAMES[m]}</span><i>${m === MODE ? '✓' : ''}</i><em>${DESC[m]}</em></button>`).join('');
    const vers = TR.length > 1 && textOK() ? `<div class="mdvr"><span>Bible version</span><div>${TR.map(t => `<button class="${t.id === ver ? 'on' : ''}" data-v="${t.id}">${esc(t.label)}</button>`).join('')}</div></div>` : '';
    $('mdmenu').innerHTML = items; const sv = $('setver'); if (sv) { sv.innerHTML = vers ? `<span>Bible version</span><span class="seg">${TR.map(t => `<button class="${t.id === ver ? 'on' : ''}" data-v="${t.id}">${esc(t.label.replace(/ *\(.*\)/, ''))}</button>`).join('')}</span>` : ''; sv.hidden = !vers; sv.onclick = e => { const b = e.target.closest('[data-v]'); if (b) setVer(b.dataset.v); }; }
  }
  $('mdbtn').onclick = e => { e.stopPropagation(); const m = $('mdmenu'); if (m.hidden) { renderMenu(); m.hidden = false; $('mdbtn').setAttribute('aria-expanded', 'true'); const c = $('credits'); if (c) c.hidden = true; } else closeMenu(); };
  $('mdmenu').onclick = e => { e.stopPropagation(); const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.m) { closeMenu(); setMode(b.dataset.m); } else if (b.dataset.v) setVer(b.dataset.v); };
  addEventListener('pointerdown', e => { if (!$('mdmenu').hidden && !e.target.closest('#mdmenu,#mdbtn')) closeMenu(); }, true);
  function setVer(id) { if (id === ver) return; loadText(id).then(j => { if (!j) { const m = $('mdmenu'); if (!m.hidden) m.insertAdjacentHTML('beforeend', '<p class="mdfoot">That version is not available right now.</p>'); return; }
    ver = id; lsSet('ver', id); syncCredit(); renderMenu(); if (tutI >= 0) tutShow(tutI); if (tour) renderCard(); if (TS.on) renderTest(); }); }

  // ---- mode switching ----
  const hideBases = hide => STATIONS.forEach(st => st.loci.forEach(l => { if (l.base) l.base.visible = !hide; }));
  function setMode(m, o = {}) {
    if (m !== 'verse' && !avail(m)) return;
    endTour(); closeTest(true); closeMenu();
    if (m === 'test' && MODE !== 'test') prevMode = MODE === 'ideas' ? 'free' : MODE;
    MODE = m; window.__mdHide = m !== 'verse'; hideBases(m !== 'verse');
    for (const k of ALL) document.body.classList.toggle('md-' + k, k === m);
    syncBtn(); if (m !== 'verse') cancelTut();
    if (o.persist !== false && m !== 'test') lsSet('mode', m);
    if (m === 'ideas') startIdeas(); else if (m === 'test') openTest();
  }

  // ---- go() in the tour: Prev / Next (and N / P) step through the ideas ----
  const goOrig = go;
  go = function (d) { if (MODE === 'ideas' && tour) return stepTour(d); if (MODE === 'test') return; return goOrig(d); };

  // =========================================================== BIG IDEAS
  const chOf = ch => bookChapter(ch), ideasOf = ch => (chOf(ch) && chOf(ch).ideas) || [];
  const chList = () => BOOKDATA ? BOOKDATA.chapters.filter(c => c.ideas && c.ideas.length && c.chapter <= BUILT).map(c => c.chapter) : [];
  const P = (s, what) => pos(s, what);
  const MK = { built: false, list: new Map() };
  function numSprite(n) { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
    g.fillStyle = '#58c7c2'; g.strokeStyle = '#17434a'; g.lineWidth = 9; g.beginPath(); g.arc(64, 64, 54, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#10343a'; g.font = 'bold 76px Georgia'; g.textAlign = 'center'; g.fillText(n, 64, 90);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true })); }
  function buildMarkers() {
    if (MK.built) return; MK.built = true;
    const gm = new THREE.MeshStandardMaterial({ color: '#58c7c2', emissive: '#1b8a94', emissiveIntensity: .9, flatShading: true });
    const geo = new THREE.OctahedronGeometry(.4, 0);
    for (const ch of chList()) ideasOf(ch).forEach((it, k) => { const w = it.anchor.where, [x, z] = P(w.at, `idea ${it.id} where`), y = groundY(x, z) + (w.top ?? 4);
      const gem = new THREE.Mesh(geo, gm); gem.position.set(x, y, z); gem.userData.dyn = 1; gem.userData.mdMark = 1; gem.visible = false; scene.add(gem);
      const sp = numSprite(k + 1); sp.position.set(x, y + 1, z); sp.visible = false; labelScene.add(sp);
      MK.list.set(`${ch}.${k}`, { ch, k, gem, sp, x, y, z }); });
  }
  function mdTick(now) { requestAnimationFrame(mdTick); if (!MK.built) return; const t = now / 1000, cp = camera.position;
    for (const m of MK.list.values()) { const show = MODE === 'ideas' && !!tour && tour.intro === undefined && !tour.end && m.ch === tour.ch && (tour.k < 0 || tour.k === m.k); m.gem.visible = m.sp.visible = show; if (!show) continue;
      const cur = tour.k === m.k, d = Math.max(4, cp.distanceTo(m.gem.position)), s = Math.max(1, d * (overview ? .1 : .1)) * (cur ? 1.25 + Math.sin(t * 4) * .12 : .75);
      m.gem.rotation.y = t * 1.5; m.gem.scale.setScalar(s); m.gem.position.y = m.y + Math.sin(t * 2 + m.k) * .12 * s; m.sp.position.set(m.x, m.y + .55 * s + .3 * Math.max(1, d * .05), m.z);
      const ss = Math.max(.7, d * .045) * (cur ? 1.2 : .85); m.sp.scale.set(ss, ss, 1); m.sp.material.opacity = cur ? 1 : .8; } }
  requestAnimationFrame(mdTick);

  const showCard = html => { cardIn.innerHTML = html; cardEl.hidden = false; document.body.classList.add('mdcard'); };
  const hideCard = () => { cardEl.hidden = true; document.body.classList.remove('mdcard'); };
  const XBTN = '<button class="mdx" data-a="skip">Skip tour</button>';
  const INTRO = [
    { t: 'Big ideas, big places', b: '<p>Each chapter has its own region.</p><p class="mdsub">Watch the town: four chapters, four districts.</p>' },
    { t: 'Three ideas per chapter', b: '<p>Pick three big ideas per chapter and give each one a place.</p><p class="mdsub">You will see each idea at its place. Your own picture of it will work best.</p>' },
  ];
  function flyOn() { tutCam = 'fly'; window.__tutT0 = undefined; tutCycle = false; window.__tcp = undefined; window.__tutLook = undefined; }
  function flyOff() { if (tutCam === 'fly') { tutCam = null; window.__tcp = undefined; window.__tutLook = undefined; } }
  function startIdeas() {
    buildMarkers(); const chs = chList(), want = +lsGet('ideas-ch'); const ch = chs.includes(want) ? want : chs[0];
    if (!lsGet('ideas-intro')) { tour = { intro: 0, ch }; flyOn(); renderCard(); } else showOverview(ch);
  }
  function endTour() { if (tour && tour.ov) { overview = false; tween = null; } flyOff(); tour = null; hideCard(); if (mapbtnEl.textContent === 'Walk') mapbtnEl.textContent = 'Bird’s-eye'; }
  function showOverview(ch) {
    flyOff(); const c = chOf(ch), ov = c.ideasOverview || {}, [x, z] = ov.at ? P(ov.at, 'ideasOverview') : [0, 0];
    tour = { ch, k: -1, ov: true }; lsSet('ideas-ch', String(ch)); overview = true; tween = null; doll.target.set(x, 0, z); doll.theta = ov.theta ?? 0; doll.dist = ov.dist ?? 60; doll.userTilt = false; mapbtnEl.textContent = 'Walk'; renderCard();
  }
  function showIdea(ch, k, dir) {
    const it = ideasOf(ch)[k]; if (!it) return; const fromOv = !tour || tour.ov || tour.intro !== undefined || tour.end, prevK = tour ? tour.k : -1;
    flyOff(); tour = { ch, k, verses: false }; overview = false; if (mapbtnEl.textContent === 'Walk') mapbtnEl.textContent = 'Bird’s-eye';
    const v = it.anchor.view, [sx, sz] = P(v.stand, `${it.id} stand`), [ax, az] = P(it.anchor.where.at, `${it.id} where`);
    let via = (v.via || []).map((p, i) => P(p, `${it.id} via ${i}`));
    if (!fromOv && dir < 0 && ideasOf(ch)[prevK]) via = (ideasOf(ch)[prevK].anchor.view.via || []).map((p, i) => P(p, 'via')).reverse();
    if (fromOv) { const s0 = via.length ? via.shift() : [sx, sz]; const n0 = via.length ? via[0] : [sx, sz]; player.x = s0[0]; player.z = s0[1]; player.yaw = Math.atan2(-(n0[0] - s0[0]), -(n0[1] - s0[1])); player.pitch = -.02; }
    const yaw = Math.atan2(-(ax - sx), -(az - sz)), eye = groundY(sx, sz) + (CFG.eye ?? 1.7), ty = groundY(ax, az) + (it.anchor.where.top ?? 4) * (v.aim ?? .5), dist = Math.hypot(ax - sx, az - sz);
    const half = Math.tan(camera.fov * Math.PI / 360), my = groundY(ax, az) + (it.anchor.where.top ?? 4) + .6;
    const pitch = v.pitch ?? Math.max(-.6, Math.min(.5, Math.max(Math.atan2(ty - eye, dist) - Math.atan(.3 * half), Math.atan2(my - eye, dist) - Math.atan(.8 * half))));
    tween = { x: sx, z: sz, yaw, pitch, path: via }; renderCard();
  }
  function stepTour(d) {
    if (!tour) return; const chs = chList();
    if (tour.intro !== undefined) { const n = tour.intro + d; if (n < 0) return; if (n >= INTRO.length) { lsSet('ideas-intro', '1'); showOverview(tour.ch); } else { tour.intro = n; renderCard(); } return; }
    if (tour.end) { if (d < 0) showIdea(chs[chs.length - 1], 2, 1); return; }
    const { ch, k } = tour, i = chs.indexOf(ch), n = ideasOf(ch).length;
    if (d > 0) { if (k < 0) showIdea(ch, 0, 1); else if (k < n - 1) showIdea(ch, k + 1, 1); else if (i < chs.length - 1) showOverview(chs[i + 1]); else { tour = { ch, k, end: true }; renderCard(); } }
    else { if (k > 0) showIdea(ch, k - 1, -1); else if (k === 0) showOverview(ch); else if (i > 0) showIdea(chs[i - 1], ideasOf(chs[i - 1]).length - 1, -1); }
  }
  const rangeText = ref => { let ch = null, h = ''; for (const part of ref.split(',').map(x => x.trim())) { const m = /^(?:(\d+):)?(\d+)(?:–(\d+))?$/.exec(part); if (!m) continue; if (m[1]) ch = m[1]; const a = +m[2], b = +(m[3] || m[2]);
      for (let v = a; v <= b; v++) { const t = verseLine(`${ch}:${v}`); if (t) h += `<p class="vt"><sup>${v}</sup> ${esc(t)}</p>`; } } return h || '<p class="mdsub">The text is loading…</p>'; };
  function renderCard() {
    if (!tour) return; const chs = chList();
    if (tour.intro !== undefined) { const s = INTRO[tour.intro], last = tour.intro === INTRO.length - 1;
      showCard(`${XBTN}<div class="step">Big ideas · ${tour.intro + 1} of ${INTRO.length}</div><h2>${s.t}</h2>${s.b}<div class="row"><button class="ghost" data-a="back"${tour.intro ? '' : ' hidden'}>Back</button><span class="sp"></span><button data-a="next">${last ? 'Show me' : 'Next'}</button></div>`); return; }
    if (tour.end) { showCard(`<div class="step">Big ideas</div><h2>That is the tour</h2><p>Twelve ideas, twelve places. Walk through each region in your mind and see your pictures.</p><div class="row"><button class="ghost" data-a="back">Back</button><span class="sp"></span><button class="ghost" data-a="again">Start over</button><button data-a="free">Free roam</button></div>`); return; }
    const ch = tour.ch, ideas = ideasOf(ch), zone = `Chapter ${cnum(ch)} · ${ZONE[ch - 1]}`, short = `Chapter ${cnum(ch)}`;
    if (tour.k < 0) { showCard(`${XBTN}<div class="step">${esc(zone)}</div><h2>Three big ideas live here</h2><ol class="mdlist">${ideas.map((it, i) => `<li><b>${i + 1}</b> ${esc(it.title)}</li>`).join('')}</ol>
      <div class="mdchs">${chs.map(c => `<button class="${c === ch ? 'on' : ''}" data-ch="${c}" aria-label="Chapter ${cnum(c)}">${cnum(c)}</button>`).join('')}</div>
      <div class="row"><button class="ghost" data-a="back"${chs.indexOf(ch) ? '' : ' hidden'}>Back</button><span class="sp"></span><button data-a="next">Start</button></div>`); return; }
    const it = ideas[tour.k], last = tour.k === ideas.length - 1, nxt = last ? (chs.indexOf(ch) < chs.length - 1 ? 'Next chapter ▶' : 'Finish') : 'Next ▶';
    if (tour.verses) { showCard(`${XBTN}<div class="step">${esc(BOOK)} ${esc(it.verses)} · ${tShort(ver)}</div>${rangeText(it.verses)}<div class="row"><button class="ghost" data-a="idea">Back to idea</button><span class="sp"></span><button data-a="next">${nxt}</button></div>`); return; }
    showCard(`${XBTN}<div class="step">${esc(short)} · Idea ${tour.k + 1} of ${ideas.length}</div><h2>${esc(it.title)}</h2><div class="mdref">${esc(BOOK)} ${esc(it.verses)} · at ${esc(it.anchor.label)}</div><p>${esc(it.summary)}</p>
      <p class="ex">${esc(it.example)}</p><p class="mdnote">Your own image will work even better: make it bigger, funnier, stranger.</p>
      <div class="row"><button class="ghost" data-a="back">Back</button><span class="sp"></span><button class="ghost" data-a="verses">See the verses</button><button data-a="next">${nxt}</button></div>`);
  }
  cardIn.onclick = e => { const b = e.target.closest('button'); if (!b || !tour) return;
    if (b.dataset.ch) { showOverview(+b.dataset.ch); return; }
    switch (b.dataset.a) {
      case 'skip': endTour(); lsSet('ideas-intro', '1'); setMode('free', { persist: false }); break;
      case 'next': if (tour.verses) { tour.verses = false; } stepTour(1); break;
      case 'back': stepTour(-1); break;
      case 'verses': tour.verses = true; renderCard(); break;
      case 'idea': tour.verses = false; renderCard(); break;
      case 'again': showOverview(chList()[0]); break;
      case 'free': setMode('free', { persist: false }); break;
    } };
  // How it works, in the ideas mode, shows the short intro again
  { const hb = $('howbtn'); const old = hb.onclick; hb.onclick = e => { if (MODE === 'ideas') { endTour(); tour = { intro: 0, ch: +(lsGet('ideas-ch')) || chList()[0] }; flyOn(); renderCard(); } else if (MODE === 'verse') old && old.call(hb, e); }; }
  // test hooks: jump straight to a stop (no walking), like window.__snap does for the verse stops
  window.__mdJump = (ch, k) => { if (MODE !== 'ideas') setMode('ideas', { persist: false }); flyOff(); showIdea(ch, k, 1); if (tween) { tween.path = []; player.x = tween.x; player.z = tween.z; player.yaw = tween.yaw; player.pitch = tween.pitch; tween = null; } };
  window.__mdOverview = ch => { if (MODE !== 'ideas') setMode('ideas', { persist: false }); showOverview(ch); };
  window.__mdMode = () => ({ mode: MODE, ver, tour: tour && { ...tour } });
  // test hook: the legs of the tour, checked like __blockers() checks the verse routes
  window.__mdBlockers = () => { const out = [], rc = new THREE.Raycaster(), meshes = scene.children.filter(o => o.isMesh && !o.userData.dyn);
    for (const ch of chList()) { const list = ideasOf(ch); let prev = null;
      list.forEach((it, k) => { const v = it.anchor.view, stand = P(v.stand, 'stand'), pts = [...(prev ? [prev] : []), ...(v.via || []).map(p => P(p, 'via')), stand];
        if (blocked(stand[0], stand[1])) out.push(`${it.id}: the stand ${stand} is inside something`);
        for (let j = 0; j < pts.length - 1; j++) { const [ax, az] = pts[j], [bx, bz] = pts[j + 1], a = new THREE.Vector3(ax, groundY(ax, az) + 1, az), b = new THREE.Vector3(bx, groundY(bx, bz) + 1, bz), d = b.clone().sub(a), L = d.length(); if (L < .01) continue; d.normalize();
          rc.set(a, d); rc.far = L; const h = rc.intersectObjects(meshes, false).filter(h => h.face && h.face.normal.y < .7); if (h.length) out.push(`${it.id} leg ${j}: blocked at ${h[0].distance.toFixed(1)}m of ${L.toFixed(1)}m at (${h[0].point.x.toFixed(1)},${h[0].point.z.toFixed(1)})`); }
        prev = stand; }); }
    return out; };

  // =========================================================== TEST YOURSELF
  const TS = { on: false, scope: lsGet('t-scope') || 'all', dir: lsGet('t-dir') || 'mixed', q: [], cur: null, got: 0, total: 0, first: 0, seen: 0, missed: [], rev: false, shown: false, done: false };
  let KNOWN = {}; try { KNOWN = JSON.parse(lsGet('test') || '{}') || {}; } catch (e) {}
  const testEl = $('mdtest'), testIn = $('mdtestin');
  const refsFor = scope => { const out = []; VERSES.forEach((n, i) => { const ch = i + 1; if (ch > BUILT || (scope !== 'all' && +scope !== ch)) return; for (let v = 1; v <= n; v++) out.push(`${ch}:${v}`); }); return out.filter(r => verseLine(r)); };
  const refName = r => { const [c, v] = r.split(':').map(Number); return `${BOOK} ${cnum(c)}:${v}`; };
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pickDir = () => TS.dir === 'ref' ? false : TS.dir === 'txt' ? true : Math.random() < .5;
  function whereIs(ref) { const [ch, v] = ref.split(':').map(Number), room = Math.ceil(v / 5), st = STATIONS.find(s => s.ch === ch && s.room === room); if (!st) return null; const l = st.loci.find(x => x.v === v), parts = l ? l.where.split(' · ') : [];
    return { st, zone: `Chapter ${cnum(ch)} · ${ZONE[ch - 1]}`, room: st.name, spot: parts[0] || '', obj: parts.slice(1).join(' · ') }; }
  function openTest() { TS.on = true; TS.q = []; TS.cur = null; TS.done = false; testEl.hidden = false; renderTest(); loadText(ver).then(() => { if (TS.on) renderTest(); }); }
  function closeTest(silent) { if (!TS.on) return; TS.on = false; testEl.hidden = true; if (!silent && MODE === 'test') setMode(avail(prevMode) || prevMode === 'verse' ? prevMode : 'free', { persist: false }); }
  // ---- Test yourself (rebuilt 2026-12-08, owner's design): it walks you through the palace. For each verse the camera glides to that
  // room's standing spot and the verse's gem pulses; a small card at the bottom asks for the verse; you reveal it and grade yourself
  // Missed it / With effort / Got it. Every grade is kept in this browser (HIST: the last 10 per verse), so the setup can offer your
  // trouble spots. Finish Quiz any time: a results page you can copy as text or save as a picture, with "Practice these".
  let HIST = {}; try { HIST = JSON.parse(lsGet('test-hist') || '{}') || {}; } catch (e) {}
  const GRADES = [['miss', 'Missed it'], ['effort', 'With effort'], ['got', 'Got it']];
  const weakRefs = () => Object.keys(HIST).filter(r => { const h = HIST[r] || [], last = h.slice(-3); return last.length && last.some(g => g < 2); });
  TS.order = lsGet('t-order') || 'book';
  function startTest(refs) {
    refs = refs.slice(); if (TS.order === 'shuffle') shuffle(refs); else refs.sort((a, b) => { const [ac, av] = a.split(':').map(Number), [bc, bv] = b.split(':').map(Number); return ac - bc || av - bv; });
    Object.assign(TS, { q: refs.map(r => ({ ref: r })), res: [], total: refs.length, done: false, shown: false }); testEl.classList.add('walk'); nextCard(); }
  function nextCard() { TS.cur = TS.q.shift() || null; TS.shown = false; if (!TS.cur) { finishQuiz(); return; } goTo(TS.cur.ref); renderTest(); }
  function finishQuiz() { TS.cur = null; TS.done = true; TS.q = []; TS.hid = false; testEl.classList.remove('hid'); testEl.classList.remove('walk'); hilite(null); renderTest(); }
  // the camera: glide straight to the verse's room (no walking path), then pulse its gem
  let hl = null;
  function hilite(ref) {
    if (hl) { hl.gem.scale.setScalar(1); hl.gem.material = hl.mat; hl = null; }
    const w = ref && whereIs(ref); if (!w) return; const l = w.st.loci.find(x => x.v === +ref.split(':')[1]); if (!l || !l.gem) return;
    hl = { gem: l.gem, mat: l.gem.material }; l.gem.material = l.gem.material.clone(); l.gem.material.emissive = new THREE.Color('#ffb020'); l.gem.material.emissiveIntensity = 1.2; }
  (function pulse() { if (hl) hl.gem.scale.setScalar(1.9 + .5 * Math.sin(performance.now() / 260)); requestAnimationFrame(pulse); })();
  function goTo(ref) { const w = whereIs(ref); if (!w) { hilite(null); return; } const i = STATIONS.indexOf(w.st);
    if (i !== idx) { overview = false; idx = i - 1; goOrig(1); if (tween) tween.path = []; }
    hilite(ref); }
  function grade(gi) { const c = TS.cur; if (!c) return; TS.res.push({ ref: c.ref, g: gi });
    (HIST[c.ref] ||= []).push(gi); HIST[c.ref] = HIST[c.ref].slice(-10); lsSet('test-hist', JSON.stringify(HIST));
    KNOWN[c.ref] = gi === 2 ? 2 : Math.max(KNOWN[c.ref] === 2 ? 1 : KNOWN[c.ref] || 0, 1); lsSet('test', JSON.stringify(KNOWN)); nextCard(); }
  const chips = (k, list, cur) => `<div class="mdchips" data-k="${k}">${list.map(([v, l]) => `<button data-v="${v}" class="${String(cur) === String(v) ? 'on' : ''}">${l}</button>`).join('')}</div>`;
  const sorted = list => list.slice().sort((a, b) => { const [ac, av] = a.ref.split(':').map(Number), [bc, bv] = b.ref.split(':').map(Number); return ac - bc || av - bv; });
  function resultsText() { const by = gi => sorted(TS.res.filter(r => r.g === gi)), whereTxt = r => { const w = whereIs(r.ref); return w ? ` (${w.room}${w.obj ? ', ' + w.obj : ''})` : ''; };
    const L = [`${BOOK} LTM: quiz results`, new Date().toLocaleDateString(), `${by(2).length} got it · ${by(1).length} with effort · ${by(0).length} missed · ${TS.res.length} tested`, ''];
    if (by(0).length) L.push('Missed (work on these):', ...by(0).map(r => '  ' + refName(r.ref) + whereTxt(r)), '');
    if (by(1).length) L.push('With effort (review):', ...by(1).map(r => '  ' + refName(r.ref) + whereTxt(r)), '');
    if (by(2).length) L.push('Got it:', '  ' + by(2).map(r => r.ref).join(', '));
    return L.join('\n'); }
  function savePicture() { const lines = resultsText().split('\n'), W = 900, lh = 30, H = 60 + lines.length * lh; const c = document.createElement('canvas'); c.width = W; c.height = H; const k = c.getContext('2d');
    k.fillStyle = '#f4ead6'; k.fillRect(0, 0, W, H); k.fillStyle = '#3b2a1c'; lines.forEach((t, i) => { k.font = (i === 0 ? 'bold 28px' : /:$/.test(t) ? 'bold 22px' : '20px') + ' Georgia, serif'; k.fillText(t, 30, 50 + i * lh, W - 60); });
    const a = document.createElement('a'); a.download = `${BOOK}-quiz-results.png`; a.href = c.toDataURL('image/png'); a.click(); }
  function renderTest() {
    if (!TS.on) return; const vtxt = ref => verseLine(ref);
    if (!TS.cur && !TS.done) { // setup
      const weak = weakRefs().filter(r => verseLine(r)), scopes = [['all', 'Whole book'], ...chList2().map(c => [c, `Chapter ${cnum(c)}`])]; if (weak.length) scopes.push(['weak', `My trouble spots (${weak.length})`]);
      if (TS.scope === 'weak' && !weak.length) TS.scope = 'all';
      const refs = TS.scope === 'weak' ? weak : refsFor(TS.scope), have = TEXT[ver] || (trOf(ver).file === 'verses.json' && Object.keys(VTEXT).length);
      testIn.innerHTML = `<h2>Test yourself</h2><p class="mdsub">You'll walk from place to place. At each spot, say the verse, then check yourself.</p><div class="mdlab">What to practice</div>${chips('scope', scopes, TS.scope)}
        <div class="mdlab">Order</div>${chips('order', [['book', 'Walk in order'], ['shuffle', 'Shuffled']], TS.order)}
        ${TR.length > 1 ? `<div class="mdlab">Bible version</div>${chips('ver', TR.map(t => [t.id, esc(t.label)]), ver)}` : ''}
        <p class="mdfoot">${have ? `${refs.length} verses` : 'Loading the verses…'}</p>
        <button class="mdbig" data-a="start"${have && refs.length ? '' : ' disabled'}>Start</button><button class="mdbig alt" data-a="close">Close</button>`; return; }
    if (TS.done) { const n = gi => TS.res.filter(r => r.g === gi).length, list = gi => sorted(TS.res.filter(r => r.g === gi)), weak = TS.res.filter(r => r.g < 2).length;
      const row = r => { const w = whereIs(r.ref); return `<li><b>${esc(r.ref)}</b>${w ? ` <span>${esc(w.room)}${w.obj ? ' · ' + esc(w.obj) : ''}</span>` : ''}</li>`; };
      testIn.innerHTML = `<h2>Quiz results</h2><p class="mdbigtxt">${n(2)} of ${TS.res.length}</p><p class="mdsub">got it · ${n(1)} with effort · ${n(0)} missed</p>
        ${n(0) ? `<div class="mdlab">Missed: work on these</div><ul class="mdres">${list(0).map(row).join('')}</ul>` : ''}
        ${n(1) ? `<div class="mdlab">With effort: review</div><ul class="mdres">${list(1).map(row).join('')}</ul>` : ''}
        ${n(2) ? `<div class="mdlab">Got it</div><p class="mdgot">${list(2).map(r => esc(r.ref)).join(', ')}</p>` : ''}
        ${TS.res.length ? '<div class="mdtwo"><button class="mdbig alt" data-a="copy">Copy</button><button class="mdbig alt" data-a="pic">Save as picture</button></div>' : '<p class="mdsub">No verses graded yet.</p>'}
        ${weak ? '<button class="mdbig" data-a="redo">Practice these</button>' : ''}<button class="mdbig${weak ? ' alt' : ''}" data-a="again">New quiz</button><button class="mdbig alt" data-a="close">Close</button>`; return; }
    const c = TS.cur, w = whereIs(c.ref), lab = tShort(ver), k = TS.res.length + 1, of = TS.res.length + TS.q.length + 1;
    // hidden: just a small tab, so the room can be looked around (drag) and walked (keys) freely
    testEl.classList.toggle('hid', !!TS.hid);
    if (TS.hid) { testIn.innerHTML = `<button class="mdpill" data-a="unhide">Show quiz · ${esc(c.ref)}</button>`; return; }
    testIn.innerHTML = `<div class="mdtop"><span class="mdscore">${k} of ${of}</span><span><button class="mdlink" data-a="hide">Hide</button> · <button class="mdlink" data-a="done">Finish Quiz</button></span></div>
      <div class="mdq">${esc(refName(c.ref))}</div>${w ? `<div class="mdwhere">${esc(w.room)}</div>` : ''}
      ${TS.shown ? `<div class="mdans"><div class="mdv">“${esc(vtxt(c.ref) || '')}”</div><small>${lab}</small></div><div class="mdthree">${GRADES.map(([a, l], i) => `<button class="mdbig${i === 2 ? '' : ' alt'} g${i}" data-a="${a}">${l}</button>`).join('')}</div>`
        : '<p class="mdsub">Say the verse, then check.</p><button class="mdbig" data-a="reveal">Show the verse</button>'}`;
  }
  const chList2 = () => VERSES.map((n, i) => i + 1).filter(c => c <= BUILT);
  testIn.onclick = e => { const b = e.target.closest('button'); if (!b) return; const chip = b.closest('.mdchips');
    if (chip) { const k = chip.dataset.k, v = b.dataset.v; if (k === 'ver') { setVer(v); return; } TS[k] = v; lsSet(k === 'scope' ? 't-scope' : k === 'order' ? 't-order' : 't-dir', v); renderTest(); return; }
    switch (b.dataset.a) {
      case 'start': startTest(TS.scope === 'weak' ? weakRefs().filter(r => verseLine(r)) : refsFor(TS.scope)); break; case 'close': hilite(null); testEl.classList.remove('walk'); closeTest(); break;
      case 'reveal': TS.shown = true; renderTest(); break;
      case 'hide': TS.hid = true; renderTest(); break; case 'unhide': TS.hid = false; renderTest(); break;
      case 'miss': grade(0); break; case 'effort': grade(1); break; case 'got': grade(2); break;
      case 'done': finishQuiz(); break;
      case 'again': TS.cur = null; TS.done = false; renderTest(); break;
      case 'redo': { const refs = TS.res.filter(r => r.g < 2).map(r => r.ref); TS.cur = null; TS.done = false; startTest(refs); break; }
      case 'copy': { const t = resultsText(); (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => { b.textContent = 'Copied'; }, () => { const ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); b.textContent = 'Copied'; } catch (e) {} ta.remove(); }); break; }
      case 'pic': savePicture(); break;
    } };
  function flyToStation(i) { const st = STATIONS[i]; closeTest(true); TS.cur = null; setMode('verse');
    overview = true; tween = null; doll.target.set(st.x, 0, st.z); doll.theta = Math.atan2(st.x - st.look[0], st.z - st.look[2]); doll.dist = 55; doll.userTilt = false;
    setTimeout(() => { idx = i - 1; goOrig(1); if (tween) { tween.path = []; player.x = tween.x; player.z = tween.z; player.yaw = tween.yaw; player.pitch = tween.pitch; tween = null; } overview = false; }, 1600); }

  // =========================================================== START
  // Free roam from the start question: show the whole town from above with the chapter labels, until the first double-tap drops you in.
  function freeOverview() {
    const f = MD.freeOverview || {}, [x, z] = f.at || [26, 8]; overview = true; tween = null; doll.target.set(x, 0, z); doll.theta = f.theta ?? 0; doll.dist = f.dist ?? 215; doll.userTilt = false; mapbtnEl.textContent = 'Walk';
    const h = $('mdhint'); h.textContent = (matchMedia('(pointer:coarse)').matches ? 'Double-tap' : 'Double-click') + ' anywhere to enter'; h.hidden = false;
    const iv = setInterval(() => { if (!overview || MODE !== 'free') { h.hidden = true; clearInterval(iv); } }, 250); }
  window.__mdFreeOverview = freeOverview;
  // "Show me around": a short sample of the walk. The camera starts high and circles the town a little, drops down in front of the gate,
  // then flies low through the gate and the first district only (timeline in runtime.js); then it lands at the gate and the tour starts
  function showAround() { const P = window.__showPath, endS = P.chEnd(STATIONS[0].ch), bar = $('mdtour'), z = $('mdtourz'); let t = 0, last = performance.now(), done = false, lastCh = -1;
    overview = false; tween = null; tutCam = 'path'; window.__pathT = 0; window.__pathDir = undefined; window.__pathS = -99; window.__tcp = undefined; window.__tutLook = undefined; window.__mdHide = true; bar.hidden = false; document.body.classList.add('touring');
    z.textContent = CFG.name || BOOK;
    const end = () => { if (done) return; done = true; bar.hidden = true; document.body.classList.remove('touring'); tutCam = null; window.__tcp = undefined; window.__tutLook = undefined; window.__mdHide = false; go(0);
      if (!store.get(STORE + '-tut-done')) setTimeout(() => tutShow(Math.max(0, TUT.findIndex(x => x.cam !== 'fly'))), 900); };
    $('mdtourskip').onclick = end;
    (function step() { if (done) return; const now = performance.now(); t = (window.__pathT ?? t) + Math.min(.1, (now - last) / 1000); last = now; window.__pathT = t; const s = window.__pathS ?? -99;
      if (s > -6) { let best = null, bd = 1e9; const [px, pz] = P.at(Math.max(0, s)); for (const sx of STATIONS) { const d = Math.hypot(sx.x - px, sx.z - pz); if (d < bd) { bd = d; best = sx; } }
        if (best && best.ch !== lastCh) { lastCh = best.ch; z.textContent = `${chTitle(best.ch)} · ${ZONE[best.ch - 1]}`; } }
      if (s >= endS) { setTimeout(end, 1500); return; } requestAnimationFrame(step); })(); }
  window.__showAround = showAround;
  { let initial = 'verse', first = false; const um = Q.get('mode'), sm = lsGet('mode');
    if (ALL.includes(um) && avail(um)) initial = um; else if (ALL.includes(sm) && avail(sm)) initial = sm; else first = !Q.has('notut');
    document.body.classList.add('md-' + initial); syncBtn(); syncCredit(); renderMenu();
    loadText(ver).then(j => { renderMenu(); if (!j) { /* no verses file: hide Test and versions */ if (MODE === 'test') setMode('verse', { persist: false }); } else if (tutI >= 0) tutShow(tutI); });
    const st = $('mdstart');
    if (first) { cancelTut(); st.hidden = false; }
    st.onclick = e => { const b = e.target.closest('button'); if (!b) return; st.hidden = true; const m = b.dataset.m; if (m === 'around') { setMode('verse'); showAround(); return; } setMode(m); if (m === 'free') freeOverview();
      if (m === 'verse' && !store.get(STORE + '-tut-done')) tutShow(0); };

    if (initial !== 'verse') setMode(initial, { persist: false }); else { MODE = 'verse'; window.__mdHide = false; }
    syncBtn(); }
}
