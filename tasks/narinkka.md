# Narinkka has the paving and the masts it really has
status: ready
priority: medium
area: streets
branch: r8/narinkka

Our Narinkka is plain grey fan setts with a pattern of lamps from a rule. The orthophotos show a grid of joints, dark lines, a large circle and twelve masts.

**Measured** in the city's orthophotos (`Ortoilmakuva_2021_5cm`, `_2022_5cm`, `_2025_5cm`). The lines and joints found by the fit agree within about 0.15 m between the three years. The numbers are in `domain/narinkka.js`, in scene metres:

- Grid: dark lines meet at -221.42, 484.17, columns run along (-cos, sin) and rows along (sin, cos) of 0.591 rad, joints 4.494 m apart.
- Pale field from column -2 to 12 and row -2 to 12. Red-brown paving round it, known from column -3 to 13.4 and row -3.4 to 13.
- Dark lines about 0.2 m wide on columns 0, 6 and 12 and rows 0 and 12, a dark stone on every third joint. One more dark line runs along row -2.6 from column 7 to 12 and on down column 12 to row 0; it is not built.
- Circle round joint 5, 5: radius 30.95 m, line 0.15 m.
- Light joints: every second row clear (sRGB about 201 191 179), the others and the columns faint (189 179 167).
- Colours in 2025, sRGB: field 185 175 162, dark lines 127 117 106, circle 144 138 128, red-brown 167 154 145 in the north and 158 145 134 in the west. The Senate square in the same picture: 173 162 149.
- Masts on columns and rows -1, 3, 7 and 11, only the outer twelve. Two of them stand in the shade and were found in the brightened picture of 2022. Their form is an estimate.
- Small cubes in rows along the columns' direction, tones mixed. The size of a cube is not measured.

**Written, never run in a browser:** `presentation/narinkka-paving.js` (colour and the lie of the stones, no texture read), a uniform `narinkka` in `world.js` that is on for tile 9326-4742 only, the masts in `bake-squares.js`, `tests/narinkka.test.js`.

**Missing:**

1. `node bake-squares.js`, then `node bake.js`, and keep only the night maps of 9326-4742. Until then the second test of `tests/narinkka.test.js` fails, since `props/masts.json` still has the old lamps.
2. Look at it: views `-235,505,18,.4,.3`, `-227,515,75,.9,.3`, `-227,515,190,1.2,0`, by day, at night, in snow and on a phone. Nobody has seen the shader compile.
3. Card time against the commit before, in quiet, on this square and in a street of another tile: the ground of every tile but the station's carries the branch.
4. A section in ORTHO.md, the line about lamps in ARCHITECTURE.md, the table of shaders.

Done when: the three tests pass, the views above match the orthophoto, and a street of another tile costs no more than before.

Other squares, looked at in the orthophoto of 2025: Kasarmitori has two pale paths with borders that cross in the middle of red setts. The station square is even setts with one inlaid figure of about 7 m near its southern end. Kauppatori shows no pattern.
