import { withinDetail } from "./visibility.js";
import { roadUniforms, coachGLSL } from "./road-light.js";
import { pavingUniforms, pavingGLSL } from "./paving.js";
import { minerals } from "./landmarks.js";
import * as T from "three";
import { islandProfile, onIsland } from "./island-profile.js";
import { heightAt } from "./terrain.js";
import { daylight } from "./lighting.js";
import { atmosphereGLSL } from "./look.js";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";

const surfaces = [];
const rise = 0.18;
export function stopLift(x, z) {
  return surfaces.some(
    ({ p }) =>
      Math.abs(p[0][0] - x) < 160 &&
      Math.abs(p[0][1] - z) < 160 &&
      onIsland(p, x, z),
  )
    ? rise - 0.074
    : 0;
}
const material = new T.ShaderMaterial({
  uniforms: {
    daylight,
    ...sunUniforms,
    ...roadUniforms,
    ...pavingUniforms,
    grain: minerals,
  },
  side: T.DoubleSide,
  vertexShader: `
    attribute vec4 profile;
    varying vec4 st;
    varying vec3 world;
    void main(){
      world=position;
      st=profile;
      gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
    }`,
  fragmentShader: `
    uniform bool daylight;
    varying vec4 st;
    varying vec3 world;
    ${atmosphereGLSL}
    ${sunlightGLSL}
    uniform sampler2D grain;
    ${pavingGLSL}
    ${coachGLSL}
    float seam(float cell){
      float a=max(.003,fwidth(cell));
      return (1.-smoothstep(.0,.018+a*.55,abs(fract(cell+.5)-.5)))*(1.-smoothstep(.16,.64,a));
    }
    void main(){
      vec3 eye=cameraPosition-world;
      float edge=min(st.y,st.z);
      float aa=max(.005,fwidth(edge)*.65);
      vec2 uv=vec2(st.x/.40,st.y/.20);
      vec2 dx=dFdx(uv),dy=dFdy(uv);
      vec2 slope;
      vec3 slab=flagstone(uv,dx,dy,vec3(.54,.533,.51),vec2(.34,.48),slope);
      float dirt=texture2D(grain,world.xz/26.).r-.5;
      float graininess=texture2D(grain,world.xz/5.).r-.5;
      float seed=fract(sin(dot(floor(uv),vec2(17.39,59.22)))*1934.);
      vec3 stone=slab*(.95+.10*seed);
      float rim=1.-smoothstep(.235-aa,.235+aa,edge);
      stone=mix(stone,vec3(.78,.764,.71)*(1.-.44*seam(st.x)),rim);
      float warning=1.-smoothstep(.115-aa,.115+aa,abs(edge-.425));
      vec2 dots=fract(vec2(st.x,edge)/.057)-.5;
      float relief=(1.-smoothstep(.18,.32,length(dots)))*dots.y*(1.-smoothstep(.006,.026,aa));
      stone=mix(stone,vec3(.86,.765,.48)*(.91+relief-.27*seam(st.x/.4)),warning);
      stone*=.74+.26*smoothstep(.0,.028,edge);
      if(st.w>.5) stone=vec3(.41,.405,.38)*(.72+.28*smoothstep(.5,.75,st.w-1.)-.3*seam(st.x));
      stone*=1.+.21*dirt+.163*graininess-.19*exp(-edge*8.);
      vec3 light=vec3(.365,.414,.52);
      float exposure=daylight?exposureAt(world,vec3(0.,1.,0.),1.):0.;
      if(daylight) light=vec3(.67,.72,.81)+vec3(.53,.46,.38)*exposure;
      vec3 c=stone*light;
      if(coachCount>0)c=roadResponse(c,eye,vec2(dirt,graininess)*.086,.16,exposure);
      gl_FragColor=vec4(airlight(eye,c),1.);
    }`,
});
export function installIslands(scene, polygons) {
  for (const p of polygons) {
    const pos = [],
      profile = [];
    function vertex([x, z, t, l, r], side) {
      pos.push(x, heightAt(x, z) + rise - (side === 1 ? 0.46 : 0), z);
      profile.push(t, l, r, side);
    }
    function curb(a, b) {
      vertex(a, 2);
      vertex(b, 2);
      vertex(b, 1);
      vertex(a, 2);
      vertex(b, 1);
      vertex(a, 1);
    }
    for (const [a, b, c, d] of islandProfile(p)) {
      for (const pt of [a, b, c, c, b, d]) vertex(pt, 0);
      curb(a, c);
      curb(b, d);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("profile", new T.Float32BufferAttribute(profile, 4));
    const mesh = new T.Mesh(g, material);
    mesh.visible = false;
    surfaces.push({ mesh, p });
    scene.add(mesh);
  }
}
export function updateIslands(x, z, dist) {
  for (const { mesh, p } of surfaces)
    mesh.visible =
      withinDetail(dist, 650, mesh.visible, 65) &&
      (p[0][0] - x) ** 2 + (p[0][1] - z) ** 2 < (mesh.visible ? 930 : 850) ** 2;
}
