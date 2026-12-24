import assert from "node:assert/strict";
import test from "node:test";
import { drawUnseen, unseen } from "../presentation/unseen.js";

test("one hidden draw goes under each picture, and its failure stays its own", async () => {
  const log = [];
  const first = unseen(() => log.push("a")), second = unseen(() => { throw Error("lost"); }), third = unseen(() => log.push("c"));
  drawUnseen();
  assert.deepEqual(log, ["a"]);
  await first;
  drawUnseen();
  await assert.rejects(second, /lost/);
  drawUnseen();
  drawUnseen();
  await third;
  assert.deepEqual(log, ["a", "c"]);
});
