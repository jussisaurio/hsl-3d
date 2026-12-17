"""Extract platform-specific service lists from an HSL GTFS archive."""

import csv
from collections import defaultdict
import io
import json
from pathlib import Path
import sys
import zipfile

modes = {"109": "train", "1": "metro", "4": "ferry"}


def records(archive, name):
    with archive.open(name + ".txt") as stream:
        yield from csv.DictReader(io.TextIOWrapper(stream, encoding="utf-8-sig"))


with zipfile.ZipFile(sys.argv[1]) as archive:
    stops = {
        s["stop_id"]: s
        for s in records(archive, "stops")
        if s["vehicle_type"] in modes and s["location_type"] == "0"
    }
    routes = {
        r["route_id"]: r["route_short_name"]
        for r in records(archive, "routes")
        if r["route_type"] in modes
    }
    trips = {
        t["trip_id"]: routes[t["route_id"]]
        for t in records(archive, "trips")
        if t["route_id"] in routes
    }
    lines = defaultdict(set)
    with archive.open("stop_times.txt") as stream:
        data = csv.reader(io.TextIOWrapper(stream, encoding="utf-8-sig"))
        fields = next(data)
        stop, trip = fields.index("stop_id"), fields.index("trip_id")
        for r in data:
            if r[stop] in stops and r[trip] in trips:
                lines[r[stop]].add(trips[r[trip]])
result = []
for key in sorted(lines):
    s = stops[key]
    result.append(
        [
            float(s["stop_lat"]),
            float(s["stop_lon"]),
            s["stop_code"],
            s["stop_name"],
            modes[s["vehicle_type"]],
            s["platform_code"].strip(),
            " ".join(sorted(lines[key])),
            int(key),
        ]
    )
print(len(result), dict((m, sum(r[4] == m for r in result)) for m in modes.values()))
Path("platform-stops.json").write_text(
    json.dumps(result, ensure_ascii=False, separators=(",", ":")) + "\n"
)
