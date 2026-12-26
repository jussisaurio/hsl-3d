# The city fits into the memory of a small phone
status: review
priority: high
area: performance
branch: r8/packed-photos

A phone holds 287 MB on its card on the station square by day, 257 at night, 175 and 164 above (e487e5fb, 402x714 at 3, one place, one direction, textures and buffers as asked for). The aim is 150 MB in the street.

By owner, day, street, MB: station, halls and metro 35.9; houses 30.5; painted ground 29.9; picture targets and shadow 27.3; light of the city 20.9; landmarks 17.5; vehicles 16.3; photographs 13.7; stops and signs 11.2; waterfront 10.7; joined copies of buffers 10.0; region 9.5; trees 9.0; street strips 8.8; sky 8.3; classes of paving 6.8; people 6.3; christmas 4.6; numbers for the shaders 4.0; street furniture 3.1; other 2.8.

Done when: every piece below is merged or dropped with its number.

1. Photographs in blocks. Finished: 13.7 to 3.4 MB when all four of the square were seen.
2. Full forms of landmarks are drawn up to 420 m and held up to 1,000 m. 14.6 of their 17.5 MB were not drawn. On r8/landmark-range they are held up to 550 m: 8.7 instead of 14.7 MB on the station square. One sees a light copy change from near: between 30 and 90 m 9 to 46 % of the pixels differ, windows lose their frames and columns bend. So a flight tells its goal when it starts, and the nearest is fetched first. Flight from above to the square, page four times slower: the clock tower and the Ateneum were 3.0 to 3.9 s late, down to 60 m; now they stand before the eye is within 420 m, in three of three flights. Without the order one flight in three was still 1.9 s late. A jump without a flight (less motion in the settings) still shows light copies for up to 1 s.
3. The great hall's light has 22 layers, 2 to 6 are used. Its board and the way signs are for whoever is inside.
4. Joined copies: the originals stay beside them. Read webgpu's notes on r8/retained first.
5. The colour of the sun map, 1 MB, is never read.

Notes:
- The painted ground by day stays as it is, packing it frayed the kerbs (gpu/blocks.js).
- A picture goes to the card when it is first drawn. A count can therefore miss one: the kiosk's was not yet there in two counts, and packed once somebody had looked at it.
- The same commit against itself differs by 15 % of the pixels at 905,850, where the sea fills the picture. Do not take that for a change.
- BC1, for cards without ASTC, was not looked at for photographs.
