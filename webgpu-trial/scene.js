// A drawing taken by capture.js, ready for either side.
const formats = {
  0x8058: ["rgba8", 4, 1], 0x8051: ["rgba8", 4, 1], 0x822b: ["rg8", 2, 1], 0x8229: ["r8", 1, 1], 0x8c43: ["srgb8", 4, 1],
  0x8814: ["rgba32f", 4, 4], 0x881a: ["rgba16f", 4, 2], 0x822d: ["r16f", 1, 2], 0x822f: ["rg16f", 2, 2], 0x822e: ["r32f", 1, 4], 0x8230: ["rg32f", 2, 4],
  0x8057: ["rgba8", 4, 1], 0x1908: ["rgba8", 4, 1], 0x1907: ["rgba8", 4, 1], 0x8227: ["rg8", 2, 1], 0x1903: ["r8", 1, 1],
  0x81a5: ["depth", 1, 2],
};
const f = new Float32Array(1), u = new Uint32Array(f.buffer);
function half(v) {
  f[0] = v;
  const b = u[0], sign = (b >> 16) & 0x8000, e = ((b >> 23) & 255) - 112, m = b & 0x7fffff;
  if (e >= 31) return sign | (((b >> 23) & 255) === 255 && m ? 0x7e00 : 0x7c00);
  if (e <= 0) return e < -10 ? sign : sign | ((((m | 0x800000) >> (13 - e)) + 1) >> 1);
  return Math.min(sign | 0x7bff, sign | ((((e << 10) | (m >> 13))) + ((m >> 12) & 1)));
}
// What the driver gave as four numbers a pixel goes back to the shape it had.
function pack(source, channels, size, as) {
  if (as === "depth") return Uint16Array.from(new Float32Array(source), (d) => Math.round(d * 65535)).buffer;
  const from = as === "float" ? new Float32Array(source) : new Uint8Array(source), n = from.length / 4;
  if (channels === 4 && size !== 2) return source;
  const to = size === 1 ? new Uint8Array(n * channels) : size === 2 ? new Uint16Array(n * channels) : new Float32Array(n * channels);
  for (let i = 0; i < n; i++) for (let c = 0; c < channels; c++) to[i * channels + c] = size === 2 ? half(from[i * 4 + c]) : from[i * 4 + c];
  return to.buffer;
}
export async function loadScene(folder) {
  const scene = await (await fetch(folder + "/scene.json")).json(), bin = async (name) => (await fetch(`${folder}/${name}.bin`)).arrayBuffer();
  await Promise.all(scene.buffers.map(async (size, i) => { if (size !== null && size !== undefined) scene.buffers[i] = await bin("b" + i); }));
  for (const [i, t] of scene.textures.entries()) {
    if (!t || t.missing) continue;
    t.levels = Math.floor(t.levels);
    const all = await bin("t" + i), [kind, channels, size] = formats[t.format] ?? (() => { throw Error("Texture format 0x" + t.format.toString(16)); })();
    let at = 0;
    Object.assign(t, { kind, channels, texel: channels * size, parts: t.sizes.map((bytes) => { const part = all.slice(at, at + bytes); at += bytes; return pack(part, channels, size, t.as); }) });
  }
  // The picture itself: the part of the target that the camera uses.
  scene.width = Math.max(...scene.draws.map((d) => d.viewport[2]));
  scene.height = Math.max(...scene.draws.map((d) => d.viewport[3]));
  for (const p of scene.programs) p.kind = p.fragment.includes("vec3 facade(") ? "walls" : /terrain|paving|soil/i.test(p.fragment) && p.fragment.length > 60000 ? "ground" : "other";
  return scene;
}
// Only these programs take part: "city" is walls and ground, "all" is everything.
export const choose = (scene, what) => scene.draws.filter((d) => d.mode === 4 && (what === "all" || (what === "city" ? scene.programs[d.program].kind !== "other" : scene.programs[d.program].kind === what)));
