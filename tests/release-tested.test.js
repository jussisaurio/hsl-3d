import test from "node:test";
import assert from "node:assert/strict";
import { tested } from "../tools/release-steps.js";

test("Only the very commit that was tested, without changes, skips the suite in a release", () => {
  const at = (head, changes) => (what) => what === "rev-parse" ? head : changes;
  assert.equal(tested("abc", at("abc", "")), true);
  assert.equal(tested("abc", at("abd", "")), false);
  assert.equal(tested("abc", at("abc", " M main.js")), false);
  assert.equal(tested(undefined, at("abc", "")), false);
  assert.equal(tested("", at("", "")), false);
});
