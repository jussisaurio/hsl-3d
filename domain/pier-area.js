// Where every mapped pier has a deck of its own, see bake-harbor.py and
// bake-piers.js. The ground maps draw piers only outside of it.
export const modelledPier = (x, z) => x > -2600 && x < 3090 && z > -2200 && z < 4100;
