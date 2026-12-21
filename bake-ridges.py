# /// script
# requires-python = ">=3.10"
# dependencies = ["numpy", "pyproj", "pillow"]
# ///
"""Extract roof planes from Helsinki 3D Urban model LoD2, CC BY 4.0."""
import json
import subprocess
import tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import numpy as np
import scene_grid as geo
import city_import as city

def sources():
    city.remaining = 300 * 1024**2
    city.jobs = {}
    city.west, city.north, city.east, city.south = geo.metre_bounds(geo.bundled_bounds)
    city.traverse(json.loads(city.get("tileset.json"))["root"], "tileset.json", np.eye(4), min_level=17)
    covered = json.loads(Path("public/city/index.json").read_text())
    jobs = {}
    for key, origin in city.jobs.items():
        level, x, z = map(int, key[:-4].split("/"))
        if level < geo.zoom:
            raise ValueError(f"Roof source spans multiple scene tiles: {key}")
        scale = 2 ** (level - geo.zoom)
        tile = f"{x//scale}-{z//scale}"
        if tile not in covered and Path(f"public/tiles/{tile}.pbf").exists():
            jobs[key] = origin
    print(len(jobs), "source tiles", flush=True)
    with ThreadPoolExecutor(max_workers=3) as pool:
        list(pool.map(city.get, jobs))
    return jobs

if __name__ == "__main__":
    jobs = sources()
    # Finish decoding before touching any map tiles. A truncated source
    # must never be treated as evidence that buildings have no roof data.
    with tempfile.TemporaryFile() as triangles:
        for _, vertices, _ in city.source(jobs, geometry_only=True):
            triangles.write(vertices[:, :3].astype("<f4").tobytes())
        triangles.seek(0)
        subprocess.run(["node", "fit-ridges.js"], stdin=triangles, check=True)
