# Overpasses that pass over
status: active
branch: r6/bridges
priority: medium
area: streets

About 75 bridge outlines on land, mostly overpasses, and all railway bridges still lie on the terrain, so crossing roads meet at one level (report of `bridge-decks`). The 26 bridges over water have deck profiles in `public/decks.json`, and `surfaceAt` and `roadAlong` in `terrain.js` already serve everything that stands or drives on a deck. Ramps end on the 16 m terrain grid, which is coarse at embankments. Simulated walkers have no footpaths on any bridge.

Done when: overpasses and railway bridges have measured decks from the same laser scans, traffic below a deck passes under it, and pictures from both levels show it. `DECKS.md` says what is measured and what is estimated.
