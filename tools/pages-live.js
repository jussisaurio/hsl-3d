import { execFileSync } from "node:child_process";

// Wait until GitHub serves this release, then load it in a browser.
const site = "https://jussisaurio.github.io/hsl-3d/";
const revision = process.argv[2];
const files = ["index.html", "sw.js"];
const expected = files.map((path) => execFileSync("git", ["show", `${revision}:${path}`], { encoding: "utf8", maxBuffer: 1e8 }));
const deadline = Date.now() + 10 * 60000;
for (;;) {
  const served = await Promise.all(files.map((path) =>
    fetch(site + path + "?release=" + Date.now(), { cache: "no-store" }).then((r) => r.text(), () => "")));
  if (served.every((text, i) => text === expected[i])) break;
  if (Date.now() > deadline) throw Error("GitHub Pages has not served " + revision + " after 10 minutes");
  await new Promise((resolve) => setTimeout(resolve, 10000));
}
console.log("Live: " + site);
// A browser that hangs held up every release after this one for a quarter of an hour.
execFileSync(process.execPath, ["tools/pages-check.js", "--live"], { stdio: "inherit", timeout: 180000 });
