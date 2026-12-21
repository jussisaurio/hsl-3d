"""Fit municipal model foundations against the same terrain triangles as the viewer."""
import subprocess

import numpy as np

import scene_grid as geo


def extend_bases(a, grid):
    # Keep eaves fixed. Move the bottom of the model just below local ground
    # where the 16 m grid slopes away from the much more detailed city model.
    if grid.shape != geo.terrain_shape:
        raise ValueError(f"Unexpected terrain shape {grid.shape}")
    rows, columns = grid.shape
    x = np.clip(a[:, 0] / geo.terrain_step - geo.bounds["west"] * geo.subdivisions, 0, columns - 1)
    z = np.clip(a[:, 2] / geo.terrain_step - geo.bounds["north"] * geo.subdivisions, 0, rows - 1)
    i = np.minimum(np.floor(x).astype(int), columns - 2)
    j = np.minimum(np.floor(z).astype(int), rows - 2)
    u, v = x - i, z - j
    b, c = grid[j, i + 1], grid[j + 1, i]
    ground = np.where(
        u + v <= 1,
        grid[j, i] * (1 - u - v) + b * u + c * v,
        grid[j + 1, i + 1] * (u + v - 1) + b * (1 - v) + c * (1 - u),
    )
    ids = a[:, 5].astype(int)
    low = np.full(ids.max() + 1, np.inf)
    np.minimum.at(low, ids, a[:, 1])
    feet = (a[:, 1] <= low[ids] + 0.05) & (abs(a[:, 1] - ground) < 4)
    a[feet, 1] = np.minimum(a[feet, 1], ground[feet] - 0.7)


def load_ground():
    sample = """
 import {unpack} from './terrain-grid.js'
 import {readFileSync} from 'node:fs'
 import {gunzipSync} from 'node:zlib'
 const {heights}=unpack(gunzipSync(readFileSync('public/terrain.bin')))
 process.stdout.write(Buffer.from(Float32Array.from(heights,h=>h*0.1).buffer))
 """
    return np.frombuffer(
        subprocess.check_output(["node", "--input-type=module", "-e", sample]), "<f4"
    ).reshape(geo.terrain_shape)
