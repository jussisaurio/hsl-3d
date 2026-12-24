# People with one head, solid at talking distance, and something to do
status: active
priority: high
area: people
branch: r7/people2

Critic, 24 December, on the live site (forum #540): the cyclist who passes the bus window has a flat doll face with drawn eyes. A bald man wears a pale map with a hard edge on a pink skull. People closer than about two metres turn into a see-through grid. Everybody shares one skull, and riders wear a helmet of hair.

Done when: cyclists and scooter riders wear the head of the street (`tests/face-shape.test.js`), nobody turns into a grid before the camera would touch them, heads differ in shape and age, hands that hold something have fingers, and people who wait can be seen to wait. Draw calls per view stay as they are.

## Notes

- The pale map was a jump in the light of skin from the last round: the lift for shaded faces was switched by whether the sun reaches a surface at all, and that turns from 0 to 1 along a line. The same line ran down every bare arm. It follows the slope now.
- Riders of bicycles and scooters are figures of the street crowd now (`domain/cycle-rig.js`, `simulation/ride-pose.js`). Their cycles lost the old body: 2,326 to 1,166 triangles for a near bicycle, 391 to 200 for a far one, 1,696 to 844 for a scooter. A far rider costs 536 instead of about 190. No draw call was added, because riders fill the batches of the crowd.
- The see-through grid was the fade at the lens. It began 84 cm from the eye when walking and 1.7 m from it on the map. It takes the last 40 to 26 cm now, the map has the near plane of a walker below 30 m, and people keep 90 cm from whoever walks.
