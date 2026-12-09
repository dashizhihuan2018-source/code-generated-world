"""Metric landscape components. Z is up during construction; coordinates are converted on export."""

import math
import numpy as np
from geometry import ccw, strips, quad_grid


def block(g, p, bottom, top, mat="lake stone", shade=1.0, wear=0.009):
    """Individual dressed block with nipped corners, weathered arrises and a worn centre."""
    q = ccw(p)
    c = q.mean(0)
    corners = []
    for i, v in enumerate(q):
        for near in (q[i - 1], q[(i + 1) % len(q)]):
            d = near - v
            corners.append(
                v + d * min(0.13, g.rng.uniform(0.4, 1.8) * wear / max(np.linalg.norm(d), 1e-5))
            )
    q = np.asarray(corners)
    n = len(q)
    height = top(q[:, 0], q[:, 1]) if callable(top) else np.full(n, top)
    height = height + g.rng.uniform(-wear * 0.24, wear * 0.24, n)
    e = min(wear, max(0.001, (min(height) - bottom) * 0.22))
    inward = c - q
    inward /= np.maximum(np.linalg.norm(inward, axis=1)[:, None], 1e-9)
    ring = lambda xy, z: np.column_stack([xy, np.broadcast_to(z, n)])
    side = np.concatenate(
        [
            ring(q + inward * e, bottom),
            ring(q, bottom + e),
            ring(q, height - e),
            ring(q + inward * e, height),
        ]
    )
    g.add(side, strips(n, 4), mat, shade)
    upper = side[-n:]
    mid = upper.copy()
    mid[:, :2] = c + (mid[:, :2] - c) * 0.60
    mid[:, 2] = height * 0.6 + height.mean() * 0.4 - e * 0.25
    verts = np.vstack([upper, mid, [*c, height.mean() - e * 0.35]])
    g.add(
        verts,
        strips(n, 2) + [(2 * n, n + i, n + (i + 1) % n) for i in range(n)],
        mat,
        shade,
        smooth=True,
    )
    g.add(np.vstack([side[:n], [*c, bottom]]), [(n, (i + 1) % n, i) for i in range(n)], mat, shade)


def rectangle(x0, x1, y0, y1):
    return [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]


def pebble(g, x, y, z, rx, ry, rz, mat="wet gravel", flat=False):
    n = 11
    angle = np.arange(n) * 2 * np.pi / n + g.rng.uniform(-0.11, 0.11, n)
    rot = g.rng.uniform(0, 2 * np.pi)
    radial = g.rng.uniform(0.83, 1.13, n)
    rings = []
    for h, w in [(-0.88, 0.49), (-0.48, 0.89), (0.17, 1), (0.69, 0.83), (0.92, 0.55)]:
        a = angle + g.rng.uniform(-0.06, 0.06, n)
        xx = np.cos(a) * rx * radial * w
        yy = np.sin(a) * ry * radial * w
        rings.append(
            np.column_stack(
                [
                    x + xx * np.cos(rot) - yy * np.sin(rot),
                    y + xx * np.sin(rot) + yy * np.cos(rot),
                    z + rz * (h + g.rng.uniform(-0.07, 0.07, n)),
                ]
            )
        )
    idx = (
        strips(n, len(rings))
        + [(0, i + 1, i) for i in range(1, n - 1)]
        + [(4 * n, 4 * n + i, 4 * n + i + 1) for i in range(1, n - 1)]
    )
    g.add(np.concatenate(rings), idx, mat, g.rng.uniform(0.71, 0.97), smooth=not flat)


def ground(g, x0, x1, y0, y1, fn, mat, nx=56, ny=36, bottom=0.0):
    y, x = np.meshgrid(np.linspace(y0, y1, ny), np.linspace(x0, x1, nx), indexing="ij")
    z = fn(x, y) + np.zeros_like(x)
    v = np.column_stack([x.ravel(), y.ravel(), z.ravel()])
    g.add(v, quad_grid(ny, nx), mat, uv=v[:, :2] / 0.7, smooth=True)
    grid = np.arange(nx * ny).reshape(ny, nx)
    rim = np.r_[grid[0], grid[1:, -1], grid[-1, -2::-1], grid[-2:0:-1, 0]]
    upper = v[rim]
    lower = upper.copy()
    lower[:, 2] = bottom
    g.add(np.vstack([lower, upper]), strips(len(rim), 2), mat, 0.76)
    base = np.array([[x0, y0, bottom], [x1, y0, bottom], [x1, y1, bottom], [x0, y1, bottom]])
    g.add(base, [(0, 2, 1), (0, 3, 2)], mat, 0.73)


def water(g, x0, x1, y0, y1, z, mat="pond water"):
    y, x = np.meshgrid(np.linspace(y0, y1, 38), np.linspace(x0, x1, 75), indexing="ij")
    wave = 0.003 * np.sin(35 * y + 3 * x + 1.8 * np.sin(4 * x)) + 0.0016 * np.cos(52 * y - 9 * x)
    v = np.column_stack([x.ravel(), y.ravel(), (z + wave).ravel()])
    g.add(v, quad_grid(*x.shape), mat, uv=v[:, :2], smooth=True)


def reed(g, x, y, z, height=0.19):
    for _ in range(8):
        a = g.rng.uniform(0, 2 * np.pi)
        h = height * g.rng.uniform(0.55, 1.26)
        w = g.rng.uniform(0.003, 0.009)
        d = np.array([np.cos(a), np.sin(a)])
        l = np.array([-d[1], d[0]]) * w
        center = np.array([x, y]) + d * g.rng.uniform(0.005, 0.034)
        pts = [
            [*tuple(center - l), z],
            [*tuple(center + l), z],
            [*tuple(center + d * h * 0.28 + l * 0.58), z + h * 0.68],
            [*tuple(center + d * h * 0.28 - l * 0.58), z + h * 0.68],
            [*tuple(center + d * h * 0.68), z + h],
        ]
        f = [(0, 1, 2), (0, 2, 3), (3, 2, 4)]
        g.add(pts, f, "sedge", g.rng.uniform(0.62, 0.98))
        g.add(pts, [t[::-1] for t in f], "sedge", 0.73)


def section_y(g, x0, x1, section, mat):
    """Extrude a possibly concave cross-section, specified as (y,z)."""
    from geometry import cap_indices

    q = ccw(section)
    n = len(q)
    lo = np.column_stack([np.full(n, x0), q])
    hi = np.column_stack([np.full(n, x1), q])
    f = np.array(cap_indices(q))
    g.add(hi, f, mat)
    g.add(lo, f[:, ::-1], mat)
    g.add(np.vstack([lo, hi]), strips(n, 2), mat)
