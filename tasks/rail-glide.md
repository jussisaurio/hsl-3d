# Trains and metro on a path along their rails
status: review
priority: medium
area: vehicles
branch: r8/glide

`tram-jumps` gave trams a path along their rails, trains and metro still pick the nearest rail anew: 183 pictures of trains above 3 m/s2 (4 of 39 trains, steps of up to 15 cm, one with fixes that leap by 200 m), 338 jumps of the metro of up to 0.89 m, whose reported speeds do not fit its positions.

Done when: `node tools/glide-check.js` and `--live` show no jump above 10 cm for trains and metro, they stop at their platforms, and carriages follow the curve. Placing all vehicles costs at most 0.15 ms a picture on the main thread on a quiet machine, trams and buses included (0.2 to 0.3 today), the first picture at most 8 ms.

## Result

`node tools/glide-check.js`, before and after:

| | before | after |
| --- | --- | --- |
| trains, pictures above 3 m/s² | 183 | 21 |
| trains, jumps above 10 cm | 12 | 0 (largest 2 cm) |
| metro, pictures above 3 m/s² | 2,994 | 0 |
| metro, jumps above 10 cm | 338 | 0 (largest 1 cm) |

With `--live` (late, lost and wrong reports) trains, trams and metro have no jump above 2 cm.

Cost of placing all vehicles, main thread, on a busy machine (load 20), not in a quiet slot:

| | before | after |
| --- | --- | --- |
| mean of a picture, eye at 300 m | 0.24 to 0.34 ms | 0.090 to 0.098 ms |
| mean of a picture, eye at 3 and 12 km | the same | 0.065 to 0.075 ms |
| first picture, fresh process | 17 to 25 ms | 5.0 to 6.7 ms in 7 of 9 runs, 8.9 and 21.9 in the others |

The next four pictures take 1 to 4 ms each, because the planning is spread over them.

- Trains use the ride of the trams (`simulation/rail-ride.js`) with values of their own. The change to the surveyed platform track is part of that ride.
- The metro reports only where it passes fixed points about 50 m apart. Place and speed are right, the time is up to 3 s off. `domain/metro-plan.js` therefore plans from place and speed and lets the time follow. A silence of about 40 s is a stop at a platform, and the train stands at the station's mark.
- `infrastructure/far-motion.js` places vehicles more than 900 m from the eye exactly in every sixth picture. In between they go straight on, 1 cm off in 99 % of the pictures and 32 cm at worst. At most 40 new vehicles are planned in one picture.
- After an outage a bus could spin round nearly on the spot. It now turns in a circle: with an outage of 15 s for every bus, 17 of 398 turn more than 14 degrees in a metre (58 before) and 6 more than 20 (35 before). The rest is in the reported way itself.

Rendered series looked at: tram 40-422 through the bend at 760,20 stays on its rails with every section. Bus 22-1229 after an outage of 15 s turns in an arc. Metro 50-306 follows the curve into Kalasatama, slows evenly and stands at the station's mark.

## Weak points

- After an outage a vehicle knows nothing of others: bus 22-1229 drives through a parked bus on its way back. Without the outage it passes 8 m from it.
- The live metro is further from the truth than before: 35 m at the mean (22 before), 192 m in the worst 1 % (70 before). Its departure is unknown until it passes the next fixed point, and it then needs about 40 s to catch up.
- The live feed here is simulated from the recording. How often the real metro reports has not been checked.
- Bus 12-1511 still leaps, its reports are almost 390 m apart.
- A train that reverses turns by 180 degrees in one picture. It looks the same from both ends.

## What failed

- "The front of the train reports, not its middle": refuted, the station marks fit as they are.
- Taking the reported time of the metro as exact: that made the jumps.
- Reported headings of the metro are 11 degrees off at the median, so its course comes from the places.
- The trams' worst 1 % after an outage, given as not met in `tram-jumps` (41 against 34 m), was chance in one simulated feed. With another draw of faults it is 31 m, against 51 m in the old code.
