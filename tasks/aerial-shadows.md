# Sun shadows over the whole view from the air
status: active
branch: r6/shade
priority: medium
area: light

The light field fades out from 860 to 1,014 m from its centre (`light-field.js:25`). That edge enters the picture from a range of about 1,300 m, and city views reach 3,900 m. In aerial pictures the centre looks darker and browner than its surroundings with a visible edge. A regression of c49b4c51 for the Day view, which used baked shadows before.

Done when: an aerial picture at 1,800 and 3,000 m has no visible edge.
