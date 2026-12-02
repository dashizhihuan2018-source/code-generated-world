"""Create one or more models, render both views from each GLB and record its manifest row."""
import argparse,concurrent.futures,hashlib,json,subprocess,sys
from pathlib import Path
from build_one import ROOT,blender
from catalogue import SPECS
D=ROOT.parent

def make(k):
    aid='props-proc-hz-'+k;path=D/'models'/(aid+'.glb')
    subprocess.run([sys.executable,str(ROOT/'build_one.py'),aid,str(path)],check=True,stdout=subprocess.DEVNULL)
    subprocess.run([blender(),'-noaudio','-b','--factory-startup','-t','3','--python-exit-code','1','-P',str(ROOT/'render.py'),'--',str(path),str(D/'previews')],check=True,stdout=subprocess.DEVNULL)
    return record(k)

def record(k):
    aid='props-proc-hz-'+k;path=D/'models'/(aid+'.glb')
    row=dict(zip(('name','description','structure','scene','season','localSource','localNote'),SPECS[k][:7]))
    return dict(id=aid,**row,category='props',file='models/'+path.name,preview='previews/'+aid+'.webp',detail='previews/'+aid+'-detail.webp',hash=hashlib.sha256(path.read_bytes()).hexdigest(),command=f'python3 build_one.py {aid} "$(pwd)/../models/{aid}.glb"')

if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('slugs',nargs='*');p.add_argument('--jobs',type=int,default=2);a=p.parse_args()
    for f in ('models','previews'):(D/f).mkdir(exist_ok=True)
    out=D/'manifest.json'
    failures=[]
    with concurrent.futures.ThreadPoolExecutor(a.jobs) as pool:
        for future in concurrent.futures.as_completed([pool.submit(make,k) for k in a.slugs or SPECS]):
            try:r=future.result()
            except Exception as err:
                failures.append(str(err));continue
            # Include completed sibling jobs and support resuming an interrupted batch.
            rows=[]
            for slug in SPECS:
                stem='props-proc-hz-'+slug
                files=[D/'models'/(stem+'.glb'),D/'previews'/(stem+'.webp'),D/'previews'/(stem+'-detail.webp')]
                if all(f.is_file() for f in files):rows.append(record(slug))
            import tempfile
            with tempfile.NamedTemporaryFile('w',dir=D,encoding='utf-8',delete=False) as temp:
                json.dump(rows,temp,ensure_ascii=False,indent=2);temp.write('\n')
            Path(temp.name).replace(out)
            print(r['id'],flush=True)
    if failures:raise SystemExit('\n'.join(failures))
