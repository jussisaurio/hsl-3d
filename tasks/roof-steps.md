# Roofs that meet at tile edges
status: review
branch: r6/horizon
priority: low
area: city

A building across a tile edge gets its floor level once per tile. Of 141 pairs 58 % step by 0.5 m or more, at most 2 m, with a see-through slit.

Done when: one level per building is stored at bake time.

Notes:
- `bake-levels.js` finds the pieces of one house by where their outlines cross the edge of the tile, and stores one floor for all of them in `props/levels.json`. 573 joints, 325 of them (57 %) had a step. 4 pieces have no partner in the next tile.
- `tests/house-levels.test.js` works everything out again (0.3 s) and fails when the ground or the map has changed. Then run `node bake-levels.js`, before any bake that measures heights from the floor.
