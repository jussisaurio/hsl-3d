import os

from corridor import base, eyes, json, math, np, out

samples = eyes()
for patches in json.loads(
    (out / os.environ.get("WALL_VARIANT", "refined") / "groups.json").read_text()
).values():
    for group in patches:
        for i, n, *_ in group["spans"]:
            v = base[i : i + n, :3]
            normal = np.cross(v[1] - v[0], v[2] - v[0])[[0, 2]]
            normal /= np.linalg.norm(normal)
            c = (v.min(0) + v.max(0))[[0, 2]] * 0.5
            delta = samples[:, [0, 2]] - c
            distance = np.linalg.norm(delta, axis=1)
            k = np.argmin(distance * 0.02 - (delta @ normal) / distance)
            print(
                i // 3,
                "eye",
                np.round(samples[k], 2),
                "centre",
                np.round(c, 1),
                "yaw",
                round(math.atan2(*delta[k]), 3),
                "normal",
                np.round(normal, 2),
                "distance",
                round(distance[k], 1),
            )
