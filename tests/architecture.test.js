import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

test("dependency checks catch transitive violations and respect worker boundaries", (t) => {
  const cwd = mkdtempSync(join(tmpdir(), "hsl-imports-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  mkdirSync(join(cwd, "domain"));
  mkdirSync(join(cwd, "simulation"));
  mkdirSync(join(cwd, "application"));
  const write = (file, source = "") => writeFileSync(join(cwd, file), source);
  const check = () =>
    spawnSync(
      process.execPath,
      [fileURLToPath(new URL("../tools/architecture.js", import.meta.url))],
      { cwd, encoding: "utf8" },
    );
  write(
    "main.js",
    'import "./feed.js"; import("./path.js"); import "./world.js"; import "./application/session.js";',
  );
  write("path.js", 'export * from "./domain/location.js";');
  write("feed.js", 'new Worker(new URL("./live.js", import.meta.url));');
  for (const file of [
    "domain/location.js",
    "live.js",
    "world.js",
    "journey-worker.js",
    "pages-sw.js",
  ])
    write(file);
  write("simulation/doors.js", 'import "../domain/location.js";');
  write("application/session.js", 'import "../simulation/doors.js";');
  const clean = check();
  assert.equal(clean.status, 0, clean.stderr);
  write("domain/location.js", 'import "../world.js";');
  write("world.js", 'import "./path.js";');
  write("live.js", 'import("./world.js");');
  write("simulation/doors.js", 'import("../world.js");');
  write("application/session.js", 'import "../simulation/doors.js"; import("../world.js");');
  const broken = check();
  assert.notEqual(broken.status, 0);
  assert.match(broken.stderr, /imports outside domain/);
  assert.match(broken.stderr, /imports outside simulation/);
  assert.match(broken.stderr, /imports outside application/);
  assert.match(broken.stderr, /Static import cycle/);
  assert.match(broken.stderr, /live.js imports world.js transitively/);
  assert.match(broken.stderr, /path.js imports world.js transitively/);
});
