// One of the quick checks: npm run test:contracts
import assert from "node:assert/strict";
import { modes } from "../domain/transit-modes.js";
import { drawTicket } from "../souvenir.js";

// Canvas commands are recorded rather than rasterized. Verify the print
// content independently of host fonts, GPU availability and local time.
globalThis.Path2D = class {
  constructor(d) {
    assert(!/NaN|undefined|Infinity/.test(d));
    this.d = d;
  }
};
globalThis.OffscreenCanvas = class {
  getContext() {
    return {
      createImageData(w, h) {
        return { data: new Uint8ClampedArray(w * h * 4) };
      },
      putImageData() {},
      fillRect() {},
    };
  }
};
function print(data) {
  const commands = [];
  const c = new Proxy(
    {
      measureText(text) {
        return { width: text.length * 18 };
      },
      createPattern() {
        return "grain";
      },
    },
    {
      get(ctx, key) {
        return ctx[key] ?? ((...args) => commands.push([key, ...args]));
      },
    },
  );
  const canvas = { getContext: () => c };
  assert.equal(drawTicket(canvas, Object.freeze(data)), canvas);
  assert.equal(canvas.width, 1260);
  assert.equal(canvas.height, 600);
  assert.equal(
    commands.filter(([k]) => k === "save").length,
    commands.filter(([k]) => k === "restore").length,
  );
  return commands;
}
const trip = {
  line: "971A",
  id: "20-505",
  to: "Pohjois-Haaga via Töölö",
  speed: 6.25,
  delay: -75,
  online: true,
  serial: 32,
  time: Date.UTC(2026, 0, 1, 22, 18, 40) / 1000,
};
const plates = new Set();
for (const mode of modes) {
  const commands = print({ ...trip, mode });
  const texts = commands.filter(([k]) => k === "fillText").map(([, s]) => s);
  for (const s of [
    mode.toUpperCase(),
    "971A",
    "20-505",
    "LIVE",
    "23 km/h",
    "1m 15s late",
    "02 JAN 2026",
    "00:18:40",
    "№ 00032",
    "NOT VALID FOR TRAVEL",
  ])
    assert(texts.includes(s), s);
  assert(texts.join(" ").includes(trip.to));
  plates.add(JSON.stringify(commands.filter(([k]) => k === "fill")));
  assert.deepEqual(print({ ...trip, mode }), commands);
}
assert.equal(plates.size, modes.length);
assert.throws(() => print({ ...trip, mode: "unknown" }), /Unknown print mode/);
const replay = print({
  mode: "bus",
  time: Date.UTC(2026, 6, 1, 12) / 1000,
  delay: 1,
})
  .filter(([k]) => k === "fillText")
  .map(([, s]) => s);
for (const s of ["REPLAY", "15:00:00", "1s early", "—"])
  assert(replay.includes(s));
assert(!/undefined|NaN|null/.test(replay.join(" ")));
console.log(
  "Five deterministic souvenir plates, Helsinki time, labels and fallback values verified",
);
