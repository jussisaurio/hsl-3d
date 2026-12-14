import files from "./asset-index.js";
import { unpackTile } from "./tile-package.js";
import { meshSphere, roadMesh } from "./tile-bounds.js";
import { assetFetch as fetch } from "./asset-url.js";
import {signalVertices} from "./signal-geometry.js";
import { stationMeshes, stationExtras } from "./station-meshes.js";
import { bakeMarketLight } from "./market-light.js";
import { roadClearance } from "./road-clearance.js";
import { railCurves } from "./rail-curves.js";
import { approachWires } from "./railway-wires.js";
import {
  streetTrees,
  plantTrees,
  crownLight,
  lampCells,
} from "./tree-register.js";
import { stationPaint, tracedCrossing, crossingRails } from "./station-paint.js";
import { markCrossings } from "./crossings.js";
import { footways } from "./footways.js";
import { catenaryData } from "./catenary.worker.js";
import { municipal } from "./municipal.worker.js";
import { localHeight, terrainNormals } from "./surface.js";
import { stationTracks } from "./station.js";

import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { extrude } from "./buildings.js";
export const size = 1216;

function paint(layers, n, grove, lamps, day = false, lawn) {
  const canvas = new OffscreenCanvas(n, n),
    c = canvas.getContext("2d");
  let seed = 123;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  c.scale(n / 1216, n / 1216);
  c.fillStyle = day ? "#bdbab1" : "#283146";
  c.fillRect(0, 0, 1216, 1216);
  function paths(key, fn) {
    let l = layers[key];
    for (let i = 0; i < l?.length; i++) {
      let f = l.feature(i),
        p = new Path2D(),
        a = f.loadGeometry();
      for (let ring of a) {
        for (let [j, v] of ring.entries()) {
          v.x *= 1216 / f.extent;
          v.y *= 1216 / f.extent;
          p[j ? "lineTo" : "moveTo"](v.x, v.y);
        }
      }
      fn(p, f.properties, a, f.type);
    }
  }
  function stroke(p, w, color) {
    c.strokeStyle = color;
    c.lineWidth = w;
    c.stroke(p);
  }
  function fill(p, color) {
    c.fillStyle = color;
    c.fill(p, "evenodd");
  }
  if (day)
    paths("landuse", (p, s) => {
      const color = {
        industrial: "#adaead",
        residential: "#c4c0b7",
        commercial: "#c6bbb1",
        cemetery: "#95b374",
        pitch: "#88ab6b",
        retail: "#cbc2b6",
      }[s.class];
      if (color) fill(p, color);
    });
  paths("landcover", (p, s, rings) => {
    if (day) {
      fill(p, s.class === "grass" ? "#a5bd78" : "#729559");
      return;
    }
    fill(p, s.class == "grass" ? "#193733" : "#112d2b");
    let x = 1216,
      y = 1216,
      w = 0,
      h = 0;
    for (const ring of rings)
      for (const v of ring) {
        x = Math.min(x, v.x);
        y = Math.min(y, v.y);
        w = Math.max(w, v.x);
        h = Math.max(h, v.y);
      }
    x = Math.max(x, 0);
    y = Math.max(y, 0);
    w = Math.min(w, 1216);
    h = Math.min(h, 1216);
    for (let i = 0; i < ((w - x) * (h - y)) / 120; i++) {
      let u = x + rand() * (w - x),
        v = y + rand() * (h - y);
      if (!c.isPointInPath(p, (u * n) / 1216, (v * n) / 1216)) continue;
      if (
        u > 0 &&
        v > 0 &&
        u < 1216 &&
        v < 1216 &&
        rand() < (s.class === "grass" ? 0.19 : 0.62)
      )
        grove.push(Math.round(u), Math.round(v));
      let r = 2 + rand() * 4,
        g = c.createRadialGradient(u - 1, v - 1, 0, u, v, r);
      g.addColorStop(0, "#2f5047");
      g.addColorStop(0.7, "#102926");
      g.addColorStop(1, "#0c1820aa");
      c.fillStyle = g;
      c.fillRect(u - r, v - r, 2 * r, 2 * r);
    }
  });
  paths("water", (p) => {
    stroke(p, 1.15, day ? "#7a786e" : "#1c2835");
    fill(p, day ? "#4786a3" : "#081e38");
  });
  paths("transportation", (p, s, a, t) => {
    if (s.class === "pier") stroke(p, 2.1, day ? "#897f70" : "#283143");
  });
  c.lineJoin = c.lineCap = "round";
  let roads = [];
  paths("transportation", (p, s, a, t) => {
    if (s.brunnel === "tunnel" || s.class === "ferry") return;
    let w = {
      motorway: 14,
      trunk: 13,
      primary: 12,
      secondary: 10,
      tertiary: 9,
      minor: 7,
      service: 4,
      path: 2,
      rail: 3,
      transit: 2,
    }[s.class];
    if (w) roads.push({ p, w, a });
  });
  if (day) {
    for (const { p, w } of roads) if (w > 5) stroke(p, w + 5, "#dbd7ca");
    for (const { p, w } of roads) {
      stroke(
        p,
        w,
        w === 3
          ? "#726960"
          : w === 2
            ? "#dfd4bd"
            : w === 4
              ? "#aaa69e"
              : "#808486",
      );
      if (w === 3) stroke(p, 0.75, "#d4cfc5");
      if (w > 7) {
        c.setLineDash([4, 5]);
        stroke(p, 0.45, "#faf5dc");
        c.setLineDash([]);
      }
    }
    // A one-bit coarse admission mask. The vertex shader checks exact
    // colour at each blade so neighbouring roads and paths stay clear.
    const pixels = c.getImageData(0, 0, n, n).data;
    for (let i = 0; i < n * n; i++) {
      const v = i * 4;
      if (pixels[v + 1] - Math.max(pixels[v], pixels[v + 2]) < 19) continue;
      for (let j = i - n; j <= i + n; j += n) {
        lawn[j >> 3] |= 1 << (j & 7);
        lawn[(j + 1) >> 3] |= 1 << ((j + 1) & 7);
        lawn[(j - 1) >> 3] |= 1 << ((j - 1) & 7);
      }
    }
    // Project roof outlines along the same sun vector used by the wall shader.
    // Paint into a mask first so overlapping buildings cast a single shadow.
    const mask = new OffscreenCanvas(n, n),
      ink = mask.getContext("2d");
    ink.scale(n / 1216, n / 1216);
    ink.fillStyle = "#1d3046";
    for (let i = 0; i < grove.length; i += 5) {
      const r = grove[i + 2],
        h = grove[i + 3];
      ink.strokeStyle = ink.fillStyle;
      ink.lineWidth = 0.25;
      ink.beginPath();
      ink.moveTo(grove[i], grove[i + 1]);
      ink.lineTo(grove[i] - 0.82 * h, grove[i + 1] - 0.616 * h);
      ink.stroke();
      ink.beginPath();
      ink.ellipse(
        grove[i] - h * 0.82,
        grove[i + 1] - h * 0.616,
        Math.hypot(r, 0.63 * h),
        r,
        0.62,
        0,
        Math.PI * 2,
      );
      ink.fill();
    }
    ink.strokeStyle = ink.fillStyle;
    ink.lineWidth = 0.21;
    ink.beginPath();
    for (let i = 0; i < lamps.length; i += 3) {
      const x = lamps[i],
        y = lamps[i + 1],
        angle = lamps[i + 2] / 100;
      ink.moveTo(x, y);
      ink.lineTo(x - 5.12, y - 3.84);
      ink.lineTo(
        x - 5.12 + Math.cos(angle) * 1.3,
        y - 3.84 - Math.sin(angle) * 1.3,
      );
    }
    ink.stroke();
    paths("building", (p, s, rings) => {
      if (s.hide_3d) return;
      const height = s.render_height || 9;
      const dx = -0.72 * height,
        dy = -0.54 * height;
      ink.save();
      ink.translate(dx, dy);
      ink.fill(p, "evenodd");
      ink.restore();
      for (const ring of rings) {
        for (let i = 1; i < ring.length; i++) {
          const a = ring[i - 1],
            b = ring[i];
          ink.beginPath();
          ink.moveTo(a.x, a.y);
          ink.lineTo(b.x, b.y);
          ink.lineTo(b.x + dx, b.y + dy);
          ink.lineTo(a.x + dx, a.y + dy);
          ink.fill();
        }
      }
      stroke(p, 3, "#252b3438");
    });
    c.resetTransform();
    c.globalAlpha = 0.43;
    c.drawImage(mask, 0, 0);
    return createImageBitmap(canvas, { imageOrientation: "flipY" });
  }
  for (let { p, w } of roads)
    if (w > 5) {
      stroke(p, w + 26, "#ff994514");
      stroke(p, w + 10, "#ffac551c");
      stroke(p, w + 2, "#bd855da0");
    }
  for (let { p, w } of roads) {
    stroke(
      p,
      w,
      w >= 9 ? "#674a41" : w > 5 ? "#483d3c" : w === 3 ? "#131a23" : "#434151",
    );
    if (w === 3) stroke(p, 1, "#ac9890");
    if (w > 7) {
      c.setLineDash([4, 5]);
      stroke(p, 0.75, "#ffd891");
      c.setLineDash([]);
    }
  }
  for (let { a, w } of roads)
    if (w > 5)
      for (let ring of a)
        for (let j = 1; j < ring.length; j++) {
          let { x, y } = ring[j - 1],
            dx = ring[j].x - x,
            dy = ring[j].y - y,
            d = Math.hypot(dx, dy);
          for (let k = 6; k < d; k += 22 + rand() * 16) {
            let u = x + (dx * k - dy * w * 0.45) / d,
              v = y + (dy * k + dx * w * 0.45) / d;
            if (u > 0 && v > 0 && u < 1216 && v < 1216)
              lamps.push(
                Math.round(u),
                Math.round(v),
                Math.round(Math.atan2(dx, dy) * 100),
              );
            let g = c.createRadialGradient(u, v, 0, u, v, 10);
            g.addColorStop(0, "#ffffbe");
            g.addColorStop(0.12, "#ffc05fb5");
            g.addColorStop(1, "#ff851100");
            c.fillStyle = g;
            c.fillRect(u - 13, v - 13, 26, 26);
            c.fillStyle = "#fff5cb";
            c.fillRect(u - 1, v - 1, 2, 2);
          }
        }
  paths("building", (p, s) => {
    if (!s.render_min_height) {
      c.save();
      for (let j = 1; j <= 4; j++) {
        c.translate(1.3, 1.1);
        stroke(p, j * 2.7, "#02061124");
        fill(p, "#02061135");
      }
      c.restore();
      stroke(p, 4, "#080c1866");
    }
  });

  return createImageBitmap(canvas, { imageOrientation: "flipY" });
}
// Street-level strips preserve lane markings at zoom levels beyond the base map.
function roads(layer, lamps) {
  const rails = [],
    railway = [];
  // Render each surface in deterministic order over the depth-tested ground.
  // Continuous miter joins keep curves watertight, including the outer kerb.
  const surfaces = Array.from({ length: 10 }, () => []),
    segments = [];
  const widths = {
    motorway: 14,
    trunk: 13,
    primary: 12,
    secondary: 10,
    tertiary: 9,
    minor: 7,
    service: 4,
  };
  for (let i = 0; i < layer?.length; i++) {
    const f = layer.feature(i),
      p = f.properties;
    if (f.type !== 2 || p.brunnel === "tunnel") continue;
    const tram =
      p.class === "transit" &&
      (p.subclass === "tram" || p.subclass === "light_rail");
    const rail = p.class === "rail" || tram;
    const half = rail ? (tram ? 0.83 : 1.55) : widths[p.class] / 2;
    if (!half) continue;
    const k = size / f.extent;
    for (const ring of f.loadGeometry()) {
      const line = [];
      let length = 0;
      for (let j = 1; j < ring.length; j++) {
        const a = ring[j - 1],
          b = ring[j],
          x = a.x * k,
          y = a.y * k,
          dx = (b.x - a.x) * k,
          dy = (b.y - a.y) * k;
        const d = Math.hypot(dx, dy);
        if (d < 0.1) continue;
        const ux = dx / d,
          uy = dy / d;
        if (tram) rails.push(x, y, x + dx, y + dy);
        if (p.class === "rail" && p.subclass === "rail")
          railway.push(x, y, x + dx, y + dy);
        if (!rail) segments.push([x, y, ux, uy, d, half]);
        line.push({ x, y, ux, uy, d, length });
        length += d;
      }
      const surfaceLine = tram ? railCurves(line) : line;
      for (let j = 0; j < surfaceLine.length; j++) {
        const { x, y, ux, uy, d, length } = surfaceLine[j];
        function join(other) {
          if (!other) return [-uy, ux];
          const denom = Math.max(0.55, 1 + other.ux * ux + other.uy * uy);
          return [-(uy + other.uy) / denom, (ux + other.ux) / denom];
        }
        const start = join(surfaceLine[j - 1]),
          end = join(surfaceLine[j + 1]);
        function band(buffer, left, right, kind) {
          function vertex(t, side, m) {
            buffer.push(
              x + ux * t + m[0] * side,
              0.012,
              y + uy * t + m[1] * side,
              side,
              length + t,
              kind,
            );
          }
          vertex(0, left, start);
          vertex(d, left, end);
          vertex(d, right, end);
          vertex(d, right, end);
          vertex(0, right, start);
          vertex(0, left, start);
        }
        if (!rail && half >= 3.5 && half <= 6) {
          band(surfaces[0], -half - 1.95, -half, -half);
          band(surfaces[0], half, half + 1.95, -half);
        }
        band(surfaces[rail ? 9 : Math.ceil(half)], -half, half, half);
      }
    }
  }
  const road = new Float32Array(surfaces.reduce((n, a) => n + a.length, 0));
  let offset = 0;
  for (const a of surfaces) {
    road.set(a, offset);
    offset += a.length;
  }
  const occupied = roadClearance(segments, rails, railway);
  const curb = [];
  // Remove poles within a cross-street or another carriageway.
  for (let i = 0; i < lamps.length; i += 3) {
    const a = lamps[i + 2] / 100,
      x = lamps[i] - Math.cos(a) * 1.25,
      y = lamps[i + 1] + Math.sin(a) * 1.25;
    if (occupied(x, y)) continue;
    curb.push(x, y, a * 100);
  }
  return {
    road,
    occupied,
    curb,
    rails: new Float32Array(rails),
    railway: new Float32Array(railway),
  };
}

let canopyData, crossingData;
function loadCanopies() {
  return (canopyData ??= fetch("/canopies.json", {
    signal: AbortSignal.timeout(6000),
  })
    .then((r) => r.json())
    .catch(() => ({})));
}
// Fetch the ground alongside its survey sheets so it doesn't cost an
// extra network round trip after the slowest sheet has finished.
async function groundImage(key) {
  const response = await fetch("/low/" + key + ".webp", {
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw Error(response.status);
  return createImageBitmap(await response.blob(), {
    imageOrientation: "flipY",
    premultiplyAlpha: "none",
  });
}

self.onmessage = async ({ data: { key, local, url, grid, compact, opening } }) => {
  try {
    const packed = local && files?.[url]?.endsWith(".pack");
    const progress = opening ? () => self.postMessage({ openingProgress: true }) : undefined;
    const [bytes,city,canopies,register,crossings,streetProps,ground] = await Promise.all([
      fetch(url, { signal: AbortSignal.timeout(12000) }).then(async response => {
        if (!response.ok) throw Error(response.status);
        const vector = await response.arrayBuffer();
        progress?.();
        return vector;
      }),
      local ? municipal(key, compact, progress) : null,
      packed ? null : loadCanopies(),
      packed ? null : streetTrees(key),
      packed ? null : (crossingData ??= fetch("/crossings.json", {
        signal: AbortSignal.timeout(6000),
      }).then(r=>r.json()).catch(()=>({}))),
      local && !packed ? fetch("/props/" + key + ".json").then(r=>r.json()) : null,
      local ? groundImage(key) : null,
    ]);
    if (opening) self.postMessage({ openingDownloaded: true });
    const { vector, props, trees } = packed ? unpackTile(bytes) :
      { vector: new Uint8Array(bytes), props: streetProps, trees: register };
    const canopy = packed ? props.canopies : canopies[key];
    const points = packed ? props.crossings : crossings[key];
    const layers = new VectorTile(new PbfReader(vector)).layers;
    const geometry = layers.building
      ? extrude(layers.building, key, grid, city?.mask, canopy)
      : {};
    const parts = city?.parts || [];
    const landmarks =
      city && key === "9327-4742"
        ? [city.mask[218 * 608 + 365], city.mask[181 * 608 + 95]]
        : null;
    const tracks =
      key === "9327-4742" ? stationTracks(layers.transportation, size) : null;
    let grove = [],
      lamps = [],
      bitmap = ground;
    if (local) {

      grove = props.grove;
      lamps = props.lamps;
    } else bitmap = await paint(layers, 768, grove, lamps);
    const transfer = geometry.xyz
      ? [
          geometry.xyz.buffer,
          geometry.uv.buffer,
          geometry.styles.buffer,
          geometry.heights.buffer,
          geometry.horizon.buffer,
          geometry.normals.buffer,
        ]
      : [];
    const {
      road: raw,
      occupied,
      curb,
      rails,
      railway,
    } = roads(layers.transportation, lamps);
    const walks = footways(layers.transportation, key, geometry.heights);
    const wires = approachWires(
      key,
      railway,
      grid,
      catenaryData(raw, grid, geometry.heights, curb),
    );
    transfer.push(railway.buffer, rails.buffer, walks.buffer, wires.buffer);
    let marked = markCrossings(raw, key === "9327-4742"
      ? points?.filter(point => !tracedCrossing(point))
      : points);
    if (key === "9327-4742") {
      const paint = stationPaint();
      const steel = crossingRails(raw);
      const combined = new Float32Array(marked.length + paint.length + steel.length);
      combined.set(marked);
      combined.set(paint, marked.length);
      combined.set(steel, marked.length + paint.length);
      marked = combined;
    }
    const {road, index: roadIndex, bounds: roadBounds, boxes: roadBoxes} = roadMesh(marked, grid);
    const streetMask = new Uint8Array((trees?.byteLength ?? 0) / 6);
    grove = plantTrees(trees, grove, geometry.heights, streetMask, occupied);
    const irradiance = crownLight(grove);
    const lightCells = lampCells(grove, curb);
    transfer.push(
      grove.buffer,
      streetMask.buffer,
      irradiance.buffer,
      lightCells.buffer,
    );
    const lawn = new Uint8Array((768 * 768) / 8);
    const sun = await paint(layers, 768, grove, curb, true, lawn);
    const poles = tracks ? signalVertices((x,z)=>localHeight(grid,x,z)) : null;
    if(poles)transfer.push(poles.buffer);
    const station = tracks && landmarks ? stationMeshes(tracks, grid, transfer) : null;
    const extras = station && stationExtras(tracks,grid,transfer);
    const marketLight = key === "9327-4742" ? bakeMarketLight() : null;
    if (marketLight) transfer.push(marketLight.buffer);
    const groundNormals = terrainNormals(grid);
    transfer.push(lawn.buffer, groundNormals.buffer);
    for (const part of parts)
      transfer.push(part.indices.buffer, part.vertices.buffer, part.normals.buffer, part.boxes.buffer, part.bitmap);
    // Transfer the lamp coordinates without cloning JS arrays. Camera
    // clearance only needs the footprints of upright posts.
    const lampPoints = new Float64Array(curb);
    const posts = [];
    for (let i = 0; i < curb.length; i += 3) posts.push(curb[i], curb[i + 1]);
    for (let i = 0; i < wires.length; i += 8)
      if (wires[i + 7] === 1 && wires[i + 4] - wires[i + 1] > 3)
        posts.push(wires[i], wires[i + 2]);
    const footprints = new Float32Array(posts);
    transfer.push(road.buffer, roadIndex.buffer, roadBoxes.buffer, sun, lampPoints.buffer, footprints.buffer);
    if (bitmap) transfer.push(bitmap);
    self.postMessage(
      {
        key,
        ...geometry,
        buildingBounds: meshSphere(geometry.xyz,3),
        roadIndex, roadBounds, roadBoxes, groundNormals,
        tracks,
        station, extras,
        poles,
        grove,
        irradiance,
        lightCells,
        marketLight,
        lawn,
        streetMask,
        lamps: lampPoints,
        posts: footprints,
        road,
        walks,
        wires,
        railway,
        rails,
        bitmap,
        sun,
        parts,
        landmarks,
      },
      transfer,
    );
  } catch (error) {
    self.postMessage({ key, error: String(error) });
  }
};
