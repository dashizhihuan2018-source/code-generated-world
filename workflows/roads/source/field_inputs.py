"""Acquire individually pinned glTF packages and photogrammetry channels for street inserts."""
from concurrent.futures import ThreadPoolExecutor
import hashlib
import json
from pathlib import Path
from zipfile import ZipFile
from io import BytesIO
from acquire import CACHE,ROOT,RECORDS,save_json,download

SCAN_IDS=['water_manhole_cover','coast_rocks_05','rock_face_02']
DECALS=['AsphaltDamage001','ManholeCover009']
def fetch_scan(k):
    dst=CACHE/k
    doc=json.loads(download('https://api.polyhaven.com/files/'+k))['gltf']['2k']['gltf']
    info=json.loads(download('https://api.polyhaven.com/info/'+k))
    files={k+'.gltf':doc,**doc['include']}
    rec=dict(id=k,url='https://polyhaven.com/a/'+k,author=', '.join(info['authors']),license='CC0-1.0',dimensions_mm=info['dimensions'],files={})
    for name,v in files.items():
        p=dst/name;p.parent.mkdir(parents=True,exist_ok=True)
        if not p.exists() or hashlib.md5(p.read_bytes()).hexdigest()!=v['md5']:
            b=download(v['url']);assert hashlib.md5(b).hexdigest()==v['md5'];p.write_bytes(b)
        rec['files'][name]={f:v[f] for f in ['url','md5','size']}
    save_json(RECORDS/(k+'.json'),rec);print(k,flush=True)
def fetch_decal(k):
    url='https://ambientcg.com/api/v2/full_json?id='+k+'&include=downloadData'
    d=json.loads(download(url))['foundAssets'][0];assert d['assetId']==k and d['creationMethod']=='PBRPhotogrammetry'
    item=next(i for i in d['downloadFolders']['default']['downloadFiletypeCategories']['zip']['downloads'] if i['attribute']=='2K-JPG')
    dst=CACHE/k;dst.mkdir(exist_ok=True)
    # The upstream uses its struffelproductions object store as a public data mirror.
    from urllib.parse import quote
    urls=[item['fullDownloadPath'],'https://acg-download.struffelproductions.com/file/ambientCG/'+quote(item['fileName'])]
    for link in urls:
        try:
            b=download(link)
            if len(b)==item['size'] and b[:2]==b'PK':break
        except Exception:pass
    else:raise RuntimeError(k+' zip not available')
    with ZipFile(BytesIO(b)) as z:
        for n in z.namelist():
            if n.endswith(('.png','.jpg')) and 'preview' not in n.lower():
                (dst/Path(n).name).write_bytes(z.read(n))
    rec=dict(id=k,author='Lennart Demes / ambientCG',license='CC0-1.0',url=d['shortLink'],sourceArchive=link,sourceSHA256=hashlib.sha256(b).hexdigest(),size_cm=[d['dimensionX'],d['dimensionY']],method=d['creationMethodName'])
    save_json(RECORDS/(k+'.json'),rec);print(k,flush=True)
if __name__=='__main__':
    CACHE.mkdir(exist_ok=True)
    with ThreadPoolExecutor(5) as ex:
        jobs=[ex.submit(fetch_scan,k) for k in SCAN_IDS]+[ex.submit(fetch_decal,k) for k in DECALS]
        for job in jobs:job.result()
