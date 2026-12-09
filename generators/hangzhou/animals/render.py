"""Render the exported GLB itself in a neutral softbox studio. Run inside Blender."""
import json
from pathlib import Path
import struct
import sys

import bpy
import numpy as np
from mathutils import Vector

HERE=Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from animals import DATA, PREFIX


def light(name,position,center,size,power,color):
    data=bpy.data.lights.new(name,'AREA');data.energy=power;data.shape='DISK';data.size=size;data.color=color
    obj=bpy.data.objects.new(name,data);bpy.context.collection.objects.link(obj);obj.location=position
    obj.rotation_euler=(center-obj.location).to_track_quat('-Z','Y').to_euler()


def render(slug):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    asset_id=PREFIX+slug
    root=HERE.parent;path=root/'models'/(asset_id+'.glb')
    with path.open('rb') as f:
        header=f.read(20);j=json.loads(f.read(struct.unpack_from('<I',header,12)[0]))
    length=DATA[slug][2]
    direction,macro,framing=DATA[slug][-3:]
    target=Vector(j['asset']['extras']['detailTargetZUp'])
    bpy.ops.import_scene.gltf(filepath=str(path))
    vertices=[]
    for o in bpy.context.scene.objects:
        if o.type!='MESH': continue
        v=np.empty(len(o.data.vertices)*3,dtype=np.float32);o.data.vertices.foreach_get('co',v)
        transform=np.array(o.matrix_world);world=v.reshape(-1,3)@transform[:3,:3].T+transform[:3,3]
        vertices.append(world)
    points=np.concatenate(vertices);center=Vector((points.min(0)+points.max(0))*.5)
    scene=bpy.context.scene;scene.render.engine='CYCLES'
    if '--metal' in sys.argv:
        prefs=bpy.context.preferences.addons['cycles'].preferences
        prefs.compute_device_type='METAL'
        prefs.refresh_devices()
        devices=[d for d in prefs.devices if d.type=='METAL']
        if not devices:
            raise RuntimeError("No Metal device found for Cycles")
        for device in prefs.devices:
            device.use=device.type=='METAL'
        scene.cycles.device='GPU'
    scene.cycles.samples=24;scene.cycles.use_denoising=True
    scene.cycles.max_bounces=5;scene.cycles.transparent_max_bounces=5
    if '--quick' in sys.argv:
        scene.cycles.samples=4
    scene.world=bpy.data.worlds.new('Warm grey studio');scene.world.use_nodes=True
    bg=scene.world.node_tree.nodes.get('Background');bg.inputs[0].default_value=(.60,.64,.68,1);bg.inputs[1].default_value=.44
    scene.view_settings.view_transform='AgX'
    scene.view_settings.look='AgX - Medium High Contrast'
    # Broad reflection sources reveal variations in wet skin, horn and shell.
    for pos,size,power,color in [((1.6,-2.0,3),2.0,158,(1,.90,.79)),((-2,.8,2.1),1.55,116,(.78,.89,1)),((0,2.4,1.1),1.25,51,(1,.91,.78))]:
        light('Softbox',center+Vector(pos)*length,center,size*length,power*length*length,color)
    bpy.ops.mesh.primitive_plane_add(size=length*180,location=(0,0,-.0008*length))
    plane=bpy.context.object;mat=bpy.data.materials.new('Matte neutral backdrop');mat.diffuse_color=(.255,.27,.24,1);mat.use_nodes=True
    bs=mat.node_tree.nodes.get('Principled BSDF');bs.inputs['Base Color'].default_value=(.255,.27,.24,1);bs.inputs['Roughness'].default_value=.89
    plane.data.materials.append(mat)
    bpy.ops.object.camera_add();cam=bpy.context.object;scene.camera=cam;cam.data.type='ORTHO';cam.data.clip_start=length*.0002;cam.data.clip_end=length*200
    scene.render.resolution_x=1100;scene.render.resolution_y=830
    scene.render.resolution_percentage=55 if '--quick' in sys.argv else 100
    scene.render.image_settings.file_format='WEBP';scene.render.image_settings.quality=95
    previews=root/'previews';previews.mkdir(exist_ok=True)
    views=[('.webp',direction,center,None),('-detail.webp',macro,target,length*framing)]
    for suffix,vec,focus,width in views:
        axis=Vector(vec).normalized();loc=focus.copy()
        rot=(-axis).to_track_quat('-Z','Y')
        if width is None:
            right=np.array(rot@Vector((1,0,0)));up=np.array(rot@Vector((0,1,0)))
            xs=points@right;ys=points@up
            width=max(np.ptp(xs),np.ptp(ys)*1100/830)*1.13
            loc+=Vector(right)*((xs.min()+xs.max())/2-np.dot(loc,right))
            loc+=Vector(up)*((ys.min()+ys.max())/2-np.dot(loc,up))
        cam.location=loc+axis*length*4;cam.rotation_euler=rot.to_euler();cam.data.ortho_scale=width
        scene.render.filepath=str(previews/(asset_id+suffix))
        bpy.ops.render.render(write_still=True)


if __name__=='__main__':
    args=[a for a in sys.argv[sys.argv.index('--')+1:] if not a.startswith('--')]
    for slug in args or list(DATA):render(slug.removeprefix(PREFIX))
