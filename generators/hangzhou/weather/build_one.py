"""Public, Python-stdlib build entry point."""
import argparse
import os
from pathlib import Path
import shutil
import platform
import subprocess
import sys
sys.dont_write_bytecode = True
import tempfile
from catalog import BY_ID, VOLUMES

SOURCE = Path(__file__).resolve().parent


def blender():
    executable = shutil.which('blender') or '/Applications/Blender.app/Contents/MacOS/Blender'
    if not Path(executable).is_file():
        raise SystemExit('Blender 5.2 LTS is required. Add blender to PATH.')
    return executable


def run():
    parser = argparse.ArgumentParser()
    parser.add_argument('id', choices=BY_ID)
    parser.add_argument('output', type=Path)
    args = parser.parse_args()
    expected = '.vdb' if BY_ID[args.id][0] in VOLUMES else '.glb'
    if not args.output.is_absolute() or args.output.suffix.lower() != expected:
        parser.error('Expected an absolute output path ending in '+expected)
    args.output.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=args.output.parent) as staging:
        target = Path(staging)/('asset'+expected)
        executable=blender()
        engine=[executable, '-b', '-noaudio', '-t', '4', '--factory-startup',
                '--python-exit-code', '1', '-P', str(SOURCE/'make.py')]
        if expected=='.vdb' and platform.system()=='Darwin':
            # The Mac bundle ships a full Python interpreter with OpenVDB.
            # It can write the grid without initializing the Blender GUI/audio system.
            bundle=Path(executable).resolve().parent.parent/'Resources'
            if not bundle.is_dir() and executable in ('/usr/local/bin/blender','/opt/homebrew/bin/blender'):
                bundle=Path('/Applications/Blender.app/Contents/Resources')
            candidates=sorted(bundle.glob('5.2/python/bin/python3.[0-9]*'))
            if candidates:
                engine=[str(candidates[-1]), '-B', str(SOURCE/'make.py')]
        subprocess.run([*engine,'--',args.id,str(target)],check=True)
        if target.stat().st_size >= 95*1024**2:
            raise SystemExit('Model exceeds 95 MiB')
        os.replace(target,args.output)


if __name__ == '__main__':
    run()
