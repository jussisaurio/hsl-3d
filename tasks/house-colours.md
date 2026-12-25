# Houses differ in colour like the real ones
status: active
priority: high
area: walls
branch: r8/colours

Critic, forum #1744 and #1746, points 4 to 6. The middle half of a sunlit front on Pohjoisesplanadi lies between 166 and 219, house after house in one cream, and the blocks behind the Old Church are pale where photographs show dark brown and dark red. The palettes in `wall-dress.js` are nearly all pale, and chance picks among them. Candles stand in 34 % and plants in 30 % of all windows, offices included. By day a pane above the street storey has one flat tone.

Done when, at noon on 21 June:
- neighbours at `440,722,40,.08,1.5` differ by 20 or more in brightness in half of the cases
- the dark blocks behind the Old Church are dark from `-18.5,1096.1,405.2,.1611,3.142`
- brightness inside a pane spreads by 15 or more in half of the panes at `381,-1134,34,.05,-.67`
- offices have next to no candles and plants, homes one in six, in three or four shapes
- the far form shows the same paint, and no wall reads a texture more than before

Notes: paint chosen by `bake-house-paint.js` from register and photographs, see `house-paint.js`.
