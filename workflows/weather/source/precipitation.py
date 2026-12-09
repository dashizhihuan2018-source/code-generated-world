"""Blender 5.2: build two self-contained, metre-scale macro precipitation cells."""
import math
from pathlib import Path
import random

import bpy
from mathutils import Vector

ROOT = Path(__file__).resolve().parents[1]


def mesh(name, vertices, faces):
    data = bpy.data.meshes.new(name)
    data.from_pydata(vertices, [], faces)
    data.update()
    return data


def droplet(diameter):
    # Rotationally symmetric free-fall drop with a flattened underside.
    radius = diameter * 0.5
    flatten = max(0, diameter * 1000 - 1) * 0.086
    verts = [(0, 0, radius*(1-flatten*0.38))]
    faces = []
    count = 40
    for j in range(1, 24):
        a = math.pi*j/24
        c = math.cos(a)
        z = radius*c*(1-flatten*(0.38+0.6*max(0,-c)))
        r = radius*math.sin(a)*(1+flatten*0.24*(1-c*c))
        for i in range(count):
            phi = math.tau*i/count
            verts.append((r*math.cos(phi), r*math.sin(phi), z))
    bottom = len(verts)
    verts.append((0,0,-radius*(1-0.98*flatten)))
    for i in range(count):
        nxt = (i+1)%count
        faces.append((0,1+i,1+nxt))
        for j in range(22):
            a = 1+j*count
            faces.append((a+i,a+i+count,a+nxt+count,a+nxt))
        base = 1+22*count
        faces.append((base+nxt,base+i,bottom))
    data = mesh('Falling drop',verts,faces)
    for poly in data.polygons:
        poly.use_smooth = True
    return data


def dendrite(seed):
    rng = random.Random(seed)
    vertices, faces = [],[]
    def prism(a,b,width,depth):
        # Faceted splinter with a central ridge and a tapered terminal prism.
        delta = b-a
        direction = delta.normalized()
        cross = Vector((-direction.y,direction.x,0)).normalized()
        vertical = direction.cross(cross).normalized()
        start = len(vertices)
        for t,factor in [(0,0.64),(0.09,1),(0.67,0.75),(0.95,0.28),(1,0.035)]:
            mid = a+delta*t
            for j in range(6):
                phi = math.tau*j/6
                vertices.append(tuple(mid + cross*(width*factor*math.cos(phi)) + vertical*(depth*factor*math.sin(phi))))
        faces.append(tuple(start+j for j in reversed(range(6))))
        for ring in range(4):
            p = start + ring*6
            for j in range(6):
                k = (j+1)%6
                faces.append((p+j,p+k,p+6+k,p+6+j))
        faces.append(tuple(start+24+j for j in range(6)))
    core=0.00021
    for z in (-0.000038,0.000038):
        for j in range(6):
            vertices.append((core*math.cos(math.tau*j/6),core*math.sin(math.tau*j/6),z))
    faces.extend([tuple(reversed(range(6))),tuple(range(6,12))])
    for j in range(6):
        k=(j+1)%6
        faces.append((j,k,k+6,j+6))
    radius = 0.0019
    density = 7 + seed%4
    for k in range(6):
        angle = math.tau*k/6
        axis = Vector((math.cos(angle),math.sin(angle),0))
        reach = radius*rng.uniform(0.92,1.08)
        prism(axis*0.00010,axis*reach,0.000085,0.000045)
        for j in range(density):
            u = (j+1)/(density+1)
            base = axis*(reach*u)
            for sign in (-1,1):
                a = angle+sign*math.pi/3
                side = Vector((math.cos(a),math.sin(a),rng.uniform(-0.032,0.032)))
                length = reach*(0.29+0.20*math.sin(math.pi*u))*(1-0.75*u)*rng.uniform(0.83,1.11)
                prism(base,base+side*length,0.000055*(1-0.55*u),0.000026)
                for f in (0.39,0.67):
                    shoot = base+side*length*f
                    prism(shoot,shoot+axis*length*(1-f)*0.62,0.000022,0.000017)
    return mesh('Branched crystal',vertices,faces)


def make(snow):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.unit_settings.system='METRIC'
    slug='dendrite-flurry' if snow else 'freefall-raindrops'
    rng=random.Random(2709 if snow else 762)
    material=bpy.data.materials.new('Ice' if snow else 'Water')
    material.use_nodes=True
    p=material.node_tree.nodes.get('Principled BSDF')
    p.inputs['Base Color'].default_value=(0.89,0.96,1,1) if snow else (0.99,0.998,1,1)
    p.inputs['Transmission Weight'].default_value=0.64 if snow else 1
    p.inputs['IOR'].default_value=1.31 if snow else 1.333
    p.inputs['Roughness'].default_value=0.17 if snow else 0.025
    shapes = [dendrite(i) for i in range(5)] if snow else [droplet(d/1000) for d in (1.0,1.55,2.1,2.8,3.6,4.4)]
    for shape in shapes:
        shape.materials.append(material)
    cell = bpy.data.collections.new('Precipitation')
    scene.collection.children.link(cell)
    for i in range(84 if snow else 100):
        # A specimen close-up; the population is chosen for readability.
        idx = rng.randrange(len(shapes))
        obj = bpy.data.objects.new(('Ice crystal' if snow else 'Water drop')+' %03d'%i,shapes[idx])
        cell.objects.link(obj)
        obj.location=(rng.uniform(-0.038,0.038),rng.uniform(-0.030,0.045),rng.uniform(-0.026,0.026))
        if i == 0:
            obj.location=(0,-0.016,0)
            obj.data=shapes[-1]
        if snow:
            obj.rotation_euler=(rng.uniform(0.45,1.65),rng.uniform(-0.8,0.8),rng.uniform(-2.3,2.3))
            if i == 0:
                obj.rotation_euler=(1.27,-0.13,0.04)
            obj.scale=(rng.uniform(0.48,1.05),)*3

    bpy.ops.object.select_all(action='DESELECT')
    for obj in cell.objects:
        obj.select_set(True)
    bpy.ops.export_scene.gltf(filepath=str(ROOT/'models'/(slug+'.glb')),export_format='GLB',
                              use_selection=True, export_yup=True, export_animations=False)
    scene.render.engine='CYCLES'
    scene.cycles.samples=80
    scene.cycles.use_denoising=True
    scene.cycles.max_bounces=12
    scene.cycles.transmission_bounces=8
    scene.render.resolution_x,scene.render.resolution_y=1200,800
    scene.render.resolution_percentage=100
    scene.render.image_settings.file_format='WEBP'
    scene.render.image_settings.quality=95
    world=bpy.data.worlds.new('Distant overcast light')
    scene.world=world
    world.use_nodes=True
    nodes=world.node_tree.nodes
    links=world.node_tree.links
    coord=nodes.new('ShaderNodeTexCoord')
    noise=nodes.new('ShaderNodeTexNoise')
    noise.inputs['Scale'].default_value=4.3
    noise.inputs['Detail'].default_value=1.0
    colors=nodes.new('ShaderNodeValToRGB')
    ramp=colors.color_ramp
    ramp.elements[0].position=0.25
    ramp.elements[0].color=(0.015,0.025,0.035,1)
    ramp.elements[1].position=0.78
    ramp.elements[1].color=(0.26,0.38,0.40,1) if not snow else (0.15,0.25,0.38,1)
    links.new(coord.outputs['Normal'],noise.inputs[0])
    links.new(noise.outputs['Fac'],colors.inputs[0])
    links.new(colors.outputs[0],nodes.get('Background').inputs['Color'])
    # Rectangular area lights provide highlights on the curved refracting surfaces.
    for pos,power,size,color in [((-0.055,-0.014,0.070),0.29,0.048,(1,.94,.84)),
                                  ((0.043,0.025,0.021),0.21,0.034,(.78,.91,1))]:
        light=bpy.data.lights.new('Sky reflection','AREA')
        light.shape='RECTANGLE'
        light.size=size
        light.size_y=size*0.44
        light.energy=power
        light.color=color
        obj=bpy.data.objects.new(light.name,light)
        scene.collection.objects.link(obj)
        obj.location=pos
        obj.rotation_euler=(-Vector(pos)).to_track_quat('-Z','Y').to_euler()
    camera=bpy.data.cameras.new('Macro')
    camera.lens=68
    camera.clip_start=0.0001
    camera.clip_end=2
    eye=bpy.data.objects.new('Macro',camera)
    scene.collection.objects.link(eye)
    eye.location=(0,-0.099,0.004)
    focus=Vector((0,-0.016,0))
    eye.rotation_euler=(focus-eye.location).to_track_quat('-Z','Y').to_euler()
    camera.dof.use_dof=True
    camera.dof.focus_distance=(eye.location-focus).length
    camera.dof.aperture_fstop=12 if snow else 9
    scene.camera=eye
    for screen in bpy.data.screens:
        for area in screen.areas:
            if area.type=='VIEW_3D':
                space=area.spaces.active
                space.clip_start=0.0001
                space.region_3d.view_perspective='CAMERA'
    scene.render.filepath='//../previews/'+slug+'.webp'
    bpy.context.preferences.filepaths.save_version=0
    bpy.ops.wm.save_as_mainfile(filepath=str(ROOT/'editor'/(slug+'.blend')),compress=True,relative_remap=False)
    prefs=bpy.context.preferences.addons['cycles'].preferences
    if sys.platform == 'darwin' and 'METAL' in {i[0] for i in prefs.get_device_types(bpy.context)}:
        prefs.compute_device_type='METAL'
        prefs.get_devices()
        for device in prefs.devices:
            device.use=device.type=='METAL'
        scene.cycles.device='GPU'
    bpy.ops.render.render(write_still=True)

import sys
make(False)
make(True)
