// The overlay and camera use CSS pixels. Only the city drawing buffer
// follows adaptive quality. Browser chrome can move the origin independently.
const densityLimit = 1.6;
const cityPixels = { compact: 1350000, desktop: 1950000 };
// The desktop collects its drawings in an image as fine as the screen.
const screenLimit = 2, screenPixels = 5200000;

export function mountMapViewport({
  host = window,
  root,
  renderer,
  camera,
  context,
  compact,
  initialQuality,
  wake,
}) {
  const visual = host.visualViewport;
  const maxPixels = compact ? cityPixels.compact : cityPixels.desktop;
  const canvas = context.canvas;
  let width, height, density, left, top, resolution;
  let quality = initialQuality;
  const lifetime = new AbortController();
  const { signal } = lifetime;

  function sizeCity() {
    // The first step down gives up the finer image, the next ones pixels of
    // the drawing.
    const share = compact ? quality : Math.min(1, quality + 0.08);
    const scale = share * Math.min(density, Math.sqrt(maxPixels / (width * height)));
    let shown = scale;
    if (!compact && quality >= 1) shown = Math.max(scale,
      Math.min(host.devicePixelRatio || 1, screenLimit, Math.sqrt(screenPixels / (width * height))));
    renderer.sceneShare = scale / shown;
    renderer.setDrawingBufferSize(width, height, shown);
  }

  function sync() {
    if (signal.aborted) return;
    // A hidden page can briefly report zero during a tab or screen change.
    // Only bootstrap from layout dimensions when no valid view exists yet.
    let w = Math.round(visual?.width ?? host.innerWidth);
    let h = Math.round(visual?.height ?? host.innerHeight);
    if (!(w > 0 && h > 0)) {
      if (width !== undefined) return;
      w = Math.max(1, host.innerWidth || 1);
      h = Math.max(1, host.innerHeight || 1);
    }
    const x = visual?.offsetLeft || 0;
    const y = visual?.offsetTop || 0;
    if (x !== left || y !== top) {
      left = x;
      top = y;
      root.style.left = left + "px";
      root.style.top = top + "px";
    }

    const ratio = Math.min(host.devicePixelRatio || 1, densityLimit);
    const mounted = width !== undefined;
    const resized = w !== width || h !== height;
    if (!resized && ratio === density) return;
    width = w;
    height = h;
    density = ratio;
    if (resized) {
      for (const element of [root, renderer.domElement, canvas]) {
        element.style.width = width + "px";
        element.style.height = height + "px";
      }
      camera.clearViewOffset();
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    }
    sizeCity();
    canvas.width = Math.floor(width * density);
    canvas.height = Math.floor(height * density);
    context.setTransform(density, 0, 0, density, 0, 0);
    if (mounted) wake();
  }

  // Moving between displays may leave both CSS dimensions unchanged.
  function watchResolution() {
    resolution?.removeEventListener("change", watchResolution);
    resolution = host.matchMedia(`(resolution: ${host.devicePixelRatio}dppx)`);
    resolution.addEventListener("change", watchResolution);
    sync();
  }
  for (const name of ["resize", "pageshow", "focus"])
    host.addEventListener(name, sync, { signal });
  for (const name of ["resize", "scroll"])
    visual?.addEventListener(name, sync, { signal });
  watchResolution();

  return {
    sync,
    dispose() {
      lifetime.abort();
      resolution.removeEventListener("change", watchResolution);
    },
    setQuality(next) {
      if (quality === next || signal.aborted) return;
      quality = next;
      if (width) sizeCity();
    },
    get quality() {
      return quality;
    },
    get width() {
      return width;
    },
    get height() {
      return height;
    },
    get left() {
      return left;
    },
    get top() {
      return top;
    },
    get fov() {
      return camera.fov;
    },
    get shiftX() {
      return camera.view?.enabled ? camera.view.offsetX : 0;
    },
    get shiftY() {
      return camera.view?.enabled ? camera.view.offsetY : 0;
    },
    localX(event) {
      return event.clientX - left;
    },
    localY(event) {
      return event.clientY - top;
    },
    ndcX(event) {
      return (2 * (event.clientX - left)) / width - 1;
    },
    ndcY(event) {
      return 1 - (2 * (event.clientY - top)) / height;
    },
  };
}
