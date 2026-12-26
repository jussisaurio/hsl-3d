import assert from "node:assert/strict";
import { test } from "node:test";
import { litSource } from "../lit-shader.js";
import { duskOnce } from "../gpu/dusk-once.js";
import { translate } from "../gpu/wgsl.js";
import { apart, run } from "./glsl-run.js";

// Both runs of a material at dusk in one. On numbers the result has to be the same.
const head = "#version 300 es\nprecision highp float;\nuniform mat3 viewMatrix;uniform vec3 cameraPosition;\n";
const vertex = head + "in vec3 position;out vec3 p;void main(){p=position;gl_Position=vec4(position,1.);}";
const wrapped = (body, more = "") => head + "#define texture2D texture\n#define gl_FragColor colour\nout vec4 colour;in vec3 p;uniform sampler2D image;\n" +
  litSource("uniform bool daylight;\n" + more + "\nvoid main(){" + body + "}", "fragment", true);
function trees(fragment) {
  const list = [], words = translate(vertex, fragment, { once: (tree) => { list.push([tree, duskOnce(tree)]); return list.at(-1)[1]; } });
  return { before: list[1][0], after: list[1][1], text: words.fragment };
}
function same(body, more) {
  const { before, after, text } = trees(wrapped(body, more));
  assert.notEqual(before, after, "it is one run now");
  let sampled = [0, 0];
  for (let seed = 1; seed <= 40; seed++) {
    const a = run(before, seed, true), b = run(after, seed);
    assert.equal(a.gone, b.gone);
    assert.ok(apart(a.out, b.out) < 1e-6, `seed ${seed}: ${JSON.stringify(a.out)} and ${JSON.stringify(b.out)}`);
    sampled = [sampled[0] + a.sampled, sampled[1] + b.sampled];
  }
  return { text, sampled };
}
const picture = "texture2D(image,p.xy)";

test("a picture that both need is read once", () => {
  const { sampled } = same(`vec3 c=${picture}.rgb;c*=daylight?vec3(.9):vec3(.2,.3,.4);gl_FragColor=vec4(c,1.);`);
  assert.equal(sampled[0], 2 * sampled[1]);
});

test("what one has written the other does not read", () => {
  same("vec3 c=p;c=c*(daylight?2.:3.)+c.zxy;c.xy=c.yx;c+=daylight?c:c*c;gl_FragColor=vec4(c,1.);");
});

test("a structure is two only where the light is in it", () => {
  const { sampled } = same("Wall w=read(p.xy);gl_FragColor=vec4(tone(w)*w.sun,w.wide);",
    `struct Wall{float wide;vec3 sun;bool lit;};
     Wall read(vec2 q){Wall w;w.wide=q.x*q.x;w.sun=sunVector;w.lit=daylight&&q.y>.2;return w;}
     vec3 tone(Wall w){if(w.wide>.5)return texture2D(image,vec2(w.wide)).rgb;return w.lit?vec3(w.wide):vec3(.1);}`);
  assert.ok(sampled[0] && sampled[0] === 2 * sampled[1]);
});

test("each may leave a function at its own time", () => {
  same("gl_FragColor=vec4(shade(p),seen);", `float seen=0.;
     vec3 shade(vec3 q){float d=dot(q,sunVector);if(d<=0.){seen=.5;return q;}
      if(q.x>.4){if(daylight)return q*2.;seen+=d;}
      vec3 c=texture2D(image,q.xy).rgb*d;if(q.y>.5)return c;seen=d;return c.zyx;}`);
});

test("loops count for both, and one may sit out a round", () => {
  same(`vec3 c=p;for(int i=0;i<4;i++){c+=.1*${picture}.rgb;if(daylight)continue;if(c.x>1.1)continue;c.y+=float(i);}
     for(int i=0;i<3;i++){if(c.z>.8)break;c*=1.2;}gl_FragColor=vec4(c,1.);`);
});

test("values that a function hands back by its parameters stay apart", () => {
  same("float a=p.x,b=0.;vec3 c=both(a,b);gl_FragColor=vec4(c+a,b);", `vec3 both(inout float a,out float b){a*=2.;b=daylight?a:.3;if(b>.5)a+=b;return vec3(a,b,1.);}`);
});

test("names that return in an inner block mean what they meant", () => {
  same("float s=p.x;if(p.y>.3){float s=daylight?1.:p.z;gl_FragColor.x=s;}else{float s=2.;gl_FragColor.y=s*(daylight?1.:.5);}gl_FragColor.zw=vec2(s);");
});

test("a pixel that is thrown away is thrown away once", () => {
  same("if(p.x>.6)discard;gl_FragColor=vec4(daylight?p:p.zxy,1.);");
});

test("any other shader stays as it is", () => {
  let seen;
  translate(vertex, head + "in vec3 p;out vec4 c;void main(){c=vec4(p,1.);}", { once: (tree) => { seen = duskOnce(tree) === tree; return tree; } });
  assert.ok(seen);
});
