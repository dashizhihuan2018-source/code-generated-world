"""Small dependency-free glTF 2.0 container writer for indexed PBR surfaces."""
import json
import struct
import numpy as np

def unit(v):
    return v / np.maximum(1e-15,np.linalg.norm(v,axis=1,keepdims=True))

class Model:
    def __init__(self,name,credits):
        self.bin=bytearray()
        self.doc={'asset':{'version':'2.0','generator':'Road and terrain survey kit','copyright':credits},
                  'scene':0,'scenes':[{'nodes':[0]}],'nodes':[{'name':name,'mesh':0}],
                  'meshes':[{'name':name,'primitives':[]}],'materials':[],'images':[],'textures':[],
                  'samplers':[{'magFilter':9729,'minFilter':9987,'wrapS':10497,'wrapT':10497}],
                  'bufferViews':[],'accessors':[]}
        self.image_cache={}
    def view(self,raw,target=None):
        self.bin.extend(b'\0'*(-len(self.bin)%4))
        info={'buffer':0,'byteOffset':len(self.bin),'byteLength':len(raw)}
        if target:info['target']=target
        self.bin.extend(raw)
        self.doc['bufferViews'].append(info)
        return len(self.doc['bufferViews'])-1
    def accessor(self,data,element,target,position=False):
        data=np.ascontiguousarray(data)
        types={np.dtype('float32'):5126,np.dtype('uint32'):5125,np.dtype('uint16'):5123}
        acc={'bufferView':self.view(data.tobytes(),target),'componentType':types[data.dtype],'count':len(data),'type':element}
        if position:acc.update(min=data.min(axis=0).tolist(),max=data.max(axis=0).tolist())
        self.doc['accessors'].append(acc)
        return len(self.doc['accessors'])-1
    def texture(self,name,raw):
        if name in self.image_cache:return self.image_cache[name]
        i=len(self.doc['images'])
        self.doc['images'].append({'name':name,'mimeType':'image/jpeg','bufferView':self.view(raw)})
        self.doc['textures'].append({'sampler':0,'source':i});self.image_cache[name]=i
        return i
    def material(self,name,color=(1,1,1),base=None,normal=None,orm=None,metric_uv=0,normal_scale=1,roughness=.92,metallic=0):
        pbr={'baseColorFactor':[*color,1],'metallicFactor':metallic,'roughnessFactor':roughness}
        m={'name':name,'pbrMetallicRoughness':pbr}
        if base is not None:pbr['baseColorTexture']={'index':base,'texCoord':0}
        if normal is not None:m['normalTexture']={'index':normal,'texCoord':metric_uv,'scale':normal_scale}
        if orm is not None:
            pbr['metallicRoughnessTexture']={'index':orm,'texCoord':metric_uv}
            m['occlusionTexture']={'index':orm,'texCoord':metric_uv,'strength':.5}
        self.doc['materials'].append(m)
        return len(self.doc['materials'])-1
    def primitive(self,vertices,faces,material,uv=None,detail_uv=None,colors=None,source_normals=None):
        vertices=np.asarray(vertices,dtype='float32');faces=np.asarray(faces,dtype='uint32')
        a,b,c=vertices[faces[:,0]],vertices[faces[:,1]],vertices[faces[:,2]]
        area=np.cross(b-a,c-a)
        keep=np.einsum('ij,ij->i',area,area)>1e-16
        if not keep.any():return
        faces=faces[keep];area=area[keep]
        used,indices=np.unique(faces,return_inverse=True)
        faces=indices.reshape(-1,3);vertices=vertices[used]
        if uv is not None:uv=np.asarray(uv)[used]
        if detail_uv is not None:detail_uv=np.asarray(detail_uv)[used]
        if colors is not None:colors=np.asarray(colors)[used]
        normals=np.zeros_like(vertices)
        for k in range(3):np.add.at(normals,faces[:,k],area)
        normals=unit(normals if source_normals is None else np.asarray(source_normals,dtype='float32')[used])
        attrs={'POSITION':self.accessor(vertices,'VEC3',34962,True),'NORMAL':self.accessor(normals,'VEC3',34962)}
        if colors is not None:attrs['COLOR_0']=self.accessor(np.asarray(colors,'float32'),'VEC3',34962)
        for i,coords in enumerate([uv,detail_uv]):
            if coords is not None:attrs['TEXCOORD_'+str(i)]=self.accessor(np.asarray(coords,'float32'),'VEC2',34962)
        if 'normalTexture' in self.doc['materials'][material]:
            coords=np.asarray(detail_uv if detail_uv is not None else uv)
            e1=vertices[faces[:,1]]-vertices[faces[:,0]];e2=vertices[faces[:,2]]-vertices[faces[:,0]]
            u1=coords[faces[:,1]]-coords[faces[:,0]];u2=coords[faces[:,2]]-coords[faces[:,0]]
            det=u1[:,0]*u2[:,1]-u1[:,1]*u2[:,0]
            inv=np.divide(1.,det,out=np.zeros_like(det),where=np.abs(det)>1e-15)
            s=(e1*u2[:,1,None]-e2*u1[:,1,None])*inv[:,None]
            t=(e2*u1[:,0,None]-e1*u2[:,0,None])*inv[:,None]
            tangent=np.zeros_like(vertices);bitangent=np.zeros_like(vertices)
            for k in range(3):
                np.add.at(tangent,faces[:,k],s);np.add.at(bitangent,faces[:,k],t)
            tangent=unit(tangent-normals*np.sum(normals*tangent,axis=1,keepdims=True))
            hand=np.where(np.sum(np.cross(normals,tangent)*bitangent,axis=1)<0,-1,1)
            attrs['TANGENT']=self.accessor(np.column_stack([tangent,hand]).astype('float32'),'VEC4',34962)
        idx=faces.ravel().astype('uint16' if len(vertices)<65536 else 'uint32')
        self.doc['meshes'][0]['primitives'].append({'attributes':attrs,'indices':self.accessor(idx,'SCALAR',34963),'material':material})
    def write(self,path):
        self.bin.extend(b'\0'*(-len(self.bin)%4))
        self.doc['buffers']=[{'byteLength':len(self.bin)}]
        raw=json.dumps(self.doc,separators=(',',':'),ensure_ascii=False).encode()
        raw+=b' '*(-len(raw)%4)
        with path.open('wb') as file:
            file.write(struct.pack('<4sIIII',b'glTF',2,28+len(raw)+len(self.bin),len(raw),0x4e4f534a))
            file.write(raw);file.write(struct.pack('<I4s',len(self.bin),b'BIN\0'));file.write(self.bin)
