"""Build the collection and manifest; single exports remain available through build_one.py."""
import hashlib,json,sys
from pathlib import Path
from catalogue import ASSETS, LOCAL
from build_one import build
root=Path(__file__).resolve().parent.parent
path=root/'manifest.json'
rows={r['id']:r for r in json.loads(path.read_text())} if path.exists() else {}
for key,(title,description,structure,*_) in ASSETS.items():
    asset_id='water-proc-hz-'+key
    if sys.argv[1:] and key not in sys.argv[1:]:continue
    target=root/'models'/(asset_id+'.glb')
    build(asset_id,target)
    assert target.stat().st_size<95*1024**2
    rows[asset_id]=dict(id=asset_id,name=title,description=description,structure=structure,**LOCAL[key],file='models/'+asset_id+'.glb',preview='previews/'+asset_id+'.webp',detail='previews/'+asset_id+'-detail.webp',hash=hashlib.sha256(target.read_bytes()).hexdigest(),command='python3 build_one.py '+asset_id+' ../models/'+asset_id+'.glb')
    path.write_text(json.dumps(list(rows.values()),ensure_ascii=False,indent=2)+'\n')
