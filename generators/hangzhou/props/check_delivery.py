"""Offline integrity and schema checks for the complete Hangzhou props delivery."""
import hashlib
import json
from pathlib import Path
import struct
from catalogue import SPECS

root=Path(__file__).resolve().parent.parent
rows=json.loads((root/'manifest.json').read_text())
expected={'props-proc-hz-'+s for s in SPECS}
assert len(rows)==10 and {r['id'] for r in rows}==expected
for r in rows:
    assert all(r.get(k) for k in ('name','description','structure','season','scene','localSource','localNote','command'))
    assert r['localSource'].startswith('https://')
    raw=(root/r['file']).read_bytes()
    assert hashlib.sha256(raw).hexdigest()==r['hash'] and len(raw)<95*1024**2
    magic,version,total,n,chunk=struct.unpack_from('<4sIIII',raw)
    assert (magic,version,total,chunk)==(b'glTF',2,len(raw),0x4e4f534a)
    doc=json.loads(raw[20:20+n]);assert len(doc['buffers'])==1 and 'uri' not in doc['buffers'][0]
    assert all('bufferView' in im and 'uri' not in im for im in doc['images'])
    assert all('normalTexture' in m and 'metallicRoughnessTexture' in m['pbrMetallicRoughness'] and
               'baseColorTexture' in m['pbrMetallicRoughness'] for m in doc['materials'])
    assert all(p.get('mode',4)==4 for m in doc['meshes'] for p in m['primitives'])
    for key in ('preview','detail'):
        data=(root/r[key]).read_bytes()
        assert data[:4]==b'RIFF' and data[8:12]==b'WEBP' and len(data)>3000
    print(r['id'],format(len(raw)/1048576,'.2f'),'MiB')
