"""Blender background runner: render the final GLB twice, in a fresh scene."""
import sys,math
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
import bpy
from mathutils import Vector
from catalogue import SPECS

def track(ob,p):ob.rotation_euler=(Vector(p)-ob.location).to_track_quat('-Z','Y').to_euler()

def render(path,directory):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=str(path))
    slug=path.stem.removeprefix('props-proc-hz-');meta=SPECS[slug]
    scene=bpy.context.scene
    scene.render.engine='CYCLES';scene.cycles.samples=12;scene.cycles.use_denoising=True
    scene.cycles.max_bounces=5
    scene.view_settings.look='AgX - Medium High Contrast'
    scene.view_settings.exposure=-.72
    scene.render.resolution_x=880;scene.render.resolution_y=880;scene.render.resolution_percentage=100
    scene.render.image_settings.file_format='WEBP';scene.render.image_settings.quality=93
    scene.world=bpy.data.worlds.new('Studio');scene.world.use_nodes=True
    scene.world.node_tree.nodes['Background'].inputs[0].default_value=(.49,.54,.58,1)
    scene.world.node_tree.nodes['Background'].inputs[1].default_value=.38
    points=[o.matrix_world@Vector(v) for o in scene.objects if o.type=='MESH' for v in o.bound_box]
    lo=Vector([min(p[i] for p in points) for i in range(3)]);hi=Vector([max(p[i] for p in points) for i in range(3)])
    center=(lo+hi)/2;size=(hi-lo).length
    bpy.ops.mesh.primitive_plane_add(size=size*200,location=(0,0,lo.z-.001*size))
    floor=bpy.context.object;mat=bpy.data.materials.new('Warm-grey studio floor');mat.diffuse_color=(.40,.405,.385,1);floor.data.materials.append(mat)
    for name,direction,power,diameter,color in [('Window',(-2,-3,4),515,2.65,(1,.90,.80)),('Back softbox',(2,1,3),430,2.1,(.79,.90,1)),('Fill',(2,-3,.9),132,2.6,(1,.97,.9))]:
        lamp=bpy.data.lights.new(name,'AREA');lamp.energy=power*size**2;lamp.shape='DISK';lamp.size=diameter*size;lamp.color=color
        ob=bpy.data.objects.new(name,lamp);scene.collection.objects.link(ob);ob.location=center+Vector(direction)*size;track(ob,center)
    cam=bpy.data.cameras.new('Camera');eye=bpy.data.objects.new('Camera',cam);scene.collection.objects.link(eye);scene.camera=eye;cam.type='ORTHO';cam.clip_end=1000
    direction=Vector(meta[7]).normalized()
    def shoot(focus,scale,filename,view=direction,distance=3):
        eye.location=focus+view*size*distance;track(eye,focus);cam.ortho_scale=scale
        scene.render.filepath=str(directory/filename);bpy.ops.render.render(write_still=True)
    # Fit the projected world bounding corners to this camera, avoiding clipped handles and awnings.
    rot=(-direction).to_track_quat('-Z','Y');loc=[rot.inverted()@(p-center) for p in points]
    dims=[max(p[i] for p in loc)-min(p[i] for p in loc) for i in (0,1)]
    mid=[(max(p[i] for p in loc)+min(p[i] for p in loc))/2 for i in (0,1)]
    shoot(center+rot@Vector((*mid,0)),max(dims)*1.12,path.stem+'.webp')
    shoot(Vector(meta[8]),meta[9],path.stem+'-detail.webp')

if __name__=='__main__':
    a=sys.argv[sys.argv.index('--')+1:];render(Path(a[0]),Path(a[1]))
