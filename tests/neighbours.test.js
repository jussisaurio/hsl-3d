// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { neighbours } from "../simulation/neighbours.js";

test("everybody within one cell is found, once, wherever the square lies", () => {
  let seed = 5;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const around = neighbours();
  let found = 0, asked = 0;
  for (let round = 0; round < 60; round++) {
    // From a wide square to a small one, so that numbers of the last picture would show.
    const x = (random() - 0.5) * 9000, z = (random() - 0.5) * 9000, reach = 260 - 4 * round, size = 9 + 35 * random();
    const list = Array.from({ length: Math.floor(300 * random()) }, () => [x + (random() - 0.5) * 800, z + (random() - 0.5) * 800]);
    list.push([NaN, z], [x - reach, z + reach], [x + reach, z - reach]);
    around.lay(x, z, reach, size);
    list.forEach(([a, b], i) => around.add(i, a, b));
    for (let k = 0; k < 40; k++) {
      const u = x + (random() * 2 - 1) * reach, v = z + (random() * 2 - 1) * reach, near = [...around.near(u, v)];
      assert.equal(new Set(near).size, near.length);
      for (const [i, [a, b]] of list.entries()) if (Math.abs(a - u) <= size && Math.abs(b - v) <= size) {
        assert(near.includes(i));
        found++;
      }
      asked += near.length;
    }
  }
  assert(found > 1000 && asked < 20 * found);
});
