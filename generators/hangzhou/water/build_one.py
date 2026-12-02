"""Website entry point. Interpreter bootstrap uses only the Python standard library."""
import argparse
import hashlib
import importlib.metadata
import os
import subprocess
import sys
import venv
from pathlib import Path
from catalogue import ASSETS

def build(asset_id,output):
    import scenes
    from mesh import Model
    key=asset_id.removeprefix('water-proc-hz-')
    if asset_id!='water-proc-hz-'+key or key not in ASSETS:raise ValueError('Unknown asset ID: '+asset_id)
    title,_,_,function,*_=ASSETS[key]
    seed=int.from_bytes(hashlib.sha256(asset_id.encode()).digest()[:4],'little')
    model=Model(title,seed)
    getattr(scenes,function)(model)
    output=Path(output);output.parent.mkdir(parents=True,exist_ok=True);model.save(output)
    print(asset_id,output.stat().st_size,hashlib.sha256(output.read_bytes()).hexdigest(),flush=True)

def launch():
    parser=argparse.ArgumentParser()
    parser.add_argument('asset_id',choices=['water-proc-hz-'+key for key in ASSETS])
    parser.add_argument('output',type=Path)
    args=parser.parse_args()
    source=Path(__file__).resolve().parent
    lock=source/'requirements.txt'
    pinned=dict(line.split('==') for line in lock.read_text().splitlines() if line.strip())
    def ready():
        try:return all(importlib.metadata.version(name)==version for name,version in pinned.items())
        except importlib.metadata.PackageNotFoundError:return False
    if ready():
        build(args.asset_id,args.output)
        return
    # The desktop launcher may invoke this from a fresh standard-library-only Python.
    key=hashlib.sha256(lock.read_bytes()).hexdigest()[:12]
    home=Path(os.environ.get('XDG_CACHE_HOME',Path.home()/'.cache'))
    env=home/'original-water'/f'py{sys.version_info.major}{sys.version_info.minor}-{key}'
    exe=env/('Scripts/python.exe' if os.name=='nt' else 'bin/python')
    env.parent.mkdir(parents=True,exist_ok=True)
    # Wait for simultaneous website exports sharing a first-time environment.
    if os.name=='posix':
        import fcntl
        token=(env.parent/(env.name+'.lock')).open('a')
        fcntl.flock(token,fcntl.LOCK_EX)
    try:
        mark=env/'ready'
        if not exe.exists() or not mark.exists():
            venv.EnvBuilder(with_pip=True).create(env)
            from install_deps import install
            install(exe,lock,pinned)
            mark.touch()
    finally:
        if os.name=='posix':token.close()
    subprocess.run([str(exe),'-B',str(Path(__file__).resolve()),args.asset_id,str(args.output.resolve())],check=True)

if __name__=='__main__':launch()
