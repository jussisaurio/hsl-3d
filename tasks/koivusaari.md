# Walk down to the metro at Koivusaari
status: review
priority: medium
area: station
branch: r8/koivusaari

Follows `tasks/ruoholahti.md`. The station under the sea had no hall. Now it has its platform and the way there from entrance A.

Done when: a visitor walks in by the door, down to the platform, boards, and comes up again, on a phone too. `node --test tests/koivusaari-way.test.js tests/station-halls.test.js` passes.

## Sources

OpenStreetMap, Overpass API, state of 25 December 2026, 09:01 UTC, ODbL 1.0: outlines of the platform (ways 489577759, 559493965), escalators (489577771), inclined lifts (489577772, 489577773), the way from the door (489577770), entrance A (node 4107592801). The raw file is not in the repository.

Finnish Wikipedia, read on 26 December 2026: three escalators, 76.2 m long with a rise of 33.5 m. Lit elements in waves over the tracks, a floor of white polished concrete.

Pictures from Wikimedia Commons, fetched reduced on 26 December 2026 to look at. Nothing from them is in the app or the repository.

| Picture | Author | Licence | Taken |
| --- | --- | --- | --- |
| [Escalators at Koivusaari metro station](https://commons.wikimedia.org/wiki/File:Escalators_at_Koivusaari_metro_station.jpg) | JIP | CC BY-SA 4.0 | 2022-08-07 |
| [Koivusaari metro station (Helsinki, Finland) elevator corridor Mar 19, 2024](https://commons.wikimedia.org/wiki/File:Koivusaari_metro_station_(Helsinki,_Finland)_elevator_corridor_Mar_19,_2024.jpg) | Lasse Keskinen | CC BY-SA 4.0 | 2024-03-19 |
| [Koivusaari metro station (Helsinki, Finland) ticket hall Mar 19, 2024](https://commons.wikimedia.org/wiki/File:Koivusaari_metro_station_(Helsinki,_Finland)_ticket_hall_Mar_19,_2024.jpg) | Lasse Keskinen | CC BY-SA 4.0 | 2024-03-19 |
| [Koivusaari metro station (Helsinki, Finland) outside Mar 19, 2024](https://commons.wikimedia.org/wiki/File:Koivusaari_metro_station_(Helsinki,_Finland)_outside_Mar_19,_2024.jpg) | Lasse Keskinen | CC BY-SA 4.0 | 2024-03-19 |
| [View towards exit doors from platform area at Koivusaari metro station on an evening in May 2025](https://commons.wikimedia.org/wiki/File:View_towards_exit_doors_from_platform_area_at_Koivusaari_metro_station_on_an_evening_in_May_2025.jpg) | JIP | CC BY-SA 4.0 | 2025-05-04 |
| [Interior of second floor at Koivusaari metro station in November 2024](https://commons.wikimedia.org/wiki/File:Interior_of_second_floor_at_Koivusaari_metro_station_in_November_2024.jpg) | JIP | CC BY-SA 4.0 | 2024-11-10 |
| [Platform area at Koivusaari metro station on an evening in December 2025](https://commons.wikimedia.org/wiki/File:Platform_area_at_Koivusaari_metro_station_on_an_evening_in_December_2025.jpg) | JIP | CC BY-SA 4.0 | 2025-12-12 |
| [View towards end of platform area at Koivusaari metro station on a late evening in November 2025](https://commons.wikimedia.org/wiki/File:View_towards_end_of_platform_area_at_Koivusaari_metro_station_on_a_late_evening_in_November_2025.jpg) | JIP | CC BY-SA 4.0 | 2025-11-23 |
| [Interior of Koivusaari metro station on an evening in December 2025](https://commons.wikimedia.org/wiki/File:Interior_of_Koivusaari_metro_station_on_an_evening_in_December_2025.jpg) | JIP | CC BY-SA 4.0 | 2025-12-12 |

## Mapped, seen, estimated

- **Mapped:** length and place of the platform, where the escalators begin at the top, and the door.
- **Published:** the rise of the escalators. The platform lies 33.5 m under the floor of the ticket hall.
- **Seen in the pictures:** black ceiling, a red and white band over both edges with blue lit ribs above it, dark walls beyond the tracks, pale floor, concrete walls beside the escalators, round columns in the ticket hall.
- **Estimated:** which escalator runs down, how wide everything is, materials, lamps, benches, and the house round the foot of the escalators.

## What does not fit together

- The escalators are mapped 41 m long. A rise of 33.5 m needs 58 m at thirty degrees, and the published length of 76 m says the same. Ours begin at the mapped top and reach 18 m into the hall, where they end in a house that the map does not have.
- They lie 4 m south of the mapped line, in the middle of the platform. At the mapped place no room would be left to walk past them.
- Door A stands 1.4 m west of its mapped point, which is a corner of our house.

## Not built

- The inclined lifts, the glass front of the building, its stairs and its upper floor with the second door.
- The equipment boxes on the platform, gates, ticket machines and screens.

## Tried in the app, 26 December 2026

- On foot in by A, down, along the platform and up again, by day, wide screen and phone size.
- Boarded towards Vuosaari and off at Lauttasaari. In a train towards Kivenlahti to Koivusaari, off there and up to the street. The trains are made up for the test, the recording has none here.
- At most 54,530 triangles and 28 draws below ground at phone size, 84,822 and 26 on the wide screen, counted in the context of the card, before the last change to the opening. No time per picture was measured, and nobody has seen it on an iPhone or looked at it by night.

## What failed

- The vault of the shaft ended 1 cm behind the wall of the ticket hall. A test found the slit.
- **The hall and the way lay on each other** in the frame of the opening on the platform, 16 cm deep, and flickered. No test saw it, because each model was only checked by itself. It was the same at Kamppi and Ruoholahti. Every way now begins behind that frame, and `tests/deep-way-checks.js` lays both on each other.
- The escalators stood almost black against the platform. In the photographs their sides are pale steel. `steel` of a shaft now strengthens its lamps, and the plan's paint gives steel and steps their own colour. Shape, triangles and draws are the same as before.
