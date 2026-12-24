# Hair and ears that hold up close
status: review
priority: high
area: people
branch: r7/people3

Since the second round faces, skulls and clothes hold up at arm's length. Hair does not: it is one thick shell with a sawtooth where it meets the forehead, so short hair looks like a knitted cap, and ears are flat discs without a fold. Both are the first thing seen from the seat of a bus.

Done when: in pictures at 50 cm, 1 m and 3 m, by day, at dusk and under a street lamp, short, long, curly, grey and thinning hair cannot be mistaken for a cap; the hairline thins out into skin instead of ending in teeth; ears have a rim, a fold and a lobe and let some light through from behind; no figure costs more triangles or bytes than today at 10 m and beyond; the time of a full bus stays within 3 %.

Notes: ideas are a few layers of cards with a strand mask over a scalp that is painted in the colour of the hair, highlights across the strand (two shifted lobes), alpha to coverage for the edge, a fringe that casts a soft shadow on the forehead. A shader that covers many pixels must not have a loop with a break or a call that the compiler does not inline.

Result, measured: a near figure has 6,924 triangles and 173,768 bytes (before 6,930 and 173,868), the middle one from about 25 m has 2,658 triangles (before 2,673), the far one is unchanged. A full bus by day takes +0.2 % ± 0.4 to draw (`compare.js --ride bus::passenger --loads 2`), no difference beyond the noise. No timing of a street crowd was made.

How it works: the shell lies on the skin at the hairline and fades in over the distance from it, over a scalp painted strand by strand. The grid of long hair, which short hair used to hide, now forms two thin layers of strands over the crown. One person in five has curls, some older men thin hair around the whorl. The folds of an ear are relief per pixel. Riders in cabins got the same hairline and shaded folds without more triangles.

What failed:
- The normals of the hanging curtain pointed inwards at first, and loose hair was black from behind. A test reads the shader's formula now.
- Simplifying the middle figure on the resting grid of strands gave it 35 triangles too many. It is simplified in the shape of the hanging curtain.
- Pulling the sides of the thin shell inwards sank it under the scalp, which showed as a pale patch at the temple.
- Large bumps for curls gave the head corners. The curls are in the strand mask, the outline moves by 2 mm only.
- An orange strip under the hairline at dusk, older than this round, was blamed on the sun and then on the lamps. A picture of the single terms ruled out both. It went away when the hair was made to shade the forehead without daylight too.

Still weak:
- At 3 m black hair at dusk is a dark shape with few visible strands, and curly hair of women looks a little like fur. For these two "cannot be mistaken for a cap" is not fully met.
- Nor is it for riders in a cabin: the hairline thins out now, but the shell stands about 6 mm off the head with a smooth crown, so short grey hair on the next seat still looks a little like a cap. That needs layers of strands as on the street, and a close rider has 456 triangles at most. Ears let no light through there. On the street they do so in sunlight only, not in front of a lamp.
- At 50 cm the background shines faintly through a face, before and after this round. At 1 m a test picture showed none. The likely cause is the fade in front of the lens (`lensFade`), not verified.
