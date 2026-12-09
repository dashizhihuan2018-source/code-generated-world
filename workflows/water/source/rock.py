"""Vertical PBR projection on exposed rock faces."""
import io
from pathlib import Path
import numpy as np
from PIL import Image

DATA=Path(__file__).parent/'rock'


def apply_cliffs(glb,faces,wet,positions,normals,photo):
    """Split steep bank faces off the overhead atlas, preserving topology and triangle count."""
    flat_p=positions.reshape(-1,3)
    flat_n=normals.reshape(-1,3)
    face_n=flat_n[faces].mean(axis=1)
    cliff=(~wet)&(face_n[:,1]<.73)
    if not np.any(cliff):
        return [],cliff
    gl=glb.j
    rgb=np.asarray(photo.resize(positions.shape[0:2],Image.Resampling.LANCZOS),dtype=float).reshape(-1,3)/255
    channels={}
    for channel in ['Diffuse','nor_gl','arm']:
        img=(DATA/(channel+'.jpg')).read_bytes()
        if channel=='Diffuse':
            # The source scan provides micro-albedo. Each location supplies its own rock colour.
            v=np.asarray(Image.open(io.BytesIO(img)).convert('L'),dtype=float)
            tile=Image.fromarray(np.uint8(np.clip((v-np.median(v))*.60+200,87,250)))
            mem=io.BytesIO();tile.convert('RGB').save(mem,'JPEG',quality=92);img=mem.getvalue()
        channels[channel]=glb.texture(img,'image/jpeg','Rock Face 03 / '+channel,True)
    material=len(gl['materials'])
    gl['materials'].append(dict(name='Outcrop / Rock Face 03',pbrMetallicRoughness=dict(
        baseColorTexture=dict(index=channels['Diffuse']),metallicFactor=0,roughnessFactor=.82,
        metallicRoughnessTexture=dict(index=channels['arm'])),normalTexture=dict(index=channels['nor_gl'],scale=.76)))
    primitives=[]
    for x_axis in (False,True):
        selected=cliff&((np.abs(face_n[:,2])>=np.abs(face_n[:,0]))==x_axis)
        if not selected.any():
            continue
        ids,indices=np.unique(faces[selected].ravel(),return_inverse=True)
        pos=flat_p[ids];norm=flat_n[ids]
        axis=np.array([1.,0.,0.]) if x_axis else np.array([0.,0.,1.])
        tan=axis-norm*(norm@axis)[:,None]
        tan/=np.maximum(1e-10,np.linalg.norm(tan,axis=1)[:,None])
        w=np.where(np.cross(norm,tan)[:,1]<0,1,-1)
        tangent=np.column_stack((tan,w))
        tc=np.stack((pos@axis,-pos[:,1]),axis=1)/2.70
        tint=np.clip((rgb[ids]**2.2)*1.6,.041,.99)
        attrs=dict(POSITION=glb.attribute(pos,'VEC3'),NORMAL=glb.attribute(norm,'VEC3'),
           TANGENT=glb.attribute(tangent,'VEC4'),COLOR_0=glb.attribute(tint,'VEC3'),TEXCOORD_0=glb.attribute(tc,'VEC2'))
        primitives.append(dict(attributes=attrs,indices=glb.attribute(indices,'SCALAR',True),material=material,mode=4))
    return primitives,cliff
