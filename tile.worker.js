import { kauppatori } from "./domain/kauppatori.js";
import { landmarkCoverage } from "./domain/landmarks.js";
import { tileImages } from "./infrastructure/tile-images.js";
import { tileSize as size, stationTile } from "./domain/grid.js";
import { packBuildings } from "./building-mesh.js";
import { surveyBounds } from "./survey-view.js";
import { tileLayers } from "./tile-layers.js";
import entrances from "./entrance-patch.json";
import files from "./asset-index.js";
import { unpackTile } from "./tile-package.js";
import { meshSphere, roadMesh } from "./tile-bounds.js";
import { assetFetch as fetch } from "./asset-url.js";
import {signalVertices} from "./signal-geometry.js";
import { stationMeshes, stationExtras } from "./station-meshes.js";
import { bakeMarketLight } from "./market-light.js";
import { roads, markedStrips } from "./road-strips.js";
import { approachWires } from "./railway-wires.js";
import {
  streetTrees,
  plantTrees,
  crownLight,
  lampCells,
} from "./tree-register.js";
import { footways } from "./footways.js";
import { catenaryData } from "./catenary.worker.js";
import { municipal } from "./municipal.worker.js";
import { prepareTerrain } from "./terrain-blocks.js";
import { localHeight } from "./surface.js";
import { stationTracks } from "./station.js";

import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { defaultBuildingHeight } from "./building-footprints.js";
import { extrude } from "./buildings.js";
export { size };

function paint(layers, n, grove, lamps, day = false, lawn) {
  const canvas = new OffscreenCanvas(n, n),
    c = canvas.getContext("2d");
  let seed = 123;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  c.scale(n / size, n / size);
  c.fillStyle = day ? "#bdbab1" : "#283146";
  c.fillRect(0, 0, size, size);
  function paths(key, fn) {
    let l = layers[key];
    for (let i = 0; i < l?.length; i++) {
      let f = l.feature(i),
        p = new Path2D(),
        a = f.loadGeometry();
      for (let ring of a) {
        for (let [j, v] of ring.entries()) {
          v.x *= size / f.extent;
          v.y *= size / f.extent;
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
    let x = size,
      y = size,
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
    w = Math.min(w, size);
    h = Math.min(h, size);
    for (let i = 0; i < ((w - x) * (h - y)) / 120; i++) {
      let u = x + rand() * (w - x),
        v = y + rand() * (h - y);
      if (!c.isPointInPath(p, (u * n) / size, (v * n) / size)) continue;
      if (
        u > 0 &&
        v > 0 &&
        u < size &&
        v < size &&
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
  let roads = [];
  paths("transportation", (p, s, a, t) => {
    if (s.class === "pier") stroke(p, 2.1, day ? "#897f70" : "#283143");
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
  c.lineJoin = c.lineCap = "round";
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
    ink.scale(n / size, n / size);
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
      const height = s.render_height || defaultBuildingHeight;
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
            if (u > 0 && v > 0 && u < size && v < size)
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

self.onmessage = async ({ data: { key, local, url, grid, compact, opening, generation } }) => {
  const images = tileImages();
  try {
    const packed = local && files?.[url]?.endsWith(".pack");
    const progress = opening ? () => self.postMessage({ key, generation, openingProgress: true }) : undefined;
    const [bytes,city,canopies,register,crossings,streetProps,ground] = await Promise.all([
      fetch(url, { signal: AbortSignal.timeout(12000) }).then(async response => {
        if (!response.ok) throw Error(response.status);
        const vector = await response.arrayBuffer();
        progress?.();
        return vector;
      }),
      local ? municipal(key, compact, progress).then(images.survey) : null,
      packed ? null : loadCanopies(),
      packed ? null : streetTrees(key),
      packed ? null : (crossingData ??= fetch("/crossings.json", {
        signal: AbortSignal.timeout(6000),
      }).then(r=>r.json()).catch(()=>({}))),
      local && !packed ? fetch("/props/" + key + ".json", { signal: AbortSignal.timeout(15000) }).then(r=>r.json()) : null,
      local ? groundImage(key).then(images.keep) : null,
    ]);
    if (opening) self.postMessage({ key, generation, openingDownloaded: true });
    const { vector, props, trees } = packed ? unpackTile(bytes) :
      { vector: new Uint8Array(bytes), props: streetProps, trees: register };
    const canopy = packed ? props.canopies : canopies[key];
    const points = packed ? props.crossings : crossings[key];
    const layers = packed ? tileLayers(vector) : new VectorTile(new PbfReader(vector)).layers;
    const geometry = layers.building
      ? extrude(layers.building, key, grid, city?.mask, canopy, props?.finishes, props?.ridges)
      : {};
    const parts = city?.parts || [];
    const landmarks =
      city && key === stationTile
        ? landmarkCoverage(city.mask)
        : null;
    const tracks =
      key === stationTile ? stationTracks(layers.transportation, size) : null;
    let grove = [],
      lamps = [],
      bitmap = ground;
    if (local) {

      grove = props.grove;
      lamps = props.lamps;
    } else bitmap = await paint(layers, 768, grove, lamps).then(images.keep);
    const buildingIndex = geometry.xyz && packBuildings(geometry);
    const buildingBoxes = geometry.xyz && surveyBounds(geometry.xyz, 3, buildingIndex);
    const transfer = geometry.xyz
      ? [
          geometry.xyz.buffer,
          buildingBoxes.buffer,
          buildingIndex.buffer,
          geometry.decks.buffer,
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
    } = roads(layers.transportation, lamps, key);
    const walks = footways(layers.transportation, key, geometry.heights);
    const wires = approachWires(
      key,
      railway,
      grid,
      catenaryData(raw, grid, geometry.heights, curb),
    );
    transfer.push(railway.buffer, rails.buffer, walks.buffer, wires.buffer);
    const marked = markedStrips(raw, key, points);
    const {road, index: roadIndex, bounds: roadBounds, boxes: roadBoxes} = roadMesh(marked, grid);
    const streetMask = new Uint8Array((trees?.byteLength ?? 0) / 6);
    grove = plantTrees(trees, grove, geometry.heights, streetMask, occupied, props?.yards);
    const irradiance = crownLight(grove);
    const lightCells = lampCells(grove, curb);
    transfer.push(
      grove.buffer,
      streetMask.buffer,
      irradiance.buffer,
      lightCells.buffer,
    );
    const lawn = new Uint8Array((768 * 768) / 8);
    const sun = await paint(layers, 768, grove, curb, true, lawn).then(images.keep);
    const poles = tracks ? signalVertices((x,z)=>localHeight(grid,x,z), transfer) : null;
    const station = tracks && landmarks ? stationMeshes(tracks, grid, transfer) : null;
    const extras = station && stationExtras(tracks,grid,transfer);
    const marketLight = key === kauppatori.tile ? bakeMarketLight(kauppatori) : null;
    if (marketLight) transfer.push(marketLight.values.buffer);
    const terrain = prepareTerrain(grid,
      station && geometry.horizon && parts.length ? entrances : null, transfer);
    transfer.push(lawn.buffer);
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
    transfer.push(grid.buffer, road.buffer, roadIndex.buffer, roadBoxes.buffer, sun, lampPoints.buffer, footprints.buffer);
    if (bitmap) transfer.push(bitmap);
    self.postMessage(
      {
        key, generation,
        ...geometry,
        grid,
        buildingIndex, buildingBoxes,
        buildingBounds: meshSphere(geometry.xyz,3),
        roadIndex, roadBounds, roadBoxes, terrain,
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
    images.discard();
    self.postMessage({ key, generation, grid, error: String(error) }, [grid.buffer]);
  }
};
