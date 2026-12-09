"""Original masonry and urban ground nodes from Hangzhou contexts."""

import math
import numpy as np
from toolkit import block, rectangle, pebble, ground, water, reed, section_y
from geometry import strips


def shore(g):
    def shore_y(x):
        return -0.37 + 0.14 * np.sin(1.32 * x + 0.40)

    def piece(a, b, s, t):
        return [(a, shore_y(a) + s), (b, shore_y(b) + s), (b, shore_y(b) + t), (a, shore_y(a) + t)]

    g.part("Lake margin and bedding")
    samples = np.linspace(-1.66, 1.66, 28)
    base = [(x, shore_y(x) + 0.017) for x in samples] + [
        (x, shore_y(x) + 1.342) for x in samples[::-1]
    ]
    g.slab(base, 0.0, 0.323, "mortar", 0.78, 0.002)
    water(g, -1.66, 1.66, -1.12, -0.16, 0.094)
    g.part("Staggered masonry shore and dark splash course")
    for j in range(2):
        edges = sorted(
            set([-1.66, 1.66] + [float(x) for x in np.arange(-1.40 + j * 0.21, 1.63, 0.47)])
        )
        for a, b in zip(edges, edges[1:]):
            block(
                g,
                piece(a + 0.003, b - 0.003, -0.075, 0.15),
                0.008 + j * 0.15,
                0.157 + j * 0.15,
                "blue flag" if j == 0 else "lake stone",
                g.rng.uniform(0.73, 0.97),
            )
    g.part("Radiating capstones and coursed walkway")
    for a in np.linspace(-1.66, 1.66, 9)[:-1]:
        block(
            g,
            piece(a + 0.004, a + 0.411, -0.13, 0.153),
            0.288,
            0.396,
            "lake stone",
            g.rng.uniform(0.84, 1),
        )
    for j in range(4):
        edges = [-1.66] + list(np.arange(-1.43 + (j % 2) * 0.23, 1.59, 0.53)) + [1.66]
        for a, b in zip(edges, edges[1:]):
            block(
                g,
                piece(a + 0.004, b - 0.004, 0.165 + j * 0.295, 0.451 + j * 0.295),
                0.326,
                0.384 + 0.004 * j,
                "granite",
                g.rng.uniform(0.79, 0.99),
            )
    for x in [-1.24, -1.19, 1.02, 1.1]:
        y = shore_y(x) - 0.15
        reed(g, x, y, 0.082, 0.15)


def lane(g):
    g.part("Street bed and open central channel")
    for sign in [-1, 1]:
        g.box(0, sign * 0.49, 0, 3.48, 0.81, 0.103, "mortar", r=0.012)
    g.box(0, 0, 0.015, 3.47, 0.17, 0.025, "dark concrete")

    def fall(x, y):
        return (
            0.166 + 0.048 * abs(y) - 0.034 * np.exp(-(((x + 0.18) / 0.58) ** 2) - (y / 0.63) ** 2)
        )

    for sign in [-1, 1]:
        g.part("Worn bluestone paving")
        for j in range(3):
            a = sign * (0.108 + j * 0.255)
            b = sign * (0.354 + j * 0.255)
            edges = [-1.74] + list(np.arange(-1.37 + (j % 2) * 0.18, 1.51, 0.65)) + [1.74]
            for x0, x1 in zip(edges, edges[1:]):
                block(
                    g,
                    rectangle(x0 + 0.004, x1 - 0.004, min(a, b), max(a, b)),
                    0.10,
                    fall,
                    "blue flag",
                    g.rng.uniform(0.68, 1.0),
                    0.018,
                )
    g.part("Take-up drain covers and slots")
    for i in range(11):
        x = -1.74 + i * 0.316
        for y0, y1 in [(-0.101, -0.009), (0.009, 0.101)]:
            block(
                g, rectangle(x + 0.004, x + 0.310, y0, y1), 0.083, fall, "lake stone", 0.83, 0.006
            )
        for dx in [0.033, 0.28]:
            g.box(x + dx, 0, 0.108, 0.025, 0.21, 0.018, "iron", r=0.003)
    g.part("Brick aprons and stepped threshold")
    for j in range(2):
        for i in range(16):
            x = -1.74 + i * 0.218
            block(
                g,
                rectangle(x + 0.004, x + 0.214, 0.876 + j * 0.12, 0.987 + j * 0.12),
                0.014,
                0.205 + 0.003 * j,
                "old brick",
                g.rng.uniform(0.70, 0.96),
                0.006,
            )
    for i, (w, z, h) in enumerate([(1.67, 0.203, 0.098), (1.25, 0.297, 0.148)]):
        g.box(0.24, 1.10 + i * 0.14, z, w, 0.42, h, "lake stone", 0.83, r=0.019, bevel=0.011)


def landing(g):
    g.part("Basin and split-level quay")
    water(g, -1.42, 1.42, -1.29, 0.72, 0.117)
    for side in [-1, 1]:
        x0, x1 = (-1.42, -0.73) if side < 0 else (0.73, 1.42)
        for k in range(4):
            edges = [-1.01] + list(np.arange(-0.72 + (k % 2) * 0.14, 0.83, 0.44)) + [1.05]
            for a, b in zip(edges, edges[1:]):
                block(
                    g,
                    rectangle(x0, x1, a + 0.003, b - 0.003),
                    k * 0.177 + 0.004,
                    (k + 1) * 0.177 + 0.002,
                    "blue flag" if k < 2 else "lake stone",
                    g.rng.uniform(0.73, 0.94),
                )
        for j in range(4):
            block(
                g,
                rectangle(x0 - 0.018, x1 + 0.018, -1.01 + j * 0.515, -0.501 + j * 0.515),
                0.70,
                0.773,
                "granite",
                0.86,
            )
    g.part("Stone quay stairs")
    for i in range(6):
        y = -1.09 + i * 0.29
        h = 0.151 + i * 0.122
        for a, b in [(-0.73, -0.13 + 0.06 * (i % 2)), (-0.13 + 0.06 * (i % 2), 0.73)]:
            block(
                g,
                rectangle(a + 0.004, b - 0.004, y, y + 0.291),
                0.019,
                h,
                "blue flag" if i < 2 else "lake stone",
                g.rng.uniform(0.75, 0.98),
                0.016,
            )
    block(g, rectangle(-0.728, 0.728, 0.65, 1.047), 0.006, 0.775, "granite", 0.86)
    g.part("Inset rings and pins")
    for sign in [-1, 1]:
        x = sign * 0.731
        y = -0.42
        g.cylinder(
            (x + sign * 0.04, y, 0.549), (x - sign * 0.023, y, 0.549), 0.066, "iron", 28, 0.71
        )
        a = np.linspace(0, 2 * np.pi, 51)
        g.line(
            [
                (
                    x - sign * (0.043 + 0.016 * np.cos(t)),
                    y + 0.091 * np.sin(t),
                    0.461 + 0.086 * np.cos(t),
                )
                for t in a
            ],
            0.013,
            "iron",
            12,
        )
        g.cylinder((x, y, 0.551), (x - sign * 0.057, y, 0.551), 0.023, "steel", 12, 0.75)


def crest(g):
    g.part("Armoured riverward slope")
    section_y(
        g,
        -1.76,
        1.76,
        [(-1.23, 0.024), (-0.34, 0.53), (0.90, 0.53), (0.90, 0.006), (-1.23, 0.006)],
        "mortar",
    )
    for j in range(4):
        y = -1.22 + j * 0.213
        breaks = [-1.76] + list(np.arange(-1.47 + (j % 2) * 0.19, 1.59, 0.44)) + [1.76]
        for a, b in zip(breaks, breaks[1:]):
            block(
                g,
                rectangle(a + 0.006, b - 0.006, y + 0.004, y + 0.208),
                max(0.005, 0.02 + j * 0.121),
                lambda x, y: 0.069 + (y + 1.22) * 0.573,
                "lake stone",
                g.rng.uniform(0.70, 0.96),
            )
    g.part("Recurved coping with expansion joints")
    profile = [
        (-0.38, 0.479),
        (-0.38, 0.75),
        (-0.478, 0.843),
        (-0.492, 0.890),
        (-0.477, 0.932),
        (-0.45, 0.949),
        (-0.19, 0.949),
        (-0.17, 0.932),
        (-0.185, 0.868),
        (-0.205, 0.85),
        (-0.205, 0.479),
    ]
    for a, b in [(-1.76, -0.62), (-0.609, 0.54), (0.551, 1.76)]:
        section_y(g, a, b, profile, "concrete")
    g.part("Patrol strip and rear drainage trough")
    g.box(0, 0.244, 0.49, 3.52, 0.88, 0.079, "asphalt", r=0.012)
    for i in range(8):
        a = -1.76 + 0.44 * i
        g.box(a + 0.214, 0.84, 0.45, 0.429, 0.071, 0.145, "concrete")
        for j in range(7):
            g.box(a + 0.03 + 0.062 * j, 0.739, 0.535, 0.029, 0.159, 0.032, "iron", r=0.003)
        for yy in [0.67, 0.807]:
            g.box(a + 0.214, yy, 0.518, 0.43, 0.024, 0.043, "iron", r=0.003)


def pickup(g):
    def edge(x):
        return -0.29 + 0.35 / (1 + np.exp(-3.5 * (x + 0.58)))

    g.part("Asphalt and open end of gutter")
    g.box(0, 0, 0, 3.88, 2.34, 0.125, "asphalt", r=0.037)
    g.part("Laid kerbs and low side inlet")
    xs = np.linspace(-1.94, 1.94, 13)
    for i, (a, b) in enumerate(zip(xs, xs[1:])):

        def band(u, v, s, t):
            return [(u, edge(u) + s), (v, edge(v) + s), (v, edge(v) + t), (u, edge(u) + t)]

        if i == 7:
            for aa, bb in [(a, a + 0.046), (b - 0.046, b)]:
                block(g, band(aa, bb, 0, 0.173), 0.12, 0.267, "blue flag")
            block(g, band(a + 0.001, b - 0.001, -0.01, 0.18), 0.211, 0.268, "granite")
            for xx in np.linspace(a + 0.065, b - 0.065, 4):
                g.box(xx, edge(xx) + 0.024, 0.126, 0.012, 0.025, 0.083, "iron", r=0.002)
        else:
            block(
                g,
                band(a + 0.004, b - 0.004, 0, 0.17),
                0.121,
                0.267,
                "granite",
                g.rng.uniform(0.80, 0.98),
            )
        for j in range(3):
            y0 = lambda x: edge(x) + 0.176 + (1.16 - edge(x) - 0.176) * j / 3
            y1 = lambda x: edge(x) + 0.176 + (1.16 - edge(x) - 0.176) * (j + 1) / 3
            block(
                g,
                [
                    (a + 0.004, y0(a) + 0.004),
                    (b - 0.004, y0(b) + 0.004),
                    (b - 0.004, y1(b) - 0.004),
                    (a + 0.004, y1(a) - 0.004),
                ],
                0.128,
                0.259 + 0.003 * j,
                "lake stone",
                g.rng.uniform(0.78, 0.99),
            )
        # Intermittent chips expose asphalt through each painted dash.
        if i % 2 == 0:
            xs_dash = np.linspace(a + 0.032, b - 0.029, 18)
            near = [(x, edge(x) - 0.54 + g.rng.uniform(-0.0015, 0.002)) for x in xs_dash]
            far = [
                (x, edge(x) - 0.48 - g.rng.uniform(0, 0.005) * (1 if j % 3 else 2.2))
                for j, x in enumerate(xs_dash)
            ]
            g.slab(near + far[::-1], 0.1253, 0.1267, "paint", g.rng.uniform(0.76, 0.93), 0.00009)
    for x in [-1.70, 1.67]:
        g.part("Bollard footings and stainless collars")
        y = edge(x) + 0.31
        g.cylinder((x, y, 0.257), (x, y, 0.278), 0.085, "iron", 24)
        g.cylinder((x, y, 0.277), (x, y, 0.72), 0.048, "steel", 32)
        g.cylinder((x, y, 0.69), (x, y, 0.709), 0.05, "amber", 30)
        for dx in [-0.06, 0.06]:
            g.bolt(x + dx, y, 0.277, 0.009)


def arch(g):
    g.part("Stone abutments and heels")
    for sign in [-1, 1]:
        a, b = (0.83, 1.40) if sign > 0 else (-1.40, -0.83)
        block(g, rectangle(a, b, -0.61, 0.61), 0, 0.353, "blue flag", 0.82)
    g.part("Dressed arch voussoirs")

    # Arch runs along X, extruded through Y. Rotate a generic section locally.
    def extrude_xz(poly, y0, y1, mat, shade=1):
        from geometry import cap_indices, ccw

        q = ccw(poly)
        n = len(q)
        f = np.array(cap_indices(q))
        a = np.column_stack([q[:, 0], np.full(n, y0), q[:, 1]])
        b = a.copy()
        b[:, 1] = y1
        g.add(a, f, mat, shade)
        g.add(b, f[:, ::-1], mat, shade)
        g.add(np.vstack([a, b]), np.array(strips(n, 2))[:, ::-1], mat, shade)

    span = 0.91
    for i in range(19):
        angles = np.linspace(np.pi * i / 19 + 0.0019, np.pi * (i + 1) / 19 - 0.0019, 5)

        def points(r, s):
            return list(zip(r * np.cos(angles), 0.27 + s * np.sin(angles)))

        extrude_xz(
            points(span, 0.42) + points(1.055, 0.58)[::-1],
            -0.628,
            0.628,
            "lake stone",
            g.rng.uniform(0.74, 0.98),
        )
    g.part("Spandrels and crowned deck")

    def deck(x):
        return 0.68 + 0.275 * np.cos(np.pi * x / 2.86)

    xs = np.linspace(-1.40, 1.40, 39)
    foot = 0.27 + 0.58 * np.sqrt(np.maximum(0, 1 - (xs / 1.055) ** 2))
    for i, (a, b) in enumerate(zip(xs, xs[1:])):
        extrude_xz(
            [(a, foot[i] - 0.005), (b, foot[i + 1] - 0.005), (b, deck(b)), (a, deck(a))],
            -0.602,
            0.602,
            "blue flag",
            0.83,
        )
    for a, b in zip(xs[::2], xs[2::2]):
        for y0, y1 in [(-0.64, -0.21), (-0.21, 0.21), (0.21, 0.64)]:
            block(
                g,
                rectangle(a + 0.002, b - 0.002, y0 + 0.003, y1 - 0.003),
                min(deck(a), deck(b)) - 0.021,
                lambda x, y: deck(x) + 0.037,
                "lake stone",
                g.rng.uniform(0.81, 0.98),
                0.005,
            )
    g.part("Post bases and framed parapets")
    for side in [-1, 1]:
        y = side * 0.56
        posts = np.linspace(-1.27, 1.27, 5)
        for x in posts:
            z = deck(x) + 0.029
            g.box(x, y, z, 0.109, 0.115, 0.33, "granite", r=0.010)
            g.box(x, y, z + 0.322, 0.134, 0.14, 0.04, "lake stone", r=0.012)
            g.cylinder((x, y, z + 0.359), (x, y, z + 0.405), 0.057, "granite", 8, rt=0.024)
        for a, b in zip(posts, posts[1:]):
            for h, d in [(0.13, 0.028), (0.255, 0.037)]:
                extrude_xz(
                    [
                        (a, deck(a) + h),
                        (b, deck(b) + h),
                        (b, deck(b) + h + d),
                        (a, deck(a) + h + d),
                    ],
                    y - 0.028,
                    y + 0.028,
                    "lake stone",
                )
    water(g, -1.43, 1.43, -0.80, 0.80, 0.083)
