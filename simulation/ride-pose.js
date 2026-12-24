import { bike, seats } from "../domain/cycle-rig.js";
import { hipHeight, setLeg, shin, thigh } from "../domain/pedestrian-rig.js";
import { cycling } from "./cyclists.js";

// The legs of a rider follow the pedals, or stand one behind the other on the
// deck of a scooter. Lengths of the figure are those of somebody of size one.
const sole = 0.018, ankle = 0.078;
export function poseRider(p, out) {
  const { scooter, phase } = p.ride, seat = scooter ? seats.scooter : seats.bicycle, s = p.size;
  const [saddle, back] = seat.hip;
  // Nobody sits on a scooter: the hip is as high as the legs reach.
  const height = saddle ?? seat.deck + 0.905 * s;
  out.lift = height / s - hipHeight + sole;
  for (let side = 0; side < 2; side++) {
    let y, z, angle = 0;
    if (scooter) {
      y = seat.deck;
      z = seat.feet[side] - 0.04;
    } else {
      const a = 2 * Math.PI * (phase + side / 2);
      // The heel drops as the foot pushes down and lifts on the way back up.
      angle = 0.2 - 0.2 * Math.sin(a);
      y = bike.crank[0] + cycling.crank * Math.cos(a) + 0.01 + 0.1 * Math.sin(angle);
      z = bike.crank[1] + cycling.crank * Math.sin(a) - 0.09;
    }
    const drop = height / s - y / s - ankle, ahead = (z - back) / s;
    const bend = Math.acos(Math.max(-1, Math.min(1, (drop * drop + ahead * ahead - thigh * thigh - shin * shin) / (2 * thigh * shin))));
    const hip = -Math.atan2(ahead, drop) - Math.atan2(shin * Math.sin(bend), thigh + shin * Math.cos(bend));
    setLeg(out.angles, side, hip, bend, angle - bend - hip);
  }
}
