"""Make a small density field for a web preview of an OpenVDB file with Blender 5."""
import gzip
import json
import sys
from pathlib import Path

import numpy as np
import openvdb

src, target = map(Path,sys.argv[sys.argv.index('--')+1:])
grid = openvdb.read(str(src),'density')
lo, hi = map(np.array,grid.evalActiveVoxelBoundingBox())
shape = hi-lo+1
step = max(1,int(np.ceil(max(shape)/144)))
smallshape=(shape+step-1)//step
small=np.zeros(smallshape.astype(int), dtype=np.float32)
# Process slabs so source fields with long axes do not allocate a full dense volume.
for i in range(smallshape[0]):
    start=i*step
    width=min(step,shape[0]-start)
    slab=np.zeros((width,shape[1],shape[2]),dtype=np.float32)
    grid.copyToArray(slab,tuple(map(int,lo+np.array([start,0,0]))))
    reduced=np.max(slab,axis=0)
    small[i]=np.maximum.reduceat(np.maximum.reduceat(reduced,np.arange(0,shape[1],step),axis=0),np.arange(0,shape[2],step),axis=1)
active=small[small>0]
scale=max(float(np.percentile(active,99.5)),1e-8)
# Blender Z-up -> Y-up. Three's texture byte order is X fastest.
field=np.flip(small,axis=1).transpose(1,2,0)
encoded=np.rint(np.sqrt(np.clip(field/scale,0,1))*255).astype(np.uint8)
target.parent.mkdir(parents=True,exist_ok=True)
target.write_bytes(gzip.compress(encoded.tobytes(),compresslevel=9,mtime=0))
extent=shape*np.array(grid.transform.voxelSize())
target.with_suffix('.json').write_text(json.dumps({'shape':list(map(int,[smallshape[0],smallshape[2],smallshape[1]])),'extent':list(map(float,[extent[0],extent[2],extent[1]]))}))
