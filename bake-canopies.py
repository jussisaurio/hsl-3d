# /// script
# requires-python = ">=3.10"
# dependencies = ["osmium>=4.0"]
# ///
"""Open canopy footprint bounds from the regional HSL OSM extract, see STOPS.md."""
import json
import math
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
            pts = [((p.lon/360*16384+8192-9327)*1216,(8192*(1-math.asinh(math.tan(math.radians(p.lat)))/math.pi)-4742)*1216) for p in w.nodes if p.location.valid()]
            if len(pts)<4: return
            x,z = zip(*pts)
            a,b,c,d = min(x),min(z),max(x),max(z)
            if max(c-a,d-b)>150: return
            for i in range(math.floor(a/1216),math.floor(c/1216)+1):
                for j in range(math.floor(b/1216),math.floor(d/1216)+1):
                    if -23<=i<17 and -22<=j<10:
                        self.tiles[f"{9327+i}-{4742+j}"].append([round(a-1216*i,1),round(b-1216*j,1),round(c-1216*i,1),round(d-1216*j,1)])

handler = Canopies()
handler.apply_file(sys.argv[1],locations=True)
Path('public/canopies.json').write_text(json.dumps(handler.tiles, separators=(',',':')))
print(sum(map(len,handler.tiles.values())),'mapped open roofs and shelters')
