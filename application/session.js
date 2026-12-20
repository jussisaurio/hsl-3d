import { continuesService } from "../domain/service.js";

// One camera owner at a time. A selection can exist without taking the
// camera, for example when inspecting a vehicle from the pavement.
const free = new Set(["pan", "walk", "fly"]);
const exterior = ["follow", "chase", "alongside"];
const interior = ["passenger", "operator"];
const coachViews = new Set([...exterior, ...interior, "front", "cab"]);
const availableViews = new Map([
  ["bus", coachViews],
  ["tram", coachViews],
  ["train", new Set([...exterior, ...interior, "cab", "railSide"])],
  ["ferry", new Set([...exterior, ...interior])],
  ["metro", new Set(["follow"])],
]);

export function initialRideView(mode, view, crossing = false) {
  const coach = mode === "tram" || mode === "bus";
  if (view === "operator" || (coach && view === "seat")) return "operator";
  if (view === "seat" || view === "passenger") return "passenger";
  if (coach && view === "front") return "front";
  if (mode === "train" && view === "side") return "railSide";
  if ((mode === "train" && view === "window") || (coach && view === "driver"))
    return "cab";
  return crossing && view !== "deck" ? "chase" : "alongside";
}

// The sampler mutates the same pose and articulation arrays in place.
// Preserve the last accepted transform independently of the feed.
function copyArray(previous, values) {
  if (!values) return;
  const copy = previous ?? [];
  for (let i = 0; i < values.length; i++) copy[i] = values[i];
  copy.length = values.length;
  return copy;
}

function remember(out, pose) {
  const hinges = copyArray(out.hinges, pose.hinges);
  const railOffsets = copyArray(out.railOffsets, pose.railOffsets);
  Object.assign(out, pose);
  out.hinges = hinges;
  out.railOffsets = railOffsets;
}

export class Session {
  #view = "pan";
  #target;
  #last;
  #observed;
  // Only presentation may use a held pose. Actions need an observation.
  get observed() {
    return this.#observed;
  }
  get pose() {
    return this.held ? this.#last : this.observed;
  }
  #waiting;
  #display = [];
  get view() {
    return this.#view;
  }
  get selected() {
    return this.#target?.id;
  }
  get mode() {
    return this.#target?.mode;
  }
  get online() {
    return this.#target?.online;
  }
  get walking() {
    return this.view === "walk";
  }
  get steering() {
    return this.walking || this.view === "fly";
  }
  get follow() {
    return !free.has(this.view);
  }
  get chasing() {
    return this.follow && this.view !== "follow";
  }
  get alongside() {
    return this.chasing && this.view !== "chase";
  }
  get operator() {
    return this.view === "operator";
  }
  get passenger() {
    return this.view === "passenger";
  }
  // Selection identity survives a feed gap but changes on reboarding.
  get stopRide() {
    return !this.loss && (this.inside || (this.alongside && this.mode === "ferry"))
      ? this.#target : undefined;
  }
  get seated() {
    return this.operator || this.passenger;
  }
  get cab() {
    return this.seated || this.view === "cab";
  }
  get inside() {
    return this.seated || (this.mode === "train" && this.cab);
  }
  get held() {
    return this.#waiting !== undefined;
  }

  select(vehicle, online) {
    if (this.follow) this.#view = "pan";
    this.#target = vehicle && Object.freeze({ id:vehicle.id, mode:vehicle.mode, online });
    this.#observed = vehicle ?? undefined;
    this.#last = vehicle && {};
    if (vehicle) remember(this.#last, vehicle);
    this.#resetWait();
    this.loss = undefined;
  }

  navigate(view) {
    if (!free.has(view)) throw Error("Unknown navigation mode");
    if (view === "walk") this.select(null);
    this.#view = view;
    this.#resetWait();
  }

  canTrack(view) {
    return availableViews.get(this.mode)?.has(view) ?? false;
  }

  track(view) {
    if (!this.canTrack(view)) return false;
    this.#view = view;
    return true;
  }

  releaseFollow() {
    if (this.view === "follow") this.navigate("pan");
  }

  resume(now) {
    if (this.held) this.#waiting = now;
  }

  #resetWait() {
    this.#waiting = undefined;
    if (this.#display.length) this.#display = [];
  }

  // This method never inserts a synthetic vehicle into an observation list.
  // A held pose belongs to presentation only and cannot offer boarding.
  display(vehicles) {
    if (!this.held) return vehicles;
    let count = 0;
    for (const v of vehicles)
      if (v.id !== this.selected) this.#display[count++] = v;
    this.#display[count++] = this.#last;
    this.#display.length = count;
    return this.#display;
  }

  sample(feed, now, crossingEnded = false) {
    this.loss = undefined;
    this.#observed = undefined;
    const target = this.#target;
    if (!target) return;
    const v = feed.vehicles.find((p) => p.id === target.id);
    if (crossingEnded) {
      this.loss = "crossing";
      return;
    }
    if (target.online !== feed.online) {
      this.loss = "source";
      return;
    }
    if (
      this.follow &&
      (!v ||
        (feed.online &&
          (!feed.connected ||
            (feed.time - v.time > 12 && !(feed.time < v.sampleUntil)))))
    ) {
      this.#waiting ??= now;
      if (feed.online && now - this.#waiting >= 60000) {
        this.loss = "expired";
        return;
      }
      const held = this.#last;
      held.speed = held.delay = held.doors = held.acceleration = null;
      held.mooredUntil = held.sampleUntil = held.reportedSpeed = undefined;
      return held;
    }
    if (!v) return;
    if (v.mode !== target.mode || !continuesService(target.mode, this.#last, v)) {
      this.loss = "reassigned";
      return;
    }
    if (this.held) this.#resetWait();
    this.#observed = v;
    remember(this.#last, v);
    return v;
  }
}
