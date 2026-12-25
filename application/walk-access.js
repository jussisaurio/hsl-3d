import { boardingOption, boardingOptions } from "../domain/boarding.js";
import {
  guidedBoarding,
  matchesStreetOffer,
} from "../domain/street-boarding.js";

// The HUD and activation read the same street without advancing the path.
// Pending boarding checks physical access independently of foreground UI.
export function createWalkAccess({ position, nearby, route, guidance }) {
  function survey(feed) {
    const here = position();
    if (!here) return;
    const guide = guidance();
    if (!guide) return;
    const { x, z, y } = here;
    const rows = nearby(x, z);
    const options = boardingOptions(
      feed.actors,
      feed.time,
      x,
      z,
      rows,
      route,
      guide.filter,
      y,
    );
    return {
      rows,
      filter: guide.filter,
      ...guidedBoarding(options, { ...guide, x, z, online: feed.online }),
    };
  }

  function resolve(offer, feed) {
    return survey(feed)?.options.find((option) =>
      matchesStreetOffer(offer, option, feed.online),
    )?.v;
  }

  function reachable(vehicle, feed) {
    const here = position();
    if (!here || !feed.actors.includes(vehicle)) return;
    const { x, z, y } = here;
    return boardingOption(vehicle, feed.time, x, z, nearby(x, z), route, y);
  }

  return { survey, resolve, reachable };
}
