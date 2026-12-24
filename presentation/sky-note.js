import { apparentElevation, sunDirection } from "../domain/sun.js";
import { helsinkiDate } from "../domain/helsinki-day.js";
import { timeText } from "../helsinki-time.js";

const minute = 60000, months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const dayOf = (ms) => {
  const { month, day } = helsinkiDate(ms);
  return day + " " + months[month];
};
const hour = (ms) => timeText(ms).slice(0, 5);

// The clock always tells the time of the vehicles. A recording carries its
// date and no running seconds, so that nobody takes it for the live city.
export const recordedText = (ms) => dayOf(ms) + " " + hour(ms);

// What stands beside the clock while the light is not that of its hour:
// a chosen time, or a sun or a night that this hour does not have.
let lastKey, last = "";
export function skyNote({ mode, time }, ms, day, snow) {
  const at = Number.isFinite(ms) ? ms : undefined;
  const key = [mode, Math.floor(time / minute), Math.floor(at / minute), day, snow].join();
  if (key === lastKey) return last;
  lastKey = key;
  const sign = day ? "☀" : "☾";
  let note = "", invented = false;
  if (mode === "set" || mode === "live") {
    const near = at === undefined ? mode === "live" : Math.abs(time - at) < 10 * minute;
    if (!near) note = sign + " " + (at !== undefined && dayOf(time) !== dayOf(at) ? recordedText(time) : hour(time));
  } else if (at !== undefined) {
    const height = apparentElevation(sunDirection(at));
    invented = day ? height < 0 : height > -4;
    if (invented) note = sign;
  }
  if (snow) note += (note && " ") + "❄";
  return last = note + (snow || invented ? " Simulated" : "");
}
