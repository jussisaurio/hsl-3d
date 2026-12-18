"""Measure UV density on vertical municipal triangles, weighted by area.
Count both the base page and best available photographic refinement.
This is a ceiling, not a visibility test. Excludes procedural surfaces.
"""
from pathlib import Path
import json
from PIL import Image
import numpy as np

city = Path("public/city")
groups = {}
for src in ("index", "blocks"):
    groups.update(json.loads((city / "walls" / (src+".json")).read_text()))
rows = []
for photo in sorted((city/"detail").glob("*.webp")):
    with Image.open(photo) as img:
        w,h = img.size
    tri = np.fromfile(photo.with_suffix(".bin"), "<f4").reshape(-1,3,5).astype(float)
    a,b = (tri[:,1:] - tri[:,:1]).transpose(1,0,2)
    cross = np.cross(a[:,:3],b[:,:3])
    area = np.linalg.norm(cross,axis=1)
    uv = abs(a[:,3]*b[:,4]-a[:,4]*b[:,3])
    wall = (area>.001) & (abs(cross[:,1])<.05*area) & (tri[:,:,3].min(axis=1)>=0) & (uv>1e-12)
    factor = np.full(len(area),w*h,dtype=float)
    for group in groups.get(photo.stem,[]):
        with Image.open(city/"walls"/(group["key"]+".webp")) as img:
            width,height = img.size
        for i,n,s,t,*_ in group["spans"]:
            factor[i//3:(i+n)//3] = width*height*abs(s*t)
    density = np.sqrt(uv[wall]*factor[wall]/area[wall])
    size = area[wall]*.5
    if not len(size): continue
    low = density < 6
    loc = np.average(tri[wall,:,:3].mean(axis=1),axis=0,weights=size)
    rows.append((round(size[low].sum()),photo.stem,round(size.sum()),round(loc[0]),round(loc[2])))
print(len(rows),sum(r[0] for r in rows),sum(r[2] for r in rows))
for row in sorted(rows,reverse=True)[:12]: print(*row)
