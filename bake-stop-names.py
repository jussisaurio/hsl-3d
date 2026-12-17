"""Generate the optional spoken and displayed Swedish stop names from HSL GTFS."""
import csv
import io
import json
from pathlib import Path
import sys
import zipfile

routes = Path("public/routes")
names = {
    stop[2]
    for path in routes.glob("*.json")
    for pattern in json.loads(path.read_text())
    for stop in pattern["stops"]
}
sv = {}
with zipfile.ZipFile(sys.argv[1]) as archive:
    with archive.open("translations.txt") as stream:
        for row in csv.DictReader(io.TextIOWrapper(stream, encoding="utf-8-sig")):
            if (row["table_name"], row["field_name"], row["language"]) != (
                "stops", "stop_name", "sv"
            ):
                continue
            fi = row["field_value"]
            value = row["translation"].strip()
            if fi in names and value:
                if sv.setdefault(fi, value) != value:
                    raise ValueError(f"Conflicting translations for {fi}")
if sv.get("Pasila") != "Böle" or sv.get("Pasilan asema") != "Böle station":
    raise ValueError("Unexpected GTFS translations")
print(len(names), len(sv), sum(k != v for k,v in sv.items()))
print("Unmatched", sorted(names-sv.keys())[:30])
Path("stop-names-sv.json").write_text(json.dumps(sv,ensure_ascii=False,indent=2,sort_keys=True)+"\n")
