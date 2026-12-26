# One walks from Suomenlahdentie and Tynnyritie down to the metro at Matinkylä
status: active
priority: medium
area: station
branch: r8/stations

The trains stop at Matinkylä, but there is no station. Sources and estimates: `domain/metro-stations/matinkyla.js`.

Done when: one walks in at entrance D or E, down three escalators to the platform, onto a train and up again, at most 100,000 triangles and 100 draws at phone size below ground.

## What failed

- The app asked for `hall-matinkylä-way-light.webp`, the file has no ä in its name, and the door stayed shut. Every test had passed. Now one checks that the light of each station lies where the app asks for it.
- Rays of the test found the crack at the end of the handrails, see `tasks/station-entries.md`.
