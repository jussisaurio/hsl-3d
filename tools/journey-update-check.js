import { createServer } from "vite";
import { chromium } from "playwright";
import assert from "node:assert/strict";
const server = await createServer({
  server: { port: 5199, host: "127.0.0.1" },
});
await server.listen();
const browser = await chromium.launch({ channel: "chrome" });
try {
  const p = await browser.newPage();
  p.setDefaultTimeout(15000);
  const queries = [];
  let status = "server",
    calls = 0,
    loads = 0,
    upgraded = false;
  const errors = [];
  p.on("pageerror", (error) => errors.push(error.message));
  p.on("framenavigated", (f) => {
    if (f === p.mainFrame() && f.url().includes("appUpdate")) loads++;
  });
  await p.route("**/api-contract.js*", async (route) => {
    const response = await route.fetch();
    const body = await response.text();
    await route.fulfill({
      response,
      body: upgraded ? body.replace("apiVersion = 1", "apiVersion = 2") : body,
    });
  });
  await p.route("**/api/journey?*", async (route) => {
    const version = new URL(route.request().url()).searchParams.get("api");
    calls++;
    queries.push(route.request().postDataJSON());
    assert.equal(version, upgraded ? "2" : "1");
    await route.fulfill(
      status === "ok"
        ? { json: [] }
        : {
            status: 409,
            json:
              status === "server"
                ? { error: "update_server", max: 0 }
                : { error: "update_client", min: 2 },
          },
    );
  });
  await p.goto(server.resolvedUrls.local[0] + "?stop=H0070");
  await p.click("#stop-watch .plan-journey");
  await p.fill("#journey label:nth-of-type(2) input", "H0072");
  await p.click("#journey .matches button");
  const selected = () =>
    p
      .locator("#journey input")
      .evaluateAll((fields) => fields.map((field) => field.value));
  const original = await selected();
  for (const label of original) assert.match(label, /track /);
  await p.click("#journey [type=submit]");
  await p
    .getByText("The planner service is updating.", { exact: false })
    .waitFor();
  assert.equal(loads, 0);
  status = "client";
  await p.click("#journey [type=submit]");
  await p.getByText("Update app", { exact: true }).click();
  await p
    .getByText("The new app is still rolling out.", { exact: false })
    .waitFor();
  assert.equal(calls, 2);
  assert.equal(loads, 1);
  assert.deepEqual(await selected(), original);
  upgraded = true;
  status = "ok";
  await p.getByText("Update app", { exact: true }).click();
  await p.getByText("No journeys found.", { exact: false }).waitFor();
  assert.equal(calls, 3);
  assert.equal(loads, 2);
  assert.deepEqual(queries.slice(1), [queries[0], queries[0]]);
  assert.deepEqual(await selected(), original);
  assert(!p.url().includes("appUpdate"));
  assert.match(await p.locator("#journey input").first().inputValue(), /H0070/);
  assert.match(await p.locator("#journey input").last().inputValue(), /H0072/);
  // A passenger can open the planner from search on a recorded ride.
  // Restoring that planner must not cancel the underlying link to the seat.
  await p.goto(server.resolvedUrls.local[0] + "?ride=bus&view=passenger");
  await p.waitForSelector("body.seated");
  const link = await p.evaluate(() => {
    const token = crypto.randomUUID();
    sessionStorage.setItem(
      "hsl-api-recovery",
      JSON.stringify({
        token,
        time: Date.now(),
        feature: "journey",
        minimum: 2,
        data: [
          { x: 0, z: 0, name: "First" },
          { x: 500, z: 500, name: "Second" },
        ],
      }),
    );
    return location.href + "&appUpdate=" + token;
  });
  await p.goto(link);
  await p.getByText("No journeys found.", { exact: false }).waitFor();
  await p.keyboard.press("Escape");
  await p.waitForSelector("#journey", { state: "detached" });
  await p.waitForSelector("body.seated #passenger[aria-pressed=true]", {
    state: "attached",
    timeout: 5000,
  });
  assert.equal(calls, 4);
  // Expired or unknown recovery tokens must still honor the original stop.
  await p.goto(server.resolvedUrls.local[0] + "?stop=H0070&appUpdate=expired");
  await p.waitForSelector("#stop-watch");
  assert.equal(await p.getAttribute("#stop-watch a", "href"), "?stop=H0070");
  assert(!p.url().includes("appUpdate"));
  assert.equal(calls, 4);
  assert.deepEqual(errors, []);
  console.log(
    "Server behind, client behind, stale HTML and upgraded client passed. Both stops restored, one retry.",
  );
} finally {
  await browser.close();
  await server.close();
}
