// Generates books/galatians.json from the approved layout A (the hill street), the same geometry as prototype/index.html.
// Run: node galatians-ltm/tools/gen-book.mjs   (re-run after changing the layout or the objects below)
import fs from 'fs';
const S = 0.06;
const LEFT = { f: [1, 0], r: [0, -1] }, RIGHT = { f: [-1, 0], r: [0, 1] };
export const FR = [{ o: [0, 0], ...LEFT }, { o: [0, -60], ...LEFT }, { o: [0, -120], ...LEFT }, { o: [70, -120], ...RIGHT }, { o: [70, -60], ...RIGHT }, { o: [70, 0], ...RIGHT }];
const W = (i, px, py) => { const c = FR[i], lx = (px - 380) * S, lz = (py - 400) * S; return [+(c.o[0] + c.r[0] * lx + c.f[0] * lz).toFixed(2), +(c.o[1] + c.r[1] * lx + c.f[1] * lz).toFixed(2)]; };
// slot -> room centre, the viewer's standing point (plan pixels) and the half-size of the square of spots (metres: lateral, depth)
const SL = {
  G: v => ({ c: [264, 400], eye: [264, 492], spread: [1.2, 1.0] }),
  L: v => ({ c: [124, v], eye: [270, v], spread: [1.35, 2.5] }),
  R: v => ({ c: [636, v], eye: [490, v], spread: [1.35, 2.5] }),
  T: v => ({ c: [v, 112], eye: [v, 196], spread: [2.1, 1.45] }),
  C: () => ({ c: [380, 300], eye: [490, 300], spread: [1.85, 1.95] }),
  X: () => ({ c: [496, 400], eye: [496, 326], spread: [1, 1] }),
};
// [slot, v, name, first verse, last verse, objects (one per verse, in spot order 1 near-left, 2 far-left, 3 far-right, 4 near-right, 5 centre)]
const C = [
  { d: 'The Town Gate', ch: 1, rooms: [
    ['G', 264, 'The Town Gate', 1, 5, ['road-traveller-with-basket', 'bridled-donkey', 'man-in-red-cloak', 'street-lamp', 'roman-seal']],
    ['L', 330, 'The Guard House', 6, 10, ['gate-guard', 'spear-rack', 'hanging-oil-lamps', 'stone-bench', 'wax-tablets']],
    ['L', 230, 'The Toll Booth', 11, 15, ['coin-table', 'hanging-scales', 'ledger-desk', 'grain-sack', 'open-coin-chest']],
    ['T', 380, 'The Well', 16, 20, ['water-trough', 'woman-with-basket', 'goat', 'wicker-basket', 'village-well']],
    ['R', 230, 'The Stable', 21, 24, ['grey-donkey', 'horse', 'camel', 'quench-trough']]] },
  { d: 'The Great House', ch: 2, rooms: [
    ['G', 264, 'The Front Door', 1, 5, ['door-in-frame', 'man-in-blue-cloak', 'sealed-letter', 'servant', 'big-jar']],
    ['L', 330, 'The Entrance Hall', 6, 10, ['marble-bench', 'festival-statue', 'scroll-rack', 'big-chest', 'candelabrum']],
    ['L', 230, 'The Dining Room', 11, 15, ['dining-couch', 'fruit-table', 'bread-basket', 'food-spread', 'dining-table-with-chairs']],
    ['T', 380, 'The Upper Room', 16, 20, ['bed', 'writing-desk', 'wall-shelf-of-scrolls', 'open-wardrobe', 'hanging-oil-lamps']],
    ['R', 230, 'The Garden Door', 21, 21, ['fig-tree'], [['garden-plot', 1.6, 1.4]]]] },
  { d: 'The Oak Square', ch: 3, rooms: [
    ['G', 264, 'The Square Archway', 1, 5, ['man-in-brown-cloak', 'fruit-basket', 'street-lamp', 'stone-bench', 'roman-seal']],
    ['L', 330, 'The Troughs', 6, 10, ['dry-stone-trough', 'ox', 'sheep', 'goat', 'water-trough']],
    ['L', 230, 'The Old Oak and Altar', 11, 15, ['priest', 'barley-basket', 'agora-altar', 'altar-with-fire', 'terebinth']],
    ['T', 380, 'The Standing Stones', 16, 20, ['seated-teacher', 'stool-with-tablets', 'scroll-shelf', 'wax-tablet', 'tall-cypress']],
    ['R', 230, 'The Colonnade', 21, 25, ['marble-column', 'cloth-bolts', 'white-cloth-bolts', 'gathering-of-people', 'open-wardrobe']],
    ['C', 0, 'The Fountain', 26, 29, ['husband', 'jar-pyramid-321', 'jar-of-gold', 'lion-head-fountain']]] },
  { d: 'The Caravanserai', ch: 4, rooms: [
    ['G', 264, 'The Yard Gateway', 1, 5, ['grain-sack', 'hand-cart', 'man-in-brown-cloak', 'wicker-basket', 'sheepskin']],
    ['L', 330, "The Heir's Tent: Front", 6, 10, ['padlocked-chest', 'servant', 'sheepskin', 'fleece-on-stone', 'big-chest']],
    ['L', 230, "The Heir's Tent: Back", 11, 15, ['bed-simple', 'wool-basket', 'open-sewing-chest', 'loom', 'candelabrum']],
    ['T', 380, 'The Back Tent', 16, 20, ['cradle', 'fig-bowl', 'jar-pyramid-321', 'honey-and-bread', 'loom-upright-with-seat']],
    ['R', 230, "The Two Women's Tent: Hagar's Side", 21, 25, ['goat', 'loom-simple', 'wicker-basket', 'sheepskin', 'bowl-stack-bench']],
    ['R', 330, "The Two Women's Tent: Sarah's Side", 26, 30, ['cradle-simple', 'fruit-basket', 'food-spread', 'woman-with-basket', 'bread-basket']],
    ['X', 0, 'The Way Out', 31, 31, ['grey-donkey'], [['cart-wheel', 1.2, 1.6]]]] },
  { d: 'The Vineyard Terraces', ch: 5, rooms: [
    ['G', 264, 'The Terrace Gate', 1, 5, ['wicker-basket', 'som-goatskin-bag', 'wool-basket', 'villager-olive-tunic', 'roman-seal']],
    ['L', 330, 'The Bread Oven', 6, 10, ['bread-oven', 'barley-basket', 'grain-sack', 'bread-basket', 'servant']],
    ['L', 230, 'The Wall Tower', 11, 15, ['spear-rack', 'hanging-oil-lamps', 'big-chest', 'wicker-basket', 'stool-with-tablets']],
    ['T', 380, 'The Thorn Hedge', 16, 20, ['som-split-boulder', 'som-scarecrow', 'som-bee-wall', 'garden-plot', 'young-olive-tree']],
    ['R', 280, 'The Fruiting Vines', 21, 25, ['vine-arbour-grapes', 'fruit-basket', 'fig-tree-broad', 'reaper', 'grapevine-trellis']],
    ['C', 0, 'The Wine Press', 26, 26, ['rock-cut-winepress'], [['grapevine-trellis', 2.2, -2.4]]]] },
  { d: 'The Farm Quarter', ch: 6, rooms: [
    ['G', 264, 'The Farm Gate', 1, 5, ['hand-cart', 'som-charcoal-baskets', 'cart-wheel', 'man-in-blue-cloak', 'garden-plot']],
    ['L', 280, 'The Threshing Floor', 6, 10, ['ox-grazing', 'som-plough', 'reaper-with-sickle', 'barley-basket', 'wheat-field']],
    ['T', 380, "The Scribe's Porch", 11, 15, ['writing-desk', 'letter-on-table', 'scroll-rack', 'book-stack', 'seated-teacher']],
    ['R', 280, 'The Sheepfold', 16, 18, ['flock-of-sheep', 'sheep', 'fleece-on-stone']]] },
];
const VERSES = [24, 21, 29, 31, 26, 18];
const book = { book: 'Galatians', translation: 'ESV', mode: 'passages', chapters: [] };
C.forEach((c, i) => {
  const ch = { chapter: c.ch, verses: VERSES[i], district: c.d, section: c.d, rooms: [] };
  c.rooms.forEach(([slot, v, name, a, b, objs, extras = []], k) => {
    const s = SL[slot](v), at = W(i, ...s.c), eye = W(i, ...s.eye), back = +Math.hypot(eye[0] - at[0], eye[1] - at[1]).toFixed(2);
    const verses = []; for (let n = a; n <= b; n++) verses.push(`${c.ch}:${n}`);
    if (objs.length !== verses.length) throw new Error(`${name}: ${objs.length} objects for ${verses.length} verses`);
    ch.rooms.push({ room: k + 1, name, ref: `Galatians ${c.ch}:${a}${b > a ? '-' + b : ''}`, verses, kind: 'custom', builder: 'gal.room', at, viewer: eye, back,
      args: { spread: s.spread, scale: 1 }, objects: [...objs.map(id => ({ id, what: id.replace(/-/g, ' '), ...(id === 'roman-seal' ? { scale: .35 } : {}) })), ...extras.map(([id, f, s2]) => ({ id, what: id.replace(/-/g, ' '), extra: true, at: [f, s2] }))] });
  });
  book.chapters.push(ch);
});
fs.writeFileSync(new URL('../books/galatians.json', import.meta.url), JSON.stringify(book, null, 1));
console.log('rooms', book.chapters.reduce((n, c) => n + c.rooms.length, 0));
