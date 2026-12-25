import test from "node:test";
import assert from "node:assert/strict";
import { jokes, titleNotes } from "../presentation/title-notes.js";

test("only work under way is told, in turns and with its own jokes", () => {
  let count = 1, buildings = true, shaders = true;
  const shown = [];
  const sample = titleNotes((joke, fact) => shown.push([joke, fact]), [
    ["buildings", () => buildings && `${count} pieces`],
    ["shaders", () => shaders && `${count} shaders`],
  ], () => 0);
  sample(0);
  count = 2;
  sample(200);
  assert.deepEqual(shown, [[jokes.buildings[0], "1 pieces"], [jokes.buildings[0], "2 pieces"]]);
  sample(3000);
  assert.deepEqual(shown.at(-1), [jokes.shaders[0], "2 shaders"]);
  // Finished work leaves at once, without waiting for its joke.
  shaders = false;
  sample(3200);
  assert.deepEqual(shown.at(-1), [jokes.buildings[1], "2 pieces"]);
  buildings = false;
  const before = shown.length;
  sample(9000);
  assert.equal(shown.length, before);
});
