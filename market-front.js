import * as T from "three";
import { drawOrder } from "./domain/draw-order.js";
import { daylight } from "./lighting.js";
import { atmosphereGLSL } from "./look.js";

// The long east wall of the Kasarmitori market hall. Horizontal measurements
// are pixels on the rectified survey strip (16 px/m), depth is inferred.
export function marketFront() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 128;
  const g = canvas.getContext("2d");
  g.fillStyle = "#123e77";
  g.fillRect(0, 0, 1024, 128);
  g.fillStyle = "#fff";
  g.font = "italic 900 101px Arial, sans-serif";
  g.fillText("S-MARKET", 32, 99);
  g.fillStyle = "#f3ce62";
  g.font = "bold 58px Arial, sans-serif";
  g.fillText("Kasarmitori", 650, 85, 341);
  const texture = new T.CanvasTexture(canvas);
  texture.anisotropy = 4;
  const xyz = [],
    panel = [],
    indices = [];
  function quad(a, b, c, d, kind) {
    const start = xyz.length / 3;
    let j = 0;
    for (const [x, y, z] of [a, b, c, d]) {
      xyz.push(
        527.78526 - (0.060721 * x) / 16 + 0.998155 * z,
        y,
        1047.68384 - (0.998155 * x) / 16 - 0.060721 * z,
      );
      panel.push(+(j === 1 || j === 2), +(j >= 2), kind);
      j++;
    }
    indices.push(start, start + 1, start + 2, start, start + 2, start + 3);
  }
  function frame(l, r, b, t, d, f, kind = 1) {
    quad([l, b, f], [r, b, f], [r, t, f], [l, t, f], kind);
    quad([l, b, d], [l, b, f], [l, t, f], [l, t, d], 0);
    quad([r, b, f], [r, b, d], [r, t, d], [r, t, f], 0);
    quad([l, t, f], [r, t, f], [r, t, d], [l, t, d], 2);
    quad([l, b, d], [r, b, d], [r, b, f], [l, b, f], 0);
  }
  // An opaque fascia covers the baked cast shadow behind the lettering.
  frame(30, 189, 15.31, 16.33, -0.03, 0.3, 3);
  for (let i = 0; i < 19; i++) {
    const x = 1.5 + 58.45 * i;
    for (const off of [-4, 0, 4])
      if (x + off > 0 && x + off < 1054)
        frame(x + off - 0.67, x + off + 0.67, 13.16, 15.51, 0, 0.24, 2);
  }
  for (const [l, r, n] of [
    [120, 181, 4],
    [410, 626, 12],
  ]) {
    // Dark transom behind the canopy masks the flat photographed rafters.
    frame(l - 1, r + 1, 11.91, 12.98, 0, 0.06, 0);
    frame(l, r, 12.95, 13.03, 0, 0.15);
    frame(l, r, 12.52, 12.63, 1.51, 1.62);
    for (let i = 0; i <= n; i++) {
      const x = l + ((r - l) * i) / n;
      if (i === 0 || i === n || i % 4 === 0)
        frame(x - 0.76, x + 0.76, 9.3, 12.57, 1.49, 1.6);
      for (const offset of [-0.54, 0.54]) {
        const a = x + offset;
        quad(
          [a, 12.9, 0.03],
          [a, 12.98, 0.03],
          [a, 12.62, 1.6],
          [a, 12.54, 1.6],
          1,
        );
      }
      quad(
        [x - 0.54, 12.98, 0.03],
        [x + 0.54, 12.98, 0.03],
        [x + 0.54, 12.62, 1.6],
        [x - 0.54, 12.62, 1.6],
        2,
      );
      if (i < n) {
        const h = x + (r - l) / n;
        quad(
          [x, 12.94, 0.04],
          [h, 12.94, 0.04],
          [h, 12.58, 1.56],
          [x, 12.58, 1.56],
          4,
        );
      }
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(xyz, 3));
  geo.setAttribute("panel", new T.Float32BufferAttribute(panel, 3));
  geo.setIndex(indices);
  const mat = new T.ShaderMaterial({
    uniforms: { daylight, signImage: { value: texture } },
    side: T.DoubleSide,
    transparent: true,
    forceSinglePass: true,
    vertexShader: `
    attribute vec3 panel;
    varying vec3 eye,board;
    void main(){
      board=panel; eye=cameraPosition-position;
      gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
    }`,
    fragmentShader: `
    uniform sampler2D signImage;
    uniform bool daylight;
    varying vec3 eye,board;
    ${atmosphereGLSL}
    void main(){
      float fade=1.-smoothstep(70.,96.,length(eye));
      if(fade<.005)discard;
      vec3 color=board.z<.5?vec3(.11,.126,.14):board.z<1.5?vec3(.29,.295,.286):vec3(.62,.605,.535);
      if(!daylight)color*=vec3(.39,.42,.55);
      if(board.z>3.5){
        vec3 ray=reflect(-normalize(eye),normalize(vec3(.23,1.,-.014)));
        color=mix(color,horizonColor(ray),.65);
      }else if(board.z>2.5)color=texture2D(signImage,board.xy).rgb;
      gl_FragColor=vec4(airlight(eye,color),fade);
    }`,
  });
  mat.addEventListener("dispose", () => texture.dispose());
  const mesh = new T.Mesh(geo, mat);
  mesh.renderOrder = drawOrder.marketSign;
  return mesh;
}
