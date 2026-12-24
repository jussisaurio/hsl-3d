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

None of them can be in the first picture: people are drawn within 540 m, stops within 595 m, the station lattice within 575 m, and roof equipment is folded away by size, at the latest at 1,500 m. The opening looks from 2,000 m and ends at 1,370 m. They are asked for once the first picture stands, not when somebody comes near. In a throttled visit (9 Mbit/s, 85 ms, processor 4x slower) the title lifted at 8.2 s, the requests went out between 9.0 and 10.6 s, and the camera arrived at 22 s. That is one visit, on a machine that others used too.

Pictures against b53f9e7d by day: the opening view is identical to the pixel. Street, stop and rooftop differ in 0.01, 0.00 and 0.03 % of the pixels, single points in the distance, with people, shelters and roof equipment in place. Not compared: night, snow, phones.

What failed or is weak:
- Roofs and the lattice now come to tiles that already stand, one per upload slot. Somebody who dives to a roof within the first two seconds after the title may see them arrive. Not measured.
- `kauppatori` (18.0 KB) and `landmark-meshes` (15.0 KB), the two largest parts named above, were left in. The goal was reached without them, and moving them was not tried.
- The tile worker (122 KB) is not in this sum, and was not before.
