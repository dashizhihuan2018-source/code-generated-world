"""Indexed Y-up surfaces and an embedded glTF writer. All dimensions are metres."""
import json,struct
import numpy as np
from surfaces import maps,SURFACES,COATINGS,encoded
TAU=2*np.pi

def norm(p):
    p=np.asarray(p,float)
    return p/np.maximum(1e-11,np.linalg.norm(p,axis=-1,keepdims=True))

def topology(rows,cols):
    a=(np.arange(rows-1)[:,None]*cols+np.arange(cols-1)).ravel()
    return np.concatenate([np.stack((a,a+cols,a+1),1),np.stack((a+1,a+cols,a+cols+1),1)])

def normalfield(p,f):
    n=np.zeros_like(p,dtype=float)
    vec=np.cross(p[f[:,1]]-p[f[:,0]],p[f[:,2]]-p[f[:,0]])
    for ids in f.T:np.add.at(n,ids,vec)
    n=norm(n);n[np.linalg.norm(n,axis=1)<.1]=[0,1,0]
    return n

class Model:
    def __init__(self,title,seed):
        self.title=title;self.rng=np.random.default_rng(seed);self.parts={};self.materials={}
    def part(self,name,mat,p,f,uv=None,color=None,n=None):
        p=np.asarray(p,float).reshape(-1,3);f=np.asarray(f,int).reshape(-1,3)
        if not len(f):return
        n=normalfield(p,f) if n is None else norm(np.asarray(n).reshape(-1,3))
        if uv is None:
            scale=SURFACES.get(mat,(0,0,0,.50))[3]
            uv=np.stack((p[:,0]+.63*p[:,1],p[:,2]-.46*p[:,1]),1)/scale
        uv=np.asarray(uv).reshape(-1,2)
        if color is None:color=np.ones((len(p),3))
        color=np.broadcast_to(np.asarray(color), (len(p),3))
        self.parts.setdefault((name,mat),[]).append((p,f,n,uv,color))
    def grid(self,name,mat,x,y,z,uv=None,shade=None,reverse=False):
        x,y,z=np.broadcast_arrays(x,y,z);p=np.stack((x,y,z),-1)
        f=topology(*x.shape)
        if reverse:f=f[:,::-1]
        self.part(name,mat,p,f,uv,shade)
    def tube(self,name,mat,path,width,sides=12,shade=None,other=None):
        path=np.asarray(path,float);w=np.broadcast_to(width,(len(path),));other=w if other is None else np.broadcast_to(other,w.shape)
        delta=norm(np.gradient(path,axis=0));ref=np.eye(3)[np.argmin(np.abs(delta.mean(axis=0)))]
        axis=norm(np.cross(delta,ref));second=norm(np.cross(delta,axis))
        a=np.linspace(0,TAU,sides+1);p=path[:,None,:]+(axis*w[:,None])[:,None,:]*np.cos(a)[None,:,None]+(second*other[:,None])[:,None,:]*np.sin(a)[None,:,None]
        length=np.r_[0,np.cumsum(np.linalg.norm(np.diff(path,axis=0),axis=1))]
        u,v=np.meshgrid(a*max(w)/SURFACES.get(mat,(0,0,0,.5))[3],length/SURFACES.get(mat,(0,0,0,.5))[3])
        self.grid(name,mat,*p.transpose(2,0,1),np.stack((u,v),-1),shade,reverse=True)
        for idx,sgn in [(0,-1),(-1,1)]:
            ring=p[idx,:-1];pts=np.vstack([path[idx],ring]);ii=np.arange(sides)+1;jj=ii%sides+1
            f=np.stack([ii*0,jj,ii],1)
            if sgn==1:f=f[:,::-1]
            self.part(name,mat,pts,f,n=np.tile(delta[idx]*sgn,(sides+1,1)),color=shade)
    def block(self,name,mat,center,dims,angle=0,bevel=.009,shade=None):
        # Octagonal footprint and three bevel rings, including end bevels.
        a,h,b=np.array(dims)/2;r=min(bevel,a*.45,b*.45,h*.43);pts=[]
        def loop(d,y):
            A,B=a-d,b-d;q=max(.0002,r-d*.43)
            poly=[(-A+q,-B),(A-q,-B),(A,-B+q),(A,B-q),(A-q,B),(-A+q,B),(-A,B-q),(-A,-B+q)]
            return [[x*np.cos(angle)-z*np.sin(angle)+center[0],center[1]+y,x*np.sin(angle)+z*np.cos(angle)+center[2]] for x,z in poly]
        rings=[loop(r,-h),loop(0,-h+r),loop(0,h-r),loop(r,h)]
        tile=SURFACES.get(mat,(0,0,0,.5))[3]; rings=np.array(rings)
        for i in range(8):
            j=(i+1)%8;p=rings[:,[i,j]];length=np.linalg.norm(p[1,1]-p[1,0])
            u,v=np.meshgrid([0,length/tile],np.array([-h,-h+r,h-r,h])/tile)
            # Wood grain runs along the long dimension of a board.
            uv=np.stack((v,u),-1) if length>h*2 else np.stack((u,v),-1)
            self.grid(name,mat,*p.transpose(2,0,1),uv,shade)
        for k,rev in [(0,False),(3,True)]:
            f=np.array([[0,i,i+1] for i in range(1,7)])
            self.part(name,mat,rings[k],f[:,::-1] if rev else f,color=shade)
    def stone(self,name,mat,x,y,z,rx,ry,rz,shade=None,n=16):
        a,t=np.meshgrid(np.linspace(0,TAU,n+1),np.linspace(.013,np.pi-.013,10))
        k=self.rng.uniform(0,TAU,3);r=1+.105*np.sin(3*a+k[0])*np.sin(t)**2+.054*np.cos(5*a+2*t+k[1])+.046*np.sin(3*t+k[2])
        self.grid(name,mat,x+rx*r*np.cos(a)*np.sin(t),y+ry*r*np.cos(t),z+rz*r*np.sin(a)*np.sin(t),shade=shade,reverse=True)
    def water(self,name,x,z,y,depth,style='clear',rings=(),reverse=False):
        x,z,y,d=np.broadcast_arrays(x,z,y,depth);wet=d>-.0008
        wave=.0017*np.sin(13*x+6*z+.5*np.sin(3*z))+.00097*np.cos(17*z-5*x+.65*np.sin(2*x))
        for cx,cz,amp,freq,decay in rings:
            rad=np.hypot(x-cx,z-cz);wave+=amp*np.cos(rad*freq)*np.exp(-rad*decay)
        p=np.stack((x,y+wave*np.clip(d/.023,0,1),z),-1);f=topology(*x.shape)
        if reverse:f=f[:,::-1]
        f=f[wet.ravel()[f].all(axis=1)]
        if not len(f):return
        # Vertex tint varies continuously with optical path length.
        shade=np.clip(.97-.45*(1-np.exp(-np.maximum(d,0)*6)),0,1).reshape(-1,1)
        self.part(name,'water-'+style,p,f,np.stack((x/.67,z/.67),-1),shade)
    def save(self,file):
        data=bytearray();doc=dict(asset=dict(version='2.0',generator='Original Water Studies',copyright='MIT'),scene=0,scenes=[dict(nodes=[0])],nodes=[dict(name=self.title,children=[])],meshes=[],materials=[],bufferViews=[],accessors=[],images=[],textures=[],samplers=[dict(wrapS=10497,wrapT=10497,minFilter=9987,magFilter=9729)],buffers=[{}],extensionsUsed=['KHR_materials_ior','KHR_materials_clearcoat'])
        def view(raw,**extra):
            data.extend(b'\0'*(-len(data)%4));i=len(doc['bufferViews']);doc['bufferViews'].append(dict(buffer=0,byteOffset=len(data),byteLength=len(raw),**extra));data.extend(raw);return i
        def acc(a,index=False):
            t=5123 if index and a.max()<65536 else 5125 if index else 5126
            arr=np.ascontiguousarray(a,dtype={5123:'<u2',5125:'<u4',5126:'<f4'}[t]);d=dict(bufferView=view(arr.tobytes(),target=34963 if index else 34962),componentType=t,count=len(a),type='SCALAR' if index else 'VEC'+str(a.shape[1]))
            if not index and a.shape[1]==3:d.update(min=arr.min(0).tolist(),max=arr.max(0).tolist())
            doc['accessors'].append(d);return len(doc['accessors'])-1
        def texture(name,raw,mime="image/jpeg"):
            id=len(doc['images']);doc['images'].append(dict(name=name,mimeType=mime,bufferView=view(raw)));doc['textures'].append(dict(sampler=0,source=id));return dict(index=id)
        def material(key):
            if key in self.materials:return self.materials[key]
            if key=='membrane':
                from surfaces import foam_membrane
                m=dict(name='破泡膜',alphaMode='BLEND',doubleSided=True,pbrMetallicRoughness=dict(baseColorTexture=texture('泡膜组织',foam_membrane(),'image/png'),metallicFactor=0,roughnessFactor=.40))
            elif key.startswith('water-'):
                tones={'tea':[.19,.135,.063,.39],'lake':[.04,.18,.17,.45],'bog':[.077,.125,.058,.48],'canal':[.067,.18,.158,.55],'tide':[.27,.194,.103,.77],'spring':[.069,.23,.204,.32],'falling':[.15,.33,.34,.25],'polar':[.038,.17,.21,.31],'pond':[.068,.12,.054,.39],'stream':[.036,.14,.145,.53],'mineral':[.047,.21,.19,.54],'jet':[.70,.85,.88,.32],'film':[.044,.11,.107,.57],'clear':[.083,.23,.20,.49],'brine':[.18,.33,.29,.56],'ice':[.056,.31,.40,.64],'deep':[.031,.13,.12,.64],'amber':[.17,.14,.077,.50]}
                m=dict(name=key,alphaMode='BLEND',doubleSided=True,pbrMetallicRoughness=dict(baseColorFactor=tones[key[6:]],metallicFactor=0,roughnessFactor=.089),extensions=dict(KHR_materials_ior=dict(ior=1.333),KHR_materials_clearcoat=dict(clearcoatFactor=1.,clearcoatRoughnessFactor=.067)))
            else:
                if key in COATINGS:
                    from copy import deepcopy
                    parent,roughness,relief,tint=COATINGS[key]
                    wet=deepcopy(doc['materials'][material(parent)])
                    wet['name']=key
                    wet['pbrMetallicRoughness'].update(baseColorFactor=[*tint,1],roughnessFactor=roughness)
                    wet['normalTexture']['scale']=relief
                    idx=len(doc['materials']);doc['materials'].append(wet);self.materials[key]=idx
                    return idx
                base,normal,rough=maps(key);pr=dict(baseColorTexture=texture(key+' albedo',base),metallicRoughnessTexture=texture(key+' roughness',rough),metallicFactor=.6 if key in ('iron','bronze') else 0,roughnessFactor=1)
                if key in ('iron','bronze'):pr.pop('metallicRoughnessTexture');pr['roughnessFactor']=.48
                m=dict(name=key,pbrMetallicRoughness=pr,normalTexture=dict(**texture(key+' relief',normal),scale=.66),doubleSided=True)
            idx=len(doc['materials']);doc['materials'].append(m);self.materials[key]=idx;return idx
        for (name,mat),parts in self.parts.items():
            offsets=np.cumsum([0]+[len(s[0]) for s in parts[:-1]])
            p,n,uv,c=[np.concatenate([s[k] for s in parts]) for k in [0,2,3,4]]
            f=np.concatenate([s[1]+off for s,off in zip(parts,offsets)])
            used,inv=np.unique(f,return_inverse=True);p,n,uv,c=[a[used] for a in (p,n,uv,c)];f=inv.reshape(-1,3)
            mi=material(mat);attrs=dict(POSITION=acc(p),NORMAL=acc(n),COLOR_0=acc(np.clip(c,0,1)))
            if not mat.startswith('water'):
                attrs['TEXCOORD_0']=acc(uv);a,b,e=f.T;d1=uv[b]-uv[a];d2=uv[e]-uv[a]
                cross=d1[:,0]*d2[:,1]-d1[:,1]*d2[:,0];rec=np.divide(1,cross,out=np.zeros_like(cross),where=np.abs(cross)>1e-10)
                tan=((p[b]-p[a])*d2[:,1,None]-(p[e]-p[a])*d1[:,1,None])*rec[:,None]
                bit=((p[e]-p[a])*d1[:,0,None]-(p[b]-p[a])*d2[:,0,None])*rec[:,None]
                t=np.zeros_like(p);bt=t.copy()
                for idx in (a,b,e):np.add.at(t,idx,tan);np.add.at(bt,idx,bit)
                t-=n*np.sum(t*n,1)[:,None];bad=np.linalg.norm(t,axis=1)<1e-7;t[bad]=np.cross(n[bad],np.eye(3)[np.argmin(abs(n[bad]),1)])
                t=norm(t);attrs['TANGENT']=acc(np.column_stack((t,np.where(np.sum(np.cross(n,t)*bt,1)<0,-1,1))))
            doc['nodes'][0]['children'].append(len(doc['nodes']));doc['nodes'].append(dict(name=name,mesh=len(doc['meshes'])))
            doc['meshes'].append(dict(name=name,primitives=[dict(attributes=attrs,indices=acc(f.ravel(),True),material=mi,mode=4)]))
        doc['buffers'][0]['byteLength']=len(data);data.extend(b'\0'*(-len(data)%4));j=json.dumps(doc,ensure_ascii=False,separators=(',',':'),allow_nan=False).encode();j+=b' '*(-len(j)%4);file.write_bytes(struct.pack('<4sII',b'glTF',2,28+len(j)+len(data))+struct.pack('<I4s',len(j),b'JSON')+j+struct.pack('<I4s',len(data),b'BIN\0')+data)
