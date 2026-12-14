"""Refine the district municipal sources near the camera using level 17."""

import json
import sys
import numpy as np
from concurrent.futures import ThreadPoolExecutor
import city_import as city
import city_detail as detail

city.remaining = 512 * 1024**2
city.jobs = {}
city.west = city.north = -2432
city.east = city.south = 2432
city.traverse(json.loads(city.get("tileset.json"))["root"], "tileset.json", np.eye(4))
pages = detail.gather(city.jobs, True)
jobs = sorted({k for p in pages.values() for k in p})
print(len(pages), len(jobs), flush=True)
with ThreadPoolExecutor(max_workers=4) as pool:
    for _ in pool.map(city.get, jobs):
        pass

# Reconstruct exact triangle spans from each base atlas, including its
# original source order. The four original tiles predate the district pass.
full = json.loads((city.cache / "full.json").read_text())
entries = list(city.source(city.jobs))
core = [e for e in entries if e[0] in full]
assert list(full) == [k for k in city.jobs if k in full]
detail.out.mkdir(exist_ok=True)
manifest = json.loads((city.dest / "index.json").read_text())
for tile in sorted(
    manifest, key=lambda k: k not in ("9326-4740", "9326-4743", "9325-4743")
):
    if tile == "9327-4742" or tile.endswith(("-4744", "-4745")):
        continue
    a, b = map(int, tile.split("-"))
    x, z = a - 9327, b - 4742
    origin = (x * 1216, z * 1216)
    source = core if x in (-1, 0) and z in (-1, 0) else entries
    base = detail.ranges(None, pages, tile, origin, source)
    path = detail.out / (tile+".json")
    index = []
    if "--extend" in sys.argv and path.exists():
        index=json.loads(path.read_text())
        for item in index:
            name=item["key"][len(tile)+1:].replace("-","/")+".glb"
            assert base.pop(name)==item["ranges"]
    for name, ranges in base.items():
        try:
            index.append(detail.render(name, pages[name], ranges, tile + "-", origin))
        except ValueError as exc:
            if str(exc) != "empty page":
                raise
            print("No matching photo", name)
    (detail.out / (tile + ".json")).write_text(json.dumps(index))
