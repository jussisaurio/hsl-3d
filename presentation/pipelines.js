// Metal builds one pipeline for every program, vertex layout and way of
// blending. The first draw does so and holds up the driver meanwhile.
export const kindOf = (program, { transparent, blending, alphaToCoverage, colorWrite }, geometry) =>
  [program.id, transparent, blending, alphaToCoverage, colorWrite, layoutOf(geometry)].join();
// Those that have been drawn, whoever did it.
export const drawnKinds = new Set();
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
    renderer.render(object, camera);
  } finally {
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
