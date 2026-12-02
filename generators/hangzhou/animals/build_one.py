"""Build one animal with local sources. This launcher uses only Python's standard library."""
import argparse
import os
from pathlib import Path
import shutil
import subprocess
import sys


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("asset_id")
    parser.add_argument("output")
    args = parser.parse_args()
    output = Path(args.output).expanduser().resolve()
    if output.suffix.lower() != ".glb":
        parser.error("output must end in .glb")
    script = Path(__file__).resolve().with_name("animals.py")
    for python in dict.fromkeys([sys.executable, shutil.which("python3.12"), shutil.which("python3.11")]):
        if python and subprocess.run([python, "-c", "import numpy"], capture_output=True).returncode == 0:
            return subprocess.call([python, str(script), args.asset_id, os.fspath(output)])
    blender = shutil.which("blender") or "/Applications/Blender.app/Contents/MacOS/Blender"
    if Path(blender).is_file():
        return subprocess.call([blender, "-b", "--factory-startup", "--python-exit-code", "1",
                                "-P", str(script), "--", args.asset_id, os.fspath(output)])
    parser.error("Install numpy (python3 -m pip install numpy), or install Blender.")


if __name__ == "__main__":
    sys.exit(main())
