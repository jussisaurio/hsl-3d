import { chromium, webkit } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";

const server = await createServer({
  server: { host: "127.0.0.1", hmr: false },
});
await server.listen();
try {
  for (const engine of [chromium, webkit]) {
    const browser = await engine.launch(
      engine === chromium ? { channel: "chrome" } : {},
    );
    try {
      const page = await browser.newPage();
      const url = server.resolvedUrls.local[0] + "controls-fixture";
      await page.route(url, (route) =>
        route.fulfill({
          contentType: "text/html",
          body: '<nav><button id="outside">Independent</button></nav><time></time><button id="status"></button><button id="station" hidden></button>',
        }),
      );
      await page.goto(url);
      const result = await page.evaluate(async () => {
        const { installTransitControls } =
          await import("/presentation/transit-controls.js");
        const { central } = await import("/domain/rail-network.js");
        const nav = document.querySelector("nav"),
          clock = document.querySelector("time");
        const status = document.querySelector("#status"),
          station = document.querySelector("#station");
        const changes = [];
        const mount = () =>
          installTransitControls({
            nav,
            clock,
            status,
            station,
            change: (filter) => changes.push(filter),
            openBoard: () => changes.push("board"),
          });
        const controls = mount();
        const bus = nav.querySelector('[data-mode="bus"]');
        const total = nav.querySelector('[data-mode=""] small');
        const feed = { time: 100, online: true, vehicles: [{ mode: "bus" }] };
        const session = { held: false, follow: true };
        const observations = [];
        function observe(now) {
          controls.update(now, feed, session);
          observations.push([
            status.textContent,
            status.className,
            total.textContent,
            clock.textContent,
          ]);
        }
        observe(0);
        const { west, north, maxDistance } = central.board;
        const visibility = [];
        for (const [x, blocked] of [
          [west, false],
          [west - 1, false],
          [west, false],
          [west, true],
        ]) {
          controls.place(x, north, maxDistance, blocked);
          visibility.push(!station.hidden);
        }
        session.observed = { ais: true };
        feed.vehicles.push({ mode: "tram" });
        observe(1);
        session.held = true;
        observe(2);
        // A stale inspection alone must not mark the city as disconnected.
        session.follow = false;
        session.observed = null;
        observe(3);
        session.held = false;
        feed.online = false;
        feed.time++;
        observe(4);
        controls.select("tram");
        bus.click();
        const pressed = nav.querySelector("[aria-pressed=true]").dataset.mode;
        bus.click();
        const reset = nav.querySelector("[aria-pressed=true]").dataset.mode;
        controls.dispose();
        bus.click();
        station.click();
        const fresh = mount();
        const active = nav.querySelectorAll("[aria-pressed=true]").length;
        fresh.dispose();
        return {
          observations,
          visibility,
          changes,
          pressed,
          reset,
          active,
          remaining: nav.textContent,
        };
      });
      const {
        observations,
        visibility,
        changes,
        pressed,
        reset,
        active,
        remaining,
      } = result;
      assert.deepEqual(
        observations.map((row) => row.slice(0, 3)),
        [
          ["Live", "live", "1"],
          ["Live · AIS", "live marine", "1"],
          ["Reconnecting", "waiting", "1"],
          ["Live", "live", "1"],
          ["Replay", "", "2"],
        ],
      );
      assert.notEqual(observations[3][3], observations[4][3]);
      assert.deepEqual(visibility, [true, false, true, false]);
      assert.deepEqual(changes, ["bus", ""]);
      assert.deepEqual(
        [pressed, reset, active, remaining],
        ["bus", "", 1, "Independent"],
      );
      console.log(
        engine.name(),
        "verified immediate status, source, camera and filter transitions and remount",
      );
    } finally {
      await browser.close();
    }
  }
} finally {
  await server.close();
}
