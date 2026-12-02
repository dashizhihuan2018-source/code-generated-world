"""Build the whole collection with shared in-memory procedural surface caches."""
from pathlib import Path
from build_one import build
from catalog import ITEMS,PREFIX
if __name__=='__main__':
    base=Path(__file__).resolve().parent.parent
    for name in ITEMS:
        id=PREFIX+name;file=base/'models'/(id+'.glb');build(id,file);print(id,round(file.stat().st_size/1048576,2),'MiB',flush=True)
