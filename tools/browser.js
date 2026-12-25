// The browser of all tools: Chrome for Testing, which Playwright brings along.
// macOS keeps the compiled shaders of an application in one store, for all its
// windows and profiles. Checks in the Chrome that somebody also browses with push
// that person's shaders out, and the city is slow for them on the next visit.
// HSL_BROWSER=chrome goes back to the installed Chrome.
import { existsSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import * as playwright from "playwright";

export const { webkit, devices } = playwright;

// Playwright names the one build it was made for. Another that is there will do.
export function testBrowser(wanted = playwright.chromium.executablePath()) {
  if (existsSync(wanted)) return wanted;
  const [folder] = wanted.match(/^.*[/\\]chromium-\d+(?=[/\\])/) ?? [], home = folder && dirname(folder);
  if (home && existsSync(home)) {
    const builds = readdirSync(home).filter((name) => /^chromium-\d+$/.test(name)).sort((a, b) => b.slice(9) - a.slice(9));
    for (const name of builds) {
      const path = join(home, name, wanted.slice(folder.length));
      if (existsSync(path)) return path;
    }
  }
  throw new Error("Chrome for Testing is missing. Run `npx playwright install chromium`, or set HSL_BROWSER=chrome.");
}
const which = () => process.env.HSL_BROWSER ? { channel: process.env.HSL_BROWSER } : { executablePath: testBrowser() };

export const chromium = {
  name: () => "chromium",
  executablePath: () => testBrowser(),
  launch: (options) => playwright.chromium.launch({ ...which(), ...options }),
  launchPersistentContext: (profile, options) => playwright.chromium.launchPersistentContext(profile, { ...which(), ...options }),
};
