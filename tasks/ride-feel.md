# A ride that feels like one
status: review
priority: high
area: vehicles
branch: r8/glide

Vehicles glide now (`tram-jumps`, `rail-glide`), but nobody has measured what the eye of a passenger goes through. The body lean and the sway of the head are worked out from the drawn places picture by picture, the tremor runs by the clock and not by the way, and after an outage bus 22-1229 drives through a parked bus.

Done when: the four points below hold. Points 1 and 2 are handed in first, 3 and 4 after them.

1. `node --max-old-space-size=6000 tools/ride-feel.js` rides trams, trains and buses of the recording from the passenger seat, the driver's seat and in the chase view at 60 pictures a second, and prints the acceleration and the turning of the eye (`--bare` without the added body motion). Along and across, 99 % of the pictures in the seats of buses and trains stay below 3 m/s².
2. Body motion comes from the plan: a lean in curves, a nod at braking, a faint tremor of the rails by distance travelled. Its size is that of a modern low floor tram (at most 2 degrees of roll outside, 1 degree and 6 cm for the head) and body and head stay still with `prefers-reduced-motion`. Bogies and wheels stand along the rail under them.
3. After an outage a bus goes round a parked one instead of through it: a sweep with an outage for every bus counts the overlaps before and after.
4. The ride `?recording&ride=tram&line=11&view=passenger` (40-645) over the Kruunusillat bridges is looked at from start to end in every view, with what was mended and what was left.

Hand in after 1 and 2, then again after 3 and 4.

Allowed area: `simulation/body-lean.js`, `cabin-sway.js`, `rail-tremor.js`, `wheel-motion.js`, `rail-ride.js`, `rejoin.js`, `application/ride-motion.js`, `camera-motion.js`, `cab-view.js`, `ride-framing.js`, `timeline.js`, `tram.js`, `lean()` in `interior-finish.js`, the poses and the vertex part of `vehicles.js`, `tools/ride-feel.js` and their tests. Added on the way, because the knocks came from there: `domain/suspension.js` (new), `coach-grade.js`, `rail-profile.js`, `motion-plan.js`, `camera.js` (`clearView`), `monuments.js` (`bridgePart`), `pylon.js` (new), one line in `world.js`, `deck-height.js`, `terrain.js` (`surfaceAt`), `simulation/pass-by.js` (new), `infrastructure/fleet-sampler.js`, `infrastructure/far-motion.js`, `presentation/rider-head.js` (new, the maths moved out of `interior-finish.js`) and three lines in `presentation/camera-rig.js`. Interiors belong to r8/aboard, the film to r8/film.

## Points 1 and 2

The first wording of point 1 asked that no picture has more than 3 m/s² above the plan. That is not reached, see "What is left". The metro has no seats and is not in the table.

Acceleration of the eye in m/s², 99 % of the pictures / the worst one, without the added body motion:

| view | before: across | after: across | before: up | after: up |
| --- | --- | --- | --- | --- |
| tram passenger | 22.8 / 1194 | 5.4 / 85 | 45.3 / 529 | 4.9 / 41 |
| bus passenger | 31.9 / – | 2.5 / 6.6 | 47.1 / 2646 | 6.5 / 25 |
| bus driver | 32.7 / – | 2.7 / 6.9 | 51.6 / 3856 | 6.7 / 25 |
| train passenger | 2.2 / – | 2.2 / 54 | 55.2 / 4681 | 6.4 / 33 |
| train cab | – | 2.3 / 69 | 55 / 5931 | 6.0 / 30 |
| tram chase | – | 21.3 / 126 | 31.7 / 561 | 11.6 / 113 |
| bus chase | – | 4.9 / 28 | 35.4 / 14,749 | 13.5 / 199 |
| train chase | – | 16.8 / 358 | 71.9 / 5850 | 33.8 / 228 |

A dash was not noted down before the change.

- **Where the knocks came from.** The scanned ground has a kink every 16 m, reports meet in knots where the bend of the way changed at once, some compasses turn by themselves (40-644 at Laajasalo), and a tram that changed track began to steer at full rate in one picture.
- **What was done.** Springs under every vehicle (`domain/suspension.js`) that follow a climb without lag, a line through seven ground samples for a coach, a way whose bend goes on through a knot, headings that contradict the way are ignored, and steering, nose and joints that build up.
- **Body motion.** Lean, nod and tremor take the speed of the plan. The head moves by at most 3.9 cm and 0.94 degrees to the side over the whole recording. The knocks at rail joints are a guess at welds and points, not a survey of the line.
- **Wheels.** Tram wheels turn under their section by their share of the joint. Looked at in two of the sharpest bends (40-417 at 978,574 and 40-461 at -469,865). Bogies of trains were not changed.
- **Cost.** Ground samples and springs of 100 coaches: 0.035 to 0.045 ms a picture before, 0.056 to 0.074 ms after, in Node on a busy machine. Placing the fleet: no difference that shows above the noise.
- **Size.** The opening scripts weigh 453,535 bytes, 1,442 more than the commit this work started from (452,093 at 3fe90446). The limit is 448,500, so `npm run build:pages` fails, as it did before this work.

What failed: a softer spring for the lift of the chase camera (a zoom past a house then made a step), one spring for kinks and steps alike (either lag on climbs or a jolt at bridge ends), and a hard floor of 1.4 m for the chase eye (it slid along the ground).

What is left: 1 % of the pictures in a tram seat still have more than 5 m/s² across, the worst where a tram changes track (40-636 at 819,-2965). Up is limited by the rough scan. The chase views of trains were the least calm, see below.

## Points 3 and 4, and the chase view

**Corrections to the table above.** `tools/ride-feel.js` told the camera of a roof at height 0 where the page says there is none. The figures of the tram chase were a little too bad for it (99 % along 6.9 instead of 8.5, up 9.2 instead of 11.6). And tram 40-645 does not lose its rail before the end of its ride: the recording ends at 654 s, the replay turns back at 652 s, and the tool had driven on.

**The show ride**, 40-645 from 537 to 652 s, a picture every five seconds from each view:

- At the eastern end of Kruunuvuorensilta (3963,466) a house stood on the deck, across both tracks. The map has a room below the bridge there without a height, drawn with 5 m on ground 2.4 m below the deck. `bridgePart()` leaves it out, as it does the pylon.
- The arm behind the tram snapped by up to 17 mm in one picture whenever a correction ended. It now eases to the end.
- At 600 s the pylon slid between the camera and the tram. The view behind a vehicle knows it now as it knows trees and posts (`pylonNear()`), and passes it 4 m aside, straight behind the tram.
- In pictures taken with a clock driven by a script the camera rose 17 m after a start, and once the tram nearly stopped at 599 s. On the clock of the page neither happens: from 537 to 609 s, and after a hidden tab, the camera stays 35.35 m from the tram and the tram passes 599 s at 17 m/s.
- Eye behind the tram, 99 %: along 2.0, up 5.7 m/s², largest shiver 3 mm (31 before). Seats: along 0.8, across 3.4, up 4.3.

**Bridge ends.** 4332,-1756 (Naurissalmen silta): the pieces of a deck left a wedge open outside of a bend, 9 m from the axis a bus fell through to the ground. `deck-height.js` closes it. -256,-2648 (Pasilansilta): the nose of a tram that turns onto the bridge heads across it and was taken for something below. `surfaceAt()` can be told the level a vehicle stands on, and chooses the closer of two.

**Chase view of trains**, 99 %: up 33.8 to 16.4, along 14.7 to 6.4. Ground lower than the windows no longer swings the arm, and the view takes its height from the same averaged bed as the train. Across stays at 16.9, that is the arm swinging round into a curve.

**Parked buses.** `simulation/pass-by.js` steers a bus that is late or without reports round a standing one, at most 7 m aside, no tighter than its turning circle and 3 m/s². 398 buses, each with one outage, seconds spent driving inside a standing bus (18.5 s are in the reports themselves):

| outage | through | round | new cases |
| --- | --- | --- | --- |
| 555 to 567 s | 17.9 | 14.3 | 0, 0 |
| 566 to 581 s | 25.7 | 18.3 | 4, 2 |
| 590 to 605 s | 16.8 | 14.2 | 1, 0 |
| 600 to 618 s | 21.7 | 10.7 | 2, 2 |

**Size.** 390 bytes of opening scripts: 449,353 joined with r5/join at 229d1d36, 448,963 without this work. Joined with r5/join at 43a9469c: 442,977, limit 449,500. `pass-by.js` loads with the first bus that is late.

**Cost.** Ground samples of 100 coaches: 0.040 to 0.048 ms a picture (Node). Placing the fleet: no difference above the noise.

What failed: a limit on how steep the ground between two samples may be (the false drop at Pasila is as steep as a real ramp), and going round a bus without a limit on the steering (130 degrees a second).

What is left:

- 22-1229 still crosses 22-1526 for half a second, and 6-147 its neighbour: they turn in a loop over the very spot, where looking straight ahead does not help. 12-1900 and 22-1091 touch the other bus from the start.
- Three more unmeasured houses stick out of a bridge: two at the ends of Seurasaaren silta (-3007,-1434 and -3007,-1350) and one on Pasilansilta (-274,-2649). They may be real things on the deck, so they stay until somebody has looked at a photograph.
- The ground right after the bridge is rough (up to 12 % up and down between 650 and 660 s). The springs round it off, they do not level it.
- Train 90-1006 at 5008,-9913 and tram 40-644 at Laajasalo turn on the spot, off the mapped rails.
