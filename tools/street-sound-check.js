// Render street scenes through the real mixer in Chrome and measure them.
//   node tools/street-sound-check.js [scene ...] [--out=folder] [--port=4195]
// With --out each scene is also written as a WAV file to listen to.
import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
const option = (name) => process.argv.find((a) => a.startsWith("--" + name + "="))?.split("=")[1];
const wanted = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const out = option("out"), port = Number(option("port") ?? 4195), rate = 48000;

function wav(pcm) {
  const head = Buffer.alloc(44);
  head.write("RIFF", 0); head.writeUInt32LE(36 + pcm.byteLength, 4); head.write("WAVEfmt ", 8);
  head.writeUInt32LE(16, 16); head.writeUInt16LE(1, 20); head.writeUInt16LE(2, 22);
  head.writeUInt32LE(rate, 24); head.writeUInt32LE(rate * 4, 28); head.writeUInt16LE(4, 32); head.writeUInt16LE(16, 34);
  head.write("data", 36); head.writeUInt32LE(pcm.byteLength, 40);
  return Buffer.concat([head, Buffer.from(pcm.buffer, pcm.byteOffset, pcm.byteLength)]);
}
const db = (x) => 20 * Math.log10(Math.max(1e-6, x));
function measure(pcm) {
  const n = pcm.length / 2, block = rate / 10, ears = [0, 0], levels = [];
  let peak = 0;
  for (let i = 0; i + block <= n; i += block) {
    let sum = 0;
    for (let j = i; j < i + block; j++) for (let ear = 0; ear < 2; ear++) {
      const s = pcm[2 * j + ear] / 32768;
      peak = Math.max(peak, Math.abs(s));
      sum += s * s;
      ears[ear] += s * s;
    }
    levels.push(db(Math.sqrt(sum / block / 2)));
  }
  const steady = levels.slice(20);
  const sorted = steady.slice().sort((a, b) => a - b), at = (q) => sorted[Math.floor(q * (sorted.length - 1))];
  let jump = 0;
  for (let i = 1; i < steady.length; i++) jump = Math.max(jump, steady[i] - steady[i - 1]);
  return { peak: +db(peak).toFixed(1), quiet: +at(0.1).toFixed(1), middle: +at(0.5).toFixed(1), loud: +at(0.98).toFixed(1), jump: +jump.toFixed(1),
    lean: +(db(Math.sqrt(ears[1])) - db(Math.sqrt(ears[0]))).toFixed(1), levels };
}

const site = await createServer({ server: { port, strictPort: true, hmr: false }, logLevel: "error" });
await site.listen();
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage();
  page.on("pageerror", (e) => { console.error(e); process.exitCode = 1; });
  await page.route("**/sound-check.html", (r) =>
    r.fulfill({ contentType: "text/html", body: "<title>Sound scenes</title>" }));
  await page.goto(site.resolvedUrls.local[0] + "sound-check.html");
  const names = await page.evaluate(async () => Object.keys((await import("/tools/sound-scenes.js")).scenes));
  if (out) mkdirSync(out, { recursive: true });
  for (const name of wanted.length ? wanted : names) {
    const { text, info, heard } = await page.evaluate(async (name) => {
      const { render } = await import("/tools/sound-scenes.js");
      const { pcm, info, heard } = await render(name);
      const bytes = new Uint8Array(pcm.buffer);
      let text = "";
      for (let i = 0; i < bytes.length; i += 32768) text += String.fromCharCode(...bytes.subarray(i, i + 32768));
      return { text: btoa(text), info, heard };
    }, name);
    const raw = Buffer.from(text, "base64");
    const pcm = new Int16Array(raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.length));
    const { levels, ...result } = measure(pcm);
    console.log(name.padEnd(10), JSON.stringify({ ...result, ...info }));
    if (out) writeFileSync(`${out}/${name}.wav`, wav(pcm));
    for (const [event, from, to, side, rest = from - 0.35] of heard ?? []) {
      const ear = (e, a, b) => {
        let sum = 0;
        for (let i = Math.round(a * rate); i < b * rate; i++) sum += (pcm[2 * i + e] / 32768) ** 2;
        return sum / ((b - a) * rate);
      };
      // Take away the bed heard without the event.
      const [left, right] = [0, 1].map((e) => Math.max(0, ear(e, from, to) - ear(e, rest, rest + 0.25)));
      console.log("  " + event.padEnd(13), "left", db(Math.sqrt(left)).toFixed(1), "right", db(Math.sqrt(right)).toFixed(1));
      if (side) assert.ok(side > 0 ? right > 2 * left && right > 1e-5 : left > 2 * right && left > 1e-5, event + " is on the wrong side");
      else assert.ok(left + right < 1.5e-5, event + " should stay silent");
    }
    // Calm for ten minutes: nothing clips, shouts or falls silent.
    assert.equal(info.over, 0, name + " clips");
    assert.ok(result.peak < -3, name + " peaks at " + result.peak);
    assert.ok(result.middle > -52 && result.middle < -20, name + " sits at " + result.middle);
    assert.ok(result.loud - result.middle < 18, name + " has a harsh moment");
    assert.ok(info.nodes < (info.builds ? 420 : 190), name + " builds " + info.nodes + " nodes");
  }
} finally {
  await browser.close();
  await site.close();
}
