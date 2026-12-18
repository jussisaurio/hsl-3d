"""Reproduce the curated sample from Finna. Run in this folder."""
import hashlib
import json
from pathlib import Path
import re
import subprocess
import time
from urllib.parse import urlencode

places = json.loads(Path("places.json").read_text())
folder = Path("archive")
folder.mkdir(exist_ok=True)
def fetch(url, limit):
    time.sleep(0.35)
    return subprocess.check_output(["curl","--disable","-fsS","--max-time","25","--max-filesize",str(limit),url],timeout=30)
params = {"id[]":[p[1] for p in places],"field[]":["id","title","year","geoLocations","imagesExtended","imageRights","accessRestrictions","nonPresenterAuthors"]}
records = json.loads(fetch("https://api.finna.fi/v1/record?"+urlencode(params,doseq=True),1_000_000))["records"]
rows = []
for name, ident, year, point, license, authors in places:
    r, = [v for v in records if v["id"]==ident]
    photo=r["imagesExtended"][0]
    if (r["year"]!=year or r["geoLocations"]!=[point] or [a["name"] for a in r.get("nonPresenterAuthors",[])]!=authors
        or r["imageRights"]["copyright"]!=license or photo["rights"]["copyright"]!=license or license not in ["PDM","CC BY 4.0"]):
        raise ValueError(f"Review record changes at {ident}")
    rights=r["imageRights"]["link"].replace("http://","https://")
    if rights not in ("https://creativecommons.org/licenses/by/4.0/deed.fi","https://creativecommons.org/publicdomain/mark/1.0/deed.fi"):
        raise ValueError(rights)
    source = f"https://www.finna.fi/Cover/Show?source=Solr&id={ident}&index=0&size=large"
    if source!="https://www.finna.fi"+photo["urls"]["large"]:raise ValueError("Check image endpoint")
    path=folder/(name+".jpg")
    data=path.read_bytes() if path.exists() else fetch(source,3_000_000)
    if not data.startswith(b"\xff\xd8") or not data.endswith(b"\xff\xd9"):raise ValueError(path)
    lon,lat=map(float,re.fullmatch(r"POINT\(([0-9.]+) ([0-9.]+)\)",point).groups())
    path.write_bytes(data)
    rows.append(dict(name=name,id=ident,title=r["title"],year=int(year),lat=lat,lon=lon,license=license,rights=rights,authors=authors,sha256=hashlib.sha256(data).hexdigest(),access=r.get("accessRestrictions")))
    print(name, len(data),flush=True)
Path("photos.json").write_text(json.dumps(rows,ensure_ascii=False,indent=2)+"\n")
