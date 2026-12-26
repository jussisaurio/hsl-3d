import { computeOn } from "../gpu/compute.js";
import { makeEtc2 } from "../gpu/etc2.js";

// Finished pictures that nobody writes to again, one after the other, a step in each
// picture of the screen. They look the same before and after, so there is no hurry.
export function createSmallerPictures(renderer, { etc2 = makeEtc2(renderer.getContext(), computeOn(renderer)), next = requestAnimationFrame } = {}) {
  const waiting = new Set();
  let now, going = false;
  const onCard = (texture) => {
    const t = renderer.properties.get(texture).__webglTexture;
    return t?.gpu && t.levels > 1 && t.format === "rgba8unorm" ? t : null;
  };
  function step() {
    going = false;
    if (etc2.ready) {
      if (!now) {
        const [texture] = waiting, t = texture && onCard(texture);
        waiting.delete(texture);
        if (t) now = etc2.shrink(t);
      }
      if (now?.next().done) now = null;
    }
    if (now || waiting.size) wake();
  }
  function wake() { if (!going) { going = true; next(step); } }
  return (texture) => {
    if (!etc2) return;
    const add = () => { waiting.add(texture); wake(); }, { onUpdate } = texture;
    texture.addEventListener("dispose", () => waiting.delete(texture));
    // Three.js sends some only when they are first seen, the picture of the day at night
    // perhaps never. Its smaller levels are made before it says so.
    if (onCard(texture)) add();
    else texture.onUpdate = (sent) => { onUpdate?.(sent); add(); };
  };
}
