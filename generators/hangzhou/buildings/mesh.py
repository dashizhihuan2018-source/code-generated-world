"""Small metre-based, Z-up construction kernel; exports a self-contained Y-up glTF."""
import array
import contextlib
import json
import math
import os
import random
import struct
import sys
import tempfile
from collections import defaultdict
from surfaces import MATERIALS, surface

def add(a,b): return tuple(x+y for x,y in zip(a,b))
def sub(a,b): return tuple(x-y for x,y in zip(a,b))
def mul(a,k): return tuple(x*k for x in a)
def dot(a,b): return sum(x*y for x,y in zip(a,b))
def cross(a,b): return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def unit(a): return mul(a,1/math.sqrt(dot(a,a)))
def gl(a): return (a[0],a[2],-a[1])
def linear(v):
    v=int(v,16)/255
    return v/12.92 if v<.04045 else ((v+.055)/1.055)**2.4

class Mesh:
    def __init__(self, seed):
        self.rng=random.Random(seed)
        self.origin=(0,0,0); self.angle=0
        self.layer='Structure'
        self.parts=defaultdict(lambda: [array.array('f') for _ in range(4)]+[bytearray(),array.array('I')])
    def vector(self,p):
        x,y,z=p;c=math.cos(self.angle);s=math.sin(self.angle)
        return (x*c-y*s,y*c+x*s,z)
    @contextlib.contextmanager
    def frame(self,origin=(0,0,0),angle=0,layer=None):
        saved=(self.origin,self.angle,self.layer)
        self.origin=add(self.origin,self.vector(origin));self.angle+=angle
        if layer:self.layer=layer
        try:yield
        finally:self.origin,self.angle,self.layer=saved
    def tint(self,material):
        span=.25 if material in ('brick','stone','tile','slate','cedar','sandstone','oak','ochre') else .07
        return round(255*(1-self.rng.random()*span))
    def face(self,pts,material,shade=None,grain=None,uv_offset=(0,0)):
        p,n,t,uv,col,idx=self.parts[self.layer,material];start=len(p)//3
        norm=unit(cross(sub(pts[1],pts[0]),sub(pts[2],pts[0])))
        axis=grain if grain is not None and abs(dot(unit(grain),norm))<.96 else ((1,0,0) if abs(norm[0])<.8 else (0,1,0))
        u=unit(sub(axis,mul(norm,dot(norm,axis))));v=cross(norm,u)
        N=gl(self.vector(norm));T=gl(self.vector(u));shade=255 if shade is None else shade
        for pt in pts:
            p.extend(gl(add(self.origin,self.vector(pt))));n.extend(N);t.extend((*T,1));uv.extend((dot(pt,u)*1.25+uv_offset[0],dot(pt,v)*1.25+uv_offset[1]));col.extend((shade,shade,shade,255))
        for k in range(1,len(pts)-1):idx.extend((start,start+k,start+k+1))
    def block(self,center,size,material,axes=None,b=.014):
        # Three adjoining bevel faces meet in a triangular corner.
        axes=axes or ((1,0,0),(0,1,0),(0,0,1))
        h=[v/2 for v in size]; bevel=min(b,min(h)*.25);shade=self.tint(material)
        grain=axes[max(range(3),key=lambda i:size[i])]
        offset=(self.rng.random(),self.rng.random());signs=(-1,1)
        def pt(local):
            return tuple(center[j]+sum(local[i]*axes[i][j] for i in range(3)) for j in range(3))
        def face(loc,normal):
            pts=[pt(v) for v in loc];n=tuple(sum(normal[i]*axes[i][j] for i in range(3)) for j in range(3))
            if dot(cross(sub(pts[1],pts[0]),sub(pts[2],pts[0])),n)<0:pts.reverse()
            self.face(pts,material,shade,grain,offset)
        for i in range(3):
            j=(i+1)%3;k=(i+2)%3
            for si in signs:
                polygon=[]
                for sj,sk in [(-1,-1),(1,-1),(1,1),(-1,1)]:
                    a=[0]*3;a[i]=si*h[i];a[j]=sj*(h[j]-bevel);a[k]=sk*(h[k]-bevel);polygon.append(a)
                norm=[0]*3;norm[i]=si;face(polygon,norm)
                if not bevel:continue
                for sj in signs:
                    polygon=[]
                    for side,sk in [(0,-1),(0,1),(1,1),(1,-1)]:
                        a=[0]*3;a[i]=si*(h[i]-side*bevel);a[j]=sj*(h[j]-(1-side)*bevel);a[k]=sk*(h[k]-bevel);polygon.append(a)
                    norm=[0]*3;norm[i]=si;norm[j]=sj;face(polygon,norm)
        if bevel:
            for x in signs:
                for y in signs:
                    for z in signs:
                        s=(x,y,z);poly=[[s[j]*(h[j]-(0 if j==i else bevel)) for j in range(3)] for i in range(3)];face(poly,s)
    def beam(self,a,b,width,depth,material,bevel=.008):
        d=sub(b,a);axis=unit(d);u=unit(cross((0,0,1) if abs(axis[2])<.92 else (0,1,0),axis));v=cross(axis,u)
        self.block(mul(add(a,b),.5),(math.sqrt(dot(d,d)),width,depth),material,(axis,u,v),bevel)
    def tube(self,a,b,r,material,n=16,r2=None):
        axis=unit(sub(b,a));u=unit(cross((0,0,1) if abs(axis[2])<.92 else (0,1,0),axis));v=cross(axis,u)
        rings=[];shade=self.tint(material)
        for c,rad in [(a,r),(b,r if r2 is None else r2)]:
            rings.append([add(c,mul(add(mul(u,math.cos(i*2*math.pi/n)),mul(v,math.sin(i*2*math.pi/n))),rad)) for i in range(n)])
        bot,top=rings
        for i in range(n):
            j=(i+1)%n;self.face([bot[i],bot[j],top[j],top[i]],material,shade,axis)
        self.face(bot[::-1],material,shade);self.face(top,material,shade)
    def export(self,file):
        data=bytearray()
        doc={'asset':{'version':'2.0','generator':'Original Lab / procedural architecture','copyright':'MIT'},'scene':0,'scenes':[{'nodes':[]}],'nodes':[],'meshes':[],'materials':[],'images':[],'textures':[],'bufferViews':[],'accessors':[]}
        def view(blob):
            data.extend(bytes(-len(data)%4));off=len(data);data.extend(blob);doc['bufferViews'].append(dict(buffer=0,byteOffset=off,byteLength=len(blob)));return len(doc['bufferViews'])-1
        def access(arr,typ,count,ct,**kw):
            if sys.byteorder!='little' and isinstance(arr,array.array):arr.byteswap()
            i=view(bytes(arr));doc['bufferViews'][i]['target']=34963 if typ=='SCALAR' else 34962
            doc['accessors'].append(dict(bufferView=i,componentType=ct,count=count,type=typ,**kw));return len(doc['accessors'])-1
        mats={};tiles={};meshes={}
        for (layer,key),(p,n,t,uv,col,idx) in self.parts.items():
            if key not in mats:
                kind,hexcode,rough,metal=MATERIALS[key]
                color=[linear(hexcode[i:i+2]) for i in (1,3,5)]+[1.]
                pbr=dict(baseColorFactor=color,roughnessFactor=rough,metallicFactor=metal)
                m=dict(name=key,pbrMetallicRoughness=pbr)
                if kind:
                    if kind not in tiles:
                        tiles[kind]=len(doc['textures'])
                        for label,img in zip(('albedo','normal'),surface(kind)):
                            doc['images'].append(dict(name=kind+' '+label,mimeType='image/png',bufferView=view(img)));doc['textures'].append(dict(source=len(doc['images'])-1))
                    pbr['baseColorTexture']={'index':tiles[kind]};m['normalTexture']={'index':tiles[kind]+1,'scale':.72}
                if key=='glass':
                    pbr['baseColorFactor'][3]=.29;m['alphaMode']='BLEND';m['doubleSided']=True
                mats[key]=len(doc['materials']);doc['materials'].append(m)
            if layer not in meshes:
                i=len(meshes);meshes[layer]=i;doc['meshes'].append(dict(name=layer,primitives=[]));doc['nodes'].append(dict(name=layer,mesh=i));doc['scenes'][0]['nodes'].append(i)
            count=len(p)//3
            attrs=dict(POSITION=access(p,'VEC3',count,5126,min=[min(p[k::3]) for k in range(3)],max=[max(p[k::3]) for k in range(3)]),NORMAL=access(n,'VEC3',count,5126),COLOR_0=access(col,'VEC4',count,5121,normalized=True))
            if MATERIALS[key][0]:attrs.update(TANGENT=access(t,'VEC4',count,5126),TEXCOORD_0=access(uv,'VEC2',count,5126))
            doc['meshes'][meshes[layer]]['primitives'].append(dict(attributes=attrs,indices=access(idx,'SCALAR',len(idx),5125),material=mats[key]))
        data.extend(bytes(-len(data)%4));doc['buffers']=[{'byteLength':len(data)}]
        js=json.dumps(doc,separators=(',',':')).encode();js+=b' '*(-len(js)%4)
        file.parent.mkdir(parents=True,exist_ok=True)
        with tempfile.NamedTemporaryFile(dir=file.parent,delete=False) as out:
            out.write(struct.pack('<4sIIII',b'glTF',2,28+len(js)+len(data),len(js),0x4e4f534a));out.write(js);out.write(struct.pack('<II',len(data),0x004e4942));out.write(data);name=out.name
        os.chmod(name,0o644)
        os.replace(name,file)
