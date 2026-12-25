# Ground floors with a life by day, and clean paving on the station square
status: active
priority: high
area: streets
branch: r8/floors

1. At night the slabs of the station square show a pattern of fish scales, at another angle than their joints (110,408, yaw 1.2, 2026-12-18 at 22:30).
2. Right of it a dark blue shape with a hard edge lies on the paving, before the door of the station (100,392).
3. Houses in the centre have no life on the ground floor by day. Walk along ten of them at eye height and give them depth behind the glass, reflections that fit the street, awnings, doors set back, window sills, and drainpipes that end in the pavement. No letters and no invented shops.

Done when: no paving shows the relief of another one below it, asphalt lies only where the map has it, ten ground floors are shown before and after, no view costs more than 1 % more, and all tests pass.

## Causes of 1 and 2

- The map holds fan setts under the whole square. The slabs are laid over them in `world.js`, but the light of the lamps on the stone and the film of rain were still worked out from the setts. The same held for the pavement of Rautatientori, the stand of the kiosk, the apron of the west terminal and the patches of the market.
- `ground-cover.js` lays asphalt along every footway on planted land, and counted railway land as planted. So the 9 m from the square to the door were asphalt. The map only calls them paved.
