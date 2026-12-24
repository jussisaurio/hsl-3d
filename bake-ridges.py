# /// script
# requires-python = ">=3.10"
# dependencies = ["numpy", "pyproj", "pillow"]
# ///
"""Extract heights and roof planes from Helsinki 3D Urban model LoD2, CC BY 4.0."""
import json
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor
import numpy as np
import scene_grid as geo
import city_import as city

def sources(bounds, budget):
    city.remaining = budget * 1024**2
    city.jobs = {}
    city.west, city.north, city.east, city.south = geo.metre_bounds(bounds)
    city.traverse(json.loads(city.get("tileset.json"))["root"], "tileset.json", np.eye(4), min_level=17)
    # The tiles with photographs too: their storeys and heights are the measure
    # for buildings that the model lacks, and their footprints cast shadows.
    print(len(city.jobs), "source tiles", flush=True)
    with ThreadPoolExecutor(max_workers=3) as pool:
        list(pool.map(city.get, city.jobs))
    return city.jobs

if __name__ == "__main__":
    # The bundled tiles, or with --streamed those around them in all of Helsinki.
    streamed = "--streamed" in sys.argv
    jobs = sources(dict(west=-8, north=-12, east=15, south=7), 2200) if streamed else sources(geo.bundled_bounds, 300)
    # Finish decoding before touching any map tiles. A truncated source
    # must never be treated as evidence that buildings have no roof data.
    with tempfile.NamedTemporaryFile(suffix=".bin") as triangles:
        for _, vertices, _ in city.source(jobs, geometry_only=True):
            triangles.write(vertices[:, :3].astype("<f4").tobytes())
        triangles.flush()
        subprocess.run(["node", *(["fit-streamed.js", triangles.name, str(city.cache / "map")] if streamed
                                  else ["fit-ridges.js", triangles.name])], check=True)
