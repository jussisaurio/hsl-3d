# One walks from Suomenlahdentie and Tynnyritie down to the metro at Matinkylä
status: review
priority: medium
area: station
branch: r8/stations

The trains stop at Matinkylä, but there is no station. Sources and estimates: `domain/metro-stations/matinkyla.js`.

Done when: one walks in at entrance D or E, down three escalators to the platform, onto a train and up again, at most 100,000 triangles and 100 draws at phone size below ground.

## Checked

- On foot from door D down to the platform and up again, wide screen and phone size, by day, and down at night. On board towards Vuosaari and off at Niittykumpu. By train from Niittykumpu, off, and up to the street at E. The trains are made up for the test.
- Below ground at most 99,797 triangles and 22 draws at phone size, at the foot of the last escalator with a whole train in view. After that a phone got 12 people on the way instead of 16. On the wide screen 130,281. No time per picture was measured, and nobody saw it on an iPhone.

## What failed

- The app asked for `hall-matinkylä-way-light.webp`, the file has no ä in its name, and the door stayed shut. Every test had passed. Now one checks that the light of each station lies where the app asks for it.
- Rays of the test found the crack at the end of the handrails, see `tasks/station-entries.md`.
