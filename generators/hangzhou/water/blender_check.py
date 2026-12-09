"""Optional independent DCC import check. Run with Blender's background Python."""
import json,sys
from pathlib import Path
import bpy
root=Path(__file__).resolve().parent.parent
rows=json.loads((root/'manifest.json').read_text())
target=root/'blender-check.json'
previous=json.loads(target.read_text())['items'] if target.exists() else []
observations={item['id']:item for item in previous}
only=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
for row in rows:
    if only and row['id'] not in only:continue
    bpy.ops.wm.read_factory_settings(use_empty=True)
    assert bpy.ops.import_scene.gltf(filepath=str(root/row['file']))=={'FINISHED'}
    objects=[o for o in bpy.context.scene.objects if o.type=='MESH']
    images=[i for i in bpy.data.images if i.type=='IMAGE']
    assert objects and images and all(i.packed_file for i in images)
    assert any(m.name.startswith('water-') for m in bpy.data.materials)
    observations[row['id']]={'id':row['id'],'sha256':row['hash'],'meshes':len(objects),'packedImages':len(images)}
(root/'blender-check.json').write_text(json.dumps(dict(blender=bpy.app.version_string,items=[observations[r['id']] for r in rows if r['id'] in observations]),indent=2)+'\n')
print('Imported',len(observations),'GLBs')
