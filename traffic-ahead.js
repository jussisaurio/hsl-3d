import { areaReach } from "./application/traffic-areas.js";
import { trafficChannel } from "./infrastructure/traffic-channel.js";
import { trafficStep } from "./infrastructure/traffic-step.js";
import { samplePose } from "./simulation/traffic-routes.js";
import { createTrafficSolver, forecastObstacles } from "./simulation/traffic-motion.js";

// The worker solves the cars some twenty times a second, always a little ahead
// of the picture. Here they only roll along their lanes from where they are
// seen to where it says they will be. Where a car is follows from one number,
// its way along the lane. The worker keeps the state of all cars. When the page
// has to go on alone it does so from what is on the screen.
const beat = 0.05, patience = 0.4;
// A pinch moves its centre as well as changing scale. Cover one extra
// area check step in the preview only. The visible radius stays unchanged.
const previewMargin = areaReach.step;

export function ahead(
  routes,
  cars,
  {
    advance = createTrafficSolver(),
    worker = new Worker(new URL("./traffic-ahead.worker.js", import.meta.url), { type: "module" }),
  } = {},
) {
  const step = trafficStep(cars), channel = trafficChannel(worker, routes, step), obstacles = forecastObstacles();
  const visible = [], ways = new Map(), spare = [];
  // `last` is the picture before. The worker has solved up to `solved` and works on `target`.
  // The cars roll from the time `from` to `until`.
  let running = false, pending = false, round = 0, last = 0, from = 0, until = 0, solved = 0, target = 0, atX = 0, atZ = 0, reach = 0;

  // Distances, speeds and fades can all be fractional in the first answer.
  function blank() {
    return { car: null, t: -0, run: -0, speed: -0, pace: -0, alpha: -0, fade: -0, round: 0 };
  }
  // Keep the car on its interpolation record so values() can visit them
  // in insertion order without materialising a pair per car and picture.
  function remember(car) {
    const way = spare.pop() ?? blank();
    way.car = car;
    ways.set(car, way);
    return way;
  }

  // What is seen now goes to where the answer says.
  function learn(state) {
    round++;
    // An answer that comes late is carried on, so that nobody has to hurry to its place.
    const goal = Math.max(target, last + beat), over = goal - target;
    // Validated answers list each id once. On the first one there are
    // neither earlier poses to look up nor missing cars to fade out.
    const previous = ways.size;
    step.eachResult(state, (id, t, speed, alpha, waiting, braking) => {
      const car = cars[id];
      let way = previous && ways.get(car);
      const seen = !!way;
      if (!seen) way = remember(car);
      const end = t + speed * over;
      const start = seen ? car.t : end - Math.min(end, speed * (goal - last)), run = (end - start + car.length) % car.length;
      way.t = start;
      // A car that rolled a little too far waits instead of going back.
      way.run = run > car.length / 2 ? 0 : run;
      way.speed = seen ? car.speed : speed;
      way.pace = speed;
      way.alpha = seen ? car.alpha : 0;
      way.fade = alpha;
      way.round = round;
      car.waiting = waiting;
      car.away = false;
      car.braking = braking;
    });
    // The worker no longer has these in sight.
    if (previous) for (const way of ways.values()) if (way.round !== round) {
      const car = way.car;
      if (car.alpha <= 0.01) { drop(car, way); continue; }
      Object.assign(way, { t: car.t, run: Math.min(car.speed * (goal - last), car.length - car.t), speed: car.speed, pace: car.speed, alpha: car.alpha, fade: 0 });
    }
    from = last;
    until = goal;
    solved = target;
  }
  function drop(car, way) {
    ways.delete(car);
    spare.push(way);
    car.alpha = 0;
    car.shown = false;
  }
  function place(now) {
    const share = until > from ? Math.min(1, (now - from) / (until - from)) : 1, late = Math.max(0, now - until);
    let count = 0;
    for (const way of ways.values()) {
      const car = way.car;
      const t = way.t + way.run * share + way.pace * late;
      car.t = t >= car.length ? t % car.length : t;
      car.speed = way.speed + (way.pace - way.speed) * share;
      car.alpha = way.alpha + (way.fade - way.alpha) * share;
      samplePose(car, 0, 0, Infinity);
      if ((car.shown = car.alpha > 0.01)) visible[count++] = car;
    }
    visible.length = count;
  }
  // The page goes on alone. What the worker had sent home in these streets stays at home.
  function settle() {
    if (!running) return;
    running = false;
    for (const car of cars) if (!ways.has(car) && samplePose(car, atX, atZ, reach ** 2)) car.away = true;
    for (const way of ways.values()) spare.push(way);
    ways.clear();
  }
  function ask(frame, reset, cut = false, count) {
    const { x, z, radius, now, dt, level, taxis, vehicles, people } = frame, before = reset ? now : solved;
    count ??= obstacles.collect(vehicles, x, z, radius);
    if (count > step.transitCapacity) return false;
    target = Math.max(before + beat, now + Math.max(beat, Math.min(dt, 0.1)));
    const walkers = step.writeRequest(channel.buffer, obstacles.pool, count, people, x, z, radius, reset);
    if (walkers < 0) return false;
    channel.send({ x, z, radius, now: target, dt: target - before, lead: target - now, level, taxis, count, walkers, reset, cut });
    pending = true;
    return true;
  }
  // The first step has no visible predecessor. Let the worker solve it while
  // the camera is just outside the traffic layer, without advancing page time.
  let preview, began;
  function prepare(frame) {
    if (!channel.buffer || running) return;
    began ??= frame.now;
    // Only reserve records, in small batches. The next answer can have
    // different cars, and the first visible frame sets the actual time.
    if (preview) {
      const n = Math.min(step.resultCount(channel.buffer), spare.length + 64);
      while (spare.length < n) spare.push(blank());
    }
    if (frame.now - began > 3 || (preview && frame.now - preview.now < patience * .75)) return;
    const { x, z, radius, now, level = 1, taxis = 1 } = frame;
    preview = undefined;
    const area = { ...frame, radius: radius + previewMargin };
    if (ask(area, true, true)) preview = { x, z, radius: area.radius, now, level, taxis };
  }
  // The cars of this picture, or nothing if the page has to solve them itself.
  function predict(frame) {
    const ready = preview;
    preview = undefined;
    const prepared = ready && frame && channel.buffer && !frame.alone &&
        frame.now >= ready.now && frame.now - ready.now <= patience &&
        Math.abs((frame.level ?? 1) - ready.level) < .001 && Math.abs((frame.taxis ?? 1) - ready.taxis) < .001 &&
        Math.hypot(frame.x - ready.x, frame.z - ready.z) + frame.radius <= ready.radius;
    if (prepared) {
      last = frame.now - Math.min(beat, Math.max(0, frame.dt));
      target = last + beat;
      running = true;
    }
    if (!frame || channel.failed || frame.alone || (frame.cut && !prepared) || running && !(frame.now >= last && frame.now - Math.max(last, until) < patience)) return void settle();
    const { x, z, radius, now, vehicles } = frame, state = channel.buffer;
    if (!running) {
      // An answer from before the pause is of no use.
      if (!state) return;
      pending = false;
      advance(cars, frame, visible);
      for (const car of visible) Object.assign(remember(car), { t: car.t, run: 0, speed: car.speed, pace: car.speed, alpha: car.alpha, fade: car.alpha, round });
      running = true;
      from = until = solved = now;
      if (!ask(frame, true)) return settle(), visible;
    } else {
      if (pending && state) { pending = false; learn(state); }
      place(now);
      // Reconcile and predict against the same transit reports.
      const count = obstacles.collect(vehicles, x, z, radius);
      if (count) obstacles.reconcile(visible);
      if (!pending && solved - now <= beat && !ask(frame, false, false, count)) return settle(), visible;
    }
    last = now;
    atX = x;
    atZ = z;
    reach = radius + 30;
    return visible;
  }
  return {
    prepare,
    predict,
    close() { settle(); channel.close(); },
    get failed() { return channel.failed; },
  };
}
