"""Restore versioned source ZIPs plus the upstream PBR files referenced by their records."""
from concurrent.futures import ThreadPoolExecutor
import hashlib
import json
from pathlib import Path,PurePosixPath
from zipfile import ZipFile
from acquire import ROOT,CACHE,RECORDS,download

def restore_material(key):
    r=json.loads((RECORDS/(key+'.json')).read_text())
    dest=CACHE/key;dest.mkdir(exist_ok=True)
    for channel,info in r['files'].items():
        path=dest/(channel+'.jpg')
        if path.exists() and hashlib.md5(path.read_bytes()).hexdigest()==info['md5']:continue
        payload=download(info['url'])
        if hashlib.md5(payload).hexdigest()!=info['md5']:raise ValueError('Upstream file differs: '+info['url'])
        path.write_bytes(payload)
if __name__=='__main__':
    CACHE.mkdir(exist_ok=True)
    materials=set()
    for row in json.loads((ROOT/'manifest.json').read_text()):
        key=Path(row['sourceRecord']).stem
        with ZipFile(ROOT/'source'/Path(row['source']).name) as archive:
            for name in archive.namelist():
                entry=PurePosixPath(name)
                if entry.is_absolute() or '..' in entry.parts:raise ValueError('Unsafe ZIP path')
                if entry.parts[0]==key and len(entry.parts)>1:
                    dst=CACHE/entry;dst.parent.mkdir(parents=True,exist_ok=True)
                    dst.write_bytes(archive.read(name))
                if entry.parts[0]=='records' and entry.suffix=='.json':
                    rec=json.loads(archive.read(name))
                    if 'Diffuse' in rec.get('files',{}):materials.add(rec['id'])
    with ThreadPoolExecutor(max_workers=4) as ex:list(ex.map(restore_material,sorted(materials)))
