import { chromium, webkit, devices } from "playwright";
import { preview } from "vite";
import { spawn, execFile } from "node:child_process";
import { createInterface } from "node:readline";
import { readFile, writeFile, mkdtemp } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { promisify } from "node:util";
import assert from "node:assert/strict";
import { batteryWatts } from "./energy-sample.js";

const seconds = Number(process.env.PROFILE_SECONDS || 300);
assert(seconds >= 12 && seconds <= 7000);
const portrait = process.argv.includes("--portrait");
const path = await mkdtemp(join(tmpdir(), "hsl-energy-"));
console.log("Recording in", path);
const samples = [];
let probe, browser, site;
try {
  if (process.platform === "darwin") {
    probe = spawn(
      "swift",
      [
        "-module-cache-path",
        join(tmpdir(), "hsl-thermal-cache"),
        "thermal-sample.swift",
      ],
      { stdio: ["ignore", "pipe", "inherit"] },
    );
    const lines = createInterface({ input: probe.stdout });
    lines.on("line", async (line) => {
      const sample = { line, watts: "" };
      samples.push(sample);
      try {
        const { stdout } = await promisify(execFile)("/usr/sbin/ioreg", [
          "-rw0",
          "-c",
          "AppleSmartBattery",
        ]);
        sample.watts = batteryWatts(stdout) ?? "";
      } catch {} // Desktops without battery telemetry still report thermal state.
    });
  }
  site = await preview({ preview: { port: 4292, host: "127.0.0.1" } });
  browser = portrait
    ? await webkit.launch()
    : await chromium.launch({ channel: "chrome" });
  const page = await browser.newPage(
    portrait
      ? devices["iPhone 13"]
      : { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1.5 },
  );
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.addInitScript(() => {
    globalThis.__HSL_REPLAY__ = true;
  });
  await page.goto(
    site.resolvedUrls.local[0] + "?ride=bus&view=seat&light=day&perf=energy",
  );
  await page.waitForSelector("#frame-monitor");
  await page.waitForFunction(() =>
    document.querySelector("#line")?.textContent.includes("67"),
  );
  await page.waitForTimeout(seconds * 1000);
  const download = page.waitForEvent("download");
  await page.click("#frame-monitor");
  const file = await download;
  assert.equal(file.suggestedFilename(), "hsl-energy.csv");
  const csv = await readFile(await file.path(), "utf8");
  await writeFile(join(path, "frames.csv"), csv);
  const rows = csv.trim().split("\n").slice(1);
  assert(rows.length >= Math.floor(seconds / 6));
  const measured = rows.map((row) => row.split(","));
  assert(
    measured.every(
      (r) =>
        Number(r[2]) > 0 && Number(r[10]) > 0 && Number(r[10]) <= Number(r[11]),
    ),
  );
  assert.deepEqual(errors, []);
  console.log(
    portrait ? "Desktop WebKit, emulated iPhone viewport" : "Desktop Chrome",
    rows.length,
    "intervals",
  );
  console.log(csv.split("\n")[0]);
  console.log([...rows.slice(0, 2), ...rows.slice(-2)].join("\n"));
  if (probe) {
    assert(samples.length > 1, "No thermal samples");
    console.log(
      "Host thermal states",
      Array.from(new Set(samples.map((s) => s.line.split(",")[1]))),
      "battery discharge samples",
      samples.filter((s) => s.watts !== "").length,
    );
  }
} finally {
  probe?.kill();
  if (probe)
    await writeFile(
      join(path, "host.csv"),
      [
        "unixMs,thermal,powerMode,batteryDischargeW",
        ...samples.map(({ line, watts }) => line + "," + watts),
      ].join("\n"),
    );
  await browser?.close();
  site?.httpServer.close();
}
