// Early on a holiday HSL runs a dozen trains and no buses, and an empty city
// looks broken. Say once what the feed reports, and offer the recorded evening.
const few = 60, steadyFor = 15000, shownFor = 20000;
export const recordedEvening = "?ride=tram&line=11&view=passenger";

export function quietFeed(show) {
  let since, close, until = Infinity;
  return function sample(now, { online, vehicles }, busy) {
    if (close) {
      if (now > until) {
        until = Infinity;
        close();
      }
      return;
    }
    if (!online || busy || vehicles.length >= few) since = undefined;
    else if (now - (since ??= now) >= steadyFor) {
      const count = vehicles.length;
      close = show(
        `The live feed has ${count || "no"} ${count === 1 ? "vehicle" : "vehicles"} in the area right now.`,
        "Ride a recorded tram",
      );
      until = now + shownFor;
    }
  };
}
