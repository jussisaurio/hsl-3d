import * as T from "three";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";
import { daylight } from "./lighting.js";
import { atmosphereGLSL } from "./look.js";

import { gate, gateOrigin, gateAngle } from "./domain/passage.js";
export function jettyArch() {
  const verts = [],
    colors = [];
  function quad(a, b, c, d, k) {
    for (const p of [a, b, c, a, c, d]) {
      verts.push(...p);
      colors.push(k);
    }
  }
  const outline = [[-2.45, 1.58, -1, 0]];
  for (let i = 0; i <= 32; i++) {
    const a = Math.PI * (1 - i / 32);
    outline.push([
      2.45 * Math.cos(a),
      6.04 + 2.45 * Math.sin(a),
      Math.cos(a),
      Math.sin(a),
    ]);
  }
  outline.push([2.45, 1.58, 1, 0]);
  for (let i = 1; i < outline.length; i++) {
    const point = (j, r, z) => {
      const [x, y, a, b] = outline[j];
      return [x + a * r, y + b * r, z];
    };
    const a = i - 1,
      b = i;
    quad(
      point(a, 0, 6.8),
      point(b, 0, 6.8),
      point(b, 0, 19.18),
      point(a, 0, 19.18),
      0,
    );
    for (const [z, s] of [
      [6.8, -1],
      [19.18, 1],
    ]) {
      const front = z + s * 0.27;
      quad(
        point(a, 0, z),
        point(b, 0, z),
        point(b, 0, front),
        point(a, 0, front),
        1,
      );
      quad(
        point(a, 0, front),
        point(b, 0, front),
        point(b, 0.47, front),
        point(a, 0.47, front),
        i % 2 === 0 ? 2 : 1,
      );
      quad(
        point(a, 0.47, front),
        point(b, 0.47, front),
        point(b, 0.47, z - s * 0.08),
        point(a, 0.47, z - s * 0.08),
        1,
      );
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(verts, 3));
  geo.setAttribute("tone", new T.Float32BufferAttribute(colors, 1));
  const mesh = new T.Mesh(
    geo,
    new T.ShaderMaterial({
      uniforms: { daylight, ...sunUniforms },
      side: T.DoubleSide,
      vertexShader: `
    attribute float tone;
    flat varying float finish;
    varying vec3 p,local;
    void main(){
      p=(modelMatrix*vec4(position,1.)).xyz;
      local=position; finish=tone;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,
      fragmentShader: `
    uniform bool daylight;
    flat varying float finish;
    varying vec3 p,local;
    ${sunlightGLSL}
    ${atmosphereGLSL}
    void main(){
      vec3 n=normalize(cross(dFdx(p),dFdy(p)));
      float sun=max(dot(n,sunVector),0.)*exposureAt(p,n,1.);
      float deep=min(1.,abs(local.z-13.)/6.);
      vec3 c=finish<.5?vec3(.698,.53,.42):vec3(.91,.835,.736)*(.85+.07*finish);
      if(local.y<6.)c*=.84+.16*smoothstep(.0,.033,abs(fract(local.y*1.74)-.5));
      c*=daylight?vec3(.69,.754,.84)*(.37+.63*deep)+vec3(.51,.42,.29)*sun:vec3(.34,.23,.17)+vec3(.33,.16,.069)*(1.-deep);
      gl_FragColor=vec4(airlight(cameraPosition-p,c),1.);
    }`,
    }),
  );
  mesh.position.set(gateOrigin[0], 0, gateOrigin[1]);
  mesh.rotation.y = -gateAngle;
  mesh.layers.enable(1);
  mesh.layers.enable(2);
  return mesh;
}
