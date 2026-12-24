# Long shadows for people, cars and trees in winter
status: active
branch: r5/transit
priority: medium
area: light

`lit-shader.js:50-53` caps ground shadows at 1.3 m per metre of height, right only above 37.6 degrees. At 14 degrees it should be 4.0. Buildings beside them have full length.

Done when: shadows reach a factor of about 4 and fade below that, without a cost that shows in the ride profile.
