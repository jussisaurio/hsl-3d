import { stationTile } from "../domain/grid.js";
import { preview } from "vite";
import { chromium, webkit } from "playwright";
import { readdir } from "node:fs/promises";
import assert from "node:assert/strict";
const capped30 = process.argv.includes("--pan-30");
if (capped30 && process.argv.includes("--pan")) throw Error("Run 30 Hz probes separately");
const pan = capped30 || process.argv.includes("--pan");
const constrained = process.argv.includes("--constrained");
const apple = process.argv.includes("--webkit"),
  live = process.argv.includes("--live");
const workerCache = process.argv.includes("--worker-cache");
const navigation = process.argv.includes("--navigation") || workerCache;
const settle = process.argv.includes("--settle");
if ((navigation || settle) && (pan || constrained || live || apple))
  throw Error("Repeat navigation requires local Chrome at 10 Mbps");
const http2 = process.argv.includes("--http2");
if (http2 && (live || apple || constrained))
  throw Error("HTTP/2 preview requires local Chrome at 10 Mbps");
async function temporaryTLS() {
  // Keep the loopback test certificate and private key in memory only.
  const { execFileSync } = await import("node:child_process");
  const pem = execFileSync(
    "openssl",
    [
      "req",
      "-x509",
      "-newkey",
      "ec",
      "-pkeyopt",
      "ec_paramgen_curve:prime256v1",
      "-nodes",
      "-keyout",
      "-",
      "-out",
      "-",
      "-days",
      "1",
      "-subj",
      "/CN=localhost",
    ],
    { stdio: ["ignore", "pipe", "ignore"] },
  );
  return { key: pem, cert: pem };
}
const tls = http2 && (await temporaryTLS());
const pagesCache = process.argv.includes("--pages-cache");
const requests = new Map();
// Resource Timing hides responses fetched by the service worker. Count
// encoded response bodies at the origin too, including background loads.
const audit = process.argv.includes("--audit-transfer");
if (audit && !(pagesCache && workerCache && http2))
  throw Error("Use --http2 --worker-cache --pages-cache with --audit-transfer");
let visits = [];
function reportTraffic(run, phase) {
  const groups = {}, seen = new Map();
  let total = 0;
  for (const { path, bytes } of visits) {
    const name = paths.get(path) || path;
    const group = name.endsWith(".js") ? "js" :
      name.startsWith("/city/") ? "survey" :
      /\.(webp|jpg|png)$/.test(name) ? "images" : "other";
    groups[group] = (groups[group] || 0) + bytes;
    total += bytes;
    if (bytes) seen.set(name,(seen.get(name)||0)+1);
  }
  console.log("Origin",run,phase,JSON.stringify({requests:visits.length,total,groups,
    duplicates:[...seen].filter(([,n])=>n>1)}));
  if (phase!=="10s") return;
  for (const {path,bytes} of visits) {
    const name=paths.get(path)||path;
    console.log("Body",run,bytes,name);
    assert(name!=="/stop-map.webp" && !name.startsWith("assets/overview-"),
      "Speculative mobile download "+name);
  }
  if (run==="cold") assert(groups.js>0 && groups.js<630000,"Unexpected mobile JS bytes");

}
const cachePreview = {
  name: "pages-cache-preview",
  configurePreviewServer(server) {
    server.middlewares.use((req, res, next) => {
      if (audit || (workerCache && req.url.endsWith(".webp"))) {
        const entry = {path:req.url.slice("/hsl-3d/".length), bytes:0};
        visits.push(entry);
        res.once("finish", () => { entry.status = res.statusCode; });
        for (const name of ["write","end"]) {
          const send = res[name];
          res[name] = function(chunk,...args) {
            if (chunk && typeof chunk !== "function")
              entry.bytes += Buffer.byteLength(chunk);
            return send.call(this,chunk,...args);
          };
        }
      }
      if (/^\/hsl-3d\/(assets|data)\//.test(req.url)) {
        const path = req.url.slice("/hsl-3d/".length);
        requests.set(path, (requests.get(path) ?? 0) + 1);
        // Match the observed Pages lifetime for content-addressed files.
        const set = res.setHeader;
        res.setHeader = function (name, value) {
          return set.call(
            this,
            name,
            name.toLowerCase() === "cache-control" ? "max-age=600" : value,
          );
        };
        res.setHeader("Cache-Control", "max-age=600");
      }
      next();
    });
  },
};
const server =
  !live &&
  (await preview({
    configFile: false,
    plugins: pagesCache ? [cachePreview] : [],
    base: "/hsl-3d/",
    build: { outDir: "dist-pages" },
    preview: {
      cors: pagesCache ? false : undefined,
      host: "127.0.0.1",
      port: 4195,
      https: tls || undefined,
    },
  }));
const url = live
  ? "https://jussisaurio.github.io/hsl-3d/"
  : server.resolvedUrls.local[0];
const manifest = (await readdir("dist-pages/assets")).find((f) =>
  f.startsWith("data-"),
);
const paths = new Map(
  Object.entries((await import("../dist-pages/assets/" + manifest)).default).map(
    ([k, v]) => [v, k],
  ),
);
const chromeArgs = [];
if (tls) {
  // Trust only this run's ephemeral loopback key, including worker scripts.
  const { createHash, createPublicKey } = await import("node:crypto");
  const key = createPublicKey(tls.key).export({ format: "der", type: "spki" });
  chromeArgs.push(
    "--ignore-certificate-errors-spki-list=" +
      createHash("sha256").update(key).digest("base64"),
  );
}
const browser = await (apple ? webkit : chromium).launch(
  apple
    ? { executablePath: process.env.WEBKIT_PATH }
    : { channel: "chrome", args: chromeArgs },
);
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 3,
    serviceWorkers: live || workerCache ? "allow" : "block",
  });
  const errors = [];
  page.on("console", (m) => {
    if (m.type() === "error") console.log(m.text().slice(0, 350));
  });
  page.on("pageerror", (e) => {
    errors.push(e.message);
    console.log(e.message);
  });
  const cdp = !apple && (await page.context().newCDPSession(page));
  if (cdp) {
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    await cdp.send("Network.enable");
    await cdp.send("Network.emulateNetworkConditions", {
      offline: false,
      latency: 80,
      downloadThroughput: constrained ? 500000 : 1250000,
      uploadThroughput: 250000,
    });
  }
  await page.addInitScript((replay) => {
    window.__HSL_REPLAY__ = replay;
    performance.setResourceTimingBufferSize(2000);
    const fill = CanvasRenderingContext2D.prototype.fillText;
    CanvasRenderingContext2D.prototype.fillText = function (text, x, ...args) {
      if (text === "KAARTINKAUPUNKI") {
        if (this.canvas.id === "overlay") {
          window.label = x;
          window.onDistrictDraw?.(x);
        } else window.districtSprite = this.canvas;
      }
      return fill.call(this, text, x, ...args);
    };
    // Marker sprites have a 64 CSS pixel destination height. The overlay
    // receives this call after installing the corresponding hit target.
    const paint = CanvasRenderingContext2D.prototype.drawImage;
    CanvasRenderingContext2D.prototype.drawImage = function (image, ...args) {
      const result = paint.call(this, image, ...args);
      // Track the actual overlay draw, including cache hits. The text
      // itself is rasterized at x=0 on the offscreen sprite.
      if (image === window.districtSprite && this.canvas.id === "overlay") {
        const x = args[0] + args[2] / 2;
        window.label = x;
        window.onDistrictDraw?.(x);
      }
      if (
        this.canvas.id === "overlay" &&
        image.height === 128 &&
        args[3] === 64
      ) {
        window.firstBadge ??= Math.round(performance.now());
      }
      return result;
    };
    window.long = [];
    if (PerformanceObserver.supportedEntryTypes?.includes("longtask"))
      new PerformanceObserver((l) =>
        long.push(
          ...l
            .getEntries()
            .map((e) => [Math.round(e.startTime), Math.round(e.duration)]),
        ),
      ).observe({ type: "longtask" });
    const originals = [],
      proto = WebGL2RenderingContext.prototype;
    for (const key of ["drawElements", "drawArrays", "drawElementsInstanced"]) {
      const orig = proto[key];
      proto[key] = function (...args) {
        if (!window.first) {
          window.first = Math.round(performance.now());
          for (const [k, v] of originals) proto[k] = v;
        }
        return orig.apply(this, args);
      };
      originals.push([key, orig]);
    }
  }, !live);
  const active = new Map();
  if (navigation || settle) {
    page.on("request", (r) => {
      if (r.url().startsWith(url))
        active.set(r, paths.get(r.url().slice(url.length)) ?? r.resourceType());
    });
    page.on("requestfinished", (r) => active.delete(r));
    page.on("requestfailed", (r) => active.delete(r));
    cdp.on("Network.responseReceived", ({ type, response }) => {
      if (response.url.startsWith(url + "assets/three-")) {
        const headers = Object.fromEntries(
          Object.entries(response.headers).map(([k, v]) => [
            k.toLowerCase(),
            v,
          ]),
        );
        console.log(
          "Module cache",
          headers["cache-control"],
          headers.etag,
          response.fromServiceWorker,
          response.fromDiskCache,
        );
      }
      if (type !== "Document") return;
      const t = response.timing;
      console.log("Document", response.protocol, {
        reused: response.connectionReused,
        connection: response.connectionId,
        connect: t?.connectStart,
        sent: t?.sendStart,
        headers: t?.receiveHeadersStart,
      });
    });
  }
  for (const run of pan || constrained || (http2 && !navigation && !settle)
    ? ["cold"]
    : ["cold", "warm"]) {
    if (run === "warm" && (navigation || settle)) {
      if (settle) await page.waitForLoadState("networkidle");
      if (workerCache) {
        await page.waitForFunction(
          () => !!navigator.serviceWorker.controller,
          null,
          { timeout: 5000 },
        );
        if (pagesCache) {
          const { checkOpeningCache } =
            await import("./opening-cache-check.js");
          await checkOpeningCache(page, requests);
        }
      }
      console.log(
        "Outstanding",
        active.size,
        JSON.stringify([...active.values()]),
      );
    }
    visits = [];
    await page.goto(url, { waitUntil: "domcontentloaded" });
    if (http2)
      assert.equal(
        await page.evaluate(
          () => performance.getEntriesByType("navigation")[0].nextHopProtocol,
        ),
        "h2",
      );
    await page.waitForFunction(() => window.first, null, { timeout: 60000 });
    console.log(run, "first draw", await page.evaluate(() => window.first));
    if (audit) reportTraffic(run,"draw");
    if (pan) {
      const { loadingPan } = await import("../loading-pan.js");
      const stop = process.argv.includes("--tasks")
        ? await (
            await import("../loading-tasks.js")
          ).traceLoadingTasks(page, cdp)
        : null;
      try {
        await loadingPan(page, cdp, constrained ? 9800 : 6800, capped30);
      } finally {
        await stop?.();
      }
    } else if (run === "cold")
      await page.screenshot({ path: "/tmp/opening.jpg", scale: "css" });
    await page.waitForFunction(
      () =>
        performance.getEntriesByName("hsl-station").length &&
        window.label &&
        document.querySelector("#status").textContent !== "Loading",
      null,
      { timeout: 30000 },
    );
    // Give the full peripheral imagery its own deadline at 4 Mbps.
    // The survey, replay and outlines have independent timing checks. People
    // and the models of the landmarks follow the first picture.
    await page.waitForFunction(
      () => ["hsl-crowd", "hsl-landmarks"].every((name) => performance.getEntriesByName(name).length),
      null,
      { timeout: 30000 },
    );
    await page.waitForTimeout(constrained ? 2200 : 500);
    await page.screenshot({
      path: "/tmp/mobile-" + run + ".jpg",
      scale: "css",
    });
    if (http2 && run === "cold") {
      // Multiplexed downloads can still be active at the screenshot.
      // Keep the original deadline and check responseEnd independently.
      const background = [...paths]
        .filter(([, path]) =>
          ["/region/1165-592.webp", "/region/1166-592.webp"].includes(path),
        )
        .map(([key]) => url + key);
      await page.waitForFunction(
        (urls) =>
          performance.now() >= 4650 ||
          urls.every((u) => performance.getEntriesByName(u).length),
        background,
      );
    }
    const verbose = process.argv.includes("--waterfall");
    if (verbose || (!apple && !live && run === "cold")) {
      const timeline = await Promise.all(
        [page, ...page.workers()].map(async (target) =>
          target
            .evaluate(() =>
              performance
                .getEntriesByType("resource")
                .map((e) => [
                  e.name,
                  performance.timeOrigin + e.startTime,
                  performance.timeOrigin + e.responseEnd,
                  e.transferSize,
                  e.encodedBodySize,
                ]),
            )
            .catch(() => []),
        ),
      );
      const start = await page.evaluate(() => performance.timeOrigin);
      const rows = timeline
        .flatMap((entries, i) =>
          entries
            .filter(([u]) => u.startsWith(url))
            .map(([u, a, b, bytes, size]) => [
              Math.round(a - start),
              Math.round(b - start),
              i,
              bytes,
              size,
              paths.get(u.slice(url.length)) ||
                u.slice(url.length).split("?")[0],
            ]),
        )
        .sort((a, b) => a[1] - b[1]);
      if (verbose) {
        for (const row of rows) console.log(...row);
        console.log(
          "Total transferred",
          rows.reduce((n, r) => n + r[3], 0),
        );
      }
      if (!apple && !live && run === "cold") checkStationTraffic(rows);
    }
    const { resources, ...stats } = await page.evaluate(() => ({
      navigation: (() => {
        const nav = performance.getEntriesByType("navigation")[0];
        if (!nav) return;
        const script = performance
          .getEntriesByType("resource")
          .find((e) => e.name.includes("/assets/three-"));
        return {
          request: Math.round(nav.requestStart),
          response: Math.round(nav.responseStart),
          received: Math.round(nav.responseEnd),
          interactive: Math.round(nav.domInteractive),
          moduleStart: script && Math.round(script.startTime),
          moduleEnd: script && Math.round(script.responseEnd),
          moduleStartToDraw:
            script && Math.round(window.first - script.startTime),
        };
      })(),
      resources: performance
        .getEntriesByType("resource")
        .map((e) => [
          e.name,
          Math.round(e.startTime),
          Math.round(e.responseEnd),
          e.transferSize,
        ]),
      replay: performance.getEntriesByName("hsl-replay-ready").at(-1)?.detail,
      firstBadge: window.firstBadge,
      harbor: performance.getEntriesByName("hsl-harbor").at(-1)?.detail,
      cars: performance.getEntriesByName("hsl-traffic").at(-1)?.detail,
      sheets: performance.getEntriesByName("hsl-station").at(-1)?.detail,
      openingTask: long.reduce(
        (peak, [at, ms]) =>
          at <= window.firstBadge ? Math.max(ms, peak) : peak,
        0,
      ),
      tasks: long.sort((a, b) => b[1] - a[1]).slice(0, 8),
      marks: performance
        .getEntriesByType("mark")
        .map((e) => [e.name, Math.round(e.startTime)]),
      status: document.querySelector("#status").textContent,
      heap: performance.memory?.usedJSHeapSize,
    }));
    console.log(
      stats,
      resources.length,
      resources.reduce((s, e) => s + e[3], 0),
    );
    const marks = Object.fromEntries(stats.marks);
    const cold = run === "cold";
    if (!live) {
      assert.equal(stats.harbor, "worker", "Missing worker-built harbour");
      assert.equal(stats.cars, 694, "Incomplete simulated traffic");
      assert.equal(stats.sheets, 8, "Missing station survey geometry");
      assert(marks["hsl-crowd"], "Missing background crowd preparation");
      assert(marks["hsl-outlines"], "Missing landmark outlines");
      assert(marks["hsl-waves"], "Missing wave texture");
      for (const [request] of resources) {
        const path = paths.get(request.slice(url.length));
        assert(
          path !== "/waves.bin" && path !== "/stops.json",
          "Unexpected full download " + path,
        );
      }
      assert(marks["hsl-surround"], "Missing surrounding elevations");
      assert(marks["hsl-landmarks"], "Missing landmark meshes");
      const opening = resources.map(([u]) => paths.get(u.slice(url.length)));
      for (const path of ["/replay.json", "/detail-compact.pack"])
        assert(
          !opening.includes(path),
          "Unexpected full-size download " + path,
        );
      const first = await page.evaluate(() => window.first);
      assert(
        stats.openingTask < 120,
        "Opening task took " + stats.openingTask + " ms",
      );
      assert(
        stats.tasks.every(([, ms]) => ms < 120),
        "Startup blocked the main thread for 120 ms",
      );
      const drawLimit = apple ? (cold ? 1000 : 500) : constrained ? 2250 : cold ? 1500 : 1000;
      assert(
        first < drawLimit,
        "Slow first draw " + first,
      );
      assert(
        stats.firstBadge < (apple ? (cold ? 1300 : 650) : drawLimit),
        "Slow transit markers " + stats.firstBadge,
      );
      assert(
        marks["hsl-skyline"] < (constrained ? 2250 : cold ? 2100 : 1100),
        "Slow opening skyline",
      );
      assert(
        marks["hsl-outlines"] < (constrained ? 2900 : cold ? 2400 : 1500),
        "Slow opening landmarks",
      );
      assert(
        marks["hsl-traffic"] < (constrained ? 3900 : cold ? 2400 : 1500),
        "Slow traffic preparation",
      );
      assert(
        marks["hsl-surround"] < (constrained ? 4300 : cold ? 2400 : 1500),
        "Slow surrounding terrain",
      );
      const replay = resources.find(
        ([u]) => paths.get(u.slice(url.length)) === "/replay.pack",
      );
      assert(replay?.[2] < first + 6000, "Late replay continuation");
      assert(marks["hsl-replay-ready"] < first + 6000, "Replay still decoding");
      assert.equal(stats.replay.reports, 18192, "Missing continuation reports");
      assert(stats.replay.peak < 16.7, "Replay chunk consumed a full frame");
      assert(
        marks["hsl-station"] < (constrained ? 8400 : cold ? 4400 : 2400),
        "Slow station",
      );
      assert(stats.status === "Replay");
      assert(
        !resources.some(
          ([u]) => paths.get(u.slice(url.length)) === "/terrain.bin",
        ),
      );
    }
    if (process.argv.includes("--verbose"))
      for (const [u, ...r] of resources)
        console.log(
          paths.get(u.slice(url.length)) || u.slice(url.length),
          ...r,
        );
    for (const path of [
      "/stops/0_0.pack",
      "/replay-start.pack",
      "/opening/1165-592.webp",
      "/opening/1166-592.webp",
      "/region/1165-593.webp",
      "/region/1166-593.webp",
      "/replay.pack",
      "/centre.bin",
      "/surround.bin",
      "/skyline.bin",
      "/region/1165-592.webp",
      "/region/1166-592.webp",
    ]) {
      const n = resources.filter(
        ([urlString]) => paths.get(urlString.slice(url.length)) === path,
      ).length;
      if (!live) assert.equal(n, 1, path);
    }
    if (audit) {
      reportTraffic(run,"ready");
      await page.waitForFunction(()=>performance.now()>=10000);
      reportTraffic(run,"10s");
    }
    if (audit && !cold) {
      // Check the deferred downloads in the same visit, after measuring idle.
      const sheet = page.waitForResponse(r=>paths.get(r.url().slice(url.length))==="/stop-map.webp");
      for(let i=0;i<3;i++) await page.click("#plus");
      assert((await sheet).ok(),"Missing shelter poster on approach");
      await page.click("#region");
      await page.waitForSelector("body.regional #atlas canvas");
      console.log("On-demand shelter poster and regional map verified");
    }
    if (cdp && process.argv.includes("--memory")) {
      console.log("Before GC", await cdp.send("Runtime.getHeapUsage"));
      await cdp.send("HeapProfiler.collectGarbage");
      console.log("After GC", await cdp.send("Runtime.getHeapUsage"));
    }
    if (!live && !pan && !constrained && run === "cold") {
      const touch = await page.evaluate(() => {
        const canvas = document.querySelector("#overlay");
        const style = getComputedStyle(canvas);
        function cancelled(type, count) {
          const event = new Event(type, { bubbles: true, cancelable: true });
          Object.defineProperty(event, "touches", { value: Array(count) });
          return !canvas.dispatchEvent(event);
        }
        return [style.touchAction, style.overscrollBehaviorX, style.overscrollBehaviorY,
          cancelled("touchstart", 1), cancelled("touchstart", 2), cancelled("touchmove", 1)];
      });
      console.log("Map gesture policy", touch);
      assert.deepEqual(touch, ["none", "none", "none", false, apple, apple]);
    }
    if (!pan && !constrained && cdp && run === "cold") {
      const gesture = async (points, dx, dy, spread = 0) => {
        for (let i = 0; i <= 10; i++)
          await cdp.send("Input.dispatchTouchEvent", {
            type: i ? "touchMove" : "touchStart",
            touchPoints: points.map(([x, y], id) => ({
              id: id + 1,
              x: x + ((dx + (id ? 1 : -1) * spread) * i) / 10,
              y: y + (dy * i) / 10,
            })),
          });
        await cdp.send("Input.dispatchTouchEvent", {
          type: "touchEnd",
          touchPoints: [],
        });
        await page.waitForTimeout(300);
      };
      const position = () => page.evaluate(() => window.label);
      const scale = () =>
        page.locator("#scale").evaluate((e) => e.style.width + e.textContent);
      const a = await position();
      await gesture([[162, 428]], 55, 0);
      const b = await position();
      await gesture(
        [
          [130, 428],
          [235, 428],
        ],
        -55,
        0,
      );
      const c = await position();
      console.log("One and two finger pans", a, b, c);
      assert(b > a + 15 && c < b - 15);
      const before = await scale();
      await gesture(
        [
          [130, 428],
          [235, 428],
        ],
        0,
        0,
        35,
      );
      assert.notEqual(await scale(), before);
      assert.deepEqual(
        await page.evaluate(() => [scrollX, scrollY, visualViewport.scale]),
        [0, 0, 1],
      );
    }
    if (live) {
      await page.waitForFunction(
        () => document.querySelector("#status").textContent === "Live",
        null,
        { timeout: 30000 },
      );
      console.log(
        "Live feed verified by",
        await page.evaluate(() => Math.round(performance.now())),
      );
    }
    assert.deepEqual(errors, []);
  }
} finally {
  await browser.close();
  if (server) await server.close();
}

// Count a fixed set of resources regardless of how many neighbouring
// tiles have started streaming by the time the screenshot is taken.
function checkStationTraffic(rows) {
  const key = stationTile;
  const required = [
    `/tiles/${key}.pbf`,
    `/low/${key}.webp`,
    `/city/${key}.mask`,
    ...Array.from({ length: 8 }, (_, i) => [
      `/city/${key}-${i}.bin`,
      `/city/compact/${key}-${i}.webp`,
    ]).flat(),
  ];
  let bytes = 0,
    last = 0;
  for (const path of required) {
    const matches = rows.filter((r) => r[5] === path);
    assert.equal(matches.length, 1, "Missing or duplicate " + path);
    const [, , worker, , encoded] = matches[0];
    let payload = encoded;
    // Chrome can report zero encodedBodySize for service-worker images.
    // Require a single completed origin response as independent evidence.
    if (!encoded && workerCache && pagesCache && path.endsWith(".webp")) {
      const responses = visits.filter((v) => paths.get(v.path) === path);
      assert.equal(responses.length, 1, "Missing or duplicate origin request " + path);
      assert.equal(responses[0].status, 200, "Incomplete origin response " + path);
      payload = responses[0].bytes;
    }
    assert(worker && payload > 0, "Expected worker payload " + path);
    bytes += payload;
    last = Math.max(last, matches[0][1]);
  }
  console.log("Station payload bytes", bytes);
  assert(bytes < 1690000, "Excessive station payload");
  // Resource timings are relative to each worker. The caller converts
  // them all to the page clock before comparing the two queues.
  const background = rows.filter((r) =>
    ["/region/1165-592.webp", "/region/1166-592.webp"].includes(r[5]),
  );
  assert.equal(background.length, 2, "Missing full background imagery");
  const adjacent = rows.filter(
    (r) => /^\/(tiles|city|low)\//.test(r[5]) && !r[5].includes(key),
  );
  for (const [start, , , , , path] of [...background, ...adjacent])
    assert(start >= last, "Competing with the station download " + path);
  assert(
    background.every((r) => r[1] < (constrained ? 9900 : 4650)),
    "Full background images arrived late",
  );
  console.log(
    "Station download ended",
    last,
    "background ready",
    Math.max(...background.map((r) => r[1])),
  );
  assert(
    !rows.some((r) => ["/canopies.json", "/crossings.json"].includes(r[5])),
    "Opening workers fetched the entire city register",
  );
}
