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
//   startOver    called once, when somebody looks at the page, with whether
//                somebody did when the card went
//   ours         whether we ended the device ourselves. The reason does not tell: when
//                Safari's graphics process dies, as on a phone without memory, it says
//                "destroyed" as well, and the city stood still for good

// The end of the card. Safari can throw at every call before it says so, or
// instead: "Unable to create texture", an InvalidStateError. An error in what we
// ask for is another one, and too large a texture throws nothing.
const ended = (device) => new Promise((done) => {
  device.lost.then(done);
  for (const name of ["createTexture", "createBuffer"]) {
    const make = device[name];
    if (make) device[name] = function (...rest) {
      try { return make.apply(device, rest); } catch (error) {
        if (error.name === "InvalidStateError") done({ reason: "threw", message: error.message });
        throw error;
      }
    };
  }
});
export async function whenLost({ canvas, device, startOver, ours = () => false, page = globalThis.document }) {
  const { reason, message } = await ended(device);
  if (ours()) return;
  const seen = !page.hidden;
  console.warn("The graphics card is gone", reason, message);
  // Three.js stops drawing.
  canvas.dispatchEvent(new Event("webglcontextlost", { cancelable: true }));
  // A page in the background would lose the next one as well.
  while (page.hidden) await new Promise((done) => page.addEventListener("visibilitychange", done, { once: true }));
  startOver(seen);
}

// Where the visitor was, for the next load of the page. A phone takes the card
// from a page in the background, which means nothing. Taken from a page that
// somebody looks at, it was most likely too much for the memory: a phone gets
// less from then on, also on its visits of the next day. And when it happens
// again and again, the page stops loading.
//   again    how often in a row the card went while somebody looked
//   less     whether this device gets a smaller city, see hslStart.less
const key = "hsl-lost", small = "hsl-less", most = 2, soon = 300000, old = 120000, day = 86400000;
export function placeKept({ store = globalThis.sessionStorage, long = globalThis.localStorage, phone = false, now = Date.now } = {}) {
  const read = (from, name) => { try { return JSON.parse(from.getItem(name)); } catch {} };
  const born = now();
  let last = read(store, key);
  try { store.removeItem(key); } catch {}
  if (!last || !(born - last.at < old)) last = undefined;
  const { view, again = 0 } = last ?? {};
  return {
    view, again, less: phone && born - read(long, small) < day,
    // Returns false when it has not helped before.
    leave(where = view, seen = true) {
      // A long good time in between begins the count anew.
      const count = (now() - born < soon ? again : 0) + (seen ? 1 : 0);
      if (count > most) return false;
      try {
        store.setItem(key, JSON.stringify({ view: where, again: count, at: now() }));
        if (seen && phone) long.setItem(small, now());
      } catch { return false; }
      return true;
    },
  };
}
