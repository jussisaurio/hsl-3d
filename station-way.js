import * as T from "three";
import lights from "./station-hall-lights.json" with { type: "json" };
import { doors, entrance, find, flights, house, levels, wayRoom } from "./domain/hakaniemi-way.js";
import { addRoom, deepFloor } from "./domain/indoors.js";
import { loadTracks } from "./domain/metro-line.js";
import { stationHalls, stationPlan } from "./domain/station-halls.js";
import { assetFetch } from "./asset-url.js";
import { daylight } from "./lighting.js";
import { waveTime } from "./look.js";
import { lightMap, namePicture, partGeometry, signPlates, slats, stationGroup, stepGeometry, wayMaterial, wayUniforms, wayUpMeshes } from "./metro-way.js";
import { below } from "./presentation/underground.js";
import { uploadSlot } from "./uploads.js";

// The way up from a platform to the street, so far that of Hakaniemi. It comes when
// somebody is near its entrance in the street, or rides towards its hall, and goes when
// he is far off. Past the door nothing of the city is drawn, only this.
export const station = "Hakaniemi", key = station + " way";

// From outside a pane over the door reaches up to here, with the name of the station on it.
const above = 3.4;
// The door as it stands in the front of the house, from the outside and from the inside:
// two leaves of glass in a frame. Nobody sees through them, and one walks in.
function frontDoor(inside) {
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

export async function stationWay({ link, street }) {
  const light = lights[key];
  const [tracks, baked, { solid, treads, signs }] = await Promise.all([loadTracks(assetFetch), lightMap("/hall-hakaniemi-way-light.webp"), wayUpMeshes("hakaniemi")]);
  const plan = stationPlan(station, tracks), group = stationGroup(plan.site), front = stationGroup(plan.site), eyeAt = new T.Vector3();
  const belts = flights.map((f) => new T.Vector4(f.flat, f.run, f.depth, 0));
  const uniforms = wayUniforms(baked, light, eyeAt, belts, flights.map((f) => new T.Vector4(f.from, f.to, f.high, f.low)));
  const picture = namePicture(station, stationHalls[station].swedish);
  const walls = new T.Mesh(partGeometry(solid), wayMaterial(uniforms)), steps = new T.Mesh(stepGeometry(treads), wayMaterial(uniforms, { TREADS: true }));
  // Slats before the platform until its hall is here.
  const shutter = slats(doors.places.map(({ u, w, half }, i) => ({ u: u + (i ? -0.2 : 0.2), w, half: half + 0.1, height: house.door, y: levels.platform })));
  group.add(walls, steps, signPlates(signs, picture, 1), shutter, frontDoor(true));
  group.name = "Way up from " + station;
  const { t, at } = entrance, wide = 2.36;
  // Over the door the name of the station, as the map has it.
  const [u, w] = at(t - wide / 2, -0.15), [along, across] = entrance.front, board = { at: [u, levels.street + 2.95, w], way: [along, across], size: [wide, 0.3], row: 0 };
  front.add(frontDoor(false), signPlates([board], picture, 1));
  front.name = "Entrance of " + station;
  await uploadSlot();
  const staging = new T.Group();
  staging.add(group, front);
  await link(staging);
  below.add(group);
  street.add(front);
  const back = new T.Matrix4().copy(group.matrixWorld).invert();
  const [ex, ez] = plan.toWorld(...at(t, 0)), spot = (u, y, w) => { const [x, z] = plan.toWorld(u, w); return { x, y, z }; };
  // For the sound: the street is muted, and the escalators hum where they are.
  const place = { inside: false, speed: 0, tunnel: 1, hall: 1, crowd: 0.2, escalators: flights.map((f) => spot((f.from + f.to) / 2, (f.high + f.low) / 2, f.lanes[1].w)) };
  const leave = addRoom(wayRoom(plan));
  // From the platform one sees the way only through the doors of its house.
  // The steps are placed by the shader, so three cannot know where they are.
  const all = walls.geometry.boundingSphere, some = new T.Sphere(new T.Vector3((house.west + house.east) / 2, levels.platform + 3.5, 0), 11.5);
  const day = [group, front].map(({ children }) => children.map(({ material }) => material.uniforms.day).find(Boolean));
  function leaveIt() {
    if (below.place !== place) return;
    below.walk(false);
    below.sheltered = false;
    below.place = undefined;
  }
  let inside = false;
  doors.way = {
    get inside() { return inside; },
    // Whether an eye is in the house on the platform, from where trains show.
    atFoot: (eye) => { const [u, w] = plan.toLocal(eye.x, eye.z); return eye.y < levels.bridge + 2.6 && u > house.west - 1 && u < house.east + 1 && Math.abs(w) < 3; },
    away: (eye) => Math.min(Math.hypot(eye.x - ex, eye.z - ez), Math.hypot(eye.x - plan.site.x, eye.z - plan.site.z)),
    // `hall` says whether that of the platform is there.
    update(eye, hall) {
      eyeAt.copy(eye).applyMatrix4(back);
      // The way ends at its door, but on the platform it stays what one came by.
      const at = find(plan, eye.x, eye.z, eye.y);
      inside = at ? at.inside : below.place === place && deepFloor(eye.x, eye.z, eye.y) > -Infinity;
      if (inside) {
        below.place = place;
        below.sheltered = true;
        below.walk(true);
      } else leaveIt();
      const out = eyeAt.y < levels.platform + 6 && !(eyeAt.x > house.west && eyeAt.x < house.east && eyeAt.z > house.north && eyeAt.z < house.south);
      walls.geometry.boundingSphere = out ? some : all;
      steps.geometry.boundingSphere = out ? some : all;
      group.visible = inside || below.deep && Math.hypot(eyeAt.x - 24, eyeAt.z) < 130;
      front.visible = Math.hypot(eye.x - ex, eye.z - ez) < 260;
      shutter.visible = !hall;
      for (const value of day) value.value = +daylight.value;
      flights.forEach((f, i) => { belts[i].w = waveTime.value / f.seconds % 1; });
    },
    release() {
      leave();
      doors.way = undefined;
      leaveIt();
      below.remove(group);
      street.remove(front);
      baked.dispose(); picture.dispose();
      for (const { geometry, material } of [...group.children, ...front.children]) { geometry.dispose(); material.dispose(); }
    },
  };
  return doors.way;
}
