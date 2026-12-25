# Feet stand on what is drawn
status: active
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

A lookup in the street takes 31 ns with it, at the shore 56 to 95. The grid holds 5,606 triangles of the harbour (0.4 MB) and 160,328 of the shore (7.3 MB), made in the worker in 11 and 124 ms.

## What failed on the way

- The first run of the tool saw nothing but the sky: the city leaves out every program that it has not drawn before.
- The first run asked for the player's height without saying how high the eye is, and then the player is always below a bridge. The app itself did that in `moveGround()`.
