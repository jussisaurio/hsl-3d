# Real building heights outside the survey
status: review
branch: r6/suburbs
priority: medium
area: city

60 % of the buildings in the 34 bundled tiles without survey are 5 m high, the default of the tile schema. Where the survey can check, those are too low by a median of 10.8 m.

Done when: heights come from the city model or the building register at bake time, and buildings without a source are listed, not guessed.

Source and rule. `fit-heights.js` measures each footprint on the roofs of the city model, above the floor on which the page stands it. Where the model has nothing the storeys of the register count, at the median height measured for that number of storeys and kind of building (typical error 1.3 m, no bias, on 7,500 buildings). A confident measurement also replaces a height that the map does have: that is storeys times 3.66 m and mostly too high.

Result, 34 tiles without survey, 8,843 footprints: 6,765 measured (76 %), 756 keep a height or a stack of parts from the map, 1,322 have no source and keep 5 m. 196 of those are larger than 60 m2. `npm run audit:heights -- --list` names them. The task text was right for the centre only: outside it the measured 5 m boxes are half between 2.7 and 6.6 m, 711 above 8 m and 2,144 below 4 m, so sheds were too high as well.

Fronts and roofs: 718 measured ridges (729 before, but chosen with the wrong height), finishes and kinds follow the new height. The register has a type for every outline, which names the use where its class is missing: 1,460 small homes, mostly allotment cottages, are no longer windowless sheds. `npm run audit:kinds` still finds no front against its use.

Streamed tiles: 48,590 of 74,081 houses in 175 tiles of Helsinki, in `public/suburbs.json`, 63 KB, loaded with the first streamed tile. Espoo and Vantaa are not in the model.

Timing, 35e05f35 against be01790e (before the streamed heights went in): street draw -0.1 % ± 0.5, aerial -0.2 % ± 0.3, no difference beyond the noise. Munkkiniemi from the air +0.7 % ± 4.4 with 1 % more triangles, but streets were missing there, because the run had no network. Herttoniemi from 40 m was too noisy to say anything. Streamed tiles with their heights have not been timed. The packed tiles grew by 34 KB (1.4 %).

Tried and dropped: the volume in the register (error 1.8 m). Storeys for every part of a registered building: a low wing got the height of its tower. A height that depends on the finish: one house flipped at every bake. A fresh bake of the finishes: the register had numbered its records anew and 9,668 houses would have changed their shade, so the bake now keeps shades.

Weak: a complex roof is a box as high as the middle of its samples. Streamed houses still have guessed fronts and ridges. The laser scan of 2021 could give heights to what the model lacks.
