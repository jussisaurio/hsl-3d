const sheer = new WeakSet(); // whose alpha somebody reads

// Finished pictures that nobody writes to again, made smaller on the card one after the
// other, a step in each picture of the screen. They look the same before and after, so
// there is no hurry: a hand on the map comes first, also in the middle of one.
export function createSmallerPictures(renderer, { blocks, busy = () => false, next = requestAnimationFrame }) {
  const waiting = new Set(), context = renderer.getContext();
  let now, going = false;
  const onCard = (texture) => {
    const t = renderer.properties.get(texture).__webglTexture;
    return t?.gpu && t.levels > 1 && t.format === "rgba8unorm" ? t : null;
  };
  function step() {
    going = false;
    if (blocks.ready && !busy()) {
      if (!now) {
        const [texture] = waiting, t = texture && onCard(texture);
        waiting.delete(texture);
        if (t) now = blocks.shrink(t);
      }
      if (now?.next().done) now = null;
    }
    context.large = waiting.size + !!now;
    if (context.large) wake();
  }
  function wake() { if (!going) { going = true; next(step); } }
  return {
    add(texture) { if (onCard(texture) && (blocks.alpha || !sheer.has(texture))) { waiting.add(texture); context.large = waiting.size + !!now; wake(); } },
    leave(texture) { waiting.delete(texture); },
  };
}

// Pictures may be named before there is a card, and are sent when they are first seen, the
// picture of the day at night perhaps never.
const named = new WeakSet(), early = new Set();
let work;
const add = (texture) => work ? work.add(texture) : early.add(texture);
// `alpha`: somebody reads it, so only a format that keeps it will do.
export function makeSmaller(texture, alpha = false) {
  if (named.has(texture)) return;
  named.add(texture);
  if (alpha) sheer.add(texture);
  const { onUpdate } = texture;
  // Three.js has made the smaller levels when it says so.
  texture.onUpdate = (sent) => { onUpdate?.(sent); add(texture); };
  texture.addEventListener("dispose", () => { work?.leave(texture); early.delete(texture); });
  add(texture);
}

// `busy` says that a hand or a flight moves the map.
export async function startSmallerPictures(renderer, busy) {
  const [{ computeOn }, { makeBlocks }] = await Promise.all([import("../gpu/compute.js"), import("../gpu/blocks.js")]);
  const blocks = makeBlocks(renderer.getContext(), computeOn(renderer));
  // A card without either format keeps its pictures as they are.
  if (!blocks) return;
  work = createSmallerPictures(renderer, { blocks, busy });
  for (const texture of early) work.add(texture);
  early.clear();
}
