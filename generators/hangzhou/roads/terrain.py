"""Four landforms: agricultural contour, mountain ford, wetland bund and earthwork section."""

import numpy as np
from toolkit import ground, water, reed, pebble, block, rectangle
from geometry import strips


def tea_brush(g, x, y, z):
    # A low scaffold branches twice. Alternate leaves are attached at separated nodes.
    verts, faces, colors, uv = [], [], [], []
    foot = np.array([x, y, z - 0.015])
    for cane in range(5):
        a = cane * 2.4 + g.rng.uniform(-0.32, 0.32)
        direction = np.array([np.cos(a), np.sin(a), 0])
        fork = foot + direction * g.rng.uniform(0.057, 0.106) + [0, 0, g.rng.uniform(0.135, 0.201)]
        g.cylinder(foot, fork, 0.011, "larch", 8, 0.68, rt=0.0065)
        for sign in (-1, 1):
            angle = a + sign * g.rng.uniform(0.29, 1.05)
            axis = np.array([np.cos(angle), np.sin(angle), 0])
            tip = fork + axis * g.rng.uniform(0.07, 0.15) + [0, 0, g.rng.uniform(0.097, 0.193)]
            g.cylinder(fork, tip, 0.0056, "larch", 8, 0.74, rt=0.0021)
            for j, t in enumerate(np.linspace(0.22, 0.98, 5)):
                start = fork + (tip - fork) * t
                bearing = angle + (1 if j % 2 else -1) * g.rng.uniform(0.55, 1.43)
                d = np.array([np.cos(bearing), np.sin(bearing), 0])
                side = np.array([-d[1], d[0], g.rng.uniform(-0.29, 0.29)])
                young = j == 4
                length = g.rng.uniform(0.047, 0.069) if young else g.rng.uniform(0.079, 0.128)
                width = length * g.rng.uniform(0.166, 0.229)
                rise = g.rng.uniform(0.44, 0.81) if young else g.rng.uniform(-0.15, 0.39)
                bend = g.rng.uniform(0.09, 0.27)
                twist = g.rng.uniform(-0.20, 0.20)
                k = len(verts)
                coords = np.linspace(0, 1, 8)
                for tt in coords:
                    coord = tt * 0.976 + 0.012
                    envelope = np.sin(np.pi * coord) ** 0.73 * (0.84 + 0.25 * tt)
                    center = (
                        start
                        + length * (tt * d + side * 0.048 * np.sin(tt * np.pi))
                        + [0, 0, length * (tt * rise + bend * np.sin(tt * np.pi))]
                    )
                    for v in [-1, 0, 1]:
                        verts.append(
                            center
                            + side * (width * envelope * v)
                            + [0, 0, width * envelope * (0.20 * (1 - abs(v)) + twist * v * tt)]
                        )
                        uv.append([tt, 0.5 + 0.5 * v])
                tones = (
                    np.array([0.93, 0.99, 0.66]) if young else np.array([0.72, 0.82, 0.67])
                ) * g.rng.uniform(0.73, 1.0)
                for u in range(len(coords) - 1):
                    for v in range(2):
                        h = k + 3 * u + v
                        faces.extend([(h, h + 3, h + 4), (h, h + 4, h + 1)])
                        colors.extend([tones, tones])
    g.add(verts, faces, "tea leaf", np.array(colors)[:, None, :], uv=uv, smooth=True)


def tea(g):
    def curve(x):
        return 0.105 * np.sin(1.76 * x) + 0.039 * x

    def elevation(x, y):
        t = y - curve(x)
        return (
            0.102
            + 0.26 / (1 + np.exp(-21 * (t + 0.72)))
            + 0.30 / (1 + np.exp(-22 * (t - 0.36)))
            - 0.068 * np.exp(-(((t + 0.17) / 0.18) ** 2))
            + 0.019 * np.sin(8 * x + 2 * y)
            + 0.009 * np.sin(17 * y - 6 * x)
        )

    g.part("Curving paths and terrace banks")
    ground(g, -1.47, 1.47, -1.06, 1.05, elevation, "damp loam", 80, 62)
    g.part("Terrace toe stones")
    x = -1.42
    while x < 1.39:
        w = g.rng.uniform(0.050, 0.154)
        y = curve(x) + g.rng.uniform(0.19, 0.31)
        thickness = w * g.rng.uniform(0.44, 0.77)
        pebble(
            g,
            x,
            y,
            elevation(x, y) + thickness * g.rng.uniform(-0.64, 0.19),
            w,
            w * g.rng.uniform(0.57, 0.91),
            thickness,
            "blue flag",
            False,
        )
        if g.rng.random() < 0.58:
            yy = y - 0.067
            pebble(
                g,
                x + 0.051,
                yy,
                elevation(x + 0.051, yy) - 0.004,
                0.037,
                0.026,
                0.018,
                "blue flag",
            )
        x += w * g.rng.uniform(1.55, 2.45)
    for k, row in enumerate([-0.83, 0.64]):
        g.part("Spring tea shoots on contour " + str(k + 1))
        for x in np.linspace(-1.31, 1.31, 16):
            y = curve(x) + row + g.rng.uniform(-0.025, 0.025)
            tea_brush(g, x, y, elevation(x, y))
    g.part("Embedded foot stones")
    for j in range(13):
        x = -1.35 + 0.22 * j
        y = curve(x) - 0.18 + 0.044 * np.sin(2.1 * j)
        pebble(g, x, y, elevation(x, y) - 0.015, 0.072, 0.050, 0.027, "lake stone")


def ford(g):
    def bed(x, y):
        center = 0.11 * np.sin(2 * y) + 0.07 * y
        dist = abs(x - center)
        return (
            0.065
            + 0.26 / (1 + np.exp(-10 * (dist - 0.92)))
            + 0.023 * np.sin(9 * x + 5 * y)
            + 0.012 * np.sin(18 * y - 7 * x)
        )

    g.part("Mountain stream bed and banks")
    ground(g, -1.53, 1.53, -0.99, 0.99, bed, "wet gravel")
    g.part("Shallow running water")
    water(g, -1.49, 1.49, -0.99, 0.99, 0.151, "stream water")
    g.part("Seven rising steps across the channel")
    for j, x in enumerate(np.linspace(-1.29, 1.27, 7)):
        y = 0.24 * np.sin(2.5 * x) - 0.08 * x
        # The surface rises out of a narrow buried foot, broadens below the
        # waterline and rolls over into a worn, tilted walking surface.
        rx, ry, chip, orient = [
            (0.24, 0.18, 0.12, 0.5),
            (0.19, 0.23, 0.23, -0.42),
            (0.233, 0.138, 0.06, 0.27),
            (0.177, 0.225, 0.30, -0.63),
            (0.227, 0.155, 0.16, 0.71),
            (0.196, 0.202, 0.28, 0.21),
            (0.224, 0.177, 0.09, -0.51),
        ][j]
        n = 48
        theta = np.arange(n) * 2 * np.pi / n
        foot = max(0.010, bed(x, y) - 0.072)
        top = max(0.207, bed(x, y) + 0.048) + 0.019 * np.sin(1.9 * j)
        theta_chip = -1.6 + 0.68 * np.sin(2.3 * j)
        da = np.angle(np.exp(1j * (theta - theta_chip)))
        broken = np.exp(-((da / g.rng.uniform(0.20, 0.43)) ** 2))
        lobes = 1 + 0.115 * np.cos(3 * theta + 0.66 * j) + 0.043 * np.sin(5 * theta - 1.1 * j)
        rings = []
        for h, r in [
            (0, 0.40),
            (0.10, 0.63),
            (0.26, 0.84),
            (0.46, 1.00),
            (0.62, 1.018),
            (0.76, 0.958),
            (0.86, 0.852),
            (0.932, 0.689),
            (0.973, 0.455),
            (0.997, 0.234),
            (1, 0.052),
        ]:
            radial = r * lobes * (1 - chip * broken * (0.35 + 0.65 * h))
            u = rx * radial * np.cos(theta)
            v = ry * radial * np.sin(theta)
            px = (
                x
                + u * np.cos(orient)
                - v * np.sin(orient)
                + rx * (0.46 - h) * 0.21 * np.sin(1.6 * j)
            )
            py = y + u * np.sin(orient) + v * np.cos(orient) + ry * (0.40 - h) * 0.22
            z = foot + (top - foot) * h + 0.085 * h * (px - x) - 0.112 * h * (py - y) * np.cos(j)
            z += (
                r
                * h
                * (
                    0.009 * np.sin(2 * theta + 0.9 * j)
                    - 0.015 * broken
                    + 0.004 * np.sin(5 * theta + 0.4 * j)
                )
            )
            rings.append(np.column_stack([px, py, z]))
        verts = np.concatenate(rings)
        f = (
            strips(n, len(rings))
            + [(0, i + 1, i) for i in range(1, n - 1)]
            + [(10 * n, 10 * n + i, 10 * n + i + 1) for i in range(1, n - 1)]
        )
        f = np.asarray(f)
        wet = np.clip((verts[:, 2] - 0.138) / 0.043, 0, 1)
        shade = (0.57 + 0.32 * wet)[f, None] * np.array([0.94, 1, 0.95])
        g.add(verts, f, "blue flag" if j in (0, 2, 3, 6) else "lake stone", shade, smooth=True)
    g.part("Shore gravel and reeds")
    for j in range(110):
        x = g.rng.uniform(-1.42, 1.42)
        y = g.rng.uniform(-0.91, 0.91)
        if abs(y - (0.24 * np.sin(2.5 * x) - 0.08 * x)) < 0.22:
            continue
        w = g.rng.uniform(0.021, 0.093)
        pebble(
            g,
            x,
            y,
            bed(x, y) + w * 0.07,
            w,
            w * 0.72,
            w * 0.53,
            "lake stone" if j % 3 else "wet gravel",
        )
        if j % 5 == 0 and abs(x) > 1.02:
            reed(g, x, y, bed(x, y), 0.15)


def pond(g):
    def surface(x, y):
        return (
            0.065
            + 0.376 * np.exp(-((abs(y - 0.085 * np.sin(2 * x)) / 0.46) ** 3))
            + 0.016 * np.sin(10 * x + 4 * y)
            + 0.009 * np.sin(22 * y)
        )

    g.part("Earth ridge parted by sluice")
    for a, b in [(-1.46, -0.214), (0.214, 1.46)]:
        ground(g, a, b, -0.88, 0.88, surface, "damp loam", 46, 39)
    g.part("Upper and lower ponds")
    water(g, -1.46, 1.46, -1.01, -0.045, 0.177)
    water(g, -1.46, 1.46, -0.045, 1.01, 0.216)
    g.part("Guide posts and removable sluice boards")
    for x in [-0.215, 0.215]:
        for y in [-0.108, 0.008]:
            g.box(x, y, 0.062, 0.088, 0.067, 0.556, "larch", 0.72, r=0.007)
        g.box(x, -0.052, 0.543, 0.119, 0.221, 0.031, "iron", r=0.007)
    for i in range(3):
        g.box(0, -0.048, 0.114 + i * 0.077, 0.434, 0.043, 0.075, "larch", 0.79 + i * 0.05, r=0.005)
    for x in [-0.12, 0.12]:
        g.box(x, -0.079, 0.138, 0.026, 0.021, 0.251, "iron", r=0.004)
    g.part("Narrow crossing on ledgers")
    for y in [-0.17, 0.21]:
        g.box(0, y, 0.410, 0.74, 0.078, 0.065, "larch", 0.70, r=0.006)
    for j in range(6):
        x = -0.302 + j * 0.121
        g.box(x, 0.024, 0.475, 0.115, 0.535, 0.039, "larch", g.rng.uniform(0.73, 0.94), r=0.006)
        for y in [-0.17, 0.21]:
            g.cylinder((x, y, 0.510), (x, y, 0.517), 0.008, "iron", 10)
    g.part("Sedges and eroding margins")
    for j in range(46):
        x = g.rng.uniform(-1.43, 1.43)
        if abs(x) < 0.39:
            continue
        y = g.rng.choice([-1, 1]) * g.rng.uniform(0.35, 0.59) + 0.04 * np.sin(2 * x)
        reed(g, x, y, surface(x, y), g.rng.uniform(0.11, 0.25))


def dam(g):
    g.part("Weathered outer soil around teaching cut")

    # The show face retreats at its centre, exposing reed-wrapped mud bodies.
    def soil(x, y):
        return (
            0.13
            + 0.67 * (1 - (np.abs(x) / 1.44) ** 3) * (0.79 + 0.21 * np.cos(2.8 * y))
            + 0.037 * np.sin(6 * x + 3 * y)
            + 0.021 * np.sin(11 * y - 4 * x)
        )

    ground(g, -1.40, 1.40, -0.12, 0.81, soil, "yellow earth", 78, 48)
    ground(
        g,
        -1.40,
        1.40,
        -0.76,
        -0.12,
        lambda x, y: 0.07 + 0.047 * ((y + 0.76) / 0.64) + 0.012 * np.cos(6 * x),
        "damp loam",
        60,
        20,
    )
    g.part("Staggered clay cores and reed wrapping")
    for layer in range(4):
        half = 1.25 - layer * 0.136
        count = 7 - layer
        cell = 2 * half / count
        edges = np.linspace(-half, half, count + 1)
        edges[1:-1] += g.rng.uniform(-0.05, 0.05, count - 1)
        for i, (left, right) in enumerate(zip(edges, edges[1:])):
            x = (left + right) / 2
            y = -0.247 + layer * 0.026 + g.rng.uniform(-0.028, 0.028)
            z = 0.161 + layer * 0.142 + 0.019 * np.cos(3 * x) + 0.010 * np.sin(5 * x + layer)
            rx = (right - left) * 0.505
            ry = g.rng.uniform(0.15, 0.207)
            rz = 0.109
            phase = g.rng.uniform(0, 2 * np.pi)
            lean = g.rng.uniform(-0.14, 0.14)

            def envelope(theta, v):
                # Squared lateral contacts and pressure-flattened top and bottom,
                # with a distinct sloping bedding plane shared by dirt and fibers.
                radius = (np.maximum(0, 1 - np.abs(v) ** 3.45)) ** (1 / 3.45)
                c = np.cos(theta)
                s = np.sin(theta)
                u = rx * np.sign(c) * abs(c) ** 0.73 * radius
                w = ry * np.sign(s) * abs(s) ** 0.80 * radius
                face = (
                    1
                    + 0.050 * np.sin(theta * 3 + phase)
                    + 0.032 * np.sin(theta * 7 + 1.7 * v + phase)
                )
                u = u * face + 0.013 * v * np.sin(phase)
                w = w * face + 0.010 * v * np.cos(phase)
                exposed = np.maximum(0, -s)
                w += 0.009 * np.sin(6 * theta + 4 * v + phase) * exposed
                h = (
                    rz * np.clip(v, -0.68, 0.68)
                    + lean * u
                    + 0.041 * w
                    + 0.007 * np.cos(2 * theta + phase) * radius
                )
                return np.stack(np.broadcast_arrays(x + u, y + w, z + h), axis=-1)

            a = np.arange(40) * 2 * np.pi / 40
            rings = [
                envelope(a, v)
                for v in [
                    -0.9999,
                    -0.96,
                    -0.86,
                    -0.69,
                    -0.38,
                    -0.05,
                    0.26,
                    0.53,
                    0.69,
                    0.85,
                    0.96,
                    0.9999,
                ]
            ]
            f = strips(len(a), len(rings)) + [(0, j + 1, j) for j in range(1, len(a) - 1)]
            k = (len(rings) - 1) * len(a)
            f.extend([(k, k + j, k + j + 1) for j in range(1, len(a) - 1)])
            g.add(np.concatenate(rings), f, "damp loam", g.rng.uniform(0.72, 0.95), smooth=True)
            # Broken straw mats cling to the exposed face in overlapping sheaves.
            # The ends extend freely past the clay and fan out at the contact seam.
            for bundle in range(g.rng.integers(3, 6)):
                center = -np.pi / 2 + g.rng.uniform(-1.04, 0.98)
                diagonal = g.rng.uniform(0.37, 1.17) * (1 if layer % 2 else -1)
                lo = g.rng.uniform(-0.86, -0.19)
                hi = g.rng.uniform(0.42, 0.93)
                for strand in range(g.rng.integers(3, 6)):
                    delta = g.rng.uniform(-0.080, 0.08)
                    v = np.linspace(
                        lo + g.rng.uniform(-0.12, 0.11), hi + g.rng.uniform(-0.08, 0.06), 11
                    )
                    theta = (
                        center
                        + delta
                        + diagonal * v
                        + 0.039 * np.sin(4 * v + phase + strand * 0.28)
                    )
                    pts = envelope(theta, np.clip(v, -0.98, 0.985))
                    pts[:, 1] -= 0.0018
                    pts[-2:, 0] += np.array([0.002, 0.007]) * np.sin(phase + strand)
                    pts[-1, 1] -= g.rng.uniform(0.004, 0.013)
                    pts[-1, 2] += g.rng.uniform(0.002, 0.013)
                    g.line(
                        pts, g.rng.uniform(0.0013, 0.0027), "straw", 5, g.rng.uniform(0.61, 0.98)
                    )
            # Longitudinal remnants tie strands back around a shoulder.
            for band in range(2):
                ang = np.linspace(
                    -2.98 + g.rng.uniform(-0.23, 0.23), 0.25 + g.rng.uniform(-0.31, 0.25), 22
                )
                v = g.rng.uniform(-0.48, 0.47) + 0.19 * np.sin(ang * 1.3 + phase + band)
                pts = envelope(ang, v)
                pts[:, :2] += 0.002 * np.column_stack([np.cos(ang), np.sin(ang)])
                g.line(pts, 0.0028, "straw", 6, g.rng.uniform(0.72, 0.96))
    g.part("Loose clay crumbs at cut toe")
    for j in range(48):
        x = g.rng.uniform(-1.2, 1.2)
        y = g.rng.uniform(-0.61, -0.43)
        w = g.rng.uniform(0.012, 0.052)
        pebble(g, x, y, 0.082 + w * 0.11, w, w * 0.68, w * 0.53, "yellow earth")
