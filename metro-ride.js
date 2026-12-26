import { metro as layout } from "./domain/metro.js";
import { nextStation, trackPoint, way, wayAt } from "./domain/metro-line.js";
import { sky } from "./lighting.js";
import { lightCabin } from "./metro-cabin.js";
import { compactDevice } from "./device.js";
import { daylightAhead, tube, tunnel } from "./metro-tunnel.js";
import { below } from "./presentation/underground.js";

// The ride through the rock, for the train that the visitor sits in: when the
// city gives way to the tunnel, the light, and what there is to hear.
const half = layout.length / 2, rings = 260, behind = 130;
// Metres outside of a mouth from which the tunnel is kept ready, and how long
// it is kept after the ride.
const ready = 700, keep = 20000;
// Clear way between the side of a car and the rock.
const clearance = 1.1;

// Halls that take the place of the rock: { spans: [{ track, from, to }], ... } in metres
// of each track. Whoever builds one adds it when it can be drawn, see metro-hall.js.
export const halls = [];
// And the corridors between two of them, see platform-crossing.js.
export const crossings = new Map();
const spanAt = (track, s, near) => {
  for (const { spans } of halls) for (const span of spans) if (span.track === track && s > span.from - near && s < span.to + near) return span;
};

// The rock around a place: where it begins and ends, and how far inside the
// place is. That is negative in the open.
export function rockAt(track, s) {
  const { mouths } = track;
  let lo = mouths[0]?.into === false || !mouths.length && wayAt(track, s) === way.tunnel ? 0 : Infinity, best;
  function span(from, to) {
    const into = Math.min(from > 0 ? s - from : Infinity, to < track.length ? to - s : Infinity);
    if (!best || into > best.into) best = { from, to, into, mouth: from > 0 && (to >= track.length || s - from < to - s) ? from : to < track.length ? to : -1e5 };
  }
  for (const mouth of mouths) {
    if (mouth.into) lo = mouth.s;
    else {
      span(lo, mouth.s);
      lo = Infinity;
    }
  }
  if (lo < Infinity) span(lo, track.length);
  return best;
}

const a = [0, 0], b = [0, 0], c = [0, 0];
// One divided by the radius, positive where the track turns right.
function bendAt(track, s) {
  trackPoint(track, s - 12, a);
  trackPoint(track, s, b);
  trackPoint(track, s + 12, c);
  const ux = b[0] - a[0], uz = b[1] - a[1], wx = c[0] - b[0], wz = c[1] - b[1];
  return (ux * wz - uz * wx) / (Math.hypot(ux, uz) * Math.hypot(wx, wz) || 1) / 12;
}

export function metroRide({ clock = () => performance.now(), phone = compactDevice() } = {}) {
  let sleeve, end, used = -Infinity, before, open = 1;
  const parts = [];
  const facts = {}, place = { track: undefined, at: 0 };
  function leave(now) {
    place.track = undefined;
    below.deep = false;
    below.portal = Infinity;
    below.ride = undefined;
    before = undefined;
    open = 1;
    lightCabin(1, 0, 0);
    if (sleeve && now - used > keep) {
      sleeve.dispose();
      end.geometry.dispose();
      end.material.dispose();
      sleeve = end = undefined;
      parts.length = 0;
    }
    return false;
  }
  function move(id, track, s, now) {
    if (!before || before.id !== id || before.track !== track || Math.abs(s - before.s) > 60) {
      before = { id, track, s, now, speed: 0, effort: 0, fresh: true };
      return 1;
    }
    const time = Math.min(0.25, (now - before.now) / 1000);
    if (time <= 0) return 0;
    const speed = (s - before.s) / time, old = before.speed;
    before.speed = before.fresh ? speed : old + (speed - old) * -Math.expm1(-time / 0.12);
    const effort = before.fresh ? 0 : (before.speed - old) / time;
    before.effort += (effort - before.effort) * -Math.expm1(-time / 0.35);
    Object.assign(before, { s, now, fresh: false });
    return time;
  }
  // `held` tells the pose of a train at a place. Returns whether the eye is in the rock.
  function update(spot, v, eye, held) {
    const now = clock();
    if (!spot) return leave(now);
    const { track, s } = spot, pose = held(spot), time = move(v.id, track, s, now);
    const at = s - (eye.x - pose.x) * Math.sin(pose.yaw) - (eye.z - pose.z) * Math.cos(pose.yaw);
    const rock = rockAt(track, at), into = rock?.into ?? -Infinity;
    if (into > -ready && !sleeve) {
      // A phone gets a ring every six metres, without cables.
      sleeve = phone ? tunnel(rings, tube(rings, 4, true)) : tunnel(rings);
      end = daylightAhead();
      parts.push(sleeve.mesh, end);
    }
    // On the way in the lid of the mouth lies behind the eye at once, and the
    // hill would show ahead. On the way out the street may come a little early.
    below.deep = into > (rock?.mouth === rock?.to ? 3 : 0);
    below.portal = Math.abs(into);
    // Eyes take a moment to get used to the dark, and to the day.
    const target = into > 0 ? 0 : 1;
    open += Math.sign(target - open) * Math.min(Math.abs(target - open), time / 1.1);
    // At a hall the rock ends, and begins again behind it.
    const span = spanAt(track, at, behind + rings * 1.5), hall = span ? Math.min(1, Math.max(0, 0.5 + Math.min(at - span.from, span.to - at) / 8)) : 0;
    Object.assign(place, { track, at });
    const smear = Math.min(30, Math.max(0, before.speed)) / 120;
    lightCabin(open, s, smear);
    if (sleeve && into > -ready) {
      used = now;
      const { uniforms } = sleeve;
      const from = span && at > span.to ? span.to : rock.from, to = span && at < span.from ? span.from : rock.to;
      sleeve.mesh.visible = !span || at <= span.from || at >= span.to;
      if (sleeve.mesh.visible) sleeve.place(track, at, behind, Math.max(from, rock.from), Math.min(to, rock.to));
      uniforms.train.value.set(s, half, 1, 1);
      uniforms.smear.value = smear;
      uniforms.gain.value = 1 - 0.5 * open;
      airAt(uniforms.mouth.value, rock.mouth);
      end.visible = below.portal < behind + 160;
      if (end.visible && rock.mouth > 0) {
        const f = held({ track, s: rock.mouth });
        end.position.set(f.x, f.y, f.z);
        // Out of the rock, forwards or back.
        end.rotation.y = f.yaw + (rock.mouth === rock.from ? Math.PI : 0);
        const day = sky.dayMix.value;
        end.material.color.setRGB(0.04 + 0.9 * day, 0.05 + 0.9 * day, 0.08 + 0.9 * day);
        held(spot);
      }
    }
    below.ride = Object.assign(facts, {
      id: v.id, inside: true, speed: Math.max(0, before.speed), effort: before.effort, bend: bendAt(track, at),
      tunnel: Math.min(1, Math.max(0, 0.5 + into / 12)), hall, walls: into > 0 ? clearance + 6 * hall : 0, portal: below.portal,
      doors: +!!v.doorsReleased, closing: !!v.doorsClosing, next: nextStation(track, s)?.name, crowd: 0,
    });
    return below.deep;
  }
  function airAt(out, s) {
    const [r, g, b] = sky.skyLight.value, day = sky.dayMix.value;
    out.set(s, 0.01 + 1.5 * r * day, 0.012 + 1.5 * g * day, 0.018 + 1.5 * b * day);
  }
  // The rock behind an opening, for somebody out in the street.
  function dimmed(uniforms) {
    airAt(uniforms.mouth.value, uniforms.mouth.value.x);
    uniforms.gain.value = 1 - 0.5 * sky.dayMix.value;
    if (before) uniforms.train.value.set(before.s, half, 1, 1);
    else uniforms.train.value.z = uniforms.train.value.w = 0;
  }
  return { update, dimmed, parts, place };
}
