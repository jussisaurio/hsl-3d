import assert from "node:assert/strict";
import { test } from "node:test";
import { translate } from "../gpu/wgsl.js";

// That WebGPU takes the text and draws the same is for tools/wgsl-check.js, which needs a card.
const head = "#version 300 es\nprecision highp float;\n";
const vertex = head + "in vec3 position;in float size;out float n;void main(){n=float(gl_VertexID);gl_Position=vec4(position,1.);gl_PointSize=size;}";

test("every output keeps its location, also one that is never written", () => {
  const words = translate(vertex, head + "in float n;layout(location=2) out vec4 c;layout(location=0) out vec4 a;layout(location=1) out vec4 b;void main(){a=vec4(n);c=a;}");
  assert.deepEqual(words.outputs, [0, 1, 2]);
  assert.match(words.fragment, /return Result\(a_,vec4<f32>\(\),c_\)/);
});

test("a single output needs no location, and none at all is allowed", () => {
  assert.deepEqual(translate(vertex, head + "in float n;out vec4 a;void main(){a=vec4(n);}").outputs, [0]);
  const none = translate(vertex, head + "void main(){}");
  assert.deepEqual(none.outputs, []);
  assert.match(none.fragment, /fn main\(i:In\)\{/);
});

test("two outputs at one location are refused", () => {
  assert.throws(() => translate(vertex, head + "out vec4 a;out vec4 b;void main(){a=vec4(1.);b=a;}"), /Two outputs/);
});

test("a point becomes a square, one instance each", () => {
  const fragment = head + "in float n;out vec4 a;void main(){a=vec4(gl_PointCoord,n,1.);}";
  const words = translate(vertex, fragment, { points: true });
  assert.ok(words.layout.some(({ name, type }) => name === "viewport" && type === "vec2"));
  // The number of the point is the number of its instance.
  assert.match(words.vertex, /gl_VertexID_=i32\(iid\)/);
  assert.match(words.vertex, /max\(gl_PointSize_,1f\)\*p\.w\/U\.viewport_/);
  assert.match(words.fragment, /gl_PointCoord_=i\.coord/);
  assert.ok(!translate(vertex, fragment).layout.length);
});

test("attributes say what they are, and whole numbers may come as a list", () => {
  const words = translate(head + "in vec4 kind;in mat4 place;void main(){gl_Position=place*kind;}", head + "out vec4 a;void main(){a=vec4(1.);}", { ints: ["kind"] });
  assert.deepEqual(words.attributes, [{ name: "kind", type: "vec4", location: 0, columns: 1 }, { name: "place", type: "mat4", location: 1, columns: 4 }]);
  assert.match(words.vertex, /kind_a0:vec4<u32>/);
  assert.match(words.vertex, /kind_=vec4<f32>\(kind_a0\)/);
});

test("a matrix has no minus in WGSL", () => {
  assert.match(translate(head + "uniform mat3 m;in vec3 position;void main(){gl_Position=vec4(-m*position,1.);}", head + "out vec4 a;void main(){a=vec4(1.);}").vertex, /\(U\.m_\*-1f\)/);
});
