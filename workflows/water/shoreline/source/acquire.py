"""Pin the actual CC0 inputs and verify each upstream file. Downloads are an external build cache."""
import concurrent.futures as cf
import hashlib
import json
import os
import subprocess
import tempfile
import time
from pathlib import Path

SRC=Path(__file__).resolve().parent
CACHE=Path(os.environ.get('WATER_SCAN_CACHE',Path(tempfile.gettempdir())/'water-shoreline-scans-20261202'))
SCENES=json.loads((SRC/'scenes.json').read_text())


def remote(url):
    return subprocess.check_output(['curl','-fLsS','--retry','3','--max-time','120',
                                    '-A','CodeGeneratedWorld-Water/1.0',url])


def source_assets(asset,kind,locked):
    folder=CACHE/asset;folder.mkdir(parents=True,exist_ok=True)
    if not locked:
        info=json.loads(remote('https://api.polyhaven.com/info/'+asset))
        files=json.loads(remote('https://api.polyhaven.com/files/'+asset))
        downloads={}
        if kind=='model':
            gl=files['gltf']['2k']['gltf']
            downloads={'model.gltf':gl,**gl['include']}
        else:
            for channel in ('Diffuse','nor_gl','arm','Displacement'):
                ch=files.get(channel,{})
                if not ch:continue
                encoding=ch['2k']
                ext=next(k for k in ('jpg','png') if k in encoding)
                downloads[channel+'.'+ext]=encoding[ext]
        filespec={k:{'url':v['url'],'md5':v['md5']} for k,v in downloads.items()}
        locked=dict(asset=asset,kind=kind,authors=info['authors'],dimensionsMM=info.get('dimensions'),url='https://polyhaven.com/a/'+asset,
                    license='CC0-1.0',files=filespec)
    def transfer(item):
        name,spec=item;p=folder/name
        if not p.exists() or hashlib.md5(p.read_bytes()).hexdigest()!=spec['md5']:
            raw=remote(spec['url']);assert hashlib.md5(raw).hexdigest()==spec['md5'],asset+' '+name
            p.parent.mkdir(parents=True,exist_ok=True);p.write_bytes(raw)
        sha=hashlib.sha256(p.read_bytes()).hexdigest()
        assert spec.get('sha256',sha)==sha
        spec['sha256']=sha
    with cf.ThreadPoolExecutor(max_workers=3) as pool:list(pool.map(transfer,locked['files'].items()))
    print(asset,len(locked['files']),'verified',flush=True)
    return locked


if __name__=='__main__':
    ledger=SRC/'sources.json'
    old=json.loads(ledger.read_text()) if ledger.exists() else {}
    wanted={s[5]:'surface' for s in SCENES}|{s[6]:'model' for s in SCENES}
    old={k:v for k,v in old.items() if k in wanted}
    with cf.ThreadPoolExecutor(max_workers=4) as pool:
        futures={pool.submit(source_assets,k,v,old.get(k)):k for k,v in wanted.items()}
        for f in cf.as_completed(futures):
            old[futures[f]]=f.result()
            ledger.write_text(json.dumps(dict(sorted(old.items())),indent=2,ensure_ascii=False)+'\n')
