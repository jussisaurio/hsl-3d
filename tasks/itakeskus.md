# Itäkeskus looks like Itäkeskus, and people walk through it
status: review
priority: medium
area: station
branch: r8/puotila

The station had both platforms and the ways from the entrances A, B and C, but upstairs nobody walked, and all of it was the same pale tile as Herttoniemi. In pictures the walls are red brick, and round columns of concrete in sleeves of steel stand on both platforms.

Done when: people come in by the doors, change between the two platforms and leave, and `node --test tests/short-ways.test.js tests/station-halls.test.js` passes.

## Sources

OpenStreetMap, Overpass API, state of 25 December 2026, 09:01 UTC, ODbL 1.0, as listed in `domain/short-ways.js` and `domain/station-halls.js`.

Pictures from Wikimedia Commons, fetched reduced on 26 December 2026 to look at. Nothing from them is in the app or the repository.

| Picture | Author | Licence | Taken |
| --- | --- | --- | --- |
| [Itäkeskus metro station ticket hall April 2022](https://commons.wikimedia.org/wiki/File:It%C3%A4keskus_metro_station_ticket_hall_April_2022.jpg) | Lasse Keskinen | CC BY-SA 4.0 | 2022-04-26 |
| [Itäkeskus metro station platform (Helsinki, Finland) Jun 11, 2023](https://commons.wikimedia.org/wiki/File:It%C3%A4keskus_metro_station_platform_(Helsinki,_Finland)_Jun_11,_2023.jpg) | Lasse Keskinen | CC BY-SA 4.0 | 2023-06-11 |
| [Itäkeskus metro station western entrance building (Helsinki, Finland) Sep 26, 2023](https://commons.wikimedia.org/wiki/File:It%C3%A4keskus_metro_station_western_entrance_building_(Helsinki,_Finland)_Sep_26,_2023.jpg) | Lasse Keskinen | CC BY-SA 4.0 | 2023-09-26 |
| [Itäkeskus metro station (Helsinki, Finland) shopping center (D) entrance escalators Jan 25, 2024](https://commons.wikimedia.org/wiki/File:It%C3%A4keskus_metro_station_(Helsinki,_Finland)_shopping_center_(D)_entrance_escalators_Jan_25,_2024.jpg) | Lasse Keskinen | CC BY-SA 4.0 | 2024-01-25 |
| [Itäkeskus metro station (Helsinki, Finland) western entrance upper level Jan 25, 2024](https://commons.wikimedia.org/wiki/File:It%C3%A4keskus_metro_station_(Helsinki,_Finland)_western_entrance_upper_level_Jan_25,_2024.jpg) | Lasse Keskinen | CC BY-SA 4.0 | 2024-01-25 |
| [Platform at Itäkeskus metro station on an afternoon in July 2025](https://commons.wikimedia.org/wiki/File:Platform_at_It%C3%A4keskus_metro_station_on_an_afternoon_in_July_2025.jpg) | JIP | CC BY-SA 4.0 | 2025-07-26 |
| [Itäkeskus metro station exterior, eastern entrance building (Helsinki, Finland) Sep 28, 2026](https://commons.wikimedia.org/wiki/File:It%C3%A4keskus_metro_station_exterior,_eastern_entrance_building_(Helsinki,_Finland)_Sep_28,_2026.jpg) | Lasse Keskinen | CC BY 4.0 | 2026-09-28 |
| [Itäkeskus metro station interior, eastern entrance and escalators (Helsinki, Finland) Sep 28, 2026](https://commons.wikimedia.org/wiki/File:It%C3%A4keskus_metro_station_interior,_eastern_entrance_and_escalators_(Helsinki,_Finland)_Sep_28,_2026.jpg) | Lasse Keskinen | CC BY 4.0 | 2026-09-28 |

## Estimated by us

How many columns there are and where they stand, the colours, and who walks there. The wall is painted like brick, but the joints that the shader draws are those of large tiles.

## Not built

- **Entrance D.** Its three escalators (ways 52203589, 52203615, 52203616) lead from the southern platform into the shopping centre: the mapped door stands 2.8 m behind the front of that house. From there the map goes on only inside, by a corridor on level 1. Without the inside of the shopping centre they would end at a shut door. It needs a decision: that corridor, about 110 m to the south side, or nothing.
- The coffers of the concrete ceiling, the glass walls of the houses in the street, the lifts.

## Checked

- On foot in by A, down to the northern platform, over to the southern one through the upper rooms, and out by B, wide screen and phone size, by day. Nobody saw it at night or on an iPhone.
- At most 99,052 triangles and 24 draws below ground at phone size, with two trains in view. That is just within the limit of 100,000, so whatever is added here has to take something away. On the wide screen before the last change up to 156,413. No time per picture was measured.

## What failed

- With the people the phone came to 101,305 triangles: those on the other floor were drawn up to 22 m away, though the floor hides them. Now only who is at the same stairs shows, and a phone has 12 people here, not 16.
