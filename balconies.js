import * as T from "three";
import { boxCopies, clipCopies } from "./survey-view.js";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";
import { daylight, season } from "./lighting.js";
import { atmosphereGLSL } from "./look.js";

export { balconyPage } from "./domain/survey-sites.js";

// Rectified elevation of survey triangles 256 and 257. Dimensions along
// the wall are in photo pixels (16 per metre), projection is estimated.
export function balconies(grain) {
  const parts = [],
    white = [0.855, 0.837, 0.781],
    slab = [0.632, 0.624, 0.595],
    metal = [0.295, 0.285, 0.255],
    cap = [0.52, 0.535, 0.516];
  function box(left, right, top, bottom, back, front, color) {
    parts.push({
      x: (left + right) / 32,
      y: -(top + bottom) / 32,
      z: (back + front) / 2,
      w: (right - left) / 16,
      h: (bottom - top) / 16,
      d: front - back,
      color,
    });
  }
  // The projection in the original oblique photograph includes a second
  // silhouette of every balcony. Resurface only the measured upper wall.
  box(1, 774, 9, 287, -0.045, 0.027, [0.856, 0.815, 0.709]);
  box(1, 774, 7.8, 9.3, 0.01, 0.16, cap);
  box(1, 774, 286, 287, 0.012, 0.12, slab);
  for (const [left, right, pier] of [
    [51, 109, 66],
    [207, 294, 252],
    [390, 477, 435],
    [572, 658, 617],
  ]) {
    box(left, right, 9, 58, 0.028, 0.111, slab);
    for (const [floor, i] of [287, 242, 197, 151, 106].map((v, i) => [v, i])) {
      box(left, right, floor - 3, floor, 0, 1.63, slab);
      box(left, right, floor - 18, floor - 2, 1.5, 1.61, white);
      box(left, right, floor - 18.7, floor - 18, 1.47, 1.65, cap);
      box(left, right, floor - 3.7, floor - 3, 1.615, 1.643, metal);
      for (const a of [left, right - 1.6]) {
        box(a, a + 1.6, floor - 18, floor - 3, 0.02, 1.51, white);
        box(a - 0.25, a + 1.85, floor - 18.7, floor - 18, 0, 1.55, cap);
      }
      for (let a = left + 14; a < right - 2; a += 14)
        box(a, a + 0.29, floor - 18, floor - 4, 1.609, 1.621, slab);
      // Continuous central divider and a narrow rainwater leader.
      box(pier - 12, pier + 12, floor - 46, floor - 3, 0.04, 1.53, white);
      box(pier + 11, pier + 12.6, floor - 45, floor, 1.5, 1.665, cap);
      if (Math.sin(i * 37 + right) > 0.26) {
        box(
          right - 14,
          right - 3,
          floor - 19,
          floor - 14,
          1.61,
          1.84,
          [0.5, 0.273, 0.185],
        );
        box(
          right - 14.4,
          right - 2.6,
          floor - 20,
          floor - 19,
          1.6,
          1.86,
          [0.29, 0.17, 0.126],
        );
        for (let j = 0; j < 45; j++) {
          const t = j * 2.39996 + i + right;
          const u = right - 13.9 + (j % 9) * 1.21;
          const len = 1.65 + Math.sin(t) * 0.67;
          const flower = j % 8 === 0;
          box(
            u,
            u + 0.94,
            floor - 20 - len * 1.52,
            floor - 19.8,
            1.71,
            1.75,
            flower
              ? [0.83, 0.21, -0.157]
              : [0.16 + 0.065 * Math.sin(t), 0.32 + 0.11 * Math.cos(t), -0.109],
          );
          parts.at(-1).tilt = t;
        }
      }
    }
    box(left - 1, right + 1, 58, 62, 0, 1.71, slab);
    box(left - 1, right + 1, 57.4, 59, 0, 1.74, metal);
  }
  for (const x of [6, 150, 332, 514, 695, 773]) {
    box(x, x + 1.6, 7, 301, 0.015, 0.133, metal);
    for (let y = 18; y < 286; y += 45)
      box(x - 0.18, x + 1.78, y, y + 1, 0.012, 0.15, cap);
  }
  const mat = new T.ShaderMaterial({
    uniforms: { daylight, season, ...sunUniforms, grain },
    vertexShader: `
 uniform vec2 season;
 varying vec3 pos,N,tint;
 void main(){
   // Plants in the boxes have a negative blue. They wither with the trees.
   vec4 p=instanceMatrix*vec4(position*(instanceColor.b<0.?smoothstep(.0,.7,season.x):1.),1.);
   pos=p.xyz;
   N=normalize(mat3(instanceMatrix)*normal);
   tint=abs(instanceColor);
   gl_Position=projectionMatrix*viewMatrix*p;
 }`,
    fragmentShader: `
 varying vec3 pos,N,tint;
 uniform sampler2D grain;
 uniform bool daylight;
 ${sunlightGLSL}
 ${atmosphereGLSL}
 void main(){
  vec3 eye=cameraPosition-pos;
  float sun=exposureAt(pos,N,1.)*max(0.,dot(N,sunVector));
  float d=dot(pos.xz-vec2(-781.12039,-815.10386),vec2(.81942387,-.57318803));
  float ao=mix(.78,1.,smoothstep(.0,1.55,d))*(.87+.13*N.y);
  float x=dot(pos.xz-vec2(-781.12039,-815.10386),vec2(-.57318803,-.81942387));
  float bay=x<9.?abs(x-5.)+.88:abs(mod(x-9.97,11.44)-5.72);
  float height=29.5551-pos.y;
  if(d<.039){
   float shadow=(1.-smoothstep(2.48,3.54,bay))*smoothstep(3.13,3.91,height);
   float lift=1.-smoothstep(.01,.84,abs(mod(height+.46,2.833)-1.416));
   ao*=1.24-shadow*(.24+.32*lift);
   float gap=abs(fract(height/2.833+.165)-.5);
   ao*=1.-.19*(1.-smoothstep(.001,.01,gap));
  }
  vec2 uv=vec2(dot(pos.xz,vec2(-.57318803,-.81942387)),pos.y)+d*.74;
  float grit=texture2D(grain,uv*.17).r-.5;
  float traces=texture2D(grain,uv*vec2(.09,.004)).r-.5;
  vec3 light=daylight?vec3(.69,.78,.87)*ao+sun*vec3(.5,.42,.3):vec3(.276,.362,.531)*ao;
  vec3 c=tint*light*(1.+.085*grit+.043*traces);
  #ifdef SNOW
  c=snowCap(c,eye);
  #endif
  gl_FragColor=vec4(airlight(eye,c),1.);
 }`,
  });
  const mesh = new T.InstancedMesh(new T.BoxGeometry(), mat, parts.length);
  const nx = 0.81942387,
    nz = -0.57318803;
  parts.forEach(({ x, y, z, w, h, d, color }, i) => {
    mesh.setMatrixAt(
      i,
      new T.Matrix4().set(
        nz * w,
        0,
        nx * d,
        -781.120387 + nz * x + nx * z,
        0,
        h,
        0,
        29.555105 + y,
        -nx * w,
        0,
        nz * d,
        -815.103864 - nx * x + nz * z,
        0,
        0,
        0,
        1,
      ),
    );
    if (parts[i].tilt !== undefined) {
      const t = parts[i].tilt;
      const m = new T.Matrix4();
      mesh.getMatrixAt(i, m);
      const rot = new T.Matrix4().makeRotationFromEuler(
        new T.Euler(0.87 * Math.sin(t), t, 0.7 * Math.cos(t)),
      );
      m.scale(new T.Vector3(1 / w, 1 / h, 1 / d))
        .multiply(rot)
        .scale(new T.Vector3(w, h, d));
      mesh.setMatrixAt(i, m);
    }
    mesh.setColorAt(i, new T.Color(...color));
  });
  mesh.name = "Ruusulankatu balconies";
  mesh.layers.enable(1);
  clipCopies(mesh, 8)(boxCopies(mesh, 8));
  return mesh;
}
