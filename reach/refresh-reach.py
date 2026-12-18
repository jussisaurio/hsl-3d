"""Rebuild the bundled HSL schedule from an official ZIP. Python >= 3.11."""
import argparse
import csv
import datetime as dt
import gzip
import hashlib
import io
import json
import os
from pathlib import Path
import shutil
import struct
import subprocess
import sys
import tempfile
import zipfile
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parent
URL = "https://infopalvelut.storage.hsldev.com/gtfs/hsl.zip"
ZONE = ZoneInfo("Europe/Helsinki")
MAX = 160_000_000
PACK = ROOT / "network.pack"
SHORE = ROOT / "shore.pack"
CREDIT = ROOT / "network.source.json"


def check(ok, error):
    if not ok:
        raise ValueError(error)


def digest(path):
    with path.open("rb") as stream:
        return hashlib.file_digest(stream, "sha256").hexdigest()


def dates(version, start, end, today):
    issued = dt.datetime.strptime(version, "%Y-%m-%d %H:%M:%S").date()
    check(0 <= (today - issued).days <= 2, "Unissued or stale HSL feed")
    check(start < today, "Missing preceding service day")
    check(14 <= (end - today).days <= 100, "Insufficient or suspicious calendar")


def inspect_zip(path, today):
    check(0 < path.stat().st_size <= MAX, "Unexpected ZIP size")
    with zipfile.ZipFile(path) as archive:
        files = archive.infolist()
        check(len(set(archive.namelist())) == len(files) <= 64, "Unexpected file list")
        check(sum(f.file_size for f in files) <= 2_500_000_000, "Excessive ZIP expansion")
        check(archive.getinfo("feed_info.txt").file_size < 4096, "Invalid feed_info")
        text = archive.read("feed_info.txt").decode("utf-8-sig")
        info, = csv.DictReader(io.StringIO(text))
        check(info["feed_publisher_name"] == "Helsingin seudun liikenne", "Unknown publisher")
        start, end = [dt.date.fromisoformat(info["feed_" + k + "_date"]) for k in ("start", "end")]
        dates(info["feed_version"], start, end, today)
        return info["feed_version"], start.isoformat(), end.isoformat()


def header(path):
    check(500_000 <= path.stat().st_size <= 2_500_000, "Unexpected pack size")
    with gzip.open(path) as stream:
        length, = struct.unpack("<I", stream.read(4))
        check(0 < length < 4_000_000, "Unexpected pack header")
        return json.loads(stream.read(length))


def verify(path, source, today, previous):
    expected = inspect_zip(source, today)
    data = header(path)
    check(data["format"] == 2, "Unexpected format")
    check(tuple(data[k] for k in ("version", "start", "end")) == expected, "Wrong calendar")
    check(data["sha256"] == digest(source), "Source digest mismatch")
    if previous.exists():
        prior = header(previous)
        check(data["version"] >= prior["version"], "Refusing schedule rollback")
        check(data["end"] >= prior["end"], "Review earlier calendar cutoff")
    check(7000 <= len(data["stops"]) <= 14000, "Check boarding point count")
    check(len(data["lines"]) >= 10000, "Check trip pattern count")
    check(len(data["calendar"]) == (dt.date.fromisoformat(data["end"]) -
          dt.date.fromisoformat(data["start"])).days + 1, "Missing service dates")
    check(all(data["masks"][m] for m in data["calendar"]), "Empty service day")
    return {
        "publisher": "Helsingin seudun liikenne (HSL)",
        "dataset": "HSL GTFS",
        "source": URL,
        "terms": "https://www.hsl.fi/en/opendata",
        "license": "https://creativecommons.org/licenses/by/4.0/",
        "changes": "Stop and trip selection, calendar expansion, deduplication and compact binary encoding.",
        "version": data["version"], "firstDay": data["start"], "lastDay": data["end"],
        "sourceSHA256": data["sha256"], "packSHA256": digest(path),
        "bytes": path.stat().st_size, "stopPoints": len(data["stops"]),
        "patterns": len(data["lines"]), "format": data["format"],
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--zip", type=Path, help="Local copy of HSL's official ZIP")
    parser.add_argument("--check", action="store_true", help="Require bundled files to reproduce exactly")
    args = parser.parse_args()
    today = dt.datetime.now(ZONE).date()
    with tempfile.TemporaryDirectory(dir=ROOT) as folder:
        tmp = Path(folder)
        source = args.zip or tmp / "hsl.zip"
        if not args.zip:
            subprocess.run(["curl", "--disable", "--fail", "--silent", "--show-error",
                            "--proto", "=https", "--max-filesize", str(MAX),
                            "--max-time", "180", "--retry", "2", "-o", source, URL],
                           check=True, timeout=600)
        inspect_zip(source, today)
        candidate = tmp / PACK.name
        subprocess.run([sys.executable, ROOT / "bake-reach.py", source, candidate],
                       check=True, timeout=420)
        meta = verify(candidate, source, today, PACK)
        credit = tmp / CREDIT.name
        credit.write_text(json.dumps(meta, indent=2) + "\n", encoding="utf-8")
        for file in ("reach-engine.mjs", "reach.worker.mjs", "reach.test.mjs", "shore.mjs", "bake-shore.mjs"):
            shutil.copyfile(ROOT / file, tmp / file)
        coast = tmp / SHORE.name
        subprocess.run(["node", "bake-shore.mjs", ROOT.parent], cwd=tmp, check=True, timeout=90)
        subprocess.run(["node", "--test", "reach.test.mjs"], cwd=tmp, check=True, timeout=90)
        if args.check:
            check(PACK.read_bytes() == candidate.read_bytes(), "Pack changed")
            check(SHORE.read_bytes() == coast.read_bytes(), "Shore map changed")
            check(CREDIT.read_bytes() == credit.read_bytes(), "Provenance changed")
        else:
            os.replace(candidate, PACK)
            os.replace(coast, SHORE)
            os.replace(credit, CREDIT)
        print(credit.name, meta["version"], meta["packSHA256"])


if __name__ == "__main__":
    main()
