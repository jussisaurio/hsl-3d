"""Pack the City of Helsinki tree register into local centimetre-scale tiles."""

from collections import defaultdict
import json
import math
from pathlib import Path
import struct
import sys
import urllib.request

SOURCE = "https://kartta.hel.fi/ws/geoserver/avoindata/wfs?service=WFS&version=2.0.0&request=GetFeature&typeNames=avoindata:Puurekisteri_piste&outputFormat=application/json&srsName=EPSG:3857&propertyName=geom,suku,kokoluokka,paatyyppi,istutusvuosi&count=80000"
data = json.loads(
    Path(sys.argv[1]).read_text()
    if len(sys.argv) > 1
    else urllib.request.urlopen(SOURCE, timeout=120).read()
)
assert data["numberMatched"] == len(data["features"])
assert data["crs"]["properties"]["name"].endswith("3857")
tiles = defaultdict(list)
classes = {
    "0 - 10 cm": 1,
    "10 - 20 cm": 2,
    "20 - 30 cm": 3,
    "30 - 50 cm": 4,
    "50 - 70 cm": 5,
    "70 cm -": 6,
}
species = {
    name: i + 1
    for i, name in enumerate(
        [
            "Tilia",
            "Acer",
            "Betula",
            "Pinus",
            "Ulmus",
            "Sorbus",
            "Quercus",
            "Alnus",
            "Prunus",
            "Malus",
            "Populus",
            "Picea",
            "Salix",
            "Crataegus",
            "Larix",
            "Fraxinus",
            "Abies",
            "Thuja",
        ]
    )
}
for f in data["features"]:
    p = f["properties"]
    if p["paatyyppi"] not in ("Katu", "Puisto"):
        continue
    e, n, *_ = f["geometry"]["coordinates"]
    x, z = (
        8192 * e / (math.pi * 6378137) + 8192 - 9327,
        8192 - 4742 - 8192 * n / (math.pi * 6378137),
    )
    a, b = math.floor(x), math.floor(z)
    if -23 <= a < 17 and -22 <= b < 10:
        tiles[f"{9327 + a}-{4742 + b}"].append(
            [
                round((x - a) * 60800),
                round((z - b) * 60800),
                species.get(p["suku"], 0),
                classes.get(p["kokoluokka"], 0)
                + (8 if p["paatyyppi"] == "Katu" else 0),
            ]
        )
out = Path("public/trees")
out.mkdir(exist_ok=True)
counts = {}
for key, rows in sorted(tiles.items()):
    counts[key] = len(rows)
    (out / (key + ".bin")).write_bytes(
        b"".join(struct.pack("<HHBB", *row) for row in rows)
    )
(out / "index.json").write_text(json.dumps(counts, separators=(",", ":")))
print(sum(counts.values()), "trees in", len(counts), "tiles")
print("center", counts["9327-4742"])
