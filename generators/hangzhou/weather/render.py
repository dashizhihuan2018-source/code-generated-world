"""Render final assets by importing their released GLB or VDB into fresh Cycles scenes."""
import argparse
import itertools
import math
from pathlib import Path
import sys
sys.dont_write_bytecode = True
import bpy
from mathutils import Vector
import openvdb
sys.path.insert(0,str(Path(__file__).resolve().parent))
from catalog import BY_ID, VOLUMES
from skies import PARAM

# Whole-object camera, detail focus and detail width. Cloud focus/width are
# normalized to half the original volume width; other values are in metres.
VIEWS={
 'river-fog':((.27,-1,.13),(.15,-.04,-.025),.88),
 'valley-cloud':((.48,-1,.82),(.19,.15,.023),1.0),
 'shower-cell':((.23,-1,.12),(.03,-.02,-.13),.96),
 'plum-paving':((.42,-1,.86),(-.042,-.014,.015),.35),
 'tile-drip':((.63,-1,.39),(-.003,-.149,.080),.156),
 'lotus-dew':((.26,-1,.88),(.009,-.004,.086),.091),
 'tea-frost':((.28,-1,.62),(.009,.008,.067),.074),
 'bamboo-snow':((.32,-1,.48),(.014,-.006,.16),.22),
 'gutter-hail':((.55,-1,.86),(-.035,-.04,.032),.17),
 'wire-glaze':((.40,-1,.17),(.129,-.003,.104),.220),
}
def sky(scene, cloudy, slug):
    world=bpy.data.worlds.new('Procedural daylight')
    scene.world=world
    world.use_nodes=True
    nodes=world.node_tree.nodes
    links=world.node_tree.links
    lamp=nodes.get('Background')
    lamp.inputs['Color'].default_value=(.57,.72,1,1) if cloudy else (.68,.80,.98,1)
    lamp.inputs['Strength'].default_value=.37 if cloudy else .39
    # A distinct reflection environment makes clear ice readable on every side.
    tex=nodes.new('ShaderNodeTexCoord')
    sep=nodes.new('ShaderNodeSeparateXYZ')
    links.new(tex.outputs['Normal'],sep.inputs[0])
    remap=nodes.new('ShaderNodeMath'); remap.operation='MULTIPLY_ADD'
    remap.inputs[1].default_value=-.86; remap.inputs[2].default_value=.51
    links.new(sep.outputs['Z'],remap.inputs[0])
    ramp=nodes.new('ShaderNodeValToRGB')
    stops=([(.0,(.10,.26,.46)),(.45,(.21,.40,.61)),(1,(.026,.095,.22))] if cloudy else
           [(.0,(.018,.031,.046)),(.46,(.083,.13,.16)),(1,(.030,.062,.095))])
    if slug=='valley-cloud':
        stops=[(.0,(.042,.13,.25)),(.45,(.089,.23,.41)),(1,(.016,.059,.16))]
    for i,(pos,col) in enumerate(stops):
        e=ramp.color_ramp.elements[i] if i<2 else ramp.color_ramp.elements.new(pos)
        e.position=pos;e.color=(*col,1)
    links.new(remap.outputs[0],ramp.inputs[0])
    bg=nodes.new('ShaderNodeBackground')
    links.new(ramp.outputs[0],bg.inputs[0])
    mix=nodes.new('ShaderNodeMixShader')
    paths=nodes.new('ShaderNodeLightPath')
    links.new(paths.outputs['Is Camera Ray'],mix.inputs[0])
    links.new(lamp.outputs[0],mix.inputs[1]);links.new(bg.outputs[0],mix.inputs[2])
    links.new(mix.outputs[0],nodes.get('World Output').inputs[0])


def lights(scene,center,span,cloudy,slug):
    if cloudy:
        light=bpy.data.lights.new('Low side sunlight','SUN')
        light.energy=4.15;light.angle=math.radians(2);light.color=(1,.94,.83)
        obj=bpy.data.objects.new('Sun',light);scene.collection.objects.link(obj)
        obj.rotation_euler=Vector((.72,.44,-.75)).to_track_quat('-Z','Y').to_euler()
        return
    for name,direction,energy,size,color in [
       ('Large window',(-.8,-.7,1.25),78,.88,(1,.95,.86)),
       ('Cold side strip',(1.1,.72,.66),106,.49,(.69,.87,1)),
       ('Lateral rim',(-.98,.8,.29),76,.33,(.93,.96,1))]:
        data=bpy.data.lights.new(name,'AREA'); data.shape='RECTANGLE'
        if slug in {'bamboo-snow','gutter-hail'}:
            if name=='Large window':
                direction=(-.59,-.98,.32)
                energy*=.63
            else:
                energy*=.19
        data.size=size*span;data.size_y=size*span*.48;data.energy=energy*span**2;data.color=color
        obj=bpy.data.objects.new(name,data);scene.collection.objects.link(obj)
        obj.location=center+Vector(direction)*span
        obj.rotation_euler=(center-obj.location).to_track_quat('-Z','Y').to_euler()


def load(asset_id,path):
    slug=BY_ID[asset_id][0]
    if slug not in VOLUMES:
        bpy.ops.import_scene.gltf(filepath=str(path))
        meshes=[o for o in bpy.context.scene.objects if o.type=='MESH']
        assert meshes and all(len(o.data.polygons) for o in meshes)
        return [o.matrix_world@Vector(c) for o in meshes for c in o.bound_box]
    grid=openvdb.read(str(path),'density')
    lo,hi=grid.evalActiveVoxelBoundingBox()
    assert min(grid.evalActiveVoxelDim())>15 and grid.activeVoxelCount()>100000
    corners=[Vector(grid.transform.indexToWorld(q)) for q in itertools.product(*zip(lo,hi))]
    data=bpy.data.volumes.new('Density'); data.filepath=str(path)
    obj=bpy.data.objects.new(slug,data);bpy.context.collection.objects.link(obj)
    mat=bpy.data.materials.new('Water droplets in air');mat.use_nodes=True
    nodes=mat.node_tree.nodes;nodes.clear()
    output=nodes.new('ShaderNodeOutputMaterial')
    shader=nodes.new('ShaderNodeVolumePrincipled')
    span=max((a-b).length for a in corners for b in corners)
    shader.inputs['Density Attribute'].default_value='density'
    shader.inputs['Density'].default_value={'river-fog':49,'valley-cloud':64,'shower-cell':63}[slug]/span
    shader.inputs['Color'].default_value=(.95,.97,1,1);shader.inputs['Anisotropy'].default_value=.27
    mat.node_tree.links.new(shader.outputs['Volume'],output.inputs['Volume'])
    data.materials.append(mat)
    return corners


def render(asset_id,model_path,directory,samples,percent,metal):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene=bpy.context.scene
    slug=BY_ID[asset_id][0];cloudy=slug in VOLUMES
    corners=load(asset_id,model_path)
    low,high=[Vector([op(v[k] for v in corners) for k in range(3)]) for op in (min,max)]
    center=(low+high)*.5; span=max(high-low)
    scene.render.engine='CYCLES';scene.cycles.samples=samples;scene.cycles.use_denoising=True
    scene.cycles.max_bounces=12;scene.cycles.transmission_bounces=9
    scene.cycles.volume_bounces=5;scene.cycles.volume_step_rate=.55;scene.cycles.volume_max_steps=3072
    if metal:
        prefs=bpy.context.preferences.addons['cycles'].preferences
        prefs.compute_device_type='METAL';prefs.get_devices()
        for device in prefs.devices: device.use=device.type=='METAL'
        scene.cycles.device='GPU'
    scene.render.resolution_x=1120;scene.render.resolution_y=800;scene.render.resolution_percentage=percent
    scene.render.image_settings.file_format='WEBP';scene.render.image_settings.quality=95
    scene.view_settings.view_transform='AgX'
    if slug in {'lotus-dew','tea-frost','tile-drip','plum-paving'}:
        scene.view_settings.exposure=-1.15
    sky(scene,cloudy,slug);lights(scene,center,span,cloudy,slug)
    if slug in {"river-fog","valley-cloud"}:
        from landscape import surroundings
        surroundings(slug)
    if slug in {'plum-paving','gutter-hail'}:
        # The stage is added only to this render scene after model reimport.
        bpy.ops.mesh.primitive_plane_add(size=span*50,location=(center.x,center.y,low.z-span*.005))
        floor=bpy.context.object
        mat=bpy.data.materials.new('Neutral reference surface');mat.use_nodes=True
        bs=mat.node_tree.nodes.get('Principled BSDF')
        bs.inputs['Base Color'].default_value=(.035,.062,.077,1);bs.inputs['Roughness'].default_value=.90
        bs.inputs['Specular IOR Level'].default_value=.12
        floor.data.materials.append(mat)
    data=bpy.data.cameras.new('Inspection camera');data.type='ORTHO';data.clip_start=span/9000;data.clip_end=span*30
    cam=bpy.data.objects.new('Inspection camera',data);bpy.context.collection.objects.link(cam);scene.camera=cam
    direction,focus,width=VIEWS[slug]
    if cloudy:
        dims,step,_=PARAM[slug];ratio=dims[0]*step/2
        focus=Vector(focus)*ratio; width*=ratio
    for close in (False,True):
        normal=Vector(direction)
        if close: normal+=Vector((-.16,.09,.09))
        normal.normalize()
        rotation=(-normal).to_track_quat('-Z','Y');cam.rotation_euler=rotation.to_euler()
        right=rotation@Vector((1,0,0));up=rotation@Vector((0,1,0))
        if close:
            target=Vector(focus);scale=width
        else:
            xs=[(v-center).dot(right) for v in corners];zs=[(v-center).dot(up) for v in corners]
            target=center+right*((min(xs)+max(xs))/2)+up*((min(zs)+max(zs))/2)
            scale=max(max(xs)-min(xs),(max(zs)-min(zs))*1.4)*1.12
        cam.location=target+normal*span*2.8;data.ortho_scale=scale
        path=directory/(asset_id+('-detail' if close else '')+'.webp')
        scene.render.filepath=str(path)
        bpy.ops.render.render(write_still=True)
        print('WROTE',path,flush=True)


if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('model',type=Path,nargs='+')
    p.add_argument('--output',type=Path,required=True)
    p.add_argument('--metal',action='store_true')
    p.add_argument('--samples',type=int,default=72)
    p.add_argument('--percent',type=int,default=100)
    a=p.parse_args(sys.argv[sys.argv.index('--')+1:])
    a.output.mkdir(exist_ok=True,parents=True)
    for path in a.model: render(path.stem,path.resolve(),a.output.resolve(),a.samples,a.percent,a.metal)
