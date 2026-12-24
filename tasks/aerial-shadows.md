# Sun shadows over the whole view from the air
status: review
branch: r6/shade
priority: medium
area: light

The light field fades out from 860 to 1,014 m from its centre (`light-field.js:25`). That edge enters the picture from a range of about 1,300 m, and city views reach 3,900 m. In aerial pictures the centre looks darker and browner than its surroundings with a visible edge. A regression of c49b4c51 for the Day view, which used baked shadows before.

Done when: an aerial picture at 1,800 and 3,000 m has no visible edge.

Notes: - Cause: inside the field streets have solved shade and bounced light, outside it one constant average street. The contrast drops along that circle.
- The field is now 2, 4 or 8 km wide, from about 1,000 and 2,200 m of distance on, with the same number of texels (1, 2 and 4 m). No edge in pictures from 1,800, 3,000 and 3,800 m, by day and in low sun.
- At the height where each step happens the courtyards look the same in both sizes. The mean brightness differs by 1 to 3 of 255.
- The size changes during a zoom, with 10 % of slack, and the old field stays until the new one is solved. It does not blend.
- Failed: one slice per frame, one size after the other. The change came 1.3 s after the camera had stopped, because a view at rest draws few frames. Three slices per frame go straight to the right size. In a zoom from 700 to 3,000 m in 1.5 s the changes came after 0.65 and 1.23 s. A whole solve takes 7 to 19 ms, the slowest single slice 4.5 ms. Not measured on a phone.
- Drawing cost: from 1,800 m 4.72 and 4.85 ms (+2.3 %).
- A hand-over to baked shade was not tried: baked shade belongs to one position of the sun.
