import { centre, bearing } from "./domain/island-church.js";
import { drawOrder } from "./domain/draw-order.js";
import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { daylight } from "./lighting.js";
import { atmosphereGLSL, waveTime } from "./look.js";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";

export { centre, bearing };
// Four 0.2 s flashes 2.5 seconds apart every 15 seconds, local phase.
export function flash(t) {
  const phase = (t * 1000) % 15000;
  return phase < 7700 && phase % 2500 < 200;
}
export function churchCrown() {
  const pieces = [];
  const copper = 0x54807c,
    stone = 0xd4cabe,
    dark = 0x344647;
  function add(g, x, y, z, color, kind = 0) {
    const b = g.index ? g.toNonIndexed() : g;
    b.translate(x, y, z);
    const count = b.attributes.position.count,
      a = new Float32Array(count * 4);
    const c = new T.Color(color).convertLinearToSRGB();
    for (let j = 0; j < count; j++) a.set([c.r, c.g, c.b, kind], 4 * j);
    b.setAttribute("finish", new T.BufferAttribute(a, 4));
    pieces.push(b);
  }
  function column(r, s, b, t, col, kind = 0, segments = 32) {
    add(
      new T.CylinderGeometry(s, r, t - b, segments),
      0,
      (t + b) / 2,
      0,
      col,
      kind,
    );
  }
  // Projecting cornices follow the survey drum and square tower.
  for (const [h, w, d, c] of [
    [43.59, 12.58, 0.13, stone],
    [43.96, 12.75, 0.28, stone],
    [44.21, 13.04, 0.22, stone],
    [44.36, 13.23, 0.1, copper],
    [30.91, 12.59, 0.18, copper],
  ]) {
    add(new T.BoxGeometry(w, d, w - 0.08), -0.04, h, 0.1, c);
  }
  for (let i = 0; i < 4; i++) {
    const yaw = (i * Math.PI) / 2;
    const radial = (r, y) => [
      Math.sin(yaw) * r - 0.04,
      y,
      Math.cos(yaw) * r + 0.1,
    ];
    const circle = new T.TorusGeometry(1.33, 0.11, 6, 40).rotateY(yaw);
    add(circle, ...radial(6.095, 39.85), stone);
    for (const a of [0, Math.PI / 2]) {
      add(
        new T.BoxGeometry(2.36, 0.071, 0.056).rotateZ(a).rotateY(yaw),
        ...radial(6.155, 39.85),
        dark,
      );
    }
  }
  column(1.69, 1.56, 52.74, 53.01, copper);
  column(1.69, 1.69, 53.01, 53.15, dark);
  column(1.06, 1.06, 53.13, 53.49, copper);
  column(0.89, 0.89, 53.49, 54.53, 0x729498, 1, 16);
  column(1.05, 1.05, 54.53, 54.68, dark);
  column(1.08, 0.24, 54.68, 55.18, copper);
  column(0.122, 0.061, 55.16, 56.12, dark);
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8;
    for (const [r, b, h, w] of [
      [0.9, 53.43, 1.17, 0.041],
      [1.55, 53.14, 0.91, 0.025],
    ])
      add(
        new T.CylinderGeometry(w, w, h, 6),
        r * Math.sin(a),
        b + h / 2,
        r * Math.cos(a),
        dark,
      );
  }
  for (const y of [53.53, 54.04])
    add(
      new T.TorusGeometry(1.55, 0.026, 5, 32).rotateX(Math.PI / 2),
      0,
      y,
      0,
      dark,
    );
  const group = new T.Group();
  group.position.set(centre[0], 0, centre[1]);
  group.rotation.y = -bearing;
  const lamp = { value: 0 };
  const mesh = new T.Mesh(
    mergeGeometries(pieces),
    new T.ShaderMaterial({
      uniforms: { daylight, ...sunUniforms, lamp },
      vertexShader: `
    attribute vec4 finish;
    varying vec4 pigment; varying vec3 p,N;
    void main(){
      p=(modelMatrix*vec4(position,1.)).xyz;
      N=mat3(modelMatrix)*normal;
      pigment=finish;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,
      fragmentShader: `
    uniform bool daylight;
    uniform float lamp;
    varying vec4 pigment; varying vec3 p,N;
    ${sunlightGLSL}
    ${atmosphereGLSL}
    void main(){
      vec3 n=normalize(N), eye=cameraPosition-p;
      float sun=max(0.,dot(n,sunVector))*exposureAt(p,n,1.);
      vec3 c=pigment.rgb*(daylight?vec3(.67,.738,.85)+vec3(.54,.44,.33)*sun:vec3(.24,.316,.48));
      if(pigment.a>.5)c+=vec3(1.,.959,.86)*(lamp*4.+.04);
      gl_FragColor=vec4(airlight(eye,c),1.);
    }`,
    }),
  );
  mesh.layers.enable(1);
  mesh.layers.enable(2);
  group.add(mesh);
  const glow = new T.Mesh(
    new T.PlaneGeometry(1, 1),
    new T.ShaderMaterial({
      uniforms: { lamp, daylight },
      depthWrite: false,
      transparent: true,
      blending: T.CustomBlending, blendSrc: T.SrcAlphaFactor, blendDst: T.OneFactor,
      // Alpha says what stands still, see temporal.js. A car behind the light does not.
      blendSrcAlpha: T.ZeroFactor, blendDstAlpha: T.OneFactor,
      vertexShader: `varying vec2 v;
   void main(){
     v=uv-.5;
     vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);
     p.z+=1.02;
     p.xy+=position.xy*clamp(-p.z*.052,8.,115.);
     gl_Position=projectionMatrix*p;
   }`,
      fragmentShader: `varying vec2 v;uniform float lamp;uniform bool daylight;
    void main(){
      float r=dot(v,v);
      float halo=exp(-r*37.)*.34+exp(-r*540.)*.92;
      gl_FragColor=vec4(vec3(1.,.97,.865),halo*lamp*(daylight?.49:1.));
    }`,
    }),
  );
  glow.position.y = 54;
  glow.renderOrder = drawOrder.beacon;
  glow.layers.enable(2);
  group.add(glow);
  mesh.onBeforeRender = () => {
    lamp.value = flash(waveTime.value) ? 1 : 0;
  };
  group.release = () => {
    for (const m of group.children) {
      m.geometry.dispose();
      m.material.dispose();
    }
    group.removeFromParent();
  };
  return group;
}
