# /// script
# requires-python = ">=3.10"
# dependencies = ["osmium>=4.0"]
# ///
"""Open canopy footprint bounds from the regional HSL OSM extract, see STOPS.md."""
import json
import scene_grid as geo
from collections import defaultdict
import sys
import osmium as osm
from pathlib import Path

class Canopies(osm.SimpleHandler):
    def __init__(self):
        super().__init__()
        self.tiles = defaultdict(list)

    def way(self, w):
        if not w.is_closed():
            return
        if w.tags.get('building') in ('roof','carport') or w.tags.get('building:part')=='roof' or w.tags.get('amenity')=='shelter':
            pts = [geo.project(p.lat, p.lon) for p in w.nodes if p.location.valid()]
            if len(pts)<4: return
            x,z = zip(*pts)
            a,b,c,d = min(x),min(z),max(x),max(z)
            if max(c-a,d-b)>150: return
            for i, j in geo.tiles_touching(a, b, c, d):
                if geo.in_bounds(i, j):
                    dx, dz = geo.tile_size * i, geo.tile_size * j
                    self.tiles[geo.tile_key(i, j)].append([
                        round(a-dx, 1), round(b-dz, 1), round(c-dx, 1), round(d-dz, 1)
                    ])

handler = Canopies()
handler.apply_file(sys.argv[1],locations=True)
Path('public/canopies.json').write_text(json.dumps(handler.tiles, separators=(',',':')))
print(sum(map(len,handler.tiles.values())),'mapped open roofs and shelters')
