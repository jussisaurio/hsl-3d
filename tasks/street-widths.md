# Streets as wide as they are
status: active
priority: high
area: streets
branch: r8/street-widths

Our carriageways have one width for each class of the map (`roadWidths` in `domain/street-strips.js`: primary 12 m, secondary 10, tertiary 9, minor 7, service 4). Nobody measured them.

**Source for the real ones:** the City of Helsinki's register of public areas (YLRE), carriageways as areas, layer `avoindata:YLRE_Katu_ja_viherosat_ajorata_alue` of kartta.hel.fi, CC BY 4.0, state of 25 December 2026, read on 26 December. 21 MB for our 56 tiles, outside the repository. Parking areas, raised islands and drive entries are kinds of their own in it.

**How it was measured:** every 4 m along each mapped street, at least 13 m from a junction, the distance to the edge of the registered area on both sides, parking areas beside the carriageway included. The median counts for a stretch between two junctions. Left out here: service roads, bridges, tunnels, and stretches where a second mapped line lies on the same or the next carriageway. In 24 random places the registered edge was laid over the photograph of 2025. It lies on the kerb in most of them. Two or three places with tram stops or yards are unclear.

| | 19 suburb tiles | Other 37 tiles |
| --- | --- | --- |
| Measured | 109 of 176 km | 154 of 271 km |
| Median of surveyed minus ours | -0.5 m | +1.5 m |
| Ours too narrow by more than 1 m | 21 km | 74 km |
| Within 1 m | 51 km | 44 km |
| Ours too wide by more than 1 m | 37 km | 37 km |
| Streets by name: too narrow, right, too wide | 81, 152, 76 | 257, 136, 65 |
| Axis more than 1 m off the middle | 10 km | 21 km |

Median difference by class, suburbs and others: primary -1.75 and -3.0 m, secondary -1.75 and -0.5, tertiary -0.75 and +1.5, minor -0.25 and +2.25. So the small streets of the centre are too narrow (surveyed 9.3 m, ours 7), and the main streets are too wide everywhere.

**The cars that are missing on the plots.** Of 2,842 finds in the 19 tiles 935 are not drawn:

| Reason | Cars | Of them on a registered parking area |
| --- | --- | --- |
| Our ground there is a pavement (slabs) | 386 | 132 |
| Our ground there is lawn | 158 | 30 |
| On our carriageway or within 1 m of it | 147 | 44 |
| One of our own parked cars stands there already | 147 | 22 |
| In a house of the map | 79 | 0 |
| In a driven lane, other | 18 | 8 |

Widening would hardly bring them back. In 9330-4742 the streets measured are 1 m too wide by the median, and 0.2 of 3.3 km are too narrow. The parking areas of the register would bring back up to about 200, because there it is known that the ground is no pavement.

Of the parked cars at our kerbs (`public/parking.json`) 71 % in the centre and 59 % in the suburbs stand with their middle on a registered carriageway, 3 and 1 % on a parking area. Most others stand off the street, where a pavement or a lawn is. Of the driven lanes 97 and 92 % lie on a registered carriageway.

## Step 1: registered parking areas (done)

`tools/area-register.js` fetches the register, `bake-plots.js --parking` lays its parking areas on the stored ground of the 19 suburb tiles as a kind of their own (`plot.parking`). Other hard ground beside a street is taken for its pavement. A registered parking area stays asphalt there, also where our typical pavement would lie, because the pavement is assumed and the parking is not. No street changes.

Cars drawn: 2,023 instead of 1,907 of 2,842 finds, 116 more. None of the new ones stands on a mapped footpath.

What did not work: I had expected up to 200. The first version changed only the ground behind the pavement and brought 81, because the painted pavement still covered the parking beside the street. The rest of the cars on registered parking are kept out by our carriageway (too wide or beside its place) or by a parked car of our own, which is for steps 2 and 3.

Checked: none of the new cars stands on a lamp or a tree. The files of the 19 tiles grow by about 17 KB together, packed. At phone size, 42 m above the car park at Lauttasaari with the most new cars (13), the page draws 222,550 triangles instead of 212,420 (+4.8 %, one run each, traffic included), in the same 47 draws. In the second view, 330 m above the ground, 31,733 instead of 31,829.

Known flaw: a slanted edge of a parking area is wavy, because the ground map has pixels of 1.2 m. It shows where a strip of pavement lies between parking and street, as at x 362, z -2450. One car that was there before stands on a lamp, for step 3.

## Step 2: widths and shifts, both directions

One measured width and one shift for each stretch between junctions, only where the register answers clearly. Step 3 then bakes the cars at the kerbs again.

Done when: measured again the same way, at least nine tenths of the measured length lie within 1 m of the register, kerbs, markings, lamps and stops stand on the new edges, a phone draws at most 1 % more triangles, and a tile takes at most 18 KB more.

Notes: streets are made wider and narrower, as the register says. Tracks stay where the map has them, and kerbs and stops give way to them.
