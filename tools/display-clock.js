// Distinguish application stalls from a browser already limited to 30 Hz.
// No overrides or synthetic frames. A failure leaves every release gate intact.
import { chromium } from "playwright";

const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage();
  const stats = await page.evaluate(async () => {
    const times = [];
    for (let i = 0; i < 61; i++)
      times.push(await new Promise(requestAnimationFrame));
    const intervals = times.slice(1).map((t, i) => t - times[i]);
    intervals.sort((a, b) => a - b);
    return {
      median: intervals[30],
      fps: Math.round(60000 / (times[60] - times[0])),
      visibility: document.visibilityState,
    };
  });
  console.log("Blank Chrome tab", stats);
  if (stats.median > 20 || stats.visibility !== "visible")
    throw Error("60 Hz timing unavailable before app startup. Check display refresh, power and browser energy settings.");
} finally {
  await browser.close();
}
