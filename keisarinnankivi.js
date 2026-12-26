import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { addFootprints } from "./domain/footprints.js";
import { broadFirst, shownFrom } from "./broad-first.js";
import { sceneSize } from "./optics.js";
import { heightAt } from "./terrain.js";
import { daylight } from "./lighting.js";
import { atmosphereGLSL } from "./look.js";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";

// OSM memorial 1376320190. Dimensions estimated from the HAM reference.
export function memorial() {
  const pieces = [];
  function add(g, k = 0) {
    g.deleteAttribute("uv");
    g.setAttribute(
      "finish",
      new T.Float32BufferAttribute(
        new Float32Array(g.attributes.position.count).fill(k),
        1,
      ),
    );
    pieces.push(g);
  }
  function tier(y, h, b, t = b, k = 0) {
    const g = new T.CylinderGeometry(t / Math.SQRT2, b / Math.SQRT2, h, 4);
    add(g.rotateY(Math.PI / 4).translate(0, y + h / 2, 0), k);
  }
  function orb(x, y, z, w, h, d, k = 2, angle = 0, steps = 10) {
    add(
      new T.SphereGeometry(1, steps, Math.ceil(steps * 0.68))
        .scale(w, h, d)
        .rotateZ(angle)
        .translate(x, y, z),
      k,
    );
  }
  tier(-0.24, 0.39, 5.6);
  tier(0.15, 0.16, 4.92);
  tier(0.31, 0.17, 4.32);
  tier(0.48, 0.16, 3.8);
  tier(0.64, 0.26, 2.38);
  tier(0.9, 0.15, 2.36, 2.03);
  tier(1.05, 0.14, 2.05, 2.05, 1);
  tier(1.19, 1.56, 1.86);
  tier(2.75, 0.09, 1.96);
  tier(2.84, 0.17, 1.98, 2.16, 1);
  tier(3.01, 0.14, 2.21);
  tier(3.15, 0.22, 2.12, 1.47);
  tier(3.37, 0.11, 1.44, 1.44, 1);
  tier(3.48, 6.52, 1.31, 0.72);
  tier(10, 0.23, 0.72, 0.44);
  tier(10.23, 0.1, 0.54, 0.54, 1);
  orb(0, 10.76, 0, 0.49, 0.49, 0.49, 2, 0, 24);
  orb(0, 11.56, 0, 0.234, 0.38, 0.175);
  for (const side of [-1, 1]) {
    orb(0.115 * side, 11.87, 0, 0.085, 0.181, 0.086, 2, -side * 0.39);
    orb(0.204 * side, 12.01, 0, 0.109, 0.081, 0.09);
    orb(0.3 * side, 11.99, 0, 0.081, 0.032, 0.041, 3, -side * 0.34);
    orb(0.383 * side, 11.775, 0, 0.159, 0.319, 0.086, 2, -side * 0.87);
    for (let i = 0; i < 9; i++) {
      const f = i / 8;
      orb(
        side * (0.313 + f * 0.42),
        11.62 + f * 0.236,
        -0.02,
        0.067,
        0.25 + 0.087 * f,
        0.043,
        2,
        side * (0.4 + f * 0.53),
        8,
      );
    }
    orb(0, 11.55, 0.16 * side, 0.125, 0.165, 0.04, 3);
    for (const z of [-1, 1]) {
      const x = side * 1.68;
      add(
        new T.CylinderGeometry(0.076, 0.097, 0.58, 10).translate(
          x,
          0.93,
          z * 1.68,
        ),
        1,
      );
      orb(x, 1.247, z * 1.68, 0.112, 0.112, 0.112, 1);
      const curve = [];
      for (let j = 0; j <= 12; j++) {
        const u = j / 6 - 1;
        curve.push(new T.Vector3(z * 1.68, 0.824 + 0.35 * u * u, u * 1.68));
      }
      if (side < 0) for (const p of curve) [p.x, p.z] = [p.z, p.x];
      add(
        new T.TubeGeometry(new T.CatmullRomCurve3(curve), 16, 0.018, 5, false),
        1,
      );
    }
  }
  const stone = mergeGeometries(pieces), ends = broadFirst(stone.attributes.position.array, stone.index.array);
  const mesh = new T.Mesh(
    stone,
    new T.ShaderMaterial({
      uniforms: { daylight, ...sunUniforms },
      vertexShader: `
 attribute float finish;
 varying vec3 p,n,q;
 flat varying float k;
 void main(){
  k=finish;q=position;
  p=(modelMatrix*vec4(position,1.)).xyz;
  n=mat3(modelMatrix)*normal;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,
      fragmentShader: `
 uniform bool daylight;
 varying vec3 p,n,q;
 flat varying float k;
 ${atmosphereGLSL}
 ${sunlightGLSL}
 float fleck(vec3 v){
  v=fract(v*vec3(.1031,.11369,.13787));
  v+=dot(v,v.yzx+19.19);
  return fract((v.x+v.y)*v.z)-.5;
 }
 void main(){
  vec3 N=normalize(n),eye=cameraPosition-p;
  float sun=daylight?max(dot(N,sunVector),0.)*exposureAt(p,N,1.):0.;
  float spec=pow(max(0.,dot(N,normalize(normalize(eye)+sunVector))),31.);
  vec3 c=k<.5?vec3(.643,.45,.399):k<1.5?vec3(.212,.21,.205):k<2.5?vec3(.227,.282,.242):vec3(.876,.623,.22);
  if(k<.5){
    float m=length(eye);
    c*=1.+.27*fleck(floor(q*22.))*(1.-smoothstep(20.,57.,m))+.52*fleck(floor(q*109.))*(1.-smoothstep(6.,19.,m));
    c*=.81+.19*smoothstep(.0,.22,abs(q.y-2.75));
  }
  if(k==1.&&q.y>1.05&&q.y<3.01&&max(abs(q.x),abs(q.z))<1.13)
    c*=1.24+.32*cos((q.x+q.z)*58.);
  if(daylight)c=c*(.588+.15*N.y+.54*sun)+spec*sun*(k<.5?.083:.62);
  else c*=vec3(.39,.415,.518)+vec3(.684,.368,.134)*max(.0,dot(N,normalize(vec3(.44,-.54,.8))))*(.54+.46*exp(-abs(q.y-4.)*.2));
  gl_FragColor=vec4(airlight(eye,c),1.);
 }`,
    }),
  );
  mesh.name = "Keisarinnankivi";
  // The feathers of the eagle are gone long before the obelisk is. The sun keeps all.
  mesh.onBeforeRender = (renderer, _, camera) => stone.setDrawRange(0, camera.isOrthographicCamera ? Infinity
    : shownFrom(ends, camera.position.distanceTo(mesh.position), .5 * sceneSize(renderer).height * camera.projectionMatrix.elements[5]));
  mesh.position.set(856.37, heightAt(856.37, 739.4), 739.4);
  mesh.rotation.y = 0.046;
  mesh.layers.enable(1);
  const { x, y, z } = mesh.position, yaw = mesh.rotation.y;
  addFootprints([{ x, y, z, c: Math.cos(yaw), s: -Math.sin(yaw), boxes: [{ x: 0, z: 0, halfLength: 2.8, halfDepth: 2.8 }] }]);
  return mesh;
}
