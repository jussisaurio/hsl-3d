// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { crowdPaint, plainRange } from "../crowd-paint.js";
import { sunlight, sunlightGLSL } from "../sunlight.js";

const { figure, plain, ground } = crowdPaint({}, { value: 0 });
// What the shader says for this program, without the parts that it leaves out.
function said({ fragmentShader, defines }) {
  const live = [true];
  return fragmentShader.split("\n").filter((line) => {
    const [, what, name] = line.match(/^\s*#(ifdef|ifndef|else|endif)\s*(\w*)/) ?? [];
    if (what === "else") live.push(!live.pop());
    else if (what === "endif") live.pop();
    else if (what) live.push(what === "ifdef" ? name in defines : !(name in defines));
    assert(live.length, "an #endif too many");
    return !what && live.every(Boolean);
  }).join("\n").replace(/\/\/.*$/gm, "") + (assert.equal(live.length, 1, "every #if has its #endif"), "");
}

test("far people have a program without cloth, face and soft shadow", () => {
  const far = said(plain), near = said(figure);
  for (const word of [/\bdress\(/, /foldSheet/, /ownShade/, /faceShade/, /gloss>0\./, /dye\+=shine/]) {
    assert.doesNotMatch(far, word);
    assert.match(near, word);
  }
  assert.match(far, /sunCoarse=true/);
  assert(far.length < near.length / 2, `${far.length} of ${near.length} characters`);
  assert.equal(plain.vertexShader, figure.vertexShader);
  assert.equal(plain.alphaToCoverage, true);
  assert(plain.defines.MOVES && figure.defines.MOVES);
});

test("the soft edge ends before the program of the far ones begins", () => {
  const [, from, to] = said(figure).match(/sunEase=1\.-smoothstep\((\d+)\.,(\d+)\.,range\)/);
  assert(+from < +to && +to < plainRange);
});

test("only the crowd pays for easing the edge", () => {
  assert.doesNotMatch(sunlightGLSL, /sunEase/);
  assert.match(sunlight(true), /sunEase/);
  assert.equal(sunlight(false), sunlightGLSL);
  assert.doesNotMatch(ground.fragmentShader, /sunEase/);
});
