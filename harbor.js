import { workerJob } from "./infrastructure/worker-job.js";
import { assetFetch as fetch } from "./asset-url.js";
import * as T from "three";
import { heightAt, loadCentre, centreSnapshot } from "./terrain.js";
import { daylight } from "./lighting.js";
import { atmosphereGLSL } from "./look.js";
import { sunUniforms, sunlightGLSL, invalidateSun } from "./sunlight.js";
import { snowGLSL } from "./snow.js";

const surface = new T.ShaderMaterial({
  uniforms: { daylight, ...sunUniforms },
  side: T.DoubleSide,
  vertexShader: `
    attribute float finish;
    flat varying float kind;
    varying vec3 p;
    varying vec2 grain;
    void main(){
      p=(modelMatrix*vec4(position,1.)).xyz;
      grain=uv;
      kind=finish;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,
  fragmentShader: `
    uniform bool daylight;
    ${atmosphereGLSL}
    ${sunlightGLSL}
    ${snowGLSL}
    flat varying float kind;
    varying vec3 p;
    varying vec2 grain;
    float joint(float u,float w){
      float a=max(.001,fwidth(u));
      return (1.-smoothstep(w-.5*a,w+.5*a,abs(fract(u+.5)-.5)))*(1.-smoothstep(.15,.83,a));
    }
    void main(){
      vec3 n=normalize(cross(dFdx(p),dFdy(p)));
      float sun=max(0.,dot(n,sunVector))*exposureAt(p,n,1.);
      vec3 light=daylight?vec3(.62,.69,.79)+vec3(.62,.52,.41)*sun:
        vec3(.32,.43,.57)+vec3(.29,.145,.045)*max(0.,n.y);
      vec3 c=vec3(.23,.245,.253);
      float aa=length(fwidth(p.xz))+.001;
      float grit=(fract(sin(dot(floor(p.xz*70.+p.y*43.),vec2(12.9898,78.233)))*43758.5453)-.5)*(1.-smoothstep(.007,.022,aa));
      float wear=sin(p.x*.61+p.z*.37)*sin(p.x*.23-p.z*.71+1.3);
      if(kind<.5){
        // Coursed granite, each block with its own grey or red.
        float row=grain.y*2.35;
        float shift=.5*mod(floor(row),2.);
        float u=grain.x*.76+shift;
        float gap=max(joint(row,.028),joint(u,.014));
        float block=fract(sin(dot(vec2(floor(u+.5),floor(row+.5)),vec2(41.7,17.3)))*953.7);
        c=mix(vec3(.41,.405,.40),vec3(.435,.395,.372),step(.62,block))*(.82+.34*fract(block*7.3));
        c*=1.-.45*gap+.24*grit+.07*wear;
      }else if(kind<1.5){
        float u=grain.x*.42;
        float slab=fract(sin(floor(u+.5)*91.7)*437.5);
        c=vec3(.565,.548,.515)*(.90+.18*slab)*(1.-.45*joint(u,.008))*(1.+.20*grit+.09*wear);
      }else if(kind<2.5||kind>10.){
        if(!daylight&&kind>10.){
          float spacing=(kind-10.)*.1;
          vec2 off=vec2(mod(grain.x,spacing)-spacing*.5,grain.y-4.8);
          light=vec3(.21,.261,.37)+vec3(.91,.67,.435)*exp(-dot(off,off)*.053);
        }
        // Salt and sun turn the planks grey, but never all of them alike.
        float board=fract(sin(floor(grain.x*5.7+.5)*57.31)*913.7);
        float seen=1.-smoothstep(.06,.30,fwidth(grain.x));
        c=mix(vec3(.445,.43,.405),vec3(.47,.43,.375),.5+(board-.5)*seen)*(1.+(.36*board-.18)*seen);
        c*=1.-.55*joint(grain.x*5.7,.05);
        c*=1.+.10*wear+seen*(.10*sin(grain.y*23.+board*40.)*sin(grain.y*3.1+board*9.)+.12*grit);
      }else if(kind<3.5){
        // A fascia beam in the light; beneath it only the piles catch any.
        float beam=smoothstep(.0,.03,p.y-.34);
        float pile=1.-smoothstep(.10,.13,abs(fract(grain.x/2.9)-.5)*2.9);
        c=mix(mix(vec3(.10,.105,.10),vec3(.30,.28,.25),pile),vec3(.43,.40,.355)*(1.+.2*grit)*(1.-.4*joint(grain.x*.31,.006)),beam);
      }
      else if(kind<4.5)c=vec3(.135,.14,.145)*(1.+.3*grit);
      else if(kind<5.5)c=vec3(.80,.55,.13)*(1.+.12*grit);
      else if(kind<6.5)c=vec3(1.,.232,.057);
      else if(kind>8.5&&kind<9.5)c=vec3(.62,.55,.42);
      else c=vec3(.93,.93,.84);
      // Below the splash line the stone is dark, then green with weed.
      float tide=p.y+.10*wear+.12*grit;
      vec3 soaked=mix(vec3(.36,.50,.38),vec3(.52,.53,.52),smoothstep(.02,.30,tide));
      c*=light*mix(soaked,vec3(1.),smoothstep(.26,.58,tide));
      if(kind>7.5&&kind<8.5&&!daylight)c=vec3(1.,.823,.53);
      #ifdef SNOW
      if(p.y>.4)c=snowOn(c,n,sun,p.xz);
      #endif
      gl_FragColor=vec4(airlight(cameraPosition-p,c),1.);
    }`,
});

export function mountHarbor(scene, part) {
  const { xyz, uv, finish, index, bounds: [x, y, z, radius] } = part;
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.BufferAttribute(xyz, 3));
  g.setAttribute("uv", new T.BufferAttribute(uv, 2));
  g.setAttribute("finish", new T.BufferAttribute(finish, 1));
  g.setIndex(new T.BufferAttribute(index, 1));
  g.boundingSphere = new T.Sphere(new T.Vector3(x, y, z), radius);
  const mesh = new T.Mesh(g, surface);
  mesh.layers.enable(1);
  const lod = new T.LOD();
  lod.position.copy(g.boundingSphere.center);
  mesh.position.copy(lod.position).multiplyScalar(-1);
  lod.addLevel(mesh, 0);
  lod.addLevel(new T.Group(), radius + (part.detail ? 320 : 1700), 0.08);
  scene.add(lod);
}

async function prepare(bytes) {
  const heights = centreSnapshot();
  // Retain the small source file for recovery if worker startup fails.
  return workerJob(
    () => new Worker(new URL("./harbor.worker.js", import.meta.url), { type: "module" }),
    { bytes, heights },
    [heights.buffer],
  );
}

export async function harbor(scene) {
  try {
    const response = await fetch("/harbor.json");
    if (!response.ok) throw Error(response.status);
    const [bytes] = await Promise.all([response.arrayBuffer(), loadCentre()]);
    let parts;
    try {
      parts = await prepare(bytes);
    } catch {
      const { harborMeshes } = await import("./harbor-meshes.js");
      parts = harborMeshes(JSON.parse(new TextDecoder().decode(bytes)), heightAt);
    }
    let start = performance.now();
    for (const part of parts) {
      if (part) mountHarbor(scene, part);
      if (performance.now() - start < 3) continue;
      await new Promise(requestAnimationFrame);
      start = performance.now();
    }
    invalidateSun();
    performance.mark("hsl-harbor", { detail: Array.isArray(parts) ? "worker" : "fallback" });
  } catch (error) {
    console.warn("Harbour unavailable", error);
  }
}
