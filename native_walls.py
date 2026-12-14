"""Repack the cached municipal photos without resampling visible wall islands.

Use the same CITY_CACHE and dependencies as city_detail.py. The ranges must
match the shipped detail pages exactly. No new survey downloads are needed.
"""

import json
import numpy as np
from PIL import Image, ImageFilter
import city_import as city
import city_detail as detail

dest = city.dest / "walls"
limit = 1536
padding = 4


def pack(items):
    # Split by location rather than cropping a connected wall in two.
    rows = []
    layout = []
    top = 0
    for item in sorted(items, key=lambda item: -item["h"]):
        w, h = item["w"] + padding * 2, item["h"] + padding * 2
        row = next((r for r in reversed(rows) if r[0] + w <= limit), None)
        if row is None:
            if top + h > limit:
                coords = np.array([i["center"] for i in items])
                dim = np.argmax(np.ptp(coords, axis=0))
                items = sorted(items, key=lambda i: i["center"][dim])
                n = len(items) // 2
                assert n
                yield from pack(items[:n])
                yield from pack(items[n:])
                return
            row = [0, top]
            top += h
            rows.append(row)
        layout.append((row[0] + padding, row[1] + padding, item))
        row[0] += w
    if layout:
        yield max(r[0] for r in rows), top, layout


def generate(key, jobs, origin=(0, 0)):
    # Recover the exact old layout to define affine transforms between
    # the two UV domains, including the original two-pixel gutters.
    items = list(detail.crops(city.source(jobs), origin))
    with Image.open(detail.out / (key + ".webp")) as im:
        size, height = im.size
    scale, layout, old_height = detail.arrange(items, size)
    assert height == old_height
    if scale > 0.78:
        return []
    base = np.fromfile(detail.out / (key + ".bin"), "<f4").reshape(-1, 5)
    ranges = []
    start = 0
    for x, y, w, h, verts, im, box in layout:
        first = start
        start += len(verts)
        assert np.allclose(base[first:start, :3], verts[:, :3], atol=0.0002, rtol=0)
        if im.width <= 8:
            continue
        uv = (verts[:, 3:5] * [w, h] + [x, y]) / [size, height]
        assert np.allclose(base[first:start, 3:5], uv, atol=0.000001)
        t = verts.reshape(-1, 3, 5)[:, :, :3]
        normals = np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0])
        area = np.linalg.norm(normals, axis=1).sum() * 0.5
        if area < 24 or abs(normals[:, 1]).sum() > area * 0.52:
            continue
        width, depth = box[2] - box[0], box[3] - box[1]
        factor = min(1.0, (limit - 2 * padding) / max(width, depth))
        if factor < scale * 1.22:
            continue
        low = verts[:, :3].min(axis=0)
        high = verts[:, :3].max(axis=0)
        ranges.append(
            dict(
                w=round(width * factor),
                h=round(depth * factor),
                box=box,
                image=im,
                center=((low + high) * 0.5)[[0, 2]],
                bounds=[
                    *np.floor(low).astype(int).tolist(),
                    *np.ceil(high).astype(int).tolist(),
                ],
                old=(x, y, w, h),
                first=first,
                n=len(verts),
            )
        )
    assert start == len(base)
    output = []
    for number, (width, depth, layout) in enumerate(pack(ranges)):
        atlas = Image.new("RGB", (width, depth), (112, 112, 112))
        spans = []
        for x, y, item in layout:
            w, h = item["w"], item["h"]
            image = item["image"].crop(item["box"])
            if image.size != (w, h):
                image = image.resize((w, h), Image.Resampling.LANCZOS)
            atlas.paste(
                Image.fromarray(
                    np.pad(
                        np.array(image),
                        ((padding, padding), (padding, padding), (0, 0)),
                        mode="edge",
                    )
                ),
                (x - padding, y - padding),
            )
            a, b, c, d = item["old"]
            mapping = [
                size * w / c / width,
                height * h / d / depth,
                (x - a * w / c) / width,
                (y - b * h / d) / depth,
            ]
            spans.append(
                [
                    item["first"],
                    item["n"],
                    *[round(v, 8) for v in mapping],
                    *item["bounds"],
                ]
            )
        name = f"{key}-{number}"
        atlas = atlas.filter(
            ImageFilter.UnsharpMask(radius=1.1, percent=87, threshold=3)
        )
        atlas.save(dest / (name + ".webp"), quality=89, method=3)
        output.append(dict(key=name, width=width, spans=spans))
    return output


def bake():
    full = json.loads((city.cache / "full.json").read_text())
    pages = detail.gather(full)
    dest.mkdir(exist_ok=True)
    index = {}
    entries = json.loads((detail.out / "index.json").read_text())
    for item in sorted(entries, key=lambda p: "74618-3794" not in p["key"]):
        key = item["key"]
        jobs = pages[key.replace("-", "/") + ".glb"]
        assert jobs and all((city.cache / k).is_file() for k in jobs)
        groups = generate(key, jobs)
        if groups:
            index[key] = groups
            print(key, len(groups), sum(len(g["spans"]) for g in groups), flush=True)
    (dest / "index.json").write_text(json.dumps(index, separators=(",", ":")))


if __name__ == "__main__":
    bake()
