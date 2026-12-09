"""Blender background render from completed GLBs, with a procedural softbox studio."""
import argparse
import math
import sys
from pathlib import Path
import bpy
from mathutils import Vector

# Detail targets in normalized Blender bounding-box coordinates (side, front, up);
# the second tuple is the direction in the Blender studio (lateral, -front, up).
VIEWS={
 'sculling-awning':((.02,-.15,.47),(.93,.63,.54),.45),
 'pavilion-barge':((.06,.16,.58),(.96,-.63,.46),.44),
 'electric-runabout':((.02,.10,.62),(.79,.65,.94),.54),
 'canal-ferry':((.14,.26,.51),(.97,-.67,.46),.40),
 'festival-dragon':((.0,.395,.58),(.84,-.62,.39),.24),
 'racing-single':((.0,.0,.62),(.58,-.58,.99),.46),
 'lingyin-bus':((-.12,.28,.53),(-.95,-.74,.34),.41),
 'red-sharebike':((.0,.17,.59),(.97,-.61,.45),.60),
 'parcel-trike':((.02,-.36,.54),(.77,1,.34),.54),
 'xianghu-roadtrain':((.09,.19,.51),(.95,-.60,.37),.55)
}
def light(name,loc,target,power,size,size_y,color):
    data=bpy.data.lights.new(name,'AREA');data.energy=power;data.shape='RECTANGLE';data.size=size;data.size_y=size_y;data.color=color
    if hasattr(data,'normalize'):data.normalize=True
    obj=bpy.data.objects.new(name,data);bpy.context.scene.collection.objects.link(obj);obj.location=loc
    obj.rotation_euler=(target-obj.location).to_track_quat('-Z','Y').to_euler()
def render(path,out):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=str(path))
    objects=[o for o in bpy.context.scene.objects if o.type=='MESH']
    pts=[o.matrix_world@v.co for o in objects for v in o.data.vertices]
    lo=Vector([min(p[i] for p in pts) for i in range(3)]);hi=Vector([max(p[i] for p in pts) for i in range(3)])
    center=(lo+hi)*.5;size=hi-lo;scale=max(size)
    scene=bpy.context.scene;scene.render.engine='CYCLES';scene.cycles.samples=20;scene.cycles.use_denoising=True
    scene.cycles.transparent_max_bounces=8
    try:
        prefs=bpy.context.preferences.addons['cycles'].preferences
        for backend in ('METAL','OPTIX','HIP'):
            try:
                prefs.compute_device_type=backend;prefs.refresh_devices()
                gpu=[d for d in prefs.devices if d.type==backend]
                if gpu:
                    for d in prefs.devices:d.use=(d.type==backend)
                    scene.cycles.device='GPU';break
            except (TypeError,RuntimeError):pass
    except KeyError:pass
    scene.render.resolution_x=1200;scene.render.resolution_y=800;scene.render.resolution_percentage=100
    scene.render.image_settings.file_format='WEBP';scene.render.image_settings.quality=94
    scene.view_settings.view_transform='AgX';scene.view_settings.look='AgX - Medium High Contrast';scene.view_settings.exposure=-.83
    world=bpy.data.worlds.new('Neutral cyclorama');world.use_nodes=True;scene.world=world
    bg=world.node_tree.nodes.get('Background');bg.inputs['Color'].default_value=(.48,.52,.58,1);bg.inputs['Strength'].default_value=.37
    bpy.ops.mesh.primitive_plane_add(size=scale*180,location=(center.x,center.y,lo.z-.0008*scale))
    floor=bpy.context.object;mat=bpy.data.materials.new('Studio floor');mat.use_nodes=True
    shader=mat.node_tree.nodes.get('Principled BSDF');shader.inputs['Base Color'].default_value=(.12,.135,.15,1);shader.inputs['Roughness'].default_value=.82
    floor.data.materials.append(mat)
    def soft(name,vec,pow,w,h,col):
        light(name,center+Vector(vec)*scale,center,pow*.72*scale**2,w*scale,h*scale,col)
    soft('Long topbox',(-.7,-.6,1.7),220,1.9,.62,(1,.91,.80))
    soft('Cool fill',(1.3,-.4,.9),93,1.2,1.45,(.84,.91,1))
    soft('Back strip',(-.3,1.1,1.17),265,2.0,.32,(1,.97,.88))
    soft('Front strip',(.2,-1.4,.65),47,.3,1.0,(1,1,1))
    cam=bpy.data.cameras.new('Product lens');cam.lens=52;cam.sensor_fit='HORIZONTAL'
    camera=bpy.data.objects.new('Product view',cam);scene.collection.objects.link(camera);scene.camera=camera
    def setup(target,axis,custom_distance=None):
        axis=Vector(axis).normalized();camera.rotation_euler=(-axis).to_track_quat('-Z','Y').to_euler()
        inv=camera.rotation_euler.to_quaternion().inverted();tx=cam.sensor_width/(2*cam.lens);ty=tx*2/3
        if custom_distance is None:
            distance=max(v.z+1.12*max(abs(v.x)/tx,abs(v.y)/ty) for p in pts for v in [inv@(p-target)])
        else:distance=custom_distance/tx
        camera.location=target+axis*distance
    out.mkdir(parents=True,exist_ok=True)
    key=path.stem.removeprefix('vehicles-proc-hz-');pt,direction,frame=VIEWS[key]
    setup(center,(-1 if key=='lingyin-bus' else 1,-.69,.61 if key in ('racing-single','festival-dragon','sculling-awning','electric-runabout') else .42));scene.render.filepath=str(out/(path.stem+'.webp'));bpy.ops.render.render(write_still=True)
    target=Vector((center.x+pt[0]*size.x,center.y-pt[1]*size.y,lo.z+pt[2]*size.z))
    setup(target,direction,scale*frame*.55);scene.render.filepath=str(out/(path.stem+'-detail.webp'));bpy.ops.render.render(write_still=True)

if __name__=='__main__':
    args=argparse.ArgumentParser();args.add_argument('output',type=Path);args.add_argument('models',nargs='+',type=Path)
    opts=args.parse_args(sys.argv[sys.argv.index('--')+1:])
    for p in opts.models:render(p.resolve(),opts.output.resolve())
