import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { chromium } from "playwright";
import { alone, buildVersion, openPage, pin, serve, settle, skies, versionOf } from "./stage.js";

// Some code follows the first picture. Whenever it arrives, the same city has to
// stand in the end. Delays one part at a time and compares what the scene holds:
//   node tools/late-check.js [version] [--only=roofs,stops] [--view=rooftop] [--delays=0,300,700,1200,2000] [--keep=folder]
// A version is a folder with a checkout or anything git knows. A part is the
// beginning of a file name, such as roofs for assets/roofs-1a2b3c4d.js.
const flags = process.argv.slice(2);
const value = (name, fallback) => flags.find((s) => s.startsWith("--" + name + "="))?.slice(name.length + 3) ?? fallback;
const parts = value("only", "roofs,concourse-details,stops,crowd-live,late,monument,terrain").split(",");
const delays = value("delays", "0,300,700,1200,2000").split(",").map(Number);
const version = versionOf(flags.find((s) => !s.startsWith("--")) ?? ".");
const folder = value("keep") ? resolve(value("keep")) : mkdtempSync(join(tmpdir(), "hsl-late-"));
// Over the roofs to the station, and in front of it with stops, people and entrances.
const all = { rooftop: { x: 300, z: 500, distance: 260, elevation: .42, yaw: .43 }, forecourt: { x: 175, z: 445, distance: 75, elevation: .3, yaw: .5 } };
const views = Object.entries(all).filter(([name]) => value("view", name) === name);

// The picture at one instant, and all that is there, seen or not. Of people only
// the number counts: one who stands where two levels of detail meet has the
// figure of either, with no delay at all.
const holdings = () => {
  const { renderer, scene } = LAB, kinds = {};
  let people = 0, figures = 0;
  scene.traverse((o) => {
    if (!o.isMesh && !o.isPoints && !o.isLine) return;
    const name = o.name || (o.isInstancedMesh ? "instances" : "mesh");
    kinds[name] = (kinds[name] ?? 0) + 1;
    if (o.geometry.attributes.gait) people += o.count;
  });
  const { render, autoReset } = renderer.info, draw = renderer.renderBufferDirect;
  renderer.info.autoReset = false;
  renderer.info.reset();
  renderer.renderBufferDirect = function (camera, root, geometry, material, object, group) {
    const before = render.triangles;
    draw.call(this, camera, root, geometry, material, object, group);
    if (geometry.attributes.gait) return void (figures += render.triangles - before);
    let place = object;
    while (!place.name && place.parent) place = place.parent;
    const name = `drawn ${place.name || "unnamed"} (${Object.keys(geometry.attributes)})${renderer.missed ? " left out" : ""}`;
    kinds[name] = (kinds[name] ?? 0) + render.triangles - before;
  };
  try { LAB.tick(); } finally {
    renderer.renderBufferDirect = draw;
    renderer.info.autoReset = autoReset;
  }
  return { triangles: render.triangles - figures, draws: render.calls, kinds: { ...kinds, people } };
};

let server, browser;
try {
  server = await serve(version, await buildVersion(version, folder));
  browser = await chromium.launch({ channel: "chrome", args: ["--ignore-gpu-blocklist", alone] });
  const wrong = [];
  for (const [view, place] of views) {
    let first;
    for (const [i, delay] of delays.entries()) for (const part of i ? parts : [parts[0]]) {
      let held = 0;
      const slow = { async newContext(options) {
        const context = await browser.newContext(options);
        await context.route(({ pathname }) => [part + "-", part + "."].some((start) => pathname.split("/").pop().startsWith(start)), async (route) => {
          held++;
          await new Promise((done) => setTimeout(done, delay));
          await route.fallback();
        });
        return context;
      } };
      const visit = await openPage(slow, server.url, { size: [900, 560], query: "sky=" + skies.day, view: place });
      try {
        await settle(visit);
        await pin(visit, 60);
        const now = await visit.page.evaluate(holdings);
        first ??= now;
        const apart = [...new Set([...Object.keys(first.kinds), ...Object.keys(now.kinds)])]
          .filter((name) => first.kinds[name] !== now.kinds[name]).map((name) => `${name} ${first.kinds[name] ?? 0} → ${now.kinds[name] ?? 0}`);
        if (now.triangles !== first.triangles) apart.unshift(`triangles ${first.triangles} → ${now.triangles}`);
        const label = `${view}, ${part} ${delay} ms later`;
        console.log(label + ":", now.triangles, "triangles,", now.kinds.people, "people,", now.draws, "draws", apart.length ? "DIFFERENT " + apart.join(", ") : "");
        if (!held) wrong.push(`${label}: nobody asked for ${part}`);
        if (apart.length) wrong.push(label + ": " + apart.join(", "));
        for (const fault of visit.faults) wrong.push(label + ": " + fault);
      } finally { await visit.close(); }
    }
  }
  if (wrong.length) {
    console.error("\nThe city depends on when its parts arrive:\n" + wrong.join("\n"));
    process.exitCode = 1;
  } else console.log("The same city each time.");
} finally {
  await browser?.close();
  server?.close();
  if (!value("keep")) rmSync(folder, { recursive: true, force: true });
}
