"""Download an editable Poly Haven 2K Blender project with its source textures."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import subprocess
import tempfile


def fetch(url, target):
    subprocess.run(["curl", "--fail", "--location", "--retry", "3",
                    "--proto", "=https", "--output", str(target), url], check=True)


def verified(path, record):
    if not path.is_file() or path.stat().st_size != record["size"]:
        return False
    with path.open("rb") as stream:
        return hashlib.file_digest(stream, "md5").hexdigest() == record["md5"]


def download(folder, name, record):
    path = (folder / name).resolve()
    if folder not in path.parents:
        raise ValueError("Unexpected upstream asset path")
    if verified(path, record):
        return
    path.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(dir=path.parent, delete=False) as temp:
        partial = Path(temp.name)
    try:
        fetch(record["url"], partial)
        if not verified(partial, record):
            raise IOError("Upstream checksum mismatch: " + name)
        os.replace(partial, path)
    finally:
        partial.unlink(missing_ok=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("asset", choices=[
        "fir_tree_01", "pine_tree_01", "island_tree_01", "island_tree_02",
        "island_tree_03", "jacaranda_tree", "tree_small_02",
        "quiver_tree_01", "quiver_tree_02",
    ])
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    folder = (args.output / args.asset).resolve()
    folder.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=folder) as scratch:
        files = Path(scratch) / "files.json"
        fetch("https://api.polyhaven.com/files/" + args.asset, files)
        model = json.loads(files.read_text())["blend"]["2k"]["blend"]
    download(folder, args.asset + "_2k.blend", model)
    for name, record in model["include"].items():
        download(folder, name, record)
    print(folder)


if __name__ == "__main__":
    main()
