import assert from "node:assert/strict";
import { createCanvas, loadImage } from "@napi-rs/canvas";
import { crownMesh } from "../branchwork.js";
import { atlas } from "../domain/foliage-atlas.js";
import { seasonAt } from "../domain/season.js";

const fine = crownMesh(), medium = crownMesh(false);
const habits = ["position", "birch", "spruce", "pine"];
for (const [name, mesh, limit] of [["fine", fine, 1400], ["medium", medium, 240]]) {
  const { uv } = mesh.attributes, n = uv.count;
  assert(mesh.index.count / 3 < limit);
  let leaves = 0;
  for (let i = 0; i < mesh.index.count; i += 3) {
    const a = mesh.index.getX(i), leaf = uv.getX(a) >= 0;
    if (leaf) leaves++;
    for (let j = 0; j < 3; j++) {
      const k = mesh.index.getX(i + j);
      assert(k >= 0 && k < n);
      assert.equal(uv.getX(k) >= 0, leaf);
      // Sprays fade as a whole, so all corners need the same identity.
      if (leaf) assert.equal(Math.floor(uv.getX(k)), Math.floor(uv.getX(a)));
      // The shader tells the two meshes apart by this offset.
      assert.equal(uv.getY(k) > 32, name === "medium");
    }
  }
  assert(leaves >= (name === "fine" ? 480 : 80));
  for (const [i, habit] of habits.entries()) {
    const p = mesh.attributes[habit], normal = mesh.attributes["form" + i];
    assert.equal(p.count, n);
    assert.equal(normal.count, n);
    assert(p.array.every(Number.isFinite));
    let foot = 9, top = -9;
    for (let k = 0; k < n; k++) {
      const length = Math.hypot(normal.getX(k), normal.getY(k), normal.getZ(k));
      assert(Math.abs(length - 1) < 0.02);
      assert(normal.getW(k) >= 0 && normal.getW(k) <= 1);
      const x = p.getX(k), y = p.getY(k), z = p.getZ(k);
      foot = Math.min(foot, y);
      top = Math.max(top, y);
      // Worst case of the shader's asymmetry, droop, sway and flutter.
      // Fine trees are culled at 1.91 radii and .16 half-heights around
      // the stem, because a crown also grows up to 16% oval and leans.
      const lean = 0.0086 * (y + 1.143) ** 2 * 2;
      assert((Math.hypot(x, z) * 1.13 + lean) * 1.16 < (name === "fine" ? 1.91 : 2.2), name + " " + habit);
      assert(0.055 * (y + 1.143) < 0.16);
      assert(Math.abs(y) + 0.25 + 0.011 < 2);
    }
    // Every trunk has to reach the pavement and every crown its height.
    assert(foot < -1.143 && top > 0.7 && top < 1.2, habit);
  }
  assert.deepEqual(crownMesh(name === "fine").attributes.position.array, mesh.attributes.position.array);
}
console.log("Tree meshes", fine.index.count / 3, medium.index.count / 3);

// The habits must stay recognisable: a pine carries its crown high on a
// bare stem, a spruce tapers from skirts near the ground to a point.
function radius(name, low, high) {
  const p = fine.attributes[name], { uv } = fine.attributes;
  let r = 0;
  for (let i = 0; i < p.count; i++)
    if (uv.getX(i) >= 0 && p.getY(i) > low && p.getY(i) < high)
      r = Math.max(r, Math.hypot(p.getX(i), p.getZ(i)));
  return r;
}
assert.equal(radius("pine", -2, -0.45), 0);
assert(radius("spruce", -1.2, -0.5) > 3 * radius("spruce", 0.5, 1));
assert(radius("position", -0.2, 0.4) > 0.8);

const leaves = (date) => seasonAt(Date.parse(date + "T12:00Z"));
assert.deepEqual(leaves("2026-12-23"), [0, 1]);
assert.deepEqual(leaves("2026-02-01"), [0, 0]);
assert.deepEqual(leaves("2026-06-21"), [1, 0]);
const [share, colour] = leaves("2026-10-06");
assert(share > 0.5 && share < 1 && colour > 0.8);

// Winter branches are mostly sky and end inside their card.
{
  const image = await loadImage("public/foliage.webp"), { bare, width, height } = atlas;
  assert.deepEqual([image.width, image.height], [width, height]);
  const pen = createCanvas(width, height).getContext("2d");
  pen.drawImage(image, 0, 0);
  for (const x of [0, bare]) {
    const { data } = pen.getImageData(x, height - bare, bare, bare);
    const cover = (u, v) => data[4 * (u + bare * v) + 3] / 255;
    let sum = 0;
    for (let i = 3; i < data.length; i += 4) sum += data[i] / 255;
    const all = sum / bare ** 2;
    // The branch before this one covered 0.114 and closed to a puff.
    assert(all > 0.03 && all < 0.09, "covers " + all);
    for (let v = 0; v < bare; v++) {
      const t = 1 - v / bare, half = t < 0.5 ? 0.1 + 0.8 * t : 0.5 - 0.26 * (t - 0.5);
      for (const u of [0.5 - half, 0.5 + half]) assert(cover(Math.min(bare - 1, Math.max(0, Math.round(u * bare))), v) < 0.1, "cut at the card's edge");
    }
  }
}
