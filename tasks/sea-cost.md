# The sea at its old price
status: active
priority: high
area: sky
branch: r8/sea-cost

The audit compared the state before all the work (d2bf1d9f) with a4da35bc, everything drawn anew: the coast by day (804,752,30) went from 4.22 to 6.71 ms, the harbour at night from the air (1000,1000,700) from 5.38 to 7.80. Each release looked harmless, the sum is not.

Done when
1. a table says what each part of the water costs in both views, timed on a quiet machine,
2. both views cost at most 15 % more than d2bf1d9f, timed with `tools/compare.js`,
3. before and after pictures by day, with a low sun and at night, from the quay and from the air, that a visitor cannot tell apart,
4. all tests pass and all shaders link.

Allowed: `sea-shader.js`, `look.js` and `world.js` (what the ground does under water), their tests, PERFORMANCE.md.
