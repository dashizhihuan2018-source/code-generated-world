"""Check delivery metadata, embedded images, geometry uniqueness and source packages."""
import hashlib
import json
import struct
from collections import Counter
from io import BytesIO
from pathlib import Path
from zipfile import ZipFile
from PIL import Image

HERE=Path(__file__).resolve().parents[1]
KIT=HERE.parents[1]
rows=json.loads((HERE/'manifest.json').read_text())
verified={r['id']:r for r in json.loads((HERE/'source/validation.json').read_text())}
assert len({r['id'] for r in rows})==len(rows)==27
assert Counter(r['subtype'] for r in rows)=={'road':16,'terrain':11}
selection=json.loads((HERE/'source/selection.json').read_text())
assert set(selection)=={r['id'] for r in rows}==set(verified)
assert Counter(r['qualityLevel'] for r in rows)=={'推荐近景':12,'适合中远景':15}
assert all(selection[r['id']]['hash']==r['hash'] and selection[r['id']]['qualityLevel']==r['qualityLevel'] for r in rows)
fingerprints=set()
for row in rows:
    assert row['category']=='roads' and row['id'].startswith('roads-hq-') and row['origin'] in ('derived','collected')
    for field in ['name','description','author','license','url']:assert row[field]
    blob=(KIT/row['file']).read_bytes()
    assert hashlib.sha256(blob).hexdigest()==row['hash']==verified[row['id']]['sha256']
    assert len(blob)<75*2**20
    size=struct.unpack_from('<I',blob,12)[0]
    doc=json.loads(blob[20:20+size]);binary=memoryview(blob)[28+size:]
    h=hashlib.sha256()
    def data(index):
        v=doc['bufferViews'][index];start=v.get('byteOffset',0)
        return binary[start:start+v['byteLength']]
    for mesh in doc['meshes']:
        for prim in mesh['primitives']:
            assert prim.get('mode',4)==4
            h.update(data(doc['accessors'][prim['attributes']['POSITION']]['bufferView']))
    assert h.digest() not in fingerprints
    fingerprints.add(h.digest())
    for img in doc['images']:
        assert 'uri' not in img and 'bufferView' in img
        im=Image.open(BytesIO(data(img['bufferView'])));im.verify()
    assert all('uri' not in b for b in doc['buffers'])
    for k in ['preview','previewDetail']:
        with Image.open(KIT/row[k]) as im:assert im.format=='WEBP' and im.size==(1000,720)
    with ZipFile(KIT/row['source']) as z:
        assert z.testzip() is None
        assert any(s.endswith(('/dem.npy','/height.png','.gltf','_Displacement.jpg')) for s in z.namelist())
        assert any(s.startswith('records/') for s in z.namelist())
    assert (KIT/row['sourceRecord']).is_file()
print(len(rows),'independent geometries; all hashes, textures, source ZIPs and WebPs OK.')
