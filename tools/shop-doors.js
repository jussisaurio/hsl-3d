// The doors that the façade shader draws along the Christmas streets. Their
// bay depends on the photographs, which only the browser decodes.
//   node tools/shop-doors.js http://localhost:5173 > christmas-doors.json
import { chromium } from "playwright";
const base = process.argv[2] ?? "http://localhost:5173";
const browser = await chromium.launch({ channel: "chrome", args: ["--ignore-gpu-blocklist"] });
const doors = new Map();
const views = [[190, 610], [330, 603], [460, 596], [590, 591]];
for (const [x, z] of views) {
  const page = await browser.newPage({ viewport: { width: 640, height: 360 } });
  await page.route(/digitraffic/, (route) => route.abort());
  await page.routeWebSocket(/digitraffic/, () => {});
  await page.route(/\/places\.js/, async (route) => {
    const response = await route.fetch(), view = { id: "doors", name: "", x, z, distance: 24, yaw: 1.5, pitch: 0.2, aim: 2 };
    const body = (await response.text()).replace("export function preset(", `export function preset(){return ${JSON.stringify(view)}}\nfunction unused(`);
    await route.fulfill({ response, body });
  });
  await page.route(/\/wall-props\.js/, async (route) => {
    const response = await route.fetch(), body = await response.text();
    const marked = body.replace(/a \+= ox;\s*b \+= oz;/, "$&if (width === 1.2) (globalThis.shopDoors ??= []).push([a, b, nx, nz]);");
    if (marked === body) throw Error("wall-props.js has changed");
    await route.fulfill({ response, body: marked });
  });
  await page.goto(`${base}/?station=night&view=x`);
  await page.waitForTimeout(25000);
  for (const door of await page.evaluate(() => globalThis.shopDoors ?? [])) {
    const row = door.map((v, i) => Math.round(v * (i < 2 ? 100 : 1000)) / (i < 2 ? 100 : 1000));
    doors.set(row.slice(0, 2).map(Math.round).join(), row);
  }
  await page.close();
}
await browser.close();
console.log(JSON.stringify([...doors.values()].sort((a, b) => a[0] - b[0] || a[1] - b[1])).replaceAll("],", "],\n"));
