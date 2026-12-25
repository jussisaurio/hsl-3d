// Two versions of the city side by side: pictures, their difference and the time to draw.
//   node tools/compare.js <a> <b> --views street,rooftop
// A version is a folder with a checkout or anything git knows: main, HEAD~2, 1e5e4806.
//   node tools/compare.js <a> --gpu --switch
// One version: a is drawn with WebGL, b with WebGPU (?webgpu in the address), in all
// views of tools/switch-views.js. --only street,hall takes those with such a word,
// --only =street-day that one alone.
// Which views (all of these can be combined and repeated):
//   --views street,coast           names from the list below
//   --view 245,420,22,.225,1.53    x, z, distance, elevation, yaw
//   --at 300,500                   finds a free line of sight to what stands there
//   --vehicle 40-633@60            from its side, 60 seconds into the recording
//   --ride tram:7:seat             a recorded ride: mode, line, view
// How it looks:
//   --sky day|lowsun|dusk|night|2026-12-24T15:35   --weather snow|rain   --second 60
//   --size 1440x900 --density 2 --query "any=thing"
// What to do:
//   --out previews/compare         where the sheets go
//   --no-time | --no-pictures      leave out one half
//   --loads 3 --rounds 6           how often both are opened anew, and timed in turns each time
//   --keep <folder>                builds stay there and are used again
//   --png                          also saves both pictures in full size
//   --network                      lets the page reach live feeds, such as ships
//   --build-only                   stop once both builds are in --keep
// Ends with an error when a page reports one or a shader does not link. Needs
// a real graphics card. Time only on a quiet machine.
import { createCanvas, loadImage } from "@napi-rs/canvas";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { chromium } from "./browser.js";
import { switchViews } from "./switch-views.js";
import { alone, buildVersion, difference, nameOf, openPage, pin, serve, settle, skies, verdict, versionOf } from "./stage.js";

const views = {
  street: "245,420,22,.225,1.53", stop: "-58,440,24,.1,.55", rooftop: "300,500,260,.42,.43", aerial: "300,500,1800,.6,.3",
  coast: "804,752,30,.16,-1.72", harbour: "925,858,340,.235,.42", fortress: "2300,2900,300,.35,.4",
};
const text = { type: "string" }, many = { type: "string", multiple: true, default: [] }, flag = { type: "boolean" };
// A place west or north of the middle starts with a minus, which is no flag.
const args = process.argv.slice(2).reduce((list, arg) => /^-[\d.]/.test(arg) ? [...list.slice(0, -1), list.at(-1) + "=" + arg] : [...list, arg], []);
const { values: say, positionals } = parseArgs({ args, allowPositionals: true, allowNegative: true, options: {
  views: many, view: many, at: many, vehicle: many, ride: many, query: { ...text, default: "" }, weather: text,
  sky: { ...text, default: "day" }, second: { ...text, default: "60" }, size: { ...text, default: "1440x900" }, density: { ...text, default: "2" },
  out: { ...text, default: "previews/compare" }, time: { ...flag, default: true }, pictures: { ...flag, default: true },
  loads: { ...text, default: "3" }, rounds: { ...text, default: "6" }, keep: text, "build-only": flag, png: flag, network: flag, gpu: flag, switch: flag, only: text,
} });
if (say.gpu && positionals.length === 1) positionals.push(positionals[0]);
if (positionals.length !== 2) throw Error("Name two versions: node tools/compare.js <a> <b> --views street, or one with --gpu");
const place = (list) => { const [x, z, distance, elevation, yaw] = list.split(",").map(Number); return { x, z, distance, elevation, yaw }; };
const riding = (s) => { const [mode, line, view] = s.split(":"); return `ride=${mode}${line ? "&line=" + line : ""}&view=${view || "seat"}`; };
const wanted = say.only?.split(",");
const shots = [
  // One that names no sky has it in its address.
  ...say.switch ? Object.entries(switchViews).filter(([name]) => !wanted || wanted.some((word) => word[0] === "=" ? name === word.slice(1) : name.includes(word)))
    .map(([name, { view, ride, ...own }]) => ({ name, sky: "", ...own, view: view && place(view), ride: ride && riding(ride) })) : [],
  ...say.views.flatMap((s) => s.split(",")).map((name) => { if (!views[name]) throw Error(`No view ${name}. There are ${Object.keys(views).join(", ")}`); return { name, view: place(views[name]) }; }),
  ...say.view.map((s) => ({ name: "view " + s, view: place(s) })),
  ...say.at.map((s) => ({ name: "at " + s, at: place(s), view: { ...place(s), distance: 90, elevation: .4, yaw: 0 } })),
  ...say.vehicle.map((s) => { const [id, second] = s.split("@"); return { name: "vehicle " + s, vehicle: id, second }; }),
  ...say.ride.map((s) => ({ name: "ride " + s, ride: riding(s) })),
];
if (!shots.length) shots.push({ name: "street", view: place(views.street) });

const temporary = say.keep ? null : mkdtempSync(join(tmpdir(), "hsl-compare-"));
process.on("exit", () => temporary && rmSync(temporary, { recursive: true, force: true }));
for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => process.exit(1));
const versions = positionals.map(versionOf), folder = resolve(say.keep ?? temporary);
for (const version of versions) version.built = await buildVersion(version, folder);
if (say["build-only"]) process.exit();

// What a view of the list says about itself goes before the command.
const address = (shot, i) => {
  const sky = shot.sky ?? say.sky;
  return [sky && `sky=${skies[sky] ?? sky}`, shot.weather ?? say.weather, say.query, shot.query, shot.ride, say.gpu && i && "webgpu"].filter(Boolean).join("&");
};
const options = (shot, i) => ({
  size: (shot.size ?? say.size).split("x").map(Number), density: Number(shot.density ?? say.density), phone: shot.phone,
  network: say.network, view: shot.view, vehicle: shot.vehicle, query: address(shot, i),
});
const names = versions.map(nameOf), servers = [], faults = [];
const browser = await chromium.launch({ args: ["--ignore-gpu-blocklist", ...say.network ? [] : [alone]] });
if (say.gpu) names.forEach((name, i) => { names[i] = name + [" WebGL", " WebGPU"][i]; });
console.log(`a = ${names[0]}, b = ${names[1]}${say.switch ? "" : `, ${address({}, 0)}, ${say.size} at density ${say.density}`}`);
try {
  for (const version of versions) servers.push(await serve(version, version.built));
  mkdirSync(say.out, { recursive: true });
  for (const shot of shots) {
    const taken = { draw: [], frame: [] };
    for (let load = 0; load < (say.time ? Number(say.loads) : 1); load++) await visit(shot, load, taken);
    if (say.time) for (const kind in taken) if (taken[kind].length) report(shot.name, kind, taken[kind]);
  }
} finally {
  await browser.close();
  for (const server of servers) server.close();
}
for (const fault of new Set(faults)) console.error("FAILED " + fault);
process.exit(faults.length ? 1 : 0);

// Opens both versions, the second time in the other order.
async function visit(shot, load, taken) {
  const pages = [];
  try {
    for (const i of load % 2 ? [1, 0] : [0, 1])
      pages[i] = await openPage(browser, servers[i].url, options(shot, i));
    await Promise.all(pages.map((p) => settle(p)));
    if (shot.at) {
      const free = await pages[0].page.evaluate((at) => LAB.sight(at), shot.at);
      console.log(`${shot.name}: seen from --view ${Object.values(free).map((n) => +n.toFixed(3)).join(",")}`);
      // The next loads begin there.
      Object.assign(shot, { at: undefined, view: free });
      for (const { page } of pages) await page.evaluate((view) => { LAB.aim = () => view; }, free);
      await Promise.all(pages.map((p) => settle(p)));
    }
    if (shot.walk) {
      await Promise.all(pages.map(({ page }) => page.evaluate(([way, yaw]) => LAB.walk(way, yaw), [shot.walk, shot.yaw])));
      await Promise.all(pages.map((p) => settle(p)));
    }
    for (const p of pages) await pin(p, Number(shot.second ?? say.second));
    if (!load && say.pictures) await sheet(shot, await Promise.all(pages.map(({ page }) => page.screenshot())));
    if (say.time) await time(shot, pages, load, taken);
  } catch (error) {
    faults.push(`${shot.name}: ${error.message}`);
  }
  for (const [i, p] of pages.entries()) {
    if (!p) continue;
    if (say.gpu && i && !await p.page.evaluate(() => !!LAB.device).catch(() => true)) p.faults.add("Was asked for WebGPU and drew without it");
    for (const mistake in await p.broken().catch(() => ({}))) p.faults.add("Shader does not link: " + mistake);
    for (const fault of p.faults) faults.push(`${shot.name}, ${"ab"[i]}: ${fault}`);
    await p.close();
  }
}

async function time({ name }, pages, load, taken) {
  if (!load) {
    const work = await Promise.all(pages.map(({ page }) => page.evaluate(() => LAB.work())));
    console.log(`${name.padEnd(20)} a: ${work[0]}   b: ${work[1]}`);
  }
  for (const kind in taken) taken[kind].push([[], []]);
  for (let round = -1; round < Number(say.rounds); round++) for (const i of round % 2 ? [1, 0] : [0, 1]) for (const kind in taken) {
    const ms = await pages[i].page.evaluate((k) => LAB.time40(k), kind);
    // The first round wakes the card.
    if (round >= 0) taken[kind].at(-1)[i].push(ms);
  }
}

// Once two pages of the same version differed by 14 % for as long as they were
// open. So a change counts only if fresh pages agree on it.
function report(name, kind, loads) {
  const { a, b, change, noise, changes } = verdict(loads), percent = (n) => (n > 0 ? "+" : "") + (n * 100).toFixed(1);
  console.log(`${name.padEnd(20)} ${kind.padEnd(5)}  a ${a.toFixed(2)} ms   b ${b.toFixed(2)} ms   ${percent(change)} % ± ${(noise * 100).toFixed(1)}   ` +
    `${Math.abs(change) <= noise ? "no difference beyond the noise" : `${change > 0 ? "slower" : "faster"}, about ${Math.abs(change * a).toFixed(2)} ms`}   (each time opened: ${changes.map(percent).join(", ")})`);
}

// a and b, the difference eight times as strong, and the place that changed most.
async function sheet({ name }, shotsTaken) {
  const file = join(say.out, name.replace(/[^\w.-]+/g, "_")), images = await Promise.all(shotsTaken.map((s) => loadImage(s)));
  if (say.png) shotsTaken.forEach((bytes, i) => writeFileSync(`${file}-${"ab"[i]}.png`, bytes));
  const { width, height } = images[0], pixels = images.map((image) => {
    const c = createCanvas(width, height).getContext("2d");
    c.drawImage(image, 0, 0);
    return c.getImageData(0, 0, width, height).data;
  });
  const d = difference(...pixels, width, height);
  console.log(`${name.padEnd(20)} ${d.changed ? `${(d.clear * 100).toFixed(2)} % of the pixels clearly differ (more than 8 of 255), ${(d.share * 100).toFixed(2)} % at all, by up to ${d.most}` : "the pictures are identical"}   ${file}.jpg`);
  const w = 1440, h = Math.round(w * height / width), canvas = createCanvas(2 * w, 2 * h), c = canvas.getContext("2d");
  const amplified = createCanvas(width, height), ink = amplified.getContext("2d"), map = ink.createImageData(width, height);
  map.data.set(d.map);
  ink.putImageData(map, 0, 0);
  c.fillRect(0, 0, 2 * w, 2 * h);
  c.drawImage(images[0], 0, 0, w, h);
  c.drawImage(images[1], w, 0, w, h);
  c.drawImage(amplified, 0, h, w, h);
  const tall = d.side * 2 * h / w, top = Math.max(0, Math.min(d.y, height - tall));
  if (d.changed) images.forEach((image, i) => c.drawImage(image, d.x, top, d.side, tall, w + i * w / 2, h, w / 2, h));
  const label = (words, x, y) => { c.font = "24px sans-serif"; c.fillStyle = "#000a"; c.fillRect(x, y, c.measureText(words).width + 24, 38); c.fillStyle = "#fff"; c.fillText(words, x + 12, y + 27); };
  label("a  " + names[0], 0, 0); label("b  " + names[1], w, 0); label("difference x8", 0, h);
  if (d.changed) { label("a, where it changed most", w, h); label("b", 1.5 * w, h); }
  writeFileSync(file + ".jpg", canvas.toBuffer("image/jpeg", 88));
}
