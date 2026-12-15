import { assetFetch as fetch } from "./asset-url.js";
import * as T from "three";
import { heightAt, loadCentre, centreSnapshot } from "./terrain.js";
import { daylight } from "./lighting.js";
import { atmosphereGLSL } from "./look.js";
import { sunUniforms, sunlightGLSL, invalidateSun } from "./sunlight.js";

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
      if(kind<.5){
        float row=grain.y*2.35;
        float u=grain.x*.76;
        float a=joint(row,.028);
        float b=mix(joint(u,.014),joint(u+.5,.014),mod(floor(row),2.));
        c=vec3(.49,.456,.427)*(1.-.33*max(a,b));
        c+=.038*cos(grain.x*5.+p.y*2.)*cos(grain.x*1.6);
      }else if(kind<1.5){
        c=vec3(.64,.62,.57)*(1.-.28*joint(grain.x*.66,.011));
      }else if(kind<2.5||kind>10.){
        if(!daylight&&kind>10.){
          float spacing=(kind-10.)*.1;
          vec2 off=vec2(mod(grain.x,spacing)-spacing*.5,grain.y-4.8);
          light=vec3(.21,.261,.37)+vec3(.91,.67,.435)*exp(-dot(off,off)*.053);
        }
        c=vec3(.562,.487,.397)*(1.-.48*joint(grain.x*5.7,.045));
        c+=.052*cos(grain.x*17.+grain.y*.12)*(1.-smoothstep(.04,.31,fwidth(grain.x)));
      }else if(kind<3.5)c=vec3(.245,.224,.205);
      else if(kind<4.5)c=vec3(.124,.139,.151);
      else if(kind<5.5)c=vec3(.905,.59,.126);
      else if(kind<6.5)c=vec3(1.,.232,.057);
      else c=vec3(.93,.93,.84);
      c*=light*mix(vec3(.32,.445,.419),vec3(1.),smoothstep(-.05,.48,p.y));
      if(kind>7.5&&kind<8.5&&!daylight)c=vec3(1.,.823,.53);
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
  const worker = new Worker(new URL("./harbor.worker.js", import.meta.url), {
    type: "module",
  });
  try {
    const heights = centreSnapshot();
    return await new Promise((resolve, reject) => {
      worker.onmessage = ({ data }) => resolve(data);
      worker.onerror = worker.onmessageerror = reject;
      // Retain the small source file for recovery if worker startup fails.
      worker.postMessage({ bytes, heights }, [heights.buffer]);
    });
  } finally {
    worker.terminate();
  }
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
