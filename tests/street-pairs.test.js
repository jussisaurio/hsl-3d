import test from "node:test";
import assert from "node:assert/strict";
import { matchWindows } from "../street-pairs.js";

const bin = (phase, p) => ({ phase, activePct: [p, 100 - p] });
test("rematches a perfect pair to keep both eligible windows", () => {
  const a = [bin(0, 40), bin(8, 41)],
    b = [bin(0, 40), bin(232, 42)];
  const result = matchWindows(a, b, 0.1);
  assert.deepEqual(result, [
    { a: a[0], b: b[1], tv: 0.02 },
    { a: a[1], b: b[0], tv: 0.01 },
  ]);
});
test("strict phase and clock cutoffs and no reuse", () => {
  const a = [bin(1, 0), bin(1, 0)],
    b = [bin(232, 0), bin(1, 10.001), bin(233, 10)];
  assert.deepEqual(
    matchWindows(a, b, 0.1).map((p) => p.b),
    [b[2]],
  );
  assert.deepEqual(matchWindows([], b, 0.1), []);
});
test("matches exhaustive coverage and minimum cost on small traces", () => {
  let seed = 5;
  function rand(n) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed % n;
  }
  function optimal(a, b) {
    if (!a.length) return [0, 0];
    const [first, ...rest] = a;
    let best = optimal(rest, b);
    b.forEach((v, i) => {
      const cost = Math.abs(first.activePct[0] - v.activePct[0]);
      if (cost > 20 || Math.abs(first.phase - v.phase) > 8) return;
      const [n, total] = optimal(
        rest,
        b.filter((_, k) => k !== i),
      );
      if (n + 1 > best[0] || (n + 1 === best[0] && total + cost < best[1]))
        best = [n + 1, total + cost];
    });
    return best;
  }
  for (let i = 0; i < 80; i++) {
    const group = () =>
      Array.from({ length: 5 }, () => bin(rand(16), rand(51)));
    const a = group(),
      b = group(),
      m = matchWindows(a, b, 0.2);
    assert.equal(new Set(m.map((p) => p.a)).size, m.length);
    assert.equal(new Set(m.map((p) => p.b)).size, m.length);
    assert.deepEqual(
      [m.length, Math.round(m.reduce((s, p) => s + p.tv * 100, 0))],
      optimal(a, b),
    );
  }
});
