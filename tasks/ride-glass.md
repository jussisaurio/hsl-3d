# The night outside a tram window is Helsinki, not the lamps of the tram
status: review
priority: high
area: rides
branch: r7/shade2

`?ride=tram&view=passenger` opens at 21:35, and it is the ride most people take first. The side window showed two broad reflected tubes, a yellow band of the handrail and a grey veil from the ceiling and the far wall, all over a dark street (critic, forum #540).

Done when: in `?ride=tram&view=passenger`, `?ride=bus&view=passenger` and `?ride=train&view=passenger` the lamps are thin, sharp lines in the pane, a lit front outside is as bright as beside the pane, and with `&rain` the drops hold sparks of the street lamps.

Notes:
- The veil came from two places in `interior-finish.js`. `mirroredCabin` returned ceiling, wall and rail at half the brightness of a lamp, and the cover was encoded with a power below one, which lifts dim values most. A pane returns a few percent, so everything but the tubes is now a hint and the cover is nearly linear.
- The mirrored tube is 4 cm wide behind a dim 11 cm cover, filtered with the pixel. It is dimmer near the cab, where drivers switch the front of the saloon down.
- Trains: `vehicles.js` set the opacity of the pane after the reflection was mixed in and so threw the mixed value away. It is set first now.
- Drops: the street probe alone gave hardly any light in a dark street, because it holds four horizontal faces without the lamps. The nearest lamp of the lamp field, which the cabin reads already, now hangs upside down in each drop.
