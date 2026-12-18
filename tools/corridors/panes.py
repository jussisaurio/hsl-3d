"""Measure and verify district panes against registered high-detail imagery."""

import json
import os
from hashlib import sha256
from pathlib import Path

import cv2 as cv
import numpy as np
from bays import pages, proposals
from frontages import DOOR, frontage

from openings import pixels, project, root
from window_infill import existing

cv.setNumThreads(1)
target = Path(os.environ.get("WALL_WORK", Path(__file__).parent)) / "panes"
target.mkdir(exist_ok=True, parents=True)


def digest(data):
    return sha256(data).hexdigest()


manifest = json.loads((root / "walls" / "blocks.json").read_text())
index = json.loads(Path("district-openings.json").read_text())
ledger = json.loads(Path("window-infill.json").read_text())


def frames(name):
    data = np.fromfile(root / "detail" / (name + ".bin"), "<f4").reshape(-1, 5)
    for group in manifest[name]:
        if "-corridor-" not in group["key"]:
            continue
        image = cv.imread(str(root / "walls" / (group["key"] + ".webp")))
        for span in group["spans"]:
            yield span[0] // 3, project(data, span, image)


def draw(image, records, color):
    for x, y, w, h in records:
        cv.rectangle(image, (int(x), int(y)), (int(x + w), int(y + h)), color, 1)


def conflicts(p, rows):
    if not len(rows):
        return False
    _, x, y, z, nx, nz, w, h = p
    dx = x - rows[:, 1]
    dz = z - rows[:, 3]
    return np.any(
        (np.abs(y - rows[:, 2]) < (h + rows[:, 7]) / 2 + 0.015)
        & (np.abs(dx * nz - dz * nx) < (w + rows[:, 6]) / 2 + 0.015)
        & (np.abs(dx * nx + dz * nz) < 0.10)
        & (nx * rows[:, 4] + nz * rows[:, 5] > 0.975)
    )


def baseline(name):
    reviewed = json.loads(Path(__file__).with_name("pane-review.json").read_text())[
        name
    ]
    registered = [
        {
            "group": g,
            "sha": digest((root / "walls" / (g["key"] + ".webp")).read_bytes()),
        }
        for g in manifest[name]
        if "-corridor-" in g["key"]
    ]
    assert registered == reviewed.pop("photos"), f"changed registration on {name}"
    assert reviewed["geometry"] == digest(
        (root / "detail" / (name + ".bin")).read_bytes()
    )
    current = (root / "openings" / (name + ".bin")).read_bytes()
    assert len(current) == index[name] * 32
    assert ledger[name] == [reviewed["anchors"], digest(current)]
    assert digest(current) in (reviewed["before"], reviewed["after"], reviewed["upper"])
    return reviewed, current[: reviewed["count"] * 32]


def run():
    if not __debug__:
        raise RuntimeError("Enable validation by running without -O")
    assert pixels == 16
    total = 0
    plan = {}
    for name in pages:
        path = root / "openings" / (name + ".bin")
        reviewed, source = baseline(name)
        rows = np.frombuffer(source, "<f4").reshape(-1, 8)
        anchors, before = reviewed["anchors"], reviewed["before"]
        assert before == digest(source) and 0 < anchors < len(rows)
        geometry = np.fromfile(root / "detail" / (name + ".bin"), "<f4").reshape(-1, 5)
        extra = []
        included = {}
        for i, frame in frames(name):
            if frame is None:
                continue
            rgb, mask, n, world = frame
            prior = existing(rows, i, n, world, mask.shape[1])
            proposed = list(proposals(name, i, rgb, mask))
            uid = name + "-" + str(i)
            accepted = []
            for x, y, w, h in proposed:
                if x < 0 or y < 0 or x + w > mask.shape[1] or y + h > mask.shape[0]:
                    continue
                if not mask[y : y + h, x : x + w].all():
                    continue
                if not (9 <= w <= 46 and 16 <= h <= 60):
                    continue
                p = np.array(
                    [i, *world(x + w / 2, y + h / 2), *n, w / pixels, h / pixels], "<f4"
                )
                assert np.isfinite(p).all()
                assert (
                    abs(
                        (p[1] - geometry[3 * i, 0]) * n[0]
                        + (p[3] - geometry[3 * i, 2]) * n[1]
                    )
                    < 0.04
                )
                if conflicts(p, rows) or conflicts(p, np.asarray(extra)):
                    continue
                extra.append(p)
                accepted.append((x, y, w, h))
            if accepted:
                print(uid, "old", len(prior), "new", len(accepted), "of", len(proposed))
                included[str(i)] = len(accepted)
                draw(rgb, prior, (255, 196, 10))
                draw(rgb, accepted, (70, 255, 90))
                cv.imwrite(str(target / (uid + ".png")), rgb)
        upper = digest(source + np.asarray(extra, "<f4").tobytes())
        upper_count = len(rows) + len(extra)
        assert upper == reviewed["upper"] and upper_count == reviewed["upperCount"]
        for i, frame in frames(name):
            bays = sorted(frontage(name, i))
            if not bays:
                continue
            rgb, mask, n, world = frame
            prior = existing(rows, i, n, world, mask.shape[1])
            draw(rgb, prior, (255, 196, 10))
            for x, y, w, h, style in bays:
                assert (
                    x >= 0
                    and y >= 0
                    and x + w <= mask.shape[1]
                    and y + h <= mask.shape[0]
                )
                assert mask[y : y + h, x : x + w].all(), (name, i, x, y)
                assert 9 <= w <= 76 and 16 <= h <= 68
                tag = i if style is None else ~(4 * i + style)
                p = np.array(
                    [tag, *world(x + w / 2, y + h / 2), *n, w / pixels, h / pixels],
                    "<f4",
                )
                assert not conflicts(p, rows) and not conflicts(p, np.asarray(extra)), (
                    name,
                    i,
                    x,
                    y,
                )
                draw(
                    rgb,
                    [(x, y, w, h)],
                    (50, 180, 255) if style == DOOR else (70, 255, 90),
                )
                extra.append(p)
                included[str(i)] = included.get(str(i), 0) + 1
            cv.imwrite(str(target / (name + "-" + str(i) + "-street.png")), rgb[-148:])
        if extra:
            new = source + np.asarray(extra, "<f4").tobytes()

            plan[name] = {
                "before": before,
                "after": digest(new),
                "upper": upper,
                "upperCount": upper_count,
                "count": len(rows),
                "anchors": anchors,
                "groups": included,
                "geometry": digest(geometry.tobytes()),
            }
            assert plan[name] == reviewed, f"unreviewed output for {name}"
            (target / path.name).write_bytes(new)
            total += len(extra)
    assert set(plan) == set(pages)
    print(total, "additional panes")
    (target / "plan.json").write_text(json.dumps(plan, indent=2))


if __name__ == "__main__":
    run()
