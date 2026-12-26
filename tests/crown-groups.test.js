import test from "node:test";
import assert from "node:assert/strict";
import { crownLevel, crownLevels, crownPlots, pairCrowns } from "../presentation/crown-groups.js";

const trees = (rows) => ({ position: rows.flatMap(([x, z]) => [x, 5, z]), build: rows.flatMap(([, , r, , turn = 0]) => [r * Math.cos(turn), r * Math.sin(turn), 7]), tint: rows.flatMap(([, , , kind]) => [.1, 65.2, kind + .3]) });
const area = ({ build }) => { let sum = 0; for (let i = 0; i < build.length; i += 3) sum += Math.PI * (build[i] ** 2 + build[i + 1] ** 2); return sum; };

test("two neighbours of a kind become one of the size of both", () => {
  const one = pairCrowns(trees([[0, 0, 3, 2, .4], [8, 0, 3, 2]]));
  assert.equal(one.position.length, 3);
  assert.ok(Math.abs(one.position[0] - 4) < 1e-9);
  assert.ok(Math.abs(area(one) - 18 * Math.PI) < 1e-9);
  assert.deepEqual([...one.tint], [.1, 65.2, 2.3]);
});
test("crowns that overlap do not grow by what they share", () => {
  const same = pairCrowns(trees([[0, 0, 3, 2], [0, 0, 3, 2]]));
  assert.ok(Math.abs(area(same) - 9 * Math.PI) < 1e-9);
});
test("other kinds and trees far apart stay alone", () => {
  assert.equal(pairCrowns(trees([[0, 0, 3, 2], [4, 0, 3, 4]])).position.length, 6);
  assert.equal(pairCrowns(trees([[0, 0, 3, 2], [40, 0, 3, 2]])).position.length, 6);
});
test("a park keeps its cover from one list to the next", () => {
  let seed = 1;
  const dice = () => (seed = seed * 16807 % 2147483647) / 2147483647, park = trees(Array.from({ length: 2000 }, () => [dice() * 900 - 450, dice() * 900 - 450, 2.5 + 2 * dice(), 0]));
  const { levels, ...all } = crownLevels(park);
  assert.equal(levels[0].count, 2000);
  assert.ok(levels[1].count < 1500 && levels[2].count < 1000 && levels[3].count < 900, levels.map((l) => l.count).join());
  for (const { start, count } of levels) {
    const share = area({ build: all.build.slice(3 * start, 3 * (start + count)) }) / area(park);
    assert.ok(share > .85 && share < 1.0001, `${share}`);
  }
});
test("the lists change with the size of a crown", () => {
  assert.deepEqual([2.1, 1.9, 1.1, .6].map(crownLevel), [0, 1, 2, 3]);
});

test("plots keep every tree of every list, each inside the box of its group", () => {
  let seed = 3;
  const dice = () => (seed = seed * 16807 % 2147483647) / 2147483647, park = crownLevels(trees(Array.from({ length: 501 }, (_, i) => [dice() * 900 - 450, dice() * 900 - 450, 3, i % 5 ? 2 : 19])));
  const { levels, boxes, groups, position, tint } = crownPlots(park, park.levels, 16, 19);
  assert.equal(boxes.length, 6 * groups.length);
  assert.equal(position.length, 3 * 16 * groups.length);
  levels.forEach(({ start, count }, k) => {
    assert.equal(start % 16, 0);
    const names = (p, from) => Array.from({ length: count }, (_, i) => [...p.slice(3 * (from + i), 3 * (from + i) + 3)].join()).sort();
    assert.deepEqual(names(position, start), names(park.position, park.levels[k].start));
    for (let i = start; i < start + count; i++) {
      const g = i >> 4;
      for (let a = 0; a < 3; a++) assert.ok(position[3 * i + a] > boxes[6 * g + a] && position[3 * i + a] < boxes[6 * g + a + 3]);
      assert.ok(groups[g] & (Math.floor(tint[3 * i + 2]) === 19 ? 1 : 2));
    }
  });
});
