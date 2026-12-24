"""Read and write public/terrain.bin: decimetres, as differences along both axes."""
import gzip
from pathlib import Path

import numpy as np
import scene_grid as geo

FILE = Path(__file__).parent / "public" / "terrain.bin"


def write_terrain(heights):
    # Values outside ±127 use a marker followed by the two bytes of a signed little-endian word.
    dx = np.diff(heights.astype(np.int16), axis=1, prepend=np.int16(0))
    residual = np.diff(dx, axis=0, prepend=np.int16(0)).ravel()
    exceptions = np.flatnonzero(abs(residual) >= 128)
    words = residual[exceptions].astype("<i2").view(np.int8)
    residual[exceptions] = -128
    deltas = np.insert(residual.astype(np.int8), np.repeat(exceptions + 1, 2), words)
    FILE.write_bytes(gzip.compress(deltas.tobytes(), compresslevel=6, mtime=0))


def read_terrain():
    data = np.frombuffer(gzip.decompress(FILE.read_bytes()), np.int8)
    # An exception is a marker and two bytes. A marker inside another exception is data.
    skip, last = [], -3
    for m in np.flatnonzero(data == -128):
        if m - last > 2:
            skip.append(m)
            last = m
    skip = np.array(skip, int)
    keep = np.ones(len(data), bool)
    keep[skip + 1] = keep[skip + 2] = False
    values = data.astype(np.int32)
    values[skip] = (data[skip + 1].astype(np.int32) & 255) | (data[skip + 2].astype(np.int32) << 8)
    return values[keep].reshape(geo.terrain_shape).cumsum(0).cumsum(1)


def lower(heights, cuts):
    """Apply terrain-cuts.json: streets below bridges that a 16 m grid blurs with their banks."""
    for column, row, value in cuts:
        heights[row, column] = value
    return heights
