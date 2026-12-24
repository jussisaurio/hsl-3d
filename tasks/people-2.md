# People with one head, solid at talking distance, and something to do
status: active
priority: high
area: people
branch: r7/people2

Critic, 24 December, on the live site (forum #540): the cyclist who passes the bus window has a flat doll face with drawn eyes. A bald man wears a pale map with a hard edge on a pink skull. People closer than about two metres turn into a see-through grid. Everybody shares one skull, and riders wear a helmet of hair.

Done when: cyclists and scooter riders wear the head of the street (`tests/face-shape.test.js`), nobody turns into a grid before the camera would touch them, heads differ in shape and age, hands that hold something have fingers, and people who wait can be seen to wait. Draw calls per view stay as they are.

## Notes

- The pale map was a jump in the light of skin from the last round: the lift for shaded faces was switched by whether the sun reaches a surface at all, and that turns from 0 to 1 along a line. The same line ran down every bare arm. It follows the slope now.
