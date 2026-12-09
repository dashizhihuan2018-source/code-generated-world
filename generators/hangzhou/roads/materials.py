"""Original physically based surface samples generated from periodic scalar fields."""

import struct
import zlib
import numpy as np
from functools import lru_cache

# sRGB palette, metallic, roughness, tile size in meters, texture family
SPECS = {
    "lake stone": ((118, 126, 120), 0, 0.72, 0.63, "slate"),
    "blue flag": ((89, 100, 98), 0, 0.62, 0.78, "slate"),
    "old brick": ((128, 102, 79), 0, 0.89, 0.38, "clay"),
    "tea leaf": ((79, 117, 55), 0, 0.51, 0.26, "leaf"),
    "sedge": ((102, 115, 62), 0, 0.74, 0.35, "leaf"),
    "pond water": ((51, 96, 83), 0.12, 0.21, 0.85, "water"),
    "stream water": ((78, 121, 111), 0.10, 0.22, 0.71, "water"),
    "damp loam": ((100, 82, 57), 0, 0.91, 0.56, "earth"),
    "yellow earth": ((161, 129, 88), 0, 0.91, 0.52, "earth"),
    "straw": ((151, 125, 77), 0, 0.83, 0.28, "wood"),
    "asphalt": ((69, 68, 64), 0, 0.88, 0.88, "aggregate"),
    "concrete": ((163, 155, 139), 0, 0.84, 0.92, "cement"),
    "dark concrete": ((113, 110, 101), 0, 0.89, 0.92, "cement"),
    "granite": ((155, 147, 130), 0, 0.77, 0.59, "granite"),
    "basalt": ((98, 99, 94), 0, 0.78, 0.52, "granite"),
    "porphyry": ((154, 113, 94), 0, 0.80, 0.50, "granite"),
    "terracotta": ((172, 108, 78), 0, 0.83, 0.49, "clay"),
    "slate": ((107, 111, 110), 0, 0.82, 0.65, "slate"),
    "ochre shale": ((132, 122, 106), 0, 0.86, 0.66, "slate"),
    "silt": ((132, 104, 75), 0, 0.94, 0.66, "earth"),
    "wet gravel": ((101, 96, 83), 0, 0.52, 0.48, "granite"),
    "steel": ((139, 147, 147), 0.86, 0.39, 0.38, "metal"),
    "zinc": ((166, 172, 167), 0.85, 0.50, 0.27, "zinc"),
    "iron": ((91, 81, 69), 0.74, 0.63, 0.43, "iron"),
    "brass": ((178, 146, 84), 0.78, 0.45, 0.31, "metal"),
    "rubber": ((62, 61, 57), 0, 0.73, 0.38, "rubber"),
    "amber": ((206, 150, 55), 0, 0.62, 0.42, "rubber"),
    "paint": ((219, 213, 188), 0, 0.69, 0.39, "clay"),
    "larch": ((155, 121, 84), 0, 0.71, 1.28, "wood"),
    "wood end": ((125, 99, 71), 0, 0.83, 0.48, "end"),
    "mortar": ((101, 94, 81), 0, 0.93, 0.46, "cement"),
}


def png(img):
    img = np.ascontiguousarray(img, dtype=np.uint8)
    h, w = img.shape[:2]

    def chunk(kind, data):
        return (
            struct.pack(">I", len(data))
            + kind
            + data
            + struct.pack(">I", zlib.crc32(kind + data) & 0xFFFFFFFF)
        )

    return (
        b"\x89PNG\r\n\x1a\n"
        + chunk(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 2, 0, 0, 0))
        + chunk(b"IDAT", zlib.compress(b"".join(b"\0" + row.tobytes() for row in img), 6))
        + chunk(b"IEND", b"")
    )


@lru_cache(None)
def maps(name):
    base, metal, rough, _, family = SPECS[name]
    n = 1024 if family in ("wood", "granite", "aggregate", "slate", "earth") else 512
    rng = np.random.default_rng(9517 + sum((i + 1) * ord(c) for i, c in enumerate(name)))
    y, x = np.mgrid[:n, :n] / n

    def noise(nx, ny=None):
        ny = ny or nx
        field = rng.random((ny, nx))
        px = x * nx
        py = y * ny
        ix = px.astype(int)
        iy = py.astype(int)
        a = px - ix
        b = py - iy
        a = a * a * (3 - 2 * a)
        b = b * b * (3 - 2 * b)
        return (
            (field[iy, ix] * (1 - a) + field[iy, (ix + 1) % nx] * a) * (1 - b)
            + (field[(iy + 1) % ny, ix] * (1 - a) + field[(iy + 1) % ny, (ix + 1) % nx] * a) * b
            - 0.5
        )

    broad = noise(4) + 0.45 * noise(13)
    fine = rng.normal(0, 0.19, (n, n))
    speck = noise(115) + fine * 0.46
    bump = 0.18 * speck
    value = 0.12 * broad + 0.12 * speck
    accent = np.zeros_like(x)
    if family in ("aggregate", "granite", "cement", "earth"):
        # Individual mineral chips have boundaries, interiors and varied brightness.
        count = {"aggregate": 174, "granite": 149, "cement": 152, "earth": 139}[family]
        sites = rng.random((count, count, 2)) * 0.78 + 0.11
        tones = rng.normal(0, 0.25, (count, count))
        qx = x * count
        qy = y * count
        ix = qx.astype(int)
        iy = qy.astype(int)
        near = np.full_like(x, 8.0)
        second = near.copy()
        chip = np.zeros_like(x)
        for di in (-1, 0, 1):
            for dj in (-1, 0, 1):
                u = (ix + di) % count
                v = (iy + dj) % count
                ds = (ix + di + sites[v, u, 0] - qx) ** 2 + (iy + dj + sites[v, u, 1] - qy) ** 2
                wins = ds < near
                second = np.where(wins, near, np.minimum(ds, second))
                chip = np.where(wins, tones[v, u], chip)
                near = np.minimum(near, ds)
        inside = np.clip((second - near) * 9, 0, 1)
        factor = {"aggregate": 0.64, "granite": 0.72, "cement": 0.33, "earth": 0.52}[family]
        value += factor * (chip * inside - 0.14 * (1 - inside)) + 0.15 * speck
        bump += factor * (0.45 * inside + 0.18 * chip) + 0.14 * fine
        accent = chip * inside
        if family == "cement":
            pores = np.maximum(noise(165) - 0.20, 0) * 2.6
            value -= pores * 0.5
            bump -= pores * 0.6
        if family == "earth":
            value += 0.30 * noise(24)
            bump += noise(31) * 0.46
    elif family in ("wood", "end"):
        knot = np.cos(2 * np.pi * x) + 0.45 * np.cos(4 * np.pi * y)
        warp = 0.13 * np.sin(2 * np.pi * x) + 0.035 * np.sin(4 * np.pi * x) + 0.035 * noise(5, 11)
        phase = (
            (y * 65 + 4 * warp + 1.2 * knot)
            if family == "wood"
            else (74 * np.sqrt((x - 0.51) ** 2 + (y - 0.54) ** 2) + 4 * warp)
        )
        ring = np.exp(-3 * (np.sin(phase * np.pi)) ** 2)
        fiber = noise(7, 220)
        value += 0.26 * noise(4, 27) - 0.21 * ring + 0.32 * fiber
        bump += 0.31 * fiber - 0.18 * ring
        accent = -ring * 0.16
    elif family == "water":
        ripple = noise(17, 119) + 0.5 * noise(10, 67)
        value = 0.14 * broad + 0.095 * ripple
        bump = 0.26 * ripple
    elif family == "leaf":
        vein = np.exp(-42 * np.abs(y - 0.5 - 0.021 * np.sin(2 * np.pi * x)))
        value = 0.22 * broad + 0.12 * speck + 0.16 * vein
        bump = 0.08 * speck + 0.15 * vein
    elif family == "slate":
        direction = y * 20 + x * 3 + 0.45 * np.sin(2 * np.pi * x) + 0.50 * noise(5)
        layer = np.tanh(np.sin(2 * np.pi * direction) * 2)
        fracture = np.maximum(0, 0.19 - abs(noise(14, 6) + 0.35 * noise(42, 20))) ** 2
        value += layer * 0.038 + 0.29 * noise(14, 38) + 0.18 * fine - 0.95 * fracture
        bump += 0.14 * layer + 0.24 * speck - 2.3 * fracture
    elif family in ("metal", "iron", "zinc"):
        scratches = noise(6, 244)
        ox = np.maximum(broad + noise(21) * 0.55 - 0.12, 0)
        value += 0.13 * scratches + 0.14 * speck
        if family == "iron":
            value -= ox * 0.32
            accent = ox * 1.5
            bump += ox * 0.38
        if family == "zinc":
            value += 0.32 * noise(48)
            bump += 0.1 * scratches
        if family == "metal":
            value += 0.14 * scratches
    else:
        pores = np.maximum(noise(157) - 0.14, 0)
        value += 0.22 * speck - 0.32 * pores
        bump += 0.28 * speck - 0.53 * pores
    rgb = (
        np.asarray(base)[None, None, :] * (1 + value[:, :, None])
        + accent[:, :, None] * np.array([22, 4, -17])[None, None, :]
    )
    bump *= (
        0.36
        if family in ("metal", "iron", "zinc")
        else 0.68
        if family in ("granite", "cement", "clay")
        else 0.83
    )
    dx = (np.roll(bump, -1, 1) - np.roll(bump, 1, 1)) * 0.95
    dy = (np.roll(bump, -1, 0) - np.roll(bump, 1, 0)) * 0.95
    norm = np.stack([-dx, dy, np.ones_like(dx)], axis=-1)
    norm /= np.linalg.norm(norm, axis=2)[:, :, None]
    orm = np.stack(
        [
            np.clip(0.96 + 0.05 * bump, 0, 1),
            np.clip(rough + 0.12 * speck + 0.1 * broad, 0.07, 1),
            np.full_like(x, metal),
        ],
        axis=-1,
    )
    return tuple(
        png(np.clip(np.rint(v), 0, 255).astype("uint8"))
        for v in (rgb, (norm * 0.5 + 0.5) * 255, orm * 255)
    )
