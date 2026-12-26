# A new metro station takes one entry, and is walked by itself
status: review
priority: high
area: station
branch: r8/stations

Every station of the metro so far has a plan, people, routes for the test and lines in five tables of its own, written by hand. Eleven stations in Espoo are missing.

Done when: a station is one file in `domain/metro-stations/`, `node tools/station.js <name>` bakes and tests it, and the test needs no line for it.

## How to add the next one

1. Get the ways, escalators, platforms and entrances round the station from OpenStreetMap (Overpass, `railway`, `highway=steps|footway|corridor|elevator`, `indoor`, `level`), and keep the raw files outside the repository. Turn them into the metres of the hall with `stationPlan(name).toLocal(...project(lat, lon))`: u along the platform to the east, w to the right. `stationPlan` needs a hall first, so start with a copied entry.
2. Heights. Published depths go first. Otherwise the length of an escalator on the map, less one metre of level steps at each end, times 0.577 is how far it goes down. Count from `heightAt` in the street before the door. If our ground there is a pit (Niittykumpu, entrance A), leave that door out.
3. Look at free photographs (Wikimedia Commons, `Category:<name> metro station`) for walls, ceiling, lining and the number of lanes.
4. Copy `domain/metro-stations/matinkyla.js`: three escalators, two doors, only boxes. `niittykumpu.js` has a slanted passage (`skew`) and a house on the platform. List the new one in `domain/metro-stations.js`. The door lies on the front of the house as the map tiles have it, or up to 15 cm before it.
   - `shafts`: `from` is the upper end, `to` the lower one, `front` 1.4 m further on. `turned` if it goes down towards larger u. `low` if it ends in a room and not on the platform. The upper room begins exactly at `from`, the lower one exactly at `front`, each with an `open` there.
   - `front` at the end of the hall gives an opening in its wall, anywhere else a house on the platform.
   - Shafts keep 6 m off the middle of a track unless they are 6 m over the platform.
   - `past` in the hall says how far the mapped platform reaches beyond ours, `west` at its end and `side` at its edges. Without it half a metre at the end is all that the test allows.
   - Leave 20 cm between the end of the hall and the wall of a room over the track.
5. `node tools/station.js <name> --rails --dark` until the test passes, about two minutes a turn. If `site` is wrong it prints the right one. Then without `--dark`, for the light.
6. Walk it in the app, once at phone size, and take the train once each way. The tests did not notice a passage without lamps, nor a door that stayed shut.

## What is left in Espoo

By what the map has, seen on 26 December 2026. Nothing of this is begun.

- **Fits the kit as it is:** Kaitaa (entrance A, one long escalator), Urheilupuisto (one escalator from the street to the platform, 38 m on the map), Keilaniemi (A and B), Espoonlahti (the long escalators at both ends).
- **Needs escalators that run askew or across:** Finnoo (10 degrees), Soukka (50 degrees), Kivenlahti (90 degrees), Aalto-yliopisto (the upper ones).
- **Tapiola** leads through shopping centres. The platform and the way up to a shut door, no invented rooms. The same is true of the eastern end of Matinkylä and of A and C at Niittykumpu.

## Limits

- Flights run along the platform only. Escalators that lie across or askew cannot be laid, and people of the generic crowd take no stone steps.
- The older stations keep their own plans and people. The test finds a way through them on foot, but they are not entries. Those of `domain/short-ways.js` and Rautatientori are another kit and not covered.

## Open

- At both ends of every escalator the kit is not quite shut (`movingStairs` in `metro-way-meshes.js`): a slit of 7 cm beside the handrail at ankle height, and a crack of about 1 cm between its cheek and the glass. From a few places one sees the inner side of the steel there. It is as old as the kit. Closing it changes the shape of every station, so the light of all of them has to be baked again. `tests/deep-way-checks.js` excuses looks that pass there, and only those.

## What failed

- `tools/station.js` did not run `tests/station-halls.test.js`, so both new halls came as far as the hand-in with a platform that differed from the map. Now it does.
- People who keep to one side of their line walked through a corner of a wall. Only corners with room on all sides, up to both neighbours, may shift.
- `rounds()` rounds every corner by a quarter of the stretch before it, which is metres in a passage of 38 m. The generic crowd gives each corner short stretches of its own.
- The first search took 61 seconds at Puotila, because it tried every far corner of the platform before a near one. Now 11.
