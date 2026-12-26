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

## Second round, half done (branch r8/daylight)

Paused on 26 December at the usage limit. Not ready to merge: the table of shaders is not made anew, nothing is timed on the card, and the last numbers are not seen in a picture.

What is built:
- `domain/daylight.js` works out sun and sky in lux from the height of the sun and the cloud, and one exposure. Sources: IES Lighting Handbook (illuminance), Kasten and Young 1989 (air mass), Leckner and Angstrom (what the air lets through, worked out over the whole spectrum for the colours of a screen), Lee and Hernandez-Andres 2003 (dusk), CIE overcast sky after Moon and Spencer 1942. The exposure itself (`white`, `dim`, `follows`, `balance`, the share of streets) is chosen by eye.
- One curve in `shown()`. `relight()`, the six corrections in `streetLight()`, and the contrast and colour boost by day in `finish.js` are gone.
- About 25 open-air materials had their own colours for shade and sun. They share `skyTone` and `sunTone` now.
- Half as much haze below 600 m, and a narrower glow around a low sun. A closed cloud deck is as bright overhead as its light says.

Measured in pictures at computer size, green of 255, base efc774fc against ba9b603d, before the last widening of the exposure:

| | efc774fc | ba9b603d |
| --- | --- | --- |
| Asphalt, June sun | 102 | 116 |
| Asphalt, December shade | 103 | 74 |
| Wall in June shade, Kaivokatu | 95 | 61 |
| White van, December shade | 208 | 132 |
| Sky overhead in rain | 184 | 198 |

The shared light of a pixel went from 194 to 145 operations, counted in the WGSL. Whole wall and ground programs are not counted.

What failed:
- The first exposure was a stop too dark, and ba9b603d was still too dark in winter and evening shade. It is wider since then, not seen yet.
- A sun colour from three single wavelengths gave lemon yellow walls. The whole spectrum is warmer, but at 6 degrees still more gold than orange.
- Less haze into a low sun turned the far city olive. The narrower glow is meant to mend that, not seen yet.

Open:
- Every wall adds a warm light of its own in `facade-engine.js` (`vec3(.150,.122,.085)*exp(-height*.11)`), besides what `cityLight()` gathers. It probably makes shaded walls pinkish: in rain the light blue City Hall turns grey. Taking it out also saves an exp. Asked sharp in forum #3611, no answer yet.
- Asphalt in the December shade is lighter than in June by the physics, where the first list wants the opposite.
- `surface-platforms.js`, `metro-tracks.js`, `crowd-paint.js`, `rooms.js`, `gulls.js` and `palace.js` still have their own tones.
- Then: ten views at both sizes, contrast from Hotel Torni, times on the card, `node tools/make-words.js --lanes 3`, before and after on the forum.
