import test from "node:test";
import assert from "node:assert/strict";
import { BoxGeometry, Mesh } from "three";
import { drawWater, skipInWater } from "../mirror-cull.js";

test("a mirror of water leaves out the inland list and puts it back", () => {
  const inland = new Mesh(new BoxGeometry()), roof = new Mesh(new BoxGeometry()), off = new Mesh(new BoxGeometry());
  off.visible = false;
  skipInWater(inland);
  skipInWater(off);
  drawWater(() => assert.deepEqual([inland.visible, roof.visible, off.visible], [false, true, false]));
  assert.deepEqual([inland.visible, roof.visible, off.visible], [true, true, false]);
  assert.throws(() => drawWater(() => { throw Error("lost"); }), /lost/);
  assert(inland.visible, "a failed capture must not lose the station");
  inland.geometry.dispose();
  drawWater(() => assert(inland.visible, "a released tile leaves the list"));
});
