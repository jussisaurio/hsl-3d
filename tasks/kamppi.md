# Walk from Narinkka and Fredrikinkatu to the metro at Kamppi
status: review
priority: high
area: station
branch: r8/kamppi

The owner wants the metro to be one with the city: in from the street, down, board, ride, get off, up again. Kamppi is the first station of the west. Ruoholahti, Lauttasaari and Koivusaari follow in the same way.

Done when: a visitor walks in by each of the doors A, B, C and D, reaches the platform, boards, and walks out again after a ride, on a phone too, with at most 100,000 triangles and 100 draws. `node --test tests/kamppi-way.test.js tests/station-halls.test.js` passes.

## Sources

| What | From | State | Licence |
| --- | --- | --- | --- |
| Doors, corridors, stairs, escalators, lifts, platform edges, level -1 of the bus terminal | OpenStreetMap, Overpass API | 25 December 2026, 09:01 UTC | ODbL 1.0 |
| Depth of the platform (15 m under the sea), three escalators at each end | [Finnish Wikipedia](https://fi.wikipedia.org/wiki/Kampin_metroasema), without a source there | read 26 December 2026 | single facts |
| The western entrance opened on 12 October 2026 | [City of Helsinki](https://www.hel.fi/fi/uutiset/kampin-uusi-terveys-ja-hyvinvointikeskus-valmistui-kulku-kampin-metroasemalle-avautuu-lokakuussa) | read 26 December 2026 | single facts |
| Western shaft and ticket hall: a light ceiling in waves lit from below, renewed escalators, two works of art | [Release about the new entrance](https://www.sttinfo.fi/tiedote/72397361/kampin-metroaseman-uuden-sisaankaynnin-arkkitehtuurissa-korostuvat-sujuva-liikkuminen-ja-viihtyisyys?lang=fi) | read 26 December 2026 | single facts |
| House fronts | our survey of the city | | |

The raw files are not in the repository.

Pictures from Wikimedia Commons, fetched reduced on 26 December 2026 to look at. Nothing from them is in the app or the repository.

| Picture | Author | Licence | Taken |
| --- | --- | --- | --- |
| [Kamppi metro station completely empty](https://commons.wikimedia.org/wiki/File:Kamppi_metro_station_completely_empty.jpg) | JIP | CC BY-SA 3.0 | 2015-06-16 |
| [Kamppi metro station escalators to shopping centre](https://commons.wikimedia.org/wiki/File:Kamppi_metro_station_escalators_to_shopping_centre.jpg) | Lasse Keskinen | CC BY-SA 4.0 | 2022-04-21 |
| [Kamppi metro station platform level](https://commons.wikimedia.org/wiki/File:Kamppi_metro_station_platform_level.jpg) | Lasse Keskinen | CC BY-SA 4.0 | 2022-04-21 |
| [Kamppi metro station entrance from shopping centre](https://commons.wikimedia.org/wiki/File:Kamppi_metro_station_entrance_from_shopping_centre.jpg) | Lasse Keskinen | CC BY-SA 4.0 | 2022-04-21 |
| [Interior of the eastern entrance of the Kamppi metro station](https://commons.wikimedia.org/wiki/File:Interior_of_the_eastern_entrance_of_the_Kamppi_metro_station.jpg) | JIP | CC BY-SA 4.0 | 2022-07-25 |
| [Entrance to Kamppi metro station at Kamppi shopping centre on an August morning](https://commons.wikimedia.org/wiki/File:Entrance_to_Kamppi_metro_station_at_Kamppi_shopping_centre_on_an_August_morning.jpg) | JIP | CC BY-SA 4.0 | 2024-08-01 |
| [Platform at Kamppi metro station empty of people in June 2024](https://commons.wikimedia.org/wiki/File:Platform_at_Kamppi_metro_station_empty_of_people_in_June_2024.jpg) | JIP | CC BY-SA 4.0 | 2024-06-07 |
| [Escalators at Kamppi metro station in June 2023](https://commons.wikimedia.org/wiki/File:Escalators_at_Kamppi_metro_station_in_June_2023.jpg) | JIP | CC BY-SA 4.0 | 2023-06-21 |
| [Platform area at Kamppi metro station on an evening in August 2025](https://commons.wikimedia.org/wiki/File:Platform_area_at_Kamppi_metro_station_on_an_evening_in_August_2025.jpg) | JIP | CC BY-SA 4.0 | 2025-08-16 |
| [Kamppi metro station, health centre western ticket hall 2 (Helsinki, Finland) Oct 13, 2026](https://commons.wikimedia.org/wiki/File:Kamppi_metro_station,_health_centre_western_ticket_hall_2_%28Helsinki,_Finland%29_Oct_13,_2026.jpg) | Lasse Keskinen | CC BY 4.0 | 2026-10-13 |
| [Kamppi metro station western escalators from platform level (Helsinki, Finland) Oct 13, 2026](https://commons.wikimedia.org/wiki/File:Kamppi_metro_station_western_escalators_from_platform_level_%28Helsinki,_Finland%29_Oct_13,_2026.jpg) | Lasse Keskinen | CC BY 4.0 | 2026-10-13 |
| [Kamppi metro station, health centre Kampinkuja C entrance (Helsinki, Finland) Oct 13, 2026](https://commons.wikimedia.org/wiki/File:Kamppi_metro_station,_health_centre_Kampinkuja_C_entrance_%28Helsinki,_Finland%29_Oct_13,_2026.jpg) | Lasse Keskinen | CC BY 4.0 | 2026-10-13 |
| [Kamppi metro station western escalators after renovation (Helsinki, Finland) Oct 13, 2026](https://commons.wikimedia.org/wiki/File:Kamppi_metro_station_western_escalators_after_renovation_%28Helsinki,_Finland%29_Oct_13,_2026.jpg) | Lasse Keskinen | CC BY 4.0 | 2026-10-13 |
| [Kamppi metro station, health centre western ticket hall (Helsinki, Finland) Oct 13, 2026](https://commons.wikimedia.org/wiki/File:Kamppi_metro_station,_health_centre_western_ticket_hall_%28Helsinki,_Finland%29_Oct_13,_2026.jpg) | Lasse Keskinen | CC BY 4.0 | 2026-10-13 |

The one called "Interior of the eastern entrance" shows the old western ticket hall, and the escalators of June 2023 are the old western ones. Both are gone and were not used.

## Mapped, published, estimated

- **Mapped:** the four doors, the way from each to the escalators, where the escalators and the western lifts are, both platform edges.
- **Published:** the depth, one escalator down and two up at each end.
- **Seen in the pictures:** the hall is one room in sprayed rock. The rock comes down to a house at each end with brown ribs, a plinth and the red and white band. Flat ceilings hang over both edges between two rows of lamps. The eastern shaft is a pale vault, and its top stands in the centre as a half tube with yellow-green tiles. The western shaft has black walls with spots under a pale ceiling in waves, and its ticket hall black walls and round columns with feet of steel.
- **Estimated:** all heights and widths, the number and places of columns, spots and benches, the shades, people, and which of the escalators runs down.

## What does not fit together

- **The map calls the western doors shut** (note on way 28931420, checked there in September 2025). The city opened them in October 2026. We follow the city.
- **The eastern escalators.** Narinkka lies at 10.3 m and the platform at -15 m. At thirty degrees that needs 43.8 m on the plan, 33.4 m are mapped. The top is held by the floor of the centre, so ours reach 12 m further under the hall. All three are one line on the map, ours lie side by side with the northern one on it.
- **The western ones fit:** 31.7 m of height need 54.9 m, 56.6 m are mapped. Published lengths agree with that (65 m along the slope). Wikipedia's rise of 23.3 m does not.
- **The escalators and the platform.** On the map both flights lie 9 m north of the middle of the platform. The pictures show the houses in the middle: measured by the height of the eye there are 10 to 11 m of floor beside them on one side and about 9 m on the other. One of the two is mapped wrongly, and tunnels are mapped without a satellite. The rails stay, so our escalators lie 9.2 m further south than mapped. The western lifts would then stand outside the house, so they are nearer to the ticket hall. The doors are where they are mapped.
- **The release speaks of bare rock** beside the western escalators. The pictures of 13 October 2026 show black walls there. We follow the pictures.
- **The platform edges** are mapped 1.4 m inside ours, which follow our rails.

## Not built

- The lifts, whose doors stay shut.
- The floors of the shopping centre above. The fronts of its shops are bare and shut, because the map has no shop on this way.
- The works of art: two in the west and the ones of dark shapes on the rock of the platform hall. They are protected.
- The glass in the sides of the houses on the platform, and the windows over it that look into the shafts.
- Advertisements and the signs with ways out, of which only the name of the station is drawn.

## Tried in the app, 26 December 2026

Day, phone size, and once at night and once on a wide screen. The map's trains stand in the recording only at other stations, so the test browser gets a made-up train.

- By door A down and out by B, by D down and up again, by C to the shut lifts and out again, round the barrel on the upper floor. Nobody came through a wall, and the feet stood on the drawn floor.
- Most triangles and draws below ground: 42,936 and 18 (phone), 67,334 and 23 (wide). The hall has 16,324 triangles, the way under 16,000.
- `tests/kamppi-way.test.js` sends rays from everywhere one can stand. It refuses holes and faces seen from behind, and rooms that do not lie under one of our houses.

- In by D, down, board towards Vuosaari, get off at Rautatientori. From a train towards Kivenlahti off at Kamppi and up to Narinkka.
- Not walked: out by A, in by B, and from C all the way to the platform. The three doors share one hall.

What failed on the way:

- The barrel, its columns and the door frames were wound the wrong way. They looked right from some sides, but the baked light was wrong and the ceiling over the barrel stayed dark.
- The corridor to the lifts reached 3 m out under the open street. There one walked through the ground into it.
- The ring at the open end of the barrel followed the true curve of the vault, whose surface runs in chords. That left a crack of up to 2.6 cm.
