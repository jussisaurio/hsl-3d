# House fronts: win back the time, close the see-through surrounds
status: active
priority: high
area: buildings
branch: r6/shaders

The release of 24 December draws rooftops 16 % slower than the one before (5.77 to 6.71 ms) and the street 9 % slower. Also, at walking distance stone joints run through the pale surrounds of windows, and straight lintels hang above arched windows (critic, topic #229).

Done when: rooftops and street are within 5 % of 56fa352c with the same look, and joints no longer show through surrounds.

Notes (24 December):

- The joints in the surrounds and the straight lintels were fixed in 692bb591. The critic saw them gone.
- The time was lost in `roofing()`, not in the walls: its loop over edges made every pixel of the shared program slower. Without it (a4cda0e5) rooftops are 34 % faster, the street 24 %. A comparison with 56fa352c in `tools/compare.js` is still to do.
- Failed: a grid of near edges with the loop kept gained 1 %.
- A balcony door in a style with arched windows gets a curved top but can still have a straight hood (`o.head` is 0 for it, `o.clear` is not). Read in the code, not seen in a picture.
