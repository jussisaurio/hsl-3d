"""Bake the second ring after city_import.py with the same cache."""

import json
from concurrent.futures import ThreadPoolExecutor
import numpy as np
import city_import as city
import scene_grid as geo

city.remaining = 96 * 1024**2
city.jobs = {}
city.west = city.north = -2 * geo.tile_size
city.east = city.south = 2 * geo.tile_size
city.traverse(json.loads(city.get("tileset.json"))["root"], "tileset.json", np.eye(4))
core = json.loads((city.cache / "full.json").read_text())
assert core.items() <= city.jobs.items()
with ThreadPoolExecutor(max_workers=3) as pool:
    for _ in pool.map(city.get, city.jobs):
        pass
index = city.dest / "index.json"
manifest = json.loads(index.read_text())
entries = list(city.source(city.jobs))
for i in range(-2, 2):
    for j in range(-2, 2):
        if i in (-1, 0) and j in (-1, 0):
            continue
        key = geo.tile_key(i, j)
        item = city.export(key, *geo.tile_origin(key), entries)
        if item:
            manifest[key] = item
index.write_text(json.dumps(manifest, indent=2))
