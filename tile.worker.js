import { paintDecks, paintStreets } from "./street-raster.js";
import { paintShoals } from "./shoal.js";
import { wetSide } from "./water-view.js";
import { kauppatori } from "./domain/kauppatori.js";
import { cover, tones } from "./domain/paving-layers.js";
import { landmarkCoverage } from "./domain/landmarks.js";
import { streetGlow } from "./domain/street-glow.js";
import { decodedPixels, pixelsOf } from "./infrastructure/tile-images.js";
import { keyAt, tileSize as size, stationTile, localTile } from "./domain/grid.js";
import { kerbRows, packKerbs } from "./domain/snow-kerbs.js";
import { spans, spanHalf } from "./bridge-model.js";
import { groundWalls } from "./wall-frames.js";
import { mappedPlaces, paintSigns, placeShops } from "./shop-places.js";
import { buildingRegister, wallOutlook } from "./building-register.js";
import { packBuildings } from "./building-mesh.js";
import { surveyBounds } from "./survey-view.js";
import { tileLayers } from "./tile-layers.js";
import entrances from "./entrance-patch.json";
import { streetGaps } from "./domain/open-stairs.js";
import files from "./asset-index.js";
import { createTileStore, storeName } from "./infrastructure/tile-store.js";
import { unpackTile } from "./tile-package.js";
import { meshSphere, ownCorners, roadMesh } from "./tile-bounds.js";
import { vertexStride } from "./domain/street-strips.js";
import { fetchEarly, tileFetch as fetch, waitAtMost } from "./early-tile.js";
import {signalVertices} from "./signal-geometry.js";
import { stationMeshes, stationExtras } from "./station-meshes.js";
import { bakeMarketLight } from "./market-light.js";
import { roads, markedStrips } from "./road-strips.js";
import { approachWires } from "./railway-wires.js";
import {
  streetTrees,
  plantTrees,
  yardOf,
  plotsOf,
  crownLight,
  lampCells,
} from "./tree-register.js";
import { footways } from "./footways.js";
import { packFootways } from "./domain/footway.js";
import { apartIn } from "./lane-levels.js";
import { packStrolls } from "./simulation/stroll.js";
import { paintCover } from "./ground-cover.js";
import { packGround } from "./domain/ground-runs.js";
import { sortBlocks } from "./domain/footprints.js";
import { gardens, pathHalf } from "./garden.js";
import { catenaryData } from "./catenary.worker.js";
import { roofLayout } from "./presentation/roof-layout.js";
import { municipal } from "./municipal.worker.js";
import { prepareTerrain } from "./terrain-blocks.js";
import { localHeight } from "./surface.js";
import { shareCorners } from "./first-corners.js";
import { facesOf, indexAbove, loadFaces } from "./from-above.js";
import { dropFloors } from "./survey-floors.js";
import { addDecks, deckHeight, stripHeight } from "./deck-height.js";
import { bridgePart } from "./domain/monuments.js";
import { edgeNear, packEdge } from "./domain/leaf-drift.js";
import { modelledPier } from "./domain/pier-area.js";
import { stationTracks } from "./station.js";
import { mastLanes } from "./domain/squares.js";
import { trackPieces } from "./domain/track-room.js";

import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { buildingFootprints, fittingHeights } from "./building-footprints.js";
import { extrude } from "./buildings.js";
import { clipHouses } from "./domain/tile-clip.js";
import { openGate } from "./gate-opening.js";
export { size };

function paint(layers, n, grove, lamps, day, lawn, wet, raised, pylon = () => false, tops, ways = [], decked) {
  // Painted here in the worker. On the card, thousands of paths would wait in
  // the same queue as the frames of the city.
  const canvas = new OffscreenCanvas(n, n),
    c = canvas.getContext("2d", { willReadFrequently: true });
  let seed = 123;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  c.scale(n / size, n / size);
  if (day) {
    c.putImageData(day, 0, 0);
    // Grass grows where this picture is green, so the ways to the doors are in it.
    c.strokeStyle = `rgb(${tones[cover.slabs].map((v) => Math.round(v * 255))})`;
    c.lineWidth = 2 * pathHalf;
    c.beginPath();
    for (let i = 0; i < ways.length; i += 4) c.moveTo(ways[i], ways[i + 1]), c.lineTo(ways[i + 2], ways[i + 3]);
    c.stroke();
  }
  else {
    c.fillStyle = "#283146";
    c.fillRect(0, 0, size, size);
  }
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
  if (!day) paths("landcover", (p, s, rings) => {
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
  const water = [];
  paths("water", (p) => {
    // Let the sea run under the quays and piers modelled in 3D. A drawn
    // coastline showed as a pale outline around each of them. The stone of
    // a quay reaches 1.7 m inland and a pixel is 1.6 m, so a wider sea would
    // come out behind the quay.
    stroke(p, 1.15, day ? "#475da3" : "#1c2835");
    fill(p, day ? "#479fa3" : "#081e38");
    water.push(p);
  });
  if (day) paintShoals(c, water, wet);
  paintDecks({ c, paths, day, raised });
  paintStreets({ c, paths, stroke, day, lamps, rand, raised, decked });
  if (day) {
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
    // Crowns stand in for the trees where those have faded out.
    c.fillStyle = "rgb(56,76,32)";
    c.beginPath();
    for (let i = 0; i < grove.length; i += 5) {
      c.moveTo(grove[i] + grove[i + 2], grove[i + 1]);
      c.arc(grove[i], grove[i + 1], grove[i + 2], 0, Math.PI * 2);
    }
    c.fill();
    // Project roof outlines along the same sun vector used by the wall shader.
    // Paint into a mask first so overlapping buildings cast a single shadow.
    const mask = new OffscreenCanvas(n, n),
      ink = mask.getContext("2d", { willReadFrequently: true });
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
    for (const { feature, rings: outline, height } of buildingFootprints(layers.building, { heights: tops })) {
      const k = size / feature.extent, rings = outline.map((ring) => ring.map((v) => ({ x: v.x * k, y: v.y * k })));
      if (pylon(rings[0])) continue;
      const p = new Path2D();
      for (const ring of rings) for (const [j, v] of ring.entries()) p[j ? "lineTo" : "moveTo"](v.x, v.y);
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
    }
    // Alpha carries these shadows to the views that no shadow map covers.
    c.resetTransform();
    c.globalAlpha = 0.6;
    c.globalCompositeOperation = "destination-out";
    c.drawImage(mask, 0, 0);
    return pixelsOf(c, n);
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

  return pixelsOf(c, n);
}
// The page needs the same decks. Each worker sends them along once.
let deckData, deckMail;
const loadDecks = () => (deckData ??= fetch("/decks.json", 12000)
  .then((r) => r.json())
  .then((list) => { addDecks(list); deckMail = list; }, () => { deckData = undefined; }));
let canopyData, crossingData;
const loadCrossings = () => (crossingData ??= fetch("/crossings.json", 6000).then((r) => r.json())
  .catch(() => { crossingData = undefined; }));
function loadCanopies() {
  return (canopyData ??= fetch("/canopies.json", 6000)
    .then((r) => r.json())
    .catch(() => { canopyData = undefined; }));
}
// How high the houses of Helsinki are outside the bundle. Without it they are as
// high as the map says.
let suburbData;
const suburbHeights = () => (suburbData ??= fetch("/suburbs.json", 6000)
  .then((r) => r.json())
  .catch(() => { suburbData = undefined; }));
// Fetch the ground alongside its survey sheets so it doesn't cost an
// extra network round trip after the slowest sheet has finished.
async function groundImage(key) {
  const response = await fetch("/low/" + key + ".webp");
  return decodedPixels(await response.blob());
}

// Only a release has a name that changes with everything that goes into a block.
const store = files ? createTileStore({ release: import.meta.url.split("/").pop() }) : undefined;

self.onmessage = async ({ data: { early, keep, key, local, url, grid, compact, opening, snowy, generation, again } }) => {
  if (keep) return store?.keep();
  if (early) {
    // The neighbours ask with more urgency. They wait until this is in.
    await fetchEarly(early);
    return self.postMessage({ early });
  }
  // What did not come in time. The block is drawn without it and asked for again,
  // see tile-scheduler.js.
  const lacking = [], lacks = (what) => { lacking.push(what); };
  waitAtMost(again ? 1000 : Infinity);
  try {
    // Blocks beyond the city's own files are drawn from a map that others change.
    const name = local && store ? storeName({ key, compact, snowy }, grid) : undefined;
    const kept = name && await store.read(name);
    if (kept) {
      await loadDecks();
      if (!deckData) lacks("bridges");
      if (again && lacking.length) throw Error("Still without " + lacking);
      if (opening) self.postMessage({ key, generation, openingDownloaded: true });
      self.postMessage({ ...kept.packet, key, generation, lacking, grid, kept: true, unwritten: store.waiting, decks: deckMail }, [...kept.transfer, grid.buffer]);
      deckMail = undefined;
      return;
    }
    const packed = local && files?.[url]?.endsWith(".pack");
    const progress = opening ? () => self.postMessage({ key, generation, openingProgress: true }) : undefined;
    const [column, row] = localTile(key);
    const source = fetch(url, 12000).then(async response => {
      const vector = await response.arrayBuffer();
      progress?.();
      return vector;
    });
    // The walls ask the map which house they belong to, so it opens as soon
    // as it is here, while the survey sheets are still on their way.
    const map = Promise.all([source, local && !packed ?
      fetch("/props/" + key + ".json").then(r=>r.json()) : local ? null : suburbHeights().then((heights) => heights ?? (lacks("heights"), {}))]).then(([bytes, streetProps]) => {
      const { vector, props, trees } = packed ? unpackTile(bytes) : { vector: new Uint8Array(bytes), props: local ? streetProps : {} };
      const layers = packed ? tileLayers(vector) : new VectorTile(new PbfReader(vector)).layers;
      if (!local) props.heights = fittingHeights(layers.building, streetProps[key]);
      return { layers, props, trees, houseAt: buildingRegister(layers.building, props?.finishes, props?.kinds, props?.heights) };
    });
    // A third of the work on a tile. It needs the map alone, so it is done
    // while the sheets still travel.
    const plots = plotsOf(key);
    const covering = Promise.all([map, plots]).then(([{ layers, props }, survey]) => paintCover(layers, props?.soil, survey));
    covering.catch(() => {});
    const houses = map.then(({ houseAt }) => (x, z) => houseAt(x - column * size, z - row * size)).catch(() => undefined);
    const [{ layers, props, trees: packedTrees, houseAt },city,canopies,register,crossings,ground] = await Promise.all([
      map,
      local ? municipal(key, compact, progress, houses, lacks) : null,
      packed ? null : loadCanopies().then((all) => all ?? (lacks("canopies"), {})),
      packed ? null : streetTrees(key, lacks),
      packed ? null : loadCrossings().then((all) => all ?? (lacks("crossings"), {})),
      local ? groundImage(key) : null,
      loadDecks().then(() => { if (!deckData) lacks("bridges"); }),
    ]);
    const deckAt = (x, z, ground, ...along) => deckHeight(x + column * size, z + row * size, ground, ...along);
    const raised = (x, z) => deckAt(x, z, 0, undefined, undefined, 3) > 0;
    if (opening) self.postMessage({ key, generation, openingDownloaded: true });
    const known = packed ? packedTrees : register;
    // The surveyed centre has no yards, and the opening does not wait for any.
    const yard = local && !city?.parts?.length ? await yardOf(key, known, lacks) : undefined;
    if (again && lacking.length) throw Error("Still without " + lacking);
    const trees = yard?.trees ?? known;
    const canopy = packed ? props.canopies : canopies[key];
    const points = packed ? props.crossings : crossings[key];
    const geometry = layers.building
      ? clipHouses(extrude(layers.building, key, grid, city?.mask, canopy, props?.finishes, props?.ridges, props?.roofs,
        { x: column * size, z: row * size, kinds: props?.kinds, levels: props?.levels, tops: props?.heights, tracks: trackPieces(layers.transportation, size), outlook: (heights) => wallOutlook(layers.transportation, heights, houseAt) }))
      : {};
    const parts = city?.parts || [];
    if (parts.length) {
      const facing = geometry.heights && wallOutlook(layers.transportation, geometry.heights, houseAt);
      const groundAt = (x, z) => localHeight(grid, x - column * size, z - row * size);
      for (const part of parts) groundWalls(part, groundAt,
        facing && ((x, z, ...rest) => facing(x - column * size, z - row * size, ...rest)));
      // The plans hold all that the page needs.
      for (const part of parts) delete part.kinds, delete part.eaves, delete part.whole, delete part.spires;
      const faces = compact && await loadFaces();
      if (faces) parts.forEach((part, i) => { part.above = facesOf(faces, key + "-" + i, part.indices.length / 3); });
      for (const [i, part] of parts.entries()) parts[i] = shareCorners(dropFloors(openGate(part, key), groundAt), key === stationTile);
      for (const part of parts) if (part.above) part.above = indexAbove(part);
    }
    const tables = parts.map((part) => [part.records, -column * size, -row * size]);
    if (geometry.frames) tables.push([geometry.frames, 0, 0]);
    const { cells: shops, signs: names } = geometry.heights
      ? placeShops(mappedPlaces(layers.poi), tables, layers.transportation, geometry.heights) : { cells: new Float32Array(), signs: [] };
    const signs = paintSigns(shops, names);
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
    } else bitmap = paint(layers, 768, grove, lamps);
    const buildingIndex = geometry.xyz && packBuildings(geometry);
    const buildingBoxes = geometry.xyz && surveyBounds(geometry.xyz, 3, buildingIndex);
    const transfer = geometry.xyz
      ? [
          geometry.xyz.buffer,
          buildingBoxes.buffer,
          buildingIndex.buffer,
          geometry.wall.buffer,
          geometry.frames.buffer,
          geometry.heights.buffer,
          geometry.normals.buffer,
        ]
      : [];
    const { cover, picture, ground: plan } = await covering;
    const {
      road: raw,
      rims,
      occupied,
      curb,
      rails,
      railway,
    } = roads(layers.transportation, lamps, key, tracks, plan);
    const walks = packFootways(footways(layers.transportation, key, geometry.heights)), strolls = packStrolls(walks, apartIn(key));
    const wires = approachWires(
      key,
      railway,
      grid,
      catenaryData(raw, grid, geometry.heights, curb,
        // Masts stand inside the parapet.
        (x, z, dx, dz) => deckAt(x, z, localHeight(grid, x, z), dx, dz, -0.35)),
      (x, z, dx, dz) => deckAt(x, z, localHeight(grid, x, z), dx, dz),
    );
    // Lamps of squares light walls and crowns like the others.
    const masts = new Int32Array(props?.masts ?? []), lit = curb.slice();
    for (let i = 0; i < masts.length; i += mastLanes) lit.push(masts[i] / 10, masts[i + 1] / 10, masts[i + 2]);
    if (geometry.horizon) {
      geometry.horizon = streetGlow(geometry.horizon, geometry.heights, lit);
      transfer.push(geometry.horizon.buffer);
    }
    transfer.push(railway.buffer, rails.buffer, walks.buffer, strolls.buffer, wires.buffer);
    const { strips: beds, paths: ways } = gardens(tables, plan.kindAt);
    const streets = markedStrips(raw, key, points), marked = new Float32Array(streets.length + beds.length);
    // What is painted or set into the streets comes last, and so lies on top.
    marked.set(raw);
    marked.set(beds, raw.length);
    marked.set(streets.subarray(raw.length), raw.length + beds.length);
    const {road, index: roadIndex, bounds: roadBounds, parts: roadParts, lines} = roadMesh(marked, grid,
      (x, z, dx, dz, ax, az, part) => stripHeight(x + column * size, z + row * size, localHeight(grid, x, z), dx, dz, ax + column * size, az + row * size, part),
      { size, marks: [rims, raw.length + beds.length], gaps: [...spans.filter((s) => keyAt(s.x, s.z) === key).map((s) => ({ ...s, x: s.x - column * size, z: s.z - row * size, half: spanHalf })), ...key === stationTile ? streetGaps : []] });
    const roadLines = ownCorners(road, lines, vertexStride);
    const kerbs = snowy ? packKerbs(kerbRows(road, roadIndex), column * size, row * size) : null;
    if (kerbs) transfer.push(kerbs.rows.buffer);
    const collars = new Uint8Array((trees?.byteLength ?? 0) / 6);
    grove = plantTrees(trees, grove, geometry.heights, collars, occupied, props?.yards, layers.landcover, layers.water);
    // Bit 0 marks a tree in an iron collar. The bits from the seventh on say
    // where its leaves come to rest, see root-shade.js.
    const streetMask = Uint32Array.from({ length: grove.length / 5 }, (_, i) =>
      (collars[i] ?? 0) + 64 * packEdge(edgeNear(cover, grove[5 * i], grove[5 * i + 1])));
    const irradiance = crownLight(grove);
    const lightCells = lampCells(grove, lit);
    // Whom the crowd has to walk round, in the order in which it asks.
    const groveBlocks = sortBlocks(grove, 5);
    transfer.push(
      grove.buffer,
      streetMask.buffer,
      irradiance.buffer,
      lightCells.buffer,
      groveBlocks.from.buffer,
      groveBlocks.which.buffer,
    );
    const lawn = new Uint8Array((768 * 768) / 8);
    const wet = new Uint8Array(wetSide * wetSide / 8);
    const sun = paint(layers, 768, grove, curb, picture, lawn, wet, raised,
      (ring) => bridgePart(column * size, row * size, ring), props?.heights, ways,
      (x, z) => modelledPier(x + column * size, z + row * size));
    const poles = signalVertices(key, (x,z)=>deckAt(x,z,localHeight(grid,x,z)), transfer);
    const station = tracks && landmarks ? stationMeshes(tracks, grid, transfer) : null;
    const extras = station && stationExtras(tracks,grid,transfer);
    const marketLight = key === kauppatori.tile ? bakeMarketLight(kauppatori) : null;
    if (marketLight) transfer.push(marketLight.values.buffer);
    const terrain = prepareTerrain(grid,
      station && geometry.horizon && parts.length ? entrances : null, transfer);
    transfer.push(lawn.buffer, cover.buffer, wet.buffer, shops.buffer);
    if (signs) transfer.push(signs.data.buffer);
    if (yard) transfer.push(yard.pieces.buffer);
    const layout = roofLayout(parts);
    if (layout) for (const array of Object.values(layout)) transfer.push(array.buffer);
    for (const part of parts) {
      delete part.kit;
      transfer.push(part.indices.buffer, part.vertices.buffer, part.normals.buffer, part.boxes.buffer,
        part.wall.buffer, part.records.buffer, part.roofs.buffer, ...part.above ? [part.above.index.buffer, part.above.boxes.buffer] : []);
    }
    // Transfer the lamp coordinates without cloning JS arrays. Camera
    // clearance only needs the footprints of upright posts.
    const lampPoints = new Float64Array(curb);
    const posts = [];
    for (let i = 0; i < lit.length; i += 3) posts.push(lit[i], lit[i + 1]);
    for (let i = 0; i < wires.length; i += 8)
      if (wires[i + 7] === 1 && wires[i + 4] - wires[i + 1] > 3)
        posts.push(wires[i], wires[i + 2]);
    const footprints = new Float32Array(posts);
    transfer.push(grid.buffer, road.buffer, roadIndex.buffer, ...roadParts.map(({ boxes }) => boxes.buffer), roadLines.corners.buffer, roadLines.index.buffer, sun.data.buffer, lampPoints.buffer, masts.buffer, footprints.buffer);
    if (bitmap) transfer.push(bitmap.data.buffer);
    const packet = {
      ...geometry,
      buildingIndex, buildingBoxes,
      buildingBounds: meshSphere(geometry.xyz,3),
      roadIndex, roadBounds, roadParts, roadLines, kerbs, terrain,
      tracks,
      station, extras,
      poles,
      grove,
      groveBlocks,
      irradiance,
      lightCells,
      marketLight,
      lawn,
      wet,
      cover,
      footing: packGround(cover),
      streetMask,
      lamps: lampPoints,
      masts,
      yard: yard?.pieces,
      posts: footprints,
      road,
      walks,
      strolls,
      wires,
      railway,
      rails,
      bitmap,
      sun,
      parts, roofLayout: layout,
      shops, signs,
      landmarks,
    };
    if (name && !lacking.length) store.offer(name, packet);
    self.postMessage({ ...packet, key, generation, lacking, grid, decks: deckMail, unwritten: store?.waiting }, transfer);
    deckMail = undefined;
  } catch (error) {
    self.postMessage({ key, generation, grid, error: String(error) }, [grid.buffer]);
  }
};
