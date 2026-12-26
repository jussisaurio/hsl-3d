# Walk down to the metro at Puotila
status: review
priority: medium
area: station
branch: r8/puotila

Follows `tasks/koivusaari.md`. The metro stopped at Puotila in the dark: no platform, no way in. Now both houses in the street open, and stairs and an escalator lead down to the platform.

Done when: a visitor walks in by either door, down to the platform, boards, and comes up again, on a phone too. `node --test tests/puotila-way.test.js tests/station-halls.test.js` passes.

## Sources

OpenStreetMap, Overpass API, state of 25 December 2026, 09:01 UTC, ODbL 1.0: outlines of the platform (ways 35738986, 560507852), entrances A and B (nodes 559697857, 418035072), an escalator up and stairs in the east (ways 515794556, 515794558), stairs in the west (35738987), two lifts (nodes 3215374588, 3215374589). The houses over the entrances are those of the map tiles that the app draws anyway. The raw file is not in the repository.

Finnish Wikipedia, read on 26 December 2026: a station in a covered cutting, two escalators, two lifts, two entrances on both sides of Itäväylä.

Pictures from Wikimedia Commons, fetched reduced on 26 December 2026 to look at. Nothing from them is in the app or the repository.

| Picture | Author | Licence | Taken |
| --- | --- | --- | --- |
| [Puotilan metroasema](https://commons.wikimedia.org/wiki/File:Puotilan_metroasema.jpg) | Skorpion87 (assumed there) | Public domain | 20 September 2005 |
| [Puotila metro station-3](https://commons.wikimedia.org/wiki/File:Puotila_metro_station-3.JPG) | ElmA | CC BY-SA 3.0 | 2011-10-08 |
| [Puotila metro station-4](https://commons.wikimedia.org/wiki/File:Puotila_metro_station-4.JPG) | ElmA | CC BY-SA 3.0 | 2011-10-08 |
| [Entrance to Puotila metro station in Helsinki, Finland, 2001](https://commons.wikimedia.org/wiki/File:Entrance_to_Puotila_metro_station_in_Helsinki,_Finland,_2001.jpg) | Sakari Kiuru | CC BY 4.0 | 19 November 2001 |
| [Puotila metro station escalators April 2022](https://commons.wikimedia.org/wiki/File:Puotila_metro_station_escalators_April_2022.jpg) | Lasse Keskinen | CC BY-SA 4.0 | 2022-04-20 |
| [Puotila metro station April 2022](https://commons.wikimedia.org/wiki/File:Puotila_metro_station_April_2022.jpg) | Lasse Keskinen | CC BY-SA 4.0 | 2022-04-20 |
| [Puotila metro station entrance April 2022](https://commons.wikimedia.org/wiki/File:Puotila_metro_station_entrance_April_2022.jpg) | Lasse Keskinen | CC BY-SA 4.0 | 2022-04-20 |
| [Puotila metro station (Helsinki) western entrance April 2023](https://commons.wikimedia.org/wiki/File:Puotila_metro_station_(Helsinki)_western_entrance_April_2023.jpg) | Lasse Keskinen | CC BY-SA 4.0 | 2023-04-18 |
| [Puotila metro station (Helsinki) upper level April 2023](https://commons.wikimedia.org/wiki/File:Puotila_metro_station_(Helsinki)_upper_level_April_2023.jpg) | Lasse Keskinen | CC BY-SA 4.0 | 2023-04-18 |
| [Puotila metro station (Helsinki) eastern entrance April 2023](https://commons.wikimedia.org/wiki/File:Puotila_metro_station_(Helsinki)_eastern_entrance_April_2023.jpg) | Lasse Keskinen | CC BY-SA 4.0 | 2023-04-18 |
| [Puotila metro station platform level (Helsinki, Finland) Feb 11, 2026](https://commons.wikimedia.org/wiki/File:Puotila_metro_station_platform_level_(Helsinki,_Finland)_Feb_11,_2026.jpg) | Lasse Keskinen | CC BY 4.0 | 2026-02-11 |
| [Platform area at Puotila metro station on an evening in August 2024](https://commons.wikimedia.org/wiki/File:Platform_area_at_Puotila_metro_station_on_an_evening_in_August_2024.jpg) | JIP | CC BY-SA 4.0 | 2024-08-25 |

## Estimated by us

- The platform lies at 1.9 m. The eastern escalator is mapped 7.9 m long, which would put it at 2.4 m, but then the ceiling comes within a few centimetres of the lowest ground over it (5.7 m). The street at the doors is at 6.9 and 7.7 m on our terrain. `bake-metro.js` had -4 m, a guess.
- The second escalator is the western one and runs up. The map has only the first.
- One row of 15 columns, 9 m apart. Pictures show one row, nobody gives a number.
- All widths, materials, lamps, and who walks there.

## Not built

The lifts, the band of windows under the roofs of both houses, the slanted glass beside the northern track, the 27 pictures on the walls (a work of art, protected), kiosks and machines.

## Checked

- On foot in by A, through the station and out by B, and the other way round, wide screen and phone size, by day. At night only down from A to the platform.
- Boarded towards Vuosaari and off at Rastila. In a train towards Kivenlahti to Puotila, off there and up to the street by B. The trains are made up for the test, the recording has none here.
- At most 44,656 triangles and 24 draws below ground at phone size, 78,633 and 23 on the wide screen, counted in the context of the card. No time per picture was measured, and nobody has seen it on an iPhone.
- The rails changed within half a kilometre of the station, nowhere steeper than before (4.1 %).

## What failed

- **A black sheet hung in both openings between the platform and the stairs.** One could walk through it, so the tests of the way passed. The low hall took "no siding" and "no tunnel" for the same thing. A test now looks through every opening of every deep station.
