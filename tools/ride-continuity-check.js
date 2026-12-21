import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
import { resolve, join } from "node:path";
import { mkdir, mkdtemp, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";

const measure = process.argv.includes("--timings");
const out = resolve(
  process.env.RIDE_OUT || (await mkdtemp(join(tmpdir(), "ride-qa-"))),
);
await mkdir(out, { recursive: true });
console.log("Evidence", out);
const errors = [];
function replace(src, key, code) {
  assert.equal(src.split(key).length, 2, "hook drift " + key);
  return src.replace(key, () => code);
}
function inject(src, id) {
  if (id === resolve("application/replay.js"))
    return replace(
      src,
      "function time(now) {",
      `function time(now) {
        if (span && window.seekRide != null) {
          origin = now - 1000 * (window.seekRide - span.from);
          window.seekRide = null;
        }`,
    );
  if (id !== resolve("main.js")) return;
  // Use real keyboard handling, filtering, camera math and cabin rendering.
  // Restrict only the pool the random chooser can draw from.
  src = replace(
    src,
    "pickRide(transit.current.vehicles, transit.second,",
    "pickRide(window.focusRide?transit.current.vehicles.filter(a=>a.id===window.focusRide):transit.current.vehicles, transit.second,",
  );
  return replace(
    src,
    "monitor?.mark('render');",
    `monitor?.mark('render');
 const {selected,follow,chasing,operator:operatorSeat,seated:seatRide,held:heldPose}=session;
 window.ageWait ??= () => session.resume(performance.now()-70000);
 if(window.captureFirst&&window.rideKey&&selected===window.focusRide){
   window.captureFirst=false;
   const canvas=document.createElement("canvas");
   canvas.width=640;canvas.height=380;
   canvas.getContext("2d").drawImage(renderer.domElement,0,0,640,380);
   window.coldShot=canvas.toDataURL("image/jpeg",.92);
 }
 if(window.rideTrace.length<2400)window.rideTrace.push({
  now,submitted:performance.now(),time:feedTime,id:selected,online,follow,chasing,operatorSeat,seatRide,seated:!!seated,held:!!heldPose,staleExit:!!heldPose&&document.querySelector("#alight")?.hidden===false,
  fov:camera.fov,p:camera.position.toArray(),q:camera.quaternion.toArray(),lookYaw:rideLens.yaw,lookPitch:rideLens.pitch,
  station:atCentralStation(),v:v&&[v.x,v.z,v.angle],key:window.rideKey
 });`,
  );
}
const cacheDir = await mkdtemp(join(tmpdir(), "ride-vite-"));
let server, browser;
try {
  server = await createServer({
    cacheDir,
    server: { host: "127.0.0.1", hmr: false, watch: null },
    plugins: [{ name: "ride-check", enforce: "pre", transform: inject }],
  });
  await server.listen();
  browser = await chromium.launch({ channel: "chrome" });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 760 },
    serviceWorkers: "block",
  });
  const page = await context.newPage();
  page.setDefaultTimeout(14000);
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (
      /Shader Error|VALIDATE_STATUS|WebGL: INVALID|Cabin detail unavailable/.test(
        m.text(),
      )
    )
      errors.push(m.text().slice(0, 320));
  });
  page.on("websocket", (ws) => {
    if (ws.url().includes("mqtt.hsl.fi")) errors.push("Unmocked transit feed");
  });
  await page.addInitScript(() => {
    window.rideTrace = [];
    window.rideKey = 0;
    window.addEventListener(
      "keydown",
      (e) => {
        if (e.code === "KeyR") window.rideKey = performance.now();
      },
      true,
    );
    const Original = window.Worker;
    window.Worker = class extends EventTarget {
      constructor(url, options) {
        if (!String(url).includes("hfp.worker"))
          return new Original(url, options);
        super();
        window.fakeFeed = this;
      }
      terminate() {
        window.fakeFeed = null;
      }
      postMessage() {}
    };
    const clock = Date.now;
    window.later = 0;
    Date.now = () => clock() + window.later;
    window.report = (active = true, destination = "Torpparinmäki") => {
      const t = Date.now() / 1000 - 4.1;
      const data = [1, 2, 3].map((i) => [
        t,
        "bus",
        "parked-" + i,
        "42",
        "Kamppi",
        60.17,
        24.931 + i * 0.001,
        10,
        0,
        0,
      ]);
      if (active)
        data.push([
          t,
          "bus",
          "resume-bus",
          "67",
          destination,
          60.171,
          24.94,
          15,
          7,
          0,
        ]);
      window.fakeFeed.onmessage({ data });
    };
  });
  await page.goto(server.resolvedUrls.local[0] + "?station=day", {
    waitUntil: "domcontentloaded",
  });
  const wait = (fn) => page.waitForFunction(fn);
  await wait(
    () => window.fakeFeed?.onmessage && window.rideTrace.at(-1)?.time > 0,
  );
  const snapshot = async (label) => {
    if (!measure)
      await page.screenshot({ path: join(out, label + ".jpg"), quality: 90 });
    const s = await page.evaluate(() => window.rideTrace.at(-1));
    console.log(label, s?.id, s?.seated, s?.held, s?.time);
    return s;
  };
  const next = async () => {
    const n = await page.evaluate(() => window.rideTrace.length);
    await page.waitForFunction((n) => window.rideTrace.length > n, n);
    return page.evaluate(() => window.rideTrace.at(-1));
  };
  async function seek(t, id) {
    await page.evaluate(
      ([t, id]) => {
        window.focusRide = id;
        window.seekRide = 1797190000 + t;
      },
      [t, id],
    );
    await page.waitForFunction(() => window.seekRide === null);
  }
  async function board(id, label) {
    await page.evaluate((flag) => {
      window.rideTrace = [];
      window.rideKey = 0;
      window.captureFirst = flag;
      window.coldShot = null;
    }, !measure);
    await page.keyboard.press("r");
    await page.waitForFunction((id) => window.rideTrace.at(-1)?.id === id, id);
    if (!measure)
      await writeFile(
        join(out, label + "-first.jpg"),
        Buffer.from(
          (await page.evaluate(() => window.coldShot)).split(",")[1],
          "base64",
        ),
      );
    await page.waitForFunction(() => window.rideTrace.at(-1)?.seated);
    await page.waitForTimeout(1000);
    const frames = await page.evaluate(() => {
      const start = window.rideTrace.findIndex(
        (f) => f.key && f.id === window.focusRide,
      );
      return start < 0 ? [] : window.rideTrace.slice(start);
    });
    await writeFile(join(out, label + ".json"), JSON.stringify(frames));
    await snapshot(label + "-settled");
    assert(
      frames.every(
        (f) =>
          f.chasing && f.follow && f.id === id && f.seatRide && !f.operatorSeat,
      ),
    );
    assert(frames.length > 4, label + " no ride sequence");
    if (id === "12-2214")
      assert(frames[0].station, "cut into the empty station tile");
    const eye = (f) => {
      const angle = (-f.v[2] * Math.PI) / 180,
        s = Math.sin(angle),
        c = Math.cos(angle);
      const x = f.p[0] - f.v[0],
        z = f.p[2] - f.v[1];
      return [c * x - s * z, s * x + c * z];
    };
    const [u, v] = eye(frames[0]);
    assert(
      Math.abs(u - 0.94) < 0.1,
      label + " first frame outside passenger seat",
    );
    for (const f of frames) {
      assert(f.seated && f.fov === 74, label + " changed to exterior lens");
      const [a, b] = eye(f);
      assert(Math.hypot(a - u, b - v) < 0.12, label + " moving passenger eye");
    }
    if (measure) {
      const gaps = frames
        .slice(1)
        .map((f, i) => f.submitted - frames[i].submitted)
        .sort((a, b) => a - b);
      console.log(
        "input to first submit",
        frames[0].submitted - frames[0].key,
        "p95",
        gaps[Math.floor(gaps.length * 0.95)],
        "peak",
        gaps.at(-1),
      );
    }
  }
  async function tab(live) {
    // Playwright may keep both tabs visible. Exercise the app's visibility
    // handlers explicitly only when Chrome did not send the hidden event.
    const before = await next();
    const alt = await page.context().newPage();
    await alt.bringToFront();
    const simulated = await page.evaluate(() => {
      if (document.hidden) return false;
      Object.defineProperty(document, "hidden", {
        value: true,
        configurable: true,
      });
      document.dispatchEvent(new Event("visibilitychange"));
      return true;
    });
    await alt.waitForTimeout(1100);
    if (live)
      await page.evaluate(() => {
        window.later += 180000;
        window.report(false);
      });
    await page.bringToFront();
    if (simulated)
      await page.evaluate(() => {
        delete document.hidden;
        document.dispatchEvent(new Event("visibilitychange"));
      });
    await alt.close();
    const after = await next();
    assert.equal(after.id, before.id);
    assert(
      after.follow &&
        after.chasing &&
        after.seated &&
        after.operatorSeat === before.operatorSeat,
    );
    assert.equal(after.lookYaw, before.lookYaw);
    assert.equal(after.lookPitch, before.lookPitch);
    console.log(
      "tab",
      simulated ? "visibility event" : "native",
      after.time - before.time,
    );
    if (!live)
      assert(
        after.time - before.time < (after.now - before.now) / 1000 - 0.8,
        "replay advanced in background",
      );
    return after;
  }
  // A pinch can be interrupted without a blur or gestureend. A future
  // wheel event must still work when the page becomes visible again.
  await page.evaluate(() => {
    const canvas = document.querySelector("#overlay");
    canvas.dispatchEvent(new Event("gesturestart", {bubbles:true, cancelable:true}));
    Object.defineProperty(document, "hidden", {value:true, configurable:true});
    document.dispatchEvent(new Event("visibilitychange"));
    delete document.hidden;
    document.dispatchEvent(new Event("visibilitychange"));
    const r = document.querySelector("#north").getBoundingClientRect();
    const hit = document.elementFromPoint(r.x + r.width/2, r.y + r.height/2);
    if (hit?.closest("button")?.id !== "north") throw Error("Compass unreachable");
  });
  // Real replay fixtures. Bus 600 ends at 572, then ages out at 607.
  // Bus 717 first appears at 555, after the loop returns to 537.
  await seek(551.2, "12-2214");
  await board("12-2214", "bus-600");
  await page.mouse.wheel(125, 10);
  await wait(() => Math.abs(window.rideTrace.at(-1).lookYaw) > 0.01);
  await tab(false);
  await seek(573, "12-2214");
  const last = await next();
  await seek(609, "12-2214");
  const gap = await snapshot("gap");
  assert.equal(gap.id, "12-2214", "replay report gap ended the ride");
  assert.deepEqual(gap.p, last.p);
  assert.deepEqual(gap.q, last.q);
  assert(gap.held && gap.seated);
  assert.equal(
    await page.textContent(".timing small"),
    "Between recorded reports",
  );
  await seek(558, "12-1332");
  await board("12-1332", "bus-717");
  await seek(651, "12-1332");
  await wait(() => window.rideTrace.at(-1).time < 1797190545);
  const loop = await snapshot("loop");
  assert(!(await page.evaluate(()=>window.rideTrace.some(f=>f.staleExit))),"stale Get off offer");
  assert(loop.held && loop.id === "12-1332" && loop.seated);
  await seek(555.5, "12-1332");
  await wait(() => !window.rideTrace.at(-1).held);
  assert.equal((await next()).id, "12-1332");
  await page.keyboard.press("Escape");
  await page.evaluate(() => {
    window.focusRide = "resume-bus";
    window.report();
  });
  await wait(() => window.rideTrace.at(-1).online);
  await board("resume-bus", "live-fixture");
  await page.click("#operator");
  await wait(() => window.rideTrace.at(-1).operatorSeat);
  await tab(true);
  await wait(() => window.rideTrace.at(-1).held);
  await wait(
    () => document.querySelector("#status").textContent === "Reconnecting",
  );
  // Simulate a persisted page with no visibilitychange. Advance only
  // the existing missing-report deadline, keeping real frame times.
  await page.evaluate(() => {
    window.dispatchEvent(new PageTransitionEvent("pagehide", {persisted:true}));
    window.ageWait();
    window.dispatchEvent(new PageTransitionEvent("pageshow", {persisted:true}));
  });
  const resumed = await next();
  assert(resumed.held && resumed.seated && resumed.id === "resume-bus");
  const disconnected = await snapshot("offline");
  assert.equal(await page.textContent(".timing strong"), "Last known position");
  await page.evaluate(() => window.report());
  await wait(() => !window.rideTrace.at(-1).held);
  await wait(() => document.querySelector("#status").textContent === "Live");
  const recovered = await snapshot("recovered");
  assert(
    recovered.operatorSeat && recovered.seated && recovered.id === "resume-bus",
  );
  assert.deepEqual(recovered.p, disconnected.p);
  assert.deepEqual(recovered.q, disconnected.q);
  await page.evaluate(() => {
    window.later += 180000;
    window.report(false);
  });
  await wait(() => window.rideTrace.at(-1).held);
  await page.keyboard.press("Escape");
  await page.evaluate(() => window.report());
  assert(!(await next()).chasing);
  assert(await page.locator("#info").isHidden());
  await board("resume-bus", "before-reuse");
  await page.evaluate(() => {
    window.later += 180000;
    window.report(false);
  });
  await wait(() => window.rideTrace.at(-1).held);
  await page.evaluate(() => window.report(true, "Another destination"));
  await wait(() => !window.rideTrace.at(-1).held);
  const replaced = await next();
  assert(!replaced.id && !replaced.chasing, "Reconnected to a different trip under the old fleet number");
  assert(await page.locator("#info").isHidden());
  assert.deepEqual(errors, []);
} finally {
  console.log(errors);
  await browser?.close();
  await server?.close();
  await rm(cacheDir, { recursive: true, force: true });
}
