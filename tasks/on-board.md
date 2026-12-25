# Light and company on board
status: review
priority: high
area: people
branch: r8/aboard

Critic #948: a tram at dusk looks parked because nothing shines inside (`critic/pics3/wet-tram2.jpg`), and the passenger in front of the visitor on the Suomenlinna ferry is a black tube with a red cone (`critic/pics3/sea-0.jpg`).

Done when: trams, buses, metro and commuter trains seen from the street glow from inside from dusk to dawn and in dark weather, with seats, poles and riders as shapes behind the glass, and throw a soft light on wet ground beside them; ferry decks carry the same people as the streets, standing at the rail, sitting, taking pictures, dressed for the weather, fewer in winter; before and after at dusk, night, rain and on deck in June and December. At most +2 % drawing time in the street view with four trams.

## Part 1, light in the vehicles: done

- The cabins were lit for the eyes of their own passengers only. By the street's measure they were as dark as the street, at night as well.
- `litWithin()` in `road-light.js` says how far the lamps of a saloon outshine the street: 1 at night, 0.7 to 1 at dusk, about 0.3 at noon under dark cloud in December, 0 on a bright day and in summer rain. Cabins, panes, the simple window bands of far vehicles, trains and the metro, and the ground beside a vehicle all read it.
- From a seat nothing changed. `seenLit()` in `interior-finish.js` leaves the vehicle around the camera as it was.
- Wet ground shows the lit windows by way of the mirror that was there already.
- Tests: `tests/saloon-light.test.js`.

What failed or stays weak:

- The far row of panes looked like a grey board, because it is nearly opaque from outside. It now mirrors the lit room, so nobody sees the street through a lit tram.
- The light on dry asphalt is faint next to street lamps. It shows best on wet or unlit ground.
- Riders in far vehicles are a drawn pattern, not the people who sit there once the vehicle is near.
- The white paint of commuter trains is as bright on an unlit track as in a lit street. It was so before and is not part of this.

## Part 2, people on the ferry deck: done, time not measured by me

- The figures baked into the hull, among them the tube with the cone, are gone. `simulation/deck-company.js` puts the people of the streets on the deck, and they roll and pitch with the hull. They are drawn with the crowd: no draw call of their own, the same levels of detail.
- There are 80 places, 51 on benches and 29 at the rail. Half of the benches are taken in July, almost none in January, and fewer in rain. At the rail one in three takes a picture, others rest a hand on it. These shares are estimates, nobody counts passengers here.
- Only the three nearest ferries within 420 m carry people. When rain begins, somebody leaves only while out of sight.
- The seat right ahead of the visitor stays free.
- Tests: `tests/deck-company.test.js`, `tests/ferry.test.js`.

What failed or stays weak:

- `roadFilm` is 0 outside of the drawing of a picture, so the deck first stayed full in rain. It now reads `puddles`.
- A phone held in front of the middle of the chest turned the elbow into the body. The hand is now in front of the shoulder.
- In summer rain those who stay on a bench sit in T-shirts. About half of those who stand open an umbrella.
- Beyond 420 m a ferry is empty, and people appear at that distance.

## Part 3, a seat in the metro: done

- The card of a metro has "Seat" and "Window" while the train is above ground, between Kalasatama and Herttoniemi. When it enters the tunnel, the camera goes back outside with a word about it. Lists, random rides and trains underground keep "Follow".
- `domain/metro.js` holds the layout: three doors a side, pairs of seats on both sides. `metro-model.js` builds the body and the cabin with the carriage of the commuter train in other colours. The seats, colours and signs are an approximation, no survey of one series.
- The cabin loads when a metro above ground is selected, not before. The cabin of the commuter train is the same to the byte.
- `?ride=metro&view=passenger` starts behind Kulosaari and crosses the strait to Kalasatama.
- Tests: `tests/metro-seat.test.js`.

What stays weak:

- The light in the metro's cabin is not traced, as it is for the commuter train. It is a little flat.
- Repaired after the first hand-in: a column of the station roof at Kulosaari went through the cabin. Columns of open roofs now keep 2.3 m from the middle of every mapped train, metro and tram track (`domain/track-room.js`). Of 5,581 in the city 26 moved along their edge and 87 are left out. One roof of 1.4 by 4 m beside a tram track lost both of its columns and is not drawn. The piers at Pasila are surveyed and were not touched. Test: `tests/track-room.test.js`.
- Riders in cabins wear caps and coats in June, in the commuter train too.
