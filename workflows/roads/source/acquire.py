"""Acquire metric terrain windows, orthophotos and surface samples. Run via build instructions."""
import concurrent.futures as futures
import hashlib
import io
import json
import os
from pathlib import Path
import time
from urllib.parse import urlencode

import numpy as np
import requests
import rasterio
from PIL import Image
from pyproj import Transformer
from rasterio.enums import Resampling
from rasterio.windows import from_bounds
from scipy.ndimage import distance_transform_edt
from shapely.geometry import box, mapping, shape
from shapely.ops import transform

ROOT = Path(__file__).resolve().parents[1]
CACHE = ROOT / '.work'
RECORDS = ROOT / 'source' / 'records'
DATA = 'https://data.geo.admin.ch/api/stac/v1/collections/'
BGT = 'https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/wegdeel/items'
WMS = 'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0'
WCS = 'https://service.pdok.nl/rws/ahn/wcs/v1_0'
# Shortlists are centered on distinct surveyed sites. Horizontal sizes in meters.
NL = [
 ('damrak','阿姆斯特丹 · 达姆拉克',4.8969659639896905,52.376021825858054,48),
 ('muntplein','阿姆斯特丹 · 铸币广场南侧 Vijzelstraat',4.89366,52.36672,54),
 ('leidseplein','阿姆斯特丹 · 莱顿广场',4.88284,52.36424,52),
 ('weesperplein','阿姆斯特丹 · Weesperstraat 街段',4.90758,52.36173,60),
 ('rokin','阿姆斯特丹 · 罗金大道',4.8925,52.37066,44),
 ('hofplein','鹿特丹 · 霍夫广场',4.47784,51.92448,72),
 ('blaak','鹿特丹 · 布拉克大道',4.48778,51.91944,56),
 ('coolsingel','鹿特丹 · 库尔辛格尔大道',4.47951,51.92090,56),
 ('vredenburg','乌得勒支 · Hollandse Toren 街段',5.11453,52.09247,50),
 ('neude','乌得勒支 · 讷德广场',5.11883,52.09323,46),
]
CH = [
 ('matterhorn','马特洪峰 · 岩脊',7.6591,45.9776,200),
 ('gorner','戈尔纳 · 冰川谷',7.7920,45.9623,192),
 ('aletsch','阿莱奇地区 · 高山坡面',8.0404,46.4500,204),
 ('eiger','艾格峰 · 北壁',8.0019,46.5834,200),
 ('saentis','森蒂斯 · 山脊',9.34455,47.2514,180),
 ('rhone','罗讷 · 冰前湖岸',8.3866,46.5808,192),
 ('creux','克勒迪旺 · 林缘陡坡',6.72978,46.9346,188),
 ('tsanfleuron','灿弗勒龙 · 岩溶地表',7.2429,46.3274,176),
 ('morteratsch','莫尔特拉奇 · 冰碛谷',9.9287,46.4323,184),
 ('bernina','伯尔尼纳 · 高山岩坡',9.9123,46.3838,190),
]
PH = ['asphalt_02','brick_pavement_02','rock_face_03','snow_02']
def url(base, **params): return base+'?'+urlencode(params)
def download(link):
    for attempt in range(4):
        try:
            r=requests.get(link,timeout=(12,80),headers={'User-Agent':'RoadTerrainKit/1.0 (Poly Haven attribution; source research)'})
            r.raise_for_status()
            return r.content
        except requests.RequestException:
            if attempt==3: raise
            time.sleep(1+attempt)
def save_json(path, obj): path.write_text(json.dumps(obj,ensure_ascii=False,indent=2)+'\n')
def fetch_material(key):
    folder=CACHE/key
    folder.mkdir(parents=True,exist_ok=True)
    info=json.loads(download('https://api.polyhaven.com/info/'+key))
    files=json.loads(download('https://api.polyhaven.com/files/'+key))
    desc={'id':key,'author':', '.join(info['authors']),'url':'https://polyhaven.com/a/'+key,'license':'CC0-1.0','dimensions_mm':info['dimensions'],'files':{}}
    for channel in ['Diffuse','nor_gl','arm']:
        record=files[channel]['2k']['jpg']
        target=folder/(channel+'.jpg')
        if not target.exists() or hashlib.md5(target.read_bytes()).hexdigest()!=record['md5']:
            data=download(record['url'])
            if hashlib.md5(data).hexdigest()!=record['md5']: raise ValueError('Source hash '+key)
            target.write_bytes(data)
        desc['files'][channel]=record
    save_json(RECORDS/(key+'.json'),desc)
    return key
def packed(key,name,group,span,center,epsg,dem,rgb,record,features=None):
    if not np.isfinite(dem).all() or np.ptp(dem)<=0: raise ValueError('Invalid elevation '+key)
    if np.std(np.asarray(rgb.resize((80,80))))<7: raise ValueError('Blank color '+key)
    work=CACHE/key
    work.mkdir(parents=True,exist_ok=True)
    np.save(work/'dem.npy',dem.astype('float32'))
    rgb.save(work/'ortho.png')
    if features is not None: save_json(work/'features.json',features)
    rec=dict(id=key,name=name,subtype=group,span_m=span,center_east_north_m=center,crs=f'EPSG:{epsg}',elevation_range_m=[float(dem.min()),float(dem.max())],height_grid=list(dem.shape),color_grid=list(rgb.size),**record)
    save_json(RECORDS/(key+'.json'),rec)
    return key
def collect_nl(site):
    key,name,lon,lat,span=site
    forward=Transformer.from_crs(4326,28992,always_xy=True)
    back=Transformer.from_crs(28992,4326,always_xy=True)
    east,north=map(round,forward.transform(lon,lat))
    h=span/2; bbox=(east-h,north-h,east+h,north+h)
    extent=','.join(map(str,bbox))
    dimension=round(span/0.08)
    ortho=url(WMS,service='WMS',request='GetMap',version='1.1.1',layers='2024_orthoHR',styles='',srs='EPSG:28992',bbox=extent,width=dimension,height=dimension,format='image/png')
    count=round(span*2)+1
    # WCS uses pixel centres, expand the request 0.25 m beyond the two edge samples.
    win=','.join(str(q+d) for q,d in zip(bbox,[-.25,-.25,.25,.25]))
    dtm=url(WCS,service='WCS',request='GetCoverage',version='1.0.0',coverage='dtm_05m',crs='EPSG:28992',bbox=win,width=count,height=count,format='GeoTIFF')
    xmin,ymin,xmax,ymax=back.transform_bounds(*bbox)
    geom=url(BGT,bbox=f'{xmin:.8f},{ymin:.8f},{xmax:.8f},{ymax:.8f}',limit=1000,f='json')
    query=json.loads(download(geom))
    if any(row['rel']=='next' for row in query['links']): raise ValueError('paged records')
    rows=[]
    for f in query['features']:
        props=f['properties']
        if props.get('eind_registratie') or props.get('termination_date'):continue
        if (props.get('relatieve_hoogteligging') or 0)<0:continue
        poly=transform(forward.transform,shape(f['geometry'])).buffer(0).intersection(box(*bbox))
        if poly.area<0.05:continue
        rows.append({'id':props['lokaal_id'],'authority':props['bronhouder'],'purpose':props['functie'],'surface':props['fysiek_voorkomen'],'level':props.get('relatieve_hoogteligging',0),'geometry':mapping(poly)})
    if not rows:raise ValueError('No roads '+key)
    image=Image.open(io.BytesIO(download(ortho))).convert('RGB')
    with rasterio.MemoryFile(download(dtm)) as file:
        with file.open() as raster:dem=raster.read(1)
    bad=(~np.isfinite(dem)) | (np.abs(dem)>1000)
    if bad.mean()>.8:raise ValueError('Too little measured ground '+key)
    if bad.any():dem=dem[tuple(distance_transform_edt(bad,return_distances=False,return_indices=True))]
    return packed(key,name,'road',span,[east,north],28992,dem,image,dict(ortho=ortho,dtm=dtm,footprints=geom,source_ids=[r['id'] for r in rows],authorities=sorted(set(r['authority'] for r in rows)),filled_fraction=float(bad.mean())),rows)

def tile(collection,tile_id,lon,lat,match):
    endpoint=DATA+collection+'/items'
    index=json.loads(download(url(endpoint,bbox=f'{lon-.00001},{lat-.00001},{lon+.00001},{lat+.00001}',limit=100)))
    items=[r for r in index['features'] if r['id'].endswith('_'+tile_id)]
    if not items:raise ValueError(tile_id)
    item=max(items,key=lambda e:e['id'])
    link=next(v['href'] for k,v in item['assets'].items() if match in k and k.endswith('.tif'))
    return link,endpoint+'/'+item['id']
def crop(link,bbox,n,bands):
    with rasterio.Env(GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR',GDAL_HTTP_TIMEOUT='45',GDAL_HTTP_MAX_RETRY='3',GDAL_HTTP_MULTIRANGE='SERIAL'):
        with rasterio.open(link) as ds:
            win=from_bounds(*bbox,ds.transform)
            return ds.read(bands,window=win,out_shape=(len(bands),n,n),resampling=Resampling.bilinear)
def collect_ch(site):
    key,name,lon,lat,span=site
    projected=Transformer.from_crs(4326,2056,always_xy=True)
    back=Transformer.from_crs(2056,4326,always_xy=True)
    east,north=projected.transform(lon,lat)
    tx,ty=int(east//1000),int(north//1000)
    # Keep a block inside one original tile including the 0.25 m sampling margin.
    h=span/2
    east,north=[int(np.clip(round(c),t*1000+h+1,(t+1)*1000-h-1)) for c,t in [(east,tx),(north,ty)]]
    lon,lat=back.transform(east,north)
    tag=f'{tx}-{ty}'
    alti,ai=tile('ch.swisstopo.swissalti3d',tag,lon,lat,'_0.5_')
    ortho,oi=tile('ch.swisstopo.swissimage-dop10',tag,lon,lat,'_0.1_')
    bbox=(east-h,north-h,east+h,north+h)
    win=[q+d for q,d in zip(bbox,[-.25,-.25,.25,.25])]
    dem=crop(alti,win,span*2+1,[1])[0]
    if np.min(dem)<0:raise ValueError('DEM void '+key)
    rgb=Image.fromarray(np.moveaxis(crop(ortho,bbox,round(span*10),[1,2,3]),0,2))
    return packed(key,name,'terrain',span,[east,north],2056,dem,rgb,dict(dtm=alti,ortho=ortho,dtm_item=ai,ortho_item=oi))
if __name__=='__main__':
    CACHE.mkdir(exist_ok=True)
    tasks=[(fetch_material,k,k) for k in PH]+[(collect_nl,s,s[0]) for s in NL]+[(collect_ch,s,s[0]) for s in CH]
    with futures.ThreadPoolExecutor(max_workers=5) as pool:
        pending={pool.submit(fn,arg):name for fn,arg,name in tasks if not (RECORDS/(name+'.json')).exists() or not (CACHE/name).exists()}
        errors=[]
        for f in futures.as_completed(pending):
            try: print('Ready',f.result(),flush=True)
            except Exception as exc: errors.append(pending[f]);print(pending[f],repr(exc),flush=True)
        if errors:raise SystemExit('Retry '+','.join(errors))
