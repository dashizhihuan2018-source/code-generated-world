"""Build the compact, orbitable preview grids from the original OpenVDB fields."""
import gzip
import json
from pathlib import Path
import numpy as np
import openvdb

ROOT = Path(__file__).resolve().parents[1]
spec = {}
for source in sorted((ROOT/'models').glob('*.vdb')):
    grid = openvdb.read(str(source),'density')
    lo,hi = grid.evalActiveVoxelBoundingBox()
    size = np.array(hi)-lo+1
    field = np.zeros(size,dtype='f')
    grid.copyToArray(field,ijk=lo)
    scale = min(1,248/max(size))
    axes = [np.linspace(0,n-1,max(2,round(n*scale)),dtype='f') for n in size]
    # Separable linear resampling, preserving the original (possibly anisotropic) grid transform.
    for dim,axis in enumerate(axes):
        a=axis.astype(int)
        b=np.minimum(a+1,field.shape[dim]-1)
        shape=[1,1,1]
        shape[dim]=-1
        frac=(axis-a).astype('f').reshape(shape)
        field=np.take(field,a,axis=dim)*(1-frac)+np.take(field,b,axis=dim)*frac
    peak=float(np.max(field))
    payload=np.rint(np.sqrt(np.clip(field/peak,0,1))*255).astype('u1')
    name=source.stem+'.r8.gz'
    (ROOT/'web/grids'/name).write_bytes(gzip.compress(payload.tobytes(order='F'),mtime=0))
    extent=size*np.array(grid.transform.voxelSize())
    spec[source.stem]=dict(file='grids/'+name,dimensions=list(payload.shape),
                           extent=(extent/extent.max()).tolist(),peak=peak)
(ROOT/'web/grids.json').write_text(json.dumps(spec,indent=2)+'\n')
