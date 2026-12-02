"""Use the native HTTPS trust store if the Python distribution lacks local CA roots."""
import hashlib
import json
import shutil
import subprocess
import tempfile
from pathlib import Path

def install(exe, lock, pinned):
    base=[str(exe),'-m','pip','install','--disable-pip-version-check']
    # pip normally uses its own certificate bundle. curl uses the system trust
    # configuration on macOS, including locally trusted organization CAs.
    if shutil.which('curl') is None:
        subprocess.run(base+['-r',str(lock)],check=True)
        return
    tag_code='from pip._vendor.packaging.tags import sys_tags; print("\\n".join(str(t) for t in sys_tags()))'
    tags=subprocess.check_output([str(exe),'-c',tag_code],text=True).splitlines()
    rank={tag:i for i,tag in enumerate(tags)}
    get=['curl','--proto','=https','--proto-redir','=https','-fsSL','--retry','2']
    with tempfile.TemporaryDirectory(prefix='water-wheels-') as temp:
        wheel_dir=Path(temp)
        for package,version in pinned.items():
            spec=json.loads(subprocess.check_output(get+['https://pypi.org/pypi/'+package+'/'+version+'/json']))
            fits=[]
            for item in spec['urls']:
                name=item['filename']
                if not name.endswith('.whl') or item.get('yanked'):continue
                py,abi,platform=name[:-4].rsplit('-',3)[-3:]
                score=min((rank.get('-'.join([a,b,c]),len(rank)) for a in py.split('.') for b in abi.split('.') for c in platform.split('.')),default=len(rank))
                if score<len(rank):fits.append((score,name,item))
            if not fits:raise RuntimeError(f'No binary wheel for {package} {version} and this Python. Use 64-bit CPython 3.13.')
            _,name,item=min(fits);target=wheel_dir/name
            if Path(name).name!=name:raise ValueError(name)
            subprocess.run(get+['-o',str(target),item['url']],check=True)
            if hashlib.sha256(target.read_bytes()).hexdigest()!=item['digests']['sha256']:raise ValueError('Wheel checksum: '+name)
        subprocess.run(base+['--no-index','--find-links',str(wheel_dir),'-r',str(lock)],check=True)
