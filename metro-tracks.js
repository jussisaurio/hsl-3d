import * as T from "three";
import { bore } from "./domain/metro.js";
import { railHeight, trackPoint, tracks, way, wayAt } from "./domain/metro-line.js";
import { edge, rise, stations as rooms } from "./domain/surface-stations.js";
import { compactDevice } from "./device.js";
import { daylight } from "./lighting.js";
import { atmosphereGLSL } from "./look.js";
import { section, tunnel, tube } from "./metro-tunnel.js";
import { sunUniforms, sunlightGLSL } from "./sunlight.js";
import { heightAt } from "./terrain.js";

// The rails of the metro in the open: ballast, sleepers, conductor rail and
// running rails on an embankment, which becomes a concrete viaduct over the
// streets and the sea. Where they go into the rock stands a plain concrete portal.
//
// It is cut into sections of 640 m, both directions in one. A section far away is
// a strip with its two sides, one close by gets the profile of the rails, made
// when somebody comes near, and one further than `see` is not drawn at all.
const surface = { ballast: 0, concrete: 1, steel: 2, guard: 3, grass: 4 };
const stretch = 640, step = 10;
// A phone sees half as far, and its rails have no sides and no conductor rail.
export const reachOf = (phone) => phone ? { near: 90, see: 1300, mouth: 350, stubs: 2 } : { near: 200, see: 2800, mouth: 900, stubs: 4 };

// Offsets run left to right across the direction of travel.
const at = (r, o, h) => [r.x - r.az * o, r.y + h, r.z + r.ax * o];
export function frame(track, s) {
  const p = trackPoint(track, s, [0, 0]), q = trackPoint(track, s + 1, [0, 0]);
  const dx = q[0] - p[0], dz = q[1] - p[1], d = Math.hypot(dx, dz) || 1;
  return { x: p[0], z: p[1], ax: dx / d, az: dz / d, y: railHeight(track, s), s, way: wayAt(track, s) };
}
const open = (kind) => kind !== way.tunnel;

// The box behind an opening runs into the hill until that covers it, and where no
// hill does, a little past the piece of tunnel that one can look into.
const box = { side: 3.35, foot: -3, least: 48, most: 64 };
const inwards = (mouth, d) => mouth.s + (mouth.into ? d : -d);
// How high the portal stands over the rails: lower where a street covers it.
export function crownOf(track, mouth) {
  const { x, y, z } = frame(track, inwards(mouth, box.least));
  return Math.max(4.4, Math.min(5.35, heightAt(x, z) - y));
}
function portalLength(track, mouth, top) {
  const { x, y, z } = frame(track, inwards(mouth, box.least));
  return heightAt(x, z) > y + top - 0.6 ? box.least : box.most;
}

// Both services of a direction lie on the same rails up to Itäkeskus, so those of
// the second one count only from where they part.
function apart(track, s, twin) {
  if (!twin) return true;
  const [x, z] = trackPoint(track, s, [0, 0]);
  return !twin.blocks.some((block) => {
    if (Math.hypot(x - block.x, z - block.z) > block.r + 3) return false;
    for (let i = block.from; i < block.end; i++) {
      const u = twin.x[i + 1] - twin.x[i], w = twin.z[i + 1] - twin.z[i], t = Math.max(0, Math.min(1, ((x - twin.x[i]) * u + (z - twin.z[i]) * w) / (u * u + w * w)));
      if (Math.hypot(x - twin.x[i] - t * u, z - twin.z[i] - t * w) < 2.5) return true;
    }
    return false;
  });
}
// [{ spine, runs: [{ track, from, to }], mouths, platforms }], a spine of points along it.
export function sections(list = tracks) {
  const steps = cutting(list);
  for (;;) {
    const { done, value } = steps.next();
    if (done) return value;
  }
}
// The same in steps of 400 m, see metroTracks.
function* cutting(list) {
  const out = [];
  function* pieces(track, twin) {
    const found = [];
    let from;
    for (let s = step; s <= track.length - step; s += step) {
      if (s % 400 === 0) yield;
      const here = s + step <= track.length - step && (open(wayAt(track, s)) || open(wayAt(track, s + step))) && apart(track, s, twin);
      if (here) from ??= s;
      else if (from !== undefined) {
        found.push({ track, from, to: s });
        from = undefined;
      }
    }
    return found;
  }
  for (const k of [0, 2]) for (const { track, from, to } of list[k] ? yield* pieces(list[k], list[k - 2]) : []) {
    const count = Math.max(1, Math.round((to - from) / stretch));
    for (let i = 0; i < count; i++) {
      const cut = (j) => j === count ? to : from + Math.round((to - from) * j / count / step) * step;
      const run = { track, from: cut(i), to: cut(i + 1) }, spine = [];
      for (let s = run.from; s <= run.to + 39; s += 40) {
        const { x, y, z } = frame(track, Math.min(s, run.to));
        spine.push([x, y, z]);
      }
      out.push({ spine, runs: [run], mouths: [], platforms: [] });
    }
  }
  const nearest = (x, z) => {
    let best, least = Infinity;
    for (const part of out) for (const p of part.spine) {
      const d = Math.hypot(p[0] - x, p[2] - z);
      if (d < least) [best, least] = [part, d];
    }
    return best;
  };
  for (const k of [1, 3]) for (const { track, from, to } of list[k] ? yield* pieces(list[k], list[k - 2]) : [])
    for (let s = from; s < to; s += step) {
      if (s % 400 === 0) yield;
      const part = nearest(...trackPoint(track, s + step / 2, [0, 0])), last = part.runs.at(-1);
      if (last.track === track && last.to === s) last.to = s + step;
      else part.runs.push({ track, from: s, to: s + step });
    }
  // Three stations have rooms and roofs of their own in surface-platforms.js.
  const own = new Set(rooms.map(({ name }) => name));
  for (const [k, track] of list.entries()) {
    yield;
    const twin = k > 1 && list[k - 2];
    for (const mouth of track.mouths) if (!mouth.cover && apart(track, mouth.s, twin)) nearest(...trackPoint(track, mouth.s, [0, 0])).mouths.push({ track, ...mouth });
    for (const stop of track.stations)
      if (open(wayAt(track, stop.s)) && !own.has(stop.name) && stop.far && apart(track, stop.s, twin)) nearest(...trackPoint(track, stop.s, [0, 0])).platforms.push({ track, ...stop });
  }
  return out;
}

// `detail` 0 from afar, 1 close by on a phone, 2 close by.
export function sectionGeometry({ runs, mouths, platforms }, detail) {
  const xyz = [], uv = [], kind = [];
  function quad(a, b, c, d, k, s, t, w0, w1) {
    xyz.push(...a, ...b, ...c, ...c, ...b, ...d);
    uv.push(s, w0, t, w0, s, w1, s, w1, t, w0, t, w1);
    for (let i = 0; i < 6; i++) kind.push(k);
  }
  function block(x, y, z, ax, az, w, h, d) {
    // Upright box with its length along (ax, az), open underneath.
    const corner = (i, j, e) => [x + (ax * d * e - az * w * i) / 2, y + h * j, z + (az * d * e + ax * w * i) / 2];
    for (const [i, e] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const l = i ? [i, i] : [-e, e], m = i ? [i, -i] : [e, e];
      quad(corner(l[0], 0, l[1]), corner(m[0], 0, m[1]), corner(l[0], 1, l[1]), corner(m[0], 1, m[1]), surface.concrete, 0, i ? d : w, 0, h);
    }
    if (detail) quad(corner(1, 1, -1), corner(1, 1, 1), corner(-1, 1, -1), corner(-1, 1, 1), surface.concrete, 0, d, 0, w);
  }
  function portal(track, mouth) {
    const top = crownOf(track, mouth), length = portalLength(track, mouth, top), face = frame(track, mouth.s);
    const inner = section().map(([o, h]) => [o, Math.min(h, top - 0.35)]), outer = inner.map(([o, h]) => {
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
    let near = face;
    for (let d = 16; d <= length; d += 16) {
      const deep = frame(track, inwards(mouth, d));
      const strip = (o, h, w, g) => quad(at(near, o, h), at(deep, o, h), at(near, w, g), at(deep, w, g), surface.concrete, d - 16, d, 0, Math.hypot(w - o, g - h));
      strip(box.side, box.foot, box.side, top);
      strip(box.side, top, -box.side, top);
      strip(-box.side, top, -box.side, box.foot);
      near = deep;
    }
    if (length > box.least) quad(at(near, -box.side, box.foot), at(near, box.side, box.foot), at(near, -box.side, top), at(near, box.side, top), surface.concrete, 0, 6.7, 0, 7);
  }
  // A plain slab where the map has a platform. Its height is an estimate.
  function platform({ track, from, to, near, far, side }) {
    const a = Math.max(edge, near) * side, b = far * side, lo = Math.max(step, from), hi = Math.min(track.length - step, to);
    if (far - Math.max(edge, near) < 1) return;
    const count = Math.max(1, Math.round((hi - lo) / 20));
    for (let i = 0; i < count; i++) {
      const [p, q] = [i, i + 1].map((j) => frame(track, lo + (hi - lo) * j / count));
      quad(at(p, a, rise), at(q, a, rise), at(p, b, rise), at(q, b, rise), surface.concrete, p.s, q.s, 0, far - near);
      if (detail) for (const o of [a, b]) quad(at(p, o, -0.6), at(q, o, -0.6), at(p, o, rise), at(q, o, rise), surface.concrete, p.s, q.s, 0, 1.6);
      if (detail) for (const [end, r] of [[0, p], [count - 1, q]]) if (i === end) quad(at(r, a, -0.6), at(r, b, -0.6), at(r, a, rise), at(r, b, rise), surface.concrete, 0, far - near, 0, 1.6);
    }
  }
  const foot = (r, o, raised) => {
    const point = at(r, o, 0);
    if (raised) return at(r, o, -1.5);
    point[1] = Math.min(point[1] - 0.3, heightAt(point[0], point[2]) - 0.3);
    return point;
  };
  for (const mouth of mouths) portal(mouth.track, mouth);
  for (const stop of platforms) platform(stop);
  // Only one of the two decks carries the piers.
  const lead = runs[0].track;
  for (const { track, from, to } of runs) {
    const stride = detail ? step : 2 * step;
    for (let s = from; s < to; s += stride) {
      const a = frame(track, s), b = frame(track, Math.min(to, s + stride));
      if (!open(a.way) && !open(b.way)) continue;
      const high = a.way === way.raised || b.way === way.raised;
      const strip = (o, h, w, g, k, u0 = o, u1 = w) => quad(at(a, o, h), at(b, o, h), at(a, w, g), at(b, w, g), k, a.s, b.s, u0, u1);
      strip(2.15, -0.2, -2.15, -0.2, surface.ballast);
      if (detail) for (const o of [-0.762, 0.762]) {
        strip(o + 0.036, 0, o - 0.036, 0, surface.steel);
        if (detail < 2) continue;
        strip(o + 0.036, -0.17, o + 0.036, 0, surface.steel);
        strip(o - 0.036, 0, o - 0.036, -0.17, surface.steel);
      }
      if (detail > 1) {
        // The conductor rail runs under a yellow guard on the outer side.
        strip(1.68, 0.12, 1.54, 0.12, surface.guard);
        strip(1.68, -0.2, 1.68, 0.12, surface.guard);
        strip(1.54, 0.12, 1.54, -0.12, surface.guard);
      }
      for (const o of [2.15, -2.15]) {
        const e = o * (high ? 1 : 2.1), A = foot(a, e, high), B = foot(b, e, high);
        const l = [at(a, o, -0.2), at(b, o, -0.2)], k = high ? surface.concrete : surface.grass;
        if (o > 0) quad(A, B, l[0], l[1], k, a.s, b.s, 0, 1.4);
        else quad(l[0], l[1], A, B, k, a.s, b.s, 0, 1.4);
      }
      if (!high) {
        // Close the embankment where it meets a bridge.
        for (const [r, over] of [[a, a.s - step], [b, b.s + step]])
          if (wayAt(track, over) === way.raised)
            quad(foot(r, 4.515, false), foot(r, -4.515, false), at(r, 2.15, -0.2), at(r, -2.15, -0.2), surface.concrete, 0, 9, 0, 4);
        continue;
      }
      // Parapet on the outer edge only. The two decks meet in the middle.
      strip(2.15, -0.2, 2.15, 0.75, surface.concrete);
      if (detail) {
        strip(-2.15, -1.5, 2.15, -1.5, surface.concrete);
        strip(2.15, 0.75, 1.95, 0.75, surface.concrete);
        strip(1.95, 0.75, 1.95, -0.2, surface.concrete);
      }
      const pier = Math.ceil(s / 40) * 40;
      if (track !== lead || pier >= s + stride) continue;
      const r = frame(track, pier), [x, , z] = at(r, -2, 0), ground = Math.min(heightAt(x, z), 0.5) - 3;
      block(x, r.y - 2.3, z, r.ax, r.az, 7.4, 0.8, 1.8);
      block(x, ground, z, r.ax, r.az, 3.6, r.y - 2.3 - ground, 1.3);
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
function trackMaterial() {
  return new T.ShaderMaterial({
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
}

// Rock that shows behind an opening, and a lid over it that draws nothing but
// its depth. Whatever is drawn before the lid can be seen in the tunnel, and
// the hill that lies across it cannot.
const depthOf = { stub: -3.6, lid: -3.5 };
function* openings(mouths, { mouth: far, stubs: most }, phone) {
  const group = new T.Group(), simple = tube(40, 4, true), full = phone ? simple : tube(40);
  yield;
  // A lid hides the hill in the mouth from somebody outside, not the city from
  // somebody who comes out.
  const lids = [T.BackSide, T.FrontSide].map((side) => new T.MeshBasicMaterial({ colorWrite: false, side }));
  // A few pieces of rock serve the mouths close by, whichever those are.
  const stubs = Array.from({ length: most }, () => ({ ...tunnel(40, full), mouth: undefined }));
  for (const { mesh } of stubs) {
    mesh.frustumCulled = true;
    mesh.renderOrder = depthOf.stub;
    mesh.geometry = simple;
    group.add(mesh);
  }
  const places = mouths.map((mouth) => {
    const { track, s, into } = mouth, top = crownOf(track, mouth) - 0.35, f = frame(track, s);
    const lid = new T.Mesh(new T.ShapeGeometry(new T.Shape(section().map(([x, y]) => new T.Vector2(x, Math.min(y, top))))), lids[+into]);
    lid.renderOrder = depthOf.lid;
    lid.position.set(f.x, f.y, f.z);
    // Its x runs across the track as the section does.
    lid.rotation.y = Math.atan2(-f.ax, -f.az);
    group.add(lid);
    return { mouth, top, f, lid, away: 0, stub: undefined };
  });
  function seat(place, stub) {
    const { mouth: { track, s, into }, top } = place;
    if (stub.serves) stub.serves.stub = undefined;
    stub.serves = place;
    place.stub = stub;
    stub.uniforms.lid.value = top < bore.crown ? top - 0.03 : 99;
    stub.place(track, into ? s + 24 : s - 24, 27, into ? s : 0, into ? 1e6 : s);
    const { mesh } = stub, inner = frame(track, into ? s + 28 : s - 28);
    mesh.boundingSphere = new T.Sphere(new T.Vector3(inner.x, inner.y, inner.z).sub(mesh.position), 40);
    stub.uniforms.mouth.value.x = s;
  }
  function look(eye) {
    for (const place of places) place.away = Math.hypot(place.f.x - eye.x, place.f.y - eye.y, place.f.z - eye.z);
    const close = places.filter(({ away }) => away < far).sort((a, b) => a.away - b.away).slice(0, most);
    for (const place of places) place.lid.visible = close.includes(place);
    for (const place of close) if (!place.stub) seat(place, stubs.find((stub) => !close.includes(stub.serves)));
    for (const stub of stubs) {
      const { mesh, serves: place } = stub;
      mesh.visible = !!place && close.includes(place);
      if (mesh.visible) mesh.geometry = place.away < 160 ? full : simple;
    }
  }
  group.name = "Mouths of the metro tunnel";
  return { group, stubs, look };
}

// The rails and the mouths, and which of them stand for an eye at a place. All
// of them do until the first look, so that their programs get linked. All that
// at once is too much for one picture, so it stops now and then for whoever has
// something else to do.
export function* metroTracks({ phone = compactDevice() } = {}) {
  const reach = reachOf(phone), material = trackMaterial(), group = new T.Group(), parts = yield* cutting(tracks);
  group.name = "Surface metro track";
  function mesh(part, detail) {
    const made = new T.Mesh(sectionGeometry(part, detail), material);
    made.name = "Surface metro track";
    // Before the rooms of the stations, see surface-platforms.js.
    made.renderOrder = -3;
    made.layers.enable(1);
    group.add(made);
    return made;
  }
  yield;
  for (const part of parts) {
    part.far = mesh(part, 0);
    yield;
  }
  const mouths = yield* openings(parts.flatMap((part) => part.mouths), reach, phone);
  const awayFrom = ({ spine }, { x, y, z }) => {
    let least = Infinity;
    for (const p of spine) least = Math.min(least, Math.hypot(p[0] - x, p[1] - y, p[2] - z));
    return least;
  };
  function look(eye) {
    let made = false;
    for (const part of parts) {
      const away = awayFrom(part, eye);
      // One section a picture, and it stays until well out of sight.
      if (away < reach.near && !part.near && !made) {
        part.near = mesh(part, phone ? 1 : 2);
        made = true;
      } else if (part.near && away > reach.near + 400) {
        part.near.geometry.dispose();
        group.remove(part.near);
        part.near = undefined;
      }
      const close = !!part.near && away < reach.near + 40;
      if (part.near) part.near.visible = close;
      part.far.visible = !close && away < reach.see;
    }
    mouths.look(eye);
  }
  return { group, mouths, look, parts, see: reach.see };
}
