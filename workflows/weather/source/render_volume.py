"""Open a VDB, build an editable Cycles scene and render the density field.
blender -b --factory-startup -P source/render_volume.py -- models/*.vdb
"""
import argparse
import math
from pathlib import Path
import sys

import bpy
import openvdb
from mathutils import Vector

ROOT = Path(__file__).resolve().parents[1]


def aim(obj, direction):
    obj.rotation_euler = Vector(direction).to_track_quat('-Z', 'Y').to_euler()


def build(path, args):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.engine = 'CYCLES'
    scene.cycles.samples = args.samples
    scene.cycles.use_denoising = True
    scene.cycles.max_bounces = 8
    scene.cycles.volume_bounces = 5
    scene.cycles.volume_step_rate = 0.75
    scene.cycles.volume_max_steps = 2048
    scene.render.resolution_x, scene.render.resolution_y = 1200, 800
    scene.render.resolution_percentage = args.percent
    scene.render.image_settings.file_format = 'WEBP'
    scene.render.image_settings.quality = 94
    scene.view_settings.view_transform = 'AgX'
    scene.render.film_transparent = False

    metadata = openvdb.readGridMetadata(str(path), 'density')
    low, high = [Vector(metadata.transform.indexToWorld(metadata.metadata[k]))
                 for k in ('file_bbox_min', 'file_bbox_max')]
    center = (low + high) * 0.5
    extent = high - low
    span = max(extent)
    radar = path.stem.startswith(('harvey', 'erie'))
    volume = bpy.data.volumes.new('density')
    volume.filepath = str(path)
    obj = bpy.data.objects.new(path.stem, volume)
    scene.collection.objects.link(obj)
    material = bpy.data.materials.new('Water droplets · volume scattering')
    material.use_nodes = True
    nodes = material.node_tree.nodes
    nodes.clear()
    output = nodes.new('ShaderNodeOutputMaterial')
    shader = nodes.new('ShaderNodeVolumePrincipled')
    shader.inputs['Density Attribute'].default_value = 'density'
    shader.inputs['Density'].default_value = (155 if radar else 375) / span
    shader.inputs['Anisotropy'].default_value = 0.28
    shader.inputs['Color'].default_value = (0.97, 0.986, 1.0, 1)
    material.node_tree.links.new(shader.outputs['Volume'], output.inputs['Volume'])
    volume.materials.append(material)

    world = bpy.data.worlds.new('Open sky')
    scene.world = world
    world.use_nodes = True
    wn = world.node_tree.nodes
    light = wn.get('Background') or wn.new('ShaderNodeBackground')
    light.inputs['Color'].default_value = (0.62, 0.77, 1, 1)
    light.inputs['Strength'].default_value = 0.33
    visible = wn.new('ShaderNodeBackground')
    visible.inputs['Strength'].default_value = 0.85
    gradient = wn.new('ShaderNodeValToRGB')
    ramp = gradient.color_ramp
    ramp.elements[0].position = 0.0
    ramp.elements[0].color = (0.14, 0.33, 0.58, 1)
    ramp.elements[1].position = 0.92
    ramp.elements[1].color = (0.015, 0.064, 0.19, 1)
    look = wn.new('ShaderNodeSeparateXYZ')
    coord = wn.new('ShaderNodeTexCoord')
    scale = wn.new('ShaderNodeMath')
    scale.operation = 'MULTIPLY_ADD'
    scale.inputs[1].default_value = -2.8
    scale.inputs[2].default_value = 0.5
    mix = wn.new('ShaderNodeMixShader')
    ray = wn.new('ShaderNodeLightPath')
    links = world.node_tree.links
    links.new(coord.outputs['Normal'], look.inputs[0])
    links.new(look.outputs['Z'], scale.inputs[0])
    links.new(scale.outputs[0], gradient.inputs[0])
    links.new(gradient.outputs[0], visible.inputs[0])
    links.new(ray.outputs['Is Camera Ray'], mix.inputs[0])
    links.new(light.outputs[0], mix.inputs[1])
    links.new(visible.outputs[0], mix.inputs[2])
    links.new(mix.outputs[0], wn.get('World Output').inputs[0])

    lamp = bpy.data.lights.new('Daylight', 'SUN')
    lamp.energy = 6.0
    lamp.angle = math.radians(3.0)
    lamp.color = (1.0, 0.945, 0.86)
    sun = bpy.data.objects.new(lamp.name, lamp)
    scene.collection.objects.link(sun)
    aim(sun, (-0.40, -0.72, -0.65))

    camera = bpy.data.cameras.new('Volume portrait')
    camera.lens = 64
    camera.clip_start = span / 2000
    camera.clip_end = span * 10
    eye = bpy.data.objects.new(camera.name, camera)
    direction = Vector((1.0, -0.29, 0.56 if radar else 0.12)).normalized()
    if args.angle:
        from mathutils import Matrix
        direction = Matrix.Rotation(math.radians(args.angle), 3, 'Z') @ direction
    eye.location = center + direction * span * (2.65 if radar else 2.03)
    aim(eye, -direction)
    scene.collection.objects.link(eye)
    scene.camera = eye
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)
    for screen in bpy.data.screens:
        for area in screen.areas:
            if area.type == 'VIEW_3D':
                area.spaces.active.region_3d.view_perspective = 'CAMERA'
                area.spaces.active.clip_end = span * 10
    edit = ROOT / 'editor' / (path.stem + '.blend')
    preview = ROOT / 'previews' / (path.stem + '.webp')
    if args.angle:
        preview = preview.with_stem(preview.stem + '-side')
    scene.render.filepath = str(preview)
    if not args.test and not args.angle:
        bpy.context.preferences.filepaths.save_version = 0
        volume.filepath = '//../models/' + path.name
        scene.render.filepath = '//../previews/' + preview.name
        bpy.ops.wm.save_as_mainfile(filepath=str(edit), compress=True, relative_remap=False)
    if args.metal:
        prefs = bpy.context.preferences.addons['cycles'].preferences
        prefs.compute_device_type = 'METAL'
        prefs.get_devices()
        for device in prefs.devices:
            device.use = device.type == 'METAL'
        scene.cycles.device = 'GPU'
    bpy.ops.render.render(write_still=True)
    print('RENDERED', preview, flush=True)


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('files', type=Path, nargs='+')
    parser.add_argument('--percent', type=int, default=100)
    parser.add_argument('--samples', type=int, default=48)
    parser.add_argument('--test', action='store_true', help='Render only, leave editor scene untouched.')
    parser.add_argument('--angle', type=float, default=0)
    parser.add_argument('--metal', action='store_true')
    args = parser.parse_args(sys.argv[sys.argv.index('--') + 1:])
    for file in args.files:
        build(file.resolve(), args)
