import { westHall } from "./domain/survey-sites.js";
import { readWindows } from "./window-records.js";
import { assetFetch as fetch } from "./asset-url.js";
import {excludeOfficeWindows} from "./west-hall.js";
import * as T from "three";
import { daylight } from "./lighting.js";

// Expand each aperture by a projected pixel. Filter its rectangle in
// metres so a distant lamp contributes even between pixel centres.
export function nightWindows(records) {
  if (!records.length || records.length % 8)
    throw Error("Invalid night apertures");
  const geo = new T.InstancedBufferGeometry();
  const data = new T.InstancedInterleavedBuffer(records, 8);
  geo.setAttribute("aperture", new T.InterleavedBufferAttribute(data, 4, 0));
  geo.setAttribute("radiance", new T.InterleavedBufferAttribute(data, 4, 4));
  geo.instanceCount = records.length / 8;
  geo.setAttribute(
    "position",
    new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3),
  );
  geo.setIndex([0, 1, 2, 0, 2, 3]);
  const box = new T.Box3().setFromBufferAttribute(geo.attributes.aperture);
  geo.boundingSphere = box.expandByScalar(16).getBoundingSphere(new T.Sphere());
  const height = { value: 1 };
  const material = new T.ShaderMaterial({
    uniforms: { height, daylight },
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    vertexShader: `
    attribute vec4 aperture,radiance;
    uniform bool daylight;
    uniform float height;
    varying vec2 offset,halfPane;
    varying vec3 emission;
    void main(){
      vec3 eye=cameraPosition-aperture.xyz;
      float d=length(eye);
      vec3 n=vec3(sin(aperture.w),0.,cos(aperture.w));
      float facing=dot(n,eye)/max(1.,d);
      if(daylight||facing<.085||d<68.||d>3900.){
        gl_Position=vec4(0.,0.,2.,1.);return;
      }
      vec3 centre=aperture.xyz+n*.135;
      vec4 view=modelViewMatrix*vec4(centre,1.);
      float pixel=max(.001,-2.*view.z/(height*projectionMatrix[1][1]));
      halfPane=radiance.xy*vec2(.431,.443);
      offset=position.xy*(halfPane+min(vec2(8.),vec2(1.15+pixel*1.35/max(.19,facing))));
      vec3 world=centre+vec3(n.z,0.,-n.x)*offset.x+vec3(0.,offset.y,0.);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(world,1.);
      float fade=smoothstep(68.,110.,d)*smoothstep(.085,.29,facing)*(1.-smoothstep(2900.,3900.,d));
      vec3 colour=mix(vec3(1.,.559,.216),vec3(.959,.846,.625),radiance.w);
      emission=colour*radiance.z*fade*exp2(-.00029*d)*mix(.88,2.4,smoothstep(170.,1350.,d));
    }`,
    fragmentShader: `
    varying vec2 offset,halfPane;
    varying vec3 emission;
    void main(){
      vec2 p=abs(offset), footprint=max(fwidth(offset),vec2(.001));
      vec2 overlap=clamp(min(halfPane,p+.5*footprint)-max(-halfPane,p-.5*footprint),vec2(0.),footprint)/footprint;
      float frame=1.-.62*(1.-smoothstep(.012,.036+footprint.x,p.x))*(1.-smoothstep(.03,.24,footprint.x));
      float top=smoothstep(.22,.6,offset.y/halfPane.y)*(1.-smoothstep(.12,.77,footprint.y));
      // Diffuse return at the reveal plus a broader, energy-normalised
      // lobe for subpixel apertures. Fade to zero before the quad edge.
      vec2 sigma=.48+.48*footprint;
      vec2 outside=max(vec2(0.),p-halfPane)/sigma;
      vec2 area=halfPane/(halfPane+sigma);
      float halo=.37*area.x*area.y*exp(-dot(outside,outside));
      float coverage=(frame+.32*top)*overlap.x*overlap.y;
      gl_FragColor=vec4(emission,coverage+halo);
    }`,
  });
  const mesh = new T.Mesh(geo, material);
  mesh.name = "Night windows";
  mesh.layers.enable(2); // Include lit rooms in the sea reflection, never the shadow map.
  mesh.renderOrder = -3;
  const size = new T.Vector4();
  mesh.onBeforeRender = (renderer) => {
    height.value = renderer.getCurrentViewport(size).w;
  };
  return mesh;
}
export function updateNightWindows(entry) {
  if (entry.nightWindows) entry.nightWindows.visible = !daylight.value;
  if (daylight.value || entry.nightJob) return;
  const job = (entry.nightJob = new AbortController());
  fetch("/city/night/" + entry.key + ".bin", { signal: job.signal })
    .then((r) => {
      if (!r.ok) throw Error(r.status);
      return r.arrayBuffer();
    })
    .then((data) => {
      if (job.signal.aborted || !data.byteLength) return;
      let records=readWindows(data);
      if(entry.key === westHall.tile)records=excludeOfficeWindows(records,0);
      if(!records.length)return;
      const mesh=nightWindows(records);
      mesh.visible = !daylight.value;
      entry.nightWindows = mesh;
      entry.group.add(mesh);
    })
    .catch(() => {
      if (!job.signal.aborted)
        console.warn("Using photographic lighting only", entry.key);
    });
}
export function disposeNightWindows(entry) {
  entry.nightJob?.abort();
  entry.nightJob = null;
  const mesh = entry.nightWindows;
  if (!mesh) return;
  mesh.removeFromParent();
  mesh.geometry.dispose();
  mesh.material.dispose();
  entry.nightWindows = null;
}
