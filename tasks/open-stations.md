# Walk to the metro at every station in the open air
status: review
priority: high
area: rides
branch: r8/open-halls

Goal of the owner: the whole metro joined to the city on foot. `underground.md` and `underground` on the forum have the stations in the rock, this file has the ones in the open: Kalasatama, Kulosaari, Siilitie, Myllypuro, Kontula, Mellunmäki, Rastila and Vuosaari. Puotila lies in the rock.

Done when: at each of them a visitor walks from the street over the mapped entrances and stairs to the platform, waits among people, boards, rides, gets off at the next one and walks out, without a menu or a loading screen, in both directions. From the street at phone size at most 3 % more triangles, nothing of it in the opening script, and what is loaded goes again.

How it is built: one entry for each station in `domain/surface-stations.js`, drawn by `surface-platforms.js`. A station comes within 2.6 km and goes beyond 3.4 km. `surface-platforms.md` has what was learnt at the first two.

## State on 26 December

Kalasatama, Kulosaari and Siilitie are live. Myllypuro, Kontula and Mellunmäki are merged. Rastila and Vuosaari are merged, with the shoulder of the tracks in stone: it was olive and looked like a strip of grass. The halls of glass at all eight, Herttoniemi among them, are handed in on `r8/open-halls`.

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
| Rastila | 8.27 | 10.00 | 7.22 |
| Vuosaari | 9.85 | 10.82 | 8.80 |

## Siilitie

- **From the map:** the island platform (ways 560085513 and 35696431), the corridor behind it (201823445, 1255031414), three escalators (201823786, 1255031415, 1255031416), hall A with its outline and door, the foot paths under the bridge at 147 and 164 m.
- **From the scan:** platform 13.47 m, street 5.5 m, the roof over platform and tracks 19.6 m, hall A 10.2 m, its porch 8.1 m, and the roof over the escalators, which falls from 12.1 to 10.2 m between 168 and 172 m.
- **Our estimate:** where the escalators begin and end. On the map they are 11.9 m long, at 30 degrees that is a rise of 6.9 m, and the scan has 7.9 m. With that rise and the measured roof over them they reach from 161 to 175 m, five metres further west than mapped. Also the thickness of the roofs, whether the platform roof has walls (none are drawn), the walls of the corridor without windows, the columns, all materials, lamps and benches.
- **Not there:** the lift and with it entrance B, the closed stairs at the western end.
- **The land:** its grid has a point every 16 m, and the cutting on the north side is steeper. So the land lay over the rails, and they had been raised over it. `terrain-cuts.json` lowers the points beside the rails, the banks are flatter than the real ones for that.

## Myllypuro, Kontula, Mellunmäki

All three have the same plan at their eastern end: a hall on the street over the tracks, and a shaft with stairs or escalators down to the end of the island platform (`overTracks` in `domain/surface-stations.js`).

- **From the map:** platforms, halls with their doors, three escalators at Myllypuro, one at Kontula, 24 steps and an escalator at Mellunmäki, the streets over the tracks.
- **From the scan:** track beds, the height of the streets (27.95, 35.75 and 24.55 m), all roofs with their outlines (28.95, 42.8 and 29.0 m), and the two street bridges at 30.1 to 30.5 and 35.2 to 36.3 m.
- **The platform is not in the scan** at these three, a roof hides it. It is the bed plus 1.24 m, the mean of the others.
- **Our estimate:** stairs and escalators at 30 degrees, shorter than mapped, where the map draws the level parts with them; the shafts, the walls, columns, lamps and materials; lamps hung lower than the high roofs of Kontula and Mellunmäki; the girders of the two bridges (0.9 and 0.8 m).
- **Not there:** entrance B of Myllypuro (a building site on the map), at Kontula entrances A, C and D with their stairs and escalator, at Mellunmäki entrance A and its way under the tracks. All lifts.
- **Streets over the cutting:** with the land lowered to the tracks, the main road at Kontula ran down onto the platform. `tools/station-decks.js` puts both streets into `public/decks.json`. Streamed tiles did not ask for bridges at all until now (`tile.worker.js`).
- **Weak at Mellunmäki:** the land climbs over the last 7 m of track beside the platform, where no train stops. Otherwise the hall would stand over a pit: the grid has a point every 16 m.

## Rastila and Vuosaari

- **From the map:** platforms, the way up at the eastern ends: 35 steps at Rastila (entrance C), 26 steps and two escalators at Vuosaari. Their mapped lengths fit the measured heights, so nothing is stretched here.
- **From the scan:** platforms (8.27 and 9.85 m), beds, the streets over the tracks (12.6 and 13.8 m, 14.1 m), the platform roof of Rastila at 13.9 m, its hall between the tracks (6.8 m wide, 19.3 m at the ridge), the hall of Vuosaari over the tracks (14.3 m, 30 m long).
- **Vuosaari's halves lie apart:** the northern one from 0 to 130.6 m, the southern one from 45.8 to 176.6 (`starts` and `wing` in `domain/surface-stations.js`).
- **Our estimate:** the glass roof of Vuosaari has a ridge at 18.2 m and edges at 13.6, drawn flat at 14.8. The door of its hall stands where the mapped corridor ends on the street in the east. Width of the stairs, walls, columns, lamps, materials, girders of the three decks (0.8 m). In the east of Vuosaari the land is drawn solid up to the street: the tracks go on below it, but trains here do not.
- **Not there:** entrances A and B of Rastila with their two halls, C of Vuosaari and the way out at the side of its hall (B), its square in the west at 14.2 m. The ways up to C are a closed house. No lifts.

## The halls: glass, steel, running escalators

The halls were closed grey boxes. Each has the parts and colours of its photographs now: `look`, `glazed` and `belts` in `domain/surface-stations.js`, drawn by the kit in `presentation/surface-halls.js` (panes with frames, doors, roof, canopy, name band, lamps, escalators).

- **Photographs, only to look at, not in the repository:** Wikimedia Commons, fetched on 26 December 2026, 98 pictures. By Lasse Keskinen (CC BY-SA 4.0, those of 2026 CC BY 4.0), JIP (CC BY-SA 4.0), Otto Karikoski, Esa Piironen, OtsoTA, jampe, junafani, Vihermarja, Safa Hovinen, Josutus, EliasRa, Pullaharakka, Powerresethdd (CC BY or CC BY-SA), Mika Lappalainen, Sakari Kiuru and Jan Alanco (CC BY 4.0, some from Helsinki City Museum), Skorpion87 (public domain), Gálaniitoluodda (CC0), Sadenäyttely and Fravii.

| Station | From the photographs | Our estimate or left out |
|---|---|---|
| Kulosaari | dark steel, high front of glass with band and letter A, long panes over a base of grey concrete, two escalators side by side | which one runs up, height of the panes, a front as wide as the mapped hall |
| Herttoniemi | pale green steel, clear panes above and beside the doors, dark mesh before the rest, flat roof | where the mesh ends. No letters, no roofs of the bus stops |
| Siilitie | dark steel and glass on all sides, ceiling of wood, band with letter A, three escalators | two run up and one down. No M over the porch, no gabions, no slats at the platform |
| Myllypuro | high rim of pale concrete over dark panes, band with letter A, three escalators between panes | the rim is straight, the real one is round. No green light at the escalators |
| Kontula | pale concrete roof on columns, doors of glass behind them, a pair of escalators | the front lies 3 m behind the edge of the roof. Places of the columns |
| Mellunmäki | concrete frame round dark blue panels with pale lines, glass doors between them | the real lines run in an irregular pattern, ours are a grid. The one escalator runs up |
| Rastila | blue steel, arched roof with a grey edge, panes on all sides, band over the whole front with letter C | rise of the arch, number of panes |
| Vuosaari | white steel, glass gable and roof, lattice canopy, band | the canopy hangs, the real one stands on columns. Which escalator runs up |

- **Letters** of the entrances stand on the band only where a photograph shows them and the map does not say otherwise. At Vuosaari and Kontula they contradict each other, so there is none.
- **No advertisements, shops or kiosks,** although the photographs are full of them.
- **How it is drawn:** within 80 m of a hall its panes are one transparent mesh, at most two large panes for each wall, and one sees lamps, people and escalators behind them. Further away the panes are solid with a lit room drawn on them. People are seen through a pane up to 30 m away, drawn as from three times as far, because the glass takes detail away.
- **Herttoniemi** is a house of the map with the rooms of `domain/short-ways.js` in it. Its glass is a skin 0.1 m before the walls (`herttoniemi()`), and one cannot look in. The small western house of entrance C stays plain.
- **The land** reaches up to 1.8 m into the halls of Kulosaari, Siilitie and Mellunmäki, because its grid has a point every 16 m. Whoever looks in from outside sees the floor laid over it (`drape`), so at Kulosaari the floor seems to rise behind the front. Inside everything is level.
- **Riders:** a third of the people of a station take the escalators where two or more run, the others stay on the platform.

**Cost at the door, phone size, by day** (all triangles of the picture; the station's own: platform, room, steel, panes, lamps, escalators):

| | Whole picture | Its own | Grey hall before |
|---|---|---|---|
| Kulosaari | 239,000 | 3,200 | 253,000 |
| Siilitie | 259,000 | 4,300 | 253,000 |
| Myllypuro | 93,000 | 4,000 | 84,000 |
| Kontula | 103,000 | 2,900 | 95,000 |
| Mellunmäki | 235,000 | 2,100 | 233,000 |
| Rastila | 232,000 | 2,200 | 230,000 |
| Vuosaari | 233,000 | 2,800 | 230,000 |

- **Not met:** the limit was 230,000 at the door. Rastila and Vuosaari lie 1 % over it, which the lead accepted. Myllypuro and Kontula rise by 11 and 8 %, more than the 3 % of this file, from a low count. The grey halls were counted on 2585ec2d, so other work since then is in the difference. The first version had 245,000: figures behind glass were drawn in full, and every bar had its hidden ends. The people in front of Siilitie and Kulosaari, now seen in the hall, are up to 20,000 triangles of the picture there.
- **Not taken:** milliseconds, a real phone, Herttoniemi at phone size (on a computer 3,000 triangles more than the house before).
- **What failed on the way:** the panes of Kulosaari and Siilitie stayed solid at the door, because "near" was measured from the middle of the platform. Half of Myllypuro's band flickered into its backing at 5 mm, it has 3 cm now. The invented wooden house stuck out of the first front of Herttoniemi, its outline is not square.
- **The stair of Mellunmäki** was 0.5 m longer for the level steps of the escalator beside it. Then feet slid by 2.3 cm on it, so it is 7.1 m long.
- **Still wrong:** a few dark spots on the floor at Myllypuro, seen from outside, where the land comes through. The M cubes and posts before the entrances are not there.
- **Seen by the lead, not built:** the halls glow little at night (Rastila), and the ground before Kulosaari, Rastila and Vuosaari is a bare grey surface.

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

Tried in the app with a made-up train, walked in, boarded, rode, got off at the height of the platform and walked out: Kalasatama to Kulosaari and back, Kulosaari to Siilitie and back, Kalasatama to Siilitie, and Kulosaari to Siilitie at night. Each once, 0 wrong floors inside. Later the same way by day, 0 wrong floors: Myllypuro to Kontula, Kontula to Mellunmäki, Rastila to Vuosaari and Vuosaari to Rastila, each there and back.

Myllypuro, Kontula and Mellunmäki, read from `HSL_GL.counts`, phone size, by day, one visit each, traffic included. The eye also stands higher than before, on the corrected land:

| View | Without | With the station | Before the platform was left out |
| --- | --- | --- | --- |
| Myllypuro, door | 66k, 77k | 66k | 84k |
| Kontula, door | 125k | 148k | 148k, 155k |
| Mellunmäki, door | 265k | 267k | 281k |
| Kontula, on the bridge | 117k | 126k | 125k |

Rastila and Vuosaari, the same way. Without the station there is no street over the tracks, so the eye stood 6 m lower there and the two columns show different pictures:

| View | Without | With the station |
| --- | --- | --- |
| Rastila, door | 229k | 230k |
| Vuosaari, door | 228k | 230k |

In front of a door the hall hides the platform, so its people and benches are left out there (`behindHall` in `domain/surface-stations.js`). On the bridge at Kontula one sees them, and at the door there the eye stood 18 cm past the corner of the hall, where one looks along its wall to the platform. Over the 3 % agreed: Kontula, 20,000 of its 23,000 are people. Mellunmäki is over 231,000, the number asked for, but was so without the station: trees and houses.

## What failed

- A street on a bridge right in front of a hall: its railing stood across the door of Rastila, and a test walker went through it. `door` in `tools/station-decks.js` leaves it out, a test looks at every such door.
- Waiting at Vuosaari where one got off: the train back stops 45 m further west, because the halves lie apart.
- Raising the land for a street over the tracks with the entry for a hall: the tool then left the track bed out and the land swung down to 2 m. A street that crosses on a bridge raises only its ends.
- A bank of earth in front of the hall that begins where the hall ends: the grid drew it down to the tracks, and the doors of Kontula and Mellunmäki hung in the air. It has to begin a grid step before the hall.
- Track that the map calls covered was a tunnel for whoever rides, with walls outside the windows, also at Myllypuro and Kontula where the real roof now stands. Numbers did not show it, the picture from the seat did. Within 180 m of a built station covered track is now open.
- Explaining the bare slope at Siilitie by coarse cells of a photograph: there are none for streamed tiles.

- Walking in before the station had been built: on a busy machine a test walker went into the hill at Kulosaari. The station needs to stand first, a visitor who opens the page right at the door can meet the same for a moment.
- The first explanation for 9,000 more triangles at Siilitie, people on the platform: a count object by object showed passing traffic.

- Rails at the height of our ground: 2.3 m too high at Siilitie. No escalator of the mapped length reaches a platform there.
- A test that jumped to a time before the start of the recording. It begins 60 s after its first row, and only goes forward from the last jump.
