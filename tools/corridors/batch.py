"""Generate staged photo refinements for five existing survey pages."""

import json
import os
import subprocess as sp
import sys
from hashlib import sha256
from pathlib import Path

root = Path(__file__).parent
work = Path(os.environ.get("WALL_WORK", root))
pages = {
    "refined": ("9327-4740-15-18655-9481", 0, 0, ""),
    "karhu": ("9327-4741-15-18655-9482", 751, -1036, "Karhupuisto"),
    "toolo": ("9326-4741-15-18652-9482", -906, -593, "Töölöntori"),
    "toolo-south": ("9326-4741-15-18652-9483", -906, -593, "Töölöntori"),
    "hanken": ("9326-4742-15-18652-9484", -790, 312, "Hanken"),
}


def sources(fetch):
    import city_import as city

    city.cache = work
    city.remaining = 120 * 1024**2
    for name, digest in json.loads(
        (root / "corridor-sources.json").read_text()
    ).items():
        data = city.get(name) if fetch else (work / name).read_bytes()
        if sha256(data).hexdigest() != digest:
            raise ValueError("Changed source " + name)


if __name__ == "__main__":
    script = sys.argv[1]
    if script == "fetch":
        sources(True)
        sys.exit()
    if script not in ("positions", "census", "promote"):
        raise ValueError(script)
    if script == "promote":
        sources(False)
    for name in sys.argv[2:] or pages:
        key, x, z, stop = pages[name]
        env = dict(
            os.environ,
            WALL_PAGE=key,
            WALL_VARIANT=name,
            WALL_WORK=str(work),
            WALL_DENSITY="14",
            WALL_BUDGET="170000",
            WALL_QUALITY="81",
            WALL_PIN="1",
        )
        for k in ("WALL_STOP", "WALL_CENTRE", "WALL_RADIUS"):
            env.pop(k, None)
        if stop:
            env.update(
                WALL_CENTRE=f"{x},{z}",
                WALL_STOP=stop,
                WALL_RADIUS="220",
                WALL_DENSITY="13",
                WALL_BUDGET="120000",
            )
        with (work / f"{name}-{script}.log").open("w") as f:
            sp.run(
                [sys.executable, "-B", str(root / f"{script}.py")],
                env=env,
                stdout=f,
                check=True,
            )
