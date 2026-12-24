// Links the shaders of the city by day, dusk and night, and with snow. Lamps
// and sky count together at dusk, which has programs of its own.
//   node tools/link-check.js [checkout or commit] [--keep folder] [--software]
// Fails on every shader error and names the shader, the line and its text.
// --software runs without a graphics card, in Chrome's own renderer.
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { chromium } from "playwright";
import { alone, buildVersion, nameOf, openPage, serve, settle, skies, versionOf } from "./stage.js";

const { values: say, positionals } = parseArgs({ allowPositionals: true, options: { keep: { type: "string" }, software: { type: "boolean" } } });
const temporary = say.keep ? null : mkdtempSync(join(tmpdir(), "hsl-link-"));
process.on("exit", () => temporary && rmSync(temporary, { recursive: true, force: true }));
for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => process.exit(1));
const start = Date.now(), seconds = () => ((Date.now() - start) / 1000).toFixed(0) + " s";
const version = versionOf(positionals[0] ?? "."), server = await serve(version, await buildVersion(version, resolve(say.keep ?? temporary)));
const browser = await chromium.launch({ channel: "chrome", args: [alone, ...say.software ? ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] : ["--ignore-gpu-blocklist"]] });
const faults = new Set(), counts = [];
// A street with everything that stands or moves on it, and the inside of a
// tram. Materials that only exist elsewhere are not covered.
const visits = [["street", "", { x: 245, z: 420, distance: 60, elevation: .3, yaw: 1.53 }], ["ride", "&ride=tram&view=seat"], ["snow", "&snow", { x: 804, z: 752, distance: 60, elevation: .3, yaw: -1.72 }]];
try {
  await Promise.all(visits.map(async ([name, query, view]) => {
    const visit = await openPage(browser, server.url, { query: "sky=" + skies.day + query, view, size: [640, 400] });
    let light = "day";
    try {
      await settle(visit);
      for (light of ["day", "dusk", "night"]) {
        await visit.page.evaluate(async (at) => { LAB.sky.set(at); await LAB.run(3); await LAB.compile(); await LAB.run(3); }, Date.parse(skies[light] + (light === "day" ? "+03:00" : "+02:00")));
        const before = visit.faults.size;
        await visit.broken();
        counts.push(`${name} ${light} ${await visit.page.evaluate(() => LAB.programs.length)}`);
        for (const fault of [...visit.faults].slice(before)) faults.add(`${light}, ${name}: ${fault}`);
      }
    } catch (error) { faults.add(`${light}, ${name}: ${error.message}`); }
    for (const fault of visit.faults) if (![...faults].some((f) => f.endsWith(fault))) faults.add(`${name}: ${fault}`);
    await visit.close();
  }));
} finally {
  await browser.close();
  server.close();
}
console.log(`${nameOf(version)}: programs linked so far, ${counts.join(", ")}. ${seconds()}`);
for (const fault of faults) console.error("FAILED " + fault);
process.exit(faults.size ? 1 : 0);
