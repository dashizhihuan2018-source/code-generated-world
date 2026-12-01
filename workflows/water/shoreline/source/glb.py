"""Minimal indexed, embedded glTF writer and UV-preserving scan importer."""
import copy
import io
import json
import struct
from pathlib import Path
import numpy as np
from PIL import Image
import meshoptimizer
from acquire import CACHE

def unit(v):
    return v/np.maximum(np.linalg.norm(v,axis=-1,keepdims=True),1e-12)


def tangent_basis(pos,nor,uv,faces):
    a,b,c=faces.T
    e1,e2=pos[b]-pos[a],pos[c]-pos[a]
    t1,t2=uv[b]-uv[a],uv[c]-uv[a]
    det=t1[:,0]*t2[:,1]-t1[:,1]*t2[:,0]
    inv=np.divide(1,det,out=np.zeros_like(det),where=np.abs(det)>1e-9)
    tan=(e1*t2[:,1,None]-e2*t1[:,1,None])*inv[:,None]
    bit=(e2*t1[:,0,None]-e1*t2[:,0,None])*inv[:,None]
    ts=np.zeros_like(pos);bs=np.zeros_like(pos)
    for ids in (a,b,c):
        np.add.at(ts,ids,tan);np.add.at(bs,ids,bit)
    ts-=nor*np.sum(nor*ts,axis=1)[:,None]
    missing=np.linalg.norm(ts,axis=1)<1e-8
    axis=np.eye(3)[np.argmin(np.abs(nor[missing]),axis=1)]
    ts[missing]=np.cross(nor[missing],axis)
    ts=unit(ts)
    sign=np.where((np.cross(nor,ts)*bs).sum(axis=1)<0,-1,1)
    return np.column_stack((ts,sign))


class Scene:
    def __init__(self,name,extras):
        self.bin=bytearray();self.cache={};self.count=0
        self.doc=dict(asset=dict(version='2.0',generator='Shoreline prefab builder',copyright='CC0 scan credits and authoring notes are in extras'),scene=0,
            scenes=[{'nodes':[0]}],nodes=[dict(name=name,children=[])],meshes=[],materials=[],images=[],textures=[],
            samplers=[dict(wrapS=10497,wrapT=10497,magFilter=9729,minFilter=9987)],buffers=[{}],bufferViews=[],accessors=[],extras=extras,
            extensionsUsed=['KHR_materials_clearcoat','KHR_materials_ior','KHR_materials_specular'])

    def view(self,raw,**attrs):
        self.bin.extend(b'\0'*(-len(self.bin)%4)); idx=len(self.doc['bufferViews'])
        self.doc['bufferViews'].append(dict(buffer=0,byteOffset=len(self.bin),byteLength=len(raw),**attrs));self.bin.extend(raw);return idx

    def acc(self,arr,idx=False):
        a=np.asarray(arr)
        if idx:
            fmt='<u2' if np.max(a)<65536 else '<u4';kind='SCALAR'; ct=5123 if fmt=='<u2' else 5125
        else:fmt='<f4';kind='VEC'+str(a.shape[1]);ct=5126
        a=np.ascontiguousarray(a,dtype=fmt)
        view=self.view(a.tobytes(),target=34963 if idx else 34962)
        access=dict(bufferView=view,count=len(a),componentType=ct,type=kind)
        if kind=='VEC3':access.update(min=a.min(axis=0).tolist(),max=a.max(axis=0).tolist())
        i=len(self.doc['accessors']);self.doc['accessors'].append(access);return i

    def tex(self,key,data,mime='image/jpeg'):
        if key in self.cache:return self.cache[key]
        i=len(self.doc['images']);self.doc['images'].append(dict(name=key,mimeType=mime,bufferView=self.view(data)))
        self.doc['textures'].append(dict(source=i,sampler=0));self.cache[key]=i;return i

    def mat(self,**props):
        m=len(self.doc['materials']);self.doc['materials'].append(props);return m

    def mesh(self,name,p,f,n,uv,mat,colors=None):
        faces=np.asarray(f,dtype=np.uint32).reshape(-1,3)
        used,compact=np.unique(faces,return_inverse=True);faces=compact.reshape(-1,3)
        p=np.asarray(p,dtype=float).reshape(-1,3)[used]
        n=unit(np.asarray(n,dtype=float).reshape(-1,3)[used])
        empty=np.linalg.norm(n,axis=1)<.5;n[empty]=(0,1,0)
        attrs=dict(POSITION=self.acc(p),NORMAL=self.acc(n))
        if uv is not None:
            uv=np.asarray(uv,dtype=float).reshape(-1,2)[used]
            attrs['TEXCOORD_0']=self.acc(uv)
            if 'normalTexture' in self.doc['materials'][mat]:
                attrs['TANGENT']=self.acc(tangent_basis(p,n,uv,faces))
        if colors is not None:
            colors=np.asarray(colors)
            attrs['COLOR_0']=self.acc(np.clip(colors.reshape(-1,colors.shape[-1])[used],0,1))
        ix=len(self.doc['meshes'])
        self.doc['meshes'].append(dict(name=name,primitives=[dict(attributes=attrs,indices=self.acc(faces.ravel(),True),material=mat,mode=4)]))
        return ix

    def place(self,mesh,name,**transform):
        self.doc['nodes'][0]['children'].append(len(self.doc['nodes']))
        self.doc['nodes'].append(dict(mesh=mesh,name=name,**transform))

    def save(self,file):
        self.doc['buffers'][0]['byteLength']=len(self.bin); self.bin.extend(b'\0'*(-len(self.bin)%4))
        j=json.dumps(self.doc,ensure_ascii=False,separators=(',',':'),allow_nan=False).encode()
        j+=b' '*(-len(j)%4)
        length=28+len(j)+len(self.bin)
        file.write_bytes(struct.pack('<4sII',b'glTF',2,length)+struct.pack('<I4s',len(j),b'JSON')+j+struct.pack('<I4s',len(self.bin),b'BIN\x00')+self.bin)


def scan_models(scene,key):
    folder=CACHE/key
    j=json.loads((folder/'model.gltf').read_text())
    buf=(folder/j['buffers'][0]['uri']).read_bytes()
    def read(id):
        a=j['accessors'][id];v=j['bufferViews'][a['bufferView']]
        dims={'VEC2':2,'VEC3':3,'VEC4':4,'SCALAR':1}[a['type']]
        fmt={5121:'u1',5123:'<u2',5125:'<u4',5126:'<f4'}[a['componentType']]
        item=np.dtype(fmt).itemsize
        return np.ndarray((a['count'],dims),dtype=fmt,buffer=buf,offset=v.get('byteOffset',0)+a.get('byteOffset',0),
             strides=(v.get('byteStride',dims*item),item)).copy()
    materials=[]
    for src in j['materials']:
        m=copy.deepcopy(src);pbr=m['pbrMetallicRoughness'];pbr['metallicFactor']=0
        def rehome(o):
            if isinstance(o,dict):
                if 'index' in o:
                    t=j['textures'][o['index']];uri=j['images'][t['source']]['uri']
                    o['index']=scene.tex(key+'/'+uri,(folder/uri).read_bytes(),'image/png' if uri.endswith('.png') else 'image/jpeg')
                else:
                    for value in o.values():rehome(value)
        rehome(m);materials.append(scene.mat(**m))
    out=[]
    for model in j['meshes']:
        prim=model['primitives'][0];a=prim['attributes'];pos=read(a['POSITION']);norm=read(a['NORMAL']);uv=read(a['TEXCOORD_0']);f=read(prim['indices']).ravel().astype('uint32')
        if len(f)>55000*3:
            dest=np.empty_like(f)
            count=meshoptimizer.simplify(dest,f,np.ascontiguousarray(pos,dtype='f4'),target_index_count=55000*3,target_error=.004)
            f=dest[:count]
        # Keep the scan's original UV and proportions. Centre it at its own footprint.
        lo,hi=pos.min(axis=0),pos.max(axis=0)
        pos=pos-np.array([(lo[0]+hi[0])/2,lo[1],(lo[2]+hi[2])/2])
        ix=scene.mesh(model['name'],pos,f,norm,uv,materials[prim.get('material',0)])
        out.append((ix,hi-lo))
    return out
