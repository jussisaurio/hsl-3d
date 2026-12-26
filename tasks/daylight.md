# Daylight as in a photograph
status: active
priority: high
area: image
branch: r8/daylight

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

## Second round (branch r8/daylight)

What is built:
- `domain/daylight.js` works out sun and sky in lux from the height of the sun and the cloud, and one exposure. Sources: IES Lighting Handbook (illuminance), Kasten and Young 1989 (air mass), Leckner and Angstrom (what the air lets through, worked out over the whole spectrum for the colours of a screen), Lee and Hernandez-Andres 2003 (dusk), CIE overcast sky after Moon and Spencer 1942. How far the camera opens (`white`, `dim`, `follows`, `balance`, `film`, the weights of its meter) is chosen by eye.
- One curve by day in `shown()`. `relight()`, the six corrections in `streetLight()`, the contrast and colour boost by day in `finish.js`, the tint of snow and the warm light that every wall added for itself are gone.
- About 25 open-air materials had their own colours for shade and sun. They share `skyTone` and `sunTone` now.
- About a third less haze below 600 m, and a narrower glow around a low sun. A closed cloud deck is as bright overhead as its light says.

Middle of three colours, 0 to 255, efc774fc against 65d13eca:

| | before | now |
| --- | --- | --- |
| Paving in Kallio, June, sun and shade | 139 and 100 | 164 and 72 |
| Carriageway there, sun and shade | 96 and 39 | 126 and 59 |
| Snow on Senate square in March, sun and shade (7720cd96) | 223 and 153 | 247 and 112 |
| The same on 25 December, sun 6 degrees high (7720cd96) | 224 and 222 | 223 and 215 |
| Asphalt in the December shade | 102 | 85 |
| Sky overhead in rain, against the brightest wall measured | 184, 164 | 202, 158 |

What failed:
- The first exposure was a stop too dark, the second still too dark in winter and evening shade.
- A sun colour from three single wavelengths gave lemon yellow walls. The whole spectrum is warmer, at 6 degrees more gold than orange.
- Less haze into a low sun turned the far city olive. The glow is narrower and stronger now.
- Contrast from Hotel Torni did not grow in numbers with the thinner haze: spread of brightness in the far city 31.5 before, 31.4 now in June, 24.0 and 24.3 in December. The first list measured in another way, so its 26 and 12 are not comparable.

Open:
- Asphalt in the December shade (85) stays lighter than in June (59 to 72 in Kallio). The light values say so, accepted.
- Level snow under a sun 6 degrees high differs by colour more than by brightness, for the same reason.
- Second step: `surface-platforms.js`, `metro-tracks.js`, `crowd-paint.js`, `rooms.js`, `gulls.js`, `palace.js` and people far away in `world.js` still have their own tones.
