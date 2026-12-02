"""Build a single original road asset using Blender's bundled Python."""

import argparse
import os
from pathlib import Path
import shutil
import subprocess
import tempfile
import sys


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("id")
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    if not args.output.is_absolute() or args.output.suffix.lower() != ".glb":
        parser.error("output must be an absolute .glb path")
    blender = shutil.which("blender") or "/Applications/Blender.app/Contents/MacOS/Blender"
    binary = Path(blender).resolve()
    candidates = []
    for executable in dict.fromkeys(
        [binary, Path("/Applications/Blender.app/Contents/MacOS/Blender")]
    ):
        if not executable.is_file():
            continue
        for root in (executable.parent.parent / "Resources", executable.parent):
            candidates.extend(sorted(root.glob("*/python/bin/python3.*"), reverse=True))
            candidates.extend(sorted(root.glob("*/python/bin/python.exe"), reverse=True))
    candidates.append(Path(sys.executable))
    for candidate in candidates:
        if not candidate.is_file():
            continue
        ok = subprocess.run(
            [str(candidate), "-I", "-c", 'import numpy;assert numpy.__version__=="2.3.4"'],
            capture_output=True,
        )
        if ok.returncode == 0:
            break
    else:
        parser.error(
            "Install Blender 5.2 (bundled NumPy 2.3.4) or install numpy==2.3.4 for Python 3.11+."
        )
    args.output.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=args.output.parent) as tmp:
        target = Path(tmp) / "model.glb"
        script = Path(__file__).resolve().with_name("generate.py")
        subprocess.run(
            [str(candidate), "-I", "-B", str(script), "--", args.id, str(target)], check=True
        )
        os.replace(target, args.output)


if __name__ == "__main__":
    main()
