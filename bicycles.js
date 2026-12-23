import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { atmosphereGLSL } from "./look.js";
import { uploadInstances } from "./fleet-buffers.js";
import { daylight } from "./lighting.js";
import { lampGLSL, lampUniforms } from "./street-irradiance.js";
import { snowGLSL } from "./snow.js";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";

const capacity = 240, reach = 95;
// Stands along the kerb in metres. The slant leaves every bicycle 0.7 m of
// its own, wider than a handlebar, and keeps it inside the parking lane.
export const rack = Object.freeze({ stands: 5, pitch: 0.88, slant: 0.66 });
const frames = [[0.05, 0.055, 0.06], [0.13, 0.19, 0.27], [0.34, 0.07, 0.06], [0.72, 0.73, 0.72], [0.1, 0.26, 0.2], [0.42, 0.34, 0.17], [0.3, 0.31, 0.33]];

// A plain city bicycle, 1.75 m long along Z, standing on Y.
export function bicycle() {
  const parts = [], wheel = 0.335, axle = 0.53;
  function add(g, finish) {
    g.deleteAttribute("uv");
    g = g.index ? g.toNonIndexed() : g;
    g.setAttribute("finish", new T.BufferAttribute(new Float32Array(g.attributes.position.count).fill(finish), 1));
    parts.push(g);
  }
  function tube(finish, radius, [x, y, z], [u, v, w]) {
    const from = new T.Vector3(x, y, z), to = new T.Vector3(u, v, w), along = to.clone().sub(from);
    const g = new T.CylinderGeometry(radius, radius, along.length(), 5, 1, true);
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), along.normalize()));
    add(g.translate(...from.add(to).multiplyScalar(0.5)), finish);
  }
  for (const z of [-axle, axle]) {
    add(new T.TorusGeometry(wheel, 0.021, 5, 24).rotateY(Math.PI / 2).translate(0, wheel + 0.02, z), 1);
    add(new T.TorusGeometry(wheel - 0.027, 0.008, 3, 20).rotateY(Math.PI / 2).translate(0, wheel + 0.02, z), 2);
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 4 + 0.2, y = Math.cos(a) * 0.31, d = Math.sin(a) * 0.31;
      tube(2, 0.0035, [0.02, 0.355 - y, z - d], [-0.02, 0.355 + y, z + d]);
    }
    add(new T.TorusGeometry(wheel + 0.045, 0.02, 3, 8, 2.3).rotateY(Math.PI / 2).translate(0, wheel + 0.02, z), 0);
  }
  const crank = [0, 0.3, -0.06], seat = [0, 0.86, -0.2], head = [0, 0.83, 0.33], hub = [0, 0.355, -axle];
  tube(0, 0.018, crank, seat);
  tube(0, 0.02, crank, head);
  tube(0, 0.016, [0, 0.62, -0.14], head);
  tube(0, 0.01, hub, crank);
  tube(0, 0.01, hub, [0, 0.7, -0.165]);
  tube(0, 0.014, head, [0, 0.355, axle]);
  tube(2, 0.012, seat, [0, 0.95, -0.225]);
  tube(2, 0.012, head, [0, 1.03, 0.27]);
  for (const x of [-1, 1]) {
    tube(2, 0.011, [0, 1.03, 0.27], [x * 0.22, 1.05, 0.24]);
    tube(1, 0.016, [x * 0.22, 1.05, 0.24], [x * 0.28, 1.04, 0.1]);
    tube(2, 0.007, [x * 0.07, 0.355, -axle], [x * 0.06, 0.73, -axle - 0.02]);
  }
  add(new T.BoxGeometry(0.13, 0.015, 0.34).translate(0, 0.74, -axle - 0.02), 2);
  add(new T.SphereGeometry(0.5, 7, 4).scale(0.17, 0.08, 0.27).translate(0, 0.965, -0.23), 1);
  add(new T.CylinderGeometry(0.085, 0.085, 0.012, 10).rotateZ(Math.PI / 2).translate(0.035, 0.3, -0.06), 2);
  // Its stand, a bent steel tube on two plates, to the right of the frame.
  const side = -0.17;
  for (const z of [-0.3, 0.42]) {
    tube(3, 0.024, [side, 0, z], [side, 0.68, z]);
    add(new T.BoxGeometry(0.14, 0.012, 0.14).translate(side, 0.006, z), 3);
    tube(3, 0.024, [side, 0.68, z], [side, 0.76, z < 0 ? z + 0.08 : z - 0.08]);
  }
  tube(3, 0.024, [side, 0.76, -0.22], [side, 0.76, 0.34]);
  return mergeGeometries(parts);
}

export function bicycles(group) {
  const material = new T.ShaderMaterial({
    side: T.DoubleSide,
    uniforms: { daylight, ...sunUniforms, ...lampUniforms },
    vertexShader: `
attribute float finish;
varying vec3 world,norm,pigment;
varying float kind;
void main(){
 vec3 p=position,n=normal;
 if(finish<2.5){
   // An empty stand has no colour. Bicycles never stand quite alike.
   if(instanceColor.r<0.)p=vec3(0.);
   float vary=fract(sin(dot(instanceMatrix[3].xz,vec2(12.99,78.23)))*4375.5);
   float a=(vary-.5)*.10,lean=.045+.03*vary;
   p.x-=p.y*lean;
   p.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*p.xz;
   p.z+=(vary-.5)*.22;
   n.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*n.xz;
 }
 world=(instanceMatrix*vec4(p,1.)).xyz;
 norm=mat3(instanceMatrix)*n;
 kind=finish;
 pigment=finish<.5?instanceColor:finish<1.5?vec3(.035):finish<2.5?vec3(.42,.43,.45):vec3(.50,.52,.54);
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,
    fragmentShader: `
uniform bool daylight;
varying vec3 world,norm,pigment;
varying float kind;
${sunlightGLSL}
${lampGLSL}
${atmosphereGLSL}
${snowGLSL}
void main(){
 vec3 eye=cameraPosition-world,n=normalize(norm),view=normalize(eye);
 if(!gl_FrontFacing)n=-n;
 float hit=exposureAt(world,n,1.),sun=hit*max(0.,dot(n,sunVector));
 float shine=pow(max(0.,dot(n,normalize(sunVector+view))),kind<1.5?50.:24.)*hit;
 vec3 light=daylight?mix(vec3(.39,.385,.375),vec3(.76,.83,.92),.5+.5*n.y)+vec3(.70,.60,.52)*sun
   :mix(vec3(.20,.175,.175),vec3(.38,.385,.47),.5+.5*n.y)+1.35*localLamp(world,n,view,.4);
 vec3 c=pigment*light+(daylight?.5*shine:0.);
 #ifdef SNOW
 c=snowOn(c,n,sun,world.xz*3.);
 #endif
 gl_FragColor=vec4(airlight(eye,c),1.);
}`,
  });
  const mesh = new T.InstancedMesh(bicycle(), material, capacity);
  mesh.name = "Bicycles";
  mesh.count = 0;
  mesh.visible = mesh.frustumCulled = false;
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
  mesh.setColorAt(0, new T.Color());
  group.add(mesh);
  const local = new T.Matrix4(), slot = new T.Matrix4();
  let eye;
  return {
    begin(from) {
      eye = from;
      mesh.count = 0;
    },
    // A rack takes the place of one car, with some of its stands empty.
    add({ x, z, bikes, seed, matrix }) {
      const { stands, pitch, slant } = rack;
      if ((x - eye.x) ** 2 + (matrix[13] - eye.y) ** 2 + (z - eye.z) ** 2 > reach * reach || mesh.count + stands > capacity) return false;
      slot.fromArray(matrix);
      const { array } = mesh.instanceColor;
      for (let i = 0, free = stands - bikes; i < stands; i++) {
        const vary = (seed * (i + 3) * 37.7) % 1, empty = free > 0 && vary * (stands - i) < free;
        if (empty) free--;
        local.makeRotationY(Math.PI / 2 + slant).setPosition(0, 0, (i - (stands - 1) / 2) * pitch);
        const n = mesh.count++, rgb = frames[Math.floor(vary * 97) % frames.length];
        mesh.setMatrixAt(n, local.premultiply(slot));
        for (let k = 0; k < 3; k++) array[n * 3 + k] = empty ? -1 : rgb[k];
      }
      return true;
    },
    finish() {
      mesh.visible = mesh.count > 0;
      if (!mesh.count) return;
      uploadInstances(mesh.instanceMatrix, mesh.count);
      uploadInstances(mesh.instanceColor, mesh.count);
    },
  };
}
