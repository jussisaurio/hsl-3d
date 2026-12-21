"""Generate optional municipal close-up pages without changing the base tiles.

Run after city_import.py with the same cache, dependencies and source snapshot.
"""

from concurrent.futures import ThreadPoolExecutor
import posixpath
import json
import numpy as np
from PIL import Image, ImageFilter
import city_import as city
import scene_grid as geo
from collections import defaultdict

out = city.dest / "detail"


# Each entry names a replacement hierarchy node. A page at level 18 already
# uses the best public photo, but retains more texels than the area-wide atlas.
def gather(full, district=False):
    # REPLACE descendants provide all building parts from their parent.
    def visit(t, path, tr, group=None):
        if "transform" in t:
            tr = tr @ np.array(t["transform"]).reshape(4, 4).T
        if "content" in t:
            k = posixpath.normpath(
                posixpath.join(posixpath.dirname(path), t["content"]["uri"])
            )
            if k.endswith(".json"):
                if (city.cache / k).is_file():
                    visit(json.loads(city.get(k))["root"], k, tr)
                return
            if k in full and (district or k.startswith(("17/", "18/"))):
                group = k
            if (
                group
                and k != "emptyContent.glb"
                and (
                    k.startswith(("17/", "18/") if district else "18/") or not t.get("children")
                )
            ):
                result[group][k] = tr[:3, 3].tolist()
                return
        for child in t.get("children", []):
            visit(child, path, tr, group)

    result = defaultdict(dict)
    visit(json.loads(city.get("tileset.json"))["root"], "tileset.json", np.eye(4))
    return result


def fetch(pages):
    # Cap additional source downloads at 320 MiB.
    city.remaining = 320 * 1024 * 1024
    with ThreadPoolExecutor(max_workers=3) as pool:
        for _ in pool.map(city.get, [k for v in pages.values() for k in v]):
            pass


def ranges(full, pages, tile=geo.station_tile, origin=(0, 0), source=None):
    # Mirror the base packer's order and verify every coordinate before creating
    # vertex ranges. Abort if the base tiles have changed since they were built.
    groups = []
    names = {}
    for name, a, im in source if source is not None else city.source(full):
        v = city.clip(a, *origin)
        if not len(v):
            continue
        box = np.array(im.size)
        low = np.maximum(0, np.floor(v[:, 3:5].min(axis=0) * box) - 3).astype(int)
        high = np.minimum(box, np.ceil(v[:, 3:5].max(axis=0) * box) + 3).astype(int)
        vertices = v[:, :5]
        groups.append((name, vertices, im.crop((*low, *high))))
        names[id(vertices)] = name
    packed, _ = city.pack(groups, 8 if tile == geo.station_tile else 2)
    result = defaultdict(list)
    for i, page in enumerate(packed):
        base = np.fromfile(city.dest / f"{tile}-{i}.bin", "<f4").reshape(-1, 5)
        index = 0
        for row in page:
            for _, _, _, _, verts, im in row[3]:
                end = index + len(verts)
                if not np.allclose(base[index:end, :3], verts[:, :3], atol=0.02):
                    raise ValueError(f"City base differs from atlas {i} at {index}")
                name = names[id(verts)]
                if name in pages:
                    result[name].append([i, index, len(verts)])
                index = end
        assert index == len(base)
    return result


def islands(tri):
    # Group triangles by connected UV islands so that photos of vertical
    # façades can receive priority over the overhead views of roofs.
    owner = {}
    parent = list(range(len(tri)))

    def find(i):
        while parent[i] != i:
            parent[i] = parent[parent[i]]
            i = parent[i]
        return i

    q = np.rint(tri[:, :, 3:5] * 32768).astype(int)
    for j, row in enumerate(q[:, :, 0] * 65536 + q[:, :, 1]):
        for v in row:
            parent[find(j)] = find(owner.setdefault(v, j))
    parts = defaultdict(list)
    for j in range(len(tri)):
        parts[find(j)].append(j)
    for ix in parts.values():
        yield tri[ix]


def crops(source, origin=(0, 0)):
    for name, a, im in source:
        v = city.clip(a, *origin)[:, :5].reshape(-1, 3, 5)
        if not len(v):
            continue
        if im.width <= 8:
            yield v.reshape(-1, 5), im, (0, 0, 8, 8), 1.0
            continue
        for patch in islands(v):
            n = np.cross(
                patch[:, 1, :3] - patch[:, 0, :3], patch[:, 2, :3] - patch[:, 0, :3]
            )
            vertical = abs(n[:, 1]).sum() < np.linalg.norm(n, axis=1).sum() * 0.54
            verts = patch.reshape(-1, 5)
            uv = verts[:, 3:5] * im.size
            lo = np.maximum(0, np.floor(uv.min(axis=0)) - 1).astype(int)
            hi = np.minimum(im.size, np.ceil(uv.max(axis=0)) + 1).astype(int)
            if (hi <= lo).any():
                raise ValueError("bad UVs")
            verts[:, 3:5] = (uv - lo) / (hi - lo)
            yield verts, im, (*lo, *hi), 1.0 if vertical else 0.38


def arrange(crops, size):
    scale = 1.0
    while scale > 0.05:
        rows = []
        items = []
        hmax = 0
        for verts, im, (l, t, r, b), factor in crops:
            frac = min((size - 8) / max(r - l, b - t), factor * scale)
            w, h = max(3, round((r - l) * frac)), max(3, round((b - t) * frac))
            items.append((h, w, verts, im, (l, t, r, b)))
        layout = []
        for h, w, verts, im, box in sorted(items, key=lambda a: -a[0]):
            row = next((r for r in reversed(rows) if r[0] + w + 4 <= size), None)
            if not row:
                if hmax + h + 4 > size:
                    break
                row = [0, hmax]
                rows.append(row)
                hmax += h + 4
            layout.append((row[0] + 2, row[1] + 2, w, h, verts, im, box))
            row[0] += w + 4
        else:
            return scale, layout, hmax
        scale *= 0.94
    raise ValueError("Page overflow")


def render(name, jobs, ranges, prefix="", origin=(0, 0)):
    elements = list(crops(city.source(jobs), origin))
    if not elements:
        raise ValueError("empty page")
    size = (
        3072
        if prefix and name.startswith("15/")
        else 3584
        if name.endswith("/75875.glb")
        else 2560
        if name.endswith("/75877.glb")
        else 2048
    )
    scale, layout, height = arrange(elements, size)
    atlas = Image.new("RGB", (size, height), (130, 130, 130))
    parts = []
    for x, y, w, h, verts, im, box in layout:
        thumb = im.crop(box).resize((w, h), Image.Resampling.LANCZOS)
        atlas.paste(
            Image.fromarray(
                np.pad(np.array(thumb), ((2, 2), (2, 2), (0, 0)), mode="edge")
            ),
            (x - 2, y - 2),
        )
        verts[:, 3:5] = (verts[:, 3:5] * [w, h] + [x, y]) / [size, height]
        parts.append(verts)
    data = np.vstack(parts)
    # Round-off at the tile clipping planes can turn floor(-epsilon) into -1.
    local = data[:, [0, 2]] - origin
    assert local.min() > -1e-6 and local.max() < geo.tile_size + 1e-6
    data[:, [0, 2]] = np.clip(local, 0, geo.tile_size) + origin
    assert (
        np.isfinite(data).all()
        and (data[:, 3:] >= 0).all()
        and (data[:, 3:] <= 1).all()
    )
    key = prefix + name.split(".")[0].replace("/", "-")
    atlas = atlas.filter(ImageFilter.UnsharpMask(radius=1, percent=62, threshold=3))
    atlas.save(out / f"{key}.webp", quality=90, method=3)
    data.astype("<f4").tofile(out / f"{key}.bin")
    bounds = [
        *np.floor(data[:, [0, 2]].min(axis=0)),
        *np.ceil(data[:, [0, 2]].max(axis=0)),
    ]
    print(
        key, (size, height), round(scale, 2), len(layout), len(data), bounds, flush=True
    )
    return dict(key=key, bounds=bounds, ranges=ranges)


if __name__ == "__main__":
    full = json.loads((city.cache / "full.json").read_text())
    pages = gather(full)
    print(
        "Selected",
        len(pages),
        "pages",
        sum(map(len, pages.values())),
        "GLBs",
        flush=True,
    )
    out.mkdir(exist_ok=True)
    base = ranges(full, pages)
    pages = {k: v for k, v in pages.items() if k in base}
    fetch(pages)
    manifest = []
    for key, clusters in pages.items():
        try:
            manifest.append(render(key, clusters, base[key]))
        except ValueError as exc:
            if str(exc) != "empty page":
                raise
            print("No replacement geometry inside tile", key)
    (out / "index.json").write_text(json.dumps(manifest))
