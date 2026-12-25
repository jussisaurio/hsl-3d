# Daylight as in a photograph
status: ready
priority: high
area: image

The critic's second round (forum #1744, points 1 to 3) puts the light of the day first. Roads are nearly black beside glowing cream walls, shaded asphalt is darker at noon in June (33) than on a December morning (55), in rain the walls (204 187 151) are brighter than the sky (160 158 160), and haze takes the contrast from 150 m on.

Measured in a photograph of Kaivokatu under broken cloud, everything in the same shade: asphalt 81 to 112, the cream front of the Ateneum 65, dark granite 38, cloud 247. In ours the shaded wall is 3.2 times as bright as the asphalt.

What the code does, read but not tried:
- `streetLight()` in `look.js` opens the eye only below a low sun, and by one factor for pale paint and dark road alike. Under cloud it multiplies by 1.30 1.20 1.05, warm on paint that is warm already.
- The fill light does not ask which way a surface faces. In shade a road sees much more sky than a wall. `cityLight()` returns the open share relative to a surface that faces the same way, so this difference is lost.
- `shown()` in `lit-shader.js` deepens the darks, and the curve in `finish.js` (.26 by day) does it again.
- The tone of asphalt in `domain/paving-layers.js` is .29. Sunlit asphalt in photographs is nearer to .42.
- `hazeShare()` in `sky-uniforms.js` hides about 16 % at 400 m, and up to 70 % looking into a low sun.

Way to go: open the eye by a curve that lifts darks more than lights, give the fill its share by the way a surface faces, make cloud light neutral, brighten the asphalt, thin the haze below 600 m. Every outdoor material goes through `airlight()`, so all of it is a few lines in shared code.

Done when: shaded asphalt in June is not darker than on a December morning, wall to asphalt in shade is below 2, the sky in rain is brighter than every wall and red minus blue on that wall below 20, contrast from Hotel Torni is above 26 in June, and street, rooftop and aerial are not slower.

Notes:
- Nothing is changed yet.

## Live since b1ae014c

| | before | now |
| --- | --- | --- |
| Asphalt in the June sun | 94 | 123 |
| Asphalt in the June shade | 38 | 71 |
| Asphalt in the December shade | 61 | 87 |
| Wall to asphalt in winter shade | 2.8 | 1.6 |
| Sky in December rain, against a wall of about 165 | 164 | 187 |

Street, rooftop and aerial: no slower than 0.02 ms.

## Open

- Shaded asphalt in June (71) is still darker than in December (87), so the first point of the list is not met.
- Contrast from Hotel Torni was judged by eye, not measured. From 850 m above, the city looks a little flatter than before.
- Bare trees in winter still have a few soft grey patches where several sprays of twigs overlap. Sharper sprays and dropping those seen edge-on made them fainter, not absent.
