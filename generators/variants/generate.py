"""Create editable, seeded derivatives of four reviewed assets in Blender."""
import argparse
import json
import math
from pathlib import Path
import random
import sys

import bpy
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from world import CATALOG, fetch

PROTOTYPES = {
    "tree": "trees-hq-island-tree-01",
    "car": "vehicles-hq-fiat-nuova",
    "person": "people-hq-stripe-walker",
    "butterfly": "animals-hq-monarch-butterfly",
}


def bend(meshes, preset, rng):
    # Work in Blender's metre-scale Z-up coordinates, including glTF node transforms.
    corners = [mesh.matrix_world @ Vector(corner) for mesh in meshes for corner in mesh.bound_box]
    low, high = min(p.z for p in corners), max(p.z for p in corners)
    height = high - low
    center_x = (min(p.x for p in corners) + max(p.x for p in corners)) / 2
    half_span = max(p.x for p in corners) - center_x
    angle = rng.uniform(.18, .50)
    if preset == "person":
        angle = rng.choice((-1, 1)) * rng.uniform(.035, .085)
    direction = rng.uniform(0, math.tau)
    wind = Vector((math.cos(direction), math.sin(direction), 0))
    for mesh in meshes:
        transform = mesh.matrix_world.copy()
        inverse = transform.inverted()
        if mesh.data.users > 1:
            mesh.data = mesh.data.copy()
        for vertex in mesh.data.vertices:
            point = transform @ vertex.co
            t = min(1.0, max(0.0, (point.z - low) / height))
            if preset == "butterfly":
                x = point.x - center_x
                # Fold the wings around the long axis and keep the narrow thorax fixed.
                hinge = max(0.0, abs(x) - half_span * .065)
                twist = angle * min(1.0, hinge / (half_span * .22))
                point.x += math.copysign(hinge * (math.cos(twist) - 1), x)
                point.y += hinge * math.sin(twist)
            elif preset == "person":
                # A small lateral weight shift with fixed feet, strongest above the hip.
                weight = max(0.0, (t - .46) / .54)
                point.x += height * angle * weight * weight * .45
            else:
                # Flexible canopy, rigid roots. Height-dependent bend retains branch junctions.
                point += wind * (height * .32 * angle * t * t)
            vertex.co = inverse @ point
        mesh.data.update()
    return {"angleRadians": angle, "windAzimuthRadians": direction} if preset == "tree" else {"angleRadians": angle}


def paint(rng):
    finishes = [(0.28,.028,.014),(.026,.15,.20),(.43,.32,.18),(.09,.19,.10)]
    base = rng.choice(finishes)
    pigment = [min(1, component * rng.uniform(.90,1.10)) for component in base]
    body = bpy.data.materials["acmat_1"]
    bsdf = next(node for node in body.node_tree.nodes if node.type == "BSDF_PRINCIPLED")
    # Tint the existing paint atlas so panel edges and baked markings survive.
    image = bsdf.inputs["Base Color"].links[0].from_node.image
    import numpy as np
    pixels = np.empty(len(image.pixels), dtype=np.float32)
    image.pixels.foreach_get(pixels)
    rgba = pixels.reshape(-1, 4)
    rgba[:, :3] *= np.array(pigment, dtype=np.float32)
    image.pixels.foreach_set(pixels)
    image.update()
    image.pack()
    bsdf.inputs["Metallic"].default_value = .55
    bsdf.inputs["Roughness"].default_value = rng.uniform(.21,.31)
    bsdf.inputs["Coat Weight"].default_value = .85
    return {"linearPaintRGB": pigment, "roughness": bsdf.inputs["Roughness"].default_value}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("preset", choices=PROTOTYPES)
    parser.add_argument("seed", type=int)
    parser.add_argument("output", type=Path)
    parser.add_argument("--cache", default="world-assets")
    parser.add_argument("--catalog", default=CATALOG)
    args = parser.parse_args(sys.argv[sys.argv.index("--") + 1:])
    output = args.output.resolve()
    if output.suffix.lower() != ".glb":
        parser.error("输出文件需要 .glb 后缀")
    base = fetch(PROTOTYPES[args.preset], args.cache, args.catalog).absolute()
    if output == base.resolve():
        parser.error("请为衍生模型使用独立的输出路径")
    source = json.loads(base.with_suffix(".json").read_text())
    rng = random.Random(args.seed)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=str(base))
    meshes = [obj for obj in bpy.context.scene.objects if obj.type == "MESH"]
    settings = paint(rng) if args.preset == "car" else bend(meshes, args.preset, rng)
    output.parent.mkdir(parents=True, exist_ok=True)
    attribution = " | ".join([source["author"], source["license"], source["url"]])
    bpy.ops.export_scene.gltf(filepath=str(output), export_format="GLB", export_image_format="AUTO",
                              export_copyright=attribution, export_cameras=False, export_lights=False)
    receipt = {"sourceAsset": source["id"], "sourceSHA256": source["hash"], "author": source["author"],
               "license": source["license"], "licenseURL": source["licenseUrl"], "source": source["url"],
               "preset": args.preset, "seed": args.seed, "changes": settings}
    output.with_suffix(".json").write_text(json.dumps(receipt, ensure_ascii=False, indent=2), encoding="utf-8")


if __name__ == "__main__":
    main()
