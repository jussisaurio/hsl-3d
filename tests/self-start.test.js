import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { createSelfStart, wait } from "../application/self-start.js";

// The marks as the script in index.html sets them, on a page that takes input.
const script = readFileSync(new URL("../index.html", import.meta.url), "utf8")
  .match(/<script>\s*\/\/ Every visit[\s\S]*?(?=\n\s*\/\/ The city is drawn with WebGPU)/)[0].replace("<script>", "") + "\n}";
function visit({ search = "", calm = false, seen, saveData = false } = {}) {
  const marks = new Set(), listeners = [], storage = seen ? { "hsl3d-visited": seen } : {};
  const page = { contains: (name) => marks.has(name), add: (name) => marks.add(name), remove: (name) => marks.delete(name) };
  const skip = {};
  runInNewContext(script, {
    document: { body: { classList: page }, querySelector: selector => selector === "#skip-intro" ? skip : null },
    localStorage: storage, navigator: {}, location: { search, hash: "" }, hslPlace: search,
    innerWidth: 1280, innerHeight: 720, matchMedia: () => ({ matches: calm }),
    addEventListener: (type, run, { once } = {}) => listeners.push({ type, run, once }),
    removeEventListener(type, run) {
      const index = listeners.findIndex(l => l.type === type && l.run === run);
      if (index >= 0) listeners.splice(index, 1);
    },
  });
  const due = createSelfStart(page, { saveData: () => saveData });
  let now = 0;
  return {
    page,
    skip,
    input(type, event = {}) {
      for (const one of listeners.filter((l) => l.type === type)) {
        if (one.once) listeners.splice(listeners.indexOf(one), 1);
        one.run({ type, movementX: 0, movementY: 0, ...event });
      }
    },
    // The title lifts, and the camera comes down behind it.
    lift() { page.add("open"); this.run(8); page.remove("first"); },
    run(seconds, step = 100) {
      let starts = 0;
      for (const until = now + seconds * 1000; now < until;) starts += due(now += step);
      return starts;
    },
    sleep(seconds) { now += seconds * 1000; },
  };
}

test("the film begins by itself twelve seconds after the title, once", () => {
  const { lift, run, ...rest } = visit(), one = { lift, run, ...rest };
  assert.equal(one.run(30), 0, "the title is still up");
  one.lift();
  assert.equal(one.run(wait / 1000 - 8 - 0.5), 0);
  assert.equal(one.run(1), 1);
  assert.equal(one.run(600), 0);
});

test("an address that asks for something keeps the map", () => {
  for (const search of ["?ride=tram", "?stop=1020453", "?place=cathedral", "?view=passenger", "?sky=live", "?journey=1", "?film", "?flyover=day"]) {
    const one = visit({ search });
    one.lift();
    assert.equal(one.run(60), 0, search);
  }
});

test("any sign of a person keeps the map, whenever it comes", () => {
  for (const [type, event] of [["pointerdown"], ["touchstart"], ["wheel"], ["keydown"], ["pointermove", { movementX: 1 }]]) {
    const early = visit();
    early.input(type, event);
    early.lift();
    assert.equal(early.run(60), 0, type + " during the title");
    const late = visit();
    late.lift();
    late.run(3);
    late.input(type, event);
    assert.equal(late.run(60), 0, type + " after the title");
  }
});

test("choosing Skip to map keeps the automatic tour from taking over", () => {
  const one = visit();
  one.input("pointerdown", { target: one.skip });
  assert(one.page.contains("first"));
  one.skip.onclick();
  assert(!one.page.contains("first"));
  one.lift();
  assert.equal(one.run(60), 0);
});

test("a pointer that only lies on the page is nobody", () => {
  const one = visit();
  one.input("pointermove");
  one.lift();
  assert.equal(one.run(60), 1);
  const other = visit();
  other.input("pointermove");
  other.input("pointermove", { movementY: 2 });
  other.lift();
  assert.equal(other.run(60), 0);
});

test("reduced motion, saved data and a return visit keep the map, and each has its title", () => {
  for (const kind of [{ calm: true }, { saveData: true }, { seen: "__SHADERS__" }]) {
    const one = visit(kind);
    assert(one.page.contains("first"));
    one.lift();
    assert.equal(one.run(60), 0, JSON.stringify(kind));
  }
});

test("a film that was handed over does not begin again", () => {
  const one = visit();
  one.lift();
  assert.equal(one.run(60), 1);
  one.input("pointerdown");
  assert.equal(one.run(600), 0);
});

test("time in a background tab does not count", () => {
  const one = visit();
  one.lift();
  one.sleep(300);
  assert.equal(one.run(2), 0);
  assert.equal(one.run(10), 1);
});
