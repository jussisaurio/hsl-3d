# Bridge decks

`public/decks.json` holds 26 bridges over water in the bundled area. For each it gives the axis, the height of the surface every few metres, both edges, supports, and the ramps that lead down to the terrain. `deck-height.js` answers what the surface is at a point, for the tile workers and the page. `deck-meshes.js` builds the bridges on the harbour worker with the harbour's material.

## Measured

- **Outlines.** `man_made=bridge` areas of the bundled OpenStreetMap tiles (ODbL). Itäväylä at Kalasatama has no outline and follows its carriageways.
- **Heights of 21 bridges.** Points classified as bridge deck in two open laser scans: [National Land Survey of Finland 2008](https://www.nic.funet.fi/index/geodata/mml/laserkeilaus/) and [City of Helsinki 2021](https://hri.fi/data/en_GB/dataset/helsingin-laserkeilausaineistot), both CC BY 4.0. Heights are N2000. The three bridges compared in both scans agree within about 0.1 m, and the water class lies at 0.20 to 0.24 m. `deck-survey.json` keeps the readings.
- **Crusellinsilta.** The masts, both cable planes and six stays each way in each plane come from the 2021 scan.
- **Isoisänsilta.** The top of the arch is read every six metres.

## Published

`deck-facts.json` lists the sources of every bridge.

- Clearances of Kruunuvuorensilta (20 m), Finkensilta (6.9 m), Merihaansilta (2.5 m) and Hakaniemensilta (4.7 m), which are younger than the scans. The deck is the clearance plus the depth of the girder.
- Kruunuvuorensilta: two spans of 260 m, a pylon of 135 m whose legs are solid to 23 m and meet at 77 m, 17 cable pairs each way anchored in the upper 60 m. OpenStreetMap maps the footprint of the pylon and ten piers. The published span places the eleventh.
- Pitkäsilta: granite, a clearance of 3.9 m and a longest span of 16 m.

## Estimated

- Girder depth, except where a measured surface and a published clearance give it.
- The curve of the four bridges built after the scans, between their published middle and the land. Atlantinsilta is level at the one end that the 2021 scan saw.
- Rows of supports that are neither mapped nor published. They are evenly spaced. Their shape is typical.
- Railings, edge beams, the thickness of masts and cables, the spacing of the cables of Kruunuvuorensilta, and the sides of the ramps. That its legs spread along the deck is read from the mapped footprint.
- Ramps beyond a deck follow the street at up to 5% until they meet the 16 m terrain grid, for at most 90 m.

## Two levels at one place

A segment is marked when a mapped street or path passes below it. There the direction of the caller decides: only what runs along the deck is on it. People and parked things stay below. Trains, metro and ferries never use the decks.

## Not covered

About 75 bridge outlines on land, mostly overpasses, still lie on the terrain. So do railway bridges.

## Rebuild

`uv run bake-decks.py survey <cache directory>` downloads the scans and writes `deck-survey.json`. `uv run bake-decks.py` alone writes `public/decks.json` from it. Run `npm run bake`, `node bake-traffic.js`, `node bake-parking.js` and `node bake-cycling.js` afterwards. Check with `node --test tests/bridges.test.js`.
