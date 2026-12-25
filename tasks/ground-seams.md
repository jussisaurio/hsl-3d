# Ground that fits together at the seams
status: review
priority: medium
area: ground
branch: r8/banks

The critic's third walk (#947 to #956, pictures in the critic's folder) found places where the ground falls apart: a pointed stub of asphalt and sand on the quay before the Palace (chk-palace), loose kerb pieces on the slabs at the Suomenlinna gate (suo-gate), puddle-shaped ends of the rail yard (old-yard), dormer roofs that turn black near tram 40-452. From `snow-banks-light`: a car that stops in the last 15 m of its lane looks like a ghost (275, 847), and a van at (58, 584) drives into a walker instead of braking.

Done when: each of the six places has a picture before and after without the fault, the cause is fixed as a class (the same fault elsewhere goes too), no view costs more than 1 % more, and all tests pass.

## What was wrong

- **The stub on the quay.** The ground map paints roads with round ends, the strips on top end flat. Wherever a road stops, half its width of asphalt stuck out. Of 5,080 such ends in the 56 tiles 1,942 stuck out, now 183, and those looked at are a single pixel at the end or an asphalt yard beside it.
- **Sand on the quay.** The photograph shows warm, pale paving, which the colour rule of `bake-soil.js` calls sand. Within 60 m of a harbour wall it is hard ground now: 4,683 cells in 6 tiles. The Olympia terminal and Katajanokka had the same fault.
- **The rail yard.** Ballast lay only 2.3 m to each side of a track, so its end was a row of round tips, with crumbs of sand and slabs between them. Gaps up to 10 m between ballast are closed, and it goes on for 14 m along tracks that run under a deck.
- **The gate at Suomenlinna.** The loose pieces were the inner edge of the coping: 7 cm above the slabs, and of dark granite. The slabs lie 5 cm higher now, the coping stands 2 cm above them, and its edge has the material of the slabs. Only heights inside the landing changed.
- **The dormers.** Pieces on a roof are darkened near their foot, and a cover plate of 9 cm is nothing but foot. What faces up is no longer darkened. In rain at dusk the plate had the colour 14,17,24 beside a roof of 21,28,44, now 21,28,38.
- **The two cars** are left to `r8/traffic`, as decided by the lead. Bridges reports both as closed there in c1e86a3f. Not checked here.

## Checked

- Pictures before and after with the cameras of the critic for the four places of the ground and the roof, and of the Olympia terminal from the air.
- Expected cost: none in the picture. No mesh, draw or texture was added, the street strips have 60 triangles fewer of 230,856, and the shader of the roof pieces has one comparison more. Painting the ground of a tile takes as long as before (387 and 379 ms at the mean of 56 tiles, on a busy machine). Frame times were not measured.
- 1,291 offline tests and the architecture check pass at 516a888c, and `tools/link-check.js` finds no shader fault.
- Joined with r5/join at 377ebd54, 1,343 of 1,344 pass. `tests/reflection.test.js` failed once in the full run and passes 25 times of 25 alone. It waits 40 ms of real time for a shader and uses none of the files changed here. The pictures and the shader check are from before the join.

## What failed or stays open

- Shortening the roads in the plan as well repaved whole yards, because the surface of a yard is chosen from the outline of its region. Only the painting is shortened.
- The first test of the road ends passed while the stub at the Olympia terminal was still there. Three causes, found by counting all ends of the city: a tunnel counted as the continuation of a road, side roads often meet a road without a common point, and a road took its own line for another one.
- A distance to the water alone would have paved real bare ground at Jätkäsaari and the paths at Suomenlinna. `bareWalls` in `bake-soil.js` names those two walls. This was judged by eye in the photographs, and a new wall needs the same look.
- `props/soil.json` was not baked anew. The rule was applied to the stored cells, because the baker no longer gives the stored file: about 14,300 of 380,000 visible cells differ without any change of the rule, since `ground-cover.js` has moved on since the last bake. A full bake needs a look at the whole city and is a task of its own.
- The quay before the Palace is one large, plain area of asphalt now. The real one has parking bays, which are not in the data.
- At the gate a thin bright line remains along the coping in low sun.
- `public/yards.bin` depends on the painted ground and was baked again.
