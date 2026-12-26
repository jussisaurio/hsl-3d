import * as T from "three";
import { leaf } from "./domain/short-ways.js";
import { stationHalls } from "./domain/station-halls.js";
import { waysUp } from "./domain/ways-up.js";
import { daylight } from "./lighting.js";
import { namePicture, signPlates, stationGroup } from "./metro-way.js";
import { uploadSlot } from "./uploads.js";

// The doors to a metro station in the front of a house (domain/ways-up.js). In the
// street there is only this: two small meshes for each station. What lies below, and the rails and trains,
// come when somebody walks up to it.
const shown = 260, beside = 15, ahead = 40;
// From outside a pane over the door reaches up to here, with the name of the station on it.
const above = 3.4;
// The doors as they stand in the front of the house, from the outside and from the inside:
// two leaves of glass in a frame. `slope` turns them into a front that stands at an angle. Nobody sees through them, and one walks in.
export function frontDoor(doors, inside) {
  const [{ half, height: inner }] = doors, height = inside ? inner : above, corners = [[-half, 0], [half, 0], [half, height], [-half, height]], geometry = new T.BufferGeometry();
  const placed = ({ at, thick, y, slope = 0 }) => corners.flatMap(([s, h]) => { const [u, w] = at(s, inside ? thick - 0.02 : slope * s - leaf); return [u, y + h, w]; });
  geometry.setAttribute("position", new T.Float32BufferAttribute(doors.flatMap(placed), 3));
  geometry.setAttribute("uv", new T.Float32BufferAttribute(doors.flatMap(() => corners.flat()), 2));
  geometry.setIndex(doors.flatMap((_, i) => [0, 1, 2, 0, 2, 3].map((k) => 4 * i + k)));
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
      gl_FragColor=vec4(mix(glass,vec3(.40,.375,.32),max(frame,bar*.8)),1.);}`,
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
// Over each door the name of the station, as the map has it. It is read from outside.
export function nameBoards({ name, swedish, doors }) {
  const wide = 2.36, boards = doors.filter(({ quiet }) => !quiet).map(({ at, y, slope = 0 }) => {
    const [a, b] = [-wide / 2, wide / 2].map((t) => at(t, slope * t - 0.15)), [m, n] = at(0, -1), turned = (b[0] - a[0]) * (n - a[1]) - (b[1] - a[1]) * (m - a[0]) > 0, [p, q] = turned ? [a, b] : [b, a];
    return { at: [p[0], y + 2.95, p[1]], way: [(q[0] - p[0]) / wide, (q[1] - p[1]) / wide], size: [wide, 0.3], row: 0 };
  });
  return signPlates(boards, namePicture(name, swedish), 1);
}
async function build({ scene, link }, { name, swedish, doors, site }) {
  const group = stationGroup(site);
  const panes = frontDoor(doors, false), places = doors.map(({ at, y }) => { const [u, w] = at(0, 0); return new T.Vector3(u, y, w).applyMatrix4(group.matrixWorld); });
  group.add(panes, nameBoards({ name, swedish: swedish ?? stationHalls[name].swedish, doors }));
  group.name = "Entrance of " + name;
  await uploadSlot();
  const staging = new T.Group();
  staging.add(group);
  await link(staging);
  scene.add(group);
  return { group, places, day: panes.material.uniforms.day };
}
export function stationFront(app) {
  const was = { x: 0, z: 0 }, far = (one, eye) => Math.hypot(eye.x - one.x, eye.z - one.z);
  const all = Object.values(waysUp).map((way) => ({ way, middle: new T.Vector3(...way.doors[0].at(0, 0)), front: undefined }));
  for (const one of all) {
    const group = stationGroup(one.way.site), spots = one.way.doors.map(({ at }) => { const [u, w] = at(0, 0); return new T.Vector3(u, 0, w).applyMatrix4(group.matrixWorld); });
    one.middle = spots.reduce((a, b) => a.add(b), new T.Vector3()).multiplyScalar(1 / spots.length);
    one.reach = shown + Math.max(...spots.map((spot) => spot.distanceTo(one.middle)));
  }
  // Asked for every picture. Returns whether the metro has to come.
  return function update(eye) {
    let wanted = false;
    for (const one of all) {
      const { way: { state }, middle, reach, front } = one, here = far(middle, eye) < reach;
      if (here && !front) {
        one.front = {};
        build(app, one.way).then((made) => { one.front = made; }, (error) => { console.warn("Entrance unavailable", error); setTimeout(() => { one.front = undefined; }, 20000); });
      }
      if (!front?.group) continue;
      front.group.visible = here;
      front.day.value = +daylight.value;
      if (front.places.some((place) => means(eye, was, place))) state.wanted = true;
      else if (!here || front.places.every((place) => far(place, eye) > 2 * ahead)) state.wanted = false;
      wanted ||= state.wanted;
    }
    if (far(was, eye) > 0.5) { was.x = eye.x; was.z = eye.z; }
    return wanted;
  };
}
