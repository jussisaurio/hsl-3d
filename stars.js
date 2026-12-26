import * as T from "three";
import { drawOrder } from "./domain/draw-order.js";
import { brightStars } from "./domain/bright-stars.js";
import { cloudMapGLSL } from "./cloud-sky.js";
import { skyUniforms, waveTime } from "./sky-uniforms.js";

function random(seed) {
  return () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2 ** 32;
}

// Faint stars are invented. They thicken towards the galactic plane.
export function starField(faint = 1700) {
  const position = [], light = [];
  function add(ra, dec, magnitude, warmth) {
    const c = Math.cos(dec);
    position.push(c * Math.cos(ra), c * Math.sin(ra), Math.sin(dec));
    light.push(magnitude, warmth);
  }
  for (const [ra, dec, magnitude] of brightStars) {
    const warm = [4.599, 5.919, 14.261, 7.755].includes(ra) ? 1 : 0.35;
    add((ra * Math.PI) / 12, (dec * Math.PI) / 180, magnitude, warm);
  }
  const next = random(4127);
  const pole = [-0.8677, -0.1981, 0.4560];
  while (light.length / 2 < faint + brightStars.length) {
    const z = 2 * next() - 1, ra = 2 * Math.PI * next(), c = Math.sqrt(1 - z * z);
    const latitude = Math.abs(c * Math.cos(ra) * pole[0] + c * Math.sin(ra) * pole[1] + z * pole[2]);
    if (next() > 0.3 + 0.7 * Math.exp(-latitude * 6)) continue;
    add(ra, Math.asin(z), 3.6 + 2.6 * Math.sqrt(next()), next());
  }
  return { position: new Float32Array(position), light: new Float32Array(light) };
}

// Whether any corner of the picture may look above the horizon.
export function skyInView({ matrixWorld: { elements: e }, projectionMatrix: { elements: p } }) {
  return Math.asin(Math.max(-1, Math.min(1, -e[9]))) + Math.atan(Math.hypot(1 / p[0], 1 / p[5])) > 0;
}
export function installStars(scene) {
  const { position, light } = starField();
  const geometry = new T.BufferGeometry();
  geometry.setAttribute("position", new T.BufferAttribute(position, 3));
  geometry.setAttribute("light", new T.BufferAttribute(light, 2));
  const scale = { value: 1 };
  const material = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    uniforms: { waveTime, scale, ...skyUniforms },
    vertexShader: `
      attribute vec2 light;
      uniform float waveTime,scale;
      ${cloudMapGLSL}
      varying vec3 glow;
      void main(){
        vec3 ray=starFrame*position;
        float share=skyParams.w*(1.-dayMix)*smoothstep(.02,.22,ray.y);
        if(share<=0.){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;glow=vec3(0.);return;}
        float hidden=max(mistAt(ray),cloudsAt(ray,1.).a),clear=(1.-hidden)*(1.-smoothstep(.6,1.,hidden));
        // Leave a little of the brightest stars through thin cloud.
        float power=pow(2.512,1.2-light.x);
        clear=max(clear,.22*min(1.,power)*(1.-smoothstep(.5,.95,hidden)));
        float twinkle=1.+.22*sin(waveTime*(3.+5.*light.y)+position.x*911.)*(1.-.6*ray.y);
        float size=clamp(1.7+1.25*sqrt(power),1.7,5.2);
        gl_PointSize=size*scale;
        glow=mix(vec3(.80,.89,1.),vec3(1.,.83,.63),light.y*light.y)*share*clear*twinkle*clamp(.30+.80*power,0.,1.5);
        gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*ray*100.,1.);
        gl_Position.z=gl_Position.w*.9999995;
      }`,
    fragmentShader: `
      varying vec3 glow;
      void main(){
        float r=length(gl_PointCoord-.5)*2.;
        gl_FragColor=vec4(glow,1.-smoothstep(.15,1.,r));
      }`,
  });
  const mesh = new T.Points(geometry, material);
  mesh.name = "Stars";
  mesh.renderOrder = drawOrder.stars;
  mesh.frustumCulled = false;
  mesh.visible = false;
  scene.add(mesh);
  return (share, height, camera) => {
    mesh.visible = share > 0 && (!camera || skyInView(camera));
    scale.value = Math.max(1, height / 900);
  };
}
