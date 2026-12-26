// Bare trees before the sky turned black in a view at rest: the kept picture was
// taken for solid wherever all depths around had something in them.
import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { renderAerial, terrainLayer, emptyGround } from "../aerial-cache.js";
import { moving } from "../lit-shader.js";

const scene = new T.Scene(), camera = new T.PerspectiveCamera();
scene.add(terrainLayer);
let clear = 1, captured;
const renderer = { getContext: () => ({}),
  sceneSamples: 4,
  domElement: { width: 640, height: 400 },
  getClearColor: (color) => color, getClearAlpha: () => clear, setClearColor: (_, alpha) => { clear = alpha; }, setRenderTarget() {},
  render(root) { if (root === terrainLayer) captured = clear; },
};
const draw = (now) => renderAerial(renderer, scene, camera, now);
draw(100);
const { uniforms, fragmentShader } = scene.children.find((o) => o.material?.uniforms?.depths).material;
// The formulas as they stand in the shader.
const formula = (pattern) => fragmentShader.match(pattern)[1].replaceAll("c.a", "a");
const clamp = (v, low, high) => Math.min(high, Math.max(low, v));
const shareOf = (stored, ground) => ground === 0 ? stored : new Function("a", "ground", "clamp", "return " + formula(/return vec4\(c\.rgb,(.*)\);/))(stored, ground, clamp);
const solid = (share, ground, nearest) => new Function("a", "ground", "nearest", "return " + formula(/if\((ground>0\..*)\)return;/).replace(/max\(depth.*\)\)/, "nearest"))(share, ground, nearest);
// Four samples: leaves add their alpha to what is there, up to one, and the image keeps eight bits.
function stored(covered, alpha, ground) {
  const samples = [0, 1, 2, 3].map((i) => i < covered ? Math.min(1, ground + alpha) : ground);
  return Math.round(255 * samples.reduce((sum, v) => sum + v) / 4) / 255;
}

test("the share of a pixel that twigs cover comes back exactly, however thin they are", () => {
  const ground = emptyGround(renderer);
  for (const alpha of [0.25, 0.5, 0.75, 1]) for (const covered of [0, 1, 2, 3, 4])
    assert(Math.abs(shareOf(stored(covered, alpha, ground), ground) - covered / 4) < 0.01, `${covered} samples of ${alpha}`);
});

test("a crown before the sky lets it through, even with a depth at every pixel around", () => {
  const ground = emptyGround(renderer);
  assert.equal(solid(shareOf(stored(1, 0.25, ground), ground), ground, 0.9), false);
  assert.equal(solid(shareOf(stored(4, 0.25, ground), ground), ground, 0.9), true);
  // What moves leaves no alpha and is there all the same.
  assert.equal(shareOf(0, ground), 1);
});

test("the empty ground of the kept picture goes with it, and the clear colour comes back", () => {
  draw(5000);
  assert.deepEqual([captured, uniforms.ground.value, clear], [0.75, 0.75, 1]);
  // A device without samples cuts leaves out: a pixel is covered or it is not.
  renderer.sceneSamples = 0;
  draw(9000);
  assert.deepEqual([captured, uniforms.ground.value, clear], [0, 0, 1]);
});

test("still leaves fill the alpha on every device, whether or not the image is collected", () => {
  const shader = () => ({ vertexShader: "void main(){}", fragmentShader: "void main(){}", uniforms: {}, defines: {} });
  const leaves = new T.ShaderMaterial({ alphaToCoverage: true }), drawn = shader();
  moving(drawn, leaves);
  assert.match(drawn.fragmentShader, /void leafMain\(\)\{\}\nvoid main\(\)\{leafMain\(\);.*max\(gl_FragColor\.a,\.25\)/);
  assert.deepEqual([leaves.blending, leaves.blendSrc, leaves.blendDst, leaves.blendSrcAlpha, leaves.blendDstAlpha],
    [T.CustomBlending, T.OneFactor, T.ZeroFactor, T.OneFactor, T.OneFactor]);
  leaves.alphaToCoverage = false;
  moving(shader(), leaves);
  assert.equal(leaves.blending, T.NormalBlending);
  const wall = new T.ShaderMaterial();
  moving(shader(), wall);
  assert.equal(wall.blending, T.NormalBlending);
});
