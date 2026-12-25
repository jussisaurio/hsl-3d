// One of the quick checks: npm run test:contracts
import assert from "node:assert/strict";
import { orderMarkers, markerArt, placeOffset, markerOverlap, nameWidth } from "../markers.js";
let state = 7;
const random = () =>
  (state = (Math.imul(state, 1664525) + 1013904223) >>> 0) / 2 ** 32;
const point = () => ({
  x: random() * 900,
  y: random() * 700,
  w: 18 + random() * 15,
});
const pins = Array.from({ length: 50 }, point),
  places = Array.from({ length: 7 }, point),
  dots = Array.from({ length: 1000 }, point);
for (let i = 0; i < 500; i++) {
  const { x, y, w } = point();
  const count = (dy) =>
    dots.filter((a) => Math.abs(a.x - x) < 55 && Math.abs(a.y - y - dy) < 12)
      .length;
  const expected = [0, -18, 18, -34, 34].reduce((best, dy) =>
    count(dy) < count(best) ? dy : best,
  );
  assert.equal(placeOffset({ x, y }, dots), expected);
  for (const spread of [1, 1.5, 2.6]) {
    assert.equal(
      markerOverlap(places, pins, x, y, w, spread),
      places.some(
        (a) => Math.abs(a.x - x) < w + a.w && y - a.y < 24 && y - a.y > -45,
      ) ||
        pins.some(
          (a) =>
            Math.abs(a.x - x) < w + a.w + 30 * spread &&
            Math.abs(a.y - y) < 58 * spread,
        ),
    );
  }
}
assert(nameWidth("KAARTINKAUPUNKI") > 1.8 * nameWidth("KAMPPI"));

const painted = [], drawn = [], stems = [];
globalThis.document = {
  createElement() {
    return {getContext: () => ({
      setTransform() {},
      strokeText() {},
      fillRect(...args) { stems.push(args); },
      beginPath() {}, roundRect() {}, fill() {}, stroke() {},
      fillText(name) { painted.push(name); },
    })};
  },
};
const art = markerArt();
for (const x of [140, 140.25]) {
  art.district({ drawImage: (...args) => drawn.push(args) }, x, 80, "KAMPPI");
}
assert.deepEqual(painted, ["KAMPPI"]);
assert.equal(drawn[0][0], drawn[1][0]);
assert.equal(drawn[1][1] - drawn[0][1], .25);
for (const x of [90, 90.5]) {
  art.city({ drawImage: (...args) => drawn.push(args) }, x, 80, "LEPPÄVAARA");
}
assert.deepEqual(painted, ["KAMPPI","LEPPÄVAARA"]);
assert.equal(drawn[2][0], drawn[3][0]);
assert.equal(drawn[3][1] - drawn[2][1], .5);
const canvas = { drawImage: (...args) => drawn.push(args) };
for (const metro of [false, true]) {
  const count = stems.length;
  for (const x of [100, 210]) art.badge(canvas, x, 40, 20, "red", false, true, "K", metro);
  assert.equal(stems.length, count + 1);
  assert.deepEqual(stems.at(-1), [-.8, 0, 1.6, metro ? 31 : 37]);
  assert.equal(drawn.at(-1)[0], drawn.at(-2)[0]);
  assert.equal(drawn.at(-1)[2], 15);
  assert.equal(drawn.at(-1)[0].height, 128);
}
art.badge(canvas, 100, 40, 20, "red", true, true, "K", false);
art.badge(canvas, 100, 40, 20, "red", false, false, "K", false);
assert.equal(stems.length, 2);
assert.equal(drawn.at(-1)[2], 8);
delete globalThis.document;

// Compare changing visibility, crossing labels, equal depths and abrupt
// camera reversals to a fresh stable sort of the input on every frame.
const pool = Array.from({length:520},(_,index)=>({
  index,priority:0,p:{y:Math.floor(random()*110)}
}));
const ordered=[];
for(let frame=0;frame<500;frame++){
  const count=frame%11===0?Math.floor(random()*pool.length):pool.length;
  for(let i=0;i<count;i++){
    const m=pool[i];
    m.p.y=frame%17===0?-m.p.y:m.p.y+1;
    if(random()<.005)m.p.y++;
    if(random()<.003)m.priority=(m.priority+1)%3;
  }
  const expected=pool.slice(0,count).sort((a,b)=>b.priority-a.priority||b.p.y-a.p.y);
  orderMarkers(ordered,pool,count);
  assert.equal(ordered.length,count);
  for(let i=0;i<count;i++)assert.equal(ordered[i],expected[i]);
}
orderMarkers(ordered,pool,0);
assert.deepEqual(ordered,[]);
