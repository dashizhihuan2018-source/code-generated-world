"""uv run --with metpy==1.7.1 source/rebuild_radar.py
Pass --blender /path/to/blender when Blender is not on PATH.
"""
import argparse
from pathlib import Path
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parents[1]
# Cartesian crop in km east/north from station, vertical extent in km, display dBZ window.
CASES = [
    ('KHGX20170827_080311_V06', 'harvey-rainband', (-68, 18), (-12, 74), 14, (22, 51)),
    ('KBUF20221118_120415_V06', 'erie-snowband', (-63, 23), (-57, 29), 7, (8, 38)),
]


def reconstruct(case):
    import numpy as np
    from scipy.ndimage import map_coordinates, gaussian_filter
    from metpy.io import Level2File
    name, slug, xrange, yrange, top, window = case
    volume = Level2File(ROOT / 'source' / name)
    step, dz = 0.35, 0.14
    x, y = np.meshgrid(np.arange(*xrange, step), np.arange(*yrange, step), indexing='ij')
    radius = np.hypot(x, y)
    azimuth = np.degrees(np.arctan2(x, y)) % 360
    sweeps = []
    for sweep in volume.sweeps:
        rays = [r for r in sweep if b'REF' in r[4]]
        if not rays:
            continue
        elev = np.median([ray[0].el_angle for ray in rays])
        if any(abs(other[0] - elev) < 0.17 for other in sweeps):
            continue
        rays.sort(key=lambda ray: ray[0].az_angle)
        angles = [ray[0].az_angle for ray in rays]
        gates = min(len(ray[4][b'REF'][1]) for ray in rays)
        ref = np.stack([ray[4][b'REF'][1][:gates] for ray in [rays[-1], *rays, rays[0]]])
        ref = np.nan_to_num(ref, nan=-32).astype('f')
        ray_index = np.interp(azimuth, [angles[-1]-360, *angles, angles[0]+360], np.arange(len(rays)+2))
        hdr = rays[0][4][b'REF'][0]
        distance = radius / np.cos(np.radians(elev))
        gate_index = (distance - hdr.first_gate) / hdr.gate_width
        field = map_coordinates(ref, [ray_index, gate_index], order=1, mode='constant', cval=-32)
        # Relative height above radar using 4/3 Earth approximation. Distances in km.
        height = radius * np.tan(np.radians(elev)) + radius**2 / (2 * 8495)
        sweeps.append((elev, height, field))
    sweeps.sort(key=lambda s: s[0])
    heights = np.stack([s[1] for s in sweeps])
    fields = np.stack([s[2] for s in sweeps])
    zlevels = np.arange(dz/2, top, dz)
    density = np.zeros((*radius.shape, len(zlevels)), dtype='f')
    ix, iy = np.indices(radius.shape)
    for k, z in enumerate(zlevels):
        hi = np.clip(np.sum(heights < z, axis=0), 1, len(sweeps)-1)
        lo = hi - 1
        t = np.clip((z - heights[lo,ix,iy]) / np.maximum(heights[hi,ix,iy]-heights[lo,ix,iy], 0.001), 0, 1)
        dbz = (1-t)*fields[lo,ix,iy] + t*fields[hi,ix,iy]
        # Taper outside the sampled beam envelope; no downward extrusion to the ground.
        footprint = np.clip(1 - np.maximum(heights[0]-z, z-heights[-1]) /
                            np.maximum(0.12, radius*0.009), 0, 1)
        density[:,:,k] = np.clip((dbz-window[0]) / (window[1]-window[0]), 0, 1)**1.35 * footprint
    # Feather the boundary of the extracted region rather than leaving hard crop walls.
    east = (2*x-sum(xrange))/(xrange[1]-xrange[0])
    north = (2*y-sum(yrange))/(yrange[1]-yrange[0])
    edge = np.hypot(east, north)
    fade = np.clip((1-edge)/0.36, 0, 1)
    density *= (fade**2*(3-2*fade))[:,:,None]
    density = gaussian_filter(density, sigma=(0.65,0.65,0.55))
    density[density < 0.002] = 0
    return density, (step*1000,step*1000,dz*1000), (xrange[0]*1000,yrange[0]*1000,dz*500)


def write_grid(npz_path, target):
    import numpy as np
    import openvdb
    with np.load(npz_path) as data:
        grid = openvdb.FloatGrid()
        grid.name = 'density'
        grid.gridClass = openvdb.GridClass.FOG_VOLUME
        grid.saveFloatAsHalf = True
        matrix = np.diag([*data['spacing'], 1.0])
        matrix[3,:3] = data['origin']
        grid.transform = openvdb.createLinearTransform(matrix.tolist())
        grid.copyFromArray(data['density'])
        grid['quantity'] = 'art-directed scattering density from interpolated radar reflectivity'
        grid['coordinates'] = 'metres east, north, and above radar'
        openvdb.write(str(target), grids=[grid])


if __name__ == '__main__':
    if '--' in sys.argv and sys.argv[sys.argv.index('--')+1] == 'write':
        write_grid(*sys.argv[sys.argv.index('--')+2:])
    else:
        import numpy as np
        parser = argparse.ArgumentParser()
        parser.add_argument('--blender', default='blender')
        args = parser.parse_args()
        with tempfile.TemporaryDirectory() as tmp:
            for case in CASES:
                data, spacing, origin = reconstruct(case)
                transfer = Path(tmp) / 'field.npz'
                np.savez(transfer, density=data, spacing=spacing, origin=origin)
                target = ROOT / 'models' / (case[1]+'.vdb')
                subprocess.run([args.blender, '-b', '--factory-startup', '--python-exit-code', '1',
                                '-P', str(Path(__file__).resolve()), '--', 'write', str(transfer), str(target)], check=True)
