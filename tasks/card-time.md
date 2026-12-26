# Smooth on older phones: the graphics card's time by owner, and what to cut first
status: ready
priority: high
area: performance
branch: r8/card-table

The owner's iPhone needed 13.7 ms for the city pass in low power mode. The aim is 4 ms for the whole picture. This is the table of who takes the time, and the order of the cuts. No cut is made yet, only the tool is in: `tools/card-owners.js`.

**How it was measured.** App of 4e9ff410 (built as 11fa8eb5, which only adds tools), a picture of 566x1005 with four samples, on a Mac with an M4 Pro. One recorded picture is drawn again, 40 times in one go, nine rounds, on a quiet machine (exit 0). Times below 0.01 ms are noise. These are times of a Mac. Do not multiply them into times of a phone, only the shares may carry over, and that is not checked. Only the city pass is covered. The effects and the other passes are not in here, `tools/pass-times.js` times those.

**Time in ms.** First what goes when the owner is drawn in one flat colour (its colouring), then what goes when it is left out. The parts do not add up to the whole, since something else shows where an owner is missing.

| | street, day | street, night | square, night | 900 m, day |
| --- | --- | --- | --- | --- |
| **all** | **0.596** | **0.486** | **0.423** | **0.859** |
| all in one flat colour | 0.134 | 0.124 | 0.165 | 0.194 |
| streets | 0.171 / 0.029 | 0.151 / 0.028 | 0.050 / 0.042 | 0.008 / 0.000 |
| ground and sea | 0.053 / none | 0.046 / 0.002 | 0.025 / 0.020 | 0.257 / 0.172 |
| walls and windows | 0.072 / 0.016 | 0.061 / 0.019 | 0.023 / 0.001 | 0.335 / 0.209 |
| trees | 0.012 / 0.013 | 0.019 / 0.013 | 0.17 / 0.18 | 0.12 / 0.19 |
| nearest cars | 0.052 / 0.038 | 0.056 / 0.044 | all vehicles 0.011 / 0.037 | all vehicles 0.014 / 0.015 |
| trams and buses | 0.038 / 0.035 | 0.027 / 0.033 | | |
| people, two forms | 0.064 / 0.081 | 0.033 / 0.040 | 0.008 / 0.009 | not drawn |
| light and shade of cars | 0.011 / 0.006 | 0.028 / 0.042 | in vehicles | in vehicles |
| station | 0.019 / 0.007 | 0.017 / none | see below | not drawn |

Trees are the sum of two kinds, people too. On the square the forecourt and platforms are counted as "other" by the tool (`position profile`). Leaving them out made the picture dearer, because more shows behind them.

**Counts per pixel of the picture**, the same on any machine: coloured in the order of drawing / coloured against the finished depth / seen at the end, then texture reads and steps of arithmetic.

| | street, day | street, night | square, day | square, night | 900 m, day | 900 m, night |
| --- | --- | --- | --- | --- | --- | --- |
| **all** | 4.46 / 3.34 / 2.32 | 5.04 / 3.92 / 2.71 | 2.05 / 1.46 / 1.25 | 2.38 / 1.92 / 1.44 | 2.33 / 1.56 / 1.09 | 2.35 / 1.71 / 1.14 |
| reads, steps | 59, 2571 | 38, 2232 | 20, 759 | 10, 520 | 22, 841 | 14, 683 |
| streets, share of steps | 67 % | 67 % | 24 % | 28 % | 0 % | 0 % |
| ground and sea | 23 % | 23 % | 16 % | 18 % | 55 % | 57 % |
| walls and windows | 4 % | 4 % | 1 % | 2 % | 36 % | 34 % |
| vehicles | 4 % | 5 % | 2 % | 3 % | 0 % | 0 % |
| trees and roof parts | 0 % | 0 % | 1 % | 2 % | 2 % | 3 % |
| other (forecourt, platforms) | 1 % | 1 % | 44 % | 31 % | 0 % | 0 % |

The counts exaggerate closed surfaces that lie over each other: the card of the Mac hides those by itself. Counts say where to look, only the time decides.

**Corners.** At 900 m: walls 94,534 and 40,467, trees from afar 45,272 for 15,091 triangles, waterfront 42,309. In the street by day the people beyond 55 m have 41,808 triangles for 3,366 visible pixels, twelve triangles a pixel.

**What to cut, in this order**

1. **Leaves without mixing.** Trees cover samples, and since f293ab83 they also mix with what lies below, so that the alpha of the kept picture is right before the sky (`fillAlpha` in `lit-shader.js`). The commit before, 7c624629, had taken mixing out because it cost the crowns two thirds of their time. Measured by switching it off in the replay: at 900 m 0.117 ms for the trees from afar and 0.020 for the cards, 16 % of the pass; on the square at night 0.097 and 0.031, 30 % of the pass; in the street nothing. A way that keeps the alpha, not tried: let the shader say itself which samples it covers (`sample_mask` in WGSL) and write a full alpha, with no mixing. Nobody should see it. If the alpha is wrong, bare crowns turn black before the sky in a view at rest, see `tests/crowns-before-sky.test.js`.
2. **The streets' shader**, 29 to 31 % of the pass in the street. Its colouring is 67 % of all steps. What is invisible at a distance or in dry weather should not be computed.
3. **Walls from afar** at 900 m, 39 % of the pass. About 560 steps for one colouring, spread over 40 functions, none of them large, so this needs a small program and not a shorter function. What a smaller mesh gives is in the crew's posts: 10 % of the pass for 326 KB, not merged.
4. **Ground and sea** at 900 m, 30 %. `seaState` alone takes 134 of 800 steps and 5.4 reads.
5. **People beyond 55 m**: the coarse figure (214 triangles instead of 536) starts where a person is 8 pixels tall. Later is a matter of the eye, so compare pictures.

Checked and not worth a cut: cars and people whose programs contain `discard`. Without it each kind gains 0.024 ms or less in the street, most of them nothing.

**What failed: the depth of the streets before the ground**, branch `r8/card-time`, not merged. The streets are drawn first with their depth alone, the forecourt's asphalt moved from the marks to the streets, and `bounced()` reads only the light faces it needs. It halves the texture reads of the street by day (59 to 31), but the time fell by only 5 to 9 % (0.61 to 0.56 and 0.58 ms, from runs that others disturbed). **And it breaks the picture:** at Kaivokatu by day (`--view 245,420,22,.225,1.53`) the yellow paint falls apart into blocks, in three pictures of three, and in none of three without the change. At the tram stop (`--view -58,440,24,.1,.55`) the joints of the setts turn blue in blocks of 52 pixels, seen in one pair. A thin line along the kerbs changes too. The cause is unknown, and it is not known which of the three changes does it. Pictures by night, in snow and at 900 m were not compared.

Done when: `node tools/card-owners.js r8/christmas --view high --sky day --times 9` and the same with `--view square --sky night` show no time in the column "mixing" for trees, `node --test tests/crowns-before-sky.test.js` passes, and pictures of bare and leafy crowns before the sky do not differ. The other cuts become tasks of their own.
