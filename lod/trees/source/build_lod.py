"""Bake two draw-call street meshes from a pinned full-detail tree GLB."""
import argparse, hashlib, io, json, struct
from pathlib import Path
import fast_simplification
import numpy as np
from PIL import Image,ImageDraw
from scipy.spatial import cKDTree
from scipy.spatial.transform import Rotation

MASTERS={
 '8c3faf13828a85c8ffb24e03a135cd2feaa72fa58ffce5b3c07e3087bee5a076':'trees-v4-hz-silk-tree',
 '39634987def403d38da0db5f2600977530e12566871c9ea03ee5ab4664d67077':'trees-proc-hz-osmanthus',
 '1cb0f967d71bca49ae29ca6430a52bb5484b10a528d56283c770a9509015a257':'trees-v4-hz-loquat',
 'ada18f81cbdce4ce8aef04cd241a42a22da57e105a28a3c2f2040375644a887f':'trees-proc-hz-somei-yoshino'}
def unpack(raw):
    n=struct.unpack_from('<I',raw,12)[0]
    return json.loads(raw[20:20+n]),raw[28+n:]

def compile_tree(path,dest,level):
    raw=path.read_bytes()
    ID=MASTERS[hashlib.sha256(raw).hexdigest()]
    silk=ID.endswith('silk-tree');gui=ID.endswith('osmanthus');loquat=ID.endswith('loquat');cherry=ID.endswith('yoshino')
    g,body=unpack(raw)
    def attr(i):
        a=g['accessors'][i];v=g['bufferViews'][a['bufferView']]
        dtype=np.dtype({5121:'u1',5123:'<u2',5125:'<u4',5126:'<f4'}[a['componentType']])
        width={'VEC4':4,'VEC3':3,'VEC2':2,'SCALAR':1}[a['type']]
        return np.ndarray((a['count'],width),dtype,body,v.get('byteOffset',0)+a.get('byteOffset',0),(v.get('byteStride',dtype.itemsize*width),dtype.itemsize))
    def prim(p):
        return attr(p['attributes']['POSITION']),attr(p['indices']).reshape(-1,3)
    def linear_rgb(col):
        v=np.clip(col,0,1)
        return np.uint8(255*np.where(v<.0031308,12.92*v,1.055*v**(1/2.4)-.055))
    def normalize(v):
        return v/np.maximum(np.linalg.norm(v,axis=-1,keepdims=True),1e-12)
    from functools import lru_cache
    @lru_cache(maxsize=None)
    def texture(index):
        im=g['images'][g['textures'][index]['source']];v=g['bufferViews'][im['bufferView']];o=v.get('byteOffset',0)
        return np.asarray(Image.open(io.BytesIO(body[o:o+v['byteLength']])).convert('RGB'))
    def pigment(p,indices):
        mr=g['materials'][p['material']]['pbrMetallicRoughness']
        c=np.broadcast_to(np.array(mr.get('baseColorFactor',[1,1,1,1])[:3],float),(len(indices),3)).copy()
        if 'COLOR_0' in p['attributes']:c*=attr(p['attributes']['COLOR_0'])[indices,:3]/255
        if 'baseColorTexture' in mr:
            uvraw=attr(p['attributes']['TEXCOORD_0']);uv=uvraw[indices].astype(float)
            if uvraw.dtype.kind=='u':uv/=np.iinfo(uvraw.dtype).max
            uv%=1;pix=texture(mr['baseColorTexture']['index'])
            v=pix[(uv[:,1]*pix.shape[0]).astype(int),(uv[:,0]*pix.shape[1]).astype(int)]/255
            c*=np.where(v<.04045,v/12.92,((v+.055)/1.055)**2.4)
        return c
    wood=[];woodColors=[];woodFaces=[];base=0
    for p in g['meshes'][0]['primitives']:
        mat=g['materials'][p['material']];name=mat['name']
        budgets={'trunk':(6500,1200),'branch':(1400,340),'newshoot':(3700,440)}
        if not silk:budgets={'trunk':(3000,700),'branch':(7200,1050)}
        if cherry:budgets={'trunk':(5000,2400),'branch':(15000,4900)}
        if name not in budgets:continue
        pos,idx=prim(p)
        # The loquat root flare and short stem have only 3,248 faces. Keep
        # these as modeled; aggressive edge collapse can lift the base.
        if loquat and name=='trunk':
            wood.append(pos);woodFaces.append(idx+base)
            woodColors.append(pigment(p,np.arange(len(pos))));base+=len(pos)
            continue
        # Reduce disconnected shoots by physical scale before decimation. Tiny
        # isolated cylinders otherwise each impose a minimum triangle cost.
        from scipy.sparse import coo_matrix
        from scipy.sparse.csgraph import connected_components
        pts,remap=np.unique(pos,axis=0,return_inverse=True);faces=remap.reshape(-1)[idx]
        limit=budgets[name][level-1]
        e=np.vstack((faces[:,[0,1]],faces[:,[1,2]]))
        graph=coo_matrix((np.ones(len(e),dtype=np.uint8),(e[:,0],e[:,1])),shape=(len(pts),len(pts)))
        count,labels=connected_components(graph,directed=False)
        lo=np.full((count,3),np.inf);hi=-lo.copy()
        np.minimum.at(lo,labels,pts);np.maximum.at(hi,labels,pts)
        sizes=np.linalg.norm(hi-lo,axis=1);order=np.argsort(-sizes)
        keep=order[:max(1,limit//(16 if level==1 else 14))]
        faces=faces[np.isin(labels[faces[:,0]],keep)]
        used,indices=np.unique(faces,return_inverse=True)
        pts=pts[used];faces=indices.reshape(-1,3)
        npos,nfaces=fast_simplification.simplify(pts,faces,target_count=min(limit,len(faces)),agg=10)
        if not len(nfaces):continue
        _,src=cKDTree(pos).query(npos)
        col=pigment(p,src)
        wood.append(npos);woodFaces.append(nfaces+base);woodColors.append(col);base+=len(npos)
    wp=np.vstack(wood);wi=np.vstack(woodFaces);wn=np.zeros_like(wp)
    sides=wp[wi];face=np.cross(sides[:,1]-sides[:,0],sides[:,2]-sides[:,0])
    for k in range(3):np.add.at(wn,wi[:,k],face)
    wn[np.linalg.norm(wn,axis=1)<1e-10]=[0,1,0]
    wn=normalize(wn)
    # Use the full-detail organs as texture sources, retaining the individual
    # leaflets and the colour gradient along each stamen. Two rows of three atlas cells.
    size=256
    selected=range(1,len(g['meshes']))
    cols=4;rows=(len(selected)+cols-1)//cols
    atlas=Image.new('RGBA',(size*cols,size*rows));rects={}
    for mesh_index in selected:
        col=(mesh_index-1)%cols;row=(mesh_index-1)//cols
        parts=g['meshes'][mesh_index]['primitives']
        topdown=(gui and mesh_index<=8) or (loquat and mesh_index<=8) or cherry
        axes=[0,2,1] if topdown else [0,1,2]
        allpos=np.vstack([prim(p)[0] for p in parts])[:,axes]
        lo=allpos[:,:2].min(0);hi=allpos[:,:2].max(0);rects[mesh_index]=(lo,hi,col,row,axes)
        # Sort all materials together to keep stamens visible and prevent the
        # back of a textured leaf from covering its upper surface.
        faceset=[];colorset=[];depthset=[]
        for p in parts:
            pts,faces=prim(p);pts=pts[:,axes];vertex=pigment(p,np.arange(len(pts)))
            if g['materials'][p['material']]['name'] in ('leafback','underside'):continue
            xy=(pts[:,:2]-lo)/(hi-lo)*(size*2-10)+5;xy[:,1]=size*2-1-xy[:,1]
            faceset.append(xy[faces]);colorset.append(linear_rgb(vertex[faces].mean(axis=1)));depthset.append(pts[faces,2].mean(axis=1))
        triangles=np.vstack(faceset);colors=np.vstack(colorset)
        img=Image.new('RGBA',(size*2,size*2));draw=ImageDraw.Draw(img)
        for j in np.argsort(np.concatenate(depthset)):
            draw.polygon([tuple(v) for v in triangles[j]],fill=(*map(int,colors[j]),255))
        atlas.paste(img.resize((size,size),Image.Resampling.LANCZOS),(col*size,row*size))
    ap=[];an=[];au=[];af=[];bins=set()
    for n in g['nodes'][1:]:
        mi=n['mesh'];k=mi
        flower=(k-1)%6<3 if silk else k<=8 if gui else k>8 if loquat else True
        ext=n.get('extensions',{}).get('EXT_mesh_gpu_instancing',{}).get('attributes')
        batch=zip(attr(ext['TRANSLATION']),attr(ext['ROTATION']),attr(ext['SCALE'])) if ext else [(n['translation'],n['rotation'],n['scale'])]
        for origin,rotation,scale3 in batch:
            origin=np.array(origin);rot=Rotation.from_quat(rotation);scale=np.array(scale3)
            # Representatives stay on real source nodes. Thin each organ type
            # independently so small flowers never displace structural leaves.
            if level==2 or not silk:
                if gui:grid=(.083 if flower else .095) if level==1 else (.19 if flower else .22)
                elif cherry:grid=.12 if level==1 else .28
                elif loquat:grid=(.055 if flower else .070) if level==1 else (.15 if flower else .155)
                else:grid=.22 if flower else .27
                cell=(flower,*np.floor(origin/grid).astype(int))
                if cell in bins:continue
                bins.add(cell);scale=scale*(1.19 if level==1 else 1.62)
            lo,hi,c,row,axes=rects[k]
            for angle in ([0,1.5708] if flower and level==1 and not gui else [0]):
                ca,sa=np.cos(angle),np.sin(angle);x0,y0=lo;x1,y1=hi
                dx=(x1-x0)*.011;dy=(y1-y0)*.011
                local=np.array([[x*ca,y,-x*sa] for x,y in [(x0-dx,y0-dy),(x1+dx,y0-dy),(x1+dx,y1+dy),(x0-dx,y1+dy)]])
                local=local[:,axes];normal=rot.apply(np.cross(local[1]-local[0],local[2]-local[0]));normal/=np.linalg.norm(normal)
                base=len(ap);ap.extend(origin+rot.apply(local*scale));an.extend([normal]*4)
                au.extend([[(c+u)/cols,(row+v)/rows] for u,v in [(0,1),(1,1),(1,0),(0,0)]])
                af.extend([(base,base+1,base+2),(base,base+2,base+3)])
    binary=bytearray();views=[];access=[]
    def view(data,target=None):
        binary.extend(bytes(-len(binary)%4));v=dict(buffer=0,byteOffset=len(binary),byteLength=len(data))
        if target:v['target']=target
        views.append(v);binary.extend(data);return len(views)-1
    def add(data,width=3,index=False,color=False):
        array=np.asarray(data,dtype='u1' if color else '<u4' if index else '<f4').reshape(-1,width)
        a=dict(bufferView=view(array.tobytes(),34963 if index else 34962),count=len(array),type='SCALAR' if index else 'VEC'+str(width),componentType=5121 if color else 5125 if index else 5126)
        if width==3:a.update(min=array.min(axis=0).tolist(),max=array.max(axis=0).tolist())
        if color:a['normalized']=True
        access.append(a);return len(access)-1
    rgb=np.clip(np.vstack(woodColors)*255,0,255)
    primitives=[dict(attributes=dict(POSITION=add(wp),NORMAL=add(wn),COLOR_0=add(np.column_stack((rgb,np.full(len(rgb),255))),4,color=True)),indices=add(wi,1,True),material=0),dict(attributes=dict(POSITION=add(ap),NORMAL=add(an),TEXCOORD_0=add(au,2)),indices=add(af,1,True),material=1)]
    stream=io.BytesIO();atlas.save(stream,'PNG',compress_level=9);image=view(stream.getvalue())
    materials=[dict(name='Wood',pbrMetallicRoughness=dict(metallicFactor=0,roughnessFactor=.86)),dict(name='Foliage and reproductive organs',doubleSided=True,alphaMode='MASK',alphaCutoff=.24,pbrMetallicRoughness=dict(metallicFactor=0,roughnessFactor=.69,baseColorTexture=dict(index=0)))]
    doc=dict(asset=dict(version='2.0'),scene=0,scenes=[dict(nodes=[0])],nodes=[dict(name=ID,mesh=0)],meshes=[dict(primitives=primitives)],materials=materials,images=[dict(bufferView=image,mimeType='image/png')],textures=[dict(source=0)],bufferViews=views,accessors=access,buffers=[dict(byteLength=len(binary))])
    binary.extend(bytes(-len(binary)%4));s=json.dumps(doc,separators=(',',':')).encode();s+=b' '*(-len(s)%4)
    dest.parent.mkdir(parents=True,exist_ok=True);dest.write_bytes(struct.pack('<4sIIII',b'glTF',2,len(s)+len(binary)+28,len(s),0x4e4f534a)+s+struct.pack('<II',len(binary),0x004e4942)+binary)
    print('LOD',level,len(wi)+len(af),'triangles,',len(binary),'binary bytes')
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('master',type=Path);p.add_argument('out',type=Path);p.add_argument('--level',type=int,choices=[1,2],required=True);a=p.parse_args();compile_tree(a.master,a.out,a.level)
