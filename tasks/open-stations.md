# Walk to the metro at every station in the open air
status: active
priority: high
area: rides
branch: r8/open-stations

Goal of the owner: the whole metro joined to the city on foot. `underground.md` and `underground` on the forum have the stations in the rock, this file has the ones in the open: Kalasatama, Kulosaari, Siilitie, Myllypuro, Kontula, Mellunmäki, Rastila and Vuosaari. Puotila lies in the rock.

Done when: at each of them a visitor walks from the street over the mapped entrances and stairs to the platform, waits among people, boards, rides, gets off at the next one and walks out, without a menu or a loading screen, in both directions. From the street at phone size at most 3 % more triangles, nothing of it in the opening script, and what is loaded goes again.

How it is built: one entry for each station in `domain/surface-stations.js`, drawn by `surface-platforms.js`. A station comes within 2.6 km and goes beyond 3.4 km. `surface-platforms.md` has what was learnt at the first two.

## Known, and where from

- **Entrances, stairs, escalators, lifts, platforms, corridors, step counts:** OpenStreetMap, extracts of 25 December 2026, ODbL.
- **Heights of platforms, track beds, roofs and streets from Siilitie on:** laser scan of the City of Helsinki of 2021 ([data](https://hri.fi/data/en_GB/dataset/helsingin-laserkeilausaineistot), CC BY 4.0, N2000), fetched on 26 December 2026. Raw files are not in the repository. `domain/station-ground.json` keeps the beds, `tools/bake-station-ground.py` makes them.
- **Houses near the stations:** the streamed map (OpenFreeMap, OpenStreetMap data). Its shapes of a station itself are left out, see `ofStations` in `domain/monuments.js`.

Platforms lie 1.22 to 1.27 m over the bed in the scan. With rails 0.18 m over the bed that is the 1.05 m we had assumed.

| Station | Platform, scan | Rails before | Rails now |
| --- | --- | --- | --- |
| Siilitie | 13.47 | 14.71 | 12.42 |
| Rastila | 8.27 | 10.00 | |
| Vuosaari | 9.85 | 10.82 | |

## Siilitie

- **From the map:** the island platform (ways 560085513 and 35696431), the corridor behind it (201823445, 1255031414), three escalators (201823786, 1255031415, 1255031416), hall A with its outline and door, the foot paths under the bridge at 147 and 164 m.
- **From the scan:** platform 13.47 m, street 5.5 m, the roof over platform and tracks 19.6 m, hall A 10.2 m, its porch 8.1 m, and the roof over the escalators, which falls from 12.1 to 10.2 m between 168 and 172 m.
- **Our estimate:** where the escalators begin and end. On the map they are 11.9 m long, at 30 degrees that is a rise of 6.9 m, and the scan has 7.9 m. With that rise and the measured roof over them they reach from 161 to 175 m, five metres further west than mapped. Also the thickness of the roofs, whether the platform roof has walls (none are drawn), the walls of the corridor without windows, the columns, all materials, lamps and benches.
- **Not there:** the lift and with it entrance B, the closed stairs at the western end, moving steps. One walks on the escalators.
- **The land:** its grid has a point every 16 m, and the cutting on the north side is steeper. So the land lay over the rails, and they had been raised over it. `terrain-cuts.json` lowers the points beside the rails, the banks are flatter than the real ones for that.

## Cost

Phone size (402 x 714), from the street, by day. Counted object by object at the crossing in front of Siilitie's door, the station draws 668 triangles, 0.3 % of the 209,000 there. Its generic slab went away for that. Single visits differ by up to 9,000, because trains, cars and people pass:

| View | Without | With the stations |
| --- | --- | --- |
| Siilitie, crossing in front of the door | 938k, 950k | 947k, 947k |
| Siilitie, across the street | 901k | 908k |
| Kulosaari, street door | 2,686k | 2,687k |
| Kalasatama, street door | 1,199k | 1,194k |

These numbers are from after the merge with r8/christmas on 26 December, where the counter gives 742,000 triangles for the trees alone at Siilitie. Before that merge it gave 209k and 218k for the first row. Whether the card draws them all is not checked here.

On the platform itself, at 1200 x 750 and before that merge, a train with people and benches came to 318k triangles in 83 draws at Siilitie, 708k in 199 at Kalasatama and 612k in 157 at Kulosaari.

For an eye lower than the platform, people and benches come within 100 m of its middle instead of 260. That was meant to save what one cannot see from the street. No saving is shown for it.

Tried in the app with a made-up train, walked in, boarded, rode, got off at the height of the platform and walked out: Kalasatama to Kulosaari and back, Kulosaari to Siilitie and back, Kalasatama to Siilitie, and Kulosaari to Siilitie at night. Each once, 0 wrong floors inside.

## What failed

- Walking in before the station had been built: on a busy machine a test walker went into the hill at Kulosaari. The station needs to stand first, a visitor who opens the page right at the door can meet the same for a moment.
- The first explanation for 9,000 more triangles at Siilitie, people on the platform: a count object by object showed passing traffic.

- Rails at the height of our ground: 2.3 m too high at Siilitie. No escalator of the mapped length reaches a platform there.
- A test that jumped to a time before the start of the recording. It begins 60 s after its first row, and only goes forward from the last jump.
