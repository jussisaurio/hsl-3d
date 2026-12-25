# Trees that hold up from a tram window
status: review
priority: high
area: trees
branch: r8/trees

In the best shots of the film (`film/sheets/2026-12-24T15-05-83-3.jpg`, the bay and line H) the weakest thing is trees: a bare winter tree is a bunch of brown puffs that look like dry leaves, crowns end in cut paper edges, trunks are thin sticks, and in summer near trees show their cards when the camera turns. In the haze of a low sun far trees stand as dark dots that take none of the glow.

Done when: linden, birch, maple, pine and spruce, in June, October, December without snow and in snow, at 4, 12 and 40 m and turning around them, look like trees: branching that thins out to twigs against the sky, trunks with bark and a foot in the ground, light through leaves against the sun, needles and not puffs, snow that lies on branches; no visible change of model on approach; far trees take haze and glow like the houses beside them. Before and after pictures of a park, an avenue, a suburb and the film shots. Drawing time of street and park views at most +5 %, memory stated.

Notes: species and size come from the city's register where it has them. `vegetation.js`, `domain/foliage-atlas.js`, the grove rows. suburbs brings 24,000 more trees (`r8/yards`), aerial's far points stay. One atlas drawn by a baker of our own beats many triangles: branch structure grown by rule for each species, baked into several cards per crown with normals and depth.

Result:
- `bake-canopy.js` grows a bare branch by rule for broad crowns and one for birches, and leaves and pine needles on branches of the same kind. A shoot that would leave its card grows shorter, so no round outline shows. The sheet is 1024x1024 instead of 1024x512: 2.7 MB more on the graphics card with its smaller copies (calculated), 213 KB instead of 131 KB to load.
- Limbs and boughs bend and taper to twigs. The bole of a broad crown ends in its limbs. The fine crown has 1,364 triangles instead of 1,274, the medium one 232.
- Bare twigs cover what they really cover, times 1.3. The factor that closes leaves at a distance had closed them to puffs.
- Snow lies along the top of wood, on flat twigs more than on upright ones, and on the tiers of conifers with green beneath.
- Far cards applied their shading and the grey of twigs to the haze as well. That made the dark dots without glow.
- Not timed: the coordinator times the joined candidate. Dearest view for trees: `--view -1539,767,34,.12,.6` with `--sky 2026-12-24T13:00 --weather snow` and with `--sky 2026-06-21T14:00`.

What failed:
- More triangles for thin shoots were planned and not needed.
- Leaves on the winter branch without a margin covered 48 % of the card instead of 27 % and closed to lumps.
- Sixteen samples for each texel of a far card left grain once the twigs were thin. Bare crowns take 144.
- A picture tool that jumps between trees at street height stays where it was. The near trees are then chosen for the old place, and the medium crown shows at 12 m. Fly over the roofs, and draw some frames before the picture.

Still weak:
- Thin crowns between about 100 and 200 m show a fine pattern of dots while the image settles (view `stop`, December).
- A few leaf sprays seen at a slant still smear at 12 m in summer.
- Bark differs by colour and the bands of the birch only. The foot of the trunk is as before.
- The change of model on approach was not filmed. No picture of an avenue or of the film's own shots: the places tried had no street data in the recording, or no trees.
