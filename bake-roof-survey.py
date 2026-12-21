"""City Survey 2025 roof texture pages. See ROOFS.md."""
import argparse
import json
from pathlib import Path
import subprocess
import cv2 as cv
import numpy as np
import scene_grid as geo

city = Path('public/city')
out = Path('public/roofs/survey')
region = json.loads((city/'index.json').read_text())
size = 4096

def source(cache,x,z):
    path = cache/f'{x}_{z}.jpg'
    if not path.exists():
        unit = geo.mercator_span
        west, north = geo.mercator_corner(x / 2, z / 2)
        bbox = ','.join(map(str,[west,north-unit/2,west+unit/2,north]))
        url = ('https://kartta.hel.fi/ws/geoserver/avoindata/wms?SERVICE=WMS&VERSION=1.1.1'
               '&REQUEST=GetMap&LAYERS=Ortoilmakuva_2025_5cm&STYLES=&FORMAT=image/jpeg'
               f'&SRS=EPSG:3857&BBOX={bbox}&WIDTH={size}&HEIGHT={size}')
        tmp = path.with_suffix('.partial.jpg')
        subprocess.run(['curl','-fsSL','--max-time','90','--retry','2','--max-filesize','9500000',url,'-o',str(tmp)],check=True)
        im = cv.imread(str(tmp))
        if im is None or im.shape[:2] != (size,size):
            raise ValueError(f'Unexpected WMS reply at {tmp}')
        tmp.replace(path)
    return cv.imread(str(path))


def footprint(key, parts, x, z):
    span = geo.tile_size / 2
    origin = [span * x, span * z]
    mask = np.zeros((size, size), np.uint8)
    for i in range(parts):
        points = np.fromfile(city/f'{key}-{i}.bin', '<f4').reshape(-1, 3, 5)[:, :, :3]
        n = np.cross(points[:,1]-points[:,0], points[:,2]-points[:,0])
        top = (n[:,1] > .48*np.linalg.norm(n,axis=1)) & (points[:,:,1].min(axis=1)>5)
        coords = ((points[top][:,:,[0,2]] - origin) * (size / span)).astype('int32')
        keep = (coords.max(axis=1)>=0).all(axis=1) & (coords.min(axis=1)<size).all(axis=1)
        for tri in coords[keep]:
            cv.fillConvexPoly(mask,tri,255)
    return mask

def align(image, mask):
    # Register the projected building outlines against image gradients
    # at half resolution. Keep horizontal and vertical evidence separate
    # to avoid snapping an eave to a conflicting roof seam.
    edges = []
    for frame in [mask, cv.cvtColor(image,cv.COLOR_BGR2GRAY)]:
        half = cv.resize(frame,(2048,2048),interpolation=cv.INTER_AREA)
        edge = np.abs(cv.Sobel(half,cv.CV_32F,1,0)),np.abs(cv.Sobel(half,cv.CV_32F,0,1))
        edges.append([cv.GaussianBlur(np.minimum(a,190),(5,5),.85) for a in edge])
    shift = np.zeros((8,8,2),np.float32)
    reach = 13
    r,c = np.mgrid[-reach:reach+1,-reach:reach+1]
    prior = .00043*(r*r+c*c)
    for j in range(8):
        for i in range(8):
            x0,y0=max(reach,256*i-52),max(reach,256*j-52)
            x1,y1=min(2048-reach,256*i+308),min(2048-reach,256*j+308)
            region = np.s_[y0:y1,x0:x1]
            if cv.countNonZero(edges[0][0][region])<680:continue
            scores = sum(cv.matchTemplate(b[y0-reach:y1+reach,x0-reach:x1+reach],
                         a[region],cv.TM_CCORR_NORMED) for a,b in zip(*edges))
            best = scores-prior
            y,x = np.unravel_index(best.argmax(),best.shape)
            # Ignore a flat response or very weak agreement.
            if best[y,x]>.34 and best[y,x]>best[reach,reach]+.025:
                shift[j,i] = [2*(x-reach),2*(y-reach)]
    field = cv.resize(shift,(size,size),interpolation=cv.INTER_LINEAR)
    field[:,:,0] += np.arange(size,dtype='f')[None,:]
    field[:,:,1] += np.arange(size,dtype='f')[:,None]
    return cv.remap(image,field,None,cv.INTER_CUBIC,borderMode=cv.BORDER_REFLECT),shift

def bake(key, parts, image, x, z):
    mask = footprint(key,parts,x,z)
    corrected, shifts = align(image,mask)
    # Guard the edge where lean, scaffolding or changed outlines can
    # expose the footway. Store only interiors, never the source street.
    margin = cv.distanceTransform(mask,cv.DIST_L2,3)
    alpha = np.clip((margin-4.5)*22,0,255).astype('uint8')
    green = (corrected[:,:,1].astype(float) - np.maximum(corrected[:,:,0],corrected[:,:,2]))>13
    alpha[green]=0
    alpha = cv.GaussianBlur(alpha,(5,5),.9)
    for j in range(2):
        for i in range(2):
            crop = np.s_[j*2048:(j+1)*2048,i*2048:(i+1)*2048]
            tile = np.dstack((corrected[crop],alpha[crop]))
            dest = out/f'{x*2+i}_{z*2+j}.webp'
            if not cv.imwrite(str(dest),tile,[cv.IMWRITE_WEBP_QUALITY,90]):
                raise IOError(dest)
    print('Aligned',x,z,int((np.linalg.norm(shifts,axis=2)>0).sum()),'of 64 patches', flush=True)

if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('cache',type=Path)
    parser.add_argument('--one',action='store_true')
    parser.add_argument('--cached-only',action='store_true')
    parser.add_argument('--resume',action='store_true')
    parser.add_argument('--manifest-only',action='store_true')
    a=parser.parse_args()
    out.mkdir(parents=True,exist_ok=True)
    pages=[]
    a.cache.mkdir(parents=True,exist_ok=True)
    for key in region:
        tx, tz = geo.local_tile(key)
        half = geo.roof_cells // 2
        mask = np.fromfile(city/f'{key}.mask', 'uint8').reshape(2, half, 2, half)
        count = (mask > 6).sum((1, 3))
        for dz,dx in [(1,0),(0,0),(1,1),(0,1)]:
            if count[dz,dx]<3000:continue
            x,z=tx*2+dx,tz*2+dz
            pages.extend([f'{x*2+i}_{z*2+j}' for i in range(2) for j in range(2)])
            if a.manifest_only:continue
            if a.cached_only and not (a.cache/f'{x}_{z}.jpg').exists():continue
            if a.resume and all((out/(p+'.webp')).exists() for p in pages[-4:]):continue
            print('Source',x,z,flush=True)
            image=source(a.cache,x,z)
            bake(key,region[key]['parts'],image,x,z)
            if a.one:quit()
    Path('roof-pages.json').write_text(json.dumps(pages))
