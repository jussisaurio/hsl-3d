# A tram that passes in low sun drags its shadow over the pavement, up the wall and over the people
status: active
priority: high
area: light
branch: r7/shade2

Buses and trams near the camera darkened only the ground, with one straight rectangle that stopped at a sun 14 degrees high and faded below it, which is every winter day. Walls, people, cars and other trams took nothing.

Done when: with `?sky=2027-03-05T12:20` a tram on Pohjoisesplanadi has one unbroken shadow from the kerb over the pavement onto the ground floor, in a bend it follows the sections, nothing appears or goes at once as a tram comes or leaves, and the street view costs at most 2 % more.

How it works: `coach-shade.js` holds each rigid section of the three nearest buses and trams as a box (nine at most) in uniforms, and `sunVisibility` in `sunlight.js` asks each box for the length of the sun ray in it. All materials that use `sunlightGLSL` get it at once. There is no texture and no extra pass, and by night and from the air `castCount` is zero. The rectangle in `roadResponse` is gone.

Notes:
- A section skips points inside its own box. Its cabin and its skin have their own light.
- A quarter of the light comes through the two rows of windows, as a paler band on the wall.
- `coachShare` lets a shadow fade before its coach leaves the list of three, by distance or because another comes closer. The card on the ground takes over the rest.
- Contact shade, window light and headlamps on the road used to stay straight under a bent tram. They bend with it now (`coachJoints`).
- Not done: trains, the metro and ferries keep their cards on the ground only. Cars keep theirs too, their shadow rarely reaches a wall.
- Failed: a loop over the coaches around one over their sections, with an exact test of how far the shadow reaches. It rejects far more pixels and still cost +14 % and +38 % a frame in two street views, against +2.2 % and +1.6 % for one flat loop, because the compiler no longer inlines the function. Measure every change to `coachSun`.
- Dead end: the pictures at `sky=2027-01-25` show nothing, because the houses across the park shade the whole street then.
