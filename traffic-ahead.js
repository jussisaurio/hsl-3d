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

  // What is seen now goes to where the answer says.
  function learn(state) {
    round++;
    // An answer that comes late is carried on, so that nobody has to hurry to its place.
    const goal = Math.max(target, last + beat), over = goal - target;
    step.eachResult(state, (id, t, speed, alpha, waiting, braking) => {
      const car = cars[id];
      let way = ways.get(car);
      const seen = !!way;
      if (!seen) ways.set(car, way = spare.pop() ?? {});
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
    for (const [car, way] of ways) if (way.round !== round) {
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
    for (const [car, way] of ways) {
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
  function ask(frame, reset) {
    const { x, z, radius, now, dt, level, taxis, vehicles, people } = frame, before = reset ? now : solved;
    const count = obstacles.collect(vehicles, x, z, radius);
    if (count > step.transitCapacity) return false;
    target = Math.max(before + beat, now + Math.max(beat, Math.min(dt, 0.1)));
    const walkers = step.writeRequest(channel.buffer, obstacles.pool, count, people, x, z, radius, reset);
    if (walkers < 0) return false;
    channel.send({ x, z, radius, now: target, dt: target - before, lead: target - now, level, taxis, count, walkers, reset });
    pending = true;
    return true;
  }
  // The cars of this picture, or nothing if the page has to solve them itself.
  function predict(frame) {
    if (!frame || channel.failed || frame.alone || frame.cut || running && !(frame.now >= last && frame.now - Math.max(last, until) < patience)) return void settle();
    const { x, z, radius, now, vehicles } = frame, state = channel.buffer;
    if (!running) {
      // An answer from before the pause is of no use.
      if (!state) return;
      pending = false;
      advance(cars, frame, visible);
      for (const car of visible) ways.set(car, Object.assign(spare.pop() ?? {}, { t: car.t, run: 0, speed: car.speed, pace: car.speed, alpha: car.alpha, fade: car.alpha, round }));
      running = true;
      from = until = solved = now;
      if (!ask(frame, true)) return settle(), visible;
    } else {
      if (pending && state) { pending = false; learn(state); }
      place(now);
      obstacles.collect(vehicles, x, z, radius);
      obstacles.reconcile(visible);
      if (!pending && solved - now <= beat && !ask(frame, false)) return settle(), visible;
    }
    last = now;
    atX = x;
    atZ = z;
    reach = radius + 30;
    return visible;
  }
  return {
    predict,
    close() { settle(); channel.close(); },
    get failed() { return channel.failed; },
  };
}
