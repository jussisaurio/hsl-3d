# Junctions, snow, shore and crowd hold up to a second look
status: review
priority: high
area: street
branch: r7/polish2

Found by critic on the live site after release 2e766b41 (forum #540, items 2, 3, 5 and 8), and by sense:

1. Splinters of kerb and paving in junctions: beside the first bus ride and at 245,420,22,.225,1.53.
2. Snow: a see-through ribbon along walls (351,723,19,.12,-.06), smeared blotches on roads, plain white from the bus at night.
3. Black pits and a mud bank at the shore of Kalasatama (2548,-1600,40,.12,2.48), and a strip of asphalt with a T-shaped end on the market square (824,752,105,.72,.28).
4. The station is deserted when a visitor presses Day in the evening.
5. Terraces stand outside in December and snow.

Done when: each has a picture before and after from the same camera, the number of junctions with splinters is counted before and after, and a test fails if a splinter, a winter terrace or an empty station by day comes back.

## Notes

Items 1 and 3 (kerbs, pits, shore, market square):
- Causes: the plan of the ground has 1.58 m pixels, and every speck of asphalt or paving in it got its own kerb; kerbs were decided piece by piece without a least length; the outline of a square repeated the kerb of the street beside it; pavement between two carriageways stayed as crumbs; lowered kerbs at crossings lay where no pavement is.
- Junctions with splinters, 25 central tiles, 1,487 junctions: 314 before, 35 after. Loose bits under 9 square metres: 2,426 before, 172 after.
- Parking aisles inside a square now lie on its stones. The orthophoto shows the same ground there.
- 707 m of rubble bank beside mapped squares is now a plain wall (`bake-shore-edges.js`).
- A flowerbed on paving too narrow for the plan is left out. Before, it showed as a plate of asphalt.
- Cost in the tile worker, median of three central tiles on a loaded machine: about 110 ms before, 137 to 154 ms after for the ground, 9.5 and 14 to 16 ms for the streets. Nothing is added to a frame.

Item 2 (snow):
- The ribbon along walls was the plinth: a ledge 6 cm deep got a quarter of a layer of snow. A ledge now carries snow from 8 cm on, or none (`mould()` in `facade-engine.js`, inside `#ifdef SNOW`).
- Road snow was round noise. Now two wheel tracks a lane, strands along the street, a lit rim at each track and slush at the kerb. Junction asphalt follows the same rule.
- At night lamp light counted twice, from the ground below and from the lamp field. The stronger of the two counts now, and slopes show more. Checked from the bus with `?ride=bus&view=passenger&snow`.

Item 4: `crowd-hours.js` follows the hour that is shown. The fixed day or night keeps the present hour while the real sun agrees, else it stands for 13 or 19 o'clock, as the lit rooms do. The sound of the crowd follows too. Counted in the page at the station with Day chosen at 21:46: 34 people before, 64 after. The picture tool sets its own clock to noon, so its ordinary pictures cannot show this.

Item 5: terraces stand outside from May to October and never in snow (`standsOut()`).

What failed or stays open:
- The first sweep looked at whole areas and cost 50 ms a tile. It now stops at the first pixel too many.
- 35 junctions still have a loose bit, mostly where the map itself has a tiny traffic island or a gap.
- Walkers still step around the place of a terrace in winter, because the solid footprints are published once.
- Twice, once on the old build and once on the new, a picture on the loaded machine came out without any street strips. Three repeats of the second view had them. The cause is not known.
- Frame time in snow is not measured. The road snow reads two more noise values near the eye.
- Only the central 25 tiles were counted for splinters.
