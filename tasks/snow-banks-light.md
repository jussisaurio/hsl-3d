# Ploughed snow in the light of the street, and cars that stay solid
status: review
priority: medium
area: streets
branch: r8/banks

Two small things from the pictures of the release of 25 December, 02:00 (street at night in snow, `shots/front/n1.jpg`):

1. The ploughed bank beside the tram track is flat grey while the snow around it glows in the lamp light, its edge is a row of streaks like dry grass, and it covers half of a painted 30. Real ploughs leave the lane free and pile at the kerb or between track and lane where there is room.
2. A simulated car fades to a pattern of holes when somebody walks past within 45 cm (`clearance * 3` in `simulation/traffic-motion.js`). A car that stands at a crossing must stay solid. Fading is only for a real tram or bus that arrives inside a simulated car.

Done when: pictures of three streets at night and one by day in snow show banks lit like the ground beside them, with soft edges, no bank on a painted sign or crossing; and a car at a crossing with people around stays solid in a test and in a picture. No time added to the street view.

## What was wrong

- The bank on the lane came from a second mesh. "City lines", for views from the air, borrows the vertices of the street strips with a few of their triangles, and `snow-banks.js` took every mesh with a `lane` attribute. The edges of those few triangles became kerbs inside the lanes. Only the mesh called `streetName` counts now. A painted speed limit also keeps a bank away.
- The bank reflected a fixed dark ground at night and took no light from lamps. It now reads the lamp field once per vertex and has the ground tone of a lit street where lamps reach it.
- The streaks came from noise that was sheared by height. It is rolled out along the slope, and both feet fade into the ground, so the banks are blended now.
- Cars: the distance to people no longer counts for the opacity. A moving car still disappears while somebody touches it, as a cyclist can.

## Checked

- Night in snow at 245,420, 351,723 and 146,1465, day in snow at 245,420. Cars that stood with somebody within 45 cm, by day, 50 seconds from 60,560 and from 351,723, looked at six times a second: a car at the zebra at (192, 745) was faded in all 9 looks, down to 6 %, and is solid in all 9 now, also in the pictures of one instant.
- Time at night in snow, M4 Pro, 72ddd68f against this branch: at 245,420 2.94 and 3.04 ms, no difference beyond a noise of 8 %. At 351,723 3.00 and 3.05 ms, 1.6 % ± 0.3 slower. So the aim of no added time is missed there by about 0.05 ms.

## What failed or stays open

- The first unit test for the cars passed while a picture still showed a faded car at (275, 847). That one has another cause: it had stopped for somebody 1 m before the end of its lane, and every car fades over the last 15 m. Not changed.
- A first rule hid a moving car only when somebody was deep inside it. `tests/cycling.test.js` found riders inside visible cars.
- Still hidden: a van at (58, 584) rolls into a woman who then walks through its body, and fades in again behind her. The fault is that it does not brake for her, not the fading. The task's rule, only for a tram or bus, therefore holds for cars that stand solid, not for one that drives into somebody.
- Full warmth on every bank at night was wrong in dark streets: the bank was beige beside a blue pavement.
- Beyond the lamp field, from 55 to 95 m, the bank takes half of the warm tone, which is a guess and not a reading.
