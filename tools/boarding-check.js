import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
const site = await createServer({
  server: { port: 4194, hmr: false },
  plugins: [
    {
      name: "walk-to-rautatientori",
      enforce: "pre",
      transform(src, id) {
        if (!id.endsWith("/main.js")) return;
        return (
          src +
          `
    window.rideFrames=[];
    monitor={
      begin(){},
      mark(){}, gpu(){},
      finish(regional,dist,x,z,phase) {
        if(session.chasing && window.rideFrames.length<3) window.rideFrames.push(phase);
      }
    };
    window.footPosition=()=>[x,z];
    window.startPass=()=>board(transit.current.vehicles.find(v=>v.id==="6-1082"),"hop");
    window.approach=(a=240,b=385)=>{
      steer('walk');
      x=a;z=b;yaw=-1.05;cutCamera();
    };
    window.replaceExitDuringPress=()=>{
      const v=session.observed;
      const button=document.querySelector("#alight");
      const to=v.to;
      button.dispatchEvent(new PointerEvent("pointerdown",{pointerId:17,isPrimary:true}));
      try {
        v.to="Replacement destination";
        rideExit.active.refresh();
        button.dispatchEvent(new MouseEvent("click",{detail:1}));
        return session.chasing && !session.walking;
      } finally {
        v.to=to;
        rideExit.active.refresh();
      }
    };
    window.attemptLateExit=()=>{
      const v=transit.current.vehicles.find(a=>a.id===session.selected);
      const old=v.speed;
      v.speed=3;
      document.querySelector('#alight').click();
      v.speed=old;
      return !session.walking && session.chasing && session.selected===v.id;
    };
    window.deferBoarding=(walkAway=false)=>{
      const ready = readyToBoard;
      readyToBoard = () => false;
      try {
        if (walkAway) {
          document.querySelector('#boarding [data-vehicle="6-1082"]').click();
          x += 75;
        } else {
          const v = transit.current.vehicles.find(v => v.id === "6-1082");
          const station = walkAccess.survey(transit.current).options.find(o => o.v === v).station;
          board({...v, to: "Previous trip"}, "walk", station);
          if (boarding.pending) return false;
          // Accept a valid request, then reassign its mutable pose before commit.
          const to = v.to;
          try {
            v.to = "Previous trip";
            board(v, "walk", station);
          } finally {
            v.to = to;
          }
        }
        if (!session.walking || session.selected || !boarding.pending) return false;
        return true;
      } finally {
        readyToBoard = ready;
      }
    };
    window.boardingSettled=()=>!boarding.pending && session.walking && !session.selected;
    window.attemptPoleChange=()=>{
      const {pole} = walkAccess.survey(transit.current).options.find(o=>o.v.id==="6-1082");
      const code = pole.code;
      try {
        pole.code = "replacement";
        if (walkAccess.survey(transit.current).options.find(o=>o.v.id==="6-1082")?.pole?.code !== pole.code) return false;
        document.querySelector('#boarding [data-vehicle="6-1082"]').click();
        return session.walking && !session.selected && !boarding.pending;
      } finally {
        pole.code = code;
      }
    };
    window.attemptSourceChange=()=>{
      const feed = transit.current;
      const {online, connected} = feed;
      try {
        feed.online = !online;
        feed.connected = true;
        document.querySelector('#boarding [data-vehicle="6-1082"]').click();
        return session.walking && !session.selected && !boarding.pending;
      } finally {
        Object.assign(feed, {online, connected});
      }
    };
    window.signalChanges=()=>{
      const frame = transit.current;
      const now = performance.now();
      const update = sample => {
        movement.hud.update(now, x, z, yaw, walkSurvey, getOn, faceStop, history, sample);
        return !!document.querySelector('#boarding [data-vehicle="6-1082"]');
      };
      // The old pose is still drawable. Lose and regain the signal within
      // the same scan interval, without moving or touching the city index.
      const live = {...frame, online: true, connected: true};
      return [
        update(live),
        update({...live, actors: [], connected: false}),
        update(live),
        update(frame),
      ];
    };
    window.attemptLateBoarding=()=>{
      const v=transit.current.vehicles.find(v=>v.id==="6-1082");
      const speed=v.speed;
      v.speed=3;
      document.querySelector('#boarding [data-vehicle="6-1082"]').click();
      v.speed=speed;
      return session.walking && !session.selected;
    };`
        );
      },
    },
  ],
});
await site.listen();
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const mobile of [false, true]) {
    const page = await browser.newPage({
      viewport: mobile
        ? { width: 390, height: 844 }
        : { width: 1280, height: 720 },
      hasTouch: mobile,
      isMobile: mobile,
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(
      site.resolvedUrls.local[0] + "?recording&station=day&view=junction",
    );
    await page.waitForFunction(
      () =>
        window.approach && performance.getEntriesByName("hsl-station").length,
    );
    if (mobile) {
      await page.tap("#help");
      await page.getByText("Walk at street level", { exact: true }).tap();
      await page.locator("#walk-stick").waitFor();
    }
    await page.evaluate(() => window.approach());
    const board = page.locator('#boarding [data-vehicle="6-1082"]');
    await board.waitFor({ timeout: 9000 });
    assert.match(await board.innerText(), /Torpparinmäki/);
    assert.match(await board.innerText(), /Rautatientori/);
    await page.waitForTimeout(1000);
    await page.screenshot({
      path: "/tmp/291board" + mobile + ".jpg",
      quality: 90,
    });
    if (mobile) {
      const cd = await page.context().newCDPSession(page);
      const box = await page.locator("#walk-stick").boundingBox();
      const p = await page.evaluate(() => window.footPosition());
      await cd.send("Input.dispatchTouchEvent", {
        type: "touchStart",
        touchPoints: [{ x: box.x + 39, y: box.y + 13 }],
      });
      await page.waitForTimeout(500);
      await cd.send("Input.dispatchTouchEvent", {
        type: "touchEnd",
        touchPoints: [],
      });
      const q = await page.evaluate(() => window.footPosition());
      assert(
        Math.hypot(q[0] - p[0], q[1] - p[1]) > 0.25,
        "Walk pad did not move",
      );
    }
    assert.deepEqual(await page.evaluate(() => window.signalChanges()), [true, false, true, true]);
    assert(await page.evaluate(() => window.attemptPoleChange()));
    assert(await page.evaluate(() => window.attemptSourceChange()));
    assert(await page.evaluate(() => window.attemptLateBoarding()));
    assert(await page.evaluate(() => window.deferBoarding()));
    await page.waitForFunction(() => window.boardingSettled(), null, { timeout: 3000 });
    await board.waitFor();
    assert(await page.evaluate(() => window.deferBoarding(true)));
    await page.waitForFunction(() => window.boardingSettled(), null, { timeout: 3000 });
    await page.evaluate(() => window.approach());
    await board.waitFor();
    const guide = page.locator("#walk-bearing");
    assert(await guide.isHidden());
    await page.evaluate(() => window.approach(210, 385));
    await board.waitFor({ state: "detached" });
    await guide.waitFor({ timeout: 3000 });
    console.log("Street target", await guide.innerText());
    const here = await page.evaluate(() => window.footPosition());
    if (mobile) await guide.tap();
    else await guide.click();
    await page.waitForFunction(
      () =>
        document.querySelector("#walk-bearing svg").style.transform ===
        "rotate(0deg)",
      null,
      { timeout: 1500 },
    );
    assert.deepEqual(await page.evaluate(() => window.footPosition()), here);
    await page.screenshot({ path: "/tmp/guide" + mobile + ".jpg" });
    await page.evaluate(() => window.approach());
    await board.waitFor();
    if (mobile) await board.tap();
    else await page.keyboard.press("e");
    if (mobile) await page.tap("#ride-open");
    await page.waitForSelector(
      "body.chasing.seated #passenger[aria-pressed=true]",
    );
    await page.waitForFunction(() => window.rideFrames.length === 3);
    assert.deepEqual(await page.evaluate(() => window.rideFrames), [1, 2, 0]);
    await page.click("#operator");
    await page.waitForSelector(
      "body.chasing.seated #operator[aria-pressed=true]",
    );
    await page.click("#passenger");
    assert.equal(
      await page.locator("#mode-walk").getAttribute("aria-pressed"),
      "false",
    );
    assert.equal(await page.locator("#boarding button").count(), 0);
    await page
      .locator("#info h2")
      .filter({ hasText: "Torpparinmäki" })
      .waitFor({ state: "attached", timeout: 3000 });
    const exit = page.locator("#alight");
    await exit.waitFor({ timeout: 5000 });
    assert.match(await exit.innerText(), /Rautatientori/);
    assert(await page.evaluate(() => window.replaceExitDuringPress()),
      "a press on the original exit accepted a replacement service");
    assert(await page.evaluate(() => window.attemptLateExit()));
    await exit.waitFor({ timeout: 3000 });
    await page.screenshot({ path: "/tmp/exit" + mobile + ".jpg" });
    await page.click("#ride-fold");
    assert(await page.locator(".ride-mini #alight").isVisible());
    if (mobile) await exit.tap();
    else await page.keyboard.press("e");
    await page.waitForSelector("#mode-walk[aria-pressed=true]", {
      state: "attached",
      timeout: 2000,
    });
    await page.waitForTimeout(600);
    const [x, z] = await page.evaluate(() => window.footPosition());
    console.log("Landed", x, z);
    assert(Math.hypot(x - 237.95, z - 357.31) < 7);
    assert(await page.locator("#info").isHidden());
    await page.screenshot({ path: "/tmp/land" + mobile + ".jpg" });
    assert.doesNotMatch(await guide.innerText(), /^67 ·/);
    await page.evaluate(() => window.startPass());
    await page.waitForSelector("body.seated #hop:disabled", { timeout: 3500 });
    await exit.waitFor({ timeout: 4000 });
    await exit.click();
    await guide.waitFor({ timeout: 3000 });
    await guide.click();
    console.log("Facing", await guide.innerText());
    let touch;
    if (mobile) {
      touch = await page.context().newCDPSession(page);
      const box = await page.locator("#walk-stick").boundingBox();
      await touch.send("Input.dispatchTouchEvent", {
        type: "touchStart",
        touchPoints: [{ x: box.x + box.width / 2, y: box.y + 6 }],
      });
    } else {
      await page.keyboard.down("Shift");
      await page.keyboard.down("w");
    }
    const transfer = page
      .locator("#boarding button")
      .filter({ hasText: "Latokartano" });
    try {
      await transfer.waitFor({ timeout: 8000 });
    } finally {
      if (touch)
        await touch.send("Input.dispatchTouchEvent", {
          type: "touchEnd",
          touchPoints: [],
        });
      else {
        await page.keyboard.up("w");
        await page.keyboard.up("Shift");
      }
      console.log(
        "Walked to",
        await page.evaluate(() => window.footPosition()),
      );
      await page.screenshot({ path: "/tmp/approach" + mobile + ".jpg" });
    }
    if (mobile) await transfer.tap();
    else await transfer.click();
    await page
      .getByText("2 lines ridden", { exact: true })
      .waitFor({ timeout: 4000 });
    console.log("Transferred on foot from 67 to 78");
    await page.screenshot({ path: "/tmp/transfer" + mobile + ".jpg" });
    assert.deepEqual(errors, []);
    console.log(mobile ? "Tap" : "Keyboard", "boarded bus 67 at Rautatientori");
    await page.close();
  }
} finally {
  await browser.close();
  await site.close();
}
