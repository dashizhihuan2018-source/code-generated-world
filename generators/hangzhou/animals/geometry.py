"""Parametric surfaces and self-contained glTF writer. Modelling axes: X forward, Z up."""
import json
import os
from pathlib import Path
import struct
import tempfile
import zlib

import numpy as np

TAU = 2 * np.pi


def unit(a):
    return a / np.maximum(np.linalg.norm(a, axis=-1, keepdims=True), 1e-14)


def rgb(value):
    if isinstance(value, str):
        return np.array(tuple(bytes.fromhex(value))) / 255.
    return np.asarray(value, dtype=float)


def mix(a, b, amount):
    a, b = rgb(a), rgb(b)
    return a + (b - a) * np.clip(np.asarray(amount), 0, 1)[..., None]


def xyz(x, y, z):
    return np.stack(np.broadcast_arrays(x, y, z), axis=-1)


def smstep(x):
    x = np.clip(x, 0, 1)
    return x*x*(3-2*x)


def _png(data):
    h,w,ch = data.shape
    def chunk(k,body):
        return struct.pack(">I",len(body))+k+body+struct.pack(">I",zlib.crc32(k+body)&0xffffffff)
    scan = b''.join(b'\0'+row.tobytes() for row in data)
    return b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('>IIBBBBB',w,h,8,{3:2,4:6}[ch],0,0,0))+chunk(b'IDAT',zlib.compress(scan,9))+chunk(b'IEND',b'')


def imagery(style):
    """Tileable relief: spatial frequencies differ for each biological surface."""
    n = 512
    v,u = np.indices((n,n),dtype=float)*TAU/n
    rng=np.random.default_rng(331)
    noise=rng.normal(0,.08,(n,n))
    # Periodic pigment clouds: combine several independent spatial scales.
    cloud=np.zeros_like(u);mid=np.zeros_like(u)
    for frequency,amplitude in [(2,.57),(4,.38),(8,.25),(16,.15),(31,.08)]:
        for i in range(4):
            phase=rng.uniform(0,TAU)
            fx,fy=rng.integers(-frequency,frequency+1,2)
            cloud+=amplitude*.36*np.sin(fx*u+fy*v+phase)
    for i in range(12):
        fx,fy=rng.integers(24,68,2)
        mid+=np.sin(fx*u+fy*v+rng.uniform(0,TAU))*.09
    ripple=.5*np.sin(3*u+2*v)+.25*np.sin(7*v-4*u)
    if style=='feather':
        h=.20*np.cos(62*u+6*np.sin(3*v))+mid*.36+noise*.4
    elif style=='fur':
        h=.55*np.cos(53*u+5*np.sin(4*v)+3*ripple)+.16*np.sin(91*u-2*v)
    elif style=='shell':
        h=.55*np.sin(37*v+2*ripple)+.21*np.sin(83*v+ripple)+.15*np.cos(17*u+ripple)
    elif style=='chitin':
        h=.5*np.maximum(0,np.cos(31*u+ripple)*np.cos(28*v+.4*np.sin(4*u)))**4+.16*np.sin(57*v+ripple)
    elif style=='plume':
        h=.48*np.sin(26*u+4*np.sin(2*v))+.24*np.sin(58*u+7*v)
    elif style=='stone':
        h=.48*np.cos(27*u+.6*np.sin(21*v))*np.cos(23*v+.5*np.cos(17*u))+.28*np.cos(11*u-17*v)
    elif style=='ommatidia':
        # Stagger neighbouring rows of lenses on a repeatable hexagonal lattice.
        yy=v*n/TAU/9;xx=u*n/TAU/9
        row=np.floor(yy);cx=(xx+.5*(row%2))%1-.5;cy=yy%1-.5
        h=.83*np.maximum(0,1-3.85*(cx*cx+cy*cy))**.75+noise*.2
    else:
        h=.4*np.cos(17*u+11*v+ripple)*np.sin(19*v-3*u)+.24*np.sin(38*u+42*v+ripple)
    h+=noise+.11*cloud+.19*mid
    dx=(np.roll(h,-1,axis=1)-np.roll(h,1,axis=1))*.65
    dy=(np.roll(h,-1,axis=0)-np.roll(h,1,axis=0))*.65
    normal=(unit(xyz(-dx,-dy,np.ones_like(dx)))*.5+.5)*255
    fleck=np.clip(236+8*h+13*cloud+8*mid,194,255).astype('uint8')
    return _png(np.repeat(fleck[:,:,None],3,axis=2)),_png(np.rint(normal).astype('uint8'))


MATERIALS={
    'shell':(.35,.025,'shell',.74), 'nacre':(.23,.14,'shell',.25),
    'skin':(.49,0,'skin',.27), 'satin':(.43,0,'skin',.25),
    'chitin':(.44,.025,'chitin',.29), 'horn':(.41,.025,'chitin',.18),
    'mineral':(.60,.015,'stone',.78),'plume':(.59,0,'plume',.55),
    'corneal facets':(.43,0,None,0), 'wet dermis':(.27,0,'skin',.21), 'compound':(.34,.025,'ommatidia',.64), 'eye':(.23,.03,None,0),'vein':(.42,.03,'plume',.39),'wing':(.27,.09,None,0),
}


def curve(points,steps):
    """Interpolating cardinal spline through authored anatomical landmarks."""
    p=np.asarray(points,float)
    t=np.linspace(0,len(p)-1,steps);i=np.minimum(t.astype(int),len(p)-2);f=(t-i)[:,None]
    a=p[np.maximum(i-1,0)];b=p[i];c=p[i+1];d=p[np.minimum(i+2,len(p)-1)]
    return .5*(2*b+(-a+c)*f+(2*a-5*b+4*c-d)*f*f+(-a+3*b-3*c+d)*f*f*f)


class Model:
    def __init__(self,seed):
        self.rng=np.random.default_rng(seed)
        self.parts={}
        self.group='Body'

    def facets(self,vertices,normals,colours,indices,material):
        """Indexed geometry with hand-oriented corner normals and per-corner pigment."""
        if MATERIALS[material][2]:raise ValueError('facets() requires an untextured material')
        c=np.clip(colours,0,1)
        linear=np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
        packed=np.rint(linear*65535).astype('<u2')
        count=len(vertices)
        self.parts.setdefault((self.group,material),[]).append((vertices,unit(normals),packed,
            np.zeros((count,2)),indices,np.broadcast_to([1.,0.,0.,1.],(count,4))))

    def grid(self,p,colour,mat='skin',wrap=False,uvscale=(1,1),flip=False,planar=False):
        """Rows run along length. Columns run around girth or across a sheet."""
        p=np.asarray(p,float)
        rows,cols=p.shape[:2]
        a=np.gradient(p,axis=0)
        b=np.gradient(p,axis=1)
        if wrap:
            b[:,0]=b[:,-1]=.5*(p[:,1]-p[:,-2])
        n=unit(np.cross(a,b))
        if flip:n=-n
        tangents=unit(a-n*np.sum(a*n,axis=-1,keepdims=True))
        handedness=-np.ones(tangents.shape[:2]+(1,)) if flip else np.ones(tangents.shape[:2]+(1,))
        tangent=np.concatenate([tangents,handedness],axis=-1)
        c=np.broadcast_to(rgb(colour),p.shape)
        linear=np.where(c<=.04045,c/12.92,((np.maximum(0,c)+.055)/1.055)**2.4)
        c=np.rint(np.clip(linear,0,1)*65535).astype('<u2')
        r=np.linspace(0,uvscale[0],rows)[:,None];s=np.linspace(0,uvscale[1],cols)[None,:]
        uv=np.stack(np.broadcast_arrays(r,s),-1)
        if planar:
            uv=p[:,:,[0,1]]*np.asarray(uvscale)
            # Increasing U on a horizontal projection follows the intersection
            # of the tangent plane with a plane of constant world Y.
            right=np.cross([0,1,0],n)
            direction=np.where(n[:,:,2:3]>=0,1.,-1.)
            right=unit(right)*direction
            invalid=np.linalg.norm(right,axis=-1)<.5
            right[invalid]=tangents[invalid]
            tangent=np.concatenate([right,direction],axis=-1)
        ix=np.arange(rows*cols,dtype='uint32').reshape(rows,cols)
        q=ix[:-1,:-1];f=np.stack((q,q+cols,q+1,q+1,q+cols,q+cols+1),-1).reshape(-1,3)
        if flip:f=f[:,::-1]
        self.parts.setdefault((self.group,mat),[]).append((p.reshape(-1,3),n.reshape(-1,3),c.reshape(-1,3),uv.reshape(-1,2),f,tangent.reshape(-1,4)))

    def tube(self,points,radii,colour,mat='skin',sides=12,steps=20,aspect=1,flute=0):
        c=curve(points,steps);r=np.maximum(0.00003,curve(np.array(radii).reshape(-1,1),steps)[:,0])
        t=unit(np.gradient(c,axis=0));axis=np.eye(3)[np.argmin(abs(t[0]))]
        # Parallel transport avoids twist about the centreline at tight bends.
        ex=unit(np.cross(t[0],axis));frames=[]
        for tang in t:
            ex=unit(ex-tang*np.dot(tang,ex));frames.append(ex.copy())
        ex=np.array(frames);ey=np.cross(t,ex)
        phi=np.linspace(0,TAU,sides+1)[None,:];u=np.linspace(0,1,steps)[:,None]
        rr=r[:,None]*(1+flute*np.cos(7*phi))
        pp=c[:,None,:]+rr[...,None]*(ex[:,None,:]*np.cos(phi)[...,None]+ey[:,None,:]*np.sin(phi)[...,None]*aspect)
        co=colour(u,phi) if callable(colour) else colour
        # Round exposed ends; close the final small rings with actual triangles.
        is_loop=np.linalg.norm(c[0]-c[-1])<1e-9
        if not is_loop:
            start,end=pp[0]-c[0],pp[-1]-c[-1]
            cap0=min(r[0]*.36,np.linalg.norm(c[1]-c[0])*.48)
            cap1=min(r[-1]*.36,np.linalg.norm(c[-1]-c[-2])*.48)
            pp=np.concatenate([(c[0]-t[0]*cap0+start*.18)[None,:,:],
                               (c[0]-t[0]*cap0*.67+start*.80)[None,:,:],pp,
                               (c[-1]+t[-1]*cap1*.67+end*.80)[None,:,:],
                               (c[-1]+t[-1]*cap1+end*.18)[None,:,:]],axis=0)
            if callable(colour):
                co=np.broadcast_to(co,(steps,sides+1,3))
                co=np.concatenate([co[:1],co[:1],co,co[-1:],co[-1:]])
        self.grid(pp,co,mat,True,flip=True)
        if not is_loop:
            side_part=self.parts[(self.group,mat)][-1]
            for i,normal in [(0,-t[0]),(-1,t[-1])]:
                ring=pp[i,:-1];center=ring.mean(0);vertices=np.vstack([ring,center])
                uv=np.vstack([np.stack([.5+.5*np.cos(phi[0,:-1]),.5+.5*np.sin(phi[0,:-1])],axis=1),[.5,.5]])
                tri=np.column_stack((np.full(sides,sides),np.arange(sides),np.roll(np.arange(sides),-1))).astype('uint32')
                if np.dot(np.cross(ring[0]-center,ring[1]-center),normal)<0:tri=tri[:,::-1]
                colors=side_part[2].reshape(len(pp),sides+1,3)[i,:-1]
                tangent=unit(ring[0]-center)
                tangent=unit(tangent-np.dot(normal,tangent)*normal)
                sign=1 if np.dot(np.cross(normal,tangent),ring[sides//4]-center)>0 else -1
                self.parts[(self.group,mat)].append((vertices,np.broadcast_to(normal,vertices.shape),
                    np.vstack([colors,colors[0]]),uv,tri,np.broadcast_to([*tangent,sign],(sides+1,4))))
        return c

    def ell(self,center,radii,colour,mat='skin',rings=20,sides=32):
        lat=np.linspace(-np.pi/2+.0001,np.pi/2-.0001,rings+1)[:,None]
        az=np.linspace(0,TAU,sides+1)[None,:]
        p=xyz(np.cos(lat)*np.cos(az),np.cos(lat)*np.sin(az),np.sin(lat))
        co=colour(lat,az) if callable(colour) else colour
        self.grid(np.asarray(center)+p*np.asarray(radii),co,mat,True,flip=True)

    def export(self,path,asset_id,length,detail):
        out=bytearray();views=[];acc=[];imgs=[];textures=[];materials=[];meshes=[];nodes=[]
        def store(raw,target=None):
            out.extend(bytes(-len(out)%4))
            view={'buffer':0,'byteOffset':len(out),'byteLength':len(raw)}
            if target:view['target']=target
            views.append(view);out.extend(raw);return len(views)-1
        def attribute(a,kind,fmt,code,bounds=False,normalized=False):
            ar=np.ascontiguousarray(a,dtype=fmt)
            d={'bufferView':store(ar.tobytes(),34963 if kind=='SCALAR' else 34962),'count':len(ar),'componentType':code,'type':kind}
            if normalized:d['normalized']=True
            if bounds:d.update(min=ar.min(axis=0).tolist(),max=ar.max(axis=0).tolist())
            acc.append(d);return len(acc)-1
        used={};imagepairs={}
        def material(name):
            if name in used:return used[name]
            rough,metal,style,strength=MATERIALS[name]
            pbr={'roughnessFactor':rough,'metallicFactor':metal}
            d={'name':name,'pbrMetallicRoughness':pbr,'doubleSided':True}
            if style:
                if style not in imagepairs:
                    ids=[]
                    for suffix,raw in zip(['grain','relief'],imagery(style)):
                        imgs.append({'name':style+'-'+suffix,'mimeType':'image/png','bufferView':store(raw)})
                        textures.append({'sampler':0,'source':len(imgs)-1});ids.append(len(textures)-1)
                    imagepairs[style]=ids
                al,norm=imagepairs[style];pbr['baseColorTexture']={'index':al};d['normalTexture']={'index':norm,'scale':strength}
            if name=='wing':
                d.update(alphaMode='BLEND');pbr['baseColorFactor']=[1,1,1,.20]
            materials.append(d);used[name]=len(materials)-1;return used[name]
        low=np.min([p[0].min(axis=0) for parts in self.parts.values() for p in parts],0)
        high=np.max([p[0].max(axis=0) for parts in self.parts.values() for p in parts],0)
        scale=length/max(high-low);origin=np.array([(low[0]+high[0])/2,(low[1]+high[1])/2,low[2]])
        for (group,mat),parts in self.parts.items():
            pos,n,col,uv,face,tangents=zip(*parts)
            idx=np.concatenate([f+i for f,i in zip(face,np.cumsum([0]+[len(v) for v in pos[:-1]]))]).ravel()
            pos=(np.concatenate(pos)-origin)*scale;n=np.concatenate(n)
            # glTF's Y-up coordinates are a proper rotation of the design frame.
            pos=pos[:,[0,2,1]]*[1,1,-1];n=n[:,[0,2,1]]*[1,1,-1]
            uv=np.concatenate(uv)
            attrs={'POSITION':attribute(pos,'VEC3','<f4',5126,True),'NORMAL':attribute(n,'VEC3','<f4',5126)}
            if MATERIALS[mat][2]:
                attrs['TEXCOORD_0']=attribute(uv,'VEC2','<f4',5126)
                tangent=np.concatenate(tangents)[:,[0,2,1,3]]*[1,1,-1,1]
                attrs['TANGENT']=attribute(tangent,'VEC4','<f4',5126)
            # glTF pads normalized colour triples to a four-byte boundary.
            colors=np.concatenate(col);rgba=np.column_stack((colors,np.full(len(colors),65535,dtype='<u2')))
            attrs['COLOR_0']=attribute(rgba,'VEC4','<u2',5123,normalized=True)
            prim={'attributes':attrs,'indices':attribute(idx,'SCALAR','<u4',5125),'material':material(mat)}
            meshes.append({'name':group,'primitives':[prim]});nodes.append({'name':group,'mesh':len(meshes)-1})
        focus=((np.asarray(detail)-origin)*scale).tolist()
        j={'asset':{'version':'2.0','generator':'Animal morphology studies','extras':{'license':'MIT','detailTargetZUp':focus,'maximumExtentMetres':length}},
           'scene':0,'scenes':[{'name':asset_id,'nodes':list(range(len(nodes)))}],'nodes':nodes,'meshes':meshes,'materials':materials,'accessors':acc,'bufferViews':views,
           'buffers':[{'byteLength':len(out)}],'textures':textures,'images':imgs,'samplers':[{'magFilter':9729,'minFilter':9987,'wrapS':10497,'wrapT':10497}]}
        js=json.dumps(j,ensure_ascii=False,separators=(',',':')).encode();js+=b' '*(-len(js)%4);out.extend(bytes(-len(out)%4))
        hdr=struct.pack('<4sIIII',b'glTF',2,28+len(js)+len(out),len(js),0x4e4f534a)
        path=Path(path);path.parent.mkdir(parents=True,exist_ok=True)
        with tempfile.NamedTemporaryFile(dir=path.parent,delete=False) as tmp:
            tmp.write(hdr+js+struct.pack('<II',len(out),0x004e4942));tmp.write(out)
        os.chmod(tmp.name,0o644)
        os.replace(tmp.name,path)
