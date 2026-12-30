import { regionSpan, regionZoom } from "../domain/region-grid.js";
import { limits, unproject } from "../domain/grid.js";

// A hidden map need only link programs and seed MapLibre's parent tile cache.
// At z11 each tile covers 512 CSS pixels. Fit the unrotated preview inside
// the bundled rectangle even at its edges and on very large displays.
export function warmOverview(container, x, z) {
  const size = 768;
  container.style.maxWidth = container.style.maxHeight = size + "px";
  const pad = (size / 2 + 1) * regionSpan / 512;
  const [west, east, north, south] = limits;
  const inside = (p, lo, hi) => Math.max(lo + pad, Math.min(hi - pad, p));
  const [lat, lon] = unproject(
    inside(x, west, east),
    inside(z, north, south),
  );
  return { center: [lon, lat], zoom: regionZoom };
}

// Leave the city canvas underneath until the first vector tile paints.
// A style, route overlay or failed request alone isn't a base map.
export function showWhenPainted(container, map) {
  container.style.opacity = "0";
  function arrived({ sourceId, tile }) {
    if (sourceId !== "region" || tile?.state !== "loaded") return;
    map.off("sourcedata", arrived);
    map.once("render", () => { container.style.opacity = ""; });
  }
  map.on("sourcedata", arrived);
}
