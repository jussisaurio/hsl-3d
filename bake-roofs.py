"""Estimate roof fittings from surveyed geometry and 2025 orthophotos.

Run python3 bake-roofs.py after baking /city and /ortho. Requires numpy, Pillow.
These are visual approximations. See ROOFS.md for provenance and limitations.
"""
import json
import sys
from pathlib import Path
import math
import numpy as np
import scene_grid as geo
from PIL import Image, ImageFilter

CITY = Path("public/city")
OUT = Path("public/roofs")
# Station and railway hall, cathedral, Uspenski, Parliament, Finlandia Hall,
# Oodi, National Museum, Ateneum, National Theatre, churches and civic monuments.
EXCLUDE = [
    (2598, 2917, 2648, 2967),  # Suomenlinna Church
    (-95, -560, 266, 414), (640, 310, 830, 526), (1090, 478, 1296, 740),
    (-835, -1640, -485, -1270),
    (-416, -110, -153, 165), (-521, -817, -154, -206), (-179, -301, 65, 75),
    (-504, -268, -257, -41), (180, 400, 336, 538), (210, 150, 360, 342),
    (-1090, -141, -909, 56), (19, 827, 142, 956), (672, 522, 1020, 767),
]


def points(key, parts):
    origin = np.array(geo.tile_origin(key))
    image = Image.open("public/ortho/" + key + ".webp")
    scale = image.width / geo.tile_size
    alpha = np.asarray(image.getchannel("A"))
    luma = image.convert("L")
    small = np.asarray(luma.filter(ImageFilter.BoxBlur(.8)), np.int16)
    mean = np.asarray(luma.filter(ImageFilter.BoxBlur(5)), np.int16)
    contrast = np.abs(small - mean)
    peaks = np.asarray(Image.fromarray(contrast.astype("uint8")).filter(ImageFilter.MaxFilter(5)))
    survey = np.fromfile(CITY / (key + ".mask"), np.uint8).reshape((geo.roof_cells, geo.roof_cells))
    xyz = np.concatenate([np.fromfile(CITY / f"{key}-{part}.bin","<f4").reshape(-1,3,5)[:,:,:3] for part in range(parts)])
    normals = np.cross(xyz[:,1]-xyz[:,0], xyz[:,2]-xyz[:,0])
    roof = (normals[:,1]>18) & (normals[:,1]>.884*np.linalg.norm(normals,axis=1)) & (xyz[:,:,1].min(axis=1)>7)
    candidates=[]
    for tri,n in zip(xyz[roof].astype(float), normals[roof].astype(float)):
        p = tri[:,[0,2]]
        edges = np.roll(p,-1,axis=0)-p
        lengths = np.linalg.norm(edges,axis=1)
        if n[1]/lengths.sum() < 1.12:
            continue
        lo=np.maximum(0,((p.min(axis=0)-origin)*scale).astype(int))
        hi=np.minimum(image.width,((p.max(axis=0)-origin)*scale).astype(int)+1)
        crop = np.s_[lo[1]:hi[1],lo[0]:hi[0]]
        v = contrast[crop]
        j,i = np.nonzero((v==peaks[crop]) & (v>29) & (alpha[crop]>240))
        if not len(j):
            continue
        j+=lo[1]
        i+=lo[0]
        x,z = ((i+.5)/scale+origin[0],(j+.5)/scale+origin[1])
        # Exact distance to the innermost edge of this roof triangle.
        clearance = np.minimum.reduce([((x-a[0])*e[1]-(z-a[1])*e[0])/d for a,e,d in zip(p,edges,lengths)])
        sx,sz=-n[[0,2]]/n[1]
        y=tri[0,1]+sx*(x-p[0,0])+sz*(z-p[0,1])
        valid=(clearance>1.12) & (np.abs(y-survey[((z-origin[1])/geo.roof_step).astype(int),((x-origin[0])/geo.roof_step).astype(int)])<1.6)
        for x0,z0,x1,z1 in EXCLUDE:
            valid &= (x<x0)|(x>x1)|(z<z0)|(z>z1)
        if not valid.any():
            continue
        # Align the long side with the eaves on pitched roofs.
        edge=edges[lengths.argmax()]
        slope=math.hypot(sx,sz)
        angle=math.atan2(-sx,sz) if slope>.05 else math.atan2(edge[1],edge[0])
        which=np.flatnonzero(valid)
        for k in which[np.argsort(contrast[j[which],i[which]])[::-1][:5]]:
            u,w=i[k],j[k]
            value=int(small[w,u])
            dark=value<int(mean[w,u])
            strength=int(contrast[w,u])
            # Reject isolated highlights or elongated seams.
            diff=small[w-2:w+3,u-2:u+3]-mean[w,u]
            patch=diff*(-1 if dark else 1)>strength*.47
            if patch.sum()<6 or min(patch.any(axis=0).sum(),patch.any(axis=1).sum())<3:
                continue
            if dark:
                kind=0
            elif slope<.055 and clearance[k]>1.8 and patch.sum()>=12:
                kind=1
            else:
                kind=2
            # The maximum bounding radius is always smaller than the clearance.
            size=min(1.13,.77+patch.sum()*.019)
            candidates.append((strength+min(clearance[k],4)*3,[round(float(x[k]),2),round(float(y[k]),3),round(float(z[k]),2),round(angle,4),round(sx,4),round(sz,4),kind,round(size,3)]))
    accepted=[]
    occupied={}
    for score,record in sorted(candidates,reverse=True):
        x,y,z=record[:3]
        u,v=math.floor(x/10),math.floor(z/10)
        if any((x-a)**2+(z-b)**2<100 for i in range(u-1,u+2) for j in range(v-1,v+2) for a,b in occupied.get((i,j),[])):
            continue
        occupied.setdefault((u,v),[]).append((x,z))
        accepted.append(record)
        if len(accepted)>=1500:break
    return supported(accepted,key,parts)


def supported(records,key,parts):
    # Reject anything hidden or displaced when the separate close-up geometry
    # streams in. Query the highest triangle at the centre and each corner.
    base = [np.fromfile(CITY/f"{key}-{part}.bin","<f4").reshape(-1,5)[:,:3].copy() for part in range(parts)]
    keep = check_mesh(records,np.concatenate(base))
    detail=CITY/"detail"/("index.json" if key==geo.station_tile else key+".json")
    if detail.is_file():
        for page in json.loads(detail.read_text()):
            for part,start,count in page["ranges"]:
                base[part][start:start+count]=0
            base.append(np.fromfile(CITY/"detail"/(page["key"]+".bin"),"<f4").reshape(-1,5)[:,:3])
        keep &= check_mesh(records,np.concatenate(base))
    return [record for ok,record in zip(keep,records) if ok]


def check_mesh(records,xyz):
    triangles=xyz.reshape(-1,3,3).astype(float)
    e=triangles[:,1:]-triangles[:,:1]
    normal=np.cross(e[:,0],e[:,1])
    top=normal[:,1]>.005
    triangles,normal=triangles[top],normal[top]
    dx=-normal[:,0]/normal[:,1]
    dz=-normal[:,2]/normal[:,1]
    edges=np.roll(triangles,-1,axis=1)-triangles
    ex,ez=edges[:,:,0],edges[:,:,2]
    px,py,pz=triangles[:,:,0],triangles[:,0,1],triangles[:,:,2]
    bins={}
    for i,(l,r,t,b) in enumerate(zip(*(np.floor(v/16).astype(int) for v in (px.min(axis=1),px.max(axis=1),pz.min(axis=1),pz.max(axis=1))))):
        for u in range(l,r+1):
            for v in range(t,b+1):
                bins.setdefault((u,v),[]).append(i)
    valid=[]
    for x,y,z,a,sx,sz,k,size in records:
        w,d=[(.71,.46),(1.05,.64),(.39,.36)][k]
        u,v=np.array([[0,0],[w,d],[-w,d],[-w,-d],[w,-d]]).T*size
        X=x+u*math.cos(a)-v*math.sin(a)
        Z=z+v*math.cos(a)+u*math.sin(a)
        idx=list({i for tx,tz in zip(X,Z) for i in bins.get((math.floor(tx/16),math.floor(tz/16)),[])})
        if not idx:
            valid.append(False)
            continue
        inside=np.all((X[:,None,None]-px[idx])*ez[idx]-(Z[:,None,None]-pz[idx])*ex[idx] >= -1e-5,axis=2)
        h=py[idx]+(X[:,None]-px[idx,0])*dx[idx]+(Z[:,None]-pz[idx,0])*dz[idx]
        measured=np.where(inside,h,-100).max(axis=1)
        valid.append(np.max(abs(measured-(y+(X-x)*sx+(Z-z)*sz)))<.035)
    return np.array(valid,dtype=bool)


if __name__=="__main__":
    OUT.mkdir(exist_ok=True)
    for key,meta in json.loads((CITY/"index.json").read_text()).items():
        if len(sys.argv)>1 and key not in sys.argv[1:]: continue
        if not Path("public/ortho/"+key+".webp").exists():
            continue
        records=points(key,meta['parts'])
        print(key,len(records),np.bincount([r[6] for r in records]),flush=True)
        (OUT/(key+".json")).write_text(json.dumps(records,separators=(',',':')))
