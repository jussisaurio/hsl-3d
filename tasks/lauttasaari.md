# Walk down to the metro at Lauttasaari
status: review
priority: medium
area: station
branch: r8/koivusaari

Follows `tasks/ruoholahti.md`. The station had no hall. Now it has its platform and the way there from the main entrance B at its eastern end.

Done when: a visitor walks in by door B, down to the platform, boards, and comes up again, on a phone too. `node --test tests/lauttasaari-way.test.js tests/station-halls.test.js` passes.

## Sources

OpenStreetMap, Overpass API, state of 25 December 2026, 09:01 UTC, ODbL 1.0: outlines of the platform (ways 489587019, 559529290), escalators (489587018 in the east, 489587024 and 489587032 in the west), inclined lifts, corridors, entrances A and B (nodes 4169114696, 4709018766). The raw file is not in the repository.

Finnish Wikipedia, read on 26 December 2026: three escalators and two inclined lifts at each end, and the lamps under the ceiling are a work of art.

Pictures from Wikimedia Commons, fetched reduced on 26 December 2026 to look at. Nothing from them is in the app or the repository.

| Picture | Author | Licence | Taken |
| --- | --- | --- | --- |
| [Lauttasaari metro station western entrance (Mar 2017)](https://commons.wikimedia.org/wiki/File:Lauttasaari_metro_station_western_entrance_(Mar_2017).jpg) | Markus Säynevirta | CC BY-SA 4.0 | 2017-03-16 |
| [Lauttasaaren metroasema 2](https://commons.wikimedia.org/wiki/File:Lauttasaaren_metroasema_2.jpg) | kallerna | CC BY-SA 4.0 | 2020-04-16 |
| [Lauttasaari metro station (Helsinki, Finland) escalator hall Mar 19, 2024](https://commons.wikimedia.org/wiki/File:Lauttasaari_metro_station_(Helsinki,_Finland)_escalator_hall_Mar_19,_2024.jpg) | Lasse Keskinen | CC BY-SA 4.0 | 2024-03-19 |
| [Lauttasaari metro station (Helsinki, Finland) shopping centre (B) entrance Mar 19, 2024](https://commons.wikimedia.org/wiki/File:Lauttasaari_metro_station_(Helsinki,_Finland)_shopping_centre_(B)_entrance_Mar_19,_2024.jpg) | Lasse Keskinen | CC BY-SA 4.0 | 2024-03-19 |
| [Lauttasaari metro station (Helsinki, Finland) escalators Mar 19, 2024](https://commons.wikimedia.org/wiki/File:Lauttasaari_metro_station_(Helsinki,_Finland)_escalators_Mar_19,_2024.jpg) | Lasse Keskinen | CC BY-SA 4.0 | 2024-03-19 |
| [Escalators at Lauttasaari metro station on an evening in November 2024](https://commons.wikimedia.org/wiki/File:Escalators_at_Lauttasaari_metro_station_on_an_evening_in_November_2024.jpg) | JIP | CC BY-SA 4.0 | 2024-11-30 |
| [Platform area at Lauttasaari metro station on an evening in May 2025](https://commons.wikimedia.org/wiki/File:Platform_area_at_Lauttasaari_metro_station_on_an_evening_in_May_2025.jpg) | JIP | CC BY-SA 4.0 | 2025-05-29 |
| [Platform at Lauttasaari metro station empty of people on an evening in October 2022](https://commons.wikimedia.org/wiki/File:Platform_at_Lauttasaari_metro_station_empty_of_people_on_an_evening_in_October_2022.jpg) | JIP | CC BY-SA 4.0 | 2022-10-09 |
| [Entrance to Lauttasaari metro station on Gyldenintie in February 2025](https://commons.wikimedia.org/wiki/File:Entrance_to_Lauttasaari_metro_station_on_Gyldenintie_in_February_2025.jpg) | JIP | CC BY-SA 4.0 | 2025-02-02 |
| [Ticket hall at Lauttasaari metro station on an afternoon in February 2025](https://commons.wikimedia.org/wiki/File:Ticket_hall_at_Lauttasaari_metro_station_on_an_afternoon_in_February_2025.jpg) | JIP | CC BY-SA 4.0 | 2025-02-02 |

## Mapped, seen, estimated

- **Mapped:** length and place of the platform, both ends of the eastern escalators, door B.
- **Seen in the pictures:** black ceiling, a red and white band over both edges with a smooth grey lining above it, dark walls beyond the tracks, pale floor, concrete vault over the escalators, dark panels in the ticket hall.
- **Estimated:** the depth, see below, which escalator runs down, how wide everything is, materials, lamps and benches.
- **The depth:** no source gives one. At thirty degrees the mapped lengths put the platform about 25 m under the sea from both ends: 55 m of escalators below door B, 25 and 27 m below door A. Before, `bake-metro.js` had it 5 m higher by a general guess.

## Not built

- **The western end with entrance A.** There two flights follow each other, and the upper one runs askew to the platform. The kit lays flights only along it. The opening on the platform is shut with slats.
- The cloud of 700 lamps under the ceiling and the pictures in the shaft, which are works of art. Plain lamps hang in rows instead.
- The lifts, the equipment boxes on the platform, gates, ticket machines, screens, and the floors of the shopping centre.

## Tried in the app, 26 December 2026

- On foot in by B, down and along the platform by day and up again, wide screen and phone size.
- Boarded towards Kivenlahti and off at Koivusaari. In a train from Ruoholahti to Lauttasaari, off there and up to the street. The trains are made up for the test, the recording has none here.
- At most 59,212 triangles and 23 draws below ground at phone size, before the shaft moved, and 82,488 and 23 on the wide screen after it, counted in the context of the card. No time per picture was measured, and nobody has seen it on an iPhone or looked at it by night.

## What failed

- The frame of the opening on the platform flickered, see `tasks/koivusaari.md`.
- The platform was too dark at first, its lamps are stronger now.
- The shaft stood 35 cm in the tunnel of the southern track, whose rock showed beside the escalators. It lies 0.8 m further north now, 1.6 m from the mapped line, and a test keeps every shaft clear of the tunnels.
- The lower end of the shaft was very dark, see the last line of `tasks/koivusaari.md`.
