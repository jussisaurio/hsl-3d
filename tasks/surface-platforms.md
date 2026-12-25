# Get on the metro at Kalasatama, Kulosaari and Herttoniemi
status: active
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

Open:

- The rails at Kalasatama and Herttoniemi are estimates that do not fit the ground and the measured buildings (forum #1918).
