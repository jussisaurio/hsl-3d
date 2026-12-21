"""Rebuild /city from City of Helsinki 3D Urban model LoD2, CC BY 4.0.
https://www.hel.fi/en/decision-making/information-on-helsinki/maps-and-geospatial-data/helsinki-3d
Requires numpy, pillow, pyproj, curl, Node and the app's npm packages.
"""

import threading
import json
import math
import os
import posixpath
import pathlib
import subprocess
import numpy as np
import scene_grid as geo
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageDraw
from pyproj import Transformer

base = "https://kartta.hel.fi/3d/datasource-data/e5e7158a-52df-45a1-9be0-1be8f2828abd/"
cache = pathlib.Path(
    os.environ.get("CITY_CACHE", pathlib.Path.home() / ".cache" / "hsl3d-city")
)
dest = pathlib.Path("public/city")
cap = 60 * 1024 * 1024
guard = threading.Lock()
remaining = cap - sum(
    p.stat().st_size
    for p in cache.rglob("*")
    if p.suffix in (".glb", ".json") and ".venv" not in p.parts
)


def get(key):
    global remaining
    p = cache / key
    if not p.resolve().is_relative_to(cache.resolve()):
        raise ValueError(f"Invalid tile path {key}")
    if not p.exists():
        limit = (
            (6 * 1024 * 1024 if key.startswith("18/") else 1400 * 1024)
            if key.endswith(".glb")
            else 256 * 1024
        )
        with guard:
            if remaining < limit:
                raise RuntimeError("60 MB source cache limit")
            remaining -= limit
        print("fetch", key, flush=True)
        p.parent.mkdir(parents=True, exist_ok=True)
        subprocess.run(
            [
                "curl",
                "--max-filesize",
                str(limit),
                "-Ls",
                "--fail",
                "--retry",
                "2",
                base + key,
                "-o",
                str(p) + ".tmp",
            ],
            check=True,
        )
        os.replace(str(p) + ".tmp", p)
        with guard:
            remaining += limit - p.stat().st_size
    return p.read_bytes()


def locate(a, b):
    return geo.project_normalized(a / math.tau, np.arcsinh(np.tan(b)))


def traverse(t, key, transform, min_level=15):
    a, b, c, d, lo, hi = t["boundingVolume"]["region"]
    x, z = locate(a, d)
    X, Z = locate(c, b)
    if X < west or x > east or Z < north or z > south:
        return
    if "transform" in t:
        transform = transform @ np.array(t["transform"]).reshape(4, 4).T
    if "content" in t:
        name = posixpath.normpath(
            posixpath.join(os.path.dirname(key), t["content"]["uri"])
        )
        if name.endswith(".json"):
            traverse(json.loads(get(name))["root"], name, transform, min_level)
            return
        if name == "emptyContent.glb":
            for child in t.get("children", []):
                traverse(child, key, transform, min_level)
            return
        level = int(name.split("/")[0])
        station = name == "17/74617/37937.glb"
        church = name == "17/74620/37938.glb"
        target = (
            18
            if station or church
            else (17 if X > 0 and Z > 0 and x <= geo.tile_size and z <= geo.tile_size else 15)
        )
        if level >= max(target, min_level) or not t.get("children"):
            jobs[name] = transform[:3, 3].tolist()
            return
    for s in t.get("children", []):
        traverse(s, key, transform, min_level)


# The service encodes ECEF translations and Y-up GLBs. N2000 heights are
# used as the ellipsoid height by this tileset (verified against region bounds).
ecef = Transformer.from_crs(4978, 4979, always_xy=True)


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


def source(jobs, *, geometry_only=False):
    grid = None if geometry_only else load_ground()
    proc = subprocess.Popen(
        ["node", "city_decode.cjs", *(str(cache / k) for k in jobs)],
        stdout=subprocess.PIPE,
        env={**os.environ, "CITY_GEOMETRY_ONLY": "1" if geometry_only else ""},
    )

    def read():
        header = proc.stdout.read(4)
        assert len(header) == 4
        return proc.stdout.read(int.from_bytes(header, "little"))

    for key, origin in jobs.items():
        while raw := read():
            a = np.frombuffer(raw, np.float32).reshape(-1, 6).astype(float)
            x, y, z = origin
            u, v, h = ecef.transform(
                x + a[:, 0], y - a[:, 2], z + a[:, 1], radians=True
            )
            a[:, 0], a[:, 2] = locate(u, v)
            a[:, 1] = h
            if geometry_only:
                if read():
                    raise ValueError("Unexpected texture in geometry stream")
                yield key, a, None
                continue
            extend_bases(a, grid)
            if size := read():
                image = Image.frombytes(
                    "RGBA", tuple(np.frombuffer(size, np.uint32)), read()
                ).convert("RGB")
            else:
                image = Image.new("RGB", (8, 8), (153, 150, 144))
                a[:, 3:5] = 0.5
            yield key, a, image
    if proc.wait():
        raise RuntimeError("GLB decoder failed")


def cut(poly, axis, side, bound):
    if not len(poly):
        return []
    last = poly[-1]
    lp = (last[axis] - bound) * side
    out = []
    for p in poly:
        d = (p[axis] - bound) * side
        if d * lp < 0:
            out.append(last + (p - last) * (lp / (lp - d)))
        if d >= 0:
            out.append(p)
        last = p
        lp = d
    return out


def clip(a, x, z):
    tri = a.reshape(-1, 3, 6)
    lo = tri.min(axis=1)
    hi = tri.max(axis=1)
    full = (
        (lo[:, 0] >= x)
        & (hi[:, 0] <= x + geo.tile_size)
        & (lo[:, 2] >= z)
        & (hi[:, 2] <= z + geo.tile_size)
    )
    edge = (
        (hi[:, 0] >= x)
        & (lo[:, 0] <= x + geo.tile_size)
        & (hi[:, 2] >= z)
        & (lo[:, 2] <= z + geo.tile_size)
        & ~full
    )
    out = []
    for p in tri[edge]:
        for axis, side, bound in [
            (0, 1, x),
            (0, -1, x + geo.tile_size),
            (2, 1, z),
            (2, -1, z + geo.tile_size),
        ]:
            p = cut(p, axis, side, bound)
        for i in range(2, len(p)):
            out.extend([p[0], p[i - 1], p[i]])
    return np.vstack([tri[full].reshape(-1, 6), np.array(out).reshape(-1, 6)])


def pack(entries, limit):
    # Sorted shelf packing. Preserve detail on landmark GLBs.
    scale = 1.0
    while True:
        pages = []
        items = []
        for key, verts, im in entries:
            # Give the station and cathedral priority over peripheral blocks.
            cx, cz = np.mean(verts[:, [0, 2]], axis=0)
            distance = min(np.hypot(cx - 170, cz - 350), np.hypot(cx - 731, cz - 437))
            weight = 0.49 + 0.47 * max(0, 1 - distance / 400)
            if key in ["18/149234/75875.glb", "18/149241/75877.glb"]:
                weight = 1.0
            if limit < 8:
                weight = 0.85
            factor = min(2040 / max(im.size), scale * weight)
            w, h = [max(4, round(t * factor)) for t in im.size]
            items.append((h, w, verts, im))
        for h, w, verts, im in sorted(items, key=lambda t: -t[0]):
            for page in pages:
                for row in page:
                    if row[2] + w + 4 <= 2048 and row[1] >= h + 4:
                        break
                else:
                    y = sum(r[1] for r in page)
                    if y + h + 4 > 2048:
                        continue
                    row = [y, h + 4, 0, []]
                    page.append(row)
                break
            else:
                row = [0, h + 4, 0, []]
                pages.append([row])
            row[3].append((row[2] + 2, row[0] + 2, w, h, verts, im))
            row[2] += w + 4
        if len(pages) <= limit:
            return pages, scale
        scale *= 0.985


def export(key, x, z, entries):
    ids = set()
    groups = []
    for name, a, im in entries:
        v = clip(a, x, z)
        if not len(v):
            continue
        for i in np.unique(v[:, 5]):
            ids.add((name, i))
        # Crop away texels allocated to geometry in other tiles.
        box = np.array(im.size)
        low = np.maximum(0, np.floor(v[:, 3:5].min(axis=0) * box) - 3).astype(int)
        high = np.minimum(box, np.ceil(v[:, 3:5].max(axis=0) * box) + 3).astype(int)
        v[:, 3:5] = (v[:, 3:5] * box - low) / (high - low)
        groups.append((name, v[:, :5], im.crop((*low, *high))))
    if not groups:
        return None
    pages, scale = pack(groups, 8 if key == geo.station_tile else 2)
    print(key, len(ids), len(pages), scale, flush=True)
    tri = np.vstack([g[1] for g in groups]).reshape(-1, 3, 5)
    mask = Image.new("L", (geo.roof_cells, geo.roof_cells))
    draw = ImageDraw.Draw(mask)
    # Rasterize projected roof triangles in height order.
    points = (tri[:, :, [0, 2]] - [x, z]) / geo.roof_step
    height = tri[:, :, 1].max(axis=1)
    for i in np.argsort(height):
        draw.polygon(points[i].reshape(-1).tolist(), fill=max(1, math.ceil(height[i])))
    (dest / (key + ".mask")).write_bytes(mask.tobytes())
    for i, page in enumerate(pages):
        atlas = Image.new("RGB", (2048, 2048), (130, 130, 130))
        vertices = []
        for row in page:
            for u, v, w, h, verts, im in row[3]:
                thumb = im.resize((w, h), Image.Resampling.LANCZOS)
                atlas.paste(
                    Image.fromarray(
                        np.pad(np.array(thumb), ((2, 2), (2, 2), (0, 0)), mode="edge")
                    ),
                    (u - 2, v - 2),
                )
                verts[:, 3:5] = (verts[:, 3:5] * [w, h] + [u, v]) / 2048
                vertices.append(verts)
        a = np.vstack(vertices)
        assert np.isfinite(a).all()
        a.astype("<f4").tofile(dest / f"{key}-{i}.bin")
        atlas.save(dest / f"{key}-{i}.webp", quality=87, method=2)
    return dict(parts=len(pages), buildings=len(ids))


def build(jobs, tiles):
    dest.mkdir(exist_ok=True, parents=True)
    entries = list(source(jobs))
    manifest = {}
    for i, j in tiles:
        key = geo.tile_key(i, j)
        manifest[key] = export(key, i * geo.tile_size, j * geo.tile_size, entries)
    (dest / "index.json").write_text(json.dumps(manifest, indent=2))


if __name__ == "__main__":
    jobs = {}
    west, east, north, south = -geo.tile_size, geo.tile_size, -geo.tile_size, geo.tile_size
    traverse(json.loads(get("tileset.json"))["root"], "tileset.json", np.eye(4))
    print("jobs", len(jobs), flush=True)
    (cache / "full.json").write_text(json.dumps(jobs))
    with ThreadPoolExecutor(max_workers=3) as pool:
        for _ in pool.map(get, jobs):
            pass
    build(jobs, [(0, 0), (-1, 0), (0, -1), (-1, -1)])
