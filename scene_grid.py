"""Shared Web Mercator frame for offline asset compilers and domain/grid.js."""
import json
import math
from pathlib import Path

_grid = json.loads((Path(__file__).parent / "domain/grid.json").read_text())
origin_x, origin_z = _grid["originX"], _grid["originZ"]
tile_size = _grid["tileSize"]
tiles_across = 2 ** _grid["zoom"]
half = tiles_across / 2


def project(lat, lon):
    return (
        (lon / 360 * tiles_across + half - origin_x) * tile_size,
        (half * (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) - origin_z)
        * tile_size,
    )
