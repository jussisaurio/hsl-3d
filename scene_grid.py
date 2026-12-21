"""Shared Web Mercator frame for offline asset compilers and domain/grid.js."""
import json
import math
from pathlib import Path

_grid = json.loads((Path(__file__).parent / "domain/grid.json").read_text())
origin_x, origin_z = _grid["originX"], _grid["originZ"]
tile_size = _grid["tileSize"]
zoom = _grid["zoom"]
tiles_across = 2 ** zoom
half = tiles_across / 2
bounds = _grid["bounds"]
bundled_bounds = _grid["bundledBounds"]
terrain_step, roof_step = _grid["terrainStep"], _grid["roofStep"]
subdivisions = tile_size // terrain_step
roof_cells = tile_size // roof_step
terrain_shape = (
    (bounds["south"] - bounds["north"]) * subdivisions + 1,
    (bounds["east"] - bounds["west"]) * subdivisions + 1,
)
mercator_span = math.tau * 6378137 / tiles_across


def tile_key(column, row):
    return f"{origin_x + column}-{origin_z + row}"


station_tile = tile_key(0, 0)


def local_tile(key):
    x, _, z = key.partition("-")
    if not (x.isascii() and x.isdecimal() and z.isascii() and z.isdecimal()
            and int(x) < tiles_across and int(z) < tiles_across):
        raise ValueError(f"Invalid tile key {key}")
    return int(x) - origin_x, int(z) - origin_z


def tile_origin(key):
    i, j = local_tile(key)
    return i * tile_size, j * tile_size


def metre_bounds(box):
    return tuple(box[k] * tile_size for k in ("west", "north", "east", "south"))


def mercator_corner(column, row):
    """EPSG:3857 metres at a local tile corner, including fractional tiles."""
    return ((origin_x + column - half) * mercator_span,
            (half - origin_z - row) * mercator_span)


def project_normalized(turns, mercator_y):
    """Accept scalars and arrays without requiring NumPy for scalar callers."""
    return ((turns * tiles_across + half - origin_x) * tile_size,
            (half * (1 - mercator_y / math.pi) - origin_z) * tile_size)


def project(lat, lon):
    return project_normalized(lon / 360, math.asinh(math.tan(math.radians(lat))))


def mercator_tile(east, north):
    return east / mercator_span + half - origin_x, half - origin_z - north / mercator_span


def in_bounds(i, j):
    return bounds["west"] <= i < bounds["east"] and bounds["north"] <= j < bounds["south"]


_west, _north, _east, _south = metre_bounds(bounds)


def inside_scene(x, z):
    # Point features on the outer border are excluded by the OSM compilers.
    return _west < x < _east and _north < z < _south


def tiles_touching(west, north, east, south):
    """Include the far endpoint so a feature can be drawn on both sides of a seam."""
    for i in range(math.floor(west / tile_size), math.floor(east / tile_size) + 1):
        for j in range(math.floor(north / tile_size), math.floor(south / tile_size) + 1):
            yield i, j
