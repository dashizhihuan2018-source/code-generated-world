"""Build an original caged dock lamp. Blender 5.x: blender -b -P generate.py -- 42 output.glb"""
import bpy
import math
import os
import sys
import tempfile
from pathlib import Path

import numpy as np
from mathutils import Vector

args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
seed = int(args[0]) if args else 42
out = Path(args[1] if len(args) > 1 else "harbor-light.glb").resolve()
out.parent.mkdir(parents=True, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
TAU = math.tau
rng = np.random.default_rng(seed)


def material(name, color, metal, rough):
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*color, 1)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    for key, value in [("Base Color", (*color, 1)), ("Metallic", metal), ("Roughness", rough)]:
        bsdf.inputs[key].default_value = value
    return mat


def noise_field(n, frequency):
    # Periodic bicubic-style smoothly interpolated value noise in UV space.
    points = rng.uniform(0, 1, (frequency, frequency))
    t = np.arange(n) * frequency / n
    lo = t.astype(int)
    hi = (lo + 1) % frequency
    frac = t - lo
    w = frac * frac * (3 - 2 * frac)
    h = points[:, lo] * (1-w) + points[:, hi] * w
    return h[lo, :] * (1-w[:, None]) + h[hi, :] * w[:, None]


def image_texture(mat, name, rgb, target, linear=False):
    n = rgb.shape[0]
    img = bpy.data.images.new(name, width=n, height=n, alpha=False)
    img.colorspace_settings.name = "Non-Color" if linear else "sRGB"
    pixels = np.ones((n,n,4), dtype=np.float32)
    pixels[:,:,:3] = np.clip(rgb, 0, 1)
    img.pixels.foreach_set(pixels.ravel())
    img.filepath_raw = os.path.join(tempfile.gettempdir(), name + ".png")
    img.file_format = "PNG"
    img.pack()
    node = mat.node_tree.nodes.new("ShaderNodeTexImage")
    node.image = img
    mat.node_tree.links.new(node.outputs["Color"], target)


bronze = material("Weathered marine bronze", (0.21,0.13,0.055), 0.76, 0.37)
brass = material("Machined brass contact edges", (0.51,0.31,0.105), 0.78, 0.29)
dark = material("Black vulcanized gasket", (0.018,0.022,0.023), 0.02, 0.69)
steel = material("Darkened stainless screw", (0.28,0.3,0.28), 0.87, 0.38)
amber = material("Amber pressed optical glass", (0.94,0.80,0.48), 0.0, 0.085)
lens = amber.node_tree.nodes.get("Principled BSDF")
lens.inputs["Transmission Weight"].default_value = 0.93
lens.inputs["IOR"].default_value = 1.52
lens.inputs["Coat Weight"].default_value = 0.4
bulb = material("Incandescent filament", (1.0,0.64,0.19), 0.0, 0.28)
lamp_shader = bulb.node_tree.nodes.get("Principled BSDF")
lamp_shader.inputs["Emission Color"].default_value = (1,0.36,0.08,1)
lamp_shader.inputs["Emission Strength"].default_value = 3.2
n = 1024
coarse = noise_field(n,7) * 0.53 + noise_field(n,23)*0.32 + noise_field(n,91)*0.15
fine = noise_field(n,156) * 0.56 + rng.random((n,n)) * 0.44
patina = np.clip((coarse + fine*0.075 - 0.525) * 3.9, 0, 1)[:,:,None]
base = np.array([0.48,0.34,0.195]) * (0.79 + coarse[:,:,None]*0.31)
verdigris = np.array([0.225,0.325,0.261])
rgb = base*(1-patina) + verdigris*patina + (fine[:,:,None] - 0.5)*0.07
bsdf = bronze.node_tree.nodes.get("Principled BSDF")
image_texture(bronze,"harbor_alloy_color",rgb,bsdf.inputs["Base Color"])
roughness = 0.32 + patina[:,:,0]*0.36 + fine*0.13
image_texture(bronze,"harbor_alloy_rough",np.repeat(roughness[:,:,None],3,axis=2),bsdf.inputs["Roughness"],True)
dx = (np.roll(fine,-1,axis=1)-np.roll(fine,1,axis=1))*0.24
dy = (np.roll(fine,-1,axis=0)-np.roll(fine,1,axis=0))*0.24
normals=np.stack((-dx,-dy,np.ones_like(dx)),axis=2)
normals=normals/np.linalg.norm(normals,axis=2,keepdims=True)*0.5+0.5
normal_node=bronze.node_tree.nodes.new("ShaderNodeNormalMap")
image_texture(bronze,"harbor_alloy_normal",normals,normal_node.inputs["Color"],True)
bronze.node_tree.links.new(normal_node.outputs["Normal"],bsdf.inputs["Normal"])


def turned(name, profile, mat, segments=192):
    verts=[]; faces=[]
    for radius,z in profile:
        for k in range(segments):
            a=k*TAU/segments
            verts.append((max(1e-6,radius)*math.cos(a),max(1e-6,radius)*math.sin(a),z))
    for j in range(len(profile)-1):
        for k in range(segments):
            q=(k+1)%segments
            faces.append((j*segments+k,j*segments+q,(j+1)*segments+q,(j+1)*segments+k))
    mesh=bpy.data.meshes.new(name)
    mesh.from_pydata(verts,[],faces)
    uv=mesh.uv_layers.new(name="Circumference")
    for i,poly in enumerate(mesh.polygons):
        j,k=divmod(i,segments)
        for l,(u,v) in zip(poly.loop_indices,[(k,j),(k+1,j),(k+1,j+1),(k,j+1)]):
            uv.data[l].uv=(u/segments,v/(len(profile)-1))
        poly.use_smooth=True
    ob=bpy.data.objects.new(name,mesh)
    bpy.context.collection.objects.link(ob);ob.data.materials.append(mat)
    return ob


def rod(name, coords, radius, mat):
    curve=bpy.data.curves.new(name,"CURVE")
    curve.dimensions="3D";curve.resolution_u=12;curve.bevel_depth=radius;curve.bevel_resolution=4
    spline=curve.splines.new("BEZIER");spline.bezier_points.add(len(coords)-1)
    for point,co in zip(spline.bezier_points,coords):
        point.co=co;point.handle_left_type=point.handle_right_type="AUTO"
    obj=bpy.data.objects.new(name,curve);bpy.context.collection.objects.link(obj);obj.data.materials.append(mat)
    bpy.context.view_layer.objects.active=obj;obj.select_set(True);bpy.ops.object.convert(target="MESH");obj.select_set(False)
    return obj


def torus(name,r,t,z,mat):
    bpy.ops.mesh.primitive_torus_add(major_segments=192,minor_segments=12,major_radius=r,minor_radius=t,location=(0,0,z))
    ob=bpy.context.object;ob.name=name;ob.data.materials.append(mat)
    for p in ob.data.polygons:p.use_smooth=True
    ob.select_set(False)
    return ob


turned("Mounting foot and stepped lamp base",[(0,0),(.154,0),(.160,.004),(.161,.014),(.156,.021),(.134,.024),(.129,.03),(.129,.046),(.125,.054),(.107,.061),(.098,.077),(.099,.105),(.113,.112),(.117,.123),(.116,.139),(.108,.147),(.081,.148),(0,.148)],bronze)
for z,r in [(.024,.137),(.052,.125),(.115,.112),(.138,.113)]:torus("Turned base bead",r,.0027,z,brass)
torus("Lower weather seal",.101,.0046,.147,dark)
profile=[(.086,.148),(.092,.151),(.093,.155)]
for k in range(13):
    z=.157+k*.0125
    profile.extend([(.091,z),(.097,z+.003),(.0973,z+.005),(.091,z+.011)])
profile += [(.092,.323),(.089,.328),(.085,.327),(.085,.15)]
turned("Thirteen prism rings around the Fresnel lens",profile,amber,256)
porcelain = material("Ivory ceramic insulator",(0.65,0.61,0.49),0.0,0.31)
turned("Ceramic lamp holder",[(0,.151),(.031,.151),(.032,.156),(.032,.17),(.027,.175),(.024,.178),(.023,.19),(0,.19)],porcelain)
for j in range(4):
    torus("Brass socket screw thread",.022-.0005*j,.002,.181+.004*j,brass)
# Two support wires carry a visible wound filament; its middle dips under gravity.
for side in (-1,1):
    rod("Nickel filament support",[(side*.009,0,.187),(side*.014,0,.209),(side*.025,0,.25)],.0018,steel)
points=[]
for j in range(161):
    u=j/160
    phase=u*TAU*16
    points.append((-.025+.05*u,math.sin(phase)*.0026,.25-.009*math.sin(math.pi*u)+.0026*math.cos(phase)))
rod("Wound hot tungsten coil",points,.00085,bulb)
for k in range(10):
    a=k*TAU/10
    rod("Socket knurled edge",[(.025*math.cos(a),.025*math.sin(a),.174),(.025*math.cos(a+.09),.025*math.sin(a+.09),.18)],.0012,brass)
for idx in range(8):
    a=idx*TAU/8
    path=[(r*math.cos(a),r*math.sin(a),z) for r,z in [(.11,.124),(.118,.144),(.115,.235),(.111,.317),(.104,.33)]]
    rod("Cast guard rib %02d"%idx,path,.0052,bronze)
for z,r in [(.174,.1155),(.287,.1134)]:torus("Guard hoop",r,.0034,z,brass)
turned("Spun storm hood",[(0,.323),(.108,.323),(.124,.326),(.128,.331),(.127,.337),(.12,.341),(.108,.343),(.092,.356),(.075,.37),(.057,.38),(.041,.383),(.039,.394),(.035,.397),(0,.397)],bronze)
torus("Rolled hood lip",.125,.003,.334,brass)
for a in np.linspace(0,TAU,6,endpoint=False):
    x,y=.145*math.cos(a),.145*math.sin(a)
    screw=turned("Hex anchor nut",[(.008,.023),(.0085,.025),(.0085,.031),(.007,.033),(0,.033)],steel,6)
    screw.location.x=x;screw.location.y=y
    washer=torus("Anchor washer",.009,.0018,.0235,brass);washer.location.x=x;washer.location.y=y
rod("Lifting eye",[(0,-.022,.393),(0,-.029,.413),(0,-.019,.437),(0,0,.443),(0,.019,.437),(0,.029,.413),(0,.022,.393)],.0052,brass)
bpy.ops.export_scene.gltf(filepath=str(out),export_format="GLB",export_image_format="AUTO",export_yup=True,export_cameras=False,export_lights=False)
print(out)
