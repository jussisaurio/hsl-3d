import { createServer } from "vite";
import { chromium, webkit } from "playwright";
import assert from "node:assert/strict";
const server = await createServer({
  server: { port: 5199, host: "127.0.0.1" },
});
await server.listen();
try {
  for (const engine of [chromium, webkit]) {
    const mobile = engine === webkit;
    const browser = await engine.launch(mobile ? {} : { channel: "chrome" });
    try {
      const p = await browser.newPage(
        mobile
          ? {
              viewport: { width: 390, height: 844 },
              isMobile: true,
              hasTouch: true,
            }
          : {},
      );
      const root = server.resolvedUrls.local[0];
      p.setDefaultTimeout(13000);
      const errors = [],
        posted = [];
      p.on("pageerror", (error) => errors.push(error.message));
      await p.addInitScript(() =>
        Object.defineProperty(navigator, "geolocation", {
          get() {
            throw Error("Device location accessed");
          },
        }),
      );
      await p.route("**/api/journey?*", async (route) => {
        posted.push(route.request().postDataJSON());
        await route.fulfill({ json: [] });
      });
      const from = p.locator("#journey input").first();
      const to = p.locator("#journey input").last();
      const close = () => p.click("#journey [aria-label='Close planner']");
      async function plan() {
        await p.click("#search");
        await p.click("#results .plan-journey");
      }
      await p.goto(root);
      await p.waitForTimeout(1000);
      for (const [mode, source] of [
        ["pan", "map centre"],
        ["walk", "on foot"],
        ["fly", "below camera"],
      ]) {
        if (mode !== "pan") await p.click("#mode-" + mode);
        await plan();
        assert.match(await from.inputValue(), new RegExp(source));
        await from.fill("H0070");
        await p.click("#journey .matches button");
        await p.click("#journey .locate");
        assert.match(await from.inputValue(), new RegExp(source));
        await to.fill("H0072");
        await p.click("#journey .matches button");
        await p.click("#journey [type=submit]");
        await p.getByText("No journeys found.", { exact: false }).waitFor();
        const [lat, lon] = posted.at(-1);
        console.log(engine.name(), mode, lat, lon);
        assert(lat > 60 && lat < 60.6 && lon > 24 && lon < 26);
        await close();
        await p.click("#search");
      }
      await p.click("#search");
      await p.fill("#finder input", "H0072");
      await p.click("#results [data-stop]");
      await p.getByText("Plan to here", { exact: true }).click();
      assert.match(await to.inputValue(), /H0072/);
      assert.match(await from.inputValue(), /below camera/);
      await p.click("#journey [type=submit]");
      await p.getByText("No journeys found.", { exact: false }).waitFor();
      assert.deepEqual(posted.at(-1), posted.at(-2));
      await p.goto(root + "?ride=bus&view=passenger");
      await p.waitForSelector("body.seated");
      await plan();
      assert.match(await from.inputValue(), /bus 67/);
      await close();
      assert(await p.isVisible("body.seated"));
      assert.deepEqual(errors, []);
      console.log(
        engine.name(),
        "before-stop position, ride and device privacy passed",
      );
    } finally {
      await browser.close();
    }
  }
} finally {
  await server.close();
}
