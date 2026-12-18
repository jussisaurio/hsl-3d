"""Upgrade exact-geometry wall islands by fitting existing detail UVs.
Run corridor.py first to scout. This step uses only cached local GLBs, adds
no new vertices and never modifies shipped geometry or window groups.
"""

from collections import Counter
from hashlib import sha256
from pathlib import Path

import cv2 as cv
from corridor import (
    Image,
    base,
    city,
    detail,
    dims,
    json,
    key,
    leaf,
    math,
    np,
    origin,
    os,
    out,
    walls,
)
from PIL import ImageFilter

import native_walls
from openings import project

cv.setNumThreads(1)
native_walls.limit = 1024
pad = native_walls.padding
quality = int(os.environ.get("WALL_QUALITY", "81"))
target = float(os.environ.get("WALL_DENSITY", "14"))
budget = int(os.environ.get("WALL_BUDGET", "300000"))
outdir = out / os.environ.get("WALL_VARIANT", "refined")
outdir.mkdir(exist_ok=True)


def density(v, dims):
    a, b = (v.reshape(-1, 3, 5)[:, 1:] - v.reshape(-1, 3, 5)[:, :1]).transpose(1, 0, 2)
    area = np.linalg.norm(np.cross(a[:, :3], b[:, :3]), axis=1).sum() * 0.5
    pixels = abs(a[:, 3] * b[:, 4] - a[:, 4] * b[:, 3]).sum() * 0.5 * np.prod(dims)
    return math.sqrt(pixels / area), area


def remap(v, verts, photo, err):
    # The source used a different projection. Resample only if all triangles
    # match exactly and the old UV islands are still non-overlapping.
    if len(verts) != len(v) or np.max(abs(v[:, [0, 2]] - verts[:, [0, 2]])) > 0.003:
        return
    raw_d, area = density(verts, photo.size)
    base_d, _ = density(v, dims)
    low = v[:, 3:].min(axis=0)
    extent = np.ptp(v[:, 3:], axis=0)
    if np.min(extent) < 1e-5:
        return
    scale = min(1.0, target / raw_d)
    wh = extent * dims * scale * raw_d / base_d
    wh = np.rint(wh * min(1.0, (native_walls.limit - 2 * pad) / max(wh))).astype(int)
    if min(wh) < 20 or density(v, wh / extent)[0] < base_d * 1.65:
        return
    w, h = wh.tolist()
    src = verts[:, 3:] * photo.size - 0.5
    dst = (v[:, 3:] - low) / extent * wh - 0.5
    field = np.full((h, w, 2), np.nan, dtype="f")
    for a, b in zip(
        dst.reshape(-1, 3, 2).astype("f"), src.reshape(-1, 3, 2).astype("f")
    ):
        if cv.contourArea(a) < 1 or cv.contourArea(b) < 1:
            return
        m = cv.getAffineTransform(a, b)
        mask = np.zeros((h, w), np.uint8)
        cv.fillConvexPoly(mask, np.rint(a).astype("i"), 1)
        yy, xx = np.nonzero(mask)
        uv = np.column_stack([xx, yy]) @ m[:, :2].T + m[:, 2]
        prev = field[yy, xx]
        valid = np.isfinite(prev[:, 0])
        if valid.any() and np.max(abs(uv[valid] - prev[valid])) > 3:
            return
        field[yy, xx] = uv
    # Fill off-island texels with the nearest wall colour for lower mips.
    holes = np.isnan(field[:, :, 0])
    _, labels = cv.distanceTransformWithLabels(
        holes.astype("B"), cv.DIST_L2, 5, labelType=cv.DIST_LABEL_PIXEL
    )
    field[holes] = field[~holes][labels[holes] - 1]
    result = cv.remap(
        np.array(photo), field, None, cv.INTER_LINEAR, borderMode=cv.BORDER_REPLICATE
    )
    return {
        "image": Image.fromarray(result),
        "w": w,
        "h": h,
        "factor": 1 / extent,
        "shift": -low / extent,
        "base_d": base_d,
        "raw_d": raw_d,
        "area": area,
        "err": float(err),
        "residual": 0.0,
    }


def fit(v, candidate):
    verts, im, box, f = candidate
    if im.width <= 8 or f < 1:
        return
    if np.max(abs(verts[0, :3] - v[0, :3])) > 220:
        return
    near = np.max(abs(v[:, None, :3] - verts[None, :, :3]), axis=2)
    err = near.min(axis=1).max()
    if err > 0.001 or near.min(axis=0).max() > 0.001:
        if "WALL_STOP" not in os.environ or err > 0.8:
            return
        # The L18 atlas can combine several independent planes. Match
        # whole triangles with the same winding and horizontal positions.
        # Allow small differences in the terrain skirt and eave altitude.
        matched = []
        candidates = verts.reshape(-1, 3, 5)
        for t in v.reshape(-1, 3, 5):
            best = None
            for shift in range(3):
                a = np.roll(candidates, shift, axis=1)
                diff = abs(a[:, :, :3] - t[:, :3])
                below = t[:, 1] < v[:, 1].min() + 1
                ok = (diff[:, :, [0, 2]].max((1, 2)) < 0.003) & (
                    diff[:, :, 1] < np.where(below, 0.8, 0.12)
                ).all(1)
                for k in np.flatnonzero(ok):
                    if best is not None:
                        return
                    best = a[k]
            if best is None:
                return
            matched.extend(best)
        return remap(v, np.array(matched), im.crop(box), err)

    original = verts
    verts = verts[near.argmin(1)]
    # Compare in native texels after reorienting portrait and mirrored crops.
    photo = im.crop(box)
    uv = verts[:, 3:5]
    for swap in (False, True):
        xy = uv[:, ::-1] if swap else uv
        dim = np.array(photo.size[::-1] if swap else photo.size)
        model = np.array(
            [
                np.linalg.lstsq(
                    np.c_[v[:, j + 3], np.ones(len(v))], xy[:, j], rcond=None
                )[0]
                for j in range(2)
            ]
        )
        factor, shift = model.T
        residual = np.max(abs(xy - (v[:, 3:] * factor + shift)) * dim)
        if residual > 1.5:
            continue
        if swap:
            photo = photo.transpose(Image.Transpose.TRANSPOSE)
        if factor[0] < 0:
            photo = photo.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
        if factor[1] < 0:
            photo = photo.transpose(Image.Transpose.FLIP_TOP_BOTTOM)
        shift = np.where(factor < 0, 1 - shift, shift)
        factor = abs(factor)
        base_d, area = density(v, dims)
        raw_d, _ = density(v, factor * photo.size)
        frac = min(
            1.0, target / raw_d, (native_walls.limit - 2 * pad) / max(photo.size)
        )
        if raw_d * frac < base_d * 1.65:
            continue
        w, h = np.rint(np.array(photo.size) * frac).astype(int).tolist()
        return {
            "image": photo,
            "w": w,
            "h": h,
            "factor": factor,
            "shift": shift,
            "base_d": base_d,
            "raw_d": raw_d,
            "area": area,
            "err": float(err),
            "residual": float(residual),
        }

    return remap(v, original, photo, err)


def baseline(include_corridor=False):
    old = {}
    for group in json.loads((native_walls.dest / "blocks.json").read_text()).get(
        key, []
    ):
        if not include_corridor and "-corridor-" in group["key"]:
            continue
        path = native_walls.dest / (group["key"] + ".webp")
        with Image.open(path) as im:
            dim = np.array(im.size)
        for span in group["spans"]:
            i, n, s, t = span[:4]
            for j in range(i, i + n, 3):
                old[j] = (i + n - j, dim * [s, t], path, span)
    return old


existing = baseline()
reject = {
    "9327-4741-15-18655-9482": {3294, 3808},
    "9326-4741-15-18652-9483": {1168, 1442, 6213, 5674, 6246},
    "9326-4741-15-18652-9482": {1618, 1286},
}


def collect(items):
    pin = (
        json.loads((Path(__file__).parent / "corridor-sources.json").read_text())
        if "WALL_PIN" in os.environ
        else None
    )
    sources = {
        k: tr
        for k, tr in leaf.items()
        if (out / k).exists() and (pin is None or k in pin)
    }
    city.cache = out
    # Use millimetre geometry checks in addition to the UV residual test.
    candidates = list(detail.crops(city.source(sources), origin))
    result = []
    rows = [row.tobytes() for row in base.astype("<f4")]
    counts = Counter(rows)
    for score, i, v, p, src in items:
        if score < 40 or i in reject.get(key, set()):
            continue
        # The compact vertex layout shares XYZUV vertices. Do not assign
        # a photo if that would modify an adjacent triangle at an island seam.
        used = Counter(rows[3 * i : 3 * i + len(v)])
        if any(counts[a] != n for a, n in used.items()):
            continue
        if 3 * i in existing:
            n, _, _, span = existing[3 * i]
            if n != len(v) or span[0] != 3 * i:
                continue
        for c in candidates:
            m = fit(v, c)
            if not m:
                continue
            if 3 * i in existing:
                n, dim, *_ = existing[3 * i]
                if n < len(v):
                    continue
                m["base_d"], _ = density(v, dim)
                estimate, _ = density(v, m["factor"] * [m["w"], m["h"]])
                if estimate < m["base_d"] * 1.65:
                    continue
            print("match", i, int(score), round(m["err"], 6), round(m["residual"], 3))
            result.append(dict(**m, score=score, center=p, i=i, v=v))
            break
    return result


def render(rows, number):
    width, height, layout = rows
    atlas = Image.new("RGB", (width, height), (112, 112, 112))
    group = {"key": key + "-corridor-" + str(number), "width": width, "spans": []}
    for x, y, r in layout:
        w, h = r["w"], r["h"]
        photo = r["image"].resize((w, h), Image.Resampling.LANCZOS)
        atlas.paste(
            Image.fromarray(
                np.pad(np.array(photo), ((pad, pad), (pad, pad), (0, 0)), mode="edge")
            ),
            (x - pad, y - pad),
        )
        v = r["v"]
        s = r["factor"] * [w, h] / atlas.size
        t = (r["shift"] * [w, h] + [x, y]) / atlas.size
        uv = (v[:, 3:] * s + t) * atlas.size
        assert np.all(uv > [x - 1, y - 1]) and np.all(uv < [x + w + 1, y + h + 1])
        bounds = [
            *np.floor(v[:, :3].min(0)).astype(int).tolist(),
            *np.ceil(v[:, :3].max(0)).astype(int).tolist(),
        ]
        r["span"] = [
            3 * int(r["i"]),
            len(v),
            *[round(float(e), 8) for e in [*s, *t]],
            *bounds,
        ]
        group["spans"].append(r["span"])
        r["density"] = density(v, s * atlas.size)[0]
    atlas = atlas.filter(ImageFilter.UnsharpMask(radius=1, percent=50, threshold=3))
    fn = outdir / (group["key"] + ".webp")
    atlas.save(fn, quality=quality, method=3)
    return group, fn, fn.stat().st_size


def compare(groups):
    old = cv.imread(str(detail.out / (key + ".webp")))
    for group in groups:
        img = cv.imread(str(outdir / (group["key"] + ".webp")))
        for span in group["spans"]:
            i = span[0] // 3
            a = project(base, [*span[:2], 1, 1, 0, 0], old)
            if span[0] in existing:
                _, _, photo, old_span = existing[span[0]]
                a = project(base, [*span[:2], *old_span[2:]], cv.imread(str(photo)))
            b = project(base, span, img)
            if not a or not b:
                continue
            cv.imwrite(
                str(outdir / f"{i}.jpg"),
                np.hstack([a[0], b[0]]),
                [cv.IMWRITE_JPEG_QUALITY, 94],
            )


def bake():
    items = walls()
    photos = collect(items)
    assert photos, "No cached exact matches"
    while photos:
        chunks = [
            render(layout, n) for n, layout in enumerate(native_walls.pack(photos))
        ]
        size = sum(q[2] for q in chunks)
        if size <= budget:
            break
        for group, fn, b in chunks:
            fn.unlink()
        del photos[np.argmin([r["score"] / (r["w"] * r["h"]) for r in photos])]
    assert photos, "Budget too small"
    groups = [q[0] for q in chunks]
    (outdir / "groups.json").write_text(
        json.dumps({key: groups}, separators=(",", ":"))
    )
    print(
        "cost",
        size,
        [q[2] for q in chunks],
        "area",
        round(sum(p["area"] for p in photos)),
        "rays",
        sum(p["score"] for p in photos),
    )
    for p in photos:
        print(
            "result",
            p["i"],
            *[round(p[k], 2) for k in ("base_d", "density", "raw_d", "area", "score")],
        )
    compare(groups)
    (outdir / "geometry.sha256").write_text(
        sha256((detail.out / (key + ".bin")).read_bytes()).hexdigest() + "\n"
    )
    (outdir / "sources.json").write_text(
        json.dumps(
            {
                k: sha256((out / k).read_bytes()).hexdigest()
                for k in leaf
                if (out / k).exists()
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    bake()
