# See the aisle and the people when you get on
status: active
priority: high
area: rides
branch: r8/glide

The critic (forum #1746, point 10) boarded tram tn-0 at noon in June (`?sky=2026-06-21T12:00`, key J). The back of a seat fills a corner of the view, nobody sits in sight, and the street outside looks like evening.

Read in the code (38e4f273): `domain/coach.js` puts the eye 9 cm from the window of the first right-hand window seat and aims it 4.85 m out through the glass and only 3.48 m forward, so more than half of the picture is the window beside the seat. The seat in front is emptied on purpose (`seatAhead`), so its bare back stays. The passengers and the aisle are on the other side, outside the picture.

Done when: the first view on board shows the aisle or a passenger and no seat back in the foreground, in bus, tram, train and metro, upright and wide; and by day the mean brightness of the street through the windows is above that of the cabin in the same picture, measured at noon in June and in December.

Not here: the daylight itself (`look.js`, `lit-shader.js`, `finish.js`, `sky-uniforms.js`) is being changed by the coordinating session.
