import * as T from "three";
import { atlas, shrub } from "./domain/foliage-atlas.js";
import { clipCopies } from "./survey-view.js";
import { coveredGLSL } from "./lit-shader.js";
import { cardOnly } from "./presentation/card-only.js";
import { touchScreen } from "./device.js";
import { crownLevel, crownLevels, crownPlots, usualCrown } from "./presentation/crown-groups.js";

// Trees from high above, where a crown is ten pixels wide or less: one point
// each, lit as a ball with a dark side. A point takes one vertex in WebGL and four
// in WebGPU (gpu/wgsl.js) where a card takes seven, so all the parks of the city can keep their trees. They are the
// trees of the cards, in a plain list: instances of one vertex took the graphics
// card far longer than as many vertices. A phone draws one point for up to eight.
export const pointsFrom = 950, pointsTo = 5200;
// Neighbours that are drawn or left out together.
const together = 16;
const reach = `${pointsFrom}.,${pointsFrom + 130}.`;
let material;
const size = new T.Vector4();

function crownMaterial(species, uniforms) {
  return new T.ShaderMaterial({
    uniforms: { ...uniforms, pixels: { value: 1 }, single: { value: false } },
    alphaToCoverage: true,
    vertexShader: `
    uniform float pixels;
    // Two turned radii and the height.
    attribute vec3 build,tint;
    #define instanceColor tint
    #define instanceMatrix mat4(vec4(build.x,0.,0.,0.),vec4(0.,build.z,0.,0.),vec4(build.y,0.,0.,0.),vec4(position,1.))
    ${species}
    varying vec4 shade,sunny;
    varying vec3 toSun;
    varying vec4 ball;
    void main(){
      vec3 center=(modelMatrix*vec4(position,1.)).xyz;
      float r=length(build.xy),h=build.z;
      center.y${atlas.middle < 0 ? "-" : "+"}=${Math.abs(atlas.middle)}*h;
      vec3 eye=cameraPosition-center;
      float range=length(eye),far=range*(isShrub?2.:1.);
      float keep=smoothstep(${reach},far)*(1.-smoothstep(${pointsTo - 900}.,${pointsTo}.,far));
      if(keep<.02){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;return;}
      eye/=range;
      float seed=seedOf(),bare=step(leafShare(),seed*.98+.01);
      // One look at the sun map. The soft edge takes up to 14, and on WebGPU every
      // corner of the square runs all of this, for a crown of a few pixels.
      sunCoarse=true;
      sunny.a=daylight?exposureAt(center+vec3(0.,.4*h,0.),vec3(0.,1.,0.),1.):0.;
      vec3 right=normalize(vec3(eye.z,0.,-eye.x)+vec3(.00001,0.,0.)),up=cross(eye,right);
      toSun=vec3(dot(right,sunVector),dot(up,sunVector),dot(eye,sunVector));
      vec3 leaf=mix(leafColor(seed,.5)*.88,twigColor()*.85,bare);
      #ifdef SNOW
      leaf=mix(leaf,fresh(),snowCover*(bare>.5?.5:.85));
      #endif
      // As expose() does it, but looking up the light of the place once.
      vec3 way=eye*range,at=center;
      vec4 city=daylight?cityLight(at,facingOf(way)):vec4(0.);
      sunHit=sunUsed=0.;
      shade.rgb=inAir(way,shown(leaf*(daylight?vec3(.84,.86,.98)*streetLight(at,city):vec3(.31,.38,.66))));
      sunny.rgb=shade.rgb;
      if(daylight){
        sunHit=sunUsed=1.;
        sunny.rgb=inAir(way,shown(leaf*vec3(1.42,1.36,1.22)*streetLight(at,city)));
      }
      gl_Position=projectionMatrix*viewMatrix*vec4(center,1.);
      // Seen from the side a crown is as tall as its height, from above as wide.
      vec2 half_=vec2(1.02*r,sqrt(r*r*eye.y*eye.y+.80*h*h*(1.-eye.y*eye.y)))*pixels/gl_Position.w;
      float most=max(half_.x,half_.y)+.5;
      gl_PointSize=2.*most;
      ball=vec4(most/half_,min(half_.x,half_.y),seed*40.);
      // Bare twigs let most of the ground through.
      shade.a=keep*mix(1.,.42,bare);
    }`,
    fragmentShader: `
    ${coveredGLSL}
    varying vec4 shade,sunny;
    varying vec3 toSun;
    varying vec4 ball;
    uniform bool daylight,single;
    void main(){
      vec2 q=(gl_PointCoord*2.-1.)*vec2(1.,-1.)*ball.xy;
      // Boughs stand out while they are wider than a pixel.
      float rough=smoothstep(2.,5.,ball.z);
      vec2 lump=vec2(sin(q.x*5.+ball.w)+sin(q.y*6.1-ball.w),sin(q.y*5.3+ball.w*1.7)+sin(q.x*6.7+ball.w));
      float rim=length(q)*(1.+.07*rough*lump.x);
      float cover=clamp((1.-rim)*ball.z+.5,0.,1.);
      if(cover<=0.)discard;
      vec2 n=q+.22*rough*lump;
      float ndl=dot(vec3(n,sqrt(max(0.,1.-dot(n,n)))),toSun);
      float sun=sunny.a*mix(.03,.97,smoothstep(-.25,.9,ndl))*(.90+.10*rough*lump.y);
      // The sky lights the top of the dark side. Mix that too, for a factor
      // on the shade would also brighten the haze in front of it.
      if(daylight)sun+=.06+.16*n.y;
      vec3 c=mix(shade.rgb,sunny.rgb,sun);
      // Coverage only. Blending took two thirds of the time of all crowns.
      gl_FragColor=vec4(c,covered(cover*shade.a));
      // A cached view that moves has one sample for each pixel.
      if(single){
        if(gl_FragColor.a<.4)discard;
        gl_FragColor.a=1.;
      }
    }`,
  });
}
function listOf({ count, instanceMatrix: { array: m }, instanceColor: { array: c }, boundingSphere }) {
  const position = new Float32Array(3 * count), build = new Float32Array(3 * count), tint = new Float32Array(3 * count);
  let n = 0;
  for (let i = 0; i < 3 * count; i += 3) {
    const at = i / 3 * 16;
    // Estimated trees in the sea are sunk below it.
    if (m[at + 13] < -50) continue;
    position[n] = m[at + 12]; position[n + 1] = m[at + 13]; position[n + 2] = m[at + 14];
    build[n] = m[at]; build[n + 1] = m[at + 8]; build[n + 2] = m[at + 5];
    tint[n] = c[i]; tint[n + 1] = c[i + 1]; tint[n + 2] = c[i + 2];
    n += 3;
  }
  const list = new T.BufferGeometry(), rows = { position: position.subarray(0, n), build: build.subarray(0, n), tint: tint.subarray(0, n) };
  const { levels: grown = [{ start: 0, count: n / 3 }], ...all } = touchScreen ? crownLevels(rows) : rows;
  const { levels, boxes, groups, ...lists } = crownPlots(all, grown, together, shrub);
  Object.assign(list.userData, { levels, boxes, groups });
  list.setDrawRange(0, levels[0].count);
  for (const [name, values] of Object.entries(lists)) list.setAttribute(name, new T.BufferAttribute(values, 3));
  list.boundingSphere = boundingSphere;
  // A crown is wider than its place. With the box houses can hide all of them.
  list.computeBoundingBox();
  list.boundingBox.expandByScalar(15);
  cardOnly(list);
  return list;
}
export function crownsAfar(cards, species, uniforms, bounds) {
  material ??= crownMaterial(species, uniforms);
  const points = new T.Points(listOf(cards), material);
  const { levels, boxes, groups } = points.geometry.userData;
  points.name = "Crowns from afar";
  points.userData.roomy = true;
  points.visible = false;
  points.raycast = () => {};
  // How far the shader draws a group: bushes are gone at half the distance of trees.
  const inReach = (i, eye) => {
    let close = 0, wide = 0;
    for (let a = 0; a < 3; a++) {
      const low = boxes[6 * i + a] - eye.getComponent(a), high = eye.getComponent(a) - boxes[6 * i + 3 + a];
      close += Math.max(low, high, 0) ** 2;
      wide += Math.max(Math.abs(low), Math.abs(high)) ** 2;
    }
    const least = groups[i] & 1 ? pointsFrom / 2 : pointsFrom, most = groups[i] & 2 ? pointsTo : pointsTo / 2;
    return wide > least * least && close < most * most;
  };
  clipCopies(points, together, (renderer, _, camera) => {
    const target = renderer.getRenderTarget();
    material.uniforms.single.value = !target?.samples;
    material.uniforms.pixels.value = .5 * renderer.getCurrentViewport(size).w * camera.projectionMatrix.elements[5];
    material.uniformsNeedUpdate = true;
    // Decided for the nearest crown of the tile.
    const { start, count } = levels[touchScreen ? crownLevel(usualCrown * material.uniforms.pixels.value / bounds.distanceToPoint(camera.position)) : 0];
    points.geometry.setDrawRange(start, count);
  }, inReach)(boxes);
  return points;
}
