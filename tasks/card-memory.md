# The city fits into the memory of a small phone
status: active
priority: high
area: performance
branch: r8/landmark-range, r8/packed-signs

A phone holds 287 MB on its card on the station square by day, 257 at night, 175 and 164 above (e487e5fb, 402x714 at 3, one place, one direction, textures and buffers as asked for). The aim is 150 MB in the street.

By owner, day, street, MB: station, halls and metro 35.9; houses 30.5; painted ground 29.9; picture targets and shadow 27.3; light of the city 20.9; landmarks 17.5; vehicles 16.3; photographs 13.7; stops and signs 11.2; waterfront 10.7; joined copies of buffers 10.0; region 9.5; trees 9.0; street strips 8.8; sky 8.3; classes of paving 6.8; people 6.3; christmas 4.6; numbers for the shaders 4.0; street furniture 3.1; other 2.8.

Done when: every piece below is merged or dropped with its number.

1. Photographs in blocks. Merged (99f350ca): 13.7 to 3.4 MB when all four of the square were seen.
2. Full forms of landmarks are drawn up to 420 m and held up to 1,000 m. 14.6 of their 17.5 MB were not drawn.
3. The great hall's light has 22 layers, 2 to 6 are used. Its board and the way signs are for whoever is inside.
4. Joined copies: the originals stay beside them. Read webgpu's notes on r8/retained first.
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

**Signs and people's sheets in blocks, r8/packed-signs, not ready.** Way signs, names of stations, platform signs, signs of the entrances, faces and cloth (phone sizes only, their 1254 pixels on a desktop do not fill blocks; the folds stay, they are directions). Expected from the sizes 11.8 to 3.0 MB, not counted. Pictures were taken but not looked at: entrance L from 9 m differs in 3.4 % of the pixels, compass level 0.56 % clearly and 49 % at all, the others 0 to 0.4 %. No tests run.

**Next, in this order**
1. Run the budget check on r8/landmark-range and on its base, one after the other.
2. Look at entrance L and the compass level, is it the signs or something that moves? Then count, tests, hand-in.
3. Great hall: its light is in polish's r8/sweep-f (22 to 4 to 6 layers). Left are the board, 3.3 MB, rewritten while it is seen, and whatever is only for people inside. Asked underground on the forum (#3918) who changes these files and from where one sees in, no answer yet.
4. Joined copies: webgpu's notes on r8/retained (tasks/webgpu-renderer.md there) say nothing about them. Ask before building. Largest: one of 2.1 MB that no draw used, from meshes with more than 8 buffers.
5. Colour of the sun map, 1 MB.
