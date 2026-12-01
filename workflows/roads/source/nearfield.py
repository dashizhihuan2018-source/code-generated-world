"""Street details with independent measured surfaces, and two source-mesh rock formations."""
import hashlib
import json
from pathlib import Path
from zipfile import ZipFile,ZIP_DEFLATED
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, map_coordinates
from shapely.geometry import Polygon,Point,box
import shapely as sh
from acquire import CACHE,RECORDS,ROOT,save_json
from build import material,jpeg,record
from gltf import Model

ITEMS=[
 ('water-valve-repair','给水井盖与开槽回填带','water_manhole_cover','road','Raunox 的独立井框、井盖网格嵌入非规则回填带。水字铭文、径向防滑纹和新旧沥青接缝可从低视角查看。'),
 ('fractured-kerb','碎裂沥青与分节路缘','AsphaltDamage001','road','真实 1.2 米破损路面高度与色彩图驱动凹坑和碎边，沿弧形分节路缘与高起步道收口。'),
 ('gully-sett-fan','铸铁路井与放射状石圈','ManholeCover009','road','摄影测量的锈蚀铸铁盖与周边环边落在独立石块构成的放射形井圈内，外接街道砖面。'),
 ('tidal-rock-shelf','潮间带 · 层状礁台','coast_rocks_05','terrain','海边实物岩体模型，顶面、断边及侧壁保留原始三维网格和同源 2K 贴图。'),
 ('split-rock-face','裂岩 · 节理与立面','rock_face_02','terrain','独立岩壁模型保留侧面节理、转角和遮蔽轮廓，使用原模型 UV、法线及 2K 色彩图。'),
]
SUPPORT={
 'water_manhole_cover':['asphalt_02','asphalt_04'],
 'AsphaltDamage001':['asphalt_04','rock_face_03','pavement_05'],
 'ManholeCover009':['brick_pavement_02','rock_face_03'],
}
def mesh_shape(model,shape,height,mat,period=(1,1),offset=(0,0)):
    polys=sh.get_parts(sh.constrained_delaunay_triangles(shape))
    if not len(polys):return
    xy=sh.get_coordinates(polys).reshape(-1,4,2)[:,:3,:]
    cross=(xy[:,1,0]-xy[:,0,0])*(xy[:,2,1]-xy[:,0,1])-(xy[:,1,1]-xy[:,0,1])*(xy[:,2,0]-xy[:,0,0])
    xy[cross>0]=xy[cross>0][:,[0,2,1]]
    xy,ids=np.unique(xy.reshape(-1,2).round(7),axis=0,return_inverse=True)
    vertices=np.column_stack([xy[:,0],np.full(len(xy),height),xy[:,1]])
    model.primitive(vertices,ids.reshape(-1,3),mat,uv=(xy+offset)/period)
def stone(model,outline,h,base,mat,shift=(0,0),bevel=.009):
    poly=Polygon(outline);ctr=np.array(poly.centroid.coords[0])
    pts=np.asarray(sh.orient_polygons(poly).exterior.coords[:-1])
    inset=ctr+(pts-ctr)*(1-bevel/max(.045,np.mean(np.linalg.norm(pts-ctr,axis=1))))
    mesh_shape(model,Polygon(inset),h,mat,period=(1,1),offset=shift)
    # Separate surface normals on the bevel and battered vertical face, with meter-scale UVs.
    pos=[];uv=[];idx=[]
    for i in range(len(pts)):
        j=(i+1)%len(pts)
        for a,b,top,low in [(inset,pts,h,h-bevel),(pts,pts,h-bevel,base)]:
            quad=np.array([[a[i,0],top,a[i,1]],[a[j,0],top,a[j,1]],[b[j,0],low,b[j,1]],[b[i,0],low,b[i,1]]])
            outward=quad.mean(axis=0)[[0,2]]-ctr
            n=np.cross(quad[1]-quad[0],quad[2]-quad[0])
            if np.dot(n[[0,2]],outward)<0:quad=quad[::-1]
            start=len(pos);pos.extend(quad);length=np.linalg.norm(pts[j]-pts[i])
            t=(pts[j]-pts[i])/length
            for v in quad:uv.append([np.dot(v[[0,2]],t)+shift[0],v[1]+shift[1]])
            idx.extend([[start,start+1,start+2],[start,start+2,start+3]])
    model.primitive(pos,idx,mat,uv=uv)

def original_mesh(model,key,shift=(0,0,0),center=False):
    data=json.loads((CACHE/key/(key+'.gltf')).read_text())
    buffers=[(CACHE/key/v['uri']).read_bytes() for v in data['buffers']]
    def array(index):
        a=data['accessors'][index];bv=data['bufferViews'][a['bufferView']]
        start=bv.get('byteOffset',0)+a.get('byteOffset',0)
        dtype={5126:'<f4',5125:'<u4',5123:'<u2',5121:'u1'}[a['componentType']]
        n={'SCALAR':1,'VEC2':2,'VEC3':3}[a['type']]
        stride=bv.get('byteStride',np.dtype(dtype).itemsize*n)
        return np.ndarray((a['count'],n),dtype,buffer=buffers[bv['buffer']],offset=start,strides=(stride,np.dtype(dtype).itemsize)).copy()
    images=[]
    for tex in data['textures']:
        path=data['images'][tex['source']]['uri']
        images.append(model.texture(key+'/'+path,(CACHE/key/path).read_bytes()))
    mats=[]
    for m in data['materials']:
        p=m['pbrMetallicRoughness']
        index=model.material(m['name'],base=images[p['baseColorTexture']['index']],orm=images[p['metallicRoughnessTexture']['index']],normal=images[m['normalTexture']['index']],metallic=p.get('metallicFactor',1),roughness=p.get('roughnessFactor',1))
        if m.get('doubleSided'):model.doc['materials'][index]['doubleSided']=True
        mats.append(index)
    rows=[]
    for node in data['nodes']:
        assert not any(k in node for k in ['translation','rotation','scale','matrix','children'])
        for p in data['meshes'][node['mesh']]['primitives']:
            a=p['attributes'];rows.append((array(a['POSITION']),array(p['indices']).reshape(-1,3),mats[p['material']],array(a['TEXCOORD_0']),array(a['NORMAL'])))
    if center:
        pts=np.concatenate([r[0] for r in rows]);low=pts.min(axis=0);mid=(low+pts.max(axis=0))/2;shift=-np.array([mid[0],low[1],mid[2]])
    for pos,idx,mat,uv,norm in rows:model.primitive(pos+shift,idx,mat,uv,source_normals=norm)

def chopped_road(model):
    old=material(model,'asphalt_02');patch=material(model,'asphalt_04',tint=(.73,.75,.76))
    seam=material(model,'asphalt_04',tint=(.23,.21,.18))
    well=model.material('Recessed water chamber',(.022,.019,.016),roughness=.96)
    border=Polygon([(-1.28,-.61),(-1.09,-.91),(.72,-.97),(1.32,-.60),(1.27,.72),(.80,.86),(-1.17,.84)])
    cut=Polygon([(-.91,-.9),(-.33,-.94),(.91,.79),(.28,.84),(-.10,.32),(-.41,.24),(-.53,-.09)])
    # Opening sized to the imported 690.76 mm frame; a ragged bitumen seal surrounds it.
    center=(-.05,-.05);hole=Point(*center).buffer(.333,quad_segs=96)
    ang=np.arange(152)*2*np.pi/152
    radius=.367+.005*np.sin(7*ang+.3)+.004*np.cos(13*ang-.25)+.003*np.sin(19*ang)
    seal=Polygon(np.column_stack([center[0]+radius*np.cos(ang),center[1]+radius*np.sin(ang)]))
    cut=cut.union(seal.buffer(.12)).intersection(border)
    mesh_shape(model,border.difference(cut),.058,old,(3,3),(.6,1.3))
    mesh_shape(model,cut.difference(seal),.059,patch,(4.04,4.04),(1.1,.8))
    mesh_shape(model,seal.difference(hole),.060,seam,period=(2.1,2.1))
    mesh_shape(model,Point(*center).buffer(.34,quad_segs=72),.005,well)
    original_mesh(model,'water_manhole_cover',shift=(center[0],.026,center[1]))

def map_im(key,channel):
    return Image.open(next((CACHE/key).glob('*_'+channel+'.jpg')))

def relief_assembly(model,key,span,texsize,rect,center,basekey,amplitude):
    # Composite at fixed physical scale: source opacity bounds the individual scanned feature.
    w,d=span;nx,ny=texsize
    x=(np.arange(nx)+.5)/nx*w-w/2;z=(np.arange(ny)+.5)/ny*d-d/2
    u=(x-center[0])/rect+.5;v=(z-center[1])/rect+.5
    vi,ui=np.ix_(np.clip((v*2048).astype(int),0,2047),np.clip((u*2048).astype(int),0,2047))
    inside=(v[:,None]>=0)&(v[:,None]<1)&(u[None,:]>=0)&(u[None,:]<1)
    def pixel(ch,mode='RGB'):
        img=map_im(key,ch).convert(mode)
        img=img.resize((2048,2048)) if img.size!=(2048,2048) else img
        return np.asarray(img)[vi,ui]
    mask=pixel('Opacity','L').astype('float32')/255*inside
    basewidth=np.array(record(basekey)['dimensions_mm'][:2])/1000
    bx=(((x+.73)/basewidth[0])%1*2048).astype(int);bz=(((z+.43)/basewidth[1])%1*2048).astype(int)
    material_images=[]
    for base_ch,scan_ch in [('Diffuse','Color'),('nor_gl','NormalGL'),('arm','Roughness')]:
        back=np.asarray(Image.open(CACHE/basekey/(base_ch+'.jpg')).convert('RGB').resize((2048,2048)))[np.ix_(bz,bx)]
        if scan_ch=='Roughness':
            rough=pixel('Roughness','L')
            metal=pixel('Metalness','L') if key=='ManholeCover009' else np.zeros_like(rough)
            ao=pixel('AmbientOcclusion','L') if key=='ManholeCover009' else np.full_like(rough,255)
            over=np.stack([ao,rough,metal],axis=-1)
        else:over=pixel(scan_ch)
        image=np.rint(back*(1-mask[:,:,None])+over*mask[:,:,None]).astype('uint8')
        material_images.append(model.texture(key+' '+scan_ch,jpeg(Image.fromarray(image),95)))
    tex,nrm,orm=material_images
    mat=model.material('Inlaid street survey '+key,base=tex,normal=nrm,orm=orm,roughness=1,metallic=1,normal_scale=.76)
    n=329;m=round(n*d/w);zg,xg=np.mgrid[0:m,0:n]
    U=xg/(n-1);V=zg/(m-1)
    # Displacement is normalized. Its meter amplitude here is an art-directed reconstruction parameter.
    raw=pixel('Displacement','L').astype('float32')/255
    h=map_coordinates((raw-.69)*amplitude*mask,[V*(ny-1),U*(nx-1)],order=1)
    ids=np.arange(n*m).reshape(m,n);a,b,c,e=ids[:-1,:-1],ids[1:,:-1],ids[1:,1:],ids[:-1,1:]
    tris=np.concatenate([np.stack([a,b,c],-1).reshape(-1,3),np.stack([a,c,e],-1).reshape(-1,3)])
    pos=np.stack([(U-.5)*w,.08+h,(V-.5)*d],axis=-1).reshape(-1,3)
    if key=='ManholeCover009':
        # Remove the ports on the photographed cast-iron cover, with a recessed shadow bed beneath.
        uvcenter=np.column_stack([U.ravel(),V.ravel()])[tris].mean(axis=1)
        xx=(uvcenter[:,0]-.5)*w;zz=(uvcenter[:,1]-.5)*d
        sample=map_coordinates(raw,[uvcenter[:,1]*(ny-1),uvcenter[:,0]*(nx-1)],order=1)
        r=np.hypot(xx-center[0],zz-center[1]);tris=tris[~((sample<.113)&(r<rect*.39))]
    model.primitive(pos,tris,mat,np.stack([U,V],-1).reshape(-1,2))

def broken_kerb(model):
    relief_assembly(model,'AsphaltDamage001',(2.40,1.28),(2048,1152),1.20,(-.13,-.005),'asphalt_04',.092)
    granite=material(model,'rock_face_03',tint=(.76,.79,.80));walk=material(model,'pavement_05')
    mortar=model.material('Recessed bedding mortar',(.16,.15,.13))
    x_edges=[-1.20,-.71,-.09,.48,1.20]
    def z(x):return .59+.064*((x+.34)/1.50)**2
    boundary=[(x,z(x)) for x in x_edges]
    mesh_shape(model,Polygon(boundary+[(1.2,1.05),(-1.2,1.05)]),.149,mortar)
    for i,(a,b) in enumerate(zip(x_edges,x_edges[1:])):
        a+=.004;b-=.005
        outline=[(a,z(a)),(a+.042,z(a)-.004),(b-.055,z(b)),(b,z(b)+.018),(b,z(b)+.19),(a,z(a)+.184)]
        stone(model,outline,.221+.002*np.sin(i),.073,granite,(i*.41,i*.62),bevel=.016)
    path=Polygon([(x,z(x)+.185) for x in x_edges]+[(1.20,1.05),(-1.20,1.05)])
    mesh_shape(model,path,.212,walk,(3.45,3.45))

def iron_setts(model):
    # Center scan takes a 0.72 m design window. Original provider supplies no metric width here.
    relief_assembly(model,'ManholeCover009',(1.46,1.06),(2048,1536),.72,(-.07,.04),'brick_pavement_02',.035)
    stone_mat=material(model,'rock_face_03',tint=(.78,.79,.79))
    bed=model.material('Recessed drain ports',(.025,.023,.021),roughness=.96)
    center=(-.07,.04)
    mesh_shape(model,Point(*center).buffer(.34,quad_segs=64),.052,bed)
    for i in range(19):
        a0=2*np.pi*i/19+.010;a1=2*np.pi*(i+1)/19-.010
        angles=np.linspace(a0,a1,5)
        ri=.349+.003*np.sin(3*i);ro=.466+.005*np.cos(1.7*i)
        outline=[(center[0]+r*np.cos(t),center[1]+r*np.sin(t)) for r,ts in [(ro,angles),(ri,angles[::-1])] for t in ts]
        stone(model,outline,.088+.002*np.sin(i),.073,stone_mat,(i*.23,i*.37),bevel=.0038)
    # Curved outer edge makes the brick threshold an independent assembly.
    foot=Polygon([(-.73,-.525),(.73,-.525),(.73,.529),(.68,.68),(.40,.76),(-.28,.78),(-.73,.62)])
    tail=foot.difference(box(-.73,-.53,.73,.53))
    mesh_shape(model,tail,.08,material(model,'brick_pavement_02'),(2,2),(.73,.43))

def build_detail(item):
    slug,name,key,subtype,description=item
    r=record(key);support=SUPPORT.get(key,[])
    credits='; '.join(dict.fromkeys([r['author']]+[record(s)['author']+' / Poly Haven' for s in support]))
    model=Model(name,credits)
    if key=='water_manhole_cover':chopped_road(model)
    elif key=='AsphaltDamage001':broken_kerb(model)
    elif key=='ManholeCover009':iron_setts(model)
    else:original_mesh(model,key,center=True)
    model.doc['asset']['extras']={'source':r['url'],'unit':'meter'}
    info={'id':'roads-hq-'+slug,'name':name,'category':'roads','subtype':subtype,'description':description,'author':credits,'license':'CC0-1.0','url':r['url'],'origin':'derived' if support else 'collected','kind':'street-assembly' if support else 'rock-scan','qualityLevel':'推荐近景','reviewStatus':'制作侧复验'}
    dst=ROOT/'models'/(info['id']+'.glb');model.write(dst)
    rel='premium/roads/'
    info.update(file=rel+'models/'+dst.name,hash=hashlib.sha256(dst.read_bytes()).hexdigest(),preview=rel+'previews/'+info['id']+'.webp',source=rel+'source/'+info['id']+'.zip',sourceRecord=rel+'source/records/'+key+'.json')
    with ZipFile(ROOT/'source'/(info['id']+'.zip'),'w',ZIP_DEFLATED,compresslevel=3) as archive:
        for f in sorted((CACHE/key).rglob('*')):
            if f.is_file() and (f.suffix in ['.gltf','.bin','.jpg'] and not f.name.endswith('NormalDX.jpg')):archive.write(f,key+'/'+str(f.relative_to(CACHE/key)))
        for n in [key,*support]:archive.write(RECORDS/(n+'.json'),'records/'+n+'.json')
        archive.writestr('CREDITS.txt',credits+'\nCC0-1.0\n'+r['url']+'\n'+description+'\n')
    return info
