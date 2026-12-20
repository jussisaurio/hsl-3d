import { readIntervals } from "./frame-csv.js";
import { chromium, webkit, devices } from "playwright";
import { preview } from "vite";
import { spawn, execFile } from "node:child_process";
import { createInterface } from "node:readline";
import { readFile, writeFile, mkdtemp } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { promisify } from "node:util";
import assert from "node:assert/strict";
import { batteryWatts, gpuLoad } from "../energy-sample.js";

const seconds = Number(process.env.PROFILE_SECONDS || 300);
assert(seconds >= 12 && seconds <= 7000);
const portrait = process.argv.includes("--portrait");
const path =
  process.env.HSL_GPU_TRACE_DIR ||
  (await mkdtemp(join(tmpdir(), "hsl-energy-")));
console.log("Recording in", path);
const samples = [];
const query = promisify(execFile);
const pending = new Set();
async function capture(sample) {
  const read = async (name) => {
    try {
      const result = await query(
        "/usr/sbin/ioreg",
        ["-rw0", "-c", name, "-d", "1"],
        { timeout: 2000 },
      );
      return result.stdout;
    } catch {
      return "";
    }
  };
  const [battery, gpu] = await Promise.all([
    read("AppleSmartBattery"),
    read("AGXAccelerator"),
  ]);
  sample.watts = batteryWatts(battery) ?? "";
  sample.gpu = gpuLoad(gpu);
}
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
    lines.on("line", (line) => {
      const sample = { line, watts: "", gpu: [] };
      samples.push(sample);
      const task = capture(sample);
      pending.add(task);
      task.finally(() => pending.delete(task));
    });
  }
  const packaged = process.argv.includes("--pages");
  site = await preview({
    ...(packaged
      ? { configFile: false, base: "/hsl-3d/", build: { outDir: "dist-pages" } }
      : {}),
    preview: { port: 4292, host: "127.0.0.1" },
  });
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
  assert(
    await page.locator("#line").evaluate((el) => el.textContent.includes("67")),
    "Bus ride ended early",
  );
  const download = page.waitForEvent("download");
  await page.click("#frame-monitor");
  const file = await download;
  assert.equal(file.suggestedFilename(), "hsl-energy.csv");
  const csv = await readFile(await file.path(), "utf8");
  await writeFile(join(path, "frames.csv"), csv);
  const rows = csv.trim().split("\n").slice(1);
  assert(rows.length >= Math.floor(seconds / 6));
  const measured = readIntervals(csv);
  assert(
    measured.every(
      (r) =>
        r.frames > 0 && r.minWidth > 0 && r.minWidth <= r.maxWidth,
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
    await Promise.all(pending);
    assert(samples.length > 1, "No thermal samples");
    console.log(
      "Host thermal states",
      Array.from(new Set(samples.map((s) => s.line.split(",")[1]))),
      "battery discharge samples",
      samples.filter((s) => s.watts !== "").length,
      "host GPU utilization samples (%)",
      samples.map((s) => s.gpu[0]).filter(Number.isFinite),
    );
  }
} finally {
  probe?.kill();
  await Promise.all(pending);
  if (probe)
    await writeFile(
      join(path, "host.csv"),
      [
        "unixMs,thermal,powerMode,batteryDischargeW,gpuPercent,rendererPercent,tilerPercent",
        ...samples.map(({ line, watts, gpu }) =>
          [line, watts, gpu[0], gpu[1], gpu[2]].join(","),
        ),
      ].join("\n"),
    );
  await browser?.close();
  site?.httpServer.close();
}
