import { terminal } from "./domain/survey-landmarks.js";
import * as T from "three";
import { daylight } from "./lighting.js";
import { atmosphereGLSL } from "./look.js";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";

// Measured in the local survey frame, including its small scale correction.
const scale = 1 / (terminal.east ** 2 + terminal.south ** 2);
const metal = 0x9ca6ad,
  edge = 0xd4d8da,
  dark = 0x37434d,
  concrete = 0x96948f;
export function terminalParts() {
  const parts = [];
  function beam(x, y, z, w, h, d, color, angle = 0, slope = 0, emit = 0) {
    const q = new T.Quaternion().setFromEuler(
      new T.Euler(0, -Math.atan2(terminal.south, terminal.east) - angle, slope, "YXZ"),
    );
    const mat = new T.Matrix4().compose(
      new T.Vector3(
        terminal.x + (terminal.east * x - terminal.south * z) * scale,
        y,
        terminal.z + (terminal.south * x + terminal.east * z) * scale,
      ),
      q,
      new T.Vector3(w, h, d),
    );
    parts.push({ mat, color, emit });
  }
  // Curtain wall follows four measured folds along the seaward elevation.
  const corners = [
    [-37.97, 67.02, 19.24],
    [-3.44, 53.03, 25.31],
    [8.4, 50.51, 26.29],
    [23.88, 53.07, 25.31],
    [58.42, 67.16, 19.14],
  ];
  for (let i = 1; i < corners.length; i++) {
    const [x, z, y] = corners[i - 1],
      [u, v, h] = corners[i];
    const a = Math.atan2(v - z, u - x),
      l = Math.hypot(u - x, v - z),
      count = Math.round(l / 1.56);
    function face(t, b, offset, w, height, d, c, s = 0, e = 0) {
      beam(
        x + (u - x) * t - Math.sin(a) * offset,
        b,
        z + (v - z) * t + Math.cos(a) * offset,
        w,
        height,
        d,
        c,
        a,
        s,
        e,
      );
    }
    face(0.5, 11.67, 0.04, l, 0.33, 0.41, dark);
    face(0.5, 11.91, 0.16, l, 0.14, 0.21, edge);
    const incline = Math.atan2(h - y, l);
    face(
      0.5,
      (y + h) / 2 - 0.32,
      0.1,
      Math.hypot(l, h - y),
      0.57,
      0.3,
      metal,
      incline,
    );
    face(
      0.5,
      (y + h) / 2 - 0.63,
      0.18,
      Math.hypot(l, h - y),
      0.058,
      0.09,
      edge,
      incline,
      1,
    );
    for (let k = 0; k < count; k++) {
      const t = k / count,
        top = y + (h - y) * t;
      face(t, (top + 11.62) / 2, 0.035, 0.063, top - 11.62, 0.145, dark);
      if (k % 4 === 0)
        face(t, (top + 11.7) / 2, 0.158, 0.104, top - 11.7, 0.22, metal);
    }
    // Twin rows of concrete piers below the projecting wings.
    if (i === 1 || i === 4) {
      for (const t of [0.18, 0.55, 0.88]) {
        face(t, 6.45, -3, 0.82, 10.48, 1.08, concrete);
        face(t, 11.18, -3, 1.38, 0.96, 2.1, dark);
        face(t, 3.06, -3, 1.09, 1.12, 1.37, concrete);
        face(t, 3.72, -3, 0.93, 0.27, 1.16, 0xe7a62f);
      }
    }
  }
  // Public entrance. Low doors and warm light strips behind the canopy.
  const front = (x, y, w, h, d, c, off = 0.18, e = 0) =>
    beam(10.415 + x, y, -64.64 + 0.00234 * x - off, w, h, d, c, 0.00234, 0, e);
  for (let i = -9; i <= 9; i++) {
    front(
      i * 1.55,
      11.3,
      0.085,
      16.35,
      0.18,
      i % 3 === 0 ? metal : dark,
      0.088,
    );
    if (i % 3 === 0) front(i * 1.55, 15.28, 0.14, 8.48, 0.36, edge, 0.24);
  }
  for (const y of [6.65, 10.8, 15.2, 19.49])
    front(0, y, 29.88, 0.124, 0.23, metal, 0.12);
  front(0, 11.38, 29.94, 1.15, 0.42, 0x714832, 0.24);
  for (let i = -95; i <= 95; i++)
    front(
      i * 0.155,
      11.38,
      0.129,
      1.12,
      0.055,
      i % 3 ? 0xaf7c52 : 0xb1845b,
      0.474,
    );
  front(0, 10.84, 29.92, 0.057, 0.086, edge, 0.49, 1);
  front(0, 19.6, 30.2, 0.23, 0.44, edge, 0.16);
  for (const x of [-9.3, -3.1, 3.1, 9.3]) {
    front(x, 6.23, 4.76, 0.64, 1.26, dark, 0.72);
    front(x, 5.92, 4.54, 0.08, 0.23, edge, 1.2, 1);
    front(x, 6.22, 4.4, 0.54, 0.05, 0x96def4, 1.37, 2);
    for (const s of [-1, 1]) {
      front(x + s * 2.25, 4.48, 0.14, 3.08, 1.25, metal, 0.72);
      front(x + s * 0.045, 4.48, 0.075, 2.92, 0.122, metal, 0.33);
      front(x + s * 1.12, 3.34, 2.19, 0.24, 0.135, metal, 0.33);
      front(x + s * 1.12, 4.44, 2.19, 0.078, 0.135, edge, 0.33);
      front(x + s * 0.17, 4.4, 0.046, 0.64, 0.077, edge, 0.44);
    }
  }
  return parts;
}
function wayfinding() {
  const panel = document.createElement("canvas");
  panel.width = 1024;
  panel.height = 128;
  const c = panel.getContext("2d");
  c.fillStyle = "#063558";
  c.fillRect(0, 0, 1024, 128);
  c.fillStyle = "#0078ad";
  c.fillRect(0, 0, 160, 128);
  c.textAlign = "center";
  c.fillStyle = "#ffffff";
  c.font = "700 91px Arial";
  c.fillText("T2", 80, 96);
  c.font = "600 65px Arial";
  c.fillText("Länsiterminaali", 521, 87, 652);
  c.font = "bold 100px Arial";
  c.fillText("↑", 938, 93);
  const texture = new T.CanvasTexture(panel);
  texture.anisotropy = 4;
  return texture;
}
export function terminalFrame(sign = wayfinding()) {
  const parts = terminalParts(),
    geo = new T.BoxGeometry();
  geo.setAttribute(
    "emit",
    new T.InstancedBufferAttribute(
      Float32Array.from(parts, (p) => p.emit),
      1,
    ),
  );
  const mat = new T.ShaderMaterial({
    uniforms: { daylight, signMap: { value: sign }, ...sunUniforms },
    vertexShader: `
    attribute float emit;
    flat varying vec3 pigment;
    flat varying float strip;
    varying vec3 p;
    varying vec2 panelUV;
    void main(){
      p=(instanceMatrix*vec4(position,1.)).xyz;
      panelUV=uv; pigment=instanceColor; strip=emit;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,
    fragmentShader: `
    uniform bool daylight;
    uniform sampler2D signMap;
    flat varying vec3 pigment;
    flat varying float strip;
    varying vec3 p;
    varying vec2 panelUV;
    ${atmosphereGLSL}
    ${sunlightGLSL}
    void main(){
      vec3 n=normalize(cross(dFdx(p),dFdy(p)));
      float sunlight=max(dot(n,sunVector),0.)*exposureAt(p,n,1.);
      vec3 c=pigment*(daylight?vec3(.62,.72,.84)+vec3(.57,.48,.36)*sunlight:vec3(.26,.32,.44));
      if(strip>0.)c=strip>1.?texture2D(signMap,panelUV).rgb*(daylight?1.:1.15):vec3(1.,.79,.57)*(daylight?1.:1.65);
      gl_FragColor=vec4(airlight(cameraPosition-p,c),1.);
    }`,
  });
  mat.addEventListener("dispose", () => sign.dispose());
  const mesh = new T.InstancedMesh(geo, mat, parts.length);
  parts.forEach(({ mat, color }, i) => {
    mesh.setMatrixAt(i, mat);
    mesh.setColorAt(i, new T.Color(color).convertLinearToSRGB());
  });
  mesh.computeBoundingSphere();
  mesh.layers.enable(1);
  mesh.layers.enable(2);
  return mesh;
}
