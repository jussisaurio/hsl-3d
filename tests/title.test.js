import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const page = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const script = [...page.matchAll(/<script>([\s\S]*?)<\/script>/g)].slice(0, 2).map((match) => match[1]).join("\n");

// Runs the script of the title as a first visit.
function visit(calm, animations, innerWidth = 1440) {
  const classes = new Set(), net = { getAnimations: () => animations };
  const button = {}, meter = { style: {} }, listeners = new Map();
  const classList = { add: (name) => classes.add(name), remove: (name) => classes.delete(name), contains: (name) => classes.has(name) };
  const world = {
    document: { body: { classList }, querySelector: name => name === "#skip-intro" ? button : name === "#city-loading u" ? meter : net }, localStorage: {}, location: { search: "" }, navigator: { gpu: { requestAdapter: async () => ({}) } },
    matchMedia: () => ({ matches: calm }), innerWidth, innerHeight: 900, addEventListener: (key, fn) => listeners.set(key, fn),
    removeEventListener: key => listeners.delete(key), setTimeout() {},
  };
  runInNewContext(script, world);
  return { classes, net, draw: world.hslTitle, meter, button, listeners };
}

test("the title groups the dissolve on both screens within 40 ms of each piece's delay", () => {
  for (const width of [390, 1440]) {
    const { innerHTML } = visit(false, [], width).net;
    const groups = [...innerHTML.matchAll(/<div class="(tracks|lights)" style="--delay:(\d+)ms">(.*?)<\/div>/g)];
    let count = 0;
    for (const [, type, delay, pieces] of groups) {
      for (const [, tag, arrival] of pieces.matchAll(/<([biu]) [^>]*--t:([\d.]+)s/g)) {
        assert.equal(type, tag === "b" ? "tracks" : "lights");
        assert(Math.abs(Math.round(Number(arrival) * 100) - Number(delay)) <= 40);
        count++;
      }
    }
    assert.equal(count, innerHTML.match(/<[biu] /g).length);
    assert(groups.length > 1 && groups.length < count / 3);
  }
});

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

test("the loading bar follows the city even when the network is still", () => {
  const { meter, draw } = visit(true, []);
  for (const part of [0.15, 0.6, 1]) {
    draw(part);
    assert.equal(meter.style.transform, "scaleX(" + part + ")");
  }
});

test("Tab reaches Skip to map and a tap stays on the button until click", () => {
  const { button, classes, listeners } = visit(false, []);
  listeners.get("keydown")({ key: "Tab", type: "keydown" });
  for (const type of ["pointerdown", "touchstart"]) listeners.get(type)({ type, target: button });
  assert(classes.has("first"));
  button.onclick();
  assert(!classes.has("first"));
  assert(classes.has("touched"));
});

test("interacting with the map still dismisses the loading screen directly", () => {
  for (const type of ["pointerdown", "touchstart", "wheel", "keydown"]) {
    const { classes, listeners } = visit(false, []);
    listeners.get(type)({ type, key: "w" });
    assert(!classes.has("first"));
    assert(classes.has("touched"));
    assert(!listeners.has(type));
  }
});
