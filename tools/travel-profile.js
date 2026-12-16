import { chromium } from "playwright";
import { readdir } from "node:fs/promises";
import { preview } from "vite";
import assert from "node:assert/strict";
const compact = process.argv.includes("--compact");
const rounds = process.argv.includes("--long") ? 10 : 3;
const pages = process.argv.includes("--pages");
const site = await preview({
  ...(pages
    ? { configFile: false, base: "/hsl-3d/", build: { outDir: "dist-pages" } }
    : {}),
  preview: { host: "127.0.0.1", port: 4198 },
});
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: compact
      ? { width: 390, height: 844 }
      : { width: 1440, height: 900 },
    deviceScaleFactor: compact ? 3 : 1.5,
    hasTouch: compact,
    isMobile: compact,
  });
  const dev = await page.context().newCDPSession(page);
  const errors = [];
  // The Pages build replaces original paths with content hashes. Count
  // responses outside the page so the resource timing buffer cannot fill up.
  const table =
    pages &&
    (await readdir("dist-pages/assets")).find((name) =>
      /^data-.*\.js$/.test(name),
    );
  const files = pages && (await import("../dist-pages/assets/" + table)).default;
  const regions = new Set(
    Object.entries(files || {})
      .filter(([name]) => name.startsWith("/region/"))
      .map(([, path]) => "/hsl-3d/" + path),
  );
  const terrain = pages ? "/hsl-3d/" + files["/terrain.bin"] : "/terrain.bin";
  let regionRequests = 0,
    terrainRequests = 0;
  page.on("response", (response) => {
    if (!response.ok()) return;
    const path = new URL(response.url()).pathname;
    if (path === terrain) terrainRequests++;
    if (pages ? regions.has(path) : path.startsWith("/region/"))
      regionRequests++;
  });
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (/WebGL: INVALID|Shader Error|Tile unavailable/.test(m.text()))
      errors.push(m.text().slice(0, 160));
  });
  await page.addInitScript((inspect) => {
    window.__HSL_REPLAY__ = true;
    const proto = WebGL2RenderingContext.prototype;
    const live = {};
    for (const kind of [
      "Buffer",
      "Texture",
      "VertexArray",
      "Program",
      "Framebuffer",
      "Renderbuffer",
    ]) {
      const create = proto["create" + kind],
        remove = proto["delete" + kind];
      const refs = (live[kind] = new Set()),
        map = new WeakMap();
      proto["create" + kind] = function (...args) {
        const obj = create.apply(this, args);
        if (obj && this.canvas.id === "city") {
          const ref = new WeakRef(obj);
          refs.add(ref);
          map.set(obj, ref);
        }
        return obj;
      };
      proto["delete" + kind] = function (obj) {
        refs.delete(map.get(obj));
        return remove.call(this, obj);
      };
    }
    if (inspect) {
      // Retain labels only while the resource is alive. Query bindings
      // during allocation, never on a draw or per-frame texture bind.
      const labels = new WeakMap();
      const storage = proto.texStorage2D;
      const allocate = proto.bufferData;
      proto.bufferData = function(target, data) {
        if (this.canvas.id === "city") {
          const key = target === this.ARRAY_BUFFER ? this.ARRAY_BUFFER_BINDING :
            target === this.ELEMENT_ARRAY_BUFFER ? this.ELEMENT_ARRAY_BUFFER_BINDING : null;
          const obj = key && this.getParameter(key);
          if (obj) labels.set(obj, {
            bytes: data.byteLength ?? data,
            type: data.constructor.name,
            cpu: data.buffer && new WeakRef(data.buffer),
          });
        }
        return allocate.apply(this, arguments);
      };
      window.bufferSizes = () => {
        let gpu = 0, cpu = 0;
        const seen = new Set(), groups = {};
        for (const ref of live.Buffer) {
          const item = labels.get(ref.deref());
          if (!item) continue;
          gpu += item.bytes;
          const data = item.cpu?.deref();
          if (!data || seen.has(data)) continue;
          cpu += data.byteLength;
          seen.add(data);
          const key = item.type + "/" + data.byteLength;
          groups[key] = (groups[key] || 0) + data.byteLength;
        }
        return { gpu, cpu, largest: Object.entries(groups).sort((a,b) => b[1]-a[1]).slice(0,12) };
      };
      proto.texStorage2D = function (target, levels, format, width, height) {
        if (this.canvas.id === "city" && target === this.TEXTURE_2D) {
          const texture = this.getParameter(this.TEXTURE_BINDING_2D);
          if (texture)
            labels.set(texture, [width, height, format, levels].join("x"));
        }
        return storage.apply(this, arguments);
      };
      const shaderSource = proto.shaderSource;
      proto.shaderSource = function (shader, source) {
        if (this.canvas.id === "city") {
          let hash = 0;
          for (let i = 0; i < source.length; i++)
            hash = (Math.imul(hash, 31) + source.charCodeAt(i)) | 0;
          labels.set(shader, (hash >>> 0).toString(16));
        }
        return shaderSource.apply(this, arguments);
      };
      const attach = proto.attachShader;
      proto.attachShader = function (program, shader) {
        if (this.canvas.id === "city")
          labels.set(
            program,
            (labels.get(program) || "") + "-" + labels.get(shader),
          );
        return attach.apply(this, arguments);
      };
      const previous = new Map();
      window.diff = (place) => {
        const counts = {};
        for (const name of ["Program", "Texture"])
          for (const ref of live[name]) {
            const obj = ref.deref();
            if (!obj) continue;
            const key = labels.get(obj) || name;
            counts[key] = (counts[key] || 0) + 1;
          }
        const old = previous.get(place);
        previous.set(place, counts);
        if (!old) return {};
        const changes = {};
        for (const key of new Set([
          ...Object.keys(counts),
          ...Object.keys(old),
        ])) {
          const delta = (counts[key] || 0) - (old[key] || 0);
          if (delta) changes[key] = delta;
        }
        return changes;
      };
    }
    window.resources = () =>
      Object.fromEntries(
        Object.entries(live).map(([name, refs]) => {
          for (const ref of refs) if (!ref.deref()) refs.delete(ref);
          return [name, refs.size];
        }),
      );
  }, process.argv.includes("--inspect"));
  await page.goto(
    site.resolvedUrls.local[0] + "?perf&station=day&view=forecourt",
  );
  const returns = [];
  let station = 0;
  const snapshot = async (place) => {
    if (place === "Station forecourt") {
      await page.waitForFunction(
        (n) =>
          performance
            .getEntriesByName("hsl-station")
            .filter((e) => e.detail === 8).length > n,
        station++,
      );
    }
    await page.waitForTimeout(place === "Station forecourt" ? 5500 : 4000);
    await dev.send("HeapProfiler.collectGarbage");
    const { usedSize, backingStorageSize } = await dev.send(
      "Runtime.getHeapUsage",
    );
    const extra = await page.evaluate(
      (place) => ({
        buffers: window.bufferSizes?.(),
        changes: window.diff?.(place),
        ...window.resources(),
        nodes: document.getElementsByTagName("*").length,
      }),
      place,
    );
    if (place === "Station forecourt" && station > 1)
      returns.push({ usedSize, backingStorageSize, ...extra });
    console.log(
      place,
      JSON.stringify({
        heap: +(usedSize / 1048576).toFixed(2),
        backing: +(backingStorageSize / 1048576).toFixed(2),
        regionRequests,
        terrainRequests,
        ...extra,
      }),
      errors.length,
    );
  };
  await snapshot("Station forecourt");
  for (let i = 0; i < rounds; i++)
    for (const place of ["TAPIOLA", "AIRPORT", "Station forecourt"]) {
      await page.click("#search");
      await page.fill("input", place);
      await page
        .getByText(place, { exact: true })
        .and(page.locator("#results .place"))
        .first()
        .click();
      await snapshot(place);
    }
  assert.deepEqual(errors, []);
  assert.equal(terrainRequests, 1, "Expected a single regional grid load");
  assert(regionRequests >= 8, "Missing regional imagery");
  // Compare returns after the first complete trip. Opening assets and
  // shader variants intentionally change the initial retained set.
  assert.equal(returns.length, rounds);
  for (const sample of returns) {
    assert(
      sample.Buffer > 200 && sample.Texture > 40 && sample.Program > 25,
      "Incomplete GPU instrumentation",
    );
    assert(
      sample.usedSize - returns[0].usedSize < 3 * 1048576,
      "Retained heap grew by 3 MiB",
    );
    assert(
      sample.backingStorageSize - returns[0].backingStorageSize < 6 * 1048576,
      "Backing storage grew by 6 MiB",
    );
  }
} finally {
  await browser.close();
  await site.close();
}
