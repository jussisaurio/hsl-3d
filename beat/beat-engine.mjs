import { walkingProfile } from "../domain/street.js";
const { runSpeed } = walkingProfile;
const countdown = 3;
function remaining(c, p) {
  return (c.fx - p.x) * c.dx + (c.fz - p.z) * c.dz;
}
function cross(c, p) {
  return (p.z - c.fz) * c.dx - (p.x - c.fx) * c.dz;
}
function aligned(c, p) {
  const angle = (p.angle * Math.PI) / 180;
  return (
    c.dx * Math.sin(angle) - c.dz * Math.cos(angle) > 0.83 &&
    Math.abs(cross(c, p) - c.side) < 10
  );
}
export function catalog(rows) {
  const byLine = new Map();
  for (const [fx, fz, dx, dz, max, side, lines, place] of rows) {
    const course = { fx, fz, dx, dz, max, side, place };
    for (const line of lines) {
      if (!byLine.has(line)) byLine.set(line, []);
      byLine.get(line).push(course);
    }
  }
  return byLine;
}
// Match the current tram pose only. Never inspect a future replay outcome.
export function choose(
  index,
  { vehicles, time, online },
  origin,
  limit = 2600,
  history,
) {
  let best,
    score = Infinity;
  for (const v of vehicles) {
    if (
      v.mode !== "tram" ||
      !(v.speed >= 3.3 && v.speed <= 14) ||
      !(time >= v.time && time - v.time <= 4)
    )
      continue;
    const reports = history?.(v.id, online)?.points;
    if (reports && !online && reports.at(-1).time - time < 13) continue;
    let speed = v.speed,
      trend = 0;
    if (reports) {
      let i = reports.length - 1;
      while (i >= 0 && reports[i].time > time) i--;
      if (i < 1) continue;
      const latest = reports[i],
        previous = reports[i - 1];
      if (latest.time - previous.time > 6 || previous.line !== v.line) continue;
      trend = latest.speed - previous.speed;
      if (trend > 1.3) speed += Math.min(trend * 0.65, 2.4);
    }
    const list = index.get(v.line);
    if (!list) continue;
    for (const c of list) {
      if (Math.abs(c.fx - v.x) > 126 || Math.abs(c.fz - v.z) > 126) continue;
      const tram = remaining(c, v);
      if (tram < 36 || tram > 118 || !aligned(c, v)) continue;
      const available = tram / speed - countdown;
      if (available < 5.7 || available > 13.5) continue;
      const length = Math.min(c.max, Math.floor((available - 1.35) * runSpeed));
      if (length < 23 || length / runSpeed < available - 3.1) continue;
      const x = c.fx - c.dx * length,
        z = c.fz - c.dz * length;
      const distance = Math.hypot(x - origin.x, z - origin.z);
      const quality =
        distance +
        Math.abs(trend) * 180 +
        Math.abs(available - length / runSpeed - 1.25) * 210 +
        Math.abs(length - 35) * 15 +
        Math.abs(c.side) * 4;
      if (distance > limit || quality >= score) continue;
      score = quality;
      best = {
        ...c,
        id: v.id,
        line: v.line,
        to: v.to,
        online,
        time,
        x,
        z,
        length,
        tram,
        distance,
        yaw: Math.atan2(-c.dx, -c.dz),
      };
    }
  }
  return best;
}
export function heat(c) {
  let prior = c.time,
    player = c.length,
    tram = c.tram,
    priorX = c.x,
    priorZ = c.z,
    started = false,
    finished = null,
    runnerAt,
    tramAt;
  const go = c.time + countdown;
  function finish(reason) {
    finished = reason;
    return reason;
  }
  function update(state, pos, covered = true, ready = true) {
    if (finished) return finished;
    const { time, vehicles, online } = state;
    if (
      online !== c.online ||
      !Number.isFinite(time) ||
      time < prior - 0.005 ||
      time - prior > 0.85
    )
      return finish("clock");
    const rival = vehicles.find((v) => v.id === c.id);
    if (
      !rival ||
      rival.mode !== "tram" ||
      rival.line !== c.line ||
      rival.to !== c.to ||
      !(time >= rival.time && time - rival.time <= 5)
    )
      return finish("signal");
    const d = remaining(c, rival);
    if (
      !aligned(c, rival) ||
      d > tram + 4 ||
      tram - d > 6 + (time - prior) * 23
    )
      return finish("diverted");
    const p = remaining(c, pos);
    if (!(Math.abs(cross(c, pos)) <= 1.8) || p > c.length + 2)
      return finish("lane");
    if (
      c.length - p > Math.max(0, time - go) * runSpeed + 0.12 ||
      Math.hypot(pos.x - priorX, pos.z - priorZ) >
        Math.max(0.5, (time - prior) * runSpeed * 1.1 + 0.2)
    )
      return finish("lane");
    if (!started) {
      if (d < 5) return finish("early");
      if (time >= go) {
        if (!ready || time - go > 0.3) return finish("loading");
        if (d / Math.max(3, rival.speed) < c.length / runSpeed + 0.25)
          return finish("early");
        started = true;
      }
      if (Math.abs(p - c.length) > 0.4) return finish("lane");
    } else {
      if (p <= 0 && runnerAt === undefined)
        runnerAt = prior + ((time - prior) * player) / (player - p || 1);
      if (d <= 0 && tramAt === undefined)
        tramAt = prior + ((time - prior) * tram) / (tram - d || 1);
    }
    prior = time;
    priorX = pos.x;
    priorZ = pos.z;
    player = p;
    tram = d;
    if (runnerAt !== undefined || tramAt !== undefined) {
      const first = Math.min(runnerAt ?? Infinity, tramAt ?? Infinity);
      if (time - first >= 0.35) {
        if (!covered) {
          if (time - first > 2) return finish("signal");
          return null;
        }
        if (Math.abs((runnerAt ?? Infinity) - (tramAt ?? Infinity)) <= 0.35)
          return finish("tie");
        return finish(first === runnerAt ? "runner" : "tram");
      }
    }
    if (time - go > 25) return finish("timeout");
    return null;
  }
  return {
    update,
    suspend: () => finished ?? finish("hidden"),
    go,
    get locked() {
      return !finished && (!started || runnerAt !== undefined);
    },
    get player() {
      return player;
    },
    get tram() {
      return tram;
    },
    get started() {
      return started;
    },
    get result() {
      return finished;
    },
    get runnerAt() {
      return runnerAt;
    },
    get tramAt() {
      return tramAt;
    },
  };
}

// A brief, straight-ahead gesture gets the same tolerance as holding W.
// The speed stays at the stick's input magnitude, capped by Walk itself.
export function raceStick(dx, dy, move) {
  if (dy < 0 && Math.abs(dx) < -0.32 * dy) move(0, -Math.hypot(dx, dy));
  else move(dx, dy);
}
export function reportsCover(stream, time) {
  const points = stream?.points;
  if (!points?.length) return false;
  let i = points.length - 1;
  while (i >= 0 && points[i].time > time) i--;
  if (i < 0) return false;
  return (
    points[i].time === time ||
    (i + 1 < points.length && points[i + 1].time - points[i].time <= 6)
  );
}
