"""Index finished assets after building and rendering, including byte-level content hashes."""
import hashlib
import json
from pathlib import Path
from catalog import ITEMS,PREFIX,LOCAL

def index():
    root=Path(__file__).resolve().parent.parent
    assets=[]
    for key,(_,name,description,structure,_,_) in ITEMS.items():
        id=PREFIX+key
        file=f'models/{id}.glb'
        preview=f'previews/{id}.webp';detail=f'previews/{id}-detail.webp'
        for required in (file,preview,detail):
            if not (root/required).is_file():raise FileNotFoundError(required)
        command=f'python3 build_one.py {id} "$PWD/../{file}"'
        scene,season,url,note=LOCAL[key]
        assets.append(dict(scene=scene,season=season,localSource=url,localNote=note,id=id,name=name,description=description,structure=structure,file=file,preview=preview,detail=detail,hash=hashlib.sha256((root/file).read_bytes()).hexdigest(),command=command))
    (root/'manifest.json').write_text(json.dumps(assets,indent=2,ensure_ascii=False)+'\n',encoding='utf-8')
if __name__=='__main__':index()
