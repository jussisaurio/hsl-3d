import * as T from "three";
import { bore, metro as layout } from "./domain/metro.js";
import { coupleMetros } from "./domain/metro-pairs.js";
import { bodyPose, loadTracks, locate, railHeight, trackPoint, tracks, way, wayAt } from "./domain/metro-line.js";
import { assetFetch } from "./asset-url.js";
import { underSea } from "./metro-cabin.js";
import { halls, metroRide } from "./metro-ride.js";
import { blastRock, section, tunnel } from "./metro-tunnel.js";
import { name as hallName } from "./domain/metro-hall.js";
import { terrainLayer } from "./aerial-cache.js";
import { below } from "./presentation/underground.js";
import { inPieces, uploadSlot } from "./uploads.js";
import { mountedOrbit } from "./cab-view.js";
import { lateMounts } from "./ride-framing.js";
import { railShift } from "./domain/rail-profile.js";
import { bodyLift } from "./domain/vehicle-datum.js";
import { indexVehicle, nearCorner } from "./fleet-buffers.js";
import { vehicleInstances, uploadVehicle } from "./fleet-instances.js";
import { routeCode } from "./presentation/vehicle-signs.js";
import { buildMetro } from "./metro-model.js";
import { heightAt } from "./terrain.js";
import { daylight } from "./lighting.js";
import { atmosphereGLSL } from "./look.js";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";

// Ballast, sleepers, conductor rail and running rails in one mesh, on an
// embankment that becomes a concrete viaduct over the streets and the sea.
// Where they go into the rock stands a plain concrete portal.
const surface = { ballast: 0, concrete: 1, steel: 2, guard: 3, grass: 4 };
// Offsets run left to right across the direction of travel.
const at = (r, o, h) => [r.x - r.az * o, r.y + h, r.z + r.ax * o];
function frame(track, s) {
  const p = trackPoint(track, s, [0, 0]), q = trackPoint(track, s + 1, [0, 0]);
  const dx = q[0] - p[0], dz = q[1] - p[1], d = Math.hypot(dx, dz) || 1;
  return { x: p[0], z: p[1], ax: dx / d, az: dz / d, y: railHeight(track, s), s, way: wayAt(track, s) };
}
// How high the portal stands over the rails: lower where a street covers it.
function crownOf(track, { s, into }) {
  const { x, y, z } = frame(track, s + (into ? portalLength : -portalLength));
  return Math.max(4.4, Math.min(5.35, heightAt(x, z) - y));
}
// Two lines of nine kilometres are 67,000 corners: too many for one picture, so it stops
// after every hundred metres for whoever has something else to do.
export function* trackGeometry() {
  const xyz = [], uv = [], kind = [];
  function quad(a, b, c, d, k, s, t, w0, w1) {
    xyz.push(...a, ...b, ...c, ...c, ...b, ...d);
    uv.push(s, w0, t, w0, s, w1, s, w1, t, w0, t, w1);
    for (let i = 0; i < 6; i++) kind.push(k);
  }
  function block(x, y, z, ax, az, w, h, d, k = surface.concrete) {
    // Upright box with its length along (ax, az), open underneath.
    const corner = (i, j, e) => [x + (ax * d * e - az * w * i) / 2, y + h * j, z + (az * d * e + ax * w * i) / 2];
    for (const [i, e] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const l = i ? [i, i] : [-e, e], m = i ? [i, -i] : [e, e];
      quad(corner(l[0], 0, l[1]), corner(m[0], 0, m[1]), corner(l[0], 1, l[1]), corner(m[0], 1, m[1]), k, 0, i ? d : w, 0, h);
    }
    quad(corner(1, 1, -1), corner(1, 1, 1), corner(-1, 1, -1), corner(-1, 1, 1), k, 0, d, 0, w);
  }
  // A box around the opening, which runs into the hill until that covers it.
  const box = { side: 3.35, foot: -3 };
  function portal(track, { s, into }) {
    const face = frame(track, s), deep = frame(track, s + (into ? portalLength : -portalLength));
    const top = crownOf(track, { s, into }), inner = section().map(([o, h]) => [o, Math.min(h, top - 0.35)]), outer = inner.map(([o, h], i) => {
      if (h <= bore.bed) return [Math.sign(o) * box.side, box.foot];
      if (h <= bore.spring) return [Math.sign(o) * box.side, h];
      const k = Math.max(Math.abs(o) / box.side, (h - bore.spring) / (top - bore.spring));
      return [o / k, bore.spring + (h - bore.spring) / k];
    });
    for (let i = 1; i < inner.length; i++) {
      const [a, b, c, d] = [outer[i - 1], outer[i], inner[i - 1], inner[i]];
      quad(at(face, ...a), at(face, ...b), at(face, ...c), at(face, ...d), surface.concrete, a[0], b[0], a[1], c[1]);
    }
    quad(at(face, -box.side, box.foot), at(face, box.side, box.foot), at(face, -bore.wall, bore.bed), at(face, bore.wall, bore.bed), surface.concrete, 0, 6, 0, 2);
    const strip = (o, h, w, g) => quad(at(face, o, h), at(deep, o, h), at(face, w, g), at(deep, w, g), surface.concrete, 0, portalLength, 0, Math.hypot(w - o, g - h));
    strip(box.side, box.foot, box.side, top);
    strip(box.side, top, -box.side, top);
    strip(-box.side, top, -box.side, box.foot);
  }
  // Both directions of the two services lie on the same rails there.
  for (const track of tracks.slice(0, 2)) {
    const rows = [], open = (r) => r.way === way.ground || r.way === way.raised;
    for (let s = 6; s < track.length - 6; s += 10) rows.push(frame(track, s));
    for (const mouth of track.mouths) portal(track, mouth);
    const foot = (r, o, raised) => {
      const point = at(r, o, 0);
      if (raised) return at(r, o, -1.5);
      point[1] = Math.min(point[1] - 0.3, heightAt(point[0], point[2]) - 0.3);
      return point;
    };
    for (let i = 1; i < rows.length; i++) {
      const a = rows[i - 1], b = rows[i];
      if (i % 10 === 0) yield;
      if (!open(a) && !open(b)) continue;
      const high = a.way === way.raised || b.way === way.raised;
      const strip = (o, h, w, g, k, u0 = o, u1 = w) =>
        quad(at(a, o, h), at(b, o, h), at(a, w, g), at(b, w, g), k, a.s, b.s, u0, u1);
      strip(2.15, -0.2, -2.15, -0.2, surface.ballast);
      for (const o of [-0.762, 0.762]) {
        strip(o + 0.036, 0, o - 0.036, 0, surface.steel);
        strip(o + 0.036, -0.17, o + 0.036, 0, surface.steel);
        strip(o - 0.036, 0, o - 0.036, -0.17, surface.steel);
      }
      // The conductor rail runs under a yellow guard on the outer side.
      strip(1.68, 0.12, 1.54, 0.12, surface.guard);
      strip(1.68, -0.2, 1.68, 0.12, surface.guard);
      strip(1.54, 0.12, 1.54, -0.12, surface.guard);
      for (const o of [2.15, -2.15]) {
        const e = o * (high ? 1 : 2.1), A = foot(a, e, high), B = foot(b, e, high);
        const l = [at(a, o, -0.2), at(b, o, -0.2)];
        if (o > 0) quad(A, B, l[0], l[1], high ? surface.concrete : surface.grass, a.s, b.s, 0, 1.4);
        else quad(l[0], l[1], A, B, high ? surface.concrete : surface.grass, a.s, b.s, 0, 1.4);
      }
      if (!high) {
        // Close the embankment where it meets a bridge.
        for (const [r, over] of [[a, rows[i - 2]], [b, rows[i + 1]]])
          if (over?.way === way.raised)
            quad(foot(r, 4.515, false), foot(r, -4.515, false), at(r, 2.15, -0.2), at(r, -2.15, -0.2), surface.concrete, 0, 9, 0, 4);
        continue;
      }
      strip(-2.15, -1.5, 2.15, -1.5, surface.concrete);
      // Parapet on the outer edge only. The two decks meet in the middle.
      strip(2.15, -0.2, 2.15, 0.75, surface.concrete);
      strip(2.15, 0.75, 1.95, 0.75, surface.concrete);
      strip(1.95, 0.75, 1.95, -0.2, surface.concrete);
      if (i % 4 || track !== tracks[0]) continue;
      const [x, , z] = at(a, -2, 0), ground = Math.min(heightAt(x, z), 0.5) - 3;
      block(x, a.y - 2.3, z, a.ax, a.az, 7.4, 0.8, 1.8);
      block(x, ground, z, a.ax, a.az, 3.6, a.y - 2.3 - ground, 1.3);
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(xyz, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setAttribute("kind", new T.Float32BufferAttribute(kind, 1));
  yield;
  g.computeVertexNormals();
  g.computeBoundingSphere();
  return g;
}
async function trackMesh() {
  const material = new T.ShaderMaterial({
    uniforms: { daylight, ...sunUniforms },
    side: T.DoubleSide,
    vertexShader: `
    attribute float kind;
    flat varying float k;varying vec3 p,N;varying vec2 at;
    void main(){p=position;N=normal;k=kind;at=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
    fragmentShader: `
    uniform bool daylight;
    flat varying float k;varying vec3 p,N;varying vec2 at;
    ${atmosphereGLSL}
    ${sunlightGLSL}
    float cellHash(vec2 c){return fract(sin(dot(c,vec2(41.3,289.1)))*4375.5);}
    void main(){
      vec3 n=normalize(N),eye=cameraPosition-p,v=normalize(eye);
      if(dot(n,v)<0.)n=-n;
      vec2 aa=max(vec2(.001),fwidth(at));
      float fine=1.-smoothstep(.04,.2,max(aa.x,aa.y));
      float stones=mix(.5,cellHash(floor(at*14.)),fine);
      vec3 c=vec3(.40,.375,.345)*(.72+.5*stones);
      if(k==${surface.ballast}.){
        // Concrete sleepers every 65 cm, half buried between the stones.
        float tie=abs(fract(at.x/.65)-.5)*.65;
        float cover=(1.-smoothstep(.12,.12+aa.x,tie))*(1.-smoothstep(1.2,1.22+aa.y,abs(at.y)));
        cover=mix(.38*step(abs(at.y),1.2),cover,1.-smoothstep(.15,.5,aa.x));
        c=mix(c*(1.-.25*(1.-smoothstep(.5,1.,abs(abs(at.y)-.76)))),vec3(.56,.55,.525),cover);
      }else if(k==${surface.concrete}.){
        float stain=.5+.5*sin(at.x*1.7+2.*sin(at.x*.37));
        c=vec3(.60,.595,.575)*(.9+.08*stain-.06*stones);
        c*=1.-.35*(1.-smoothstep(.01,.012+aa.x,abs(fract(at.x/12.)-.5)*12.))*fine;
      }else if(k==${surface.steel}.)c=n.y>.5?vec3(.68,.69,.7):vec3(.33,.22,.16);
      else if(k==${surface.guard}.)c=vec3(.60,.50,.23);
      else if(k==${surface.grass}.)c=mix(vec3(.27,.30,.17),vec3(.40,.37,.27),stones*.2+.25+.2*sin(at.x*.21))*(daylight?1.:1.5);
      float sun=max(0.,dot(n,sunVector))*exposureAt(p,n,1.);
      vec3 light=daylight?vec3(.62,.70,.79)*(.82+.18*n.y)+sun*vec3(.66,.55,.42):vec3(.25,.31,.44)*(.8+.3*n.y);
      c*=light;
      if(k==${surface.steel}.&&n.y>.5)c=mix(c,horizonColor(reflect(-v,n)),.35);
      gl_FragColor=vec4(airlight(eye,c),1.);
    }`,
  });
  const mesh = new T.Mesh(await inPieces(trackGeometry()), material);
  mesh.name = "Surface metro track";
  // Before the rooms of the stations, see surface-platforms.js.
  mesh.renderOrder = -3;
  mesh.layers.enable(1);
  return mesh;
}

// Rock that shows behind an opening, and a lid over it that draws nothing but
// its depth. Whatever is drawn before the lid can be seen in the tunnel, and
// the hill that lies across it cannot.
const portalLength = 48, depthOf = { stub: -3.6, lid: -3.5, train: -4 };
function openings() {
  const group = new T.Group(), stubs = [];
  // A lid hides the hill in the mouth from somebody outside, not the city from
  // somebody who comes out.
  const lids = [T.BackSide, T.FrontSide].map((side) => new T.MeshBasicMaterial({ colorWrite: false, side }));
  for (const track of tracks.slice(0, 2)) for (const { s, into } of track.mouths) {
    const top = crownOf(track, { s, into }) - 0.35, shape = new T.ShapeGeometry(new T.Shape(section().map(([x, y]) => new T.Vector2(x, Math.min(y, top)))));
    const stub = tunnel(40), f = frame(track, s), lid = new T.Mesh(shape, lids[+into]);
    if (top < bore.crown) stub.uniforms.lid.value = top - 0.03;
    stub.place(track, into ? s + 24 : s - 24, 27, into ? s : 0, into ? 1e6 : s);
    const { mesh } = stub, inner = frame(track, into ? s + 28 : s - 28);
    mesh.geometry.boundingSphere = new T.Sphere(new T.Vector3(inner.x, inner.y, inner.z).sub(mesh.position), 40);
    mesh.frustumCulled = true;
    mesh.renderOrder = depthOf.stub;
    lid.renderOrder = depthOf.lid;
    lid.position.set(f.x, f.y, f.z);
    // Its x runs across the track as the section does.
    lid.rotation.y = Math.atan2(-f.ax, -f.az);
    stub.uniforms.mouth.value.x = s;
    stubs.push(stub);
    group.add(mesh, lid);
  }
  group.name = "Mouths of the metro tunnel";
  return { group, stubs };
}

const capacity = 24;
// Building the meshes, linking the programs and uploading the buffers each
// take a turn between frames. Nothing shows before it can draw at once.
export async function metroLine({ scene, paint, link }) {
  await loadTracks(assetFetch);
  const track = await trackMesh();
  await inPieces(blastRock());
  const mouths = openings();
  const body = new T.ShaderMaterial({ vertexShader: paint.vertexShader, fragmentShader: underSea(paint.fragmentShader), defines: paint.defines });
  body.uniforms = paint.uniforms;
  body.defaultAttributeValues = paint.defaultAttributeValues;
  const meshes = [];
  for (const near of [false, true]) {
    await uploadSlot();
    const mesh = new T.InstancedMesh(indexVehicle(buildMetro(near).body), body, capacity);
    vehicleInstances(mesh, "train", near);
    mesh.frustumCulled = false;
    mesh.renderOrder = depthOf.train;
    mesh.setMatrixAt(0, new T.Matrix4());
    mesh.count = 1;
    meshes.push(mesh);
  }
  const staging = new T.Group();
  staging.add(track, mouths.group, ...meshes);
  // The first draw can still compile if this one could not link.
  await Promise.resolve(link(staging)).catch(() => {});
  for (const mesh of meshes) mesh.count = 0;
  scene.add(track, ...meshes);
  terrainLayer.add(mouths.group);
  const ride = metroRide();
  let platforms;
  import("./surface-platforms.js").then((m) => m.surfacePlatforms({ scene, link })).then((see) => { platforms = see; }, console.warn);
  // The hall comes for whoever rides towards it. On foot the way down brings it.
  let asked;
  function askHall({ track, s }) {
    const stop = track.stations.find(({ name }) => name === hallName);
    if (asked || !stop || Math.abs(stop.s - s) > 1200) return;
    asked = import("./metro-hall.js").then(({ platformHall }) => platformHall((parts) => {
      const staging = new T.Group();
      staging.add(...parts);
      return link(staging);
    })).catch((error) => { console.warn("Platform hall unavailable", error); setTimeout(() => { asked = undefined; }, 20000); });
  }
  let showing = false;
  const down = [];
  // Where each train was a moment ago.
  const last = new WeakMap();
  function find(v) {
    const old = last.get(v), spot = locate(v, old?.track, old?.s);
    if (!spot) return void last.delete(v);
    const kept = Object.assign(old ?? { v }, spot);
    kept.at = kept.s + (kept.shift ?? 0);
    if (!old) last.set(v, kept);
    return kept;
  }
  // Where the train of this report is, see metro-pairs.js.
  const middle = { track: null, s: 0 };
  function trainAt(v) {
    const spot = find(v);
    if (!spot) return;
    middle.track = spot.track;
    middle.s = spot.at;
    return middle;
  }
  const obj = new T.Object3D();
  const pose = { x: 0, y: 0, z: 0, yaw: 0, offsets: [0, 0, 0, 0], grades: [0, 0, 0, 0] };
  const held = ({ track: line, s }) => bodyPose(line, Math.min(line.length - 40, Math.max(40, s)), pose);
  // A seat hangs on the same pose as the body, bend and gradient included.
  lateMounts.metro = (v, surface, portrait, view) => {
    const spot = trainAt(v);
    if (!spot) return null;
    held(spot);
    const s = Math.sin(pose.yaw), c = Math.cos(pose.yaw);
    return mountedOrbit(layout, view, portrait, ({ x: side, y, z }) => {
      const x = side + railShift(layout.rail, pose.offsets, z);
      return {
        x: pose.x - v.x + x * c + z * s,
        y: y + pose.y + bodyLift + railShift(layout.rail, pose.grades, z) - surface,
        z: pose.z - v.z + z * c - x * s,
      };
    });
  };
  // Mark the services that have a body, so the map can drop their dots.
  // `seat` is the train the camera sits in, `cabin` the open body for it. Returns
  // whether a train is so near that somebody may get in.
  function draw(vehicles, eye, range, cast, seat, cabin) {
    const spots = [];
    for (const v of vehicles) {
      if (v.mode !== "metro") continue;
      const spot = find(v);
      v.surfaced = !!spot;
      v.trails = false;
      if (spot) spots.push(spot);
    }
    coupleMetros(spots, seat);
    const corner = nearCorner(eye), own = seat && trainAt(seat), deep = ride.update(own, seat, eye, held);
    if (own) askHall(own);
    const hall = halls.find((one) => deep ? one.near(eye) : one.sees(eye));
    down.length = 0;
    for (const { uniforms } of mouths.stubs) ride.dimmed(uniforms);
    platforms?.(eye);
    for (const mesh of meshes) {
      mesh.count = 0;
      mesh.position.copy(corner);
    }
    let close = false;
    for (const { v, track, at, drawn } of spots) {
      v.trails = !drawn;
      v.below = [-33, 33].every((d) => wayAt(track, at + d) === way.tunnel);
      // The hill hides who is all inside, but not from somebody down there.
      if (!drawn || range >= 4000 || v.below && v !== seat && !deep && !hall) continue;
      if (hall && v.below) down.push({ v, track, s: at });
      held({ track, s: at });
      if ((deep || hall) && v !== seat && Math.hypot(pose.x - eye.x, pose.z - eye.z) > 420) continue;
      const far = Math.hypot(pose.x - eye.x, pose.z - eye.z, eye.y - pose.y), mesh = v === seat ? cabin : meshes[+(far < 330)];
      close ||= far < 145;
      if (mesh.count >= capacity) continue;
      obj.position.set(pose.x, pose.y + bodyLift, pose.z).sub(corner);
      obj.rotation.y = pose.yaw;
      obj.updateMatrix();
      const { offsets, grades, lineCode } = mesh.geometry.attributes;
      offsets.setXYZW(mesh.count, ...pose.offsets);
      grades.setXYZW(mesh.count, ...pose.grades);
      routeCode(lineCode, mesh.count, v.line, false, v === seat);
      mesh.setMatrixAt(mesh.count++, obj.matrix);
      // On a bridge a ground shadow would hang in the air beside it.
      if (wayAt(track, at) === way.ground) cast(pose);
    }
    for (const mesh of meshes) {
      mesh.visible = mesh.count > 0;
      if (mesh.count) uploadVehicle(mesh);
    }
    hall?.update(eye, down, deep ? ride.place : undefined);
    below.company = !!(deep && hall);
    if (!hall && below.place?.other) below.place.other = undefined;
    if (deep || hall) below.show([...(deep ? ride.parts : []), ...(hall?.parts ?? []), ...meshes, ...(deep && cabin ? [cabin, cabin.glazing] : [])]);
    else if (showing) below.show([]);
    showing = !!(deep || hall);
    return close;
  }
  return { draw, track };
}
