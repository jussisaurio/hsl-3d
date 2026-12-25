# People at two metres stop looking like mannequins
status: active
priority: high
area: people
branch: r8/figures

At rush hour a visitor stands two metres from people whose arms hung like tubes, whose clothes were flat colour and who all stared ahead.

Done when: the figures cost at most 0.15 ms more than 4bd20723 at 101.6,404.7 on Kaivokatu, in December and in June.

Done: gait with a rolling foot, turning hips and shoulders and trailing arms; folds baked from settled cloth (`bake-folds.py`, `public/folds.webp`, 5.3 MB on the card); set-in sleeves, elbows, lower lids, a gaze to one side, red noses in the cold, hair that ends in locks; riders dressed for the season; monthly temperatures with their source. A near figure has 8,692 triangles (6,924 before), from 25 m on 2,579 (2,667 before).

Measured on Kaivokatu, 16 December 16:15, 1440x900 at density 2, before the last saving (4bd20723 against 5631a150):

- 170,410, 33 people within 25 m: no difference beyond the noise, which was 10 %.
- 101.6,404.7, 26 people within 25 m, one close by: 0.32 ms more to draw (+2.8 % ± 0.8), 0.30 ms per frame (+3.6 % ± 1.1). The budget was 0.15 ms.

That dearer version (up to 99474e48) is already in main through e5dca235. Only c883a083 (shirt colours) and f8c0f111 (the saving) are not merged.

Open:

- **Time f8c0f111 against 1f5cf30c.** 1f5cf30c holds the dearer figures, so this shows the saving alone: it has to be about 0.17 ms or more to meet the budget. The commit saves on pixels (no folds beyond 22 m, one lookup for most limbs, self-shading up to 17 m). It has not been timed, so whether the budget holds is unknown. Self-shading runs only in sun and has never been timed: also time a June afternoon.
  `node tools/compare.js 1f5cf30c f8c0f111 --no-pictures --second 20 --view 101.6,404.7,9,.19,1.2 --sky 2026-12-16T16:15`, then `--sky 2026-06-17T16:15`.
- The full suite passed on the merge with r5/join (1,469 of 1,469). After the saving only the seven nearest test files and the architecture check ran.
- The far figure (536 triangles) is unchanged. Removing all people gains 0.1 ms of 4.1, so there is little to win.
- About one walker in ten is inside the nominal width of a road in six central tiles. Not touched.
- Still weak: a thin ring at bare wrists, a little sky through thin hair at the temple, few body shapes, coats that swing only simply.
- Summer shirts of riders got their colours after the last picture of a cabin. Look at one in June.

Failed: folds from the slope of a photograph (streaks), and a trunk baked without a wide filter (the simulated threads ripple in one slanted pattern).
