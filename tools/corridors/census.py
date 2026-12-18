"""Measure best current UV density on sampled, visible walls."""

from promote import baseline, density, dims, walls

existing = baseline(include_corridor=True)

for count, i, v, p, src in walls():
    old, _ = density(v, dims)
    actual, _ = density(v, existing[3 * i][1] if 3 * i in existing else dims)
    print(
        "wall",
        int(count),
        i,
        round(old, 2),
        round(actual, 2),
        p.round().astype(int).tolist(),
        src,
    )
