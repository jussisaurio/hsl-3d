"""Join the two OSM extracts by the station layout used by the renderer."""
import json
from pathlib import Path

from scene_grid import project

layout = json.loads(Path(__file__).with_name("central-layout.json").read_text())
faces = [face for island in layout["islands"] for face in island.values()]


def point(location):
    return tuple(round(v, 2) for v in project(location.lat, location.lon))


def verify(records, field):
    expected = {face[field] for face in faces}
    found = set(records)
    if len(expected) != len(faces) or found != expected or len(records) != len(found):
        raise ValueError(
            f"Review Central Station {field} mapping in central-layout.json. "
            f"Missing {expected - found}, unexpected {found - expected}, "
            f"duplicates {len(records) - len(found)}"
        )
