# The city fits into the memory of a small phone
status: review
priority: high
area: performance
branch: r8/packed-signs

A phone holds 287 MB on its card on the station square by day, 257 at night, 175 and 164 above (e487e5fb, 402x714 at 3, one place, one direction, textures and buffers as asked for). The aim is 150 MB in the street.

By owner, day, street, MB: station, halls and metro 35.9; houses 30.5; painted ground 29.9; picture targets and shadow 27.3; light of the city 20.9; landmarks 17.5; vehicles 16.3; photographs 13.7; stops and signs 11.2; waterfront 10.7; joined copies of buffers 10.0; region 9.5; trees 9.0; street strips 8.8; sky 8.3; classes of paving 6.8; people 6.3; christmas 4.6; numbers for the shaders 4.0; street furniture 3.1; other 2.8.

Done when: every piece below is merged or dropped with its number.

1. Photographs in blocks. Merged (99f350ca): 13.7 to 3.4 MB when all four of the square were seen.
2. Full forms of landmarks are drawn up to 420 m and held up to 1,000 m. 14.6 of their 17.5 MB were not drawn. On r8/landmark-range they are held up to 550 m: 8.7 instead of 14.7 MB on the station square. One sees a light copy change from near: between 30 and 90 m 9 to 46 % of the pixels differ, windows lose their frames and columns bend. So a flight tells its goal when it starts, and the nearest is fetched first. Flight from above to the square, page four times slower: the clock tower and the Ateneum were 3.0 to 3.9 s late, down to 60 m; now they stand before the eye is within 420 m, in three of three flights. Without the order one flight in three was still 1.9 s late. A jump without a flight (less motion in the settings) still shows light copies for up to 1 s.
3. The great hall's light has 22 layers, 2 to 6 are used. On r8/hall-light-room it has ten places: 16.8 to 7.6 MB. Its board and the way signs are for whoever is inside.
4. Joined copies: the originals stayed beside them, 6.0 MB in the street that no draw ever bound. On r8/joined-sources they go after a while and come back out of the joined copy when somebody asks (6.3 to 0.5 MB). Another 1.1 MB is joined twice, for two programs of one mesh.
5. The colour of the sun map, 1 MB, is never read.

Notes:
- The painted ground by day stays as it is, packing it frayed the kerbs (gpu/blocks.js).
- A picture goes to the card when it is first drawn. A count can therefore miss one: the kiosk's was not yet there in two counts, and packed once somebody had looked at it.
- The same commit against itself differs by 15 % of the pixels at 905,850, where the sea fills the picture. Do not take that for a change.
- BC1, for cards without ASTC, was not looked at for photographs.

## Where it stands, 26 December 2026 (paused, usage limit)

**Range of the landmarks, r8/landmark-range d1bcf83a, not ready.** Held to 546 m, asked for by where the eye will be in 2.5 s. Station square 14.7 to 8.7 MB. Page four times slower, dev server, runs beside other work, three before and five after:
- Down from above the full forms come sooner: 2.2 to 5.0 s late before, 0.2 to 3.0 after.
- After a jump of 650 m to the coast the light copies show longer: 0 to 0.6 s before, 0 to 1.0 after, in one run about 1.5 s.
- tools/hand-in.js on it: tests and builds passed, `tools/phone-budget-check.js` FAILED. The reason was not looked at: its own change, the base, or the narrow limits. Pictures before and after were stopped before they were done.

**Signs and people's sheets in blocks, r8/packed-signs, finished.** 11.8 to 3.0 MB, counted on the station square against 7708a0b6: way signs 3.3 to 0.8, entrances 2.7 to 0.7, platform signs 1.7 to 0.4, faces and cloth 4.2 to 1.0 (phone sizes only, their 1254 pixels on a desktop do not fill blocks). The folds stay, they are directions. Entrances K and L from 4 m: 0.01 % of the pixels clearly differ, the text looks the same. The 3.4 % first seen at entrance L were the shadow of a lamp post, those of the compass level the steel of other branches: compare against the base you stand on.

## The five big owners, 26 December, evening

Street, day, 270 MB on 881703d3. Bound is what 120 pictures of the view at rest bound.

| Owner | Held | Bound | What the picture does not need |
|---|---|---|---|
| Painted ground | 33.1 | 11.1 | A block has 768 texels of about 1.6 m, no level is below a pixel's need. Only the one or two blocks within 300 m need it unpacked: about 15 |
| Houses | 34.0 | 15.8 | 16.6 are records of 32 bits. Some fields use 24 bits, others are metres of the city. A new layout may save 5 to 8 and changes shaders. The corners are small |
| Targets and shadow | 31.4 | 29.0 | 4.0 for the numbers of the shaders, filled to 0.09. 6.6 for four samples of colour that nobody reads |
| Vehicles | 16.3 | 9.1 | 3.9 insides of vehicles and 1.4 of their light with nobody near |
| Light of the city | 21.6 | 15.3 | By day it is the daylight, all four channels of the shade are read. A third of one map is never written on a phone: 1.5 |

All of it together is about 45 MB, so it does not lead to 150.

**Next, in this order**
1. Built (r8/lean-targets): the numbers of the shaders take 0.25 MB instead of 4. Targets of four samples that are neither stored nor read are memoryless where the browser offers it, 6.6 MB of colour. Chromium 158 does. Whether Safari on an iPhone does is not known. With the joined copies the street came to 242.8 MB.
   What failed first: a memoryless target that was deleted before its pass was sent, as with every change of the picture's size, stopped the page. The pictures of the hall and the coast found it, the proof did not. It has a case for it now.
2. Dropped: the painted ground of far blocks in blocks of 4x4, about 15 MB. Imitated in the page with colour and alpha on one line and six steps, no encoder was built. From the street, blocks beyond 300 m: 0.00 to 0.11 % of the pixels clearly differ, none of it ground. All blocks, low February sun: 0.01 % from 350 m, 0.11 % from 700 m, 5.15 % from 1,500 m, where edges of streets and lawns fray. Whoever pinches out of the street would need 8 or so full maps decoded and sent while the hand moves. Not tried: colour and alpha in blocks of their own.
3. Built (r8/insides-near): a phone lets the insides of buses and trams go when none of the kind was within 220 m for 30 s, nor picked, on offer, or at the goal of a flight. Seen from a seat they came back whole, the tram after 0.4 s, the bus after 0.2 s on a Mac. After a flight to the station square they were there 2 s before a bus came within 63 m. The gain is 1.6 MB for buses and 2.5 for trams, and 1.35 each for the light, but only where no line runs. Share of 60 to 90 s with one within 220 m: Viiskulma bus 94 %, tram 11 %. Kallio bus 1 %, tram 82 %. Station square 92 % both. So an ordinary street usually keeps one of the two.
   Calls in a picture, one pair of tools/phone-budget-check.js, base then branch: above by day 178.8 then 178.1, by night 180.8 then 179.9, street by day 438.0 then 440.3, by night 446.5 then 448.0. The one or two more in the street are one pair and not proven.
4. Counted by day at phone size, before the joined copies and the lean targets: station square 255.5 MB, Kallio 234.1, Punavuori 213.8. The weight is general, not the station's.
5. Built (r8/tight-records): the empty records of houses, 0.4 MB. Packing was dropped, see below.
6. The proposal for blocks behind the eye or far away is below.

## Records of houses, 26 December, night

**Built (r8/tight-records):** the sheets of a block lie one after the other in their tables, and the shops right behind the last wall. Before, each began on a row of its own. In eight blocks 12.51 to 11.96 MB, at the station square about 0.4. Checked in Node over those eight blocks: 57,178 walls, 635,648 numbers of roof edges and 3,928 shop bays that a corner names are the same bit for bit as before.

**Not built: packing.** Of 24 numbers of a wall only 5 are always whole, and they do not free a texel of four. Of 16 of a piece of roof equipment 2 are. Places, widths and colours fit neither 16 bits nor steps of a millimetre, a 1,024th or a 255th. So every smaller layout moves something, if only by little. 15 % of the texels of roofs are there twice, finding them would need a list of places, not tried.

## Proposal: what lies behind the eye or far away

Only counted, nothing built. Painted ground and shapes of the blocks in MB, phone size, day, without records, trees shared between blocks and joined copies. A block is 1,216 m wide, the distance is to its nearest edge.

| View | All | Beyond 300 m | Beyond 1,000 m | Wholly behind the eye |
|---|---|---|---|---|
| Station square | 48.4 in 6 | 22.5 in 4 | 8.8 in 2 | 0 |
| Kallio | 82.0 in 11 | 66.6 in 9 | 41.7 in 5 | 22.6 in 2 |
| Punavuori | 81.2 in 11 | 42.1 in 7 | 42.1 in 7 | 4.5 in 1 |

1. **Behind the eye: no.** At the square no block is wholly behind. Elsewhere one turns round in less than a second, and what was let go would have to be decoded and sent in that second.
2. **Beyond 300 m: no.** The ground frays when one rises, see above. For the houses 300 m are too near to say without pictures.
3. **Beyond 1,000 m: worth a trial, for ordinary streets.** At half the size it is about 4 MB at the square and 21 in Kallio and Punavuori. A pixel is about 1 m wide there. One has to travel some hundred metres before such a block is near, so there is time to bring it back, except when one rises. So only the shapes, not the ground: 1.4 MB at the square, 13 in Kallio, 11 in Punavuori.
   First question, by pictures: which parts of the shapes of a block beyond 1,000 m does any street view show, turned in eight directions? The block of the station alone holds 14.7 MB of shapes, and Kallio keeps it at 1,232 m.
4. **150 MB at the square is not to be had this way.** With all that is built it holds about 242, where the browser offers memoryless targets. The block one stands in and the four within 500 m are needed whole. The other two streets would come to roughly 200 and 185, an estimate from the counts above and not a measurement.
