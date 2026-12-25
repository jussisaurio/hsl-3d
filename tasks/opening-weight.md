# A lighter first script
status: review
priority: medium
area: loading
branch: r7/opening

The scripts that every visitor loads before the first picture grew from 480,190 to 483,339 gzip bytes in the release of 24 December, a few hundred from each of seven tasks. `build-pages.js` holds the sum. The largest parts that not every first picture needs: `kauppatori` (18.0 KB, the market square), `landmark-meshes` (15.0 KB), `concourse.js` with `subway-entry.js` (10.2 KB), `roofs.js` (5.4 KB), `metrics.js` (2.0 KB). `domain/face-shape.js` (2.5 KB) is there for the riders behind the glass and stays.

Done when: the sum is below 465,000 bytes, the limit in `build-pages.js` follows it, and the opening view shows nothing later than before.

Result: 487,927 bytes at b53f9e7d (already over the limit of 483,400, so its own build stopped) → 460,810. The limit is 465,000 now.

| Moved out of the first script | Sum afterwards |
| --- | --- |
| People, roof equipment, the station's track ends and metro entrances | 468,864 |
| Stops | 460,810 |

Since then the clouds and other work brought the merged state 68528a2e to 465,674, so its build stopped. The vehicle portrait and the names of the night photographs moved out as well: 464,151 at d38f46e9.

None of them can be in the first picture: people are drawn within 540 m, stops within 595 m, the station lattice within 575 m, and roof equipment is folded away by size, at the latest at 1,500 m. The opening looks from 2,000 m and ends at 1,370 m. They are asked for once the first picture stands, not when somebody comes near. In a throttled visit (9 Mbit/s, 85 ms, processor 4x slower) the title lifted at 8.2 s, the requests went out between 9.0 and 10.6 s, and the camera arrived at 22 s. That is one visit, on a machine that others used too.

Pictures against b53f9e7d by day: the opening view is identical to the pixel. Street, stop and rooftop differ in 0.01, 0.00 and 0.03 % of the pixels, single points in the distance, with people, shelters and roof equipment in place. Not compared: night, snow, phones.

What failed or is weak:
- Roofs and the lattice now come to tiles that already stand, one per upload slot. Somebody who dives to a roof within the first two seconds after the title may see them arrive. Not measured.
- The tile worker (122 KB) is not in this sum, and was not before.
- A fault that went live with the first part, found and repaired by lead (1594f389): a tile that was built but not yet listed when the roof code arrived never got chimneys, antennas and ladders, in 4 of 5 loads. My pictures came from one load for each view and did not show it. `tools/late-check.js` now delays each late part by 0, 300, 700, 1200 and 2000 ms and compares triangles, objects and people. On 417d2ac6 it fails (842,265 or 876,543 triangles from the same place), with the repair it passes. The same search found two more: a tile worker that broke before its first tile kept its place for 30 s, and a second try of the station details would have added the track ends twice. Both are repaired, neither was seen in a browser.
- At night the first photograph of a block now waits for a table of 5 KB. Not timed.

## Landmarks and people after the first picture

464,862 bytes at 72ddd68f → 437,440. With the sharper picture and the film merged it is 438,807, and the limit is 440,900.

- `kauppatori` was the wrong name to go by. That chunk holds light, sun, terrain and the city cache, and about 1.3 KB of it is the market. The stalls themselves were already loaded late and are untouched, so the orange dots stay as they were.
- The cathedral and the station clock are ordinary monuments now, built by the monument worker. Until their model comes they stand as a baked outline like the others (`bake-outlines.js`). `landmark-meshes.js` is gone.
- People are built by a worker of their own, asked for when the first picture stands.

The outline file grew from 57.8 to 82.2 KB and loads before the first picture. The finer cathedral, Music Centre, Oodi and parliament take most of that. The test's limit went from 15,000 to 18,000 triangles for it (17,238 now).

The flight, outline against finished model, from its end point at 1,370 m, 2880 x 1800, day. Pixels that differ by more than 60 of 255:

| | First outlines | Now |
| --- | --- | --- |
| Music Centre | 3,746 | 224 |
| Parliament | 1,376 | 1,011 |
| Oodi | 236 | 149 |

The change is small but not invisible: the parliament gets its windows, and Oodi a different lit edge at night. In the throttled visit the models came at 10.8 to 13.0 s, after the title (7.7 to 7.9 s). The flight was photographed at its start, middle and end, not filmed.

`tools/late-check.js` for the late people (forecourt), monuments (forecourt and rooftop) and roofs (rooftop): the same city for all five delays.

Pictures of 81bd391d against 72ddd68f, day and night: street and rooftop are the same but for single points. The opening view differs in 3.68 % (day) and 1.65 % (night) of the pixels, the aerial view in 5.00 and 1.68 %, nearly all of it faint and on the water. The stop at night differs in 0.76 %, by up to 125 of 255, in thin streaks at distant lamps and cars. Where the water and the streaks come from was not checked. Snow and phones were not compared.

`tools/fleet-recovery-check.js`: after a broken worker, people and trams are asked for again and arrive. The check still ends red, on messages `GL_INVALID_VALUE: glGetProgramiv`, and does so at 72ddd68f too. `tools/mobile-profile.js` stops in both versions because it expects 694 cars and finds 1,604, so its later checks did not run. Neither was repaired here.

A first visit does not get measurably faster by this step, and aerial's far trees and lines cost nothing measurable. Same method as below, three loads of each in turns:

| | Title lifts, s | Station stands, s | KB before the title |
| --- | --- | --- | --- |
| Before aerial, a13932c0 | 8.1, 8.0, 8.1 | 6.7, 6.7, 6.7 | 6,271 to 6,285 |
| With aerial, 6c276aea | 8.0, 7.9, 7.7 | 6.7, 6.5, 6.3 | 6,222 to 6,289 |
| r5/join, 72ddd68f | 7.8, 7.9, 8.0 | 6.4, 6.6, 6.6 | 6,242 |
| This step | 7.9, 7.7, 7.9 | 6.6, 6.3, 6.6 | 6,159 |

These loads had the finer cathedral but not yet the round drum and the finer Music Centre, Oodi and parliament (7 KB more).

## Where the time of a first visit goes

`node tools/first-visit.js`, 9 Mbit/s, 85 ms, processor 4x slower, quiet machine, three loads of each version in turns. Before is b53f9e7d, after is cbe3b720. All loads are listed.

| | Before | After the lighter script | After |
| --- | --- | --- | --- |
| Houses at the station stand, s | 11.7, 11.8, 11.6 | 11.3, 12.5, 11.2 | 6.8, 6.5, 6.7 |
| Title lifts, s | 8.4, 8.2, 8.2 | 8.2, 8.2, 8.2 | 8.1, 7.9, 8.0 |
| Camera arrives, s | 22.4, 22.3, 22.2 | 22.2, 22.3, 22.3 | 22.1, 21.9, 22.0 |
| Late frames | 49, 47, 41 | 44, 45, 42 | 34, 37, 37 |
| Longest frame, ms | 483, 517, 500 | 483, 617, 500 | 367, 383, 400 |
| Late time in all, s | 5.5 to 5.8 | 5.3 to 5.7 | 3.4 to 3.7 |

Before, the title lifted on an empty station, because the 7.8 s limit came before the houses. Two waits are gone. The worker that fetches the station started only after the whole app had run, now the page starts it (`early-tile.js`). And every first visit loaded the relief of the region, 3.2 MB, ahead of the blocks, because `city-light.js` asked `terrainReady` in metres instead of tiles.

What is weak:
- The title still lifts close to its 7.8 s limit. The scripts and the shaders hold it now, not the city.
- The test server keeps strictly to the priorities of the requests. The real host may share the line in another way. Not checked.
- A visit where one long frame fell on the limit skipped the opening flight. Repaired in `opening-shot.js`, with a test.
