import * as T from "three";
import { daylight } from "./lighting.js";
import { waveTime } from "./look.js";
import { maxVessels } from "./ais-data.js";

// One narrow instanced patch per moving ship. Sea-level depth testing
// clips foam at raised quays. Suppress stale, drifting and astern wakes.
export function shipWash() {
  const geometry = new T.PlaneGeometry(1, 1);
  geometry.rotateX(-Math.PI / 2);
  const material = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
    uniforms: { waveTime, daylight },
    vertexShader: `
    varying vec2 st;
    varying float power;
    void main(){
      st=position.xz+vec2(0.,.5);
      power=instanceColor.r;
      gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
    }`,
    fragmentShader: `
    uniform bool daylight;
    uniform float waveTime;
    varying float power;
    varying vec2 st;
    float hash(vec2 p){
      vec3 a=fract(vec3(p.xyx)*.1031);
      a+=dot(a,a.yzx+33.33);
      return fract((a.x+a.y)*a.z);
    }
    float noise(vec2 p){
      vec2 i=floor(p),f=fract(p);
      f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
    }
    void main(){
      vec2 p=st*vec2(32.,74.)-vec2(0.,waveTime*3.);
      float spray=noise(p)+.5*noise(p*2.7);
      float edge=abs(st.x)-st.y*.37-.075+(spray-.75)*.048;
      float crest=exp(-abs(edge)*43.);
      float churn=exp(-abs(abs(st.x)-.052)/(.045+.16*st.y))*(1.-st.y);
      float foam=(.43*crest+churn)*spray*power*smoothstep(0.,.09,st.y)*(1.-smoothstep(.34,1.,st.y));
      gl_FragColor=vec4(daylight?vec3(.8,.95,.94)*skyLight:vec3(.34,.48,.56),min(.82,foam));
    }`,
  });
  const mesh = new T.InstancedMesh(geometry, material, maxVessels);
  // Shader prewarming can compile the hidden mesh before the first
  // moving vessel. Three declares instanceColor only if it exists then.
  mesh.count = 0;
  mesh.instanceColor = new T.InstancedBufferAttribute(
    new Float32Array(maxVessels * 3), 3,
  ).setUsage(T.DynamicDrawUsage);
  mesh.frustumCulled = false;
  mesh.visible = false;
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
  const m = new T.Object3D(),
    tint = new T.Color();
  function add(t, dist) {
    if (
      t.speed < 0.7 ||
      dist > 2600 ||
      Math.cos(((t.fix.course - t.angle) * Math.PI) / 180) < 0.85
    )
      return;
    const yaw = (t.angle * Math.PI) / 180;
    const len = Math.min(210, t.speed * 16 + t.width * 1.6),
      offset = 0.47 * t.length + 0.5 * len;
    m.position.set(
      t.x - Math.sin(yaw) * offset,
      0.03,
      t.z + Math.cos(yaw) * offset,
    );
    m.rotation.y = -yaw;
    m.scale.set(t.width * 1.85 + len * 0.48, 1, len);
    m.updateMatrix();
    mesh.setMatrixAt(mesh.count, m.matrix);
    mesh.setColorAt(
      mesh.count++,
      tint.setRGB(
        Math.min(1, (t.speed - 0.7) * 0.23) *
          Math.max(0, Math.min(1, (2600 - dist) / 800)),
        0,
        0,
      ),
    );
  }
  function finish() {
    mesh.visible = mesh.count > 0;
    if (mesh.visible) {
      mesh.instanceMatrix.needsUpdate = true;
      mesh.instanceColor.needsUpdate = true;
    }
  }
  function dispose() {
    mesh.dispose();
    geometry.dispose();
    material.dispose();
  }
  return { mesh, add, finish, dispose };
}
