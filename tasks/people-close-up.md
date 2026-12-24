# People that hold up at arm's length
status: review
priority: high
area: people
branch: r6/people

Critic, 24 December, on the live site: in sunlight faces turn into flat glowing pink without shape, hair is a helmet with a straight lower edge, too many heads are bald, skulls show bands and corners, and in every ride the first thing in view is the box-shaped neck of the person in front (forum topics #250 and #262).

Done when: faces show eye sockets, cheeks and a jaw in sun, shade and lamplight, hair ends softly, the view from a seat is free, and a crowd costs no more time than before.

## What was wrong

- **Pink, flat faces.** Skin reached about 1.2 in red before the tone curve, which presses everything above 0.7 together: a cheek towards the sun and one half turned away ended 7 % apart (worked out from the shader). A light that wrapped round the head and a fill that lifted exactly the shaded parts removed the rest, and the skull had next to no relief.
- **Bands and corners.** The normals came from few, unevenly spaced rings.
- **Helmet.** The hair ended in the edge of its mesh, over a painted hairline in another shade.
- **Bald men.** 21 % of the men in mild weather, 13 % in the cold (computed from the casting rule).
- **The neck in front.** `domain/coach.js` filled the seat ahead of the visitor on purpose.

## What changed

- `domain/face-shape.js` describes one head. The mesh, its normals, the riders in cabins, the hair above the skull and `face-relief.bin` come from it (`bake-face.js`, `compile-walker.js`).
- Skin follows the sun with a narrow red edge. Brow, nose and jaw cast their own shadow within 14 m, ears let a little sun through.
- Hair on the skull and in the mesh share their strands, and the mesh fades out over them. Long hair ends in strands beside the cheek.
- 12 % of men are bald in mild weather, 6 % in the cold. 52 % wear a hat in the cold instead of 36 %, and there are a few caps in summer.
- The seat ahead is empty in bus, tram, train and ferry (`tests/coach-layout.test.js`).

Draw calls and levels of detail are the same. The near figure has 6,722 triangles instead of 6,550 and 167 KB instead of 166 KB, the far one is unchanged, a rider beside the camera has 427 instead of 437 on average. The relief is 61 KB, about 82 KB on the card with its smaller levels. Not timed: the coordinating session times each merge. The extra work per pixel is on heads and hair near the camera.

## What failed on the way

- The relief read with an automatic mip level inside a branch drew a dashed line down the cheek. The level is named now.
- The relief in the cabin shader was the seventeenth texture in snow, and the program did not link. Riders get their sockets from a formula, and `tests/face-shape.test.js` guards the count.
- A hair dome of its own beside the skull sank into the nape as soon as the head changed. It is measured from the head now.
- `--ride tram:7:seat` of the compare tool shows the driver's cab, because a tram has no view called `seat`. The seats are `passenger` in bus, tram and ferry, `seat` and `window` in the train.

## Still weak

- Riders have few triangles. From the front the short haircut is still a heavy shape.
- All faces share one skull. Only the portrait, build, age, hair and dress differ.
- Fair hair and pale foreheads come close to white in full midday sun.
- After a merge with the tree shadows the hash of `train/cabin` in `tests/fleet-buffers.test.js` has to be taken again.
