# See the aisle and the people when you get on
status: review
priority: high
area: rides
branch: r8/glide

The critic (forum #1746, point 10) boarded tram tn-0 at noon in June (`?sky=2026-06-21T12:00`, key J). The back of a seat fills a corner of the view, nobody sits in sight, and the street outside looks like evening.

Read in the code (38e4f273): `domain/coach.js` puts the eye 9 cm from the window of the first right-hand window seat and aims it 4.85 m out through the glass and only 3.48 m forward, so more than half of the picture is the window beside the seat. The seat in front is emptied on purpose (`seatAhead`), so its bare back stays. The passengers and the aisle are on the other side, outside the picture.

Done when: the first view on board shows the aisle or a passenger and no seat back in the foreground, in bus, tram, train and metro, upright and wide; and by day the mean brightness of the street through the windows is above that of the cabin in the same picture, measured at noon in June and in December.

Built:

- **Seat.** The visitor sits in the first window seat behind the middle door (`compileCoach`: `behindDoor`, the bay ahead is `accessible`). Bus slot 48 instead of 12, 15 cm higher than the front rows; tram slot 32 instead of 12, opposite four people who face backwards. Layouts without such a seat keep the old rule.
- **Aim.** Along the car, 15 degrees towards the aisle (12 upright), instead of 49 degrees out of the window. The street is still 30 % of the picture (66 % before), but only 6 % upright.
- **Own row empty.** The first try showed the neighbour across the aisle as a huge head cut by the edge of the picture. Nobody sits in the visitor's row now: 19 instead of 20 passengers in the bus, 40 instead of 41 in the tram.
- **Light.** By day the saloon gets 57 to 59 % of its former daylight and about 60 % of its lamp light (`saloonLight`, `carriageLight` in `interior-finish.js`), measured against the new daylight of r8/christmas. Patches of sun, screens and lamp covers are unchanged, and so is the night.
- The coffee cup moved 19 cm back. It would have hung at the edge of the door.
- Train: the first view already stood in the aisle and only got the light. Metro: unchanged, shares the light of the train and was not photographed above ground.

Mean brightness in the picture (0 to 255), street / cabin. The split of the pixels comes from rays against the body model:

| First view | before | new daylight (3882bba8) | with the new house colours (5507490e) |
|---|---|---|---|
| tram 40-417, noon in June | 134 / 93, other aim | 124 / 96 | 124 / 96 |
| tram, noon in December | 143 / 99, other aim | 134 / 101 | 136 / 101 |
| bus 22-1526 in the shade, June | 85 / 79, other aim | 108 / 95 | **84 / 93** |
| bus, December | 133 / 82, other aim | 127 / 93 | 99 / 91 |
| train 90-1012, June | 120 / 124 | 117 / 109 | 114 / 108 |
| tram upright, June | 137 / 105, other aim | 103 / 98 | 101 / 98 |
| bus upright, June | 92 / 95, other aim | 110 / 101 | **71 / 100** |

**Not met in one place:** the bus stands in the shade beside a house that was pale stone and is dark red brick since the house colours. There the cabin is brighter than the street in June. A cabin dark enough to beat that paint would be gloomy everywhere else, so it was left. Each figure is one picture at one place.

With the new aim but the old light the cabin of the bus was brighter than the street (92 / 104), upright in both vehicles (97 / 106 and 100 / 112).

Cost, on a quiet machine at 1280 x 720, whole picture under continuous load, old and new view in turns:

| | old | new | rounds |
|---|---|---|---|
| tram 40-417 | 4.03 ms | 4.13 ms, no difference beyond the noise (median +0.09, sign changes) | 14 |
| bus 22-1526 | 2.51 ms | 2.76 ms, **+0.25 ms or 10 %**, dearer in all rounds | 14 |

So the bus is above the limit of 5 %. Timed apart, the new seat costs 0.05 ms and the new aim 0.03 ms, both together 0.22 ms: one looks through the whole car and out on both sides into the open square (161 calls and 575,000 triangles instead of 114 and 411,000, mostly the station roofs, street and trees) where a house front 5 m away used to fill the picture. Taking it back means the old aim, and with it the empty view. Two earlier measurements (GPU timer per frame, one of them beside running tests) were too noisy to decide anything. Not measured: other places, phones, and the light by itself (only constants changed). The bus interior has 430 triangles less, that of the tram 392.

What failed: turning the upright view outwards (2 degrees instead of 12) showed no more street, because the post and frame of the door cover it. `tests/cabin.test.js` used to demand the grip of the seat in front at the edge of the picture; it now demands that no seat back stands closer than 1.5 m.

Not here: the daylight itself (`look.js`, `lit-shader.js`, `finish.js`, `sky-uniforms.js`) is being changed by the coordinating session.

Checks: 1,491 of 1,491 tests, link check and pages build (456,316 bytes of opening scripts) on 5507490e. The seat switch and ride camera checks ran on 3882bba8 and pass.
