# Streets, stops and shops are there when the eye arrives
status: idea
priority: medium
area: streets

On the way down to a street, on rides and at dusk, draws are left out because their pipeline is not built yet (`node tools/first-turns-check.js`, phone size, processor slowed four times, Chromium on a Mac, not an iPhone). From the runs of 26 December, the longest first:

| Turn | What was left out | From the first to the last left out | Draws left out |
| --- | --- | --- | --- |
| Down to the street, day | Mesh (position, face, wall) | 5.2 s | 98 |
| Down to the street | Mesh (position, normal, uv) | 3.9 s | 12 |
| Down to the street, day | Mesh (position, normal, fixture) | 2.7 s | 5 |
| Down to the street, day | Stops: frame, poles, signs | 1.2 s | 11 each |
| Down to the street, night | Street strips and Street part | 1.1 s | 12 and 24 |
| Dusk | Stops, street kit, waterfront, landmarks | 0.5 s | 4 to 46 |
| Ferry | Mesh (position, uv, normal) | 16 s | 28 |

**These times are not how long a thing was missing.** The check puts everything with the same name and the same attributes into one row. 28 draws in 16 s are several short gaps of different objects, not one long one. How long any single object was missing has not been measured, nor whether a stand-in was in its place, nor what the unnamed meshes are. No hole was seen in the pictures looked at, but nobody looked for these.

First step: a row for each object (`object.uuid`) and for each run of pictures in `listen()` of the check, and the source of the unnamed ones.

Done when: the check lists for each object how long it was missing without a stand-in, and no part of a street within 200 m is missing for more than 0.1 s on the way down.

Notes: the way out for cabins and near bodies was to draw three corners on a stamp until nothing is left out, and only then to show it (`presentation/link-whole.js`).
