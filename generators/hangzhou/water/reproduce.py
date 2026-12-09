"""Verify the single-asset launcher from a standalone copy of this source tree."""
from concurrent.futures import ThreadPoolExecutor
import hashlib
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile

root = Path(__file__).resolve().parent.parent
manifest = json.loads((root / 'manifest.json').read_text())
with tempfile.TemporaryDirectory(prefix='hz-water-source-') as directory:
    work = Path(directory)
    shutil.copytree(root / 'source', work / 'source',
                    ignore=shutil.ignore_patterns('__pycache__', 'node_modules', '.venv'))
    def check(row):
        file = work / 'output' / (row['id'] + '.glb')
        subprocess.run([sys.executable, '-B', 'build_one.py', row['id'], str(file)],
                       cwd=work / 'source', check=True, stdout=subprocess.DEVNULL,
                       env=dict(os.environ, OPENBLAS_NUM_THREADS='1', PYTHONDONTWRITEBYTECODE='1'))
        digest = hashlib.sha256(file.read_bytes()).hexdigest()
        if digest != row['hash']:
            raise ValueError(row['id'] + ' does not match its published SHA-256')
        file.unlink()
        return {'id': row['id'], 'rebuiltSha256': digest}
    with ThreadPoolExecutor(max_workers=2) as pool:
        results = list(pool.map(check, manifest))
(root / 'rebuild-check.json').write_text(json.dumps({'method': 'isolated source-only directory', 'results': results}, indent=2) + '\n')
print(len(results), 'exact source-only rebuilds')
