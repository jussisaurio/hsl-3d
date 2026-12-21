"""Extend the municipal base and close-up imagery through the West Harbour."""
import json
import sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np
import city_import as city
import scene_grid as geo
import city_detail as detail

city.remaining = 96 * 1024**2
city.jobs = {}
islands = "--islands" in sys.argv
city.west, city.east = (2 * geo.tile_size, 3 * geo.tile_size) if islands else (-2 * geo.tile_size, 2 * geo.tile_size)
city.north, city.south = 2 * geo.tile_size, 4 * geo.tile_size if islands else 3 * geo.tile_size
city.traverse(json.loads(city.get("tileset.json"))["root"], "tileset.json", np.eye(4))
pages = detail.gather(city.jobs, True)
with ThreadPoolExecutor(max_workers=3) as pool:
    for _ in pool.map(city.get, city.jobs):
        pass
index = city.dest / "index.json"
manifest = json.loads(index.read_text())
entries = list(city.source(city.jobs))
# The base model stops at the church drum. Preserve the higher-resolution
# dome at every distance so the lantern can remain physically attached.
if islands:
    name = "15/18658/9488.glb"
    detail.fetch({name:pages[name]})
    def church(a):
        v = a.reshape(-1,3,6)
        center = v[:,:,[0,2]].mean(axis=1)
        return np.linalg.norm(center-[2622.7,2941.7],axis=1)<24
    fine = np.vstack([a.reshape(-1,3,6)[church(a)] for _,a,_ in city.source(pages[name])])
    assert len(fine) == 248 and fine[:,:,1].max()>52.9
    replaced = 0
    for i,(job,a,image) in enumerate(entries):
        if job != name or not church(a).any():
            continue
        selected = church(a)
        old = a.reshape(-1,3,6)[selected]
        assert np.all(old[:,:,3:5]==.5) and np.all(fine[:,:,3:5]==.5)
        fine[:,:,5] = old[0,0,5]
        entries[i] = (job,np.concatenate([a.reshape(-1,3,6)[~selected],fine]).reshape(-1,6),image)
        replaced += 1
    assert replaced == 1
tiles = [(2,2),(2,3)] if islands else [(x,2) for x in range(-2,2)]
for x,z in tiles:
    key = geo.tile_key(x, z)
    origin = geo.tile_origin(key)
    item = city.export(key, *origin, entries)
    if not item:
        continue
    base = detail.ranges(None, pages, key, origin, entries)
    detail.fetch({name:pages[name] for name in base})
    replacements = []
    for name, ranges in base.items():
        try:
            replacements.append(detail.render(name, pages[name], ranges, key+"-", origin))
        except ValueError as exc:
            if str(exc) != "empty page":
                raise
    (detail.out / (key+".json")).write_text(json.dumps(replacements))
    manifest[key] = item
index.write_text(json.dumps(manifest, indent=2))
