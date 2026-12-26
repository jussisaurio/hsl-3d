import "../tools/in-turn.js";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { heightAt, loadTerrain, regionGrid, regionSteps } from "../terrain.js";
import { localHeight, sampleTile, span, step, terrainNormals } from "../surface.js";

const original = globalThis.fetch;
let loads = 0;
globalThis.fetch = async (path) => {
  assert.equal(path, "/terrain.bin");
  loads++;
  return new Response(
    await readFile(new URL("../public/terrain.bin", import.meta.url)),
  );
};
try {
  assert.equal(heightAt(0, 0), 0);
  await Promise.all([loadTerrain(), loadTerrain()]);
  assert.equal(loads, 1);
} finally {
  globalThis.fetch = original;
}
// Independently check N2000 metres near the station, Cathedral, airport and open water.
for (const [x, z, min, max] of [
  [190, 362, 1, 6],
  [731, 437, 9, 16],
  [1347, -15934, 44, 55],
  [-369, 4827, 0, 0],
  [-25360, -24700, 60, 80],
]) {
  const h = heightAt(x, z);
  assert.ok(h >= min && h <= max, `Elevation at ${x},${z} was ${h} m`);
}
// Test both triangle halves and exact shared edges between tiles.
for (const [x, z] of [
  [-23, -22],
  [0, 0],
  [-8, -10],
  [16, 9],
]) {
  const grid = sampleTile(x, z, heightAt);
  for (const [u, v] of [
    [0, 0],
    [span, 0],
    [0, span],
    [span, span],
    [3, 4],
    [step - 1, step - 1],
    [span, 257.25],
  ]) {
    assert.ok(
      Math.abs(localHeight(grid, u, v) - heightAt(x * span + u, z * span + v)) <
        0.00001,
    );
  }
}
console.log("Elevation grid and rendered terrain triangles match");

// Each edge repeats its outermost sample, including the corner where
// both axes clamp. The order of interpolation can differ at roundoff.
for (const [x, z] of [
  [-23, -22],
  [17, -22],
  [-23, 10],
  [17, 10],
]) {
  const corner = heightAt(x * span, z * span);
  for (const offset of [0.125, 7.75, 16, 92.5]) {
    assert.ok(
      Math.abs(
        heightAt(
          x * span + offset * Math.sign(x),
          z * span + offset * Math.sign(z),
        ) - corner,
      ) < 1e-10,
    );
  }
}

// At every coarse cell the highest of four corners must be strictly
// below even the lowest of the 25 corresponding detailed heights.
// Both surfaces are piecewise linear, so this also bounds their interiors.
const patches = new Map(),
  stride = regionSteps + 1;
let peak = -Infinity,
  covered = 0,
  elapsed = 0;
for (let b = -22; b < 10; b += 8) {
  for (let a = -23; a < 17; a += 8) {
    const t0 = performance.now();
    const patch = regionGrid(a, b);
    elapsed += performance.now() - t0;
    assert.equal(
      regionGrid(a, b),
      patch,
      "region regenerated on camera movement",
    );
    assert.equal(patch.length, stride * stride);
    const west = patches.get([a - 8, b].join()),
      north = patches.get([a, b - 8].join());
    patches.set([a, b].join(), patch);
    for (let i = 0; i < stride; i++) {
      if (west) assert.equal(patch[i * stride], west[i * stride + regionSteps]);
      if (north) assert.equal(patch[i], north[regionSteps * stride + i]);
    }
    for (let j = 0; j < regionSteps; j++)
      for (let i = 0; i < regionSteps; i++) {
        const k = j * stride + i;
        const top = Math.max(
          patch[k],
          patch[k + 1],
          patch[k + stride],
          patch[k + stride + 1],
        );
        peak = Math.max(peak, top);
        for (let z = 0; z <= 4; z++)
          for (let x = 0; x <= 4; x++) {
            const fine = heightAt(
              a * span + (i * 4 + x) * step,
              b * span + (j * 4 + z) * step,
            );
            if (top > fine - 1.9999)
              assert.fail([a, b, i, j, x, z, top, fine].join());
            covered++;
          }
      }
  }
}
assert(peak > 50);
console.log(
  "Regional relief",
  patches.size,
  "patches",
  covered,
  "comparisons",
  peak,
  "m peak",
  elapsed.toFixed(1),
  "ms total camera lookups",
);

// Validate the worker packet after transfer, not just the local fallback.
const savedSelf = globalThis.self;
let packet;
globalThis.self = {
  postMessage(data, transfer) {
    assert.equal(transfer.length, 24);
    packet = structuredClone(data, { transfer });
  },
};
try {
  await import("../terrain.worker.js");
  const response = new Response(
    await readFile(new URL("../public/terrain.bin", import.meta.url)),
  );
  const data = await new Response(
    response.body.pipeThrough(new DecompressionStream("gzip")),
  ).arrayBuffer();
  self.onmessage({ data });
  for (const [key, patch] of patches)
    assert.deepEqual(packet.regions.get(key), patch);
  assert.equal(packet.regions.size, 20);
  const { columns, rows, unpack, elevation } =
    await import("../terrain-grid.js");
  const { heights } = unpack(data);
  assert(heights.every(h => h >= 0 && h <= 1190), "Recheck pedestrian and vehicle culling bounds");
  const bytes = Object.values(packet.blocks).reduce(
    (sum, a) => sum + a.byteLength,
    0,
  );
  assert(bytes <= 6600000, "Excess retained elevation storage");
  for (let y = 0; y < rows; y++)
    for (let x = 0; x < columns; x++)
      if (elevation(packet.blocks, x, y) !== heights[y * columns + x])
        assert.fail("Elevation mismatch at " + x + "," + y);
  console.log(
    "Exact elevation samples",
    heights.length,
    "bytes",
    heights.byteLength,
    "→",
    bytes,
  );
  // Exercise the real worker result through the heightAt interpolation path.
  const worker = globalThis.Worker;
  const fetch = globalThis.fetch;
  try {
    let requests = 0;
    globalThis.Worker = class extends EventTarget {
      postMessage() {
        requests++;
        this.onmessage({ data: packet });
      }
      terminate() {}
    };
    globalThis.fetch = async () =>
      new Response(await readFile("public/terrain.bin"));
    const packed = await import("../terrain.js?blocks");
    await packed.loadTerrain();
    assert.equal(requests, 1);
    assert.equal(packed.regionGrid(-23,-22),packet.regions.get("-23,-22"));
    assert.deepEqual(packed.regionGrid(0, 0), regionGrid(0, 0));
    const footing = new Float64Array(3);
    let shared = 0;
    for (let i = 0; i < 100000; i++) {
      const x = ((i * 1931.375) % 52000) - 30000;
      const z = ((i * 783.625) % 42000) - 28000;
      assert.equal(packed.heightAt(x, z), heightAt(x, z));
      if (packed.cellFooting(x, z, footing)) {
        shared++;
        assert.equal(footing[0], heightAt(x, z));
        assert.equal(footing[1], heightAt(x + 0.5, z) - heightAt(x - 0.5, z));
        assert.equal(footing[2], heightAt(x, z + 0.5) - heightAt(x, z - 0.5));
      }
    }
    assert(shared > 70000, "Too few shared terrain samples");
  } finally {
    globalThis.Worker = worker;
    globalThis.fetch = fetch;
  }
} finally {
  globalThis.self = savedSelf;
}

import { reliefIndex } from "../relief-index.js";
assert.equal(regionSteps % 8, 0);
let visibleTriangles = 0, highest = 0, lowest = 0;
const column = (i) => i % stride, row = (i) => Math.floor(i / stride);
for (const dx of [-7, 1])
  for (const dz of [-6, 2]) {
    const grid = regionGrid(dx, dz);
    const indices = new Uint16Array(regionSteps * regionSteps * 6);
    const lines = dx === 1 ? [] : [19, 114], count = reliefIndex(indices, grid, regionSteps, null, { columns: lines, rows: lines });
    visibleTriangles += count / 3;
    let area = 0;
    const edges = new Set();
    for (let i = 0; i < count; i += 3) {
      const a = indices[i],
        b = indices[i + 1],
        c = indices[i + 2];
      const x = a % stride,
        y = Math.floor(a / stride);
      const cross =
        (Math.floor(b / stride) - y) * ((c % stride) - x) -
        ((b % stride) - x) * (Math.floor(c / stride) - y);
      assert(cross > 0);
      for (let v = Math.min(...[a, b, c].map(row)); v <= Math.max(...[a, b, c].map(row)); v++)
        for (let u = Math.min(...[a, b, c].map(column)); u <= Math.max(...[a, b, c].map(column)); u++) {
          const over = (p, q) => ((row(p) - v) * (column(q) - u) - (column(p) - u) * (row(q) - v)) / cross;
          const [atC, atA, atB] = [over(a, b), over(b, c), over(c, a)];
          if (Math.min(atA, atB, atC) < -1e-9) continue;
          const lift = atA * grid[a] + atB * grid[b] + atC * grid[c] - grid[v * stride + u];
          highest = Math.max(highest, lift);
          lowest = Math.min(lowest, lift);
        }
      for (const line of lines) for (const at of [column, row]) assert(!(Math.min(at(a), at(b), at(c)) < line && Math.max(at(a), at(b), at(c)) > line));
      area += cross;
      for (const [u, v] of [
        [a, b],
        [b, c],
        [c, a],
      ])
        if (!edges.delete(v * 65536 + u)) edges.add(u * 65536 + v);
    }
    assert.equal(area, 2 * regionSteps * regionSteps);
    assert.equal(edges.size, 4 * regionSteps);
  }
console.log("Regional backdrop triangles", visibleTriangles);
assert(visibleTriangles < 48000);
// It lies two metres under the lowest of the real ground and must not come through.
assert(highest < 1.6 && lowest > -1.6, `backdrop off by ${highest} and ${lowest}`);

// A reflection or a re-entry from another direction must restore all rows.
import { clipRelief } from "../relief-view.js";
import { Mesh, PlaneGeometry, OrthographicCamera } from "three";
{
  const geo = new PlaneGeometry(9728,9728,regionSteps,regionSteps);
  const patch = new Mesh(geo);
  patch.position.set(10000,0,-5000);
  patch.updateMatrixWorld();
  const trim = clipRelief(geo,regionGrid(0,0),regionSteps,9728);
  const full = geo.drawRange.count;
  function view(z, radius) {
    const cam = new OrthographicCamera(-radius,radius,radius,-radius,.1,3000);
    cam.position.set(14000,1000,z-5000);
    cam.rotation.x = -Math.PI/2;
    cam.updateMatrixWorld();
    trim.call(patch,null,null,cam,geo);
  }
  for (let i=0;i<19;i++) {
    view(i*512+256,120);
    const { offsets } = geo.userData;
    assert.equal(geo.drawRange.start,offsets[i]);
    assert.equal(geo.drawRange.count,offsets[i+1]-offsets[i]);
    for(let k=offsets[i];k<offsets[i+1];k++) {
      const row = Math.floor(geo.index.array[k]/(regionSteps+1));
      assert(row>=i*8 && row<=i*8+8);
    }
  }
  view(-1000,120);
  assert.equal(geo.drawRange.count,0);
  view(4000,8000);
  assert.deepEqual(geo.drawRange,{start:0,count:full});
}

import { terrainMesh } from "../terrain-mesh.js";
{
  const reference = terrainMesh(span, 76);
  let count = 0;
  for (let x = -23; x < 17; x++) {
    for (let z = -22; z < 10; z++) {
      const grid = sampleTile(x, z, heightAt);
      grid.forEach((y, i) => reference.attributes.position.setY(i, y));
      reference.computeVertexNormals();
      const expected = Buffer.from(reference.attributes.normal.array.buffer);
      const actual = Buffer.from(terrainNormals(grid).buffer);
      assert(actual.equals(expected), `Terrain normals changed at ${x},${z}`);
      count += grid.length;
    }
  }
  console.log(count, "worker terrain normals match Three.js byte for byte");
}
for (const [span, steps, regional] of [[1216,76,false], [9728,152,true]]) {
  const baseline = new PlaneGeometry(span,span,steps,steps)
    .rotateX(-Math.PI/2).translate(span/2,0,span/2);
  const mesh = terrainMesh(span,steps,regional);
  assert.deepEqual(mesh.attributes.uv.array,baseline.attributes.uv.array);
  if (!regional) assert.deepEqual(mesh.index.array,baseline.index.array);
  else assert.equal(mesh.index.count,baseline.index.count);
  for(let i=0;i<mesh.attributes.position.count;i++) {
    assert.equal(mesh.attributes.position.getX(i),baseline.attributes.position.getX(i));
    assert.equal(mesh.attributes.position.getZ(i),baseline.attributes.position.getZ(i));
  }
}

import { clipGround } from "../relief-view.js";
{
  const geo = terrainMesh(1216,76);
  const patch = new Mesh(geo);
  patch.position.set(1216,0,-1216);
  patch.updateMatrixWorld();
  const trim = clipGround(geo,new Float32Array(77*77),76,1216);
  const view = (z, radius) => {
    const cam = new OrthographicCamera(-radius,radius,radius,-radius,.1,3000);
    cam.position.set(1800,1000,z-1216);
    cam.rotation.x = -Math.PI/2;
    cam.updateMatrixWorld();
    trim.call(patch,null,null,cam,geo);
  };
  const n = 4*76*6;
  for(let i=0;i<19;i++) {
    view(i*64+32,20);
    assert.deepEqual(geo.drawRange,{start:i*n,count:n});
    if(i>0) {
      view(i*64,1);
      assert.deepEqual(geo.drawRange,{start:(i-1)*n,count:2*n});
    }
  }
  view(-100,30);
  assert.equal(geo.drawRange.count,0);
  view(608,700);
  assert.deepEqual(geo.drawRange,{start:0,count:geo.index.count});
}

// Compare the shared pedestrian footprint against independent scalar probes.
{
  const { walkingSurface, spans } = await import("../island-spans.js"), { standingAt } = await import("../terrain.js");
  const out = new Float64Array(3);
  function check(x, z) {
    walkingSurface(x, z, out);
    const expected = [
      standingAt(x, z),
      standingAt(x + 0.5, z) - standingAt(x - 0.5, z),
      standingAt(x, z + 0.5) - standingAt(x, z - 0.5),
    ];
    for (let k = 0; k < 3; k++)
      assert(Math.abs(out[k] - expected[k]) < 1e-10, "Footing at " + [x,z,k]);
  }
  for (const x of [-31000, -16, 0, 192, 23000])
    for (let i = 0; i <= 64; i++)
      for (let j = 0; j <= 64; j++) check(x + i / 4, 352 + j / 4);
  for (const s of spans)
    for (let t = -11; t <= s.d + 11; t += 0.25)
      for (const side of [0, s.r, s.r + 0.25, -s.r])
        check(s.x + t*s.u - side*s.v, s.z + t*s.v + side*s.u);
  for (let i = 0; i < 50000; i++)
    check(18000 * Math.sin(i * 11), 9000 * Math.cos(i * 37));
}
