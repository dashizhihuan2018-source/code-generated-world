"""Deterministic metric mesh builder (construction Z-up; delivered glTF Y-up)."""

from collections import defaultdict
import json
import math
import struct
import numpy as np
from materials import SPECS, maps


def unit(v):
    return v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-15)


def rotate2(points, angle):
    c, s = np.cos(angle), np.sin(angle)
    return np.asarray(points) @ np.array([[c, s], [-s, c]])


def cap_indices(poly):
    # Ear clipping preserves re-entrant finger tips and curved stone sectors.
    p = np.asarray(poly, float)
    remaining = list(range(len(p)))
    faces = []

    def side(a, b, c):
        return (b[0] - a[0]) * (c[..., 1] - a[1]) - (b[1] - a[1]) * (c[..., 0] - a[0])

    while len(remaining) > 3:
        for i, cur in enumerate(remaining):
            prev = remaining[i - 1]
            nxt = remaining[(i + 1) % len(remaining)]
            a, b, c = p[[prev, cur, nxt]]
            if side(a, b, c) <= 1e-12:
                continue
            others = [j for j in remaining if j not in (prev, cur, nxt)]
            q = p[others]
            if (
                (side(a, b, q) > -1e-12) & (side(b, c, q) > -1e-12) & (side(c, a, q) > -1e-12)
            ).any():
                continue
            faces.append([prev, cur, nxt])
            remaining.pop(i)
            break
        else:
            # Remove a collinear vertex on a sampled straight edge.
            areas = [
                abs(side(p[remaining[i - 1]], p[cur], p[remaining[(i + 1) % len(remaining)]]))
                for i, cur in enumerate(remaining)
            ]
            if min(areas) > 1e-9:
                raise ValueError("Invalid cap outline")
            remaining.pop(int(np.argmin(areas)))
    faces.append(remaining)
    return faces


def rounded(w, d, r, segments=5):
    corners = [
        (w / 2 - r, d / 2 - r),
        (-w / 2 + r, d / 2 - r),
        (-w / 2 + r, -d / 2 + r),
        (w / 2 - r, -d / 2 + r),
    ]
    return np.array(
        [
            (cx + r * math.cos(a), cy + r * math.sin(a))
            for j, (cx, cy) in enumerate(corners)
            for a in np.linspace(j * math.pi / 2, (j + 1) * math.pi / 2, segments + 1)
        ]
    )


def ccw(p):
    p = np.asarray(p, dtype=float)
    q = np.roll(p, -1, axis=0)
    return p if np.sum(p[:, 0] * q[:, 1] - p[:, 1] * q[:, 0]) > 0 else p[::-1]


def quad_grid(rows, cols):
    grid = np.arange(rows * cols).reshape(rows, cols)
    a, b, c, d = grid[:-1, :-1], grid[:-1, 1:], grid[1:, 1:], grid[1:, :-1]
    return np.concatenate(
        [np.stack([a, b, c], -1).reshape(-1, 3), np.stack([a, c, d], -1).reshape(-1, 3)]
    )


def strips(n, count, closed=True):
    idx = []
    for row in range(count - 1):
        for i in range(n if closed else n - 1):
            j = (i + 1) % n
            a = row * n + i
            b = row * n + j
            idx.extend([(a, b, b + n), (a, b + n, a + n)])
    return idx


class World:
    def __init__(self, name, seed):
        self.name = name
        self.group = "Structure"
        self.batches = defaultdict(list)
        self.rng = np.random.default_rng(seed)

    def part(self, name):
        self.group = name

    def add(self, v, idx, mat, shade=1, uv=None, smooth=False):
        v = np.asarray(v, float)
        tri = np.asarray(idx, int).reshape(-1, 3)
        if not len(tri):
            return
        p = v[tri]
        cross = np.cross(p[:, 1] - p[:, 0], p[:, 2] - p[:, 0])
        keep = np.linalg.norm(cross, axis=1) > 1e-10
        p = p[keep]
        tri = tri[keep]
        cross = cross[keep]
        if not len(tri):
            return
        face_normals = unit(cross)
        if smooth:
            vertex = np.zeros_like(v)
            for k in range(3):
                np.add.at(vertex, tri[:, k], cross)
            normal = unit(vertex)[tri]
        else:
            normal = np.repeat(face_normals[:, None, :], 3, axis=1)
        if uv is None:
            axis = np.argmax(np.abs(face_normals), axis=1)
            tex = np.empty((len(p), 3, 2))
            for a, (u, w) in enumerate([(1, 2), (0, 2), (0, 1)]):
                m = axis == a
                tex[m, :, 0] = p[m, :, u]
                tex[m, :, 1] = -p[m, :, w]
            if mat == "larch" and ("deck boards" in self.group or "transverse caps" in self.group):
                top = axis == 2
                tex[top, :, 0] = p[top, :, 1]
                tex[top, :, 1] = -p[top, :, 0]
            tex /= SPECS[mat][3]
        else:
            tex = np.asarray(uv)[tri]
        du = tex[:, 1] - tex[:, 0]
        dv = tex[:, 2] - tex[:, 0]
        det = du[:, 0] * dv[:, 1] - du[:, 1] * dv[:, 0]
        inv = np.divide(1, det, out=np.zeros_like(det), where=np.abs(det) > 1e-12)
        e1 = p[:, 1] - p[:, 0]
        e2 = p[:, 2] - p[:, 0]
        tang = ((e1 * dv[:, 1, None] - e2 * du[:, 1, None]) * inv[:, None])[:, None, :]
        bit = ((e2 * du[:, 0, None] - e1 * dv[:, 0, None]) * inv[:, None])[:, None, :]
        t = tang - normal * np.sum(tang * normal, axis=-1, keepdims=True)
        bad = np.linalg.norm(t, axis=-1) < 1e-8
        if bad.any():
            ns = normal[bad]
            axes = np.eye(3)[np.argmin(abs(ns), axis=1)]
            t[bad] = np.cross(axes, ns)
        t = unit(t)
        sign = np.where(np.sum(np.cross(normal, t) * bit, axis=-1, keepdims=True) < 0, -1, 1)

        def yup(a):
            return np.stack([a[:, :, 0], a[:, :, 2], -a[:, :, 1]], axis=-1)

        color = np.broadcast_to(np.asarray(shade, float), (len(tri), 3, 3))
        packed = np.concatenate([yup(p), yup(normal), yup(t), sign, tex, color], axis=-1)
        self.batches[self.group, mat].append(packed.reshape(-1, 15).astype("<f4"))

    def slab(self, p, z0, z1, mat, shade=1, bevel=0.004, top_uv=None):
        p = ccw(p)
        n = len(p)
        # Inset each corner by intersecting the offset edges, including concave corners.
        ed = unit(np.roll(p, -1, axis=0) - p)
        left = np.column_stack([-ed[:, 1], ed[:, 0]])
        normals = left + np.roll(left, 1, axis=0)
        offset = normals / np.maximum(0.16, (normals * left).sum(axis=1))[:, None]
        e = min(bevel, abs(z1 - z0) * 0.36)
        q = p + offset * e
        rings = [
            np.column_stack([loop, np.full(n, z)])
            for loop, z in [(q, z0), (p, z0 + e), (p, z1 - e), (q, z1)]
        ]
        idx = cap_indices(q)
        self.add(rings[-1], idx, mat, shade, uv=top_uv(q) if top_uv else None)
        self.add(rings[0], np.asarray(idx)[:, ::-1], mat, shade)
        self.add(np.concatenate(rings), strips(n, 4), mat, shade)

    def box(self, x, y, z, w, d, h, mat, shade=1, r=0.015, angle=0, bevel=0.005):
        r = max(0.0001, min(r, w * 0.35, d * 0.35))
        self.slab(
            rotate2(rounded(w, d, r), angle) + [x, y], z, z + h, mat, shade, min(bevel, r * 0.85)
        )

    def cylinder(self, a, b, r, mat, sides=20, shade=1, rt=None):
        a = np.asarray(a)
        b = np.asarray(b)
        axis = unit(b - a)
        temp = np.eye(3)[np.argmin(abs(axis))]
        u = unit(np.cross(temp, axis))
        v = np.cross(axis, u)
        theta = np.arange(sides) * 2 * np.pi / sides
        ring = u * np.cos(theta)[:, None] + v * np.sin(theta)[:, None]
        end = r if rt is None else rt
        points = np.concatenate([a + r * ring, b + end * ring])
        self.add(points, strips(sides, 2), mat, shade, smooth=sides > 7)
        cap = np.column_stack(
            [np.zeros(sides - 2, int), np.arange(1, sides - 1), np.arange(2, sides)]
        )
        self.add(points[:sides], cap[:, ::-1], mat, shade)
        self.add(points[sides:], cap, mat, shade)

    def bolt(self, x, y, z, r, mat="steel"):
        self.cylinder((x, y, z), (x, y, z + r * 0.15), r * 1.32, mat, 20, 0.80)
        self.cylinder((x, y, z + r * 0.15), (x, y, z + r * 0.52), r, mat, 6, 0.93)
        self.cylinder((x, y, z + r * 0.52), (x, y, z + r * 0.60), r, mat, 6, 0.94, rt=r * 0.90)

    def line(self, pts, r, mat, sides=10, shade=1):
        # Parallel local frame transport around each bend.
        p = np.asarray(pts)
        t = unit(np.gradient(p, axis=0))
        base = np.eye(3)[np.argmin(abs(t[0]))]
        u = unit(np.cross(t[0], base))
        rings = []
        theta = np.arange(sides) * 2 * np.pi / sides
        for center, ax in zip(p, t):
            u = unit(u - ax * np.dot(u, ax))
            v = np.cross(ax, u)
            rings.append(center + r * (np.cos(theta)[:, None] * u + np.sin(theta)[:, None] * v))
        self.add(np.concatenate(rings), strips(sides, len(p)), mat, shade, smooth=True)

    def save(self, path):
        doc = {
            "asset": {
                "version": "2.0",
                "generator": "Original road structures / deterministic metric mesh",
            },
            "scene": 0,
            "scenes": [{"nodes": [0]}],
            "nodes": [{"name": self.name, "children": []}],
            "meshes": [],
            "materials": [],
            "textures": [],
            "images": [],
            "samplers": [{"magFilter": 9729, "minFilter": 9987, "wrapS": 10497, "wrapT": 10497}],
            "bufferViews": [],
            "accessors": [],
        }
        data = bytearray()

        def view(blob, target=None):
            data.extend(bytes(-len(data) % 4))
            v = {"buffer": 0, "byteOffset": len(data), "byteLength": len(blob)}
            if target:
                v["target"] = target
            doc["bufferViews"].append(v)
            data.extend(blob)
            return len(doc["bufferViews"]) - 1

        def acc(a, idx=False, pos=False):
            a = np.ascontiguousarray(a)
            kind = "SCALAR" if idx else {2: "VEC2", 3: "VEC3", 4: "VEC4"}[a.shape[1]]
            v = {
                "bufferView": view(a.tobytes(), 34963 if idx else 34962),
                "componentType": 5125 if idx and a.dtype.itemsize == 4 else 5123 if idx else 5126,
                "count": len(a),
                "type": kind,
            }
            if pos:
                v.update(min=a.min(0).tolist(), max=a.max(0).tolist())
            doc["accessors"].append(v)
            return len(doc["accessors"]) - 1

        mat_ids = {}
        groups = {}
        for (part, mat), packs in self.batches.items():
            if mat not in mat_ids:
                tex = []
                for typ, blob in zip(("albedo", "normal", "orm"), maps(mat)):
                    i = len(doc["images"])
                    doc["images"].append(
                        {"name": mat + " " + typ, "bufferView": view(blob), "mimeType": "image/png"}
                    )
                    doc["textures"].append({"source": i, "sampler": 0})
                    tex.append(i)
                mat_ids[mat] = len(doc["materials"])
                doc["materials"].append(
                    {
                        "name": mat,
                        "pbrMetallicRoughness": {
                            "baseColorTexture": {"index": tex[0]},
                            "metallicRoughnessTexture": {"index": tex[2]},
                        },
                        "normalTexture": {"index": tex[1]},
                        "occlusionTexture": {"index": tex[2], "strength": 0.65},
                    }
                )
                if mat == "tea leaf":
                    doc["materials"][-1]["doubleSided"] = True
                if mat == "stream water":
                    surface = doc["materials"][-1]
                    surface["alphaMode"] = "BLEND"
                    surface["pbrMetallicRoughness"]["baseColorFactor"] = [1.0, 1.0, 1.0, 0.39]
            if part not in groups:
                groups[part] = len(doc["meshes"])
                doc["meshes"].append({"name": part, "primitives": []})
                doc["nodes"][0]["children"].append(len(doc["nodes"]))
                doc["nodes"].append({"name": part, "mesh": groups[part]})
            packed = np.concatenate(packs)
            verts, idx = np.unique(packed, axis=0, return_inverse=True)
            attrs = {
                k: acc(verts[:, a:b], pos=k == "POSITION")
                for k, a, b in [
                    ("POSITION", 0, 3),
                    ("NORMAL", 3, 6),
                    ("TANGENT", 6, 10),
                    ("TEXCOORD_0", 10, 12),
                    ("COLOR_0", 12, 15),
                ]
            }
            doc["meshes"][groups[part]]["primitives"].append(
                {
                    "attributes": attrs,
                    "indices": acc(
                        idx.ravel().astype("<u4" if len(verts) > 65535 else "<u2"), True
                    ),
                    "material": mat_ids[mat],
                }
            )
        data.extend(bytes(-len(data) % 4))
        doc["buffers"] = [{"byteLength": len(data)}]
        raw = json.dumps(doc, separators=(",", ":"), ensure_ascii=False).encode()
        raw += b" " * (-len(raw) % 4)
        with open(path, "wb") as f:
            f.write(
                struct.pack("<4sIIII", b"glTF", 2, 28 + len(raw) + len(data), len(raw), 0x4E4F534A)
            )
            f.write(raw)
            f.write(struct.pack("<I4s", len(data), b"BIN\0"))
            f.write(data)
