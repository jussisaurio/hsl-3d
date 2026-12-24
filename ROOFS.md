# Roofs

Roof shapes come from the [City of Helsinki 3D Urban model](CITY.md), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Coverings and equipment are illustrative. They follow rules and are not an inventory of what stands on a real roof.

## Planes

`roof-frames.js` runs in the tile worker. It joins the upward faces of each survey sheet into planes, measures every plane in metres along its eaves and down its slope, and sorts the outline into eaves, verges, ridges, valleys and walls. The survey photograph is reduced to 512 pixels and decides both the kind of covering and its colour. Each house takes the mean tone of its slopes, weighted towards those in the sun, with the exposure evened out and the green cast of the survey removed. Green tones become copper with verdigris, warm greens sedum, and reds painted steel or tile. A seed decides between felt and gravel, and between tile and steel, because the photograph cannot. A roof without a photograph takes after the one it leans on, or is charcoal. The photograph never reaches the graphics card.

Buildings outside the survey carry one letter each in `props/roofs.json`, written by `node bake-roofs.js` from the [2025 orthophotos](ORTHO.md). `roof-tones.js` holds the scale of four hues and twelve shades. Trees over small houses are left out of the sample. `levelRoof` in `world.js` covers the level ones: gravel where the photograph is brown or sand coloured, else felt in rolls along the longest wall, with patches and outlets. All of that is illustrative. The way the roof runs travels in the fraction of the tone.

Each plane has three texels in one float table per tile, followed by its edges. A vertex carries its plane number as `-(2 + id)` in the `wall` attribute. `roof-kinds.js` holds the layout, which the worker and the shader share.

`roof-engine.js` lays the covering out on the plane: seams and their shadows, rolls, repairs and gravel, ridge caps, gutters, snow guards and parapet flashings. Stains on metal start at the ridge and follow the slope. Weathering crosses from plane to plane, because it is laid out in the world. Detail fades once it is smaller than a pixel.

## Equipment

`roof-kit.js` places chimneys, ladders, dormers, skylights, hatches, ventilation, solar panels and terraces where a plane has room for them. Designated landmarks are left out, including Central Station and both cathedrals. Every piece is a box, stored as four texels in one float table per tile. `roofs.js` draws the pieces of a tile in one instanced call, with only the three faces that can point at the camera.

The pieces are sorted by the distance at which they become too thin to draw, and then by cell in an 8 by 8 grid. When the camera has moved 24 metres, `trimRoofs` lists the cells and sizes that are close enough. Pipes and railings go before stacks and cabinets, and phones drop every piece at 70 percent of the distance. Only pieces at least half a metre thick cast shadows, from tiles within 600 metres of the camera.

Run `node --test tests/roof-frames.test.js tests/roofs.test.js` to check the planes, the records, the attachment of the equipment, the landmark exclusions and disposal.

## Kaivokatu

The long roof opposite Helsinki Central is always copper, whatever the exposure of its photograph. The rooftop lattice, walkway and machinery in `kaivokatu.js` are visual estimates based on the 2025 City of Helsinki orthophoto. One instanced draw adds 315 pieces while the camera is nearby. Tests check the centres of 104 upright supports and equipment bases against both municipal meshes.
