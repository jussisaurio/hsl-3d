import { light, sets, stage } from "./film-sets.js";
import { live } from "./film-shots.js";
import { locate, measure } from "./film-route.js";
import { meets } from "./film-clearance.js";

// Chooses the next shot while the present one runs, and says when to cut.
// Every idea is rated for its light, for how long ago the city was seen like
// this, and for its contrast with the shot before. The best one is built. If
// something is in its way, the next best has its turn.
const slice = 1.2; // milliseconds for each frame
const fading = 700; // milliseconds that new streets need to appear
const later = { long: 5, kerb: 4, track: 4, glide: 5, hold: 5, flank: 6, ferry: 6, berth: 25, place: 1, window: 7 };

export function createDirector({ world, still, compact, random }) {
  const past = [], banned = new Map(), asked = new Set();
  const context = {};
  let plan, work, ready, spare, help, since = 0, askedAt = 0, overdue = 0, idle = 0, hung = 0, trail, cue;
  const counts = { ideas: 0, built: 0, blocked: 0, missed: 0, late: 0, understudy: 0 };

  // Lines come one at a time, so that the film does not cost a burst of requests.
  function routeOf(v, now) {
    const key = v.mode + v.line;
    if (!asked.has(key)) {
      if (now - askedAt < 350) return;
      askedAt = now;
      asked.add(key);
    }
    return world.route(v);
  }

  function rate(idea, last) {
    let score = idea.weight * (0.8 + 0.45 * random());
    const turns = past.length;
    for (let i = turns - 1, ago = 1; i >= 0; i--, ago++) {
      const old = past[i];
      // Nothing is ever in its way, so it would come after every other place.
      if (idea.rare && old.kind === idea.kind && ago < later[idea.kind]) return 0;
      if (old.kind === idea.kind && idea.kind !== "place") score *= ago < later[idea.kind] ? (ago === 1 ? 0.02 : 0.3 + 0.7 * ago / later[idea.kind]) : 1;
      if (old.name === idea.name) score *= ago < 60 ? 0.01 + 0.99 * (ago / 60) ** 3 : 1;
      const apart = Math.hypot(old.x - idea.x, old.z - idea.z);
      if (apart < 220 && ago < 12 && old.name !== idea.name) score *= 0.35 + 0.05 * ago;
      if (idea.subject && old.subject === idea.subject) score *= ago === 1 && past[i - 1]?.subject !== idea.subject ? 1.15 : ago < 14 ? 0.12 : 1;
      if (ago > 60) break;
    }
    if (last) {
      if (last.kind === "place" && idea.kind === "place") score *= 0.15;
      if (last.height !== idea.height) score *= 1.3;
      if (last.lens !== idea.lens) score *= 1.25;
      if (last.pace !== idea.pace) score *= 1.15;
      // Far streets have to come over the network first.
      const far = Math.hypot(last.x - idea.x, last.z - idea.z);
      if (far > 1800) score *= compact ? 0.35 : 0.7;
    }
    return score;
  }

  function ideas({ feed, now, night }, places) {
    const list = [], sun = world.sun(), last = past.at(-1);
    for (const place of sets) {
      const idea = stage(place);
      idea.weight *= place.best?.(light(sun, night, place.from.eye, place.from.aim)) ?? 1;
      list.push(idea);
    }
    // A sample of the fleet is enough and keeps this short.
    const start = Math.floor(random() * feed.vehicles.length), wanted = places ? 0 : 26, kinds = live.filter((kind) => still ? kind.steady : kind.kind !== "window" || world.seat);
    // There are hundreds of buses and one or two ferries, so these always count.
    const sailing = places ? [] : feed.vehicles.filter((v) => v.mode === "ferry");
    for (let i = -sailing.length, seen = 0; i < feed.vehicles.length && seen < wanted; i++) {
      const v = i < 0 ? sailing[i + sailing.length] : feed.vehicles[(start + i * 7) % feed.vehicles.length];
      if (i >= 0 && v.mode === "ferry") continue;
      if (!v.line || !kinds.some((kind) => kind.modes.includes(v.mode)) || feed.time - v.time > 8) continue;
      const range = Math.hypot(v.x - 250, v.z - 350);
      if (range > (v.mode === "ferry" ? 5200 : 3400)) continue;
      seen++;
      const path = v.mode === "ferry" ? null : routeOf(v, now), where = path && locate(path.line, measure(path.line), v);
      // Some run well beside the line that is published for them. The camera would
      // look for them in the wrong place.
      if (v.mode !== "ferry" && (!where || where.off > 3.5)) continue;
      // Buses fill the streets. Trams are the face of this city.
      const share = { tram: 1.25, bus: 0.62, train: 1, ferry: 1.6 }[v.mode] * (range < 1700 ? 1 : 0.6);
      for (const kind of kinds) {
        if (!kind.modes.includes(v.mode) || kind.fits?.(v) === false) continue;
        list.push({ ...kind, weight: kind.weight * share * (kind.best?.({ rain: world.rain?.(), night }) ?? 1), subject: v.id, name: `${kind.kind} ${v.line}`, x: v.x, z: v.z, v, path, at: where?.at });
      }
    }
    // After a view of a place something that moves has its turn. The understudy
    // is there if nothing does.
    const turn = !places && last?.kind === "place" && past.length > 1;
    // The film opens from the air, close to what the map has shown so far. That
    // is in the memory of the graphics card already.
    if (!past.length) for (const idea of list) idea.weight *= !idea.v && idea.height === "high" && stands(idea) ? 1 : 0.001;
    for (const idea of list) idea.score = turn && !idea.v ? 0 : (banned.get(idea.name + (idea.subject ?? "")) ?? 0) > now ? 0 : rate(idea, last) * (idea.v && !world.standing(idea.x, idea.z) ? 0.4 : 1);
    counts.ideas += list.length;
    return list.sort((a, b) => b.score - a.score).slice(0, 26);
  }

  const sees = (idea) => {
    const [ax, , az] = idea.aim ?? [idea.x, 0, idea.z], dx = ax - idea.x, dz = az - idea.z, n = Math.hypot(dx, dz);
    return (cx, cz) => n > 60 && ((cx - idea.x) * dx + (cz - idea.z) * dz) / n > 0.7 * Math.hypot(cx - idea.x, cz - idea.z);
  };
  const stands = ({ x, z, aim }) => world.standing(x, z) && (!aim || [0.25, 0.5, 0.75, 1].every((k) => world.standing(x + (aim[0] - x) * k, z + (aim[2] - z) * k)));
  // Streets that stood when the shot was built can be gone again.
  const kept = (made) => stands({ x: made.x, z: made.z, aim: [made.first.x, 0, made.first.z] });
  // New streets fade in, and nobody should see that.
  function settled(made, now) {
    made.stood = kept(made) ? made.stood ?? now : undefined;
    return now - made.stood >= fading;
  }

  // One idea after another, a little on every frame. An understudy is a place
  // whose streets stand already, for when a subject does not come in time.
  function* prepare(understudy) {
    for (const idea of ideas(context, understudy)) {
      if (!(idea.score > 0)) break;
      if (understudy && !stands(idea)) continue;
      if (!understudy) plan = idea;
      since = context.now;
      while (!stands(idea)) {
        if (context.now - since > (idea.kind === "place" ? 9000 : 5000)) { counts.late++; break; }
        yield true;
      }
      if (!stands(idea)) continue;
      const args = { world, random, feed: context.feed, now: context.now, night: context.night, left: Math.max(0, context.left) };
      const v = idea.v && context.feed.vehicles.find((one) => one.id === idea.v.id), where = v && idea.path && locate(idea.path.line, measure(idea.path.line), v, idea.at);
      if (idea.v && (!v || (idea.path && !where))) continue;
      const made = yield* idea.v ? idea.build(args, v, idea.path, where?.at) : idea.build(args);
      if (!made || made.wait() > (context.hurry ? 1.5 : Math.max(8, context.left + 6)) || made.lost(context.feed, context.now)) {
        counts.blocked++;
        banned.set(idea.name + (idea.subject ?? ""), context.now + (idea.v ? 25000 : 90000));
        continue;
      }
      counts.built++;
      return Object.assign(made, { height: idea.height, lens: idea.lens, pace: idea.pace });
    }
  }

  // Another vehicle is about to drive over the camera.
  const onto = (feed, { eye, subject }) => feed.vehicles.some((v) => {
    if (v.id === subject || Math.abs(v.x - eye.x) > 40 || Math.abs(v.z - eye.z) > 40) return false;
    const a = v.angle * Math.PI / 180, dx = eye.x - v.x, dz = eye.z - v.z, along = dx * Math.sin(a) - dz * Math.cos(a);
    return Math.abs(dx * Math.cos(a) + dz * Math.sin(a)) < 2.2 && Math.abs(along) < (v.mode === "bus" ? 7 : 15) + 1.5 * (v.speed || 0);
  });

  // The camera flies on for a second. Is there a wall, or a bus in the next lane?
  // A passenger only minds what drives through their own vehicle.
  function ahead(eye, dt, feed, subject, aboard) {
    const from = trail;
    trail = { x: eye.x, y: eye.y, z: eye.z };
    if (!from || !(dt > 0)) return false;
    const u = (eye.x - from.x) / dt, w = (eye.z - from.z) / dt, up = (eye.y - from.y) / dt;
    if (Math.hypot(u, w) > 60) return false;
    if (!aboard && [0, 0.35, 0.7, 1].some((t) => world.roof(eye.x + u * t, eye.z + w * t) > eye.y + up * t - 0.3)) return true;
    if (eye.y - world.ground(eye.x, eye.z) > 5) return false;
    return feed.vehicles.some((v) => {
      if (v.id === subject || Math.abs(v.x - eye.x) > 60 || Math.abs(v.z - eye.z) > 60) return false;
      const a = v.angle * Math.PI / 180, half = v.mode === "bus" ? 7 : 15;
      return [0, 0.4, 0.8, 1.2, 1.6].some((t) => {
        const dx = eye.x + u * t - v.x, dz = eye.z + w * t - v.z;
        return Math.abs(dx * Math.cos(a) + dz * Math.sin(a)) < (aboard ? 1.5 : 2.2) && Math.abs(dx * Math.sin(a) - dz * Math.cos(a) - (v.speed || 0) * t) < half;
      });
    });
  }

  function labour(job, done) {
    const until = world.clock() + slice;
    do {
      const next = job.next();
      if (next.done) { done(next.value); return; }
      if (next.value) break;
    } while (world.clock() < until);
    return job;
  }
  // The next shot, on the frame it begins.
  function step(given) {
    Object.assign(context, given);
    cue = undefined;
    const { now, feed, shot, age } = context;
    context.left = shot ? shot.seconds - age : 0;
    const hit = age > 1 && ((!!shot?.eye && onto(feed, shot)) || (!shot?.eye && !!shot?.subject && !!given.pose && ahead(given.pose.eye, given.dt, feed, shot.subject, shot.aboard)));
    // A subject that left the feed leaves an empty street behind.
    const over = !shot || age >= shot.seconds || (age >= shot.min && shot.done(age)) || (age > 2 && shot.gone?.()) || hit;
    overdue = over && shot ? overdue + given.dt : 0;
    context.hurry = !shot || overdue > 0.8;
    if (ready && ready.lost(feed, now)) {
      counts.missed++;
      banned.set(plan.name + (plan.subject ?? ""), now + 20000);
      ready = undefined;
    }
    // One that waits at a stop or a light is not worth waiting for.
    hung = ready?.subject && ready.wait() > Math.max(0, context.left) + 4 ? hung + given.dt : 0;
    if (hung > 1.5) {
      counts.missed++;
      banned.set(plan.name + (plan.subject ?? ""), now + 12000);
      ready = undefined;
      hung = 0;
    }
    const cover = !!spare && settled(spare, now);
    if (spare && spare.stood === undefined) spare = undefined;
    if (!ready && (now > idle || !shot)) work = labour(work ?? prepare(), (made) => { ready = made; if (!made) idle = now + 300; });
    // One is at hand before the present shot ends, whatever happens to the plan.
    if (shot && !spare && (context.left < 4 || shot.subject) && (!ready || ready.subject)) help = labour(help ?? prepare(true), (made) => { spare = made; });
    // A subject on its mark does not wait for the end of a long hold.
    const stood = !!ready && settled(ready, now), mark = stood && ready.ready(feed, now) && !(ready.eye && meets(feed, ready.subject, () => ready.eye));
    let next;
    if (mark && (over || (ready.subject && !shot.subject && age >= Math.max(shot.min, 0.62 * shot.seconds)))) next = ready;
    // A view of a place can last until the tram comes round the corner.
    else if (over && spare && cover && (!ready || ready.wait() > (shot?.subject ? 0.8 : 4) || overdue > (shot?.subject ? 1.2 : 4.6) || hit)) { next = spare; counts.understudy++; }
    if (!next) return;
    if (next === ready || ready?.wait() < 7) ready = undefined;
    // The work on the next one goes on behind an understudy.
    if (!ready && !work) plan = undefined;
    spare = help = trail = undefined;
    overdue = 0;
    cue = { x: next.x, z: next.z, aim: [next.first.x, 0, next.first.z] };
    past.push({ kind: next.kind, name: next.name, subject: next.subject, x: next.x, z: next.z, height: next.height, lens: next.lens, pace: next.pace });
    return next;
  }
  return {
    step, counts, past,
    get plan() { return plan; },
    get armed() { return ready; },
    // Where the streets have to be next. A shot that waits for its cut keeps them.
    get ahead() {
      const goal = cue ?? plan;
      return goal && { x: goal.x, z: goal.z, radius: compact ? 1500 : 2300, sees: sees(goal) };
    },
  };
}
