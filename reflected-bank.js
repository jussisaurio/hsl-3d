import * as T from "three";
import { daylight, season } from "./lighting.js";
import { atmosphereGLSL } from "./look.js";

// The mirror views the scene from *below* the sea. Only slopes facing
// that camera are banks. Drawing a double-sided heightfield would occlude
// the entire reflection. Never bind a main-pass water sampler here.
const bank = new T.ShaderMaterial({
  uniforms: { daylight },
  vertexShader: `
    varying vec3 eye;
    varying float altitude;
    void main(){
      vec4 world=modelMatrix*vec4(position,1.);
      altitude=world.y;
      eye=cameraPosition-world.xyz;
      gl_Position=projectionMatrix*viewMatrix*world;
    }`,
  fragmentShader: `
    uniform bool daylight;
    varying vec3 eye;
    varying float altitude;
    ${atmosphereGLSL}
    void main(){
      if(altitude<.06)discard;
      vec3 rock=daylight?vec3(.385,.371,.342):vec3(.085,.096,.134);
      vec3 grass=daylight?vec3(.238,.303,.197):vec3(.046,.074,.102);
      gl_FragColor=vec4(airlight(eye,mix(rock,grass,smoothstep(.35,2.4,altitude))),1.);
    }`,
});

export function reflectBank(group, ground, grid) {
  if (!grid.some((h) => h > 0.06)) return;
  const mesh = new T.Mesh(ground.geometry, bank);
  mesh.intersectsFrustum = ground.intersectsFrustum;
  mesh.onBeforeRender = ground.onBeforeRender;
  mesh.onAfterRender = ground.onAfterRender;
  mesh.position.copy(ground.position);
  mesh.layers.set(2);
  group.add(mesh);
  return mesh;
}

// Share the main view's transforms, including local elevation. The water
// capture needs silhouettes, not the full leaf, bark and shadow shaders.
const card = new T.PlaneGeometry(2, 2);
const grove = new T.ShaderMaterial({
  uniforms: { daylight, season },
  vertexShader: `
    uniform bool daylight;
    uniform vec2 season;
    varying vec3 crown;
    varying vec3 leaf;
    ${atmosphereGLSL}
    void main(){
      vec3 origin=(modelMatrix*instanceMatrix)[3].xyz;
      vec3 eye=cameraPosition-origin;
      vec4 v=viewMatrix*vec4(origin,1.);
      float radius=length(instanceMatrix[0].xz);
      v.xy+=position.xy*vec2(radius,instanceMatrix[1].y)*1.13;
      crown=vec3(position.xy,0.);
      vec3 tint=daylight?fract(instanceColor)*.86:vec3(.05,.095,.126);
      // Bare crowns mirror as brown limbs. Pines and spruces stay full.
      float genus=floor(instanceColor.b);
      if(genus!=4.&&genus!=12.&&genus<17.){
        tint=mix(daylight?vec3(.31,.30,.31):vec3(.07,.085,.12),tint,season.x);
        crown.z=1.-season.x;
      }
      leaf=airlight(eye,tint);
      gl_Position=projectionMatrix*v;
    }`,
  fragmentShader: `
    varying vec3 crown;
    varying vec3 leaf;
    void main(){
      if(dot(crown.xy,crown.xy)>1. && (crown.y>0.||abs(crown.x)>.06))discard;
      // Sky shows between limbs that fan out from the stem.
      float limb=abs(fract(atan(crown.x,crown.y+.75)*4.+.35*sin(crown.y*7.+crown.x*3.))-.5);
      if(crown.z>.5 && abs(crown.x)>.05 && limb>.15)discard;
      gl_FragColor=vec4(leaf*(.84+.16*crown.y),1.);
    }`,
});

export function reflectGrove(lod, source) {
  const mesh = new T.InstancedMesh(card, grove, 0);
  mesh.count = source.count;
  mesh.instanceMatrix = source.instanceMatrix;
  mesh.instanceColor = source.instanceColor;
  mesh.layers.set(2);
  // Match the tile-level culling of the visible grove without touching the
  // main camera's choice of LOD when the mirror pass traverses the scene.
  mesh.boundingSphere = new T.Sphere(new T.Vector3(0, 40, 0), 880);
  lod.add(mesh);
  return mesh;
}
