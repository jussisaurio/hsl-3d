import { kauppatori } from "../domain/kauppatori.js";

const { obstructed } = kauppatori;

// Steering can push shoppers into a stall. Resolve that before collision
// checks and any filtering or truncation of the presentation list.
export function clearMarketStalls(actors) {
  for (const p of actors) {
    if (p.market && !p.seller && obstructed(p.px, p.pz)) {
      p.px = p.ax;
      p.pz = p.az;
    }
  }
}
