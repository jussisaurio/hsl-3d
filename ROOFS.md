# Roofs

Roof shapes come from the [City of Helsinki 3D Urban model](CITY.md), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Coverings and equipment are illustrative. They follow rules and are not an inventory of what stands on a real roof.

## Planes

`roof-frames.js` runs in the tile worker. It joins the upward faces of each survey sheet into planes, measures every plane in metres along its eaves and down its slope, and sorts the outline into eaves, verges, ridges, valleys and walls. The survey photograph is reduced to 512 pixels and only chooses between coverings: seamed steel in red, black, grey, green, brown or bare metal, copper with verdigris, clay tile, felt, gravel, decking and sedum. Neighbouring planes of one roof vote on a shared covering. The photograph never reaches the graphics card.

Each plane has three texels in one float table per tile, followed by its edges. A vertex carries its plane number as `-(2 + id)` in the `wall` attribute. `roof-kinds.js` holds the layout, which the worker and the shader share.

`roof-engine.js` lays the covering out on the plane: seams and their shadows, rolls and gravel, ridge caps, gutters, snow guards and parapet flashings. Detail fades once it is smaller than a pixel.

## Equipment

`roof-kit.js` places chimneys, ladders, dormers, skylights, hatches, ventilation, solar panels and terraces where a plane has room for them. Designated landmarks are left out, including Central Station and both cathedrals. Every piece is a box, and `roofs.js` draws all pieces of a tile in one instanced call. The pieces are sorted by the distance at which they become thinner than a pixel, so far tiles draw only the largest ones.

Run `node --test tests/roof-frames.test.js tests/roofs.test.js` to check the planes, the records, the attachment of the equipment, the landmark exclusions and disposal.

## Kaivokatu

The long roof opposite Helsinki Central is always copper, whatever the exposure of its photograph. The rooftop lattice, walkway and machinery in `kaivokatu.js` are visual estimates based on the 2025 City of Helsinki orthophoto. One instanced draw adds 315 pieces while the camera is nearby. Tests check the centres of 104 upright supports and equipment bases against both municipal meshes.
