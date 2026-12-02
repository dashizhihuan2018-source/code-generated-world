"""Build one street prop from source, without a template file or network."""
import os
from pathlib import Path
import shutil
import subprocess
import sys

ROOT = Path(__file__).resolve().parent


def blender():
    candidates = [os.environ.get('BLENDER_BIN'), shutil.which('blender'),
                  '/Applications/Blender.app/Contents/MacOS/Blender']
    for candidate in candidates:
        if candidate and os.access(candidate, os.X_OK):
            return candidate
    raise SystemExit('Install Blender 5.2 or set BLENDER_BIN to the Blender executable.')


if __name__ == '__main__':
    if len(sys.argv) != 3:
        raise SystemExit('Usage: python3 build_one.py <full-asset-id> <absolute-path.glb>')
    output = Path(sys.argv[2])
    if not output.is_absolute() or output.suffix.lower() != '.glb':
        raise SystemExit('The output must be an absolute .glb path.')
    output.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run([blender(), '-noaudio', '-b', '-t', '2', '--factory-startup', '--python-exit-code', '1',
                    '-P', str(ROOT/'generate.py'), '--', sys.argv[1], str(output)], check=True)
