# Walk down to the metro at Ruoholahti
status: review
priority: normal
area: station
branch: r8/ruoholahti

The third step after `tasks/kamppi.md` and `tasks/kamppi-terminal.md`. Ruoholahti had no hall: trains stopped in a plain tunnel. Now it has its platform, and the way there from the doors A and B in the street.

Done when: a visitor walks in by either door, down to the platform, boards, and comes up again, on a phone too. `node --test tests/ruoholahti-way.test.js tests/station-halls.test.js` passes.

## Sources

OpenStreetMap, Overpass API, state of 25 December 2026, 09:01 UTC, ODbL 1.0: outlines of the platform (ways 132880861, 559501548), tracks (320761265, 320761267), escalators (35744435), corridors (35744451, 480385814, 132880863), doors A and B (nodes 2399857026, 4734044267), lift (node 1461895833). The raw file is not in the repository.

Depth: 26 m under the street (Finnish Wikipedia), as in `bake-metro.js`.

Pictures from Wikimedia Commons, fetched reduced on 26 December 2026 to look at. Nothing from them is in the app or the repository.

| Picture | Author | Licence | Taken |
| --- | --- | --- | --- |
| [Interior of Ruoholahti metro station ground floor](https://commons.wikimedia.org/wiki/File:Interior_of_Ruoholahti_metro_station_ground_floor.jpg) | JIP | CC BY-SA 4.0 | 2014-08-01 |
| [Ruoholahti metro station April 2022](https://commons.wikimedia.org/wiki/File:Ruoholahti_metro_station_April_2022.jpg) | Lasse Keskinen | CC BY-SA 4.0 | 2022-04-19 |
| [Ruoholahti metro station entrance April 2022](https://commons.wikimedia.org/wiki/File:Ruoholahti_metro_station_entrance_April_2022.jpg) | Lasse Keskinen | CC BY-SA 4.0 | 2022-04-26 |
| [Ruoholahti metro station escalators April 2022](https://commons.wikimedia.org/wiki/File:Ruoholahti_metro_station_escalators_April_2022.jpg) | Lasse Keskinen | CC BY-SA 4.0 | 2022-04-26 |
| [Ruoholahti metro station ticket hall April 2022](https://commons.wikimedia.org/wiki/File:Ruoholahti_metro_station_ticket_hall_April_2022.jpg) | Lasse Keskinen | CC BY-SA 4.0 | 2022-04-26 |
| [Platform area at Ruoholahti metro station completely empty in May 2024](https://commons.wikimedia.org/wiki/File:Platform_area_at_Ruoholahti_metro_station_completely_empty_in_May_2024.jpg) | JIP | CC BY-SA 4.0 | 2024-05-09 |
| [Escalators at Ruoholahti metro station empty of people in May 2025](https://commons.wikimedia.org/wiki/File:Escalators_at_Ruoholahti_metro_station_empty_of_people_in_May_2025.jpg) | JIP | CC BY-SA 4.0 | 2025-05-12 |
| [Ruoholahti metro station platform level (Helsinki, Finland) Feb 11, 2026](https://commons.wikimedia.org/wiki/File:Ruoholahti_metro_station_platform_level_(Helsinki,_Finland)_Feb_11,_2026.jpg) | Lasse Keskinen | CC BY 4.0 | 2026-02-11 |
| [Entrance to Ruoholahti metro station on an evening in September 2026](https://commons.wikimedia.org/wiki/File:Entrance_to_Ruoholahti_metro_station_on_an_evening_in_September_2026.jpg) | JIP | CC BY-SA 4.0 | 2026-09-10 |
| [Ticket hall at Ruoholahti metro station on an evening in September 2026](https://commons.wikimedia.org/wiki/File:Ticket_hall_at_Ruoholahti_metro_station_on_an_evening_in_September_2026.jpg) | JIP | CC BY-SA 4.0 | 2026-09-10 |

## Mapped, seen, estimated

- **Mapped:** the length of the platform, the house on it round the foot of the escalators, open to the east, the line of the escalators, and both doors, which stand in the front of our house.
- **Seen in the pictures:** three escalators beside each other, sprayed rock over them with blue arches and rows of lamps across, dark blue-grey rock over the platform, pale floor tiles, houses with pale panels, flat ceilings along the edges, a ticket hall with white tiles, a dark ceiling, windows to the north and the lift on its southern side.
- **Estimated:** which escalator runs down, all heights but that of the platform, how wide everything is, materials, lamps, columns and benches.

## What does not fit together

- The platform is mapped 17.9 m wide, but the tracks lie 31.2 m from each other. That leaves 5 m between each edge and its train. Our trains run on the mapped rails, so our edges follow them, and the platform is 27.9 m wide. One of the two is wrong in the map, and I do not know which.
- The escalators are mapped 58.8 m long. At thirty degrees our heights need 46.7 m. They begin at the top where they are mapped, and end 12 m before the mapped foot. A passage in the house takes the rest.
- They lie 1.5 m south of the mapped line, or their northern wall would stand outside our house.
- The lift stands 3 m south of its mapped place, beside the shaft. Its doors stay shut.

## Not built

- The pattern of tiles on the end walls, a work of art.
- Gates, ticket machines, clocks, screens, and the round bench with its column on the platform.
- The lift on the platform.
- The windows of the ticket hall are dark panes. One cannot look out into the street.

## Tried in the app, 26 December 2026

- On foot in by A, down, along the platform, up and out by B: wide screen and phone size by day, phone size at night. The night walk was before the last change to the rock.
- Boarded towards Vuosaari and off at Kamppi. In a train towards Kivenlahti to Ruoholahti, off there, up and out by B. Both trains are made up for the test, the recording has none here.
- At most 63,064 triangles and 21 draws below ground at phone size, 101,660 and 23 on the wide screen, counted in the context of the card. No time per picture was measured, and nobody has seen it on an iPhone.
- `tests/deep-way-checks.js` walks both ways and to the lift, and looks for holes and backs from there.

What failed on the way:

- The finish `rock` is too coarse from nearby, and `brown` draws joints of tiles on the blue steel. The shaft is `stone` and `beam` now.
- The covers of the escalators were open at the side where the hall is wider than the shaft.
- The tracks lay 15 cm apart in height, because `bake-metro.js` only knew the depth under the street. It has a fixed level now.
- A house whose end is not a round number lost the last strip of its gap in the vault by a rounding fault, and two floors lay in one place.
