import { Matrix4, Vector3 } from "three";
import { decodeStops } from "../street-stop-codec.js";
import { unproject } from "../domain/grid.js";
import { coaches } from "../domain/coach.js";
import { createServer } from "vite";
import { chromium, webkit } from "playwright";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

// Mapped Rautatientori platform, simulated reports and one sidewalk walker.
// Freeze the report clock between captures. Use a fixed camera, no other traffic, real terrain,
// safety checks, door animation, lazy import, transfer and crowd draw path.
const poles = decodeStops(JSON.parse(readFileSync("public/stops.json")));
const { x: u, z: w, angle: a } = poles.find(
  (row) => row.code === "H2139",
);
const heading = a + Math.PI / 2,
  c = Math.cos(heading),
  s = Math.sin(heading);
const x = u - 2.5 * c,
  z = w - 2.5 * s,
  bay = coaches.bus.doors.at(-1);
const [lat, lon] = unproject(x, z);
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
// Skip the moving section between Rautatientori and Kaisaniemenpuisto.
// At the second stop the rider must independently find the sidewalk.
const { x: u2, z: w2, angle: a2 } = poles.find(
  (row) => row.code === "H2061",
);
const heading2 = a2 + Math.PI / 2,
  c2 = Math.cos(heading2),
  s2 = Math.sin(heading2);
const x2 = u2 - 2.5 * c2 + 5 * s2,
  z2 = w2 - 2.5 * s2 - 5 * c2;
const [lat2, lon2] = unproject(x2, z2);
for (let i = 0; i < 11; i++)
  fixture.reports.push([
    170 + i,
    "bus",
    "fixture",
    "67",
    "Torpparinmäki",
    lat2,
    lon2,
    (heading2 * 180) / Math.PI,
    0,
    0,
    1020105,
    +(i >= 2),
    0,
  ]);
// Look along the narrow pavement at Kaisaniemenpuisto to keep the eye outside the facade.
fixture.camera2 = [
  x2 + c2 - s2 * bay,
  z2 + s2 + c2 * bay,
  5.4,
  Math.atan2(c2, s2) + 0.83,
  0.32,
  1.15,
];
fixture.lane = {
  x: u2 + 10 * s2,
  z: w2 - 10 * c2,
  dx: -s2,
  dz: c2,
  length: 16,
  raise: 0,
  corridor: { retired: false },
};
const edits = {
  "world.js": [
    [
      "const obstacles = [];",
      `const obstacles = [];
    window.inspectPosts = () => {
      active.set("test-posts",{x:0,y:0,posts:[110,110,111,110,114,110,116,110]});
      try {
        return [...nearbyObstacles(110,110,4,true)].filter((v,i)=>i%3===0);
      } finally { active.delete("test-posts"); }
    };`,
    ],
  ],
  "feed.js": [
    [
      "const connected = now - last < 12000 && live.size > 2 && Math.abs(seconds - receivedAt) < 12;",
      `
    if(!live.size) for(const row of window.bt.reports) appendLive(live,...row);
    const connected=true;`,
    ],
    ["? seconds - 3", "? window.bt.time"],
  ],
  "main.js": [
    [
      "// @frame begin",
      `// @frame begin
    if(window.bt.time>=170 && !window.bt.moved){window.bt.moved=true;goToPlace(...window.bt.camera2);dist=targetDist;}
    if(!window.bt.started){ window.bt.started=true; goToPlace(...window.bt.camera); dist=targetDist; }`,
    ],
    ["sampleCars: traffic.sample,", "sampleCars: () => [],"],
  ],
  "vehicles.js": [
    [
      "const value = doors.value(v);",
      `const value = doors.value(v);
      if(v.id==='fixture') {
        window.bt.slide=value;
        window.bt.coach=obj.matrix.toArray();
        window.bt.coachTime=window.bt.time;
      }`,
    ],
  ],
  "street-population.js": [
    ["nearbySidewalks: population.nearbySidewalks", "nearbySidewalks: () => window.bt.moved ? [window.bt.lane] : []"],
  ],
  "street-platform.js": [
    ["return platform.cars;", "window.bt.count=crowd.actors.length; return platform.cars;"],
  ],
  "foot-traffic.js": [
    [
      "clearFootprints(actors);",
      `clearFootprints(actors);
    const b=window.bt;
    b.p ??= Object.assign(pedestrian(b.walker),{dt:.016,walk:1,time:1,vx:b.walker.dx,vz:b.walker.dz});
    const walking=actors.includes(b.body);
    actors.length=0;
    if(walking) actors.push(b.body);
    if(!platform?.transfers?.used.has(b.p)) actors.push(b.p);
    b.open=platform.open?.length;

    `,
    ],
  ],
  "crowd.js": [
    [
      "const visible = selectCrowd(actors, crowdLimit, filter, eye, pinned, benchVisible);",
      `window.bt.hiddenRider=filter==="tram" && actors.includes(window.bt.body);
      const visible = selectCrowd(actors, crowdLimit, filter, eye, pinned, benchVisible);`,
    ],
    [
      "poseWalker(p, frame);",
      `if(p===window.bt.p || p===window.bt.body) window.bt.draw={time:window.bt.time,px,pz,base,transferred:p===window.bt.body};
    poseWalker(p, frame);`,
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
  browser = process.argv.includes("--webkit")
    ? await webkit.launch()
    : await chromium.launch({ channel: "chrome" });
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
          window.bt.draw?.time === t && window.bt.draw.transferred === b && window.bt.coachTime === t,
        [time, transferred],
      );
    } catch (error) {
      console.log(await page.evaluate(() => window.bt));
      throw error;
    }
    await page.waitForFunction(
      (value) => window.bt.slide === value,
      +((time >= 103 && time < 109) || time >= 172),
    );
    if (label === "curb") await page.waitForTimeout(1300); // settle street textures
    const sample = await page.evaluate(() => {
      const { draw, events, count, open, coach } = window.bt;
      return { ...draw, events, count, open, coach };
    });
    // The mounted frame precedes the shell mirror. The road can bank
    // differently at each stop, shifting even a stationary passenger.
    const { landing, floor } = coaches.bus.entrance;
    const target = new Vector3(landing, floor, bay).applyMatrix4(
      new Matrix4().fromArray(sample.coach),
    );
    sample.floorError = target.distanceTo(new Vector3(sample.px, sample.base, sample.pz));
    delete sample.coach;
    console.log(label, sample);
    assert.equal(sample.count, 1);
    assert.equal(sample.events, +transferred);
    assert.equal(sample.transferred, transferred);
    const png = await page.screenshot({
      path: "/tmp/bus-transfer-" + label + ".png",
    });
    // Check the actual red coat in the centre of the frame. A transferred
    // body can still be hidden by a missing doorway or broken draw batch.
    if (label !== "closed" && label !== "arrival" && label !== "walking") {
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
    if (time >= 170)
      return { ...sample, side: (sample.px - x2) * c2 + (sample.pz - z2) * s2 };
    return { ...sample, side: (sample.px - x) * c + (sample.pz - z) * s };
  }
  const curb = await shot("curb", 101.1, false);
  const posts = await page.evaluate(() => window.inspectPosts());
  assert.ok(
    posts.includes(0) &&
      posts.includes(1) &&
      posts.includes(4) &&
      !posts.includes(6),
  );
  const begin = await shot("start", 103.1, true);
  const step = await shot("step", 103.95, true);
  const aboard = await shot("aboard", 105, true);
  await page.click('nav [data-mode="tram"]');
  await page.waitForFunction(() => window.bt.hiddenRider);
  await page.evaluate(() => { window.bt.time = 106; });
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  assert(await page.evaluate(() => window.bt.hiddenRider && window.bt.draw.time !== 106));
  await page.click('nav [data-mode=""]');
  await shot("restored", 106, true);
  const closed = await shot("closed", 109.1, true);
  assert.ok(Math.abs(begin.side - curb.side) < 0.001);
  assert.ok(step.side > 1.3 && step.side < 1.8 && step.base > curb.base);
  assert.ok(aboard.floorError < 0.01);
  assert.ok(closed.floorError < 0.01);
  assert.equal(closed.open, 0);
  const arrival = await shot("arrival", 170.1, true);
  await page.waitForTimeout(1000);
  await shot("turn", 172.1, true);
  const exit = await shot("exit", 173.15, true);
  const landing = await shot("landing", 173.8, true);
  await page.waitForTimeout(900);
  const walking = await shot("walking", 174.8, true);
  console.log({ arrival, exit, landing, walking });
  assert.ok(arrival.floorError < 0.01);
  assert.ok(exit.side > 1.3 && exit.side < 1.9);
  assert.ok(Math.abs(landing.side - 2.5) < 0.02 && landing.base < arrival.base);
  assert.ok(Math.hypot(walking.px - landing.px, walking.pz - landing.pz) > 0.7);
  assert.deepEqual(errors, []);
} finally {
  await browser?.close();
  await server.close();
}
