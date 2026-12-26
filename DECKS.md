# Bridge decks

`public/decks.json` holds 79 bridges in the bundled area: 26 over water and 53 on land, six of them railway bridges. For each it gives the axis, the height of the surface every few metres, both edges, supports, and the ramps that lead down to the terrain. `deck-height.js` answers what the surface is at a point, for the tile workers and the page. `deck-meshes.js` builds the bridges on the harbour worker with the harbour's material.

## Measured

- **Outlines.** `man_made=bridge` areas of the bundled OpenStreetMap tiles (ODbL). Itäväylä at Kalasatama has no outline and follows its carriageways.
- **Heights of 21 bridges over water and all 53 on land.** Points classified as bridge deck in two open laser scans: [National Land Survey of Finland 2008](https://www.nic.funet.fi/index/geodata/mml/laserkeilaus/) and [City of Helsinki 2021](https://hri.fi/data/en_GB/dataset/helsingin-laserkeilausaineistot), both CC BY 4.0. Heights are N2000. The three bridges compared in both scans agree within about 0.1 m, and the water class lies at 0.20 to 0.24 m. `deck-survey.json` keeps the readings.
- **Crusellinsilta.** The masts, both cable planes and six stays each way in each plane come from the 2021 scan.
- **Isoisänsilta.** The top of the arch is read every six metres.
- **Land decks.** 42 come from the 2008 scan and 11 from the 2021 scan. 534 of 553 stations have a reading, the others are interpolated. Every way that crosses below is measured too, every six metres, from the ground class: 605 points.
- **Streets below.** The 16 m terrain grid blurs a street in a cutting with its banks. Where that left too little room, `terrain-cuts.json` lowers 58 grid points, never below the measured street. `bake-terrain.py` applies them last.

## Published

`deck-facts.json` lists the sources of every bridge.

- Clearances of Kruunuvuorensilta (20 m), Finkensilta (6.9 m), Merihaansilta (2.5 m) and Hakaniemensilta (4.7 m), which are younger than the scans. The deck is the clearance plus the depth of the girder.
- Kruunuvuorensilta: two spans of 260 m, a pylon of 135 m whose legs are solid to 23 m and meet at 77 m, 17 cable pairs each way anchored in the upper 60 m. OpenStreetMap maps the footprint of the pylon and ten piers. The published span places the eleventh.
- Pitkäsilta: granite, a clearance of 3.9 m and a longest span of 16 m.

## Estimated

- Girder depth, except where a measured surface and a published clearance give it. On land it is a thirtieth of the length between 0.6 and 1.6 m, and less where the traffic below needs the room. The room needed is assumed: 4 m for streets, 5.6 m for trams, 5.9 m for trains, 2.7 m for paths. Some places are lower than that in the scan, and stay so.
- Whether a land bridge has supports, and where. They stand clear of the mapped lanes. Their round columns are typical, not observed.
- Railway decks follow a straight fit through their readings. Readings more than 0.3 m off that line are taken for platforms or trains.
- Ballast covers the whole railway deck. Its colour is chosen.
- The curve of the four bridges built after the scans, between their published middle and the land. Atlantinsilta is level at the one end that the 2021 scan saw.
- Rows of supports that are neither mapped nor published. They are evenly spaced. Their shape is typical.
- Railings, edge beams, the thickness of masts and cables, the spacing of the cables of Kruunuvuorensilta, and the sides of the ramps. That its legs spread along the deck is read from the mapped footprint.
- Ramps beyond a deck follow the street at up to 5%, or 8% on land, until they meet the 16 m terrain grid, for at most 90 m.

## Two levels at one place

A segment is marked when a mapped street or path passes below it. There the direction of the caller decides: only what runs along the deck is on it. `turn` says how closely, as a cosine. It lies halfway between the deck and the ways for vehicles that pass far below, because a tram crosses under Auroransilta at a shallow angle. People and parked things stay below. Trains use the railway decks. Metro and ferries never use a deck. A street strip is only on a deck where its own axis is, because side streets reach below the edge of some bridges. Strips also carry the bridge mark of their way. Without it they stay down on a land deck, except for the approach at its end and tracks on a railway deck. `open` lists the edges that lie on another deck, where the railing and the kerb are left out.

## Not covered

- Bridges without an outline in OpenStreetMap, which is most small ones, and those under construction.
- The metro viaducts, which `metro.js` draws.
- No points in either scan: the Baana footbridge, Rajasaarenpenger, the footbridge at Länsisatamankatu and Vallilanlaaksonkulku.
- Spiral or stepped ends that a straight deck does not fit: Rokkiporkkana, the Lauttasaari footbridge and Punaviiva.
- The upper street is not mapped as a bridge: Radioportti, Mannerheimintie at Tilkka and the part of Paciuksenkatu on land.
- At some small canal bridges the terrain grid is higher than the measured deck, so the street climbs a little behind them.

## Over the open metro stations

`node tools/station-decks.js` adds the streets over the cuttings of Kontula and Myllypuro, which lie in streamed tiles. Axis and width come from the map, heights from the 2021 scan. The girder depth is estimated. Run it after `bake-decks.py`, which keeps its entries.

## Rebuild

`uv run bake-decks.py survey <cache directory>` downloads the scans and writes `deck-survey.json`. `uv run bake-decks.py ground` lowers the terrain below the decks. `uv run bake-decks.py` alone writes `public/decks.json`. Run `npm run bake`, `node bake-traffic.js`, `node bake-parking.js` and `node bake-cycling.js` afterwards. Check with `node --test tests/bridges.test.js`.
