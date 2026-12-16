// The gesture gates need real 60 Hz callbacks. Measure a blank tab first so
// a host refresh cap cannot masquerade as an app regression or a pass.
import assert from "node:assert/strict";
import { chromium } from "playwright";

const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage();
  const result = await page.evaluate(async () => {
    const times = [];
    for (let i = 0; i <= 65; i++)
      times.push(await new Promise(requestAnimationFrame));
    const steps = times.slice(6).map((t, i) => t - times[i + 5]);
    const median = steps.sort((a, b) => a - b)[30];
    return {
      visible: document.visibilityState,
      medianMs: +median.toFixed(2),
      hz: Math.round(60000 / (times[65] - times[5])),
    };
  });
  console.log("Blank Chrome tab", result);
  assert.equal(result.visible, "visible");
  assert(
    result.medianMs <= 17.2 && result.hz >= 57,
    "Host cannot supply the 60 Hz test cadence on a blank tab. Check display refresh and power saving before benchmarking.",
  );
} finally {
  await browser.close();
}
