import { createServer } from "vite";
import { chromium } from "playwright";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

// Mapped Rautatientori platform, simulated reports and one sidewalk walker.
// Freeze the report clock between captures. Use a fixed camera, no other traffic, real terrain,
// safety checks, door animation, lazy import, transfer and crowd draw path.
const [u, w, a] = JSON.parse(readFileSync("public/stops.json")).find(
  (row) => row[4] === "H2139",
);
const heading = a + Math.PI / 2,
  c = Math.cos(heading),
  s = Math.sin(heading);
const x = u - 2.5 * c,
  z = w - 2.5 * s,
  bay = 12.34 / 9;
const lat =
  (Math.atan(Math.sinh(Math.PI * (1 - (4742 + z / 1216) / 8192))) * 180) /
  Math.PI;
const lon = ((x / 1216 + 9327 - 8192) * 360) / 16384;
const px = x + 2.55 * c - (bay - 0.32) * s,
  pz = z + 2.55 * s + (bay - 0.32) * c;
const fixture = {
  reports: Array.from({ length: 14 }, (_, i) => [
    100 + i,
    "bus",
    "fixture",
    "67",
    "Torpparinmäki",
    lat,
    lon,
    (heading * 180) / Math.PI,
    0,
    0,
    1020105,
    +(i >= 3 && i < 9),
    0,
  ]),
  walker: {
    x: px,
    z: pz,
    px,
    pz,
    dx: -s,
    dz: c,
    length: 8,
    phase: 0.42,
    size: 0.94,
    dir: -heading,
    skin: 0.75,
    hair: 0.3,
    coat: [0.81, 0.11, 0.025],
    choice: 0.5,
  },
  camera: [
    x + c - s * bay,
    z + s + c * bay,
    5.4,
    Math.atan2(c, s) + 0.24,
    0.32,
    1.15,
  ],
  time: 101.1,
  events: 0,
};
const edits = {
  "feed.js": [
    [
      "const connected = now - last < 12000 && live.size > 2;",
      `
    if(!live.size) for(const row of window.bt.reports) append(live,...row);
    const connected=true;`,
    ],
    ["? Date.now() / 1000 - 3", "? window.bt.time"],
  ],
  "main.js": [
    [
      "function frame(now) {",
      `function frame(now) {
    if(!window.bt.started){ window.bt.started=true; goToPlace(...window.bt.camera); dist=targetDist; }`,
    ],
    [
      "const { angle: elevation, range } = view;",
      "const {angle: elevation, range} = {angle:el,range:dist}; aimHeight=1.15;",
    ],
    ["platform.cars = cars;", "platform.cars = [];"],
  ],
  "vehicles.js": [
    [
      "const value = aperture(doorStates, v, waveTime.value);",
      "const value = aperture(doorStates, v, waveTime.value); if(v.id==='fixture') window.bt.slide=value;",
    ],
  ],
  "crowd.js": [
    [
      "platform?.update?.(visible, eye, platform);",
      `
    const b=window.bt;
    b.p ??= Object.assign(pedestrian(b.walker),{dt:.016,walk:1,time:1,vx:b.walker.dx,vz:b.walker.dz});
    visible.length=0;
    if(!platform?.update?.used.has(b.p)) visible.push(b.p);
    b.open=platform.open?.length;
    platform?.update?.(visible, eye, platform);
    b.count=visible.length;`,
    ],
    [
      "poseWalker(p);",
      `if(p===window.bt.p || p===window.bt.body) window.bt.draw={time:window.bt.time,px,pz,base,transferred:p===window.bt.body};
    poseWalker(p);`,
    ],
  ],
  "bus-transfer.js": [
    [
      "aboard.set(v, r);",
      `aboard.set(v,r);
    window.bt.events++;
    window.bt.body=r.body;
`,
    ],
  ],
};
const server = await createServer({
  server: { host: "127.0.0.1", port: 4198, hmr: false },
  plugins: [
    {
      name: "test-boarding",
      enforce: "pre",
      transform(src, id) {
        const changes = edits[id.split("/").pop()];
        if (!changes) return;
        for (const [from, to] of changes) {
          assert.equal(src.split(from).length, 2, from);
          src = src.replace(from, to);
        }
        return src;
      },
    },
  ],
});
let browser;
try {
  await server.listen();
  browser = await chromium.launch({ channel: "chrome" });
  const page = await browser.newPage({
    viewport: { width: 1200, height: 800 },
    serviceWorkers: "block",
  });
  page.setDefaultTimeout(10000);
  const errors = [];
  page.on("pageerror", (e) => {
    errors.push(e.message);
    console.error(e.message);
  });
  await page.addInitScript((f) => {
    window.bt = f;
    window.__HSL_REPLAY__ = true;
  }, fixture);
  await page.goto(server.resolvedUrls.local[0] + "?station=day");
  async function shot(label, time, transferred) {
    await page.evaluate((t) => {
      window.bt.time = t;
    }, time);
    try {
      await page.waitForFunction(
        ([t, b]) =>
          window.bt.draw?.time === t && window.bt.draw.transferred === b,
        [time, transferred],
      );
    } catch (error) {
      console.log(await page.evaluate(() => window.bt));
      throw error;
    }
    await page.waitForFunction(
      (value) => window.bt.slide === value,
      +(time >= 103 && time < 109),
    );
    if (label === "curb") await page.waitForTimeout(1300); // settle street textures
    const sample = await page.evaluate(() => {
      const { draw, events, count, open } = window.bt;
      return { ...draw, events, count, open };
    });
    console.log(label, sample);
    assert.equal(sample.count, 1);
    assert.equal(sample.events, +transferred);
    assert.equal(sample.transferred, transferred);
    const png = await page.screenshot({
      path: "/tmp/bus-transfer-" + label + ".png",
    });
    // Check the actual red coat in the centre of the frame. A transferred
    // body can still be hidden by a missing doorway or broken draw batch.
    if (label !== "closed") {
      const red = await page.evaluate(async (data) => {
        const img = new Image();
        img.src = "data:image/png;base64," + data;
        await img.decode();
        const canvas = document.createElement("canvas");
        canvas.width = 400;
        canvas.height = 400;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, -400, -150);
        const rgba = ctx.getImageData(0, 0, 400, 400).data;
        let pixels = 0;
        for (let i = 0; i < rgba.length; i += 4)
          if (
            rgba[i] > 65 &&
            rgba[i] > rgba[i + 1] * 2 &&
            rgba[i] > rgba[i + 2] * 2
          )
            pixels++;
        return pixels;
      }, png.toString("base64"));
      assert.ok(red > 3500, label + " missing coat (" + red + " pixels)");
    }
    return { ...sample, side: (sample.px - x) * c + (sample.pz - z) * s };
  }
  const curb = await shot("curb", 101.1, false);
  const begin = await shot("start", 103.1, true);
  const step = await shot("step", 103.95, true);
  const aboard = await shot("aboard", 105, true);
  const closed = await shot("closed", 109.1, true);
  assert.ok(Math.abs(begin.side - curb.side) < 0.001);
  assert.ok(step.side > 1.3 && step.side < 1.8 && step.base > curb.base);
  assert.ok(
    Math.abs(aboard.side - 0.68) < 0.01 &&
      Math.abs(aboard.side - closed.side) < 0.01,
  );
  assert.equal(closed.open, 0);
  assert.deepEqual(errors, []);
} finally {
  await browser?.close();
  await server.close();
}
