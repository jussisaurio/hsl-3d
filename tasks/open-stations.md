# Walk to the metro at every station in the open air
status: active
priority: high
area: rides
branch: r8/open-myllypuro

Goal of the owner: the whole metro joined to the city on foot. `underground.md` and `underground` on the forum have the stations in the rock, this file has the ones in the open: Kalasatama, Kulosaari, Siilitie, Myllypuro, Kontula, Mellunmäki, Rastila and Vuosaari. Puotila lies in the rock.

Done when: at each of them a visitor walks from the street over the mapped entrances and stairs to the platform, waits among people, boards, rides, gets off at the next one and walks out, without a menu or a loading screen, in both directions. From the street at phone size at most 3 % more triangles, nothing of it in the opening script, and what is loaded goes again.

How it is built: one entry for each station in `domain/surface-stations.js`, drawn by `surface-platforms.js`. A station comes within 2.6 km and goes beyond 3.4 km. `surface-platforms.md` has what was learnt at the first two.

## State on 26 December, paused

Kalasatama, Kulosaari and Siilitie are live. Myllypuro, Kontula and Mellunmäki are on `r8/open-myllypuro`, merged with r8/christmas, **not handed in**.

- Seen in the app by day: Myllypuro to Kontula and back with bridges, new ground and the open view from the seat, 0 bad places, off the train within 2 cm of the platform. Kontula to Mellunmäki and back only before Mellunmäki's street was raised to its hall.
- Not seen in the app: the platform left out behind the hall (`behindHall`), and the name and lamp over the doors as part of the shell. Tests of the stations and the metro line pass (19), the related tests of the hand-in have not run.
- Triangles at phone size in front of the doors, `HSL_GL.counts`, one visit each, before that change: Myllypuro 66k and 77k without, 84k with. Kontula 125k without, 148k and 155k with. Mellunmäki 265k without, 281k with. That is over the 3 % agreed. A station is 2,700 to 3,700 of it, most of the rest is people. The eye also stands higher than before, on the corrected land.

Next:

1. Count again at the three doors and on the bridge at Kontula. On the bridge one sees the people, 117k without and 125k with.
2. Ride Kontula to Mellunmäki and back, look at the view from the seat and at the doors by night.
3. Merge r8/christmas, `node tools/hand-in.js`. Say in it that `tests/bridges.test.js` allows 102,000 triangles instead of 100,000 (the two bridges are 1,464), and that the shader table has to be made anew, because the text of `paint()` changed.
4. Rastila and Vuosaari: heights are in the table below, `roofs` for Vuosaari in `bake-metro.js` goes when it is built.

## Known, and where from

- **Entrances, stairs, escalators, lifts, platforms, corridors, step counts:** OpenStreetMap, extracts of 25 December 2026, ODbL.
- **Heights of platforms, track beds, roofs and streets from Siilitie on:** laser scan of the City of Helsinki of 2021 ([data](https://hri.fi/data/en_GB/dataset/helsingin-laserkeilausaineistot), CC BY 4.0, N2000), fetched on 26 December 2026. Raw files are not in the repository. `domain/station-ground.json` keeps the beds, `tools/bake-station-ground.py` makes them.
- **Houses near the stations:** the streamed map (OpenFreeMap, OpenStreetMap data). Its shapes of a station itself are left out, see `ofStations` in `domain/monuments.js`.

Platforms lie 1.22 to 1.27 m over the bed in the scan. With rails 0.18 m over the bed that is the 1.05 m we had assumed.

| Station | Platform, scan | Rails before | Rails now |
| --- | --- | --- | --- |
| Siilitie | 13.47 | 14.71 | 12.42 |
| Myllypuro | 24.30 | 25.78 | 23.25 |
| Kontula | 31.48 | 32.16 | 30.43 |
| Mellunmäki | 20.57 | 26.07 | 19.52 |
| Rastila | 8.27 | 10.00 | |
| Vuosaari | 9.85 | 10.82 | |

## Siilitie

- **From the map:** the island platform (ways 560085513 and 35696431), the corridor behind it (201823445, 1255031414), three escalators (201823786, 1255031415, 1255031416), hall A with its outline and door, the foot paths under the bridge at 147 and 164 m.
- **From the scan:** platform 13.47 m, street 5.5 m, the roof over platform and tracks 19.6 m, hall A 10.2 m, its porch 8.1 m, and the roof over the escalators, which falls from 12.1 to 10.2 m between 168 and 172 m.
- **Our estimate:** where the escalators begin and end. On the map they are 11.9 m long, at 30 degrees that is a rise of 6.9 m, and the scan has 7.9 m. With that rise and the measured roof over them they reach from 161 to 175 m, five metres further west than mapped. Also the thickness of the roofs, whether the platform roof has walls (none are drawn), the walls of the corridor without windows, the columns, all materials, lamps and benches.
- **Not there:** the lift and with it entrance B, the closed stairs at the western end, moving steps. One walks on the escalators.
- **The land:** its grid has a point every 16 m, and the cutting on the north side is steeper. So the land lay over the rails, and they had been raised over it. `terrain-cuts.json` lowers the points beside the rails, the banks are flatter than the real ones for that.

## Myllypuro, Kontula, Mellunmäki

All three have the same plan at their eastern end: a hall on the street over the tracks, and a shaft with stairs or escalators down to the end of the island platform (`overTracks` in `domain/surface-stations.js`).

- **From the map:** platforms, halls with their doors, three escalators at Myllypuro, one at Kontula, 24 steps and an escalator at Mellunmäki, the streets over the tracks.
- **From the scan:** track beds, the height of the streets (27.95, 35.75 and 24.55 m), all roofs with their outlines (28.95, 42.8 and 29.0 m), and the two street bridges at 30.1 to 30.5 and 35.2 to 36.3 m.
- **The platform is not in the scan** at these three, a roof hides it. It is the bed plus 1.24 m, the mean of the others.
- **Our estimate:** stairs and escalators at 30 degrees, shorter than mapped, where the map draws the level parts with them; the shafts, the walls, columns, lamps and materials; lamps hung lower than the high roofs of Kontula and Mellunmäki; the girders of the two bridges (0.9 and 0.8 m).
- **Not there:** entrance B of Myllypuro (a building site on the map), at Kontula entrances A, C and D with their stairs and escalator, at Mellunmäki entrance A and its way under the tracks. All lifts. Moving steps.
- **Streets over the cutting:** with the land lowered to the tracks, the main road at Kontula ran down onto the platform. `tools/station-decks.js` puts both streets into `public/decks.json`. Streamed tiles did not ask for bridges at all until now (`tile.worker.js`).
- **Weak at Mellunmäki:** the land climbs over the last 7 m of track beside the platform, where no train stops. Otherwise the hall would stand over a pit: the grid has a point every 16 m.

## Lamps over the doors

An estimate at every open station: one lamp of 2.2 m above the name over each door on the street. It lights the wall, not the pavement, which belongs to the tile.

## The ground around Siilitie, Myllypuro and Kontula

These tiles (9331-4739, 9333-4737, 9333-4736) come from the streamed map. Where that is silent the page guessed. Now `bake-plots.js` reads them (`groundTiles` in `domain/plots.js`): HSY's land cover of 2024 and the city's photographs of 2025, both CC BY 4.0, fetched on 26 December 2026, 255 MB, not in the repository. 25 to 42 KB for each tile, fetched with it.

- **Siilitie:** the bare slope beside the platform is rock on the map, and looks like it in the photograph. It stays.
- **Myllypuro:** the land cover calls the banks sealed. The photograph shows rough stone with stripes of low plants. Their two outlines are drawn by hand in `plots/9333-4737.json`, the colour of the photograph tells stone from plants. The plants are dark red there and drawn as lawn, the stone is drawn as gravel.
- **Not done:** cars, trees and hedges of these tiles, and the ground at Mellunmäki, Rastila and Vuosaari.

## Cost

Phone size (402 x 714), from the street, by day. Counted object by object at the crossing in front of Siilitie's door, the station draws 668 triangles, 0.3 % of the 209,000 there. Its generic slab went away for that. Single visits differ by up to 9,000, because trains, cars and people pass:

| View | Without | With the stations |
| --- | --- | --- |
| Siilitie, crossing in front of the door | 938k, 950k | 947k, 947k |
| Siilitie, across the street | 901k | 908k |
| Kulosaari, street door | 2,686k | 2,687k |
| Kalasatama, street door | 1,199k | 1,194k |

These numbers are too high: they come from `renderer.info`, which counts 742,000 triangles for the trees alone. `HSL_GL.counts` is the one to read. Before that merge the first row was 209k and 218k.

On the platform itself, at 1200 x 750 and before that merge, a train with people and benches came to 318k triangles in 83 draws at Siilitie, 708k in 199 at Kalasatama and 612k in 157 at Kulosaari.

For an eye lower than the platform, people and benches come within 100 m of its middle instead of 260. That was meant to save what one cannot see from the street. No saving is shown for it.

Tried in the app with a made-up train, walked in, boarded, rode, got off at the height of the platform and walked out: Kalasatama to Kulosaari and back, Kulosaari to Siilitie and back, Kalasatama to Siilitie, and Kulosaari to Siilitie at night. Each once, 0 wrong floors inside.

## What failed

- A bank of earth in front of the hall that begins where the hall ends: the grid drew it down to the tracks, and the doors of Kontula and Mellunmäki hung in the air. It has to begin a grid step before the hall.
- Track that the map calls covered was a tunnel for whoever rides, with walls outside the windows, also at Myllypuro and Kontula where the real roof now stands. Numbers did not show it, the picture from the seat did. Within 180 m of a built station covered track is now open.
- Explaining the bare slope at Siilitie by coarse cells of a photograph: there are none for streamed tiles.

- Walking in before the station had been built: on a busy machine a test walker went into the hill at Kulosaari. The station needs to stand first, a visitor who opens the page right at the door can meet the same for a moment.
- The first explanation for 9,000 more triangles at Siilitie, people on the platform: a count object by object showed passing traffic.

- Rails at the height of our ground: 2.3 m too high at Siilitie. No escalator of the mapped length reaches a platform there.
- A test that jumped to a time before the start of the recording. It begins 60 s after its first row, and only goes forward from the last jump.
