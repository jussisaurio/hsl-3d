"""Promote selected city blocks to the last level in the municipal hierarchy."""

import json
import sys
from pathlib import Path
import city_detail as detail
import city_import as city
import native_walls

blocks = {
    "9326-4741-15-18652-9482": [(74610, 37930)],
    "9326-4741-15-18652-9483": [(74608, 37934), (74608, 37935)],
    "9326-4742-15-18652-9484": [(74610, 37939)],
    "9325-4743-15-18651-9487": [(74605, 37950), (74606, 37950), (74607, 37950), (74606, 37951), (74607, 37951)],
    "9325-4740-15-18651-9481": [(74605, 37924), (74606, 37924)],
}


def bake():
    roots = {key: key.split("-", 2)[2].replace("-", "/") + ".glb" for key in blocks}
    parents = detail.gather(set(roots.values()), True)
    leaves = detail.gather(
        {f"17/{x}/{z}.glb" for pairs in blocks.values() for x, z in pairs}
    )
    assert len(leaves) == sum(map(len, blocks.values()))
    detail.fetch(leaves)
    if "--fetch" in sys.argv:
        return
    index = native_walls.dest / "blocks.json"
    native_walls.dest.mkdir(exist_ok=True)
    data = {}
    for key, pairs in blocks.items():
        tile = key[:9]
        x, z = map(int, tile.split("-"))
        origin = ((x - 9327) * 1216, (z - 4742) * 1216)
        root = roots[key]
        jobs = parents[root].copy()
        for x, z in pairs:
            parent = f"17/{x}/{z}.glb"
            del jobs[parent]
            jobs.update(leaves[parent])
        path = detail.out / (tile + ".json")
        entries = json.loads(path.read_text())
        old = next(e for e in entries if e["key"] == key)
        updated = detail.render(root, jobs, old["ranges"], tile + "-", origin)
        assert old["key"] == updated["key"]
        old.update(updated)
        path.write_text(json.dumps(entries))
        groups = native_walls.generate(key, jobs, origin)
        print(key, len(groups), flush=True)
        if groups:
            data[key] = groups
    Path("block-pages.json").write_text(json.dumps(sorted(data), indent=2) + chr(10))
    index.write_text(json.dumps(data, separators=(",", ":")))


if __name__ == "__main__":
    bake()
