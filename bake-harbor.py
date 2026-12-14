# /// script
# requires-python = ">=3.10"
# dependencies = ["osmium>=4.0"]
# ///
"""uv run bake-harbor.py /path/to/hsl.osm.pbf

Use the HSL OSM extract documented in HARBOR.md. Coordinates are local
project metres. The coastline is ordered with the water on the right.
"""
import json
import math
import sys
from pathlib import Path
import osmium as osm

# Surveyed straight-edged harbour basins around Kauppatori and the cruise terminals.
# Only these verified coast sections get stone coping. Rocky shores stay untouched.
QUAYS = {
    499729175, 499729176, 499729177, 499729181, 32880640,
    499729192, 499729196, 123367030, 499729184,
    1103242115, 569021931, 653692302, 1136150350,
}


def project(lon, lat):
    return [round(((lon / 360) * 16384 + 8192 - 9327) * 1216, 2),
            round((8192 * (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) - 4742) * 1216, 2)]


def extract(path):
    tags = osm.filter.TagFilter(('man_made', 'pier'), ('man_made', 'quay'),
                                ('natural', 'coastline'), ('emergency', 'life_ring'))
    source = osm.FileProcessor(path).with_locations('sparse_mem_array').with_filter(tags)
    out = {'walls': [], 'decks': [], 'rings': []}
    for feature in source:
        t = feature.tags
        if feature.is_node() and t.get('emergency') == 'life_ring':
            x, z = project(feature.location.lon, feature.location.lat)
            if -2600 < x < 3090 and -2200 < z < 4100:
                out['rings'].append([x, z])
        if not feature.is_way():
            continue
        if any(not n.location.valid() for n in feature.nodes):
            continue
        points = [project(n.lon, n.lat) for n in feature.nodes]
        if len(points) < 2 or not any(-2600 < x < 3090 and -2200 < z < 4100 for x, z in points):
            continue
        if t.get('natural') == 'coastline':
            if feature.id == 117426265:
                # The two stone ferry berths on the north of Iso Mustasaari.
                # Stop where the separate sloped landing stage begins.
                start = points.index([2614.57, 2806.96])
                end = points.index([2496.96, 2784.81])
                assert end - start == 14
                out['walls'].append([feature.id, points[start:end+1]])
                continue
            if feature.id not in QUAYS:
                continue
            # Keep the southern canal banks up to the bridge. Do not join
            # disjoint runs or extend walls onto the northern shoreline.
            groups = [[]]
            for x, z in points:
                if feature.id in {1103242115, 569021931} and (x > 1158 or z < 525):
                    groups.append([])
                else:
                    groups[-1].append([x, z])
            out['walls'].extend([feature.id, path] for path in groups if len(path) > 1)
        elif t.get('man_made') in {'pier', 'quay'}:
            closed = points[0] == points[-1]
            if t.get('man_made') == 'quay' and not closed:
                continue
            if closed and len(points) < 4:
                continue
            width = 0 if closed else float(t.get('width', '2.1'))
            stone = t.get('man_made') == 'quay' or t.get('surface') in ('paving_stones', 'concrete')
            out['decks'].append([feature.id, width, int(stone), points])
    return out


if __name__ == '__main__':
    data = extract(sys.argv[1])
    print({k: len(v) for k, v in data.items()})
    print('Wall length', sum(math.dist(a, b) for _, p in data['walls'] for a, b in zip(p,p[1:])))
    Path('public/harbor.json').write_text(json.dumps(data, separators=(',', ':')))
