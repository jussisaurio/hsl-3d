import * as T from "three";
import { hallMeshes } from "./great-hall-meshes.js";
import { nave, openHall, site } from "./domain/great-hall.js";
import { stand, leave } from "./landmarks.js";
import { daylight } from "./lighting.js";

// The inside of the central station, brought when the visitor is near. The
// municipal model has solid walls where the doors are: the hall takes the front
// between the portal's piers and the whole wall to the platforms.
const walls = { survey: site, clearing: [[-6.4, 6.2, -0.3, 0.3], [-34.8, 34.4, -52.9, -52.2]] };
const colours = [
  [0.80, 0.72, 0.55], [0.78, 0.70, 0.54], [0.40, 0.39, 0.38], [0.12, 0.17, 0.15], [0.30, 0.17, 0.10], [0.62, 0.46, 0.20], [1, 0.95, 0.84],
  [0.09, 0.10, 0.10], [0.25, 0.13, 0.10], [0.80, 0.86, 0.90], [0.45, 0.25, 0.20], [0.36, 0.22, 0.14], [0.62, 0.50, 0.44], [0.62, 0.72, 0.74], [0.13, 0.17, 0.19],
];
const vertexShader = `
attribute float finish;uniform vec3 colours[15];
varying vec3 at,facing,tone;flat varying float kind;
void main(){at=position;facing=normal;tone=colours[int(finish+.5)];kind=finish;
gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const fragmentShader = `
uniform bool daylight;varying vec3 at,facing,tone;flat varying float kind;
void main(){
 vec3 n=normalize(facing);
 // Plain light until the bake: from the south window, and a little from all round.
 vec3 way=vec3(-.24,13.5,1.)-at;float far=length(way);way/=far;
 float window=max(0.,dot(n,way))*60./(60.+far*far*.35);
 vec3 light=daylight?vec3(.50,.47,.42)+.10*n.y+window*vec3(.62,.66,.70):vec3(.62,.50,.34)+.08*n.y;
 vec3 c=tone*light*1.35;
 if(kind==2.){vec2 slab=abs(fract(at.xz/vec2(.6))-.5);c*=1.-.16*smoothstep(.485,.497,max(slab.x,slab.y));}
 if(kind==6.)c=vec3(1.25,1.12,.88);
 if(kind==9.)c=daylight?vec3(.78,.86,.92):vec3(.10,.13,.20);
 gl_FragColor=vec4(c,1.);
 #ifdef CLEAR
 gl_FragColor.a=.16;
 #endif
}`;

export function greatHall() {
  const group = new T.Group(), { solid, clear } = hallMeshes();
  group.position.set(site.x, 0, site.z);
  group.rotation.y = site.yaw;
  const uniforms = { daylight, colours: { value: colours.map((c) => new T.Vector3(...c)) } };
  for (const [part, defines, transparent] of [[solid, {}, false], [clear, { CLEAR: true }, true]]) {
    const geometry = new T.BufferGeometry();
    geometry.setAttribute("position", new T.BufferAttribute(part.position, 3));
    geometry.setAttribute("normal", new T.BufferAttribute(part.normal, 3, true));
    geometry.setAttribute("finish", new T.BufferAttribute(part.ids, 1));
    geometry.setIndex(new T.BufferAttribute(part.index, 1));
    geometry.computeBoundingSphere();
    const mesh = new T.Mesh(geometry, new T.ShaderMaterial({ vertexShader, fragmentShader, uniforms, defines, transparent, depthWrite: !transparent, side: T.DoubleSide }));
    group.add(mesh);
  }
  group.userData.height = nave.spring + nave.radius;
  return {
    group,
    open() { stand([walls]); openHall(true); },
    release() {
      openHall(false);
      leave([walls]);
      for (const { geometry, material } of group.children) { geometry.dispose(); material.dispose(); }
    },
  };
}
