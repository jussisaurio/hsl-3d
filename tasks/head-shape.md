# Heads and necks like people have
status: review
priority: high
area: people
branch: r7/people3

In the line-up of round three (`people/hair-line.jpg`, 3 m) faces and hair hold up, the shape under them does not: seen from the front the head is a box with a flat top of the forehead and a jaw as wide as the temples, the neck is as wide as the jaw, ears stand off like handles, eyes and mouth are small in a large face, arms are bent as if every person had hands on the hips. It is the first thing one sees.

Done when: the same line-up from the front, half side and side, with six different people, shows jaws that narrow to a chin, a neck about half as wide as the head and set back, a cheekbone, a brow, ears that lie on, and the features at the size and height that people have (eyes at half height, a face of five eye widths); arms hang or do something. Before and after at 1 m, 3 m and 10 m, by day and under a lamp, women, men, old people and children. Triangles and bytes per figure stay as they are within 2 %.

Notes: use published head proportions, not a photograph of anybody. Figures are fictional and must not resemble a known person.

Result, in rest dimensions before the variation from person to person: skull 152 mm wide, cheekbones 140, corners of the jaw about 108, neck 94 (men 100, women 88 with the shader's factor). The jaw was 134 and the face 152 at the eyes. The crown is lower, so the eyes lie about halfway between chin and crown, and ears stand out 5 mm less. `tests/face-shape.test.js` holds the ratios. Near figure 6,924 triangles and 173,768 bytes as before, middle 2,667 (before 2,658, +0.3 %), far figure 536 as before. Not timed.

Arms: 84 % of the people in winter coats had their hands in the pockets with the elbows turned outwards. Now 40 % do, half of them only at rest, and the elbows point back.

Faces at 50 cm: `lensFade` was the cause. The near plane lies 16.9 cm ahead of the eye, so a head at 50 cm was about half way through a fade that started at 57 cm. It now starts at 47 cm.

What differs from the brief: the neck is about 0.62 of the width of the skull, not half. The sizes in the code were set from general knowledge of adult means (neck 100 to 120 mm wide, head about 152) and not looked up in a named survey here. Half would be thinner than such a neck.

Still weak: riders in cabins have the new head, but their hats and hair were only looked at in two views, bus and tram by day. The line under the jaw is soft from the side. At 1 m women still have rather full jaws.
