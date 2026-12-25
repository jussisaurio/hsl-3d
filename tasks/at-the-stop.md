# A stop you can believe
status: review
priority: high
area: vehicles
branch: r8/glide

A bus drives in, stands beside its stop, opens and leaves again. The way there is smooth now (`ride-feel`), but the moment itself is thin, seen from the pavement and from a seat.

Found by reading the code (20e0bf86):

- **Doors** exist. All leaves on the kerb side slide with the door report (`simulation/bus-door-motion.js`), people beside them step in (`simulation/waiting.js`, `bus-transfer.js`). `public/replay.json` has no door reports, so no door opens in the recording. That stays so: nothing says when one was open.
- **Brake lights** exist, but only by the reported acceleration (`slowing()`). The recording has none, so there no brake light ever shines. A vehicle that stands at a stop shows none either.
- **Indicators**: neither buses nor trams have any that blink. Cars have.
- **The dip of the body** as people step in does not exist. `bodyLean()` only knows curves and braking.
- **The place at the stop**: a bus stands where its receiver says. Nothing pulls it to the kerb.
- **Boarding** asks that the report and the drawn place are within 12 cm (`stableOpening()`), but since `tram-jumps` the drawn way does not go through the reports. Unverified: whether anybody still gets on.

Done when: these six points hold.

1. Tram 40-644 at Laajasalo and train 90-1006 at 5008,-9913 no longer turn on the spot, and buses that turn in the loop (22-1229 with 22-1526, 6-147, both in `ride-feel`) do not drive through each other. `tools/ride-feel.js` and the overlap count show it.
2. A count over the recording says how far from the pole buses come to rest, before and after. A bus that halts at a stop of its line stands along the kerb, within reach of a step, and does not swing there sideways while it stands. Trams and trains stay on their rails.
3. Doors follow the reports as today and only on the side of the platform. People get on through them with the drawn place: a test with reports that scatter.
4. The body dips a little on the door side while people get on and off, and rises again, by no more than a real low floor bus. Not with `prefers-reduced-motion`.
5. A bus blinks to the right before it halts and to the left before it pulls out, as the traffic rules ask. Brake lights shine while the drawn vehicle slows down or is held at a stop, by day and by night, live and in the recording. Neither is in the feed: `credits.html` or the vehicle report says that they are worked out from the motion.
6. Sequences of pictures from the pavement and from the seat, by day and by night. At most 0.05 ms more on the main thread, measured before and after.

Allowed area: `simulation/` (`pass-by.js`, `body-lean.js`, `rail-ride.js`, `bus-door-motion.js`, new files), `domain/motion-plan.js`, `domain/vehicle-instruments.js`, `infrastructure/fleet-sampler.js`, `presentation/vehicle-signs.js`, the lamps in `vehicle-model.js`, `vehicle-front.js`, `vehicle-ends.js`, the placing loop and the lamp part of the shader in `vehicles.js`, and their tests. `waiting.js` and `bus-transfer.js` only after asking people, cars behind a bus belong to bridges. Added on the way by the lead: `application/street-traffic.js` and `application/traffic-areas.js` for the empty list of cars.

## What was done

**The place at the stop** (`simulation/pass-by.js`). A bus that is about to halt at a stop of its line steers along the kerb: it aims for 1.3 m between its flank and the pole, moves at most 3.5 m towards the kerb and 4.5 m away from it, and only while it rolls. It never slides at rest. Halts at rest within reach of a step (0.52 to 2.22 m between flank and pole):

| reports | before | after |
| --- | --- | --- |
| recording | 39 % | 92 % |
| live, one in 3 s | 41 % | 63 % |
| live, one each second, scattered | 34 % | 62 % |

"Live" is the feed that `tools/glide-check.js` makes from the recording, not the real one. The rest stands more than 4.5 m off by its reports, or the halt is known too late to steer. Trams already stood at 1.4 m in the median and stay on their rails.

**Boarding.** Four causes, one behind the other, kept people out of buses with live data:

1. The rule asked that report and drawn place agree within 12 cm, which is never so since `tram-jumps`. It now asks that the drawn bus stands (`d19bb7a5`). Of 204 halts in the made feed 0 allowed it before, 152 do now. That counted this rule alone.
2. The bus stood out of reach of the pole. See above.
3. At 5,605 of 6,213 bus stops there is no simulated traffic in reach, and "no cars" was given as "cars not known", in which case nobody may step up. `street-traffic.js` now answers with an empty list and `traffic-areas.js` says so when a visit begins in such a place (agreed with the lead, #1594).
4. Four in ten people at stops counted as too tall. The tallest one is 1.92 m high with a woollen hat, the door 1.96 m. Of 99 long halts of the recording where somebody stands ready at a door, 53 let one in before and 82 do now. In 14 the pole is beside the door, there it stays refused.

Seen in pictures at Viikki, bus 22-1380 and a stop without traffic: somebody walks to the open front door, steps over the sill and stands inside. The page ran on the recording with reports refilled to one each second, doors and next stop added, as the live feed has them. Nobody got in at the three other stops filmed the same way: at Kalasatama it is probably the ground plan of the station, because leaving out cars, posts, roofs and other vehicles changed nothing. At Haartmaninkatu and Elielinaukio the reason is not found. Not yet seen with the real live feed.

Parked cars and bicycles were not missing outside the traffic, as first feared: all 27,045 parking bays and 193 groups of scooters lie within its reach.

**Lamps.** Buses blink right while they draw in and left before and while they pull out. Brake lights follow the drawn motion and stay on at a halt for up to 45 s. The bits travel in the line code, so there is no new buffer. The vehicle report says that both are simulated. Seen in pictures by day and night, front and rear, on bus 22-1153 at Auroran sairaala, six pictures each time. That shows the right-hand side while it draws in. The left-hand side, when it pulls out, is tested in Node but not seen in a picture.

**The dip** (`simulation/body-lean.js`): the door side of a bus sinks by 2.0 cm while the doors are open and the driver's side by 0.3 cm, read from the drawn matrix, and both rise again. A tram sinks by a third of that.

**Turning on the spot** (`domain/motion-plan.js`). A stretch of way is refused when its heading fits neither the way in nor the way out. False turns of tram 40-644 fell from more than 80 moments to 8.

**Cost.** Placing the whole fleet of the recording takes 0.037 to 0.041 ms per picture before and 0.038 to 0.043 ms after, in Node over the station, Hakaniemi and Kamppi, two runs each in turns. The dip adds 0.07 microseconds per vehicle. The lamps add a few instructions to the vehicle shader, not timed on the card. The dearest view is the railway station from the street, with the most buses near.

## What was wrong or failed

- The steering and the indicators were off for everybody who rode or followed a vehicle: with one selected, the fleet is sampled with distance 0, and that was read as "far away". The counts did not show it, because they call the steering directly. A test now goes through the sampler, beside the bus and aboard.
- Train 90-1006 does not turn on the spot, as this file claimed. It swung its nose by 2 degrees within a second when it halted and left, because a train was allowed a bend of 8 m. It is 150 m now, and the swing below 0.1 degrees.
- The indicators first shone on the left when they should on the right: in the mesh the doors are at negative x. All numbers were right, only the pictures showed it. At night they were lemon yellow at first, now they have the brightness of the cars' lamps.
- Looking along the known way for parked buses did not help the loops: 14.3 s of overlap before and after in one, 18.3 against 18.5 s in the other. Dropped.

## Left

- Buses still cross each other in a loop after an outage of the feed: 22-1229 with 22-1526 for 0.5 s, 12-1900 with 22-1267 for 3.6 s. Over the recording 23.3 s of 24.1 s remain, mostly oncoming buses in narrow streets.
- A bus that already stands when its stop is loaded is not moved.
- Trams have no indicators. The recording has no door reports, so there no door opens and no body dips.
- Live, about four in ten halts are still out of reach of the pole. The reports there lie more than 4.5 m off, or the halt is known too late.
- Whether cars wait behind a bus that blinks to pull out belongs to bridges, not answered yet.
- `tools/bus-transfer-check.js` cannot run: it replaces a line of `crowd.js` that is there twice by now. It is the check for boarding, so nothing noticed that nobody boarded.
- `tools/instruments-check.js` fails, three times out of three, in Chromium: it waits for "Doors closed" and finds "Last known position, Reconnecting". The same happens on the release build 58f3e130 and not on a build of 24 December. Its fixed reports end 18 s after the page loads. That the longer opening outlasts them is a guess, not checked.

Checks after the change of the lamp colour, on 3882bba8: `brake-check` by day (bus) and by night (tram), `bus-doors-check` in Chromium and WebKit, `link-check`, and both builds pass.
