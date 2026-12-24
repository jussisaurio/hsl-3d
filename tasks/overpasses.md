# Overpasses that pass over
status: review
branch: r6/bridges
priority: medium
area: streets

About 75 bridge outlines on land, mostly overpasses, and all railway bridges still lie on the terrain, so crossing roads meet at one level (report of `bridge-decks`). The 26 bridges over water have deck profiles in `public/decks.json`, and `surfaceAt` and `roadAlong` in `terrain.js` already serve everything that stands or drives on a deck. Ramps end on the 16 m terrain grid, which is coarse at embankments. Simulated walkers have no footpaths on any bridge.

Done when: overpasses and railway bridges have measured decks from the same laser scans, traffic below a deck passes under it, and pictures from both levels show it. `DECKS.md` says what is measured and what is estimated.

Notes:

- 53 decks on land, six of them railway bridges, with heights from the open scans of 2008 (42) and 2021 (11). `DECKS.md` lists what is measured, what is estimated and what is not covered.
- The two faults of `bridge-decks` are fixed: the gap between Kulosaarensilta and Itäväylä (the decks met at 6 degrees) and the step at Katajaharju. A picture check with bus 500 confirms the first.
- Failed: telling the levels apart by direction with one limit for all decks. Trams cross under Auroransilta at a shallow angle and climbed it. Each deck now has its own limit.
- Failed: draping each corner of a street strip by itself. Side streets beside Porkkalankatu reach below its edge, so half of each strip rose 7 m. A corner now follows the axis of its strip, and strips carry the bridge mark of the map.
- Failed: supports as single walls. On sloping ground only a wedge of them showed. Wide land decks stand on rows of columns.
- Failed: lifting a deck wherever the terrain is higher. Over skewed railway bridges that made a hump of 1 m, because the rectangle reaches past the outline.
- Check of 212,087 recorded vehicle positions: the 2 m jumps of buses 55 and 56 at Itäväylä are gone. Left are bus 59 at Kulosaari (4 m, was there before) and one train at the edge of the Nordenskiöldinkatu bridge (1.9 m).
- Failed: draping strips that overhang a deck down to the ground. At the Hakamäentie ramp that hung a wall across the tracks. They are cut off now.
- Weak: streets are drawn at a typical width, so asphalt sticks out up to 3 m below the railing of the narrow Hakamäentie ramp. The earth beside some ramps is one plain slope, bushes grow through the bank at Nordenskiöldinkatu, and columns are typical, not observed.
- Cost, 3bb19c23 against 7bed71fe, by day, three times each: Porkkalankatu 3.36 to 3.47 ms per drawing (+2.8 % ± 0.8, 14 more draws), the railway over Teollisuuskatu 2.58 to 2.63 ms (+2.0 % ± 0.5, 11 more draws). In the second view some streets were missing in both versions, because the tool ran without a network. `decks.json` grows from 12.2 to 24.2 KB compressed.
- Next: decks for the small bridges without an outline, and narrower asphalt on narrow ramps.
