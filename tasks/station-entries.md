# A new metro station takes one entry, and is walked by itself
status: active
priority: high
area: station
branch: r8/stations

Every station of the metro so far has a plan, people, routes for the test and lines in five tables of its own, written by hand. Eleven stations in Espoo are missing.

Done when: a station is one file in `domain/metro-stations/`, `node tools/station.js <name>` bakes and tests it, and the test needs no line for it.

## How to add one

1. The ways, escalators and entrances from OpenStreetMap, in the metres of the hall: u along the platform to the east, w to the right.
2. Heights: the mapped length of an escalator, less one metre of level steps at each end, times 0.577. Published depths go first.
3. Copy `domain/metro-stations/niittykumpu.js` and list it in `domain/metro-stations.js`. `sources` says what is mapped, estimated and left out.
4. `node tools/station.js <name> --rails --dark` until the test passes. If `site` is wrong it prints the right one. Then the same without `--dark` for the light.
5. Walk it in the app, once at phone size.

## Limits

- Flights run along the platform only. Escalators that lie across or askew cannot be laid, and people of the generic crowd take no stone steps.
- The older stations keep their own plans and people. The test finds a way through them on foot, but they are not entries. Those of `domain/short-ways.js` and Rautatientori are another kit and not covered.

## Open

- At both ends of every escalator the kit is not quite shut (`movingStairs` in `metro-way-meshes.js`): a slit of 7 cm beside the handrail at ankle height, and a crack of about 1 cm between its cheek and the glass. From a few places one sees the inner side of the steel there. It is as old as the kit. Closing it changes the shape of every station, so the light of all of them has to be baked again. `tests/deep-way-checks.js` excuses looks that pass there, and only those.

## What failed

- People who keep to one side of their line walked through a corner of a wall. Only corners with room on all sides, up to both neighbours, may shift.
- `rounds()` rounds every corner by a quarter of the stretch before it, which is metres in a passage of 38 m. The generic crowd gives each corner short stretches of its own.
- The first search took 61 seconds at Puotila, because it tried every far corner of the platform before a near one. Now 11.
