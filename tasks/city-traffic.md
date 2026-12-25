# Traffic by the hour, in every lane, in the whole city
status: review
priority: critical
area: life
branch: r8/traffic

The first lie a local sees (critic #947, #948): at rush hour Kaivokatu has three empty lanes and two cars. Causes: `headway()` in `simulation/traffic-routes.js` is fixed at 62 to 165 m whatever the hour; `bake-traffic.js` gives every road one lane for each direction, however wide it is; and routes exist only within 2.4 km of the centre, so suburbs have no moving car at all.

Done when: all four points hold.

1. The number of cars follows hour and weekday, as people do: queues at the lights of the main streets at 8 and 16:30, a steady stream at noon, few at 3 at night, taxis in weekend nights. Nobody appears or vanishes in view.
2. Wide streets use the lanes that are painted: Kaivokatu, Mannerheimintie, Hämeentie, Sörnäisten rantatie. Cars line up in them at red, change lane only where there is room, and turn from the lane with the arrow where that is simple.
3. Every tile with streets has traffic, main roads and motorways (Länsiväylä, Itäväylä, Kehä I) as streams. Routes and samples load and leave with the area, memory stays level.
4. The picture of critic/pics3/rush-kaivo.jpg, a suburb from bus 81, Kehä I and Mannerheimintie at 8:00, noon, 16:30 and 3:00, before and after. Drawing at most +0.3 ms on the street at rush hour, simulation at most +0.3 ms on the main thread, no frame above 25 ms from it.

Notes: counts by the hour are illustrative unless a source is in the repository, and the text in the app says so. Simulated cars always give way to real trams and buses. `streetTraffic`, `traffic-motion.js` (the solver), the worker for the prediction, `car-fleet.js` (instances and shadows), `bake-parking.js` and `bake-cycling.js` read the same routes. polish changes the fade of cars beside people in r8/banks right now, shade works on real vehicles in r8/glide.

## What was done

- Step 1, cars by hour and weekday (r8/traffic-hours, 4687548a), was handed in alone.
- Step 2, lanes: `bake-lanes.py` reads lanes, arrows and lights from OpenStreetMap, `bake-traffic.js` covers them with closed tours. No car appears or fades at the end of a lane any more.
- Step 3, areas: 363 tours, 713 km, 7,317 cars in 32 files, 170 kB packed, loaded and dropped with the camera. Before: one file of 27 kB for the centre.

## Measured (processor time in Node, not in the page)

- Simulation at rush hour within 600 m: 0.27 ms median on Kaivokatu (401 cars), 0.32 at the dearest place, 900,-1500 (620 cars). Before all three steps 0.04 ms for 121 cars. From the air 1,193 cars and 0.75 ms there, which the prediction worker takes over in steady flight.
- A change of area: 0.2 ms median, 1.5 at most. Memory level over three rounds through the city.
- Kaivokatu at rush hour 11 cars, 6 of them standing, at noon 3.5.
- Drawing is not measured here.

## Queues at the lights (second hand-in)

Processor time in Node at rush hour, cars that stand at the end of red.

| | before | now |
| --- | --- | --- |
| Kaivokatu westbound, ten cycles | 12 6 3 1 5 2 0 0 0 0 | 12 14 12 15 12 14 13 5 1 3 |
| its lane for turning left, cars per green | 0 | 2.6 |
| Kaivokatu eastbound, ten cycles | 0 to 1 | 9 14 12 12 6 6 3 2 1 7 |
| Cars in the city | 7,317 | 5,839 |
| Simulation, Kaivokatu / dearest street / air, ms | 0.27 / 0.32 / 0.75 | 0.16 / 0.21 / 0.60 |

23 of 70 approaches within 600 m of the station have a queue of four or more.

## The yellow box, trams and buses (third hand-in)

Simulation in Node, rush hour, live state a7d3f7f1 against this one.

| | before | now |
| --- | --- | --- |
| Queued cars on Kaivokatu that stand on the yellow box | 30 % | 10 to 12 % |
| Queue westbound, mean of ten cycles from four places | 9.4 | 8.1 |
| Cars that a real bus or tram turns faint, 175 s, station / 620,-100 | 67 / 109 | 22 / 32 |
| Cars that turn faint in 400 s at the three places watched so far | 590 | 508 |
| The same within 500 m of eight places, 350 s | 995 | 1,002 |

The last two lines belong together: the gain at the three places does not hold for the city. Faint cars are not solved. Of 890 cases at six places about 295 are two cars where lanes merge, 180 in one lane, 116 oncoming, 108 turning against each other, 102 crossing.

`bake-crossings.js` recomputes the stretches to keep clear without a new bake of the tours.

## Right of way, and cars behind buses (fourth hand-in)

Simulation in Node, rush hour, within 500 m of eight places for 350 s, lights starting at 0, 17 and 31 s.

| | third hand-in | now |
| --- | --- | --- |
| Cars that turn faint | 1,002 / 903 / 967 | 693 / 628 / 679 |
| Mean speed, m/s | 3.84 / 4.03 / 3.88 | 3.82 / 3.67 / 3.57 |
| Standing cars that stand on a junction | 1.2 to 1.4 % | 1.5 to 1.7 % |
| Queue on Kaivokatu westbound, mean | 8.1 | 8.7 |

A driver with the right of way used to ignore a car that already stood in his lane, and drove through it. Now he stops, unless that car waits for him. Only drawn bodies that touch count, not the outline of 4.90 by 2.08 m that every car has in the solver. For whom a car waits is part of the checkpoint for the prediction worker.

Recorded real buses and trams at five places: a car stands behind a standing one, or rolls up to it, in 285 seconds of observation, one of them with a faint car. No moving bus or tram was inside a solid car. In 175 s they turn 21 cars faint at the station and 35 at 620,-100.

## Even braking and better tours (fifth hand-in)

Same measure as above, sums of the three starts.

| | fourth hand-in | now | target |
| --- | --- | --- | --- |
| Cars that turn faint | 2,000 | 926 | below 1,000 |
| Mean speed, m/s | 3.69 | 4.05 | 3.9 |
| Standing cars that stand on a junction | 1.6 % | 1.3 % | 1.4 % |
| Queue on Kaivokatu westbound, mean | 8.7 | 7.4 | 6 to 10 |
| Hardest braking before a stop, median, m/s² | 5.0 | 2.8 | |
| Brake lamps on before the stop, median, s | 1.8 | 3.7 | |
| Lamp switches per car and minute | 34 | 14 | |
| Metres of lane with an oncoming lane closer than 1.9 m | 1,362 | 618 | |

- `simulation/gentle-stop.js` gives the speed from which a car comes to rest evenly. Queues, lights, crossings and the right of way use it. A driver follows the next car of his tour around bends, and the brake lamps show what the car does.
- `bake-traffic.js` keeps oncoming lanes apart and bars corners where three or more tours turn back. The jam at 600,60 was such a corner: three tours turned back at 610,25 and closed a ring around the block, while the light there was green for 29 of 48 s.
- 364 tours, 707 km, 5,390 cars, 9,604 lanes. As many 20 m cells of street have traffic as before (14,104). No street with a pace of 12 m/s or more lost a direction. 125 cells of smaller streets lost their cars, others gained some.
- Processor time of the simulation in Node on a busy machine, before and now, two runs each: Kaivokatu 0.15 and 0.17 ms, now 0.12 and 0.15; 900,-1500 0.24 and 0.33, now 0.27 and 0.22; from the air 0.70 and 0.95, now 0.85 and 0.92. No clear difference.
- With recorded buses and trams no solid car is inside a moving one, and the cars behind a standing one stay solid.
- The light of car lamps on the road reached only 620 m at dusk although the street lamps were on, because it waited for `daylight` to switch. It follows the lamps now (found by the auditor, #1688).

## What failed, and what it taught

- The first tours with these bars had 992 faint cars, but the motorway to the west was empty for 2.9 km: one barred turn was its only way home. Only the comparison of driven streets with the tours before showed it, no test did. There is one now.
- Barring a turn only where a detour of 3 km exists kept 109 turns, and 1,163 cars turned faint. Barring first and giving back what lies on the way home of a main street reaches both.
- Fewer cars alone do not help: with 55 % of them 322 turn faint instead of 693, and Kaivokatu is empty.

- Six tours close in the middle of a junction, those through the yellow box among them. Their stretch to keep clear was cut in two there, and the farther half came first in the list, so the driver forgot the nearer one 3 m before it. Follow one car step by step before inventing a rule.
- Reckoning with cars that still roll up to a red light passed its own test and changed nothing in the city (faint cars 1,061 instead of 1,002, cars on junctions 1.4 % both). Taken out again.
- Letting each driver look along his lane for standing cars doubled the cost, and more cars stood.
- Three places are too few to judge a rule by. Eight told another story.
- Stopping for every car that stands in the lane, also for one that waits for oneself: 801 faint cars instead of 1,002, but 2.28 instead of 3.84 m/s. Letting the standing car go first instead: 1,653 instead of 2,872 in three runs, at 2.69 m/s. Both jam the city.
- The guess that the wide outlines were the main cause was wrong: without any fading 839 pairs of outlines and 678 pairs of bodies would overlap, most by more than half a metre.
- A new state of a car has to go into the checkpoint, or the worker decides differently. `tests/traffic-ahead.test.js` found it.

- Density by the average class of a tour left Kaivokatu empty: in OpenStreetMap it is only a secondary road. The cars per tour are now fitted to the class of each lane.
- More cars did not fill the main streets, they jammed them. Half of the traffic stood behind seven pairs of merging cars that each waited for the other, and oncoming cars gave way to each other on narrow streets. Look for who waits for whom before changing the number of cars.
- The guess that crossing lanes had green together was wrong: 4 crossings in the whole city.
- Shifting the lights to a green wave, alone, changed nothing: 6 cars waited and 2 passed. Most green was lost because the next block was full. Watching one lane second by second showed the root: a car entered a junction because the last car behind it still rolled, that one then stopped, and the crossing street stood for whole cycles. Everybody who rolls towards the free place now counts.
- Sharing the green by load also changed little alone. No sum over the map finds the chains that jam, driving the city does.
- Two cyclists grazed cars that now stand where none stood before: one set out at the full pace of his last round, one passed behind a car that stopped at once.
- The first rule for a clear junction gave a car whose nose stood at the line an undefined speed. `tests/traffic-ahead.test.js` found it.

## Still weak

- After some seven minutes at one place the westbound queue on Kaivokatu thins to one to five cars.
- Only the junctions at the station have lamps. At all others the cars stop for a light that nobody sees.
- Kehä I and most of Itäväylä lie outside the 56 tiles with drawn streets, so they have no cars. Länsiväylä has a stream.
- 9,604 of 17,875 mapped lanes are driven, mostly the small two-way streets in one direction only.
- Cars still turn faint in view, about one a second within 500 m of eight places together.
- 18 places keep oncoming lanes that overlap, because a main street needs them, such as 150,-2490 and -1620,-1200.
- The way back over 600,80 is still slow.
- The tours are the best of 14 trials, and the trials differ. Measure again after every bake.
- One car in ten of the queue on Kaivokatu still reaches over the far edge of the yellow box.
- Two limits in the tests were loosened: cars that share a lane with trams (0.3 to 1.5 %, some main streets have no other lane) and blinking (0.06 to 0.13).
