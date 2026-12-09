"""blender -b -P source/blender_check.py, from any directory."""
from pathlib import Path
import bpy
import json
import struct
ROOT=Path(__file__).resolve().parent.parent
items=json.loads((ROOT/'manifest.json').read_text())
result=[]
for row in items:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    path=ROOT/'models'/Path(row['file']).name
    status=bpy.ops.import_scene.gltf(filepath=str(path))
    assert 'FINISHED' in status
    meshes=[o for o in bpy.context.scene.objects if o.type=='MESH']
    assert any('Water surface' in o.name for o in meshes)
    images=[i for i in bpy.data.images if i.type=='IMAGE']
    assert images and all(im.packed_file for im in images)
    count=sum(len(o.data.polygons) for o in meshes)
    result.append(dict(id=row['id'],instantiatedMeshes=len(meshes),instantiatedFaces=count,packedImages=len(images)))
(ROOT/'source/blender-import.json').write_text(json.dumps(dict(blender=bpy.app.version_string,items=result),indent=2)+'\n')
print('Validated Blender imports',len(result))
