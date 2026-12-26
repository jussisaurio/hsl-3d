// Whatever a visitor does for the first time asks the card for something new: another
// quality, light, weather, the flat view, a walk, a ride, the dark below. A draw whose
// pipeline is not there yet is left out. For a thing in the city that is a gap for a
// moment. For the last pass it is a black picture, once for two seconds when a phone gave up its effects.
//   node tools/first-turns-check.js [version] [--only=night,rain] [--alone] [--light=day] [--slow=4] [--keep=folder] [--pictures=folder] [--json=file]
// Goes through all turns in one visit at the size of a phone, or with --alone each in a
// visit of its own. Watches what the browser really shows. Fails when a picture is black or flashes up between two others,
// or when the pass that draws on the screen was left out. Lists what else was missing and
// for how long. A version is a folder with a checkout or anything git knows.
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { createCanvas, loadImage } from "@napi-rs/canvas";
import { chromium } from "./browser.js";
import { alone, buildVersion, openPage, serve, versionOf } from "./stage.js";

const flags = process.argv.slice(2), has = (name) => flags.includes("--" + name);
const value = (name, fallback) => flags.find((s) => s.startsWith("--" + name + "="))?.slice(name.length + 3) ?? fallback;
const version = versionOf(flags.find((s) => !s.startsWith("--")) ?? ".");
const folder = value("keep") ? resolve(value("keep")) : mkdtempSync(join(tmpdir(), "hsl-turns-"));
const at = (hour, day = 14) => Date.UTC(2026, 11, day, hour - 2);
const pictures = value("pictures"), folderOf = (name) => join(resolve(pictures), name.replaceAll(" ", "-"));
const street = [245, 420, 22, 1.53, .225], above = [300, 500, 1370, .43, .55];

// In the order of one visit. `do` runs in the page, `until` says that it has happened.
const turns = [
  { name: "lower quality", do: () => { LAB.grade = .7; } },
  { name: "without effects", do: () => { LAB.grade = .5; } },
  { name: "effects again", do: () => { LAB.grade = .77; } },
  { name: "street", flight: true, do: (at) => LAB.turn.to(...at), given: street, until: () => LAB.turn.state.distance < 60 },
  { name: "street without effects", do: () => { LAB.grade = .5; } },
  { name: "street with effects", do: () => { LAB.grade = .77; } },
  { name: "dusk", do: (time) => LAB.turn.light(time), given: at(15.6) },
  { name: "night", do: (time) => LAB.turn.light(time), given: at(20) },
  { name: "day", do: (time) => LAB.turn.light(time), given: at(12) },
  { name: "rain", do: () => LAB.turn.air("rain") },
  { name: "fog", do: () => LAB.turn.air("fog") },
  { name: "snow shower", do: () => LAB.turn.air("shower") },
  { name: "snow", do: () => LAB.turn.air("snow") },
  { name: "clear", do: () => LAB.turn.air("off") },
  { name: "above", flight: true, do: (at) => LAB.turn.to(...at), given: above, until: () => LAB.turn.state.distance > 900 },
  { name: "flat view", do: () => document.querySelector("#tilt").click() },
  { name: "region", do: () => document.querySelector("#region").click(), until: () => document.body.classList.contains("regional"), map: true },
  { name: "home", do: () => document.querySelector("#home").click(), until: () => !document.body.classList.contains("regional") },
  { name: "walk", do: (at) => { LAB.turn.to(...at); LAB.turn.steer("walk"); }, given: street, until: () => LAB.turn.state.walking },
  { name: "station hall", do: () => LAB.turn.sight("station", "hall") },
  { name: "way to the metro", do: () => LAB.turn.sight("station", "metro") },
  { name: "up again", flight: true, do: (at) => LAB.turn.to(...at), given: street },
  { name: "fly", do: () => LAB.turn.steer("fly") },
  ...["tram", "bus", "train", "ferry"].map((mode) => ({ name: "ride a " + mode, do: (mode) => { if (mode === "tram") LAB.turn.steer("pan"); return LAB.turn.ride(mode); }, given: mode, until: (mode) => LAB.turn.state.aboard === mode })),
  { name: "to the metro", flight: true, do: (at) => { LAB.turn.leave(); LAB.turn.to(...at); }, given: [3200, -1600, 900, 0, .8] },
  { name: "ride a metro", do: () => LAB.turn.ride("metro"), until: () => LAB.turn.state.aboard === "metro" },
  { name: "metro under ground", do: () => LAB.turn.ride("metro", true), until: () => LAB.turn.state.deep },
  { name: "leave", flight: true, do: (at) => { LAB.turn.leave(); LAB.turn.to(...at); }, given: above },
  // A train in the rock, from a street and from another one there. No way leads through between.
  // The one nearest to this street is always in the rock.
  { name: "down again", flight: true, do: (at) => LAB.turn.to(...at), given: street, until: () => LAB.turn.state.distance < 60 },
  { name: "metro from the street", do: () => LAB.turn.ride("metro", null), until: () => LAB.turn.state.deep },
  { name: "next metro in the rock", do: () => { LAB.last = LAB.turn.state.id; return LAB.turn.ride("metro", true); }, until: () => LAB.turn.state.deep && LAB.turn.state.id !== LAB.last },
  { name: "film", do: () => document.querySelector("#flyover").click(), long: 15000 },
];

// For an automated browser the page does not hold back a new light or snow until their
// shaders are built (holdVariants in main.js). A visitor has that, so this one has too.
function visitor(light) {
  Object.defineProperty(navigator, "webdriver", { value: false });
  localStorage.setItem("hsl3d-light", light);
}

// Writes down every draw that is left out, by whom and whether it was for the screen.
function listen() {
  const { renderer } = LAB, { renderBufferDirect } = renderer, left = LAB.left = new Map();
  renderer.renderBufferDirect = function (camera, scene, geometry, material, object, group) {
    const { skipped } = this.getContext();
    renderBufferDirect.call(this, camera, scene, geometry, material, object, group);
    // A draw ahead, off screen, is there to be left out.
    if (this.getContext().skipped === skipped || this.ahead) return;
    let place = object;
    while (!place.name && place.parent) place = place.parent;
    const screen = !this.getRenderTarget(), now = LAB.real();
    const name = (screen ? "ON THE SCREEN " : "") + (place.name || object.type) + " (" + Object.keys(geometry.attributes).slice(0, 5) + ")";
    const one = left.get(name) ?? { name, screen, first: now, pictures: 0 };
    left.set(name, Object.assign(one, { last: now, pictures: one.pictures + 1 }));
  };
}

async function visit(browser, url, list) {
  if (pictures) for (const { name } of list) rmSync(folderOf(name), { recursive: true, force: true });
  const { page, faults, close } = await openPage(browser, url, { size: [402, 714], density: 2, phone: true, query: "motion", before: visitor, given: value("light", "night") });
  const cdp = await page.context().newCDPSession(page), shown = [], rows = [];
  try {
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: +value("slow", "4") });
    await page.evaluate(() => { LAB.grade = .77; });
    await page.waitForFunction(() => LAB.real() > 9000 && !LAB.late() && LAB.whole(), null, { timeout: 120000 });
    await page.evaluate(listen);
    cdp.on("Page.screencastFrame", ({ data, metadata, sessionId }) => {
      shown.push({ at: metadata.timestamp * 1000, data });
      cdp.send("Page.screencastFrameAck", { sessionId }).catch(() => {});
    });
    await cdp.send("Page.startScreencast", { format: "jpeg", quality: 50, maxWidth: pictures ? 268 : 101, maxHeight: pictures ? 476 : 179 });
    for (const turn of list) {
      shown.length = 0;
      const start = await page.evaluate(() => { LAB.left.clear(); return performance.timeOrigin + LAB.real(); });
      const done = await page.evaluate(turn.do, turn.given);
      let happened = done !== false;
      if (turn.until && happened) happened = await page.waitForFunction(turn.until, turn.given, { timeout: 25000 }).then(() => true, () => false);
      await page.waitForTimeout(turn.long ?? 5000);
      // Whatever still travels belongs to this turn, not to the next.
      await page.waitForFunction(() => LAB.whole(), null, { timeout: 20000 }).catch(() => {});
      const left = await page.evaluate(() => [...LAB.left.values()]), base = await page.evaluate(() => performance.timeOrigin);
      let black = 0, longest = 0, since;
      const small = [];
      for (const { at, data } of shown.filter(({ at }) => at >= start)) {
        if (pictures) {
          const to = folderOf(turn.name);
          mkdirSync(to, { recursive: true });
          writeFileSync(join(to, String(Math.round(at - start)).padStart(5, "0") + ".jpg"), Buffer.from(data, "base64"));
        }
        const points = await pointsOf(Buffer.from(data, "base64")), dark = isBlack(points);
        small.push({ at: Math.round(at - start), points });
        if (dark) { black++; since ??= at; }
        if (since !== undefined) longest = Math.max(longest, at - since);
        if (!dark) since = undefined;
      }
      // In a flight a picture that stays too long looks the same.
      const flashes = turn.flight ? [] : flashesOf(small);
      rows.push({ turn: turn.name, happened, pictures: shown.length, black, blackFor: Math.round(longest), flashes,
        left: left.map(({ name, screen, first, last, pictures }) => ({ name, screen, pictures, from: Math.round(base + first - start), for: Math.round(last - first) })).sort((a, b) => b.for - a.for) });
      const { left: gone } = rows.at(-1);
      console.log(`${turn.name.padEnd(24)}${happened ? "" : "DID NOT HAPPEN "}${black ? `BLACK in ${black} of ${shown.length} pictures, ${Math.round(longest)} ms` : `${shown.length} pictures`}${flashes.map(({ at, for: time }) => `, WRONG PICTURE at ${at} ms for ${time} ms`).join("")}${gone.length ? `, left out ${gone.length}: ` + gone.slice(0, 4).map((one) => `${one.name} ${one.for} ms`).join("; ") : ""}`);
    }
    // A page that stopped with an error shows its last picture for ever.
    // Streets that this copy does not have are no error of the page.
    if ([...faults].some((fault) => !fault.startsWith("Tile unavailable"))) throw Error("The page made errors, so nothing here counts");
  } finally {
    for (const fault of faults) console.log("  the page says: " + fault.slice(0, 200));
    await close();
  }
  return rows;
}

// Seven tenths of it: in the dark of the rock a piece of tunnel may be lit. A night over
// the city has a sky, lamps or a horizon, there it is a hundredth.
const isBlack = (points) => {
  let dark = 0;
  for (let i = 0; i < points.length; i += 3) if (Math.max(points[i], points[i + 1], points[i + 2]) < 14) dark++;
  return dark > points.length / 3 * 0.7;
};
async function pointsOf(bytes) {
  const image = await loadImage(bytes), side = 24, canvas = createCanvas(side, side), g = canvas.getContext("2d");
  g.drawImage(image, 0, 0, side, side);
  return g.getImageData(0, 0, side, side).data.filter((_, i) => i % 4 < 3);
}
// A cut goes from one still view to another. What jumps and soon jumps again, with rest
// before and after, was something that nobody should have seen: a seat without its cabin.
// A flight has no rest.
function flashesOf(shown, jump = 24, rest = 9, longest = 400) {
  const steps = shown.map(({ points }, i) => i ? apart(shown[i - 1].points, points) : 0);
  const calm = (i) => !(steps[i] > rest);
  const cuts = steps.flatMap((step, i) => step > jump && (calm(i - 1) || calm(i + 1)) ? [i] : []);
  return cuts.flatMap((from, k) => {
    const to = cuts[k + 1], time = to && shown[to].at - shown[from].at;
    return time < longest && calm(from - 1) && calm(to + 1) ? [{ at: shown[from].at, for: time }] : [];
  });
}
const apart = (a, b) => a.reduce((sum, value, i) => sum + Math.abs(value - b[i]), 0) / a.length;

let server, browser;
try {
  const only = value("only")?.split(","), list = turns.filter(({ name }) => !only || only.some((part) => name.includes(part)));
  server = await serve(version, await buildVersion(version, folder));
  browser = await chromium.launch({ args: ["--ignore-gpu-blocklist", alone] });
  const rows = [];
  for (const some of has("alone") ? list.map((turn) => [turn]) : [list]) rows.push(...await visit(browser, server.url, some));
  if (value("json")) writeFileSync(value("json"), JSON.stringify(rows, null, 1));
  const wrong = rows.filter(({ happened, black, flashes, left }) => !happened || black || flashes.length || left.some(({ screen }) => screen));
  console.log(wrong.length ? `\n${wrong.length} of ${rows.length} turns are wrong: ${wrong.map(({ turn }) => turn).join(", ")}` : `\nAll ${rows.length} turns show a picture throughout`);
  if (wrong.length) process.exitCode = 1;
} finally {
  await browser?.close();
  server?.close();
  if (!value("keep")) rmSync(folder, { recursive: true, force: true });
}
