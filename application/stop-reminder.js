import { streetMode } from "../domain/transit-modes.js";
import { atCall, passedMargin } from "../domain/route-stops.js";
// Use the occurrence in this ordered pattern, not the name. The airport
// loop visits several stations twice, sometimes on the same pair of rails.
export function reminderStatus(target, position, point) {
  if (!position) return "Signal lost";
  const { stops, marks, distance, next } = position;
  const { index } = target;
  if (stops !== target.stops) return "Route changed";
  const remaining = marks[index] - distance;
  const name = stops[index][2];
  if (atCall(point, name, remaining) && (index === next || index === next - 1))
    return "Here";
  if (remaining < -80 || next > index + 1) return "Passed";
  if (remaining <= passedMargin || index < next) return "Nearby";
  if (index <= next && remaining <= 180) return "Approaching";
  return index <= next ? "Next stop" : index - next + 1 + " stops";
}

// The same options object stays valid only while the same calls are offered.
// A click must still match after the feed is refreshed.
export class StopReminder {
  #ride;
  #time;
  #choices;
  #bell;
  #target;
  #arrived;
  #expires;

  cancel() {
    this.#target = this.#expires = undefined;
  }
  choose(choices, index) {
    if (
      !choices ||
      choices !== this.#choices ||
      !Number.isInteger(index) ||
      index < choices.next ||
      index >= choices.stops.length
    )
      return false;
    this.cancel();
    this.#target = { stops: choices.stops, index };
    this.#bell = undefined;
    return true;
  }
  request(bell) {
    if (!bell || bell !== this.#bell || !this.choose(bell, bell.next))
      return false;
    this.#target.requested = true;
    return true;
  }
  update(ride, passenger, time, position, point, now) {
    if (ride !== this.#ride || time < this.#time - 2) {
      this.cancel();
      this.#choices = this.#arrived = undefined;
    }
    this.#ride = ride;
    this.#time = time;
    if (this.#arrived !== point?.stop) this.#arrived = undefined;
    let status,
      urgent = false,
      chime = false;
    const target = this.#target;
    if (target) {
      status = reminderStatus(target, position, point);
      if (target.requested && status === "Here") {
        this.#arrived = point.stop;
        this.cancel();
      } else if (status === "Route changed") this.cancel();
      else {
        urgent = ["Here", "Approaching", "Nearby"].includes(status);
        if ((urgent || target.requested) && !target.rang) {
          target.rang = true;
          chime = true;
        }
        if (status === "Passed") {
          this.#expires ??= now + 8000;
          if (now >= this.#expires) this.cancel();
        } else this.#expires = undefined;
      }
    }
    if (!ride || !position || position.next >= position.stops.length)
      this.#choices = undefined;
    else if (
      position.stops !== this.#choices?.stops ||
      position.next !== this.#choices.next
    )
      this.#choices = { stops: position.stops, next: position.next };
    this.#bell =
      passenger &&
      !this.#target &&
      streetMode(ride?.mode)
        ? this.#choices
        : undefined;
    return {
      choices: this.#choices,
      bell: this.#bell,
      target: this.#target,
      arrived: this.#arrived,
      status,
      urgent,
      chime,
    };
  }
}
