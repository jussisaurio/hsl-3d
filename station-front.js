import * as T from "three";
import { doors, entrance, levels, site } from "./domain/hakaniemi-way.js";
import { stationHalls } from "./domain/station-halls.js";
import { daylight } from "./lighting.js";
import { namePicture, signPlates, stationGroup } from "./metro-way.js";
import { uploadSlot } from "./uploads.js";

// The door to a metro station in the front of a house, so far that of Hakaniemi. In the
// street there is only this: two small meshes. What lies below, and the rails and trains,
// come when somebody walks up to it.
const station = "Hakaniemi", shown = 260, beside = 15, ahead = 40;
// From outside a pane over the door reaches up to here, with the name of the station on it.
const above = 3.4;
// The door as it stands in the front of the house, from the outside and from the inside:
// two leaves of glass in a frame. Nobody sees through them, and one walks in.
export function frontDoor(inside) {
  const { t, half, at } = entrance, height = inside ? entrance.height : above, deep = inside ? entrance.thick - 0.02 : -0.12, y = levels.street;
  const geometry = new T.BufferGeometry(), corners = [[-half, 0], [half, 0], [half, height], [-half, height]];
  geometry.setAttribute("position", new T.Float32BufferAttribute(corners.flatMap(([s, h]) => { const [u, w] = at(t + s, deep); return [u, y + h, w]; }), 3));
  geometry.setAttribute("uv", new T.Float32BufferAttribute(corners.flat(), 2));
  geometry.setIndex([0, 1, 2, 0, 2, 3]);
  const material = new T.ShaderMaterial({
    side: T.DoubleSide,
    uniforms: { day: { value: 1 }, size: { value: new T.Vector2(half, height) } },
    vertexShader: "varying vec2 at;void main(){at=uv;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",
    // Outside one sees the lit room behind the glass, inside the light of the street.
    fragmentShader: `uniform float day;uniform vec2 size;varying vec2 at;void main(){
      vec2 q=vec2(abs(at.x),at.y),f=fwidth(at)+.001;
      float side=min(min(q.x-.02,size.x-q.x-.03),min(q.y-.06,size.y-q.y-.05));
      side=min(side,abs(q.y-2.42)-.03);
      float frame=1.-smoothstep(.03,.03+f.x+f.y,side);
      float bar=smoothstep(.02+f.x,.02,abs(q.x-.16))*step(.8,q.y)*step(q.y,1.5);
      vec3 glass=${inside ? "mix(vec3(.05,.06,.09),vec3(.62,.68,.74),day)*(.72+.28*smoothstep(.2,2.2,q.y))" : "mix(vec3(.80,.72,.56),vec3(.30,.31,.30),day)*(.7+.3*smoothstep(.2,2.2,q.y))"};
      gl_FragColor=vec4(mix(glass,vec3(.13,.135,.14),max(frame,bar*.8)),1.);}`,
  });
  return new T.Mesh(geometry, material);
}


// Whether somebody means to go in: beside the door, or on the way to it. `was` is where he
// was a moment ago. Whoever only passes along the street does not pay for the station.
export function means(eye, was, door) {
  const x = door.x - eye.x, z = door.z - eye.z, d = Math.hypot(x, z);
  if (Math.abs(eye.y - door.y) > 8) return false;
  if (d < beside) return true;
  const u = eye.x - was.x, w = eye.z - was.z, l = Math.hypot(u, w);
  return d < ahead && l > 0.3 && (u * x + w * z) / l / d > 0.94;
}
export async function stationFront({ scene, link }) {
  const picture = namePicture(station, stationHalls[station].swedish), group = stationGroup(site), { t, at } = entrance, wide = 2.36;
  // Over the door the name of the station, as the map has it.
  const [u, w] = at(t - wide / 2, -0.15), [along, across] = entrance.front, board = { at: [u, levels.street + 2.95, w], way: [along, across], size: [wide, 0.3], row: 0 };
  const panes = frontDoor(false), [a, b] = at(t, 0), middle = new T.Vector3(a, levels.street, b).applyMatrix4(group.matrixWorld), was = { x: 0, z: 0 };
  group.add(panes, signPlates([board], picture, 1));
  group.name = "Entrance of " + station;
  await uploadSlot();
  const staging = new T.Group();
  staging.add(group);
  await link(staging);
  scene.add(group);
  // Asked for every picture. Returns whether the metro has to come.
  return function update(eye) {
    const far = Math.hypot(eye.x - middle.x, eye.z - middle.z);
    group.visible = far < shown;
    panes.material.uniforms.day.value = +daylight.value;
    if (means(eye, was, middle)) doors.wanted = true;
    else if (far > 2 * ahead) doors.wanted = false;
    if (Math.hypot(eye.x - was.x, eye.z - was.z) > 0.5) { was.x = eye.x; was.z = eye.z; }
    return doors.wanted;
  };
}
