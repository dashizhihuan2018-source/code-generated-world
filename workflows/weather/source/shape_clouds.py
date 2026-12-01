"""Build four cloud morphologies with spatial detail from JangaFX cloud 01.
blender -b --factory-startup -P source/shape_clouds.py
"""
from pathlib import Path
import numpy as np
import openvdb

ROOT = Path(__file__).resolve().parents[1]
PARENT = ROOT / 'models/cloud_01_variant_0000.vdb'


def sample(detail, x, y, z):
    # Mirrored coordinates avoid discontinuities at tile boundaries.
    coords = []
    for arr, n in zip((x, y, z), detail.shape):
        a = np.abs(np.mod(arr, 2*(n-1))-(n-1))
        base = np.minimum(a.astype('i'), n-2)
        coords.append((base, a-base))
    (ix, fx), (iy, fy), (iz, fz) = coords
    result = 0
    for i in (0, 1):
        for j in (0, 1):
            for k in (0, 1):
                result += (fx if i else 1-fx)*(fy if j else 1-fy)*(fz if k else 1-fz)*detail[ix+i,iy+j,iz+k]
    return result


def lens(x,y,z,n):
    field = 0
    for h,wide,deep,thick,offset in [(0.34,0.94,0.9,0.21,-0.04),(0.52,0.79,0.74,0.15,0.03),(0.66,0.55,0.50,0.12,0.09)]:
        r = ((y-offset)/wide)**2 + ((x+0.06*np.sin(3*y))/deep)**2
        dz = (z-h-0.057*(1-r)-0.026*np.sin(3.5*y)-0.012*n)/thick
        hull = 1-r-dz**2 + 0.044*n
        field += np.clip(hull*5,0,1)*(0.75+0.15*n)
    return field


def breakers(x,y,z,n):
    base = np.exp(-((z-0.26-0.07*np.sin(4*y)-0.025*n)/0.095)**2)
    bulk = np.maximum(0,1-(x/0.9)**2-(y/1.02)**4)
    field = base*bulk
    for c, height in [(-0.62,0.86),(-0.16,1.02),(0.31,0.94),(0.70,0.69)]:
        # Lift a ribbon into a spiral; the open centre separates successive crests.
        bend = 0
        for t in np.linspace(0,1,38):
            a = -np.pi/2 + 1.62*np.pi*t
            ry = 0.164*(1-0.62*t)
            rz = 0.222*height*(1-0.62*t)
            yc = c + ry*np.cos(a) - 0.07*t
            zc = 0.48*height + rz*np.sin(a)
            width = 0.093*(1-0.70*t)
            sig = ((y-yc-0.024*x)/width)**2+((z-zc-0.017*n-0.04*x)/(width*1.60))**2
            bend = np.maximum(bend,np.exp(-sig))
        field = np.maximum(field,bend*np.maximum(0,1-(x/0.74)**2)**1.4)
    return field*(0.90+0.24*n)


def wisps(x,y,z,n):
    field = 0
    # Skew fibres in the direction of shear, split them transversely into filaments.
    for i in range(12):
        t = np.clip((y+1)/2,0,1)
        center = 0.20 + 0.43*t + 0.17*np.sin(2.7*t+0.22*i) + 0.08*t*t
        offset = (i-5.5)*0.105 + 0.12*np.sin(4*t+i*0.4)
        end = 0.65 + 0.24*np.cos(i*1.83)
        spread = np.exp(-((y-0.08)/0.76)**4) * np.clip((end-y)/0.2,0,1)
        width = 0.012 + 0.024*t**2
        strand = np.exp(-((z-center-0.017*n)/width)**2 - ((x-offset-0.06*n)/0.11)**2)
        field += strand*spread*(0.5+0.18*n)
    return field


def funnel(x,y,z,n):
    u = np.clip(z,0,1)
    cx = -0.23*(1-u) + 0.14*np.sin(u*7)
    cy = -0.22*(1-u)**2 + 0.085*np.sin(u*6+0.7)
    r = np.hypot((x-cx)*0.63,y-cy)
    angle = np.arctan2((x-cx)*0.63,y-cy)
    radius = 0.016 + 0.05*u + 0.27*u**4
    swirl = np.cos(3*angle - 18*u + n)
    wall = np.exp(-((r-radius*(0.67+0.12*swirl))/(radius*0.50+0.005))**2)
    cap = np.clip(1-(x/0.91)**2-(y/0.95)**2-((z-0.87-0.045*n)/0.16)**2,0,1)
    taper = np.clip((z-0.025)/0.06,0,1)*np.clip((0.95-z)/0.08,0,1)
    return (wall*taper*(0.92+0.35*swirl)+cap*2)*(0.85+0.20*n)


source = openvdb.read(str(PARENT),'density')
lo,hi = source.evalActiveVoxelBoundingBox()
data = np.zeros(np.array(hi)-lo+1, dtype='f')
source.copyToArray(data,ijk=lo)
# Locate a populated interior region in the original density volume.
peak = np.unravel_index(np.argmax(data[::8,::8,::8]),data[::8,::8,::8].shape)
start = np.clip(np.array(peak)*8-48,0,np.array(data.shape)-96)
tile = data[tuple(slice(v,v+96) for v in start)]
tile = np.clip((tile-np.mean(tile))/max(0.002,np.std(tile)), -1.6, 2.2)
for name, profile in [('lenticular-stack',lens),('shear-billows',breakers),('cirrus-filaments',wisps),('condensation-funnel',funnel)]:
    dims = (192,384,198)
    density = np.zeros(dims,dtype='f')
    y,z = np.ogrid[-1.08:1.08:384j, -0.04:1.10:198j]
    for i in range(dims[0]):
        x = (i/(dims[0]-1)-0.5)*2.2
        a = sample(tile, x*77+21+5*z,y*155+37,z*125+51)
        b = sample(tile, x*185-6*y,y*385+55,z*300+9*x)
        n = a*0.72+b*0.28
        density[i] = np.clip(profile(x,y,z,n),0,2)*0.17
    density[density<0.0014] = 0
    grid = openvdb.FloatGrid()
    grid.name='density'
    grid.gridClass=openvdb.GridClass.FOG_VOLUME
    grid.saveFloatAsHalf = True
    grid.transform=openvdb.createLinearTransform(5.0)
    grid.transform.postTranslate((-480,-960,0))
    grid['parent_asset'] = PARENT.name
    grid.copyFromArray(density)
    openvdb.write(str(ROOT/'models'/(name+'.vdb')),grids=[grid])
    print(name,grid.activeVoxelCount(),flush=True)
