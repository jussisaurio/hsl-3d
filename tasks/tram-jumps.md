# Trams and buses that never jump
status: review
priority: high
area: vehicles
branch: r8/glide

director measured (#905) that trams in the recording jump by up to 3 m from one picture to the next, away from the seam of the loop too. From a seat that is a jolt of the whole city.

Done when: for every vehicle in the recording and in a simulated live feed with late, missing and corrected reports, speed changes from one picture to the next stay within what a tram or bus can do (about 1.3 m/s2 in service, 3 in an emergency), doors, wheels and bogies follow, vehicles never slide sideways or backwards, and they still stand at their stops when the data says so. A test sweeps all of them and prints the worst. Before and after: largest step and number of steps above the limit. Position stays within what the reports allow, no vehicle is invented or delayed by more than now.

## Result

Every vehicle, 60 pictures a second, `node tools/glide-check.js` (add `--live` for the simulated feed). Before is 0177723b.

| | pictures | above 3 m/s2 | jumps above 0.1 m | backwards | sideways | largest step |
|---|---|---|---|---|---|---|
| Trams, recording, before | 563,801 | 5,960 | 1,498 | 834 | 1,937 | 6.55 m |
| now | 563,801 | 7 | 0 | 0 | 0 | below 0.01 m |
| Buses, recording, before | 2,711,724 | 11,784 | 51 | 4,800 | 10,105 | 13.8 km (17-18) |
| now | 2,718,143 | 4 | 4 | 1 | 2 | 383 m (12-1511) |
| Trams, live, before | 544,841 | 11,302 | 2,545 | 16,655 | 2,030 | 166 m |
| now | 544,841 | 33 | 0 | 0 | 0 | 0.01 m |
| Buses, live, before (without 12-1511) | 2,615,827 | 40,023 | 7,037 | 54,538 | 33,844 | 302 m |
| now | 2,615,827 | 251 | 0 | 0 | 0 | below 0.01 m |

A step is what the way differs from going on as before. The causes, and what was done:

- The nearest rail was chosen anew in every picture (1,948 of the trams' steps). Now a tram keeps a path along the rails.
- Straight lines between reports changed the speed at each report. Now a smooth way through places and speeds.
- 17-18 is two buses with one number, on lines 74 and 583, 13 km apart. The second one gets a stream of its own.
- After a late report the vehicle leapt. Now it drives its way late and catches up.

Distance to the true place in the simulated feed, before and now: buses mean 3.0 and 2.0 m, worst 1 % 51 and 26 m. Trams mean 2.4 and 2.2 m, but the worst 1 % is 41 m where it was 34 m: after an outage a tram drives after its reports instead of leaping to them. So for that 1 % the condition "not delayed by more than now" is **not met**.

Doors, simulated feed (the recording has no door reports): of the pictures with open doors, the share where the vehicle rolls faster than 0.3 m/s fell from 73 to 1.6 % for buses and from 53 to 1.5 % for trams. The older figures are high because noise in the simulated places made standing vehicles creep.

Limits of the simulated feed: its true ways come from the same motion plan, so it flatters the plan. No real live feed was measured.

Cost of placing all 527 vehicles: 0.03 ms a picture before, 0.2 to 0.3 ms now, on a shared machine. The first picture plans the whole fleet and takes about 25 ms once.

## What failed

- Carrying the whole gap after an outage: vehicles drove beside their street, 100 m off and through the blocks, for a minute.
- Easing the picture towards the nearest rail: it still changed rails, only softer.

## Left

- Trains: 183 pictures above 3 m/s2 (1,211 before), all on 4 of 39 trains. 90-1071 has fixes that leap by 200 m. 90-1020, 90-1028 and 90-1031 step by up to 0.15 m at a platform or junction. A path along the rails, as trams have, would end that.
- Metro: unchanged, 338 jumps up to 0.89 m.
- 12-1511 (721) reports without speeds and leaps by 380 m. It still jumps.
- Trams: the 7 and 33 pictures left. Those that were traced are changes of track, or places where the speed steps on the rail path itself, probably at sharp kinks of the mapped rails.
- No picture was rendered for this. The joints of trams are part of the sweep, wheels turn by the drawn way and have only their existing tests.
