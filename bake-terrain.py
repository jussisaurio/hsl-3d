"""Reproject NLS Finland bare earth elevation data onto the local map grid.

Run with uv run bake-terrain.py [directory-to-cache-GeoTIFFs].
See TERRAIN.md for data credits.
"""
# /// script
# requires-python = ">=3.10"
# dependencies = ["numpy", "rasterio"]
# ///
import gzip
from pathlib import Path
import subprocess
import sys
import tempfile

import numpy as np
import scene_grid as geo
from rasterio import Affine
from rasterio.merge import merge
from rasterio.warp import reproject, Resampling

BASE = "https://www.nic.funet.fi/index/geodata/mml/"
REGIONAL = "L4131 L4132 L4133 L4134 L4141 L4143 L4311 L4312 L4321 K4242 K4244 K4422"
CENTRAL = "L4133A L4133B L4133C L4133D"


def download(cache, path, tile):
    target = cache / f"{tile}.tif"
    if not target.exists():
        url = f"{BASE}{path}/{tile[:2]}/{tile[:3]}/{target.name}"
        print(f"Downloading {tile}", flush=True)
        tmp = target.with_suffix(".part")
        subprocess.run(["curl", "-fsSL", "--retry", "3", url, "-o", str(tmp)], check=True)
        tmp.replace(target)
    return target


def bake(cache):
    cache.mkdir(parents=True, exist_ok=True)
    # Vertices coincide with every 16th project metre, including both boundaries.
    pixel = geo.mercator_span / geo.subdivisions
    west, north = geo.mercator_corner(geo.bounds["west"], geo.bounds["north"])
    affine = Affine(pixel, 0, west - pixel / 2, 0, -pixel, north + pixel / 2)
    terrain = np.zeros(geo.terrain_shape, np.float32)
    for path, names in [("dem10m/2019", REGIONAL), ("dem2m/2008_latest", CENTRAL)]:
        tiles = [download(cache, path, tile) for tile in names.split()]
        # Mosaic before downsampling so adjacent source sheets blend at the edges.
        data, transform = merge(tiles)
        reproject(data[0], terrain,
                  src_transform=transform, src_crs=3067, src_nodata=-9999,
                  dst_transform=affine, dst_crs=3857, init_dest_nodata=False,
                  resampling=Resampling.bilinear, num_threads=3)
        del data
    # Level marine areas across source sheets with different acquisition dates.
    heights = np.rint(terrain * 10).astype(np.int16)
    heights[heights <= 3] = 0

    # Store decimetre differences along both axes. Values outside ±127
    # use a marker followed by the two bytes of a signed little-endian word.
    dx = np.diff(heights, axis=1, prepend=np.int16(0))
    residual = np.diff(dx, axis=0, prepend=np.int16(0)).ravel()
    exceptions = np.flatnonzero(abs(residual) >= 128)
    words = residual[exceptions].astype("<i2").view(np.int8)
    residual[exceptions] = -128
    deltas = np.insert(residual.astype(np.int8), np.repeat(exceptions + 1, 2), words)
    out = Path(__file__).parent / "public" / "terrain.bin"
    out.write_bytes(gzip.compress(deltas.tobytes(), compresslevel=6, mtime=0))
    print(out, out.stat().st_size, "bytes", terrain.shape, "max", terrain.max())


if __name__ == "__main__":
    if len(sys.argv) > 1:
        bake(Path(sys.argv[1]))
    else:
        with tempfile.TemporaryDirectory() as tmp:
            bake(Path(tmp))
