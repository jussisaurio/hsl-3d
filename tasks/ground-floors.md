# Ground floors with a life by day, and clean paving on the station square
status: review
priority: high
area: streets
branch: r8/floors

1. At night the slabs of the station square show a pattern of fish scales, at another angle than their joints (110,408, yaw 1.2, 2026-12-18 at 22:30).
2. Right of it a dark blue shape with a hard edge lies on the paving, before the door of the station (100,392).
3. Houses in the centre have no life on the ground floor by day. Walk along ten of them at eye height and give them depth behind the glass, reflections that fit the street, awnings, doors set back, window sills, and drainpipes that end in the pavement. No letters and no invented shops.

Done when: no paving shows the relief of another one below it, asphalt lies only where the map has it, ten ground floors are shown before and after, no view costs more than 1 % more, and all tests pass.

## Causes of 1 and 2

- The map holds fan setts under the whole square. The slabs are laid over them in `world.js`, but the light of the lamps on the stone and the film of rain were still worked out from the setts. The same held for the pavement of Rautatientori, the stand of the kiosk, the apron of the west terminal and the patches of the market.
- `ground-cover.js` lays asphalt along every footway on planted land, and counted railway land as planted. So the 9 m from the square to the door were asphalt. The map only calls them paved.

## Ten ground floors by day

Walked at eye height on 21 June at 14:00, one wall each: Aleksanterinkatu (515,590, yaw .98), Pohjoisesplanadi (570,717, .99), Fredrikinkatu (109,1413, -.03), Bulevardi (-127,1129, 4.68), Yrjönkatu (-119,636, -.04), Kluuvikatu (476,648, -.58), Eerikinkatu (-543,1036, 4.69), Uudenmaankatu (-102,1242, 4.68), Korkeavuorenkatu (379,933, 2.55) and Liisankatu (896,22, 4.12). Distance 12, elevation .05.

What was wrong: the glass. Doors, sills, reveals and downpipes were there already. Panes were flat brown or milky, for two reasons.

- A room was hardly wider than its window. Seen at a slant, the view ended at once on a side wall of a single colour.
- The street in the reflection was a single colour too, the same in sun and shade.

Now, on the street storey only:

- `acrossStreet()` in `facade-engine.js` mirrors a row of plain houses 17 m away, with pavement and carriageway. **These houses are illustrative**, the map is not asked what stands there. Their light is right: in the sun when this wall is not, above the shadow of this house. Where the skyline is low, the sky shows as before.
- Rooms are 1.9 m wider than their window on each side and get dark towards the back. Side walls have shelves, pictures and doors.
- Sun falls on curtains, plants and displays behind the glass.
- A quarter of the mapped shops have an awning in summer. Before only cafes had one, two in five. Which ones is illustrative.
- A downpipe ends in a wider shoe.

What failed: doors set back by 0.52 m. At a slant only a grey reveal was left of them, so they stay at 0.36 m.

Not solved: where the street opposite is open, as on Pohjoisesplanadi, a pane still shows a plain pale sky and no trees.

Cost, not measured: the program of the walls is 3.3 % larger (19,015 to 19,642) and every function is still inlined (`tools/shader-scope.js --check`). It has as many texture reads as before (50). The new lines run only in panes of a street storey, the row opposite only by day. The limit of 1 % for each view is open until the joined state is timed.

Open: no picture in rain yet of the slabs on the station square. The first two were taken with a wrong switch and show a dry square. The right one is `?rain`, view 101.6,404.7,9,.19,1.2 at night, a97047c8 against this branch.
