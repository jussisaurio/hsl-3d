# Get on the metro at Kalasatama, Kulosaari and Herttoniemi
status: review
priority: high
area: rides
branch: r8/platforms

Metro trains stop at these three stations at nothing: there is no platform. Step 3 of `metro-ride.md`.

Done when: at each of the three a visitor walks from the street up or down the mapped stairs to a platform at the height of the carriage floor, with its real outline, edge line, tactile strip, name in Finnish and Swedish, benches, lamps and waiting people, by day and by night. No view gets more than 1 % slower, no pause is longer than 50 ms, and nothing of it is in the opening scripts.

Known (OpenStreetMap, extracts of 25 December 2026):

- Outlines of the platforms. Kalasatama has two at the sides (ways 1069671584, 1069671585), Kulosaari (197541555, 197541556) and Herttoniemi (35744447, 560115506) one island each.
- Kulosaari: the hall lies west of the platform on the street floor, with a lift (mapped at 8.8 m) and an escalator of 11 m. Two emergency stairs in the east. A roof covers the platform and both tracks.
- Herttoniemi: the platform and 230 m of track lie one floor below the street (layer -1, tunnel). Entrances A, B and C, four stairs, two escalators, two lifts.
- Kalasatama: covered, two floors above the street. Two shafts with stairs and lifts near the western end, the shopping centre at the eastern end.
- All have benches, bins, lamps and departure boards.

Agreed with metro (forum #1886, #1892): platform 1.05 m over the rails, edge 1.65 m from the middle of the track, both from `domain/metro-line.js`. Doors and boarding are built in `metro-ride.md`.

Heights (all in metres over the sea, estimates unless marked):

- Kulosaari: rails 12.5 to 12.8, platform 13.7. The mapped lift stands at 8.8 on the street floor, and 11 m of escalator rise about 4.8 m, which also ends at 13.6. The hall keeps the measured top of 16.3.
- Kalasatama: rails raised from 8.9 to 12.4. The podium of the shopping centre ends at 11.5, so the trains ran inside of it. The survey of the city has the roof of the middle block at 18.4 and of the western stair at 17.7 (measured), the road beside lies at 11.8 to 13.8 (measured). Two storeys of mapped stairs start on the street at 4.8.
- Herttoniemi: rails lowered from 12.3 to 7.0 and covered from x 4964 to 5210, as the map says (layer -1, tunnel). The mapped stairs of 8.5 m rise 3.75 m from the platform to the street at 11.8.

What failed:

- A hall cut out of the terrain: the grid has a point every 16 m, the hall is 5.5 m wide. The rooms are drawn over the hill instead.
- The first roof of Kulosaari at the height of the map (16.0): trains stuck through it.
- Rails at 7.6 before the western mouth of Herttoniemi: right for the eastbound track, 0.8 m under the ground of the other one. 8.2 clears both.
- The bored tunnel of `metro-tunnel.js` in the mouths of Herttoniemi: its crown of 4.9 m stood out of the street. Portals now take their height from the ground behind them.
- Walkers stopped 2.5 m before the street door of Kalasatama. The roofs of the survey keep 1.5 m for the camera in cells of 2 m, so the floor of a hall now goes on 4.6 m outside. The tests had only asked our own plan. A walk in the real page found it.
- The land inside the halls (up to 1.7 m over the floor at Kulosaari, 3 m at Kalasatama) lifted walkers against the ceiling and was drawn over the floor. See `cut` and `layLand`.
- An orbit camera does not show a hall: it stays outside of it. Walk there for a picture.

Not known, so left plain: colours and materials, shapes of roofs except their outline, the eastern exits of Kalasatama into the shopping centre and the emergency stairs of Kulosaari.

Missing:

- **Herttoniemi has no platform.** Trains stop there in a dark tunnel. A first version of the hall, its four stairs and two street halls inside the houses of the map is on the branch `r8/herttoniemi` (f23eac4b). It was written but never tested and never looked at. It needs: the tests of `tests/surface-stations.test.js`, pictures on foot and from a ride, the handover from tunnel to hall in `metro-ride.js` (`halls`, the shape is agreed in forum #2016, nobody has written it), and people in the scene of a ride.
- Boarding on foot and opening doors, see `metro-ride.md`.
- Frame times of the two stations are not measured.
