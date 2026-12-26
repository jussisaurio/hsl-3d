# Walk from Narinkka and Fredrikinkatu to the metro at Kamppi
status: active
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
| Bare rock in the western shaft, a light ceiling in waves lit from below, renewed escalators, two works of art | [Release about the new entrance](https://www.sttinfo.fi/tiedote/72397361/kampin-metroaseman-uuden-sisaankaynnin-arkkitehtuurissa-korostuvat-sujuva-liikkuminen-ja-viihtyisyys?lang=fi) | read 26 December 2026 | single facts |
| House fronts | our survey of the city | | |

The raw files are not in the repository.

## Mapped, published, estimated

- **Mapped:** the four doors, the way from each to the escalators, where the escalators and the western lifts are, both platform edges.
- **Published:** the depth, one escalator down and two up at each end, rock and ceiling of the western shaft.
- **Estimated:** all other heights, widths of rooms, materials, lamps, benches, people, which of the escalators runs down, and that the hall between the two platform edges is one room.

## What does not fit together

- **The map calls the western doors shut** (note on way 28931420, checked there in September 2025). The city opened them in October 2026. We follow the city.
- **The eastern escalators.** Narinkka lies at 10.3 m and the platform at -15 m. At thirty degrees that needs 43.8 m on the plan, 33.4 m are mapped. The top is held by the floor of the centre, so ours reach 12 m further under the hall. All three are one line on the map, ours lie side by side with the northern one on it.
- **The western ones fit:** 31.7 m of height need 54.9 m, 56.6 m are mapped. Published lengths agree with that (65 m along the slope). Wikipedia's rise of 23.3 m does not.
- **The platform edges** are mapped 1.4 m inside ours, which follow our rails.

## Not built

- The lifts, whose doors stay shut.
- The floors of the shopping centre above. The fronts of its shops are bare and shut, because the map has no shop on this way.
- The two works of art in the west. They are protected.
