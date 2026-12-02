"""Original analytic geometry. Design frame: longitudinal X, lateral Y, height Z."""
import json
import math
import struct
import zlib
from array import array
from pathlib import Path
from functools import lru_cache

TAU = 2 * math.pi
def add(a,b): return tuple(x+y for x,y in zip(a,b))
def sub(a,b): return tuple(x-y for x,y in zip(a,b))
def mul(a,s): return tuple(x*s for x in a)
def dot(a,b): return sum(x*y for x,y in zip(a,b))
def cross(a,b): return (a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0])
def unit(a): return mul(a,1/(math.sqrt(dot(a,a)) or 1))
def lerp(a,b,t): return add(mul(a,1-t),mul(b,t))
def spow(x,p): return math.copysign(abs(x)**p,x)
def ring(n): return [TAU*i/n for i in range(n)]
def gl(p): return (p[1],p[2],p[0])
def curve(points,steps):
    if steps==1: return list(points)
    out=[]
    for i in range(len(points)-1):
        a,b,c,d=(points[max(0,min(len(points)-1,k))] for k in (i-1,i,i+1,i+2))
        for j in range(steps):
            t=j/steps
            out.append(tuple(.5*((2*B)+(-A+C)*t+(2*A-5*B+4*C-D)*t*t+(-A+3*B-3*C+D)*t**3) for A,B,C,D in zip(a,b,c,d)))
    return out+[points[-1]]

# color, metallic, roughness, optional generated micro-surface
PALETTE={
 'tread':('232522',0,.84,'rubber'),'sidewall':('333433',0,.51,'rubber'),'tire':('292b29',0,.68,'rubber'),'edge':('333b3a',.10,.45),'black':('20272a',.18,.38),
 'iron':('4b5355',.72,.33),'alloy':('aeb5b6',.85,.26),'bright':('d3d6d3',.92,.14),
 'brass':('b69254',.78,.25),'leather':('7f4a30',.03,.50,'hide'),'seat':('363e41',.02,.70,'cloth'),
 'stitch':('c5a17a',.01,.60),'wood':('bd8148',.01,.46,'wood'),'deck':('636967',.60,.43,'plate'),
 'cream':('e5ddbd',.22,.28),'glass':('c0e0d9',.08,.10),'lens':('d7e2df',.13,.13,'lens'),
 'redlight':('bf291c',.10,.19),'amber':('e59a37',.12,.20),'dial':('253339',.15,.34),
 'ink':('f4e6c6',.09,.35),'wire':('222c2e',.06,.55),'blue':('28647a',.37,.26),
 'teal':('3f8782',.35,.26),'red':('953b32',.36,.26),'citrus':('dfa935',.28,.28),
 'sage':('6b8770',.32,.26),'navy':('294354',.38,.27),'orange':('bd642f',.29,.26),
 'white':('d3d9cf',.23,.28),'gold':('aa7439',.40,.28),'aubergine':('684458',.35,.27)
}
def png_rgb(n,rows):
    def chunk(t,b): return struct.pack('>I',len(b))+t+b+struct.pack('>I',zlib.crc32(t+b)&0xffffffff)
    return b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('>IIBBBBB',n,n,8,2,0,0,0))+chunk(b'IDAT',zlib.compress(rows,9))+chunk(b'IEND',b'')
@lru_cache(None)
def micro(kind):
    n=256; raw=bytearray();state=773
    for j in range(n):
        raw.append(0)
        for i in range(n):
            state=(1664525*state+1013904223)&0xffffffff
            noise=(state/4294967296-.5);u=TAU*i/n;v=TAU*j/n
            if kind=='wood':
                w=math.cos(13*v+.8*math.sin(2*u)+.3*math.cos(5*u+2*v))
                val=230+11*w+5*math.cos(37*v+3*math.sin(u))+4*noise
            elif kind=='cloth':val=224+10*math.cos(32*u)*math.cos(32*v)+7*math.cos(64*u)+8*noise
            elif kind=='lens':val=225+12*math.cos(24*u+math.floor(j/32)*.4)+8*math.cos(8*v)
            elif kind=='plate':val=206+36*(max(0,math.cos(8*u+8*v))**12)*max(0,math.sin(4*u-4*v))
            else:val=230+15*noise+5*math.sin(22*u+2*math.cos(11*v))
            q=min(255,max(0,round(val)));raw.extend([q]*3)
    return png_rgb(n,bytes(raw))

class Model:
    def __init__(self):self.parts={}
    def mesh(self,name,mat,pts,faces,uv=None,normals=None):
        if not normals:
            normals=[[0,0,0] for _ in pts]
            for a,b,c in faces:
                v=cross(sub(pts[b],pts[a]),sub(pts[c],pts[a]))
                for i in (a,b,c):
                    for k in range(3):normals[i][k]+=v[k]
            normals=[unit(v) if dot(v,v)>1e-24 else (0,0,1) for v in normals]
        p,n,t,ix=self.parts.setdefault((name,mat),([],[],[],[]));base=len(p)
        p.extend(map(gl,pts));n.extend(map(gl,normals));t.extend(uv or [(a[0]*2,a[2]*2+a[1]) for a in pts]);ix.extend(base+x for tri in faces for x in tri)
    def grid(self,name,mat,rows,reverse=False,uv=None,normals=None):
        a=len(rows);b=len(rows[0]);faces=[]
        for i in range(a-1):
            for j in range(b-1):
                k=i*b+j;faces.extend([(k,k+b,k+1),(k+1,k+b,k+b+1)])
        if reverse:faces=[(i,k,j) for i,j,k in faces]
        self.mesh(name,mat,[pt for r in rows for pt in r],faces,uv or [(j/(b-1),i/(a-1)) for i in range(a) for j in range(b)],normals)
    def tube(self,name,mat,path,r,segments=12,steps=1):
        path=curve(path,steps)
        radii=r if isinstance(r,list) else [r]*len(path)
        rows=[];ns=[];ref=None
        for i,pos in enumerate(path):
            axis=unit(sub(path[min(i+1,len(path)-1)],path[max(i-1,0)]))
            if ref is None:ref=(0,1,0) if abs(axis[1])<.8 else (1,0,0)
            ref=unit(sub(ref,mul(axis,dot(ref,axis))));v=cross(axis,ref)
            normals=[add(mul(ref,math.cos(t)),mul(v,math.sin(t))) for t in ring(segments)+[TAU]]
            ns.extend(normals);rows.append([add(pos,mul(a,radii[i])) for a in normals])
        self.grid(name,mat,rows,True,normals=ns)
        for i,reverse in [(0,True),(-1,False)]:
            pp=[path[i]]+rows[i][:-1];tri=[(0,j+1,1+(j+1)%segments) for j in range(segments)]
            self.mesh(name,mat,pp,[(a,c,b) for a,b,c in tri] if reverse else tri)
    def box(self,name,mat,center,size,bevel=.015,angle=0):
        h=[a/2 for a in size];b=max(.00001,min(bevel,min(h)*.82));inner=[a-b for a in h]
        co,si=math.cos(angle),math.sin(angle)
        def rot(p):return (p[0]*co+p[2]*si,p[1],-p[0]*si+p[2]*co)
        # Six rounded patches, analytic corner normals.
        for k in range(3):
            i=(k+1)%3;j=(k+2)%3
            for sign in (-1,1):
                rows=[];ns=[]
                def span(a):return [-h[a],-h[a]+b*.45,-inner[a],inner[a],h[a]-b*.45,h[a]]
                for u in span(i):
                    row=[]
                    for v in span(j):
                        p=[0,0,0];p[k]=sign*h[k];p[i]=u;p[j]=v
                        q=[max(-v1,min(v1,x)) for x,v1 in zip(p,inner)]
                        normal=unit(sub(p,q));row.append(add(center,rot(add(q,mul(normal,b)))));ns.append(rot(normal))
                    rows.append(row)
                self.grid(name,mat,rows,sign<0,normals=ns)
    def loft(self,name,mat,stations,power=.80,segments=48,steps=3):
        # (x, centre-y, centre-z, lateral radius, vertical radius)
        st=curve(stations,steps);rows=[]
        for x,y,z,w,h in st:
            rows.append([(x,y+max(.0001,w)*spow(math.cos(a),power),z+max(.0001,h)*spow(math.sin(a),power)) for a in ring(segments)+[TAU]])
        self.grid(name,mat,rows,True)
        for i,rev in [(0,True),(-1,False)]:
            pts=[st[i][:3]]+rows[i][:-1];f=[(0,j+1,1+(j+1)%segments) for j in range(segments)]
            self.mesh(name,mat,pts,[(a,c,b) for a,b,c in f] if rev else f)
    def revol(self,name,mat,center,profile,axis='y',segments=72,start=0,end=TAU):
        # profile runs from the left flank outwards around the section and back.
        rows=[]
        for off,rad in profile:
            row=[]
            for j in range(segments+1):
                a=start+(end-start)*j/segments;co,si=math.cos(a)*rad,math.sin(a)*rad
                v={'y':(co,off,si),'x':(off,si,co),'z':(si,co,off)}[axis];row.append(add(center,v))
            rows.append(row)
        self.grid(name,mat,rows)
    def export(self,target):
        data=bytearray();views=[];acc=[];meshes=[];nodes=[];mats=[];images=[];textures=[];matidx={};texidx={}
        def buf(raw,target=None):
            while len(data)%4:data.append(0)
            v={'buffer':0,'byteOffset':len(data),'byteLength':len(raw)}
            if target:v['target']=target
            views.append(v);data.extend(raw);return len(views)-1
        def accessor(values,typ,comps,component,fmt):
            flat=(v for row in values for v in row) if comps>1 else iter(values)
            arr=array(fmt,flat)
            import sys
            if sys.byteorder!='little':arr.byteswap()
            a={'bufferView':buf(arr.tobytes(),34962 if comps>1 else 34963),'componentType':component,'count':len(values),'type':typ}
            if comps==3:
                a['min']=[min(arr[k::3]) for k in range(3)];a['max']=[max(arr[k::3]) for k in range(3)]
            acc.append(a);return len(acc)-1
        for (name,key),(p,n,uv,ix) in self.parts.items():
            if key not in matidx:
                col,metal,rough,*patterns=PALETTE[key]
                rgb=[int(col[i:i+2],16)/255 for i in (0,2,4)]
                rgb=[c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4 for c in rgb]
                pbr={'baseColorFactor':rgb+[.21 if key=='glass' else 1],'metallicFactor':metal,'roughnessFactor':rough}
                m={'name':key,'pbrMetallicRoughness':pbr,'doubleSided':True}
                if key=='glass':m['alphaMode']='BLEND'
                if key in {'cream','red','blue','navy','teal','sage','orange','gold','citrus','aubergine','white'}:
                    m['extensions']={'KHR_materials_clearcoat':{'clearcoatFactor':.68,'clearcoatRoughnessFactor':.18}}
                if patterns:
                    pat=patterns[0]
                    if pat not in texidx:
                        texidx[pat]=len(images);images.append({'name':pat,'bufferView':buf(micro(pat)),'mimeType':'image/png'});textures.append({'source':len(images)-1})
                    pbr['baseColorTexture']={'index':texidx[pat]}
                matidx[key]=len(mats);mats.append(m)
            prim={'attributes':{'POSITION':accessor(p,'VEC3',3,5126,'f'),'NORMAL':accessor(n,'VEC3',3,5126,'f')},'indices':accessor(ix,'SCALAR',1,5125 if len(p)>65535 else 5123,'I' if len(p)>65535 else 'H'),'material':matidx[key]}
            if len(PALETTE[key])>3:prim['attributes']['TEXCOORD_0']=accessor(uv,'VEC2',2,5126,'f')
            nodes.append({'name':name,'mesh':len(meshes)});meshes.append({'name':name,'primitives':[prim]})
        doc={'asset':{'version':'2.0','generator':'Original road workshop / analytic mesh builder','copyright':'MIT'},'scene':0,'scenes':[{'nodes':list(range(len(nodes)))}],'nodes':nodes,'meshes':meshes,'materials':mats,'buffers':[{'byteLength':len(data)}],'bufferViews':views,'accessors':acc}
        if any('extensions' in m for m in mats):doc['extensionsUsed']=['KHR_materials_clearcoat']
        if images:doc.update(images=images,textures=textures)
        blob=json.dumps(doc,separators=(',',':'),allow_nan=False).encode();blob+=b' '*(-len(blob)%4);data.extend(bytes(-len(data)%4))
        out=struct.pack('<4sII',b'glTF',2,28+len(blob)+len(data))+struct.pack('<I4s',len(blob),b'JSON')+blob+struct.pack('<I4s',len(data),b'BIN\x00')+data
        target=Path(target);target.parent.mkdir(parents=True,exist_ok=True);target.write_bytes(out)
