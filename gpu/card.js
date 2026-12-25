// The graphics card: ask for it, and what to do when the system took it away.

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
// change cards. Then the page starts over at the same place. Going on in the same
// page was tried: whatever keeps a picture on the card has to notice, and what
// does not stays wrong without an error. The sea lost its reflections, and when
// the whole graphics process ended the 2D canvases with signs and paint were blank.
//   startOver    called once, when somebody looks at the page
//   ours         whether we ended the device ourselves. The reason does not tell: when
//                Safari's graphics process dies, as on a phone without memory, it says
//                "destroyed" as well, and the city stood still for good
export async function whenLost({ canvas, device, startOver, ours = () => false, page = globalThis.document }) {
  const { message } = await device.lost;
  if (ours()) return;
  console.warn("The graphics card is gone", message);
  // Three.js stops drawing.
  canvas.dispatchEvent(new Event("webglcontextlost", { cancelable: true }));
  // A page in the background would lose the next one as well.
  while (page.hidden) await new Promise((done) => page.addEventListener("visibilitychange", done, { once: true }));
  startOver();
}

// Where the visitor was, for the next load of the page. A card that goes away
// again within seconds does not come back for good by loading a third time.
const key = "hsl-lost", most = 2, quick = 20000, old = 120000;
export function placeKept({ store = globalThis.sessionStorage, now = Date.now } = {}) {
  let last;
  const born = now();
  try { last = JSON.parse(store.getItem(key)); store.removeItem(key); } catch {}
  const again = last?.again ?? 0;
  if (!last || !(born - last.at < old)) last = undefined;
  return {
    view: last?.view,
    // How often this visit had to start over, for ?report.
    again,
    // Returns false when it has not helped before.
    leave(view = last?.view) {
      const times = now() - born < quick ? (last?.times ?? 0) + 1 : 1;
      if (times > most) return false;
      try { store.setItem(key, JSON.stringify({ view, times, again: again + 1, at: now() })); } catch { return false; }
      return true;
    },
  };
}
