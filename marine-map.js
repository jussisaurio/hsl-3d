// Fixed 3 km AIS catchment plus room to see across the water. Use a
// wider exit radius and a grace period for zooms, turns and short trips.
export function marineMap(
  scene,
  camera,
  project,
  wake,
  load = () => import("./harbour-layer.js"),
) {
  const [cx, cz] = project(60.16, 24.96);
  let layer,
    pending,
    wanted,
    disabled = false,
    releaseAt = Infinity,
    retry = 0;
  function dismiss() {
    return layer?.dismiss?.();
  }
  function inspect(x, y, blocked, follow) {
    return layer?.inspect(camera, x, y, blocked, follow);
  }
  function enable(create) {
    dismiss();
    disabled = false;
    releaseAt = Infinity;
    layer ??= create(scene, project);
    layer.explicit = layer.panel = true;
    return layer;
  }
  function release() {
    layer?.dispose();
    layer = null;
    releaseAt = Infinity;
  }
  function off() {
    disabled = true;
    release();
  }
  function update(now, vehicles, online, regional, x, z) {
    if (disabled) return;
    const d2 = (x - cx) ** 2 + (z - cz) ** 2;
    const near = !regional && d2 < (layer ? 7200 ** 2 : 4700 ** 2);
    wanted = near && online;
    if (!layer) {
      if (!near || !online || pending || now < retry || now < 6000) return;
      pending = load()
        .then(({ harbourLayer }) => {
          if (wanted && !disabled && !layer)
            layer = harbourLayer(scene, project);
          wake();
        })
        .catch(() => {
          retry = performance.now() + 60000;
        })
        .finally(() => {
          pending = null;
        });
      return;
    }
    if (layer.panel || (near && (online || layer.explicit)))
      releaseAt = Infinity;
    else if (releaseAt === Infinity) releaseAt = now + 30000;
    else if (now >= releaseAt) return release();
    if (regional) dismiss();
    else layer.update(camera, vehicles);
  }
  return { enable, off, update, inspect, dismiss, get ferry() { return layer?.ferry; } };
}
