# Walk from the metro at Kamppi to the long-distance buses
status: review
priority: normal
area: station
branch: r8/kamppi-terminal

The second step after `tasks/kamppi.md`: from the upper floor at the metro down into the waiting hall of the long-distance buses under the square, and out to the street at its eastern end.

Done when: a visitor walks from the platform of the metro to the gates and out by the eastern door, and the same way back, on a phone too. `node --test tests/kamppi-way.test.js` passes.

## Sources

OpenStreetMap, Overpass API, state of 25 December 2026, 09:01 UTC, ODbL 1.0: outline of the waiting hall (way 1570494553), corridors to the gates (1570494515 to 1570494552), escalators 23654333 and 288282371, corridor 288282370 to the street. The raw file is not in the repository.

Pictures from Wikimedia Commons, fetched reduced on 26 December 2026 to look at. Nothing from them is in the app or the repository.

| Picture | Author | Licence | Taken |
| --- | --- | --- | --- |
| [Kamppi Terminal departures](https://commons.wikimedia.org/wiki/File:Kamppi_Terminal_departures.JPG) | Antti Leppänen | CC BY 4.0 | 2017-06-17 |
| [Kamppi bus station in April](https://commons.wikimedia.org/wiki/File:Kamppi_bus_station_in_April.jpg) | JIP | CC BY-SA 4.0 | 2023-04-21 |
| [Kamppi bus station on an afternoon in August 2024](https://commons.wikimedia.org/wiki/File:Kamppi_bus_station_on_an_afternoon_in_August_2024.jpg) | JIP | CC BY-SA 4.0 | 2024-08-24 |
| [Kamppi long-distance bus station on an afternoon in April 2025](https://commons.wikimedia.org/wiki/File:Kamppi_long-distance_bus_station_on_an_afternoon_in_April_2025.jpg) | JIP | CC BY-SA 4.0 | 2025-04-19 |
| [Entrance to Kamppi metro station on an afternoon in April 2025](https://commons.wikimedia.org/wiki/File:Entrance_to_Kamppi_metro_station_on_an_afternoon_in_April_2025.jpg) | JIP | CC BY-SA 4.0 | 2025-04-19 |
| [Entrance to platform 6 at Kamppi bus station on an evening in November 2023](https://commons.wikimedia.org/wiki/File:Entrance_to_platform_6_at_Kamppi_bus_station_on_an_evening_in_November_2023.jpg) | JIP | CC BY-SA 4.0 | 2023-11-03 |
| [Kamppi bus station on an evening in June 2025](https://commons.wikimedia.org/wiki/File:Kamppi_bus_station_on_an_evening_in_June_2025.jpg) | JIP | CC BY-SA 4.0 | 2025-06-18 |
| [Kamppi long-distance bus station on a morning in November 2023](https://commons.wikimedia.org/wiki/File:Kamppi_long-distance_bus_station_on_a_morning_in_November_2023.jpg) | JIP | CC BY-SA 4.0 | 2023-11-25 |
| [Kamppi long-distance bus station on a morning in September 2025](https://commons.wikimedia.org/wiki/File:Kamppi_long-distance_bus_station_on_a_morning_in_September_2025.jpg) | JIP | CC BY-SA 4.0 | 2025-09-09 |

## Mapped, seen, estimated

- **Mapped:** where the hall begins and ends, where each of its 34 gates is, where the two escalators run, and the way to the street. Its corridor ends 1 m outside the front of our house, and the ground there is as high as the escalator needs.
- **Seen in the pictures:** concrete frames round the doors of the gates, dark glass between them, a low dark ceiling along the gates and a high pale one in the middle, a dark floor there, thick round columns.
- **Estimated:** all heights (floor at 4 m), how wide the escalators are and that there are two beside each other, one down and one up, and the places of the columns.

## What does not fit together

- The escalator beside the metro is mapped from 2 m inside our round hall. Ours begins behind the wall of that hall, 1.9 m further east.
- The outer escalator is mapped 18.5 m long. Between our two floors 14.4 m are enough. Its upper end is where the map has it.

## Not built

- The bays and the buses behind the glass. The doors of the gates stay shut.
- Numbers of the gates, screens and signs, which the map does not have.
- Kiosks, lockers and seats, the lifts, and the terminal of the buses to Espoo on the floor above.

## Tried in the app, 26 December 2026

- From Narinkka by door D through the upper floor down to the gates and out by the eastern door: phone size, by day and at night. In by the eastern door, along both rows of gates and up to the metro: wide screen, by day.
- At most 43,644 triangles and 15 draws below ground at phone size, counted in the context of the card.
- `tests/kamppi-way.test.js` walks from the platform to the eastern door and back, and looks for holes and backs from everywhere one can stand.

What failed on the way: nobody was to be seen at the gates. The crowd asks for the people indoors without the height of the eye, so `inSight()` left out everybody who was not in line with the shaft, at Kamppi and at Hakaniemi. `station-way.js` now remembers the eye of its last picture.
