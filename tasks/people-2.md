# People with one head, solid at talking distance, and something to do
status: review
priority: high
area: people
branch: r7/people2

Critic, 24 December, on the live site (forum #540): the cyclist who passes the bus window has a flat doll face with drawn eyes. A bald man wears a pale map with a hard edge on a pink skull. People closer than about two metres turn into a see-through grid. Everybody shares one skull, and riders wear a helmet of hair.

Done when: cyclists and scooter riders wear the head of the street (`tests/face-shape.test.js`), nobody turns into a grid before the camera would touch them, heads differ in shape and age, hands that hold something have fingers, and people who wait can be seen to wait. Draw calls per view stay as they are.

## Notes

- The pale map was a jump in the light of skin from the last round: the lift for shaded faces was switched by whether the sun reaches a surface at all, and that turns from 0 to 1 along a line. The same line ran down every bare arm. It follows the slope now.
- Riders of bicycles and scooters are figures of the street crowd now (`domain/cycle-rig.js`, `simulation/ride-pose.js`). Their cycles lost the old body: 2,326 to 1,166 triangles for a near bicycle, 391 to 200 for a far one, 1,696 to 844 for a scooter. A far rider costs 536 instead of about 190. No draw call was added, because riders fill the batches of the crowd.
- The see-through grid was the fade at the lens. It began 84 cm from the eye when walking and 1.7 m from it on the map. It takes the last 40 to 26 cm now, the map has the near plane of a walker below 30 m, and people keep 90 cm from whoever walks.
- One switch in the middle of a soft edge (`flesh=cover<.5`) drew the pale teeth along every hairline. The light fades with the cover now.
- One skull, varied in the vertex shader for each person, no geometry added. Fingers cost the near figure 15,000 bytes: 173,868 with a limit of 178,000 in the test.
- The first version of the queue at a door dealt the sides by number. People walked through each other and two stood in one spot. The side follows from where somebody waits, and the nearest goes first.
- The recorded model without a feed has no door state, so people gather beside the door there and stay. For the pictures the test page parked a bus at the stop and opened its doors.
- Resting on one leg bent both knees by 30 degrees while changing over, which looked like a crouch. Both legs are straight in between now.
- `drawCrowd` once added the riders to the list of the simulation, which may be read-only. It uses a list of its own.
- Nobody has carried an umbrella in the rain since 7c20e685: `carry` read `p.lift`, which had moved to the pose, and placed every canopy at NaN. The old test passed because it gave its walker a `lift`. The draw call was there all the time.
- Riders in cabins wore a helmet: a flat crown, strands straight down, a level rim. The shell has the same triangles (456 at most), a rounder crown and a lower front edge, and the shader combs the locks over from a parting and frays the rim by a centimetre. With the edge at 1,737 mm the frayed rim looked into the open skull, whose skin ends at 1,742. It is at 1,726 now.
- Checked in pictures: riders, line-ups, hands and heads by day, at dusk, at night and in snow, seats in bus and tram, people at 75 and 50 cm. `tools/link-check.js` finds no shader error, in snow either. Not timed: that is for the merge.
- Not seen in a picture: a boarding from the live feed, and children with the new skull. Car drivers were not found in the code and not looked for on screen.
