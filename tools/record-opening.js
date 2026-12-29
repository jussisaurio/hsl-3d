// After regenerating the WGSL table, record the programs that are actually
// drawn on approach and when zooming immediately down to the street. A different shader build falls back
// to the complete first minute until these visits have all succeeded.
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { markOf, shippedWords } from "../gpu/shipped-words.js";
import "./in-turn.js";

const dir = process.argv[2] ?? "dist-pages";
const mark = markOf(readFileSync(join(dir, "index.html"), "utf8"));
if (!shippedWords(".", mark).current) throw Error("Build the pages with the current shader table first");
const scratch = mkdtempSync(join(tmpdir(), "hsl-opening-")), file = join(scratch, "visit.json");
const phone = new Set(), desktop = new Set();
try {
  for (const screen of [["--phone"], []]) for (const [light, ...action] of [["day"], ["night"], ["day", "--zoom"], ["night", "--zoom"]]) {
    execFileSync(process.execPath, ["tools/first-visit.js", dir, "--timeline", "--runs=1", "--wait=4",
      "--json=" + file, "--light=" + light, ...screen, ...action], { stdio: ["ignore", "pipe", "inherit"] });
    const [[visit]] = JSON.parse(readFileSync(file, "utf8"));
    if (!visit.whole || !visit.picture || !visit.home || visit.missingWords || !visit.seen.gpu?.drawn.length)
      throw Error("Incomplete opening or missing shader. Check the first-visit timeline.");
    const keys = screen.length ? phone : desktop;
    for (const key of visit.seen.gpu.drawn) keys.add(key);
    console.log(screen.length ? "Phone" : "Desktop", light, ...action, visit.seen.gpu.drawn.length, "drawn,", keys.size, "different programs so far");
  }
  writeFileSync("gpu/opening-words.json", JSON.stringify({ mark, phone: [...phone].sort(), desktop: [...desktop].sort() }, null, 2) + "\n");
} finally {
  rmSync(scratch, { recursive: true, force: true });
}
