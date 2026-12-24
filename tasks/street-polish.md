# What a visitor sees first at street level
status: review
priority: high
area: street
branch: r6/polish

Found by critic on the live site, 24 December, with pictures on the forum (topics #224 to #228):

- The snow bank on Kaivokatu lies in the driving lane as a smooth tube and ends on a zebra crossing.
- Shop windows show flat dummies like bowling pins, some cut by a wall.
- Open water behind the stone rim of the basin in the South Harbour.
- The left turn arrow on Kaivokatu is a broken star.
- Planters bloom beside the Christmas wreaths.

Done when: each has a picture before and after from the same camera, looked at by day and at night, and the time per drawing in the street view is not higher than before.

Causes and cures:

- Snow bank: the bank followed the edge of the mapped road, which lies hidden under the wider asphalt traced from the photograph. The edge of the widest asphalt is the kerb now. Zebras, tactile paving and paint keep it away, and it runs out at both ends.
- Shop windows: the room was no wider than its pane, and its lamp was chosen from the wall and not from the view. Shops show a blurred room now, without figures and goods. Halls choose their lamps in the same way.
- Quay: coast, vector water and orthophoto agree, so the stone stayed. The painted sea was 1.6 m too wide by day. The same strip showed behind the rock in Kalasatama (#265) and is gone there too.
- Arrow: its head was wider than the branch that carries it. Left, right and combined arrows are measured on the orthophoto.
- Planters: the models had no season. Boxes on balconies had the same fault.

Time per drawing (190aabdb against 173f6aba, day, 1440x900 at density 2): street 4.51 and 4.53 ms (+0.5 % ± 0.3), Esplanadi with shop windows 8.04 and 8.03 ms (no difference beyond the noise). The number of draws and triangles is the same. The view with snow and the night view are not timed.

What failed:

- The first planters still bloomed in December with a green test: `season.value` is an array, `.x` of it is undefined, and the test gave the number directly. The test goes through `setSkyTime()` now.
- Shop lamps 40 cm thick with a steep fall of light: white pills in a black room. Thin lamps and more light on the walls made it a room.
- Lamp light alone on the quay stone at night made it as dark as the asphalt. It needs a little more sky.

Still weak:

- Finding the kerbs of a tile takes 107 to 158 ms in all, in steps of at most 4 ms (node, three tiles in the centre). It runs once per tile and only in snow. The first version had steps of 10 to 23 ms.
- A shop window shows the same kind of blur for every shop of a trade.
- On Kaivokatu a dark patch of bare asphalt shows in the snow at the corner on the right of camera 245,420,22,.225,1.53. The bank used to hide it.
- Planters stand too close together in places (#278). That is the work of bake-street-kit.js.
