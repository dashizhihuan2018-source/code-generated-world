"""Download the original Blender file and its referenced maps to an editable directory."""
import argparse
import hashlib
import json
from pathlib import Path
import subprocess

parser = argparse.ArgumentParser()
parser.add_argument('asset', help='e.g. street_lamp_01')
parser.add_argument('destination', type=Path)
args = parser.parse_args()
record = json.loads((Path(__file__).resolve().parent / args.asset / 'upstream.json').read_text())
blend = record['blend']['blend']
for name, entry in [(blend['url'].rsplit('/',1)[-1], blend), *blend.get('include', {}).items()]:
    target = args.destination / name
    target.parent.mkdir(parents=True, exist_ok=True)
    partial = target.with_suffix(target.suffix + '.part')
    subprocess.run(['curl', '-A', 'CityPropKit-editor/1.0', '-fLsS', '--retry', '2',
                    '--max-time', '180', entry['url'], '-o', str(partial)], check=True)
    data = partial.read_bytes()
    if 'md5' in entry and hashlib.md5(data).hexdigest() != entry['md5']:
        raise ValueError(f'Checksum failed for {target}')
    if name.endswith('.blend') and not data:
        raise ValueError(f'Empty Blender source: {target}')
    partial.replace(target)
    print(target)
