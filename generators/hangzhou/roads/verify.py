"""Check the published bundle and optionally rebuild from isolated sources."""

import argparse
import hashlib
import json
from pathlib import Path
import shutil
import struct
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor

from catalog import ASSETS


def verify(row, root, sandbox):
    key = row["id"]
    required = (
        "id",
        "name",
        "description",
        "structure",
        "file",
        "preview",
        "detail",
        "hash",
        "command",
    )
    assert all(row.get(field) for field in required), key
    asset = ASSETS[key]
    for field in ("scene", "season", "localSource", "localNote"):
        assert row[field] == getattr(asset, field), (key, field)
    assert row["localSource"].startswith("https://"), key
    assert row["file"] == f"models/{key}.glb", key
    data = (root / row["file"]).read_bytes()
    assert len(data) < 95 * 1024**2, key
    assert hashlib.sha256(data).hexdigest() == row["hash"], key
    assert struct.unpack_from("<4sII", data) == (b"glTF", 2, len(data)), key
    length, kind = struct.unpack_from("<I4s", data, 12)
    assert kind == b"JSON", key
    gltf = json.loads(data[20 : 20 + length])
    assert gltf["meshes"] and len(gltf["buffers"]) == 1 and "uri" not in gltf["buffers"][0], key
    assert all("bufferView" in image for image in gltf["images"]), key
    assert all("normalTexture" in material for material in gltf["materials"]), key
    for field, suffix in [("preview", ""), ("detail", "-detail")]:
        assert row[field] == f"previews/{key}{suffix}.webp", key
        img = (root / row[field]).read_bytes()
        assert img[:4] == b"RIFF" and img[8:12] == b"WEBP", row[field]
    if sandbox:
        target = sandbox / (key + ".glb")
        subprocess.run(
            [sys.executable, "-B", "build_one.py", key, str(target)],
            cwd=sandbox / "source",
            check=True,
            stdout=subprocess.DEVNULL,
        )
        assert hashlib.sha256(target.read_bytes()).hexdigest() == row["hash"], key
        target.unlink()
    print(f"{key}: {len(data) / 2**20:.2f} MiB", flush=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--rebuild", action="store_true")
    args = parser.parse_args()
    source = Path(__file__).resolve().parent
    root = source.parent
    rows = json.loads((root / "manifest.json").read_text())
    assert [row["id"] for row in rows] == list(ASSETS), "Missing or duplicate asset"
    with tempfile.TemporaryDirectory() as directory:
        sandbox = Path(directory) if args.rebuild else None
        if sandbox:
            (sandbox / "source").mkdir()
            for name in (
                "build_one.py",
                "generate.py",
                "catalog.py",
                "geometry.py",
                "materials.py",
                "toolkit.py",
                "masonry.py",
                "terrain.py",
            ):
                shutil.copyfile(source / name, sandbox / "source" / name)
        with ThreadPoolExecutor(max_workers=2) as pool:
            list(pool.map(lambda row: verify(row, root, sandbox), rows))
    print(f"Verified {len(rows)} assets.")


if __name__ == "__main__":
    main()
