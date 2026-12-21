import { visibleVehicle } from "../domain/fleet-assets.js";
import { rideView } from "./ride-view.js";
import { continuesService, currentReport } from "../domain/service.js";

// One camera owner at a time. A selection can exist without taking the
// camera, for example when inspecting a vehicle from the pavement.
const free = new Set(["pan", "walk", "fly"]);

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
  #platform;
  // Only an explicitly requested replay follows the passenger onto the
  // pavement. Automatic offline fallback can still recover on its own.
  get lastExit() {
    return this.#platform?.id;
  }
  get rideSource() {
    if (this.follow) return this.online;
    if (this.#platform?.visit) return false;
  }
  canReturnLive(connected, pending) {
    return !!(this.#platform?.visit && connected && !pending && !this.selected);
  }
  returnLive(connected, pending) {
    if (!this.canReturnLive(connected, pending)) return false;
    this.#platform = undefined;
    return true;
  }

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
  get selection() {
    return this.#target;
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
  get request() {
    return rideView(this.mode, this.view);
  }
  get operator() {
    return this.view === "operator";
  }
  get passenger() {
    return this.view === "passenger";
  }
  // Selection identity survives a feed gap but changes on reboarding.
  get stopRide() {
    return !this.loss && this.request?.stops
      ? this.#target : undefined;
  }
  // Announcements follow the requested ride through mesh substitutions.
  // A held transform can keep the camera steady but cannot confirm a stop.
  get announcementRide() {
    return this.inside && this.stopRide ? this.observed : undefined;
  }
  get seated() {
    return this.operator || this.passenger;
  }
  get inside() {
    return !!this.request?.mount?.interior;
  }
  get held() {
    return this.#waiting !== undefined;
  }

  select(vehicle, online, { visit = false } = {}) {
    // Capture a transfer before the camera exits Walk and clears the platform.
    const recordedVisit = !online && !!(visit || this.#platform?.visit ||
      (this.follow && this.#target?.visit));
    if (this.follow) this.#view = "pan";
    this.#target = vehicle && Object.freeze({ id: vehicle.id, mode: vehicle.mode, online, visit: recordedVisit });
    this.#observed = vehicle ?? undefined;
    this.#last = vehicle && {};
    if (vehicle) remember(this.#last, vehicle);
    this.#resetWait();
    this.loss = undefined;
  }

  navigate(view, exit) {
    if (!free.has(view)) throw Error("Unknown navigation mode");
    this.#platform = view === "walk" ? exit : undefined;
    if (view === "walk") this.select(null);
    this.#view = view;
    this.#resetWait();
  }

  canTrack(view) {
    return !!rideView(this.mode, view);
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

  // One borrowed list for meshes, lights, wakes and selectable markers.
  // Never write a retained pose into the observation or simulation arrays.
  display(vehicles, filter = "") {
    if (!filter && !this.held) {
      if (this.#display.length) this.#display.length = 0;
      return vehicles;
    }
    const pinned = this.pose;
    let count = 0;
    if (pinned) this.#display[count++] = pinned;
    for (const v of vehicles) {
      if (pinned && v.id === pinned.id) continue;
      if (visibleVehicle(v.mode, v.id, filter, pinned)) this.#display[count++] = v;
    }
    this.#display.length = count;
    return this.#display;
  }

  sample(feed, now, crossingEnded = false) {
    this.loss = undefined;
    this.#observed = undefined;
    if (this.#platform && this.#platform.online !== feed.online)
      this.#platform = undefined;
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
    if (this.follow && !currentReport(feed, v)) {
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
