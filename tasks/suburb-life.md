# Yards between suburban houses
status: review
priority: high
area: suburbs
branch: r8/yards

Seen from a bus in the suburbs the ground between the houses is a bare lawn from wall to wall, the fronts are clean boxes, and streets end in grass (critic #540.10, pictures z7-top and z8-sub of round two). Real yards have trees in groups, hedges, sheds, bicycle racks, washing and playground corners, parked cars on their own plots, rock that comes through the lawn, and entrances with a canopy, a lamp and a number.

Done when: from a bus seat and from 40 m up, five suburbs (two of the fifties, two of the seventies, one of small houses) in summer, winter, snow and at night, before and after, no longer look empty, at most +5 % time in those views and level memory per tile over ten minutes of riding.

Notes: what the map data has comes first (trees, playgrounds, parking, fences, building year and use). Everything else is illustrative, plausible for its place, never on a mapped way, and carries no names or numbers that claim to be real. Say in ARCHITECTURE.md which is which.

Done in `r8/yards`: `node bake-yards.js` writes `public/yards.bin` (310 kB, 0.22 MB compressed) for the 34 tiles without survey sheets, and nothing for the centre. 9,300 trees come from the crowns in the photographs, 5,500 shrubs stand along walls. Playgrounds, recycling points, picnic places and grills stand where the map has them. Hedges, sheds, carpet racks, washing lines, bins, benches, tables, flagpoles, boulders, bicycles and the roofs over doors are illustrative and follow the use, year and size of the house. ARCHITECTURE.md ("Yards of the suburbs") says which is which.

The shore near (-4000,-2580): the outlines of mapped woods and reeds reach over the sea. Some 9,700 of their trees stood in the water, and the day map paints a crown the colour of a lawn under each. `plantTrees` leaves them out now, on every shore.

Measured against e8c61082 in July, 1440x900 on a Retina screen: +4.8 %, +5.1 % and +4.2 % in Munkkiniemi from above and Kuusisaari from above and from the seat (0.07 to 0.10 ms). A build with a few more trees and twice the shrubs gave +2.0 to +3.1 % in Lauttasaari, Niemenmäki and Katajaharju. The opening grows by 32 bytes. Five rounds through the five suburbs in two minutes, with an earlier build that had more trees, kept 104 MB in the buffers of the scene. The ten minutes of riding were not done.

What failed or is missing:
- The first version planted 24,000 trees and 10,800 shrubs and cost 8 to 10 % of the time to draw. Only trees within 91 m are drawn in full, so the distance between trunks decides the cost, not their number in the tile.
- Fences and hedges are not in the map, so no line of either is real. House numbers are not drawn: the map has only 3,242 points for all tiles.
- Cars on their own plots are not done. The map has 4,004 parking points without a direction or a size, and the photographs mask the parking areas.
- Trees beside a road are missing, because the photographs are masked there. One crown in three of the mapped lawns may be a shadow.
- The lamps over doors glow but light neither wall nor ground, so yards stay dark at night.
- Laying garden strips in one piece where the ground is straight saves only 11 % of them (10.1 to 9.0 MB over all tiles). The rest is four corners of 24 bytes for each strip. Less needs a smaller vertex for all streets.
- The register has the year of a house, but only blocks before 1985 are told from later ones. The five suburbs were called fifties or seventies by general knowledge.
- `compare.js` takes `--sky day` for midsummer, and `compare.sh` looks up `HEAD` in the copy of the tools. Name the hash and the date.
