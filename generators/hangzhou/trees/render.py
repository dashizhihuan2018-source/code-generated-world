"""Render the actual exported GLBs in Blender. Invoke with blender -b --python render.py -- file.glb output-directory."""
from pathlib import Path
import math
import struct
import sys
import json

import bpy
from mathutils import Vector


def look_at(obj, target):
    obj.rotation_euler = (Vector(target) - obj.location).to_track_quat('-Z', 'Y').to_euler()


def render(model, output):
    with model.open('rb') as stream:
        header = stream.read(20)
        metadata = json.loads(stream.read(struct.unpack_from('<I', header, 12)[0]))
    extra = metadata['nodes'][0]['extras']
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=str(model))
    scene = bpy.context.scene
    corners = [obj.matrix_world @ Vector(point) for obj in scene.objects
               if obj.type == 'MESH' for point in obj.bound_box]
    low, high = Vector(map(min, zip(*corners))), Vector(map(max, zip(*corners)))
    center = (low + high) / 2
    full_views={'peach':(.80,.60,.14),'plum':(.54,.83,.12),'willow':(.29,.95,.11),
                'sweetgum':(.71,.70,.17),'camphor':(.74,.67,.19),'cherry':(.81,.58,.16)}
    species=model.stem.removeprefix('trees-proc-hz-')
    camera_direction=Vector(full_views.get(species,(.62,.79,.14))).normalized()
    bpy.ops.object.camera_add()
    cam = bpy.context.object
    scene.camera = cam
    cam.data.type = 'ORTHO'
    cam.data.clip_end = 1000
    cam.location = center + camera_direction * 28
    look_at(cam, center)
    rot = cam.rotation_euler.to_matrix().inverted()
    offsets = [rot @ (c - center) for c in corners]
    # Use the projected surface instead of the empty corners of a wide crown's AABB.
    import numpy as np
    screen=[]
    for obj in scene.objects:
        if obj.type!='MESH':continue
        coords=np.empty(len(obj.data.vertices)*3,dtype=np.float32)
        obj.data.vertices.foreach_get('co',coords)
        coords=coords.reshape(-1,3)
        matrix=np.asarray(obj.matrix_world)
        world=coords@matrix[:3,:3].T+matrix[:3,3]
        uv=(world-np.asarray(center))@np.asarray(rot).T
        screen.append((uv.min(axis=0),uv.max(axis=0)))
    lower=np.min([r[0] for r in screen],axis=0)
    upper=np.max([r[1] for r in screen],axis=0)
    mid=(upper+lower)*.5
    center+=rot.inverted()@Vector((float(mid[0]),float(mid[1]),0))
    cam.location=center+camera_direction*28
    look_at(cam,center)
    span=max(upper[0]-lower[0],upper[1]-lower[1])
    cam.data.ortho_scale = span * 1.07
    bpy.ops.mesh.primitive_plane_add(size=1500, location=(0,0,-.002))
    ground = bpy.data.materials.new('Matte light limestone')
    ground.diffuse_color = (.40,.41,.355,1)
    bpy.context.object.data.materials.append(ground)
    sky = bpy.data.worlds.new('Daylight')
    sky.use_nodes = True
    bg = sky.node_tree.nodes['Background']
    bg.inputs[0].default_value=(.79,.88,1,1)
    bg.inputs[1].default_value=.64
    scene.world=sky
    bpy.ops.object.light_add(type='SUN',location=(7,3,9))
    sun=bpy.context.object
    look_at(sun,(0,0,0))
    sun.data.energy=3.4
    sun.data.color=(1,.926,.81)
    sun.data.angle=math.radians(13)
    scene.render.engine='CYCLES'
    scene.cycles.samples=8
    scene.cycles.use_denoising=True
    scene.render.resolution_percentage=100
    scene.render.image_settings.file_format='WEBP'
    scene.render.image_settings.quality=94
    output.mkdir(parents=True,exist_ok=True)
    scene.render.resolution_x=1000
    scene.render.resolution_y=1000
    scene.render.filepath=str(output/(model.stem+'.webp'))
    bpy.ops.render.render(write_still=True)
    x,y,z=extra['focus']
    focus=Vector((x,-z,y))
    if species in ('sweetgum','ginkgo','tallow'):
        # Side-back daylight shows the warm transmitted colour at thin leaf folds.
        sun.location=(-5,-3,7)
        look_at(sun,(0,0,0))
        bg.inputs[1].default_value=.76
    cam.data.type='PERSP' 
    cam.data.lens=52
    distance=extra['detailSpan']*cam.data.lens/36*1.18
    cam.location=focus+Vector((.62,.79,.18)).normalized()*distance
    cam.data.dof.use_dof=True
    cam.data.dof.focus_distance=distance
    cam.data.dof.aperture_fstop=18 if species in ('sweetgum','ginkgo','tallow') else 16
    look_at(cam,focus)
    cam.data.ortho_scale=extra['detailSpan']
    scene.render.resolution_x=1080
    scene.render.resolution_y=810
    scene.cycles.samples=12
    scene.render.filepath=str(output/(model.stem+'-detail.webp'))
    bpy.ops.render.render(write_still=True)


args=sys.argv[sys.argv.index('--')+1:]
for filename in args[:-1]:
    render(Path(filename).resolve(),Path(args[-1]).resolve())
