import { shelterLayout } from "./domain/shelter.js";
import { inWorldCoordinates } from "./presentation/world-geometry.js";
import { withinDetail } from "./domain/fleet-detail.js";
import { roadUniforms, coachGLSL } from "./road-light.js";
import { pavingUniforms, pavingGLSL } from "./paving.js";
import { minerals } from "./landmarks.js";
import * as T from "three";
import { platformBuffers, onIsland } from "./island-profile.js";
import { heightAt } from "./terrain.js";
import { layFloor, packFloor } from "./floor-grid.js";
import { daylight } from "./lighting.js";
import { atmosphereGLSL } from "./look.js";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";

const surfaces = [];
const rise = 0.18;
// The top of an island answers in surfaceAt(). A shelter sinks into it until its
// slab is flush.
export function stopLift(x, z) {
  return surfaces.some(
    ({ p }) =>
      Math.abs(p[0][0] - x) < 160 &&
      Math.abs(p[0][1] - z) < 160 &&
      onIsland(p, x, z),
  )
    ? -shelterLayout.slab.top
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
      vec3 scan;
      vec3 slab=flagstone(uv,dx,dy,vec3(.418,.415,.409),vec2(.34,.48),scan);
      float dirt=texture2D(grain,world.xz/26.).r-.5;
      float graininess=texture2D(grain,world.xz/5.).r-.5;
      vec3 stone=slab;
      float rim=clamp((.3-edge)/(2.*aa)+.5,0.,1.);
      stone=mix(stone,vec3(.56,.556,.548)*(1.-.44*seam(st.x/1.2)),rim);
      float warning=clamp((.09-abs(edge-.45))/(2.*aa)+.5,0.,min(1.,.09/aa));
      vec2 dots=fract(vec2(st.x,edge)/.057)-.5;
      float relief=(1.-smoothstep(.18,.32,length(dots)))*dots.y*(1.-smoothstep(.006,.026,aa));
      stone=mix(stone,vec3(.70,.685,.63)*(.93+relief-.27*seam(st.x/.4)),warning);
      stone*=.74+.26*smoothstep(.0,.028,edge);
      if(st.w>.5) stone=vec3(.41,.405,.38)*(.72+.28*smoothstep(.5,.75,st.w-1.)-.3*seam(st.x));
      stone*=1.+.21*dirt+.163*graininess-.19*exp(-edge*8.);
      vec3 light=vec3(.365,.414,.52);
      float exposure=daylight?exposureAt(world,vec3(0.,1.,0.),1.):0.;
      if(daylight) light=skyTone+sunTone*sunHit;
      vec3 c=stone*light;
      vec2 bump=vec2(dirt,graininess)*.086;
      float gloss=.16;
      Wet wet=Wet(0.,0.,vec2(0.));
      if(roadFilm>0.)wet=damp(c,eye,grain,bump+scan.yz*.5,gloss,graininess,-.12,.85);
      if(coachCount>0)c=roadResponse(c,eye,bump,gloss);
      gl_FragColor=vec4(airlight(eye,c),1.);
      if(roadFilm>0.)gl_FragColor.rgb=mirrored(gl_FragColor.rgb,eye,wet);
    }`,
});
export async function installIslands(scene, polygons) {
  // Terrain decoding just completed. Allow input first, and publish all
  // meshes together so stopLift and the visible surfaces change in sync.
  const pending = [], floor = [];
  let deadline = 0;
  for (const p of polygons) {
    if (performance.now() >= deadline) {
      await new Promise(resolve => setTimeout(resolve, 0));
      deadline = performance.now() + 3;
    }
    const {position, profile, index} = platformBuffers(p, heightAt, rise);
    // Its sides are too steep to stand on.
    floor.push({ xyz: position, index, treads: [0, index.length] });
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.BufferAttribute(position, 3));
    g.setAttribute("profile", new T.BufferAttribute(profile, 4));
    g.setIndex(new T.BufferAttribute(index, 1));
    const mesh = inWorldCoordinates(new T.Mesh(g, material));
    mesh.visible = false;
    pending.push({ mesh, p });
  }
  for (const surface of pending) {
    surfaces.push(surface);
    scene.add(surface.mesh);
  }
  layFloor("islands", packFloor(floor, heightAt));
}
export function updateIslands(x, z, dist) {
  for (const { mesh, p } of surfaces)
    mesh.visible =
      withinDetail(dist, 650, mesh.visible, 65) &&
      (p[0][0] - x) ** 2 + (p[0][1] - z) ** 2 < (mesh.visible ? 930 : 850) ** 2;
}
