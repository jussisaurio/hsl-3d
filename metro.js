import * as T from "three";
import { doorway, train, windowBays } from "./domain/train.js";
import {
  bodyPose, locate, portal, railHeight, raised, trackPoint, tracks,
} from "./domain/metro-line.js";
import { advanceCall, stationCall } from "./simulation/station-call.js";
import { warmup } from "./presentation/warmup-state.js";
import { uploadSlot } from "./uploads.js";
import { coachFinish, vehicleFinish } from "./domain/vehicle-finishes.js";
import { bodyLift } from "./domain/vehicle-datum.js";
import { indexVehicle, nearCorner } from "./fleet-buffers.js";
import { vehicleInstances, uploadVehicle } from "./fleet-instances.js";
import { routeCode } from "./presentation/vehicle-signs.js";
import { assemble } from "./vehicle-model.js";
import { heightAt } from "./terrain.js";
import { daylight } from "./lighting.js";
import { atmosphereGLSL } from "./look.js";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";
import { sm5 } from "./sm5.js";

const orange = "#f2600c", ink = "#0c1016";
// The metro shares the train's sections, joints and shader. Three doors a
// side, a black mask around the windscreen and orange from sill to roof.
const layout = {
  ...train,
  cars: train.cars.map((car) => {
    const doors = [-5.4, 0, 5.4].map((z) => doorway(car.centre + z, 1.5));
    return { ...car, doors, windows: windowBays(car.lo, car.hi, doors, 2.1) };
  }),
};
function nose(part, box, half) {
  return (cab, sign) => {
    const index = cab.index.array, { uv } = cab.attributes;
    const zones = { paint: [], mask: [], glass: [], skirt: [] };
    for (let i = 0; i < index.length; i += 3) {
      let f = 0, y = 0;
      for (let k = 0; k < 3; k++) {
        f = Math.max(f, Math.abs(uv.getX(index[i + k]) - 0.5) * 2);
        y += (uv.getY(index[i + k]) * 3.735 + 0.29) / 3;
      }
      const zone = y < 0.76 ? "skirt" : f > 0.88 || y < 1.58 || y > 3.72 ? "paint" : f > 0.77 || y < 1.75 || y > 3.42 ? "mask" : "glass";
      zones[zone].push(index[i], index[i + 1], index[i + 2]);
    }
    for (const [zone, colour, finish] of [["paint", orange, 0], ["mask", ink, 0], ["glass", "#26394a", vehicleFinish.window], ["skirt", "#202533", 0]]) {
      const g = cab.clone();
      g.setIndex(zones[zone]);
      part(g, 0, 0, sign * half, colour, finish);
    }
    const display = new T.PlaneGeometry(1.15, 0.25).rotateX(-0.6);
    if (sign < 0) display.rotateY(Math.PI);
    part(display, 0, 3.58, sign * (half - 1.46), "#04060a", coachFinish.frontDisplay);
    // Grab rails below the mask.
    for (const s of [-1, 1]) box(s * 1.36, 1.42, sign * (half - 0.72), 0.05, 0.5, 0.05, "#c9ced2");
  };
}
export function metroModel(near) {
  const parts = [];
  const cubes = new Map();
  const part = (g, x, y, z, c, finish = 0) => parts.push({ g, x, y, z, c, finish, sx: 1, sy: 1, sz: 1 });
  const box = (x, y, z, a, b, d, c, r = 0, finish = 0, rx = 0, rz = 0) => {
    const key = [a, b, d, rz].join();
    let g = cubes.get(key);
    if (!g) {
      g = new T.BoxGeometry(a, b, d);
      if (rz) g.rotateZ(rz);
      cubes.set(key, g);
    }
    part(g, x, y, z, c, finish);
  };
  sm5({
    box, part, near, layout,
    livery: { white: orange, paint: orange, trim: "#8f969c", sill: "#d8dcde", nose: nose(part, box, train.length / 2) },
  });
  return indexVehicle(assemble(parts, "metro"));
}

// Ballast, sleepers, conductor rail and running rails in one mesh, on an
// embankment that becomes a concrete viaduct over the streets and the sea.
const surface = { ballast: 0, concrete: 1, steel: 2, guard: 3, grass: 4 };
// Offsets run left to right across the direction of travel.
const at = (r, o, h) => [r.x - r.az * o, r.y + h, r.z + r.ax * o];
function frame(track, s) {
  const p = trackPoint(track, s, [0, 0]), q = trackPoint(track, s + 1, [0, 0]);
  const dx = q[0] - p[0], dz = q[1] - p[1], d = Math.hypot(dx, dz) || 1;
  return { x: p[0], z: p[1], ax: dx / d, az: dz / d, y: railHeight(p[0]), s };
}
export function trackGeometry() {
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
  for (const track of tracks) {
    const rows = [];
    for (let s = 6; s < track.length - 6; s += 10) rows.push(frame(track, s));
    const foot = (r, o, raised) => {
      const point = at(r, o, 0);
      if (raised) return at(r, o, -1.5);
      point[1] = Math.min(point[1] - 0.3, heightAt(point[0], point[2]) - 0.3);
      return point;
    };
    for (let i = 1; i < rows.length; i++) {
      const a = rows[i - 1], b = rows[i];
      if (Math.max(a.x, b.x) < portal) continue;
      const high = raised(a.x, b.x);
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
          if (over && raised(over.x, r.x))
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
  g.computeVertexNormals();
  g.computeBoundingSphere();
  return g;
}
function trackMesh() {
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
  const mesh = new T.Mesh(trackGeometry(), material);
  mesh.name = "Surface metro track";
  mesh.layers.enable(1);
  return mesh;
}

const capacity = 24;
// Building the meshes, linking the programs and uploading the buffers each
// take a turn between frames. Nothing shows before it can draw at once.
export async function metroLine({ scene, renderer, camera, paint, link }) {
  const track = trackMesh();
  const meshes = [];
  for (const near of [false, true]) {
    await uploadSlot();
    const mesh = new T.InstancedMesh(metroModel(near), paint, capacity);
    vehicleInstances(mesh, "train", near);
    mesh.frustumCulled = false;
    mesh.setMatrixAt(0, new T.Matrix4());
    mesh.count = 1;
    meshes.push(mesh);
  }
  // Behind the title the first minute links and draws newcomers in turn.
  if (!warmup.titled) {
    const staging = new T.Group();
    staging.add(track, ...meshes);
    // The first draw can still compile if this one could not link.
    await Promise.resolve(link(staging)).catch(() => {});
    const target = new T.WebGLRenderTarget(4, 4, { samples: renderer.sceneSamples || 0 });
    track.frustumCulled = false;
    for (const mesh of [track, ...meshes]) {
      await uploadSlot();
      const previous = renderer.getRenderTarget();
      renderer.setRenderTarget(target);
      renderer.render(mesh, camera);
      renderer.setRenderTarget(previous);
    }
    target.dispose();
    track.frustumCulled = true;
  }
  for (const mesh of meshes) mesh.count = 0;
  scene.add(track, ...meshes);
  const obj = new T.Object3D();
  const pose = { x: 0, y: 0, z: 0, yaw: 0, offsets: [0, 0, 0, 0], grades: [0, 0, 0, 0] };
  const calls = new Map();
  // Mark the services that have a body, so the map can drop their dots.
  function draw(vehicles, eye, range, time, cast) {
    const corner = nearCorner(eye);
    for (const mesh of meshes) {
      mesh.count = 0;
      mesh.position.copy(corner);
    }
    for (const v of vehicles) {
      if (v.mode !== "metro") continue;
      const spot = range < 4000 && locate(v);
      v.surfaced = !!spot;
      if (!spot) {
        calls.delete(v.id);
        continue;
      }
      let call = calls.get(v.id);
      if (!call) calls.set(v.id, call = stationCall());
      const { track: line } = spot;
      const s = advanceCall(call, line, spot.s, v.speed, time);
      bodyPose(line, Math.min(line.length - 40, Math.max(40, s)), pose);
      const mesh = meshes[+(Math.hypot(pose.x - eye.x, pose.z - eye.z, eye.y - pose.y) < 330)];
      if (mesh.count === capacity) continue;
      obj.position.set(pose.x, pose.y + bodyLift, pose.z).sub(corner);
      obj.rotation.y = pose.yaw;
      obj.updateMatrix();
      const { offsets, grades, lineCode } = mesh.geometry.attributes;
      offsets.setXYZW(mesh.count, ...pose.offsets);
      grades.setXYZW(mesh.count, ...pose.grades);
      routeCode(lineCode, mesh.count, v.line);
      mesh.setMatrixAt(mesh.count++, obj.matrix);
      // On a bridge a ground shadow would hang in the air beside it.
      if (!raised(pose.x)) cast(pose);
    }
    for (const mesh of meshes) {
      mesh.visible = mesh.count > 0;
      if (mesh.count) uploadVehicle(mesh);
    }
  }
  return { draw, track };
}
