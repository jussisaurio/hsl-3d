import { Line2 } from "three/addons/lines/Line2.js";
import { drawOrder } from "./domain/draw-order.js";
import { LineGeometry } from "three/addons/lines/LineGeometry.js";
import { LineMaterial } from "three/addons/lines/LineMaterial.js";
import { surfaceAt } from "./terrain.js";

// Keep the casing and stripe behind occluders, even on a low approach.
// Subdivide long GTFS chords before draping them over the elevation grid.
export function routePoints(line, height = surfaceAt) {
  const positions = [];
  // Without a direction the route would climb onto the bridges above it.
  let dx = 0, dz = 0;
  function append(x, z) {
    positions.push(x, height(x, z, dx, dz, 4) + 0.18, z);
  }
  for (let i = 0; i < line.length; i++) {
    const [x, z] = line[i];
    const [a, b] = line[i ? i - 1 : 1] ?? line[0];
    const d = Math.hypot(x - a, z - b), n = Math.ceil(d / 3);
    if (d) {
      dx = (x - a) / d;
      dz = (z - b) / d;
    }
    if (!i) {
      append(x, z);
      continue;
    }
    for (let j = 1; j <= n; j++)
      append(a + ((x - a) * j) / n, b + ((z - b) * j) / n);
  }
  return positions;
}
export function installRoute(scene) {
  let previous, geometry;
  const lines = [6, 3].map((linewidth, i) => {
    const material = new LineMaterial({
      linewidth,
      color: 0x071832,
      transparent: true,
      opacity: i ? 0.86 : 0.61,
      depthWrite: false,
    });
    material.fragmentShader = material.fragmentShader.replace(
      "#include <colorspace_fragment>",
      "gl_FragColor=sRGBTransferOETF(gl_FragColor);",
    );
    const line = new Line2(new LineGeometry(), material);
    line.visible = false;
    line.renderOrder = i ? drawOrder.routeLine : drawOrder.routeEdge;
    scene.add(line);
    return line;
  });
  return (path, color, ratio) => {
    if (path !== previous) {
      if (geometry) geometry.dispose();
      previous = path;
      geometry = null;
      if (path) {
        const points = routePoints(path.line);
        if (points.length >= 6) {
          geometry = new LineGeometry().setPositions(points);
          lines[1].material.color.set(color);
        }
      }
      for (const line of lines) {
        line.visible = !!geometry;
        if (geometry) line.geometry = geometry;
      }
    }
    for (let i = 0; i < lines.length; i++)
      lines[i].material.linewidth = (i ? 3 : 6) * ratio;
  };
}
