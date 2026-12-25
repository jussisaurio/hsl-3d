// Which pass of the picture is this? For ?report and tools/pass-times.js. A pass has no
// name of its own on the card, so it goes by what it draws into. `plan` is
// { colours: [{ w, h, format, samples, level }], depth }, as passPlan() reads it.
const fixed = {
  "2048x2048 depth16unorm": "sun map", "1024x1024 depth16unorm": "sun map",
  "1024x1024 depth": "ship shadow", "512x512 depth": "ship shadow",
  "3456x768": "clouds", "1728x384": "clouds", "512x256 rgba16float": "sky for the sea",
  "480x288": "water mirror", "224x160": "water mirror", "640x384": "window mirror", "320x192": "window mirror",
  "256x256": "vehicle mirror", "96x96": "vehicle mirror",
};
export function passName({ colours, depth }) {
  const c = colours.find(Boolean), first = c ?? depth, size = `${first.w}x${first.h}`;
  if (first.level) return "smaller levels";
  if (colours.filter(Boolean).length > 1) return "survey";
  if (c?.format === "bgra8unorm") return "to the screen";
  if (c?.format === "rgb10a2unorm") return "collect";
  const known = fixed[`${size} ${depth?.format}`] ?? (depth && fixed[size + " depth"]) ?? fixed[`${size} ${c?.format}`] ?? fixed[size];
  if (known) return known;
  if (!c) return "depth";
  if (/^r(16float|gba16float)$|^r8/.test(c.format)) return "light field";
  if (depth) return c.samples > 1 ? "city" : "kept city";
  return "effects " + size;
}

const views = new WeakMap();
// Before the first texture is made. What a view shows is not to be read from it.
export function watchViews() {
  const { createView } = GPUTexture.prototype;
  GPUTexture.prototype.createView = function (how) {
    const view = createView.call(this, how);
    views.set(view, { texture: this, level: how?.baseMipLevel ?? 0 });
    return view;
  };
}
export function passPlan(wish) {
  const part = (a) => {
    const { texture: t, level } = views.get(a?.view) ?? {};
    return t && { w: Math.max(1, t.width >> level), h: Math.max(1, t.height >> level), format: t.format, samples: t.sampleCount, level };
  };
  return { colours: [...wish.colorAttachments].map(part), depth: part(wish.depthStencilAttachment) };
}
