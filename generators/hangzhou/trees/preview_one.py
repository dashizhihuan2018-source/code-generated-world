"""Render two WebP images from a delivered GLB, using Blender on PATH or macOS."""
import argparse
from pathlib import Path
import shutil
import subprocess

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("glb", type=Path)
parser.add_argument("directory", type=Path)
args = parser.parse_args()
blender = shutil.which("blender") or "/Applications/Blender.app/Contents/MacOS/Blender"
if not Path(blender).is_file():
    parser.exit(2, "Preview rendering requires Blender on PATH or in /Applications.\n")
subprocess.run([blender, "-b", "-noaudio", "-t", "8", "--python-exit-code", "3", "-P",
                str(Path(__file__).with_name("render.py").resolve()), "--",
                str(args.glb.resolve()), str(args.directory.resolve())], check=True)
