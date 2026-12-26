# Daylight as in a photograph
status: review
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
- `domain/daylight.js` works out sun and sky in lux from the height of the sun and the cloud, and one exposure. Sources: IES Lighting Handbook (illuminance), Kasten and Young 1989 (air mass), Leckner and Angstrom (what the air lets through, over the whole spectrum: 3,000 K at 5 degrees, 3,750 K at 10), Lee and Hernandez-Andres 2003 (dusk), CIE overcast sky after Moon and Spencer 1942. How far the camera opens, its balance of white and the curve are chosen by eye.
- One curve by day in `shown()`, which never passes 1. `relight()`, the six corrections in `streetLight()`, the contrast and colour boost by day in `finish.js`, the tint of snow and the warm light that every wall added for itself are gone.
- `streetLight()` gets sun and sky as light (`sunPower`, `skyPower`). What paints its own light (water, mirrored skies, cabins) keeps `skyLight` and `sunLight`, near the values it was painted for.
- About 25 open-air materials had their own colours for shade and sun. They share `skyTone` and `sunTone` now.
- About a third less haze below 600 m, and a narrower, golden glow around a low sun. A closed cloud deck is as bright overhead as its light says.
- With a low sun the camera opens by up to .8 of a stop and takes out part of the blue, because whole streets lie in the shade.

Red, green and blue on the screen, efc774fc against f001a138:

| | before | now |
| --- | --- | --- |
| Paving in Kallio, June, sun | 149, 139, 120 | 182, 182, 172 |
| The same in the shade | 91, 100, 109 | 63, 70, 80 |
| Snow on Senate square in March, sun | 233, 223, 214 | 241, 241, 233 |
| The same in the shade | 137, 153, 178 | 103, 120, 149 |
| Wall in the December sun | 215, 156, 110 | 231, 170, 100 |
| Asphalt in the December shade | 87, 102, 125 | 92, 106, 117 |
| White taxi in the evening shade | 198, 198, 201 | 170, 177, 173 |
| Sky overhead in rain | 180, 184, 190 | 198, 201, 206 |

Operations in the shader text, middle program of each kind, before the last merge: walls 9,686 to 9,610, ground 4,027 to 3,969, others in the light of the street 1,701 to 1,567.

What failed:
- The first exposure was a stop too dark, the second still too dark in winter and evening shade.
- A sun colour from three single wavelengths gave lemon yellow walls. A fit to the whole spectrum without the colour of the sun itself was still too green.
- A curve that rose to 1.75 cut off the red of a low sun on the screen: orange walls turned lemon.
- Water multiplied by the light of the sky alone turned teal. Mirrored skies and cabins would have been twice as strong under a low sun, which none of the ten views showed.
- Balancing out the blue after sunset took the blue hour away. Now that begins with the sun above the horizon.
- Contrast from Hotel Torni did not grow in numbers with the thinner haze (65d13eca): 31.5 before, 31.4 then in June. The first list measured in another way, so its 26 and 12 are not comparable.

Open:
- The exposure goes by the height of the sun, not by what the picture holds.
- Asphalt in the December shade stays lighter than in June. The light values say so, accepted.
- `gulls.js` and one line for the interior in `concourse.js` still have their own tones.

Third step, snow and the last materials:
- The sky around a low sun shines in the sun's colour (Perez 1990). Snow gets that light as `sunGlow` in `lit-shader.js`, 1.8 times the sun at 6 degrees and nearly nothing in March. How much more snow takes than level ground is by eye.
- Snow on Senate square in the December sun went from 240, 234, 224 to 244, 228, 204. The shade beside it stays at 197, 218, 237, and snow in the March sun at 235, 235, 227.
- Platforms, tracks, people, the palace, roof gear and chimneys (not people, as this file said) take `skyTone` and `sunTone`. `rooms.js` too, but no picture shows it.
- What failed: two of the views chosen for the materials showed a yard and the back of a taxi, and people were too small to judge. They were photographed again from 10 m.
- The first hand-in failed: 188 to 217 pipelines in a visit on a phone, limits 157 to 161. The table of shaders did not know the changed texts. With a new table it is 150 to 155.

Fourth step, the blue hour:
- Compared with free photographs of Mannerheimintie from Wikimedia Commons with the sun 2.5 to 4.2 degrees down, at sunset, 20 and 40 minutes after it. Before, the sky was mauve, lamps turned whole streets brown from 20 minutes on, and lit windows were dark.
- The sky below the horizon has the blue of the photographs. After sunset the camera leaves the blue of the light in the picture.
- Light thrown by lamps grows with real levels until the sun is 8.5 degrees down, 15 % at 20 minutes and 45 % at 40. Lit windows and lanterns say so in `lampLit` and come on first. Dark panes mirror the evening sky.
- Lit panes differ in brightness and white by the number of the window. How many are lit has not changed. The rooms are brighter at night as well.
- `sea-shader.js` lost one `lampMix`, which counted twice at dusk. At night it is 1.
- Road at 40 minutes 85, 73, 64 to about 44, 46, 60. Sky over the harbour 80, 91, 138 to 76, 121, 180.

What failed:
- Numbers alone made the sky bluer, but the windows weaker. Telling windows from road by brightness cut the pools of light into grainy edges. `selfLit` as the mark lit up the sea too.
- A wider exposure at dusk (.65) broke the rule that night falls, it stays at .62.

Open:
- The cathedral and the Ferris wheel are faint at 20 minutes. The ground is darker than in the photograph with the tram.
- No free photograph of the blue hour over the harbour was found, and no iPhone has shown this.
