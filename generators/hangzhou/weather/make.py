from pathlib import Path
import sys
sys.dont_write_bytecode = True
sys.path.insert(0,str(Path(__file__).resolve().parent))
from catalog import BY_ID, VOLUMES

asset_id, target = sys.argv[sys.argv.index('--')+1:]
slug = BY_ID[asset_id][0]
if slug in VOLUMES:
    from skies import generate
    generate(slug,Path(target))
else:
    import bpy
    from hydrometeors import BUILD
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.scene.unit_settings.system='METRIC'
    BUILD[slug]()
    bpy.ops.export_scene.gltf(filepath=target,export_format='GLB',export_yup=True,
                              export_animations=False,export_cameras=False,export_lights=False)
