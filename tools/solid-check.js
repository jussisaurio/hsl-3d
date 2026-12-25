// Does anybody walk through a trunk, a lamp post or a pier?
//   node tools/solid-check.js [--at x,z] [--minutes 10] [--time]
// Goes to nine places, lets the crowd walk there and sends the player about for ten
// minutes in all, every other time straight at a post or trunk, once without trunks.js
// and once with it, in one page. The trees and posts come from the tiles, not from the
// footprints that are tested. --time only takes the time of the crowd, in turns with and
// without what trunks.js and addFootprints() bring.
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { chromium } from "playwright";
import { createServer } from "vite";
import { alone, hooks, openPage, settle, skies } from "./stage.js";

const { values: say } = parseArgs({ options: { at: { type: "string", multiple: true }, minutes: { type: "string", default: "10" }, time: { type: "boolean" } } });
const root = resolve(import.meta.dirname, "..");
const places = { Kaivokatu: "245,420", Esplanadi: "560,640", Bulevardi: "40,900", Hakaniemi: "900,-420", Kallio: "700,-1250", Kauppatori: "800,762", Töölö: "-1000,-300", Pasila: "-320,-2740", Ruoholahti: "-1250,1150" };
const list = (say.at ?? Object.entries(places).map(([name, at]) => at + "," + name)).map((at) => { const [x, z, name] = at.split(","); return { x: +x, z: +z, name: name ?? at }; });

const server = await createServer({
  root, configFile: join(root, "vite.config.js"), logLevel: "error", cacheDir: join(tmpdir(), "solid-work" + root.replaceAll("/", "-")),
  plugins: [hooks(root), { name: "solid", enforce: "pre", transform(code, id) {
    if (id.split("?")[0] === join(root, "main.js")) return code + `
globalThis.__walk = { platform, steer, move: moveGround, rows: (a, b) => streetRegister.nearby(a, b), walking: () => session.walking, place: () => [x, z], put(a, b) { x = a; z = b; }, turn(a) { yaw = a; }, posts: nearbyObstacles };`;
    if (id.split("?")[0] === join(root, "trunks.js")) return code.replace('publishFootprints("trunks", solid.near);', "$& globalThis.__trunks = solid.near; globalThis.__tiles = tiles;");
    if (id.split("?")[0] === join(root, "domain/footprints.js")) return code.replace("fixed = footprintGrid()).near", "globalThis.__fixed = fixed = footprintGrid()).near");
  } }],
  server: { port: 4397, strictPort: false, host: "127.0.0.1", hmr: false, fs: { strict: false }, watch: null },
});
await server.listen();
const browser = await chromium.launch({ channel: "chrome", args: ["--ignore-gpu-blocklist", alone] });

async function walk({ x, z, seconds, time }) {
  const [{ sampleCrowd }, prints, { heightAt, topAt }] = await Promise.all(["/street-crowd.js", "/domain/footprints.js", "/terrain.js"].map((m) => import(m)));
  const W = __walk, near = __trunks, range = 140;
  // Everything slim that is drawn around here, as [x, z, half].
  const thin = [];
  for (const { x: i, y: j, grove } of __tiles.values()) for (let k = 0; k < grove?.length; k += 5) {
    const a = i * 1216 + grove[k], b = j * 1216 + grove[k + 1], y = heightAt(a, b);
    // Bushes, trees that are left out at the shore, and those below a bridge.
    if (grove[k + 4] === 19 || y < .3 && !grove[k + 4] || topAt(a, b) > y + 2) continue;
    if (Math.abs(a - x) < range + 60 && Math.abs(b - z) < range + 60) thin.push([a, b, Math.max(.08, .062 * grove[k + 2])]);
  }
  // The ring of the camera leaves out the middle, so ask again from close by.
  const seen = new Set();
  for (let i = -range; i <= range; i += 6) for (let j = -range; j <= range; j += 6) { const p = W.posts(x + i, z + j, 6, true); for (let k = 0; k < p.length; k += 3) if (p[k + 2] === .09) { const a = x + i + p[k], b = z + j + p[k + 1], key = a.toFixed(1) + "," + b.toFixed(1); if (!seen.has(key)) { seen.add(key); thin.push([a, b, .09]); } } }
  const cells = new Map(), cell = (a, b) => Math.floor(a / 4) + 1e5 * Math.floor(b / 4);
  for (const t of thin) for (const i of [-1, 0, 1]) for (const j of [-1, 0, 1]) { const k = cell(t[0] + 4 * i, t[1] + 4 * j); if (cells.has(k)) cells.get(k).push(t); else cells.set(k, [t]); }
  // Kiosks, stalls and furniture have no other list than the one that is tested. Whoever
  // stands with the middle of the body in one of their boxes has walked through it.
  const inside = (a, b) => cells.get(cell(a, b))?.some(([u, v, half]) => Math.hypot(a - u, b - v) < half) || prints.footprintBlocked(a, b, -.02);
  const frames = (a, b) => { const f = []; prints.anyFootprint(a, b, (t) => { if (Math.hypot(t.x - a, t.z - b) < 3) f.push([t.x, t.z, ...t.boxes.flatMap((q) => [q.halfLength, q.halfDepth])]); }); return f.slice(0, 5); };
  const result = { things: thin.length };
  if (time) {
    // In turns of a second, so that both see the same people and the same machine.
    const spent = [[], []];
    for (let i = 0; i < seconds * 30; i++) {
      const solid = Math.floor(i / 30) % 2;
      if (i % 30 === 0) for (const [owner, find] of [["trunks", near], ["fixed", __fixed.near]]) prints.publishFootprints(owner, solid ? find : undefined);
      const began = LAB.real();
      sampleCrowd({ x, z, range }, 5000 + i / 30, W.platform);
      spent[solid].push(LAB.real() - began);
    }
    const [without, all] = spent.map((l) => l.sort((a, b) => a - b)).map((l) => ({ median: l[l.length >> 1], mean: l.slice(0, Math.floor(l.length * .95)).reduce((a, b) => a + b, 0) / Math.floor(l.length * .95) }));
    return { ...result, without, with: { ...all, through: 0, more: +(all.mean - without.mean).toFixed(4) } };
  }
  for (const solid of [false, true]) {
    prints.publishFootprints("trunks", solid ? near : undefined);
    const out = result[solid ? "with" : "without"] = { people: 0, steps: 0, through: 0, who: 0, jumps: 0, worst: 0, places: [], at: [] };
    // The crowd, with its own clock.
    const last = new Map(), met = new Set(), all = new Set();
    W.platform.sample({ actors: [], time: 0, online: false }, 5000, range, W.rows(x, z));
    let ms = 0, count = 0;
    for (let t = 0; t < seconds; t += 1 / 30) {
      const began = LAB.real();
      const { actors } = sampleCrowd({ x, z, range }, 5000 + t, W.platform);
      ms += LAB.real() - began; count++;
      for (const p of actors) {
        if (p.seated || p.riding || p.seller || p.locked || p.raise > .6 || p.ground === 0) continue;
        all.add(p); out.steps++;
        if (inside(p.px, p.pz)) { out.through++; if (!met.has(p)) { met.add(p); if (out.places.length < 5) out.places.push([p.px, p.pz].map((n) => +n.toFixed(1))); } }
        const l = last.get(p), d = l ? Math.hypot(p.px - l[0], p.pz - l[1]) : 0;
        if (d > .25 && d < 5) { out.jumps++; out.worst = Math.max(out.worst, d); if (out.at.length < 6) out.at.push({ from: l, to: [p.px, p.pz], lane: [p.ax, p.az, p.dx, p.dz], d, frames: frames(p.px, p.pz) }); }
        last.set(p, [p.px, p.pz]);
      }
    }
    out.people = all.size; out.who = met.size; out.ms = +(ms / count).toFixed(4);
    // The player runs, turns at random every few seconds and says when no way leads on.
    // The stage would put them back to where the camera belongs at every frame.
    W.steer("walk"); LAB.tick(); LAB.aim = undefined; W.put(x, z); LAB.tick(); LAB.tick();
    let seed = 7, heading = 0, held = 0, from = W.place();
    const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647, player = { steps: 0, through: 0, aimed: 0, touched: 0, stuck: [], metres: 0 };
    for (let t = 0, i = 0; t < seconds; t += 1 / 30, i++) {
      const [a, b] = W.place();
      if (i % 90 === 0) {
        heading = random() * 2 * Math.PI;
        // Every other time straight at something slim, or it would hardly ever meet one.
        const near = i % 180 ? thin.filter(([u, v]) => Math.hypot(u - a, v - b) < 14) : [], goal = near[Math.floor(random() * near.length)];
        if (goal) { player.aimed++; heading = Math.atan2(goal[0] - a, goal[1] - b); }
      }
      W.turn(0);
      W.move(Math.sin(heading) * 5 / 30, Math.cos(heading) * 5 / 30);
      const [c, d] = W.place(), step = Math.hypot(c - a, d - b);
      player.steps++; if (step < .16) player.touched++; player.metres += step;
      if (inside(c, d)) { player.through++; (player.where ??= []).push([a, b, c, d].map((n) => +n.toFixed(2))); }
      if (step < .02) { heading += 2.4; if (++held === 40) player.stuck.push([c, d].map((n) => +n.toFixed(1))), W.put(...from); } else { held = 0; if (i % 60 === 0) from = [c, d]; }
      if (i % 6 === 0) LAB.tick();
      if (Math.hypot(c - x, d - z) > range - 20) W.put(x, z);
    }
    out.player = { ...player, metres: Math.round(player.metres) };
    W.steer("pan"); LAB.tick();
  }
  return result;
}

let bad = 0;
try {
  const view = ({ x, z }) => ({ x, z, distance: 40, elevation: .6, yaw: .5 });
  const p = await openPage(browser, server.resolvedUrls.local[0], { query: `sky=${skies.day}`, view: view(list[0]), size: [600, 400] });
  for (const [i, place] of list.entries()) {
    if (i) await p.page.evaluate((v) => { LAB.running = true; LAB.aim = () => v; }, view(place));
    await settle(p, i ? 40000 : 150000).catch((e) => console.log(place.name, e.message));
    const r = await p.page.evaluate(walk, { ...place, seconds: Number(say.minutes) * 60 / list.length, time: say.time });
    console.log(`\n${place.name}: ${r.things} trunks and posts`);
    for (const k of ["without", "with"]) { const { player, ...o } = r[k]; console.log(" ", k, JSON.stringify(o)); if (player) console.log("    player", JSON.stringify(player)); }
    bad += r.with.through + (r.with.player ? r.with.player.through + r.with.player.stuck.length : 0);
  }
  for (const fault of p.faults) console.log("FAULT", fault);
  console.log(bad ? `WRONG: ${bad} steps through something solid or without a way on` : "Nobody walks through a trunk or a post");
  if (bad) process.exitCode = 1;
} finally {
  await browser.close();
  await server.close();
}
