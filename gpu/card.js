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
//   giveUp    nothing helped. The page has to start over
const waits = [0, 500, 2000, 5000], quick = 20000;
export function keepCard({ canvas, context, device, again, giveUp, page = globalThis.document, now = () => performance.now(), sleep = (ms) => new Promise((done) => setTimeout(done, ms)) }) {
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
