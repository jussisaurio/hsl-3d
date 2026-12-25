# Houses differ in colour like the real ones
status: review
priority: high
area: walls
branch: r8/colours

Critic, forum #1744 and #1746, points 4 to 6. The middle half of a sunlit front on Pohjoisesplanadi lies between 166 and 219, house after house in one cream, and the blocks behind the Old Church are pale where photographs show dark brown and dark red. The palettes in `wall-dress.js` are nearly all pale, and chance picks among them. Candles stand in 34 % and plants in 30 % of all windows, offices included. By day a pane above the street storey has one flat tone.

Done when: at noon on 21 June all of these hold.
- neighbours at `440,722,40,.08,1.5` differ by 20 or more in brightness in half of the cases
- the dark blocks behind the Old Church are dark from `-18.5,1096.1,405.2,.1611,3.142`
- brightness inside a pane spreads by 15 or more in half of the panes at `381,-1134,34,.05,-.67`
- offices have next to no candles and plants, homes one in six, in three or four shapes
- the far form shows the same paint, and no wall reads a texture more than before

Notes:
- `bake-house-paint.js` chooses the paint from the register extract and the survey photographs, `house-paint.js` holds the paints. It writes into the half of the finish code that chance filled before, so nothing more is loaded.
- A photograph alone says little, because walls in the shade measure about half as bright as walls in the sun (0.34 to 0.65). Measured against the median of all walls that face the same way, Stockmann comes to 0.68, the block of 1924 behind the Old Church to 0.88 and pale houses to 1.2. Of 13,624 houses 4,210 have a usable photograph. The others are spread by year, storeys and height.
- Measured on f15eb963 against b1ae014c, noon on 21 June. Brightness steps between seven neighbours on Pohjoisesplanadi: 12, 24, 40, 29, 129, 127. Before, with the same patches, about 3, 1, 8, 4, 130, 128.
- Panes at Castréninkatu, 48 on the block to the left, patches of 40 pixels: 40 spread by 15 or more. With this measure 31 did so before, which is not what the critic measured. Their mean brightness fell from 162 to 120, because glass seen straight on now mirrors 14 % (coated 28 %) instead of 34 and 50.
- Failed: darker rooms alone changed nothing visible, the mirrored sky covered them.
- Offices had no candles or plants before either. The ones the critic saw stand in houses that the register does not call offices. Homes have candles in one window of six (arch, two straight arms, five candles, paper star) and plants in one of six (three shapes).
- Time to draw, quiet Mac: street +1.4 % ± 1.6, no difference beyond the noise. Rooftop and Castréninkatu were too noisy to tell (± 9.6 and ± 4.4).
- The style of some houses follows their paint, so their doors moved and `public/yards.bin` had to be baked again. The full test run found that: 1,481 of 1,484 passed. The three that failed (two on yards, one on the wording of this file) pass after the repair. The whole run was not repeated.
- Link check of f15eb963 clean, at most 16 textures. The wall program grew by 1.4 % (19,733 to 20,018) with 50 texture reads as before.

Open:
- Ochre fronts still look a little orange in the June sun.
- Panes far down a street seen at a slant stay pale.
- `survey-styles.json` and `detail-styles.json` still hold the old chance shades.
