# Suburb streets that hold up close, and a rail yard with ballast
status: review
priority: high
area: streets
branch: r7/suburbs2

The critic's second walk (forum #540, points 9 and 10). In Munkkiniemi (-3700,-2450,45,.12,.6 and -3700,-2450,90,.3,.6, day) pavements have ragged edges with steps, nothing lies between a house and its lawn, and some trees look like palms. In the rail yard (-281,-2560,230,1.2,0 and -317,-2549,60,.15,2.4, day) smooth brown strips lie between the tracks and flat roofs have stains like cowhide.

Done when: from the same four cameras no pavement edge shows a step, houses stand on a plinth or a strip of gravel or paving with a way from the door to the street, no tree looks like a palm, the ground between tracks reads as ballast with sleepers, and flat roofs show felt, gravel or outlets instead of stains. The tile package stays under 2.5 MB.

## What was found

- The steps in the pavement had three causes. Texels under the soft edge of a painted line counted fully as paving, which made a staircase. The texel centres of two neighbouring tiles did not meet at the border, which moved the edge by up to 1.5 m there: the critic's step lay exactly on it. The photograph's cells of 5.4 m left narrow hard strips beside the pavement.
- A canvas blur ends one-sidedly at the border. The filter is written by hand now and carries on in a straight line. A first version with closures took three times as long as the plain loops.
- The palms were birches. Their twigs hung straight down from the boughs and left gaps.
- The stains on tall roofs were light, not paint. The top level of the light field serves every roof above 60 m, but near a rim it took the light of the street below.
- The smooth strips in the rail yard are the measured railway deck, which was painted in one flat tone.

## Weak points

- The gravel and the ways add about 0.2 MB of street mesh to a tile (37 % over 56 tiles).
- Ways run straight ahead only. A door that faces away from the street gets one slab.
- Outlets on level roofs lie in a plain grid and can come close to a rim.
- Drives and parking are drawn only where the map has them. There are no hedges.
- Of 152 flatter pieces between two walls, the 17 that fall through 8 m or more are walls now. The other 135 look like small roofs and stay. The leaning pieces themselves are in the survey.
- Not done: switches have no blades or frogs of their own, and the tone still changes by up to 7 % where a street meets a junction.
- Seen in passing: the shore near (-4000,-2580) breaks up into small islands, because the lawn shows through the water.
