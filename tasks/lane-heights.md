# Let nobody in the crowd leap onto a bridge or off it
status: review
priority: high
area: streets
branch: r8/lane-heights

Along the walking lanes within 3 tiles of the station (325 km) the height that the crowd takes jumped by more than 4 cm within 5 cm in 163 places, in 42 of them by more than 50 cm, up to 6.9 m (found by people, forum #2421).

Done when: `node --test tests/lane-levels.test.js`, which follows all these lanes and the longer ways made of them, finds no step above a kerb (18 cm).

What it was:

- **The wrong level (60 places).** No lane is marked as a bridge in the map, `footways.js` leaves those out. But `deck-height.js` puts whatever heads roughly along a bridge onto it, so somebody on a path beside or below one was lifted up where the path touched its edge.
- **Lanes that end 20 cm beyond a quay or a pier (most of the other 103).** Nearly all are floors that begin or end just before the end of the lane.
- **Longer ways changed level.** `simulation/stroll.js` joined lanes that come within 3 m of each other, also where one passes over the other.

Now `bake-lane-levels.js` follows each lane with both levels and keeps the one that is reached without a step. The result is `lane-levels.json`.

What failed:

- Asking the bridge like the drawn pavement does (`part`, whether the map marks a bridge): 159 of 163 jumps stayed.
- A first bake that only cut the lanes: eight steps of 21 to 55 cm stayed on the longer ways, which joined the lanes again across the gap. Hence `apart`.

Left: 82 steps between 4 and 18 cm within 3 tiles, the largest 17.2 cm. Not followed: people walk up to 1.3 m beside the middle of a lane, and the bake looks at the middle only.
