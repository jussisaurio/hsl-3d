import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const page = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const script = [...page.matchAll(/<script>([\s\S]*?)<\/script>/g)].slice(0, 2).map((match) => match[1]).join("\n");

// Runs the script of the title as a first visit.
function visit(calm, animations) {
  const classes = new Set(), net = { getAnimations: () => animations };
  const classList = { add: (name) => classes.add(name), remove: (name) => classes.delete(name), contains: (name) => classes.has(name) };
  const world = {
    document: { body: { classList }, querySelector: () => net }, localStorage: {}, location: { search: "" }, navigator: { gpu: { requestAdapter: async () => ({}) } },
    matchMedia: () => ({ matches: calm }), innerWidth: 1440, innerHeight: 900, addEventListener() {}, setTimeout() {},
  };
  runInNewContext(script, world);
  return { classes, net, draw: world.hslTitle };
}

test("the title of a visit with reduced motion has nothing to hurry", () => {
  const { classes, net, draw } = visit(true, []);
  assert(classes.has("first") && classes.has("still"));
  assert.match(net.innerHTML, /<svg/);
  for (const part of [0.15, 0.6, 1]) draw(part);
});

test("the app hurries the lines of the title to what is ready", () => {
  const rates = [];
  const line = (endTime) => ({ currentTime: 0, effect: { getComputedTiming: () => ({ endTime }) }, updatePlaybackRate: (rate) => rates.push(rate) });
  visit(false, [line(3000), line(6000)]).draw(1);
  assert.deepEqual(rates, [10, 10]);
});
