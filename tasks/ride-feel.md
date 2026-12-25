# A ride that feels like one
status: active
priority: high
area: vehicles
branch: r8/glide

Vehicles glide now (`tram-jumps`, `rail-glide`), but nobody has measured what the eye of a passenger goes through. The body lean and the sway of the head are worked out from the drawn places picture by picture, the tremor runs by the clock and not by the way, and after an outage bus 22-1229 drives through a parked bus.

Done when: the four points below hold. Points 1 and 2 are handed in first, 3 and 4 after them.

1. `node --max-old-space-size=6000 tools/ride-feel.js` rides trams, trains and buses of the recording from the passenger seat, the driver's seat and in the chase view at 60 pictures a second, and prints the acceleration and the turning of the eye (`--bare` without the added body motion). Along and across, 99 % of the pictures in the seats of buses and trains stay below 3 m/s².
2. Body motion comes from the plan: a lean in curves, a nod at braking, a faint tremor of the rails by distance travelled. Its size is that of a modern low floor tram (at most 2 degrees of roll outside, 1 degree and 6 cm for the head) and body and head stay still with `prefers-reduced-motion`. Bogies and wheels stand along the rail under them.
3. After an outage no vehicle drives through a parked one: a sweep with an outage for every bus counts the overlaps before and after.
4. The ride `?recording&ride=tram&line=11&view=passenger` (40-645) over the Kruunusillat bridges is looked at from start to end in every view, with what was mended and what was left.

Hand in after 1 and 2, then again after 3 and 4.

Allowed area: `simulation/body-lean.js`, `cabin-sway.js`, `rail-tremor.js`, `wheel-motion.js`, `rail-ride.js`, `rejoin.js`, `application/ride-motion.js`, `camera-motion.js`, `cab-view.js`, `ride-framing.js`, `timeline.js`, `tram.js`, `lean()` in `interior-finish.js`, the poses and the vertex part of `vehicles.js`, `tools/ride-feel.js` and their tests. Added on the way, because the knocks came from there: `domain/suspension.js` (new), `coach-grade.js`, `rail-profile.js`, `motion-plan.js`, `camera.js` (`clearView`), `infrastructure/far-motion.js`, `presentation/rider-head.js` (new, the maths moved out of `interior-finish.js`) and one line in `presentation/camera-rig.js`. Interiors belong to r8/aboard, the film to r8/film.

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

What is left: 1 % of the pictures in a tram seat still have more than 5 m/s² across, the worst where a tram changes track (40-636 at 819,-2965). Up is limited by the rough scan. The chase views of trains are the least calm.
