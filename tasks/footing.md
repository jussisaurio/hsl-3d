# Feet stand on what is drawn
status: review
priority: critical
area: people
branch: r8/footing

Forum #1627: legs sink into piers, people stand halfway in the ground near Kauppatori, the player sinks under a bridge on Suomenlinna. The user wants the end of the class of faults, not repairs of single places.

Cause: feet, camera and furniture asked for the terrain and the bridges of `decks.json`. Piers, quay copings, embankments, shore rock and the wooden bridges of Suomenlinna set a height of their own when they are drawn. Nothing compared the two. The crowd knew the wooden bridges through a special case, the player did not.

Done when: `node tools/feet-check.js` finds no walking lane, walk or guide path more than 6 cm below or above the drawn ground in the bundled city, except where the list below says why, and a test fails when a builder draws a level surface that does not carry.

## How it works now

Who draws a surface to stand on marks its triangles with `tread()` while building the mesh. The worker sends them along as a grid (`floor-grid.js`), and `surfaceAt()` answers from the same triangles that are on the screen. Feet, player, camera, stops, lamps and street furniture ask there. `heightAt()` alone is bare earth, for those who build on it.

## Measured

Offline over the bundled city, metres that lie 6 cm to 1.9 m below the drawn waterfront (piers, quays, shore, bridges):

| | Length | Before | After | Deepest before |
|---|---|---|---|---|
| Walking lanes, over their width | 743 km | 2,753 m | 20 m | 1.90 m |
| Longer walks over several lanes, counted each time one passes | 5,788 km | 10,445 m | 83 m | 1.90 m |
| Paths of the walking guide | 17,415 km | 4,583 m | 75 m | 1.89 m |

People on bridges, offline, metres along a deck whose walkers were put below it, 57 m of the lanes and 431 m of the walks into the water:

| | On a deck | Before | After |
|---|---|---|---|
| Walking lanes | 2,902 m | 2,029 m | 0 m |
| Longer walks | 14,802 m | 9,107 m | 0 m |

Cause: `walkingSurface()` had a quick path for one cell of the terrain that never asked for bridges. The walker also did not say which way it goes, which alone cost 311 m of lanes. The count above this one did not see it, because it asked `standingAt()` instead of the function of the crowd.

Street furniture: of 11,784 pieces 153 stood more than 30 cm below the upper level at their place, now 57. Of those 54 are name plates at junctions, two are cabinets and one a bin, all beside or under bridges on land. The data does not say whether they belong up or down, so they stay below.

Placing one walker takes 45 to 67 ns in the street, 62 on Pitkäsilta, at most 287 on the shore rock of Suomenlinna. A lookup in the street takes 31 ns with it, at the shore 56 to 95. The grid holds 5,606 triangles of the harbour (0.4 MB) and 160,328 of the shore (7.3 MB), made in the worker in 11 and 124 ms.

In the running city, 15 windows of 192 m at Ruoholahti and Jätkäsaari: 1,320 m of ways apart from the drawn ground before the levels, 140 m after. Of the rest 136 m are the bridge Jaalasilta, where feet hang 11 to 15 cm above the bank of the ramp.

## Weak points

- The sweep of the whole city in the browser is not finished: 30 of about 240 windows of the inner city with the last state. The numbers for the whole city above are offline and know piers, quays, shore and bridges only.
- On the bare asphalt of a bridge feet hang 6 cm above it, because the mesh keeps that far below the street strips. On the banks of ramps it is up to 15 cm.
- Shelters at stops stand on a slab 7 cm high that does not carry: about 105 m of walks in six parts of the inner city cross one. Registering it means that stops, shelter guests and company must not add the slab a second time.
- Feet reach up to 1 m beyond the edge of a bridge, because lanes are not exact. Railings that stop people belong to `tasks/solid-things.md`, as do boulders, boats, monuments and stairs.
- A lane that crosses below a bridge at less than 37 degrees to it would be put on top.

- Found on 25 December with the repaired tool, not repaired: on the banks of bridge ramps feet hang up to 26 cm above the drawn slope (86,-2388; 1026,-384; 1369,-1664), and on the ramp at 2088,-1001 the asphalt lies up to 31 cm above the feet (181 m of 2,940 m of walks in that window). Under the bridge at 1051,-372 the girder hangs 1.6 to 1.9 m above a mapped path, so heads touch it.

## What failed on the way

- The tool took the cards of tree crowns for ground, and added the rise of a platform to a platform that already carries.
- `standingAt()` cannot serve as "below the bridge": where no way is mapped underneath it is the deck. The player on the shore below Lauttasaaren silta would have been lifted onto it.

- The first run of the tool saw nothing but the sky: the city leaves out every program that it has not drawn before.
- The first run asked for the player's height without saying how high the eye is, and then the player is always below a bridge. The app itself did that in `moveGround()`.
- After the change to WebGPU the tool saw nothing in its first window, or half of the city: a draw whose pipeline is not built yet is left out. It repeats the picture until nothing is left out.
- It left out asphalt and pavements, since they write no depth, and compared feet with the lower bed of a bridge. That made much of what the list above says about bare asphalt.
- It took the underside of a bridge for ground.
