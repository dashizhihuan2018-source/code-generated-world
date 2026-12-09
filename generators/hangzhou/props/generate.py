"""Offline Blender entry. Input data consists entirely of this source directory."""
import json
import struct
import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
import bpy
from catalogue import SPECS
PREFIX='props-proc-hz-'

def quantize_uv(path):
    """Sub-texel rounding absorbs last-bit variability in Blender bevel UV interpolation."""
    raw=bytearray(path.read_bytes())
    n=struct.unpack_from('<I',raw,12)[0]
    gltf=json.loads(raw[20:20+n])
    indices={p['attributes']['TEXCOORD_0'] for mesh in gltf['meshes'] for p in mesh['primitives'] if 'TEXCOORD_0' in p['attributes']}
    for index in indices:
        a=gltf['accessors'][index];v=gltf['bufferViews'][a['bufferView']]
        assert a['componentType']==5126 and a['type']=='VEC2'
        start=28+n+v.get('byteOffset',0)+a.get('byteOffset',0)
        for j in range(a['count']):
            pos=start+j*v.get('byteStride',8);u,t=struct.unpack_from('<ff',raw,pos)
            struct.pack_into('<ff',raw,pos,round(u*4096)/4096,round(t*4096)/4096)
    path.write_bytes(raw)

def run(aid,path):
    from surface import materials
    import importlib
    slug=aid.removeprefix(PREFIX)
    if aid!=PREFIX+slug or slug not in SPECS:raise ValueError('Unknown Hangzhou asset '+aid)
    bpy.ops.wm.read_factory_settings(use_empty=True);materials.clear()
    module=importlib.import_module('teahouse' if slug in ('tea-tray','tea-wok','umbrella-frame','tea-stall') else 'waterfront')
    getattr(module,slug.replace('-','_'))()
    for ob in list(bpy.context.scene.objects):
        if ob.type=='MESH':
            mod=ob.modifiers.new('Triangulate for export','TRIANGULATE')
    path=Path(path)
    bpy.ops.export_scene.gltf(filepath=str(path),export_format='GLB',export_apply=True,export_yup=True,
        export_tangents=True,export_cameras=False,export_lights=False,export_animations=False,
        export_image_format='AUTO',export_materials='EXPORT')
    quantize_uv(path)

if __name__=='__main__':
    aid,path=sys.argv[sys.argv.index('--')+1:];run(aid,path)
