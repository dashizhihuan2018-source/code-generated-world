"""Run in Blender 4.2+ with -- <extracted OBJ> <JPEG diffuse atlas> <output GLB> [yaw degrees]."""
import math
import sys
from pathlib import Path
import bpy
from mathutils import Matrix, Vector

args = sys.argv[sys.argv.index("--") + 1:]
obj_path, atlas_path, glb_path = map(Path, args[:3])
yaw = math.radians(float(args[3])) if len(args) > 3 else math.pi
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.wm.obj_import(filepath=str(obj_path.resolve()), forward_axis="Y", up_axis="Z")
meshes = [obj for obj in bpy.context.scene.objects if obj.type == "MESH"]
corners = [obj.matrix_world @ Vector(corner) for obj in meshes for corner in obj.bound_box]
low = [min(v[i] for v in corners) for i in range(3)]
high = [max(v[i] for v in corners) for i in range(3)]
offset = Vector((-(low[0]+high[0])/2, -(low[1]+high[1])/2, -low[2]))
material = bpy.data.materials.new("Scanned clothing and skin")
material.use_nodes = True
bsdf = material.node_tree.nodes.get("Principled BSDF")
bsdf.inputs["Roughness"].default_value = 0.86
texture = material.node_tree.nodes.new("ShaderNodeTexImage")
texture.image = bpy.data.images.load(str(atlas_path.resolve()))
material.node_tree.links.new(texture.outputs["Color"], bsdf.inputs["Base Color"])
for mesh in meshes:
    mesh.data.transform(Matrix.Rotation(yaw,4,"Z") @ Matrix.Translation(offset) @ mesh.matrix_world)
    mesh.matrix_world = Matrix.Identity(4)
    mesh.name = obj_path.stem
    mesh.data.materials.clear()
    mesh.data.materials.append(material)
    for polygon in mesh.data.polygons:
        polygon.material_index = 0
        polygon.use_smooth = True
    for attribute in list(mesh.data.color_attributes):
        mesh.data.color_attributes.remove(attribute)
bpy.ops.export_scene.gltf(filepath=str(glb_path.resolve()), export_format="GLB",
                          export_yup=True, export_image_format="AUTO", export_animations=False,
                          export_copyright="Digital Reality Lab, HSRD-100 (2025), CC BY 4.0")
