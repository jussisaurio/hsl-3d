# /// script
# requires-python = ">=3.10"
# dependencies = ["numpy", "pyproj", "pillow"]
# ///
"""Run with uv run tests/city-ground.py from the project root."""
import json
import subprocess
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import city_import as city
import scene_grid as geo


def check():
    west, north, east, south = geo.metre_bounds(geo.bounds)
    old_edge = geo.metre_bounds(geo.bundled_bounds)[3]
    samples = [
        (0, old_edge), (17, old_edge + 98), (-12, -old_edge - 400),
        (134.765, 267.735), (-10.75, 43.125), (west, north),
        (east, south), (west - 17, north - 12), (east + 4, south + 9),
    ]
    script = """
    import {loadTerrain, heightAt} from './terrain.js'
    import {readFile} from 'node:fs/promises'
    global.fetch = async path => new Response(await readFile('public' + path))
    await loadTerrain()
    console.log(JSON.stringify(JSON.parse(process.argv[1]).map(([x,z]) => heightAt(x,z))))
    """
    heights = json.loads(subprocess.check_output(
        ["node", "--input-type=module", "-e", script, json.dumps(samples)]
    ))
    assert max(heights) > 0
    vertices = np.array([[x, y, z, 0, 0, i] for i, ((x, z), y) in
                         enumerate(zip(samples, heights, strict=True))], dtype=float)
    city.extend_bases(vertices, city.load_ground())
    np.testing.assert_allclose(vertices[:, 1], np.array(heights) - 0.7, atol=1e-5)


if __name__ == "__main__":
    check()
