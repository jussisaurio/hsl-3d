// Metal builds one pipeline for every program, vertex layout and way of
// blending. The first draw does so and holds up the driver meanwhile.
export const kindOf = (program, { transparent, blending, blendSrc, blendDst, blendSrcAlpha, blendDstAlpha, alphaToCoverage, colorWrite }, geometry) =>
  [program.id, transparent, blending, blendSrc, blendDst, blendSrcAlpha, blendDstAlpha, alphaToCoverage, colorWrite, layoutOf(geometry)].join();
// Those that have been drawn, whoever did it, and those drawn into an image
// without multisampling, see moving-layer.js.
export const drawnKinds = new Set(), flatKinds = new Set();
const layouts = new WeakMap();
export function layoutOf(geometry) {
  let layout = layouts.get(geometry);
  if (layout !== undefined) return layout;
  layout = "";
  for (const name in geometry.attributes) {
    const a = geometry.attributes[name], buffer = a.isInterleavedBufferAttribute ? a.data : a;
    layout += `;${name},${a.itemSize},${a.normalized},${buffer.array?.BYTES_PER_ELEMENT},${buffer.stride ?? 0},${a.offset ?? 0}`;
  }
  layouts.set(geometry, layout);
  return layout;
}

// Whether the driver has yet to build something for it.
export function unbuilt(object, program, kinds, ways) {
  let found = false;
  const look = () => { found ||= !kinds.has(kindOf(program, object.material, object.geometry)); };
  look();
  ways?.(object.material, look);
  return found;
}
// One triangle for every pipeline that an object will need. `targets` pairs an
// image with the kinds drawn into such a one, and `ways` draws again with the
// other blending that the city uses (see optics.js). Tells how many were new.
// Where somebody looks on, `most` is one and the caller comes back until none is.
export function drawAhead(renderer, object, program, camera, targets, ways, most = Infinity) {
  let drawn = 0;
  const draw = () => {
    for (const [target, kinds] of targets) {
      const kind = kindOf(program, object.material, object.geometry);
      if (drawn >= most || kinds.has(kind)) continue;
      kinds.add(kind);
      drawOne(renderer, object, camera, target);
      drawn++;
    }
  };
  draw();
  ways?.(object.material, draw);
  return drawn;
}
function noop() {}
export function drawOne(renderer, object, camera, target) {
  const { geometry } = object, { start, count } = geometry.drawRange;
  const saved = {}, set = { visible: true, frustumCulled: false, children: [], onBeforeRender: noop, onAfterRender: noop };
  if (object.isInstancedMesh) set.count = 1;
  for (const key in set) saved[key] = Object.hasOwn(object, key) ? object[key] : undefined;
  const mask = object.layers.mask, instances = geometry.instanceCount, clear = renderer.autoClear;
  const previous = renderer.getRenderTarget();
  try {
    Object.assign(object, set);
    object.layers.mask = camera.layers.mask;
    geometry.setDrawRange(0, 3);
    if (geometry.isInstancedBufferGeometry) geometry.instanceCount = 1;
    renderer.autoClear = false;
    renderer.setRenderTarget(target);
    renderer.ahead = true;
    renderer.render(object, camera);
  } finally {
    renderer.ahead = false;
    renderer.setRenderTarget(previous);
    renderer.autoClear = clear;
    if (geometry.isInstancedBufferGeometry) geometry.instanceCount = instances;
    geometry.setDrawRange(start, count);
    object.layers.mask = mask;
    for (const key in set)
      if (saved[key] === undefined) delete object[key];
      else object[key] = saved[key];
  }
}
