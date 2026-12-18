"""Promote complete survey subtrees to L18, including clipped tile seams.

Run after district_detail and district_blocks. CITY_CACHE supplies the original
hierarchy. Optionally point STREET_CACHE at a separate cache for the leaf GLBs.
"""
import json
import os
import subprocess
from pathlib import Path
from hashlib import sha256
import city_import as city
import city_detail as detail
import native_walls
import district_openings as windows
import window_infill as infill

# Cover Fredrikinkatu, both sides of Iso Roobertinkatu, Viiskulma and southern Punavuori.
parents = {f"17/{x}/{z}.glb" for x in range(74614, 74619) for z in (37944, 37945)}
parents.update(f"17/{x}/{z}.glb" for x in (74614, 74615) for z in (37942, 37943))
parents.add("17/74616/37943.glb")  # Iso Roobertinkatu crosses the central tile seam.
southern = {"16/37307/18973.glb", "16/37308/18973.glb"}


def sources():
    groups = detail.gather(southern, True)
    assert groups.keys() == southern
    roots = parents.union(*(set(parts) for parts in groups.values()))
    leaves = detail.gather(roots)
    assert leaves.keys() == roots
    assert all(k.startswith("18/") for parts in leaves.values() for k in parts)
    pages = {k: leaves[k] for k in parents}
    for key, parts in groups.items():
        pages[key] = {k: tr for part in parts for k, tr in leaves[part].items()}
    return pages


def bake(openings_only=False):
    windows.cv.setNumThreads(1)
    pages = dict.fromkeys(parents | southern) if openings_only else sources()
    city.cache = Path(os.environ.get("STREET_CACHE", city.cache))
    city.remaining = 80 * 1024**2
    for name in sorted({k for jobs in pages.values() if jobs for k in jobs}):
        city.get(name)
    blocks = native_walls.dest / "blocks.json"
    wall_index = json.loads(blocks.read_text())
    openings = Path("district-openings.json")
    index = json.loads(openings.read_text())
    rebuilt = []
    ledger = infill.previous
    for path in sorted(detail.out.glob("93??-47??.json")):
        tile = path.stem
        a, b = map(int, tile.split("-"))
        origin = ((a - 9327) * 1216, (b - 4742) * 1216)
        entries = json.loads(path.read_text())
        changed = False
        for item in entries:
            key = item["key"]
            parent = key[len(tile) + 1:].replace("-", "/") + ".glb"
            if parent not in pages:
                continue
            rebuilt.append(key)
            if not openings_only:
                jobs = pages[parent]
                update = detail.render(parent, jobs, item["ranges"], tile + "-", origin)
                assert key == update["key"]
                item.update(update)
                changed = True
                groups = native_walls.generate(key, jobs, origin)
                if groups:
                    wall_index[key] = groups
                else:
                    wall_index.pop(key, None)
            # Patches are keyed by triangle offsets, so rebuild all derived
            # windows and infill against the replacement, even for slivers.
            records = windows.process(key, repeated=True)
            ledger.pop(key, None)
            old = index.pop(key, 0)
            target = city.dest / "openings" / (key + ".bin")
            if len(records):
                records.tofile(target)
                base, extra = infill.fill(key, None)
                if extra:
                    target.write_bytes(base + extra)
                    ledger[key] = [len(records), sha256(base + extra).hexdigest()]
                index[key] = len(records) + len(extra) // 32
            elif old:
                raise ValueError(f"{key} lost all {old} registered windows")
            print("native sheets", len(wall_index.get(key, [])), "windows", old, "->", index.get(key, 0), flush=True)
        if changed:
            path.write_text(json.dumps(entries))
    assert rebuilt
    if not openings_only:
        subprocess.run(["node", "bake-building-styles.js", os.getenv("BUILDING_REGISTER", ""), *rebuilt], check=True)
    blocks.write_text(json.dumps(wall_index, separators=(",", ":")))
    Path("block-pages.json").write_text(json.dumps(sorted(wall_index), indent=2) + "\n")
    for path, obj in ((openings, index), (infill.ledger, ledger)):
        path.write_text(json.dumps(obj, indent=2, sort_keys=True) + "\n")


if __name__ == "__main__":
    import sys
    bake("--openings-only" in sys.argv)
