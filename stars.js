import * as T from "three";
import { brightStars } from "./domain/bright-stars.js";
import { skyUniforms, waveTime } from "./sky-uniforms.js";

// The moon is about half a degree wide. Draw it 1.7 times larger, as it
// reads to the eye in a wide lens, and light the sphere from the real sun.
export const starsGLSL = `
vec3 nightLights(vec3 ray,vec3 sky){
  if(moonRay.y<-.03)return sky;
  const float radius=.0078;
  float c=dot(ray,moonRay);
  if(c<.96)return sky;
  float night=daylight?.0:skyParams.w;
  float phase=.5-.5*dot(moonRay,sunRay);
  sky+=vec3(.12,.135,.16)*night*phase*pow(max(0.,(c-.96)*25.),5.);
  vec3 right=normalize(cross(vec3(0.,1.,0.),moonRay));
  vec3 up=cross(moonRay,right);
  vec2 p=vec2(dot(ray,right),dot(ray,up))/radius;
  float r=length(p),aa=max(.02,fwidth(r));
  if(r>1.+aa)return sky;
  vec3 n=normalize(right*p.x+up*p.y-moonRay*sqrt(max(0.,1.-min(1.,r*r))));
  float lit=smoothstep(-.03,.16,dot(n,sunRay));
  float maria=.5+.25*sin(p.x*4.1+1.7*sin(p.y*3.2))+.25*sin(p.y*5.3+1.3*sin(p.x*4.7+.8));
  vec3 disc=vec3(.98,.96,.90)*(.76+.24*maria);
  float low=1.-smoothstep(.02,.32,moonRay.y);
  disc*=mix(vec3(1.),vec3(1.,.77,.52),low);
  // The unlit part stays behind the blue air in daylight.
  float strength=daylight?.42*(1.-.55*skyParams.y):1.;
  vec3 dark=daylight?sky:max(sky,sky*.8+vec3(.022,.026,.034)*night);
  return mix(sky,mix(dark,disc,lit*strength),1.-smoothstep(1.-aa,1.+aa,r));
}
`;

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
      uniform sampler2D cloudDome;
      uniform bool domeReady;
      varying vec3 glow;
      void main(){
        vec3 ray=starFrame*position;
        float share=skyParams.w*(1.-dayMix)*smoothstep(.02,.22,ray.y);
        if(share<=0.){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;glow=vec3(0.);return;}
        float clear=1.;
        if(domeReady){
          vec2 axis=vec2(dot(ray.xz,vec2(.8,.6)),dot(ray.xz,vec2(-.6,.8)));
          vec3 air=textureLod(cloudDome,vec2(.5+atan(axis.y,axis.x)*.15915494,asin(ray.y)*.63661977),2.).rgb;
          clear=smoothstep(.05,.24,air.b-air.r);
        }
        // Leave a little of the brightest stars through thin cloud.
        float power=pow(2.512,1.2-light.x);
        clear=max(clear,.22*min(1.,power));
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
  mesh.renderOrder = 101;
  mesh.frustumCulled = false;
  mesh.visible = false;
  scene.add(mesh);
  return (share, height) => {
    mesh.visible = share > 0;
    scale.value = Math.max(1, height / 900);
  };
}
