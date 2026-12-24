# A clean stripe on the suburban trains
status: review
branch: r6/shade
priority: low
area: vehicles

The white stripe on the side of a suburban train frays from a distance: it overlaps the wall by 6 mm (`carriage.js:88-89`), less than the depth buffer can tell apart. Seen by `transit` on 24 December, before and after their change.

Done when: the stripe is steady in a picture from 30, 100 and 300 m.

Notes: - Only the close model (`carriage.js`) overlapped, 6 mm with the wall and 1 mm with the window rubber. The three now meet edge to edge. In the side view of a ride the lower edge was ragged and is clean.
- The model for 30, 100 and 300 m (`sm5.js`) has a stripe that stands 15 mm out. It was steady before and is unchanged.
- The shell is part of the fingerprint of the baked cabin light, so that was baked again.
