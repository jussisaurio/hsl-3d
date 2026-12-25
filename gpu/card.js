// The graphics card: ask for it, and get it back when the system took it away.

// The default device is all the city needs. Every card with WebGPU has it, so
// no phone is left out by a limit. `wish` names features that are nice to have.
export class NoWebGPU extends Error {
  constructor(message, options) {
    super(message, options);
    this.name = "NoWebGPU";
  }
}

// The page has asked already, before it downloaded this file. An adapter
// gives a device only once.
let asked = globalThis.hslCard;
export async function openCard({ wish = [], gpu = globalThis.navigator?.gpu } = {}) {
  try {
    const first = asked;
    asked = null;
    const adapter = (await first) ?? (await gpu?.requestAdapter());
    if (!adapter) throw Error("No adapter");
    const device = await adapter.requestDevice({ requiredFeatures: wish.filter((name) => adapter.features.has(name)) });
    return { adapter, device };
  } catch (cause) {
    throw new NoWebGPU("This browser has no graphics card for WebGPU", { cause });
  }
}

// Phones take the card from a page in the background, drivers restart, laptops
// change cards. Three.js and our caches know that from WebGL: they hear two
// events and upload everything again from memory.
//   canvas    gets webglcontextlost and webglcontextrestored
//   context   adopt(device) forgets all that lived on the old one
//   again     opens a new device
//   intact    whether the pictures to upload are still there, see canvasProbe
//   giveUp    nothing helped. The page has to start over
const waits = [0, 500, 2000, 5000], quick = 20000;
export function keepCard({ canvas, context, device, again, giveUp, intact = () => true, page = globalThis.document, now = () => performance.now(), sleep = (ms) => new Promise((done) => setTimeout(done, ms)) }) {
  let last = -Infinity, ended = false;
  const tell = (name) => canvas.dispatchEvent(new Event(name, { cancelable: true }));
  const visible = () => !page?.hidden ? undefined : new Promise((done) => {
    page.addEventListener("visibilitychange", function seen() {
      if (page.hidden) return;
      page.removeEventListener("visibilitychange", seen);
      done();
    });
  });
  async function watch(device) {
    const { reason, message } = await device.lost;
    // We only destroy it ourselves when the page goes.
    if (ended || reason === "destroyed") return;
    console.warn("The graphics card is gone", message);
    tell("webglcontextlost");
    // What is lost again at once will be lost a third time.
    const hopeless = now() - last < quick;
    last = now();
    if (hopeless) return giveUp();
    for (const wait of waits) {
      await sleep(wait);
      // A page in the background would lose the new one as well.
      await visible();
      if (ended) return;
      let next;
      try { ({ device: next } = await again()); } catch { continue; }
      if (!intact()) return giveUp();
      context.adopt(next);
      watch(next);
      tell("webglcontextrestored");
      return;
    }
    giveUp();
  }
  watch(device);
  return { end() { ended = true; } };
}

// Boards, signs and paint are drawn on 2D canvases, and the browser keeps those
// on the graphics card too. When its whole graphics process ends they are blank
// afterwards, and the city would come back without its paint. Smaller ones than
// this are not kept there.
export function canvasProbe(page = globalThis.document) {
  const canvas = Object.assign(page.createElement("canvas"), { width: 256, height: 256 }), pen = canvas.getContext("2d");
  pen.fillStyle = "#fff";
  pen.fillRect(0, 0, 256, 256);
  return () => !pen.isContextLost?.() && pen.getImageData(128, 128, 1, 1).data[0] === 255;
}

// The page starts over at the same place, but not again and again.
const key = "hsl-lost", most = 2;
export function placeKept({ store = globalThis.sessionStorage, now = Date.now } = {}) {
  let last;
  try { last = JSON.parse(store.getItem(key)); store.removeItem(key); } catch {}
  if (!last || !(now() - last.at < 120000)) last = undefined;
  return {
    view: last?.view,
    // Returns false when it has not helped before.
    leave(view) {
      const again = last && now() - last.at < 120000;
      const times = again ? last.times + 1 : 1;
      if (times > most) return false;
      try { store.setItem(key, JSON.stringify({ view, times, at: now() })); } catch { return false; }
      return true;
    },
  };
}
