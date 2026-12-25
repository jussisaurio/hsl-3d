"""Folds of the clothes that people near the camera wear, for pedestrian-shader.js.

Lengths of cloth are hung on a body and pulled down by their weight: a sleeve
and a trouser leg that are a little too long for the limb, straight and bent, a
shirt and a jacket. How the settled cloth leans away from a smooth tube goes into
public/folds.webp: red around the limb, green along it, blue how deep in a fold.
Nothing here is measured from anybody, and no picture is used.

    python3 bake-folds.py [folder for previews [name of a piece to renew]...]
"""
import sys
import numpy as np
from PIL import Image

rng = np.random.default_rng(7)
steepest = 1.1  # The slope that a full channel stands for, see foldSlope in the shader.


def unit(v):
    return v / np.maximum(1e-9, np.linalg.norm(v, axis=-1, keepdims=True))


def blur(a, su, sv):
    """Gaussian blur, round the tube along u and up to its ends along v."""
    for axis, s in ((1, su), (0, sv)):
        if s <= 0:
            continue
        r = int(np.ceil(3 * s))
        k = np.exp(-0.5 * (np.arange(-r, r + 1) / s) ** 2)
        k /= k.sum()
        pad = [(0, 0)] * a.ndim
        pad[axis] = (r, r)
        b = np.pad(a, pad, mode="wrap" if axis == 1 else "edge")
        a = np.apply_along_axis(lambda x: np.convolve(x, k, "valid"), axis, b)
    return a


class Limb:
    """A bone in pieces with a round or oval section. y runs down along it."""

    def __init__(self, bends, length, section):
        # bends: (distance, angle) where the limb folds, softened over a hand.
        s = np.linspace(-0.06, length + 0.06, 400)
        angle = sum(a / (1 + np.exp(-(s - at) / 0.018)) for at, a in bends) if bends else 0 * s
        step = s[1] - s[0]
        y = np.cumsum(-np.cos(angle)) * step
        z = np.cumsum(np.sin(angle)) * step
        i = np.argmin(abs(s))
        self.s, self.p = s, np.stack([0 * s, y - y[i], z - z[i]], -1)
        self.t = np.stack([0 * s, -np.cos(angle), np.sin(angle)], -1)
        self.section = section

    def frame(self, x):
        """Nearest place along the bone, and x in its frame: side, ahead."""
        flat = x.reshape(-1, 3)
        best = np.empty(len(flat), int)
        for i in range(0, len(flat), 8192):
            q = flat[i:i + 8192]
            best[i:i + 8192] = ((q[:, None, 1:] - self.p[None, ::4, 1:]) ** 2).sum(-1).argmin(1) * 4
        lo, hi = np.maximum(0, best - 4), np.minimum(len(self.s) - 1, best + 4)
        a, b = self.p[lo], self.p[hi]
        ab = b - a
        f = np.clip(((flat - a) * ab).sum(-1) / (ab * ab).sum(-1), 0, 1)[:, None]
        base, tan = a + ab * f, unit(self.t[lo] * (1 - f) + self.t[hi] * f)
        s = (self.s[lo] + (self.s[hi] - self.s[lo]) * f[:, 0])
        side = np.broadcast_to([1.0, 0, 0], tan.shape)
        ahead = np.cross(tan, side)
        d = flat - base
        shape = x.shape[:-1]
        return (s.reshape(shape), (d * side).sum(-1).reshape(shape), (d * ahead).sum(-1).reshape(shape),
                side.reshape(x.shape), ahead.reshape(x.shape), tan.reshape(x.shape))

    def push(self, x, thick):
        s, u, v, side, ahead, _ = self.frame(x)
        w, d = self.section(s)
        w, d = w + thick, d + thick
        r = np.sqrt((u / w) ** 2 + (v / d) ** 2) + 1e-9
        out = np.maximum(0, 1 / r - 1)[..., None]
        return x + out * (side * u[..., None] + ahead * v[..., None]), out[..., 0] > 0


def drape(limb, length, girth, nu, nv, *, slack=1.05, stiff=0.12, weight=1.0, steps=500, hold=None, start=None, thick=0.003, noise=0.002, bottom=None):
    """Settle a tube of cloth on a limb. girth(v) is half its flat width / pi."""
    a = np.arange(nu) / nu * 2 * np.pi
    v = np.linspace(0, 1, nv)
    r = girth(v * length)
    if start is None:
        s = v * length
        at = np.stack([np.interp(s, limb.s, limb.p[:, k]) for k in range(3)], -1)
        tan = unit(np.stack([np.interp(s, limb.s, limb.t[:, k]) for k in range(3)], -1))
        ahead = np.cross(tan, np.broadcast_to([1.0, 0, 0], tan.shape))
        w, d = limb.section(s)
        k = r / ((w + d) / 2)
        x = at[:, None] + np.sin(a)[None, :, None] * np.array([1.0, 0, 0]) * (w * k)[:, None, None] + np.cos(a)[None, :, None] * ahead[:, None] * (d * k)[:, None, None]
    else:
        x = np.stack([np.asarray(Image.fromarray(np.pad(start[..., k], ((0, 0), (4, 4)), mode="wrap").astype(np.float32)).resize((nu + 8 * nu // start.shape[1], nv), Image.BICUBIC)) for k in range(3)], -1)
        e = 4 * nu // start.shape[1]
        x = x[:, e:e + nu].astype(float)
    x = x + blur(rng.normal(size=x.shape), 3, 3) * noise * 8
    ru = (2 * np.pi * r / nu)
    rv = length * slack / (nv - 1)
    old, top = x.copy(), x[:1].copy()
    low = x[-1:].copy()

    def pull(i, j, rest, k):
        """Bring the points of two slices to their distance."""
        d = x[j] - x[i]
        n = np.sqrt((d * d).sum(-1, keepdims=True)) + 1e-9
        m = d * (0.5 * k * (n - rest) / n)
        x[i] += m
        x[j] -= m

    even, odd = np.arange(0, nu, 2), np.arange(1, nu, 2)
    ev, od = np.arange(0, nv - 1, 2), np.arange(1, nv - 1, 2)
    grid = lambda p, q: np.ix_(p, q)
    allv, allu = np.arange(nv), np.arange(nu)
    mid = 0.5 * (ru[1:] + ru[:-1])
    for step in range(steps):
        speed = (x - old) * 0.96
        old = x.copy()
        x += np.clip(speed, -0.004, 0.004)
        x[..., 1] -= weight * 2.2e-5
        for _ in range(7):
            for c in (even, odd):
                pull(grid(allv, c), grid(allv, (c + 1) % nu), ru[:, None, None], 0.9)
            for c in (ev, od):
                pull(grid(c, allu), grid(c + 1, allu), rv, 0.9)
            # Weave resists shear a little, and folding over a few threads more.
            for c in (ev, od):
                diag = np.sqrt(mid[c] ** 2 + rv ** 2)[:, None, None]
                pull(grid(c, allu), grid(c + 1, (allu + 1) % nu), diag, 0.25)
                pull(grid(c + 1, allu), grid(c, (allu + 1) % nu), diag, 0.25)
            for gap in (2, 4) if stiff < 0.3 else (2, 4, 8):
                for o in range(2 * gap):
                    q = np.arange(o, nv - gap, 2 * gap)
                    pull(grid(q, allu), grid(q + gap, allu), gap * rv, stiff)
                    q = np.arange(o, nu, 2 * gap)
                    pull(grid(allv, q), grid(allv, (q + gap) % nu), gap * ru[:, None, None] * 0.985, stiff * 0.7)
            x[:1] = top
            if hold is not None:
                hold(x, low, step / steps)
        x[:], touching = limb.push(x, thick)
        # Cloth that rests on the body hardly slides.
        old = np.where(touching[..., None], old + (x - old) * 0.35, old)
        if bottom is not None:
            bottom(x)
    return x


def lean(x, limb, keep=(9, 14)):
    """Slopes around and along the limb, without its broad shape, and depth."""
    du = np.roll(x, -1, 1) - np.roll(x, 1, 1)
    dv = np.gradient(x, axis=0)
    n = unit(np.cross(du, dv))
    s, u, v, side, ahead, tan = limb.frame(x)
    w, d = limb.section(s)
    out = unit(side * (u / w ** 2)[..., None] + ahead * (v / d ** 2)[..., None])
    n *= np.sign((n * out).sum(-1, keepdims=True).mean())
    around = unit(np.cross(tan, out))
    around *= np.sign((around * (side * v[..., None] - ahead * u[..., None])).sum(-1, keepdims=True) + 1e-12)
    nr = np.maximum(0.25, (n * out).sum(-1))
    gu, gv = (n * around).sum(-1) / nr, -(n * tan).sum(-1) / nr
    nu, nv = x.shape[1], x.shape[0]
    gu -= blur(gu, nu / keep[0], nv / keep[1])
    gv -= blur(gv, nu / keep[0], nv / keep[1])
    r = np.sqrt(u * u + v * v)
    deep = r - blur(r, nu / 26, nv / 34)
    return gu, gv, deep


def tile(parts, width, height, seams=None):
    gu, gv, deep = (np.asarray(Image.fromarray(np.pad(p, ((0, 0), (8, 8)), mode="wrap").astype(np.float32)).resize((width + 16 * width // p.shape[1], height), Image.BICUBIC)) for p in parts)
    e = (gu.shape[1] - width) // 2
    gu, gv, deep = (np.roll(p[:, e:e + width], 0, 1).copy() for p in (gu, gv, deep))
    dark = np.clip((blur(deep, 4, 4) if width == 512 else deep) / 0.006, -1, 1) * 0.5
    # Ends of a tube rest on what is under them, and nothing leans past its limit.
    y = (np.arange(height) + 0.5)[:, None] / height
    ends = np.clip(y / 0.06, 0, 1) * np.clip((1 - y) / 0.03, 0, 1)
    # On a trunk the threads are a centimetre apart and ripple among themselves,
    # row by row in one slant. Only what is wider than a few of them is a fold.
    soft = 5.5 if width == 512 else 1.6
    gu, gv = (steepest * np.tanh(blur(g, soft, soft) * ends / steepest) for g in (gu, gv))
    if seams is not None:
        gu, gv, dark = seams(gu, gv, dark, width, height)
    return np.stack([0.5 + 0.5 * np.clip(gu / steepest, -1, 1), 0.5 + 0.5 * np.clip(gv / steepest, -1, 1), 0.5 + 0.5 * np.clip(dark, -1, 1)], -1)


# The bodies, in metres. The arm hangs a little bent, the leg stands or steps.
def curve(points):
    y, *cols = zip(*points)
    return lambda s: tuple(np.interp(s, y, c) for c in cols)


arm = curve([(-0.06, 0.05, 0.055), (0.04, 0.05, 0.056), (0.12, 0.045, 0.05), (0.22, 0.038, 0.043), (0.27, 0.036, 0.041),
             (0.33, 0.038, 0.042), (0.42, 0.031, 0.035), (0.5, 0.025, 0.029), (0.56, 0.023, 0.027), (0.7, 0.021, 0.034)])
leg = curve([(-0.06, 0.088, 0.1), (0.08, 0.084, 0.095), (0.25, 0.068, 0.078), (0.4, 0.055, 0.062), (0.47, 0.05, 0.058),
             (0.56, 0.048, 0.058), (0.64, 0.047, 0.058), (0.76, 0.034, 0.038), (0.86, 0.031, 0.036), (0.95, 0.04, 0.05)])
sleeve = curve([(0, 0.057), (0.14, 0.056), (0.3, 0.05), (0.45, 0.044), (0.54, 0.038), (0.56, 0.031)])
trouser = curve([(0, 0.098), (0.2, 0.086), (0.45, 0.071), (0.7, 0.063), (0.86, 0.06)])


def settle(limb, length, girth, nu, nv, **how):
    """First with every second thread, then with all of them."""
    steps = how.pop("steps", 500)
    rough = drape(limb, length, girth, nu // 2, nv // 2, steps=steps, **how)
    how["noise"] = 0.0003
    return drape(limb, length, girth, nu, nv, start=rough, steps=steps * 2 // 3, **how)


def cuff(rise=0.0, turn=0.0):
    """The end of a tube is held where it began, pushed up and turned by so much."""
    def hold(x, low, t):
        t = min(1, 2 * t)
        mid = low.mean((0, 1), keepdims=True)
        c, s = np.cos(turn * t), np.sin(turn * t)
        d = low - mid
        d = np.stack([c * d[..., 0] + s * d[..., 2], d[..., 1], c * d[..., 2] - s * d[..., 0]], -1)
        x[-1:] = mid + d + np.array([0, rise * t, 0])
    return hold


# From the slope of the shoulders to the hem.
torso = curve([(-0.06, 0.15, 0.08), (0, 0.172, 0.1), (0.1, 0.172, 0.12), (0.18, 0.164, 0.118), (0.32, 0.147, 0.1),
               (0.42, 0.152, 0.106), (0.5, 0.163, 0.118), (0.58, 0.166, 0.122), (0.7, 0.16, 0.12)])
tall = 0.6
wide = lambda ease: (lambda v: sum(torso(v)) / 2 * ease)


def limb(name, bend, slack, **how):
    knee = name == "trouser"
    bone = Limb([(0.44, -bend) if knee else (0.27, bend)], 0.9 if knee else 0.6, leg if knee else arm)
    girth = trouser if knee else sleeve
    x = settle(bone, 0.86 if knee else 0.56, lambda v: girth(v)[0], *((128, 240) if knee else (96, 160)), slack=slack, hold=cuff(), stiff=0.1, noise=0.006, **how)
    return lean(x, bone)


def trunk(ease, slack, stiff, bend, hold):
    bone = Limb([(0.3, bend)], tall, torso)
    x = settle(bone, tall, wide(ease), 192, 128, slack=slack, stiff=stiff, noise=0.018, hold=hold)
    return lean(x, bone, keep=(7, 9))


def bump(x, at, size):
    """Slope of a ridge a metre high across x: rises before at, falls after."""
    d = (x - at) / size
    return -d * np.exp(-0.5 * d * d) / size


def stitched(gu, gv, dark, width, height, placket):
    """Hem and, on a jacket, the front edge with its zip and two pockets."""
    u = ((np.arange(width) + 0.5) / width + 0.5) % 1 - 0.5
    x, y = np.meshgrid(u * 0.98, (np.arange(height) + 0.5) / height * tall)
    hem = tall - 0.035
    calm = np.clip((hem + 0.004 - y) / 0.012, 0, 1)
    gu, gv, dark = gu * (0.35 + 0.65 * calm), gv * (0.35 + 0.65 * calm), dark * (0.4 + 0.6 * calm)
    gv = gv - 0.0011 * bump(y, hem, 0.0016)
    dark = dark - 0.35 * np.exp(-((y - hem) / 0.0022) ** 2)
    if placket:
        flap = np.clip(1.3 - abs(x) / 0.03, 0, 1)
        gu, gv, dark = gu * (1 - 0.75 * flap), gv * (1 - 0.6 * flap), dark * (1 - 0.6 * flap)
        gu = gu - 0.0021 * bump(x, 0.024, 0.0022) + 0.0009 * bump(x, 0.0, 0.0016)
        dark = dark - 0.5 * np.exp(-((x - 0.0275) / 0.0022) ** 2) - 0.45 * np.exp(-(x / 0.0014) ** 2)
        teeth = np.exp(-(x / 0.003) ** 2) * np.sign(np.sin(y * 2 * np.pi / 0.0055))
        gv = gv + 0.35 * teeth
        for side in (-1, 1):
            # Slanted pockets, a welt with a dark slit beside it.
            along, across = (y - 0.43) * 0.94 + side * (x - side * 0.115) * 0.34, side * (x - side * 0.115) * 0.94 - (y - 0.43) * 0.34
            inside = np.clip((0.075 - abs(along)) / 0.004, 0, 1)
            gu = gu + side * inside * 0.0016 * bump(across, 0.0, 0.0022)
            dark = dark - 0.7 * inside * np.exp(-((across - 0.005) / 0.0022) ** 2)
    return gu, gv, dark


jobs = {
    "knit": (lambda: trunk(1.08, 1.026, 0.35, 0.1, cuff(0.0, 0.025)), 512, lambda *a: stitched(*a, False)),
    "jacket": (lambda: trunk(1.13, 1.033, 0.6, 0.12, cuff(0.004, 0.03)), 512, lambda *a: stitched(*a, True)),
    "sleeve": (lambda: limb("sleeve", 0.35, 1.06), 256, None),
    "sleeve-bent": (lambda: limb("sleeve", 1.2, 1.07), 256, None),
    "trouser": (lambda: limb("trouser", 0.26, 1.045), 256, None),
    "trouser-bent": (lambda: limb("trouser", 0.95, 1.05), 256, None),
}
places = {"knit": (0, 0), "jacket": (512, 0), "sleeve": (0, 512), "sleeve-bent": (256, 512), "trouser": (512, 512), "trouser-bent": (768, 512)}


def bake(name):
    settled, width, seams = jobs[name]
    return name, tile(settled(), width, 512, seams)


def lit(t):
    """A preview, with light from the upper left."""
    s = (2 * t[..., :2] - 1) * steepest
    n = unit(np.stack([s[..., 0], s[..., 1], np.ones(s.shape[:2])], -1))
    return np.clip((n * unit(np.array([-0.5, 0.6, 0.65]))).sum(-1), 0, 1) * (0.6 + 0.8 * t[..., 2])


if __name__ == "__main__":
    from multiprocessing import Pool
    from pathlib import Path

    only = sys.argv[2:]
    sheet = np.asarray(Image.open(sys.argv[1] + "/folds.png")) / 255 if only else np.full((1024, 1024, 3), 0.5)
    sheet = sheet.copy()
    with Pool(3) as pool:
        for name, t in pool.imap_unordered(bake, only or jobs):
            x, y = places[name]
            sheet[y:y + t.shape[0], x:x + t.shape[1]] = t
            print(name, "steep", np.mean(abs(t[..., :2] - 0.5) > 0.49).round(3), flush=True)
    whole = Image.fromarray((255 * sheet + 0.5).astype(np.uint8))
    whole.save(Path(__file__).parent / "public" / "folds.webp", quality=88, method=6)
    if len(sys.argv) > 1:
        whole.save(sys.argv[1] + "/folds.png")
        Image.fromarray((255 * np.clip(lit(sheet), 0, 1)).astype(np.uint8)).save(sys.argv[1] + "/folds-lit.png")
