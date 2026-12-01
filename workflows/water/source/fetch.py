"""Fetch spatially registered swisstopo windows. Run with the dependencies in README.md."""
import concurrent.futures
import hashlib
import io
import json
import subprocess
from pathlib import Path
from urllib.parse import urlencode

import mapbox_vector_tile
import mercantile
import numpy as np
import rasterio
from PIL import Image
from pyproj import Transformer
from rasterio import features
from rasterio.io import MemoryFile
from rasterio.transform import from_bounds
from scipy.ndimage import map_coordinates
from shapely.geometry import box, shape, mapping
from shapely.ops import transform

ROOT = Path(__file__).resolve().parent
CH = Transformer.from_crs(4326, 2056, always_xy=True)
WGS = Transformer.from_crs(2056, 4326, always_xy=True)
MERC = Transformer.from_crs(3857, 2056, always_xy=True)
STAC = 'https://data.geo.admin.ch/api/stac/v0.9/collections/'
BASE = 'https://vectortiles.geo.admin.ch/tiles/ch.swisstopo.base.vt/v1.0.0'
SITES = json.loads((ROOT / 'sites.json').read_text())


def fetch(url):
    return subprocess.check_output(['curl', '--compressed', '--retry', '3', '--retry-all-errors',
                                    '--max-time', '120', '-fsSL', url])


def digest(data):
    return hashlib.sha256(data).hexdigest()


def heights(layer, bounds, xx, yy):
    tiles = {}
    for x in range(int(bounds[0] // 1000), int(bounds[2] // 1000) + 1):
        for y in range(int(bounds[1] // 1000), int(bounds[3] // 1000) + 1):
            lon, lat = WGS.transform(x * 1000 + 500, y * 1000 + 500)
            query = f'{STAC}ch.swisstopo.{layer}/items?bbox={lon-.0001},{lat-.0001},{lon+.0001},{lat+.0001}&limit=100'
            matches = [f for f in json.loads(fetch(query))['features'] if f['id'].endswith(f'_{x}-{y}')]
            feature = max(matches, key=lambda f: f['properties']['datetime'])
            asset = next(a for k, a in feature['assets'].items() if k.endswith('_0.5_2056_5728.tif'))
            tiles[x, y] = (feature, asset)
    elevations = np.full(xx.shape, np.nan, dtype='f4')
    evidence = []
    for (x, y), (feature, asset) in tiles.items():
        compressed = fetch(asset['href'])
        checksum = digest(compressed)
        assert checksum.lower() == asset['checksum:multihash'][4:].lower()
        with MemoryFile(compressed) as mem, mem.open() as dataset:
            sel = (np.floor(xx / 1000) == x) & (np.floor(yy / 1000) == y)
            bbox = dataset.bounds
            col = (xx[sel] - bbox.left) / dataset.res[0] - 0.5
            row = (bbox.top - yy[sel]) / dataset.res[1] - 0.5
            if sel.any():
                elevations[sel] = map_coordinates(dataset.read(1).astype('f4'), [row, col], order=1, mode='nearest')
        evidence.append(dict(item=feature['links'][0]['href'], file=asset['href'],
                             epoch=feature['properties']['datetime'], sha256=checksum))
    if not np.isfinite(elevations).all() or elevations.min() < 100:
        raise ValueError('Invalid surveyed DEM coverage: ' + layer)
    return elevations, evidence


def mapped_water(bounds, size):
    geo = WGS.transform_bounds(*bounds)
    polygons, sources = [], []
    for tile in mercantile.tiles(*geo, zooms=14):
        url = f'{BASE}/14/{tile.x}/{tile.y}.pbf'
        data = fetch(url)
        sources.append(dict(url=url, sha256=digest(data)))
        water = mapbox_vector_tile.decode(data).get('water', {})
        if not water:
            continue
        merc = mercantile.xy_bounds(tile)
        scale = (merc.right - merc.left) / water['extent']
        def local(x, y):
            return MERC.transform(merc.left + np.asarray(x) * scale, merc.bottom + np.asarray(y) * scale)
        for feat in water['features']:
            poly = transform(local, shape(feat['geometry'])).intersection(box(*bounds))
            if poly.area:
                polygons.append(mapping(poly))
    mask = features.rasterize(polygons, out_shape=(size, size), transform=from_bounds(*bounds, size, size), dtype='uint8')
    if not (0.045 < mask.mean() < 0.96):
        raise ValueError(f'Unsuitable open water area: {mask.mean():.3f}')
    return mask, sources


def acquire(site):
    slug, name, lon, lat, ox, oy, span = site[:7]
    dest = ROOT / 'sites' / slug
    dest.mkdir(parents=True, exist_ok=True)
    east, north = CH.transform(lon, lat)
    east, north = round(east + ox, 1), round(north + oy, 1)
    bounds = [round(east-span/2, 2), round(north-span/2, 2), round(east+span/2, 2), round(north+span/2, 2)]
    last = dest / 'evidence.json'
    if last.exists() and json.loads(last.read_text())['boundsLV95'] == bounds:
        return
    size = int(span * 2) + 1
    xx, yy = np.meshgrid(np.linspace(bounds[0], bounds[2], size), np.linspace(bounds[3], bounds[1], size))
    ground, dtm = heights('swissalti3d', bounds, xx, yy)
    canopy, dsm = heights('swisssurface3d-raster', bounds, xx, yy)
    mask, outlines = mapped_water(bounds, 1024)
    image_url = 'https://wms.geo.admin.ch/?' + urlencode(dict(SERVICE='WMS', REQUEST='GetMap', VERSION='1.1.1',
                    LAYERS='ch.swisstopo.swissimage', STYLES='', SRS='EPSG:2056', BBOX=','.join(map(str,bounds)),
                    WIDTH=2048, HEIGHT=2048, FORMAT='image/jpeg'))
    photo = fetch(image_url)
    im = Image.open(io.BytesIO(photo))
    assert im.size == (2048, 2048) and im.format == 'JPEG'
    (dest / 'orthophoto.jpg').write_bytes(photo)
    np.savez_compressed(dest / 'survey.npz', ground=ground, surface=canopy, water=mask)
    record = dict(name=name, boundsLV95=bounds, ground=dtm, surface=dsm, outlines=outlines,
                  orthophoto=dict(url=image_url, sha256=digest(photo)), surveySHA256=digest((dest/'survey.npz').read_bytes()),
                  waterFraction=round(float(mask.mean()), 4))
    (dest / 'evidence.json').write_text(json.dumps(record, indent=2, ensure_ascii=False)+'\n')
    print(slug, 'water', record['waterFraction'], 'terrain', round(float(ground.min()),1), round(float(ground.max()),1), flush=True)


if __name__ == '__main__':
    import sys
    tasks = [s for s in SITES if not sys.argv[1:] or s[0] in sys.argv[1:]]
    with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:
        futures = {pool.submit(acquire,s):s[0] for s in tasks}
        for f in concurrent.futures.as_completed(futures):
            try:
                f.result()
            except Exception as e:
                print('FAILED', futures[f], repr(e), flush=True)
                raise
