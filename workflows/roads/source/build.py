"""Create self-contained, meter-scale, Y-up GLBs from the acquired survey windows."""
import hashlib
import io
import json
from functools import lru_cache
from pathlib import Path
from zipfile import ZipFile,ZIP_DEFLATED

import numpy as np
from PIL import Image
from rasterio.features import shapes
from rasterio.transform import from_bounds
from scipy.ndimage import gaussian_filter, map_coordinates
import shapely as sh
from shapely.affinity import translate
from shapely.geometry import shape,Polygon,LineString,Point,box
from shapely.geometry.polygon import orient
from shapely.ops import unary_union
from acquire import ROOT,CACHE,RECORDS,NL,CH,save_json
from gltf import Model

def record(k):return json.loads((RECORDS/(k+'.json')).read_text())
def jpeg(image,quality):
    out=io.BytesIO();image.convert('RGB').save(out,'JPEG',quality=quality,subsampling=0,optimize=False);return out.getvalue()
@lru_cache(None)
def surface_images(k):
    r=record(k)
    imgs={ch:jpeg(Image.open(CACHE/k/(ch+'.jpg')),q) for ch,q in [('Diffuse',92),('nor_gl',94),('arm',88)]}
    return r,imgs
def material(model,key,tint=(1,1,1),macro=None):
    ref,imgs=surface_images(key)
    base=model.texture('Measured orthophoto',macro) if macro is not None else model.texture(key+' color',imgs['Diffuse'])
    normal=model.texture(key+' normal',imgs['nor_gl'])
    orm=model.texture(key+' roughness AO',imgs['arm'])
    return model.material(key,color=tint,base=base,normal=normal,orm=orm,metric_uv=int(macro is not None),
                          normal_scale=.28 if macro is not None else .78,roughness=1)
def dense_grid(n):
    ids=np.arange(n*n,dtype='uint32').reshape(n,n)
    a,b,c,d=ids[:-1,:-1].ravel(),ids[:-1,1:].ravel(),ids[1:,1:].ravel(),ids[1:,:-1].ravel()
    return np.concatenate([np.stack([a,c,b],axis=1),np.stack([a,d,c],axis=1)])
def terrain(model,r,dem,image,surf):
    # Separate 1.5K tiles keep full-survey colors while making sub-ortho detail
    # visible on approach without a nonstandard runtime terrain shader.
    span=r['span_m'];n=len(dem)
    source,channels=surface_images(surf)
    metric=np.array(source['dimensions_mm'][:2])/1000
    normal=model.texture(surf+' normal',channels['nor_gl'])
    orm=model.texture(surf+' roughness AO',channels['arm'])
    bound=np.round(np.linspace(0,n-1,5)).astype(int)
    texels=1536
    pitch=span/4/(texels-2)
    frequency=np.maximum(8,np.round(metric/pitch).astype(int))
    detail_img=Image.open(CACHE/surf/'Diffuse.jpg').convert('L').resize(tuple(frequency),Image.Resampling.LANCZOS)
    detail=np.asarray(detail_img,'float32')/255
    # Retain grain and fissures; discard broad shading already supplied by the orthophoto.
    band=np.log(np.maximum(.045,detail))-gaussian_filter(np.log(np.maximum(.045,detail)),max(2.0,frequency[0]*.11),mode='wrap')
    band=np.clip(band,-.48,.38)
    for row in range(4):
        for col in range(4):
            i0,i1=bound[col:col+2];j0,j1=bound[row:row+2]
            f0,f1=i0/(n-1),i1/(n-1);g0,g1=j0/(n-1),j1/(n-1)
            du=(f1-f0)/(texels-2);dv=(g1-g0)/(texels-2)
            region=((f0-du)*image.width,(g0-dv)*image.height,(f1+du)*image.width,(g1+dv)*image.height)
            rgb=np.asarray(image.transform((texels,texels),Image.Transform.EXTENT,region,Image.Resampling.BICUBIC),'float32')/255
            # Edge padding is needed only at the outside of the source image.
            if col==0:rgb[:,0]=rgb[:,1]
            if col==3:rgb[:,-1]=rgb[:,-2]
            if row==0:rgb[0]=rgb[1]
            if row==3:rgb[-1]=rgb[-2]
            u=(f0+(np.arange(texels)-.5)*du)*span/metric[0]
            v=(g0+(np.arange(texels)-.5)*dv)*span/metric[1]
            xs=(np.floor(u*frequency[0]).astype(int)%frequency[0])
            ys=(np.floor(v*frequency[1]).astype(int)%frequency[1])
            grain=band[ys[:,None],xs[None,:]]
            contrast=.65 if surf=='snow_02' else .90
            composite=np.clip(rgb*np.exp(contrast*grain[:,:,None]),0,1)
            tile=Image.fromarray(np.round(composite*255).astype('uint8'))
            tex=model.texture(f'Orthophoto with scanned detail {row}-{col}',jpeg(tile,90))
            mat=model.material(f'Survey block {row}-{col}',base=tex,normal=normal,orm=orm,metric_uv=1,normal_scale=.52,roughness=1)
            zz,xx=np.mgrid[j0:j1+1,i0:i1+1].astype('float32')
            z=zz.ravel()/(n-1);x=xx.ravel()/(n-1)
            uv=np.column_stack([((x-f0)/(f1-f0)*(texels-2)+1)/texels,((z-g0)/(g1-g0)*(texels-2)+1)/texels])
            pos=np.column_stack([(x-.5)*span,(dem[j0:j1+1,i0:i1+1]-dem.min()).ravel(),(z-.5)*span])
            ny,nx=xx.shape
            ids=np.arange(nx*ny).reshape(ny,nx)
            a,b,c,d=ids[:-1,:-1].ravel(),ids[:-1,1:].ravel(),ids[1:,1:].ravel(),ids[1:,:-1].ravel()
            faces=np.concatenate([np.column_stack([a,c,b]),np.column_stack([a,d,c])])
            model.primitive(pos,faces,mat,uv,np.column_stack([x,z])*span/metric)
    return []
def polygons(g):
    return [p for p in sh.get_parts(g) if p.geom_type=='Polygon' and p.area>.0001]

class Street:
    def __init__(self,r,dem):
        self.span=r['span_m'];self.e,self.n=r['center_east_north_m']
        self.floor=gaussian_filter(dem,.75)
        self.offset=float(dem.min())
        self.prims={}
    def height(self,x,z):
        factor=(len(self.floor)-1)/self.span
        return map_coordinates(self.floor,[(z+self.span/2)*factor,(x+self.span/2)*factor],order=1,mode='nearest')-self.offset
    def local(self,geo): return translate(geo,-self.e,-self.n)
    def add(self,mat,pos,idx,uv=None):
        if len(idx)==0:return
        self.prims.setdefault(mat,[]).append((np.asarray(pos),np.asarray(idx),None if uv is None else np.asarray(uv)))
    def surface(self,geo,mat,h=0,period=None):
        parts=polygons(geo)
        if not parts:return
        # Clip the real footprint to survey sampling cells before triangulation.
        unit=1.45
        lo,bo,hi,to=geo.bounds
        xx,yy=np.meshgrid(np.arange(np.floor(lo/unit)*unit,hi,unit),np.arange(np.floor(bo/unit)*unit,to,unit))
        cells=sh.box(xx.ravel(),yy.ravel(),xx.ravel()+unit,yy.ravel()+unit)
        clipped=sh.get_parts(sh.intersection(cells,geo))
        clipped=clipped[sh.get_type_id(clipped)==3]
        tris=sh.get_parts(sh.constrained_delaunay_triangles(clipped))
        if not len(tris):return
        xy=sh.get_coordinates(tris).reshape(-1,4,2)[:,:3,:]
        winding=(xy[:,1,0]-xy[:,0,0])*(xy[:,2,1]-xy[:,0,1])-(xy[:,1,1]-xy[:,0,1])*(xy[:,2,0]-xy[:,0,0])
        xy[winding<0]=xy[winding<0][:,[0,2,1]]
        coords,idx=np.unique(xy.round(5).reshape(-1,2),axis=0,return_inverse=True)
        x=coords[:,0];z=-coords[:,1];y=self.height(x,z)+h
        self.add(mat,np.column_stack([x,y,z]),idx.reshape(-1,3),None if period is None else np.column_stack([x,z])/period)
    def curb(self,line,mat):
        # Each 0.85 m unit has its own bevel and end joints. Bounds follow the BGT footprint.
        oriented=line
        total=line.length
        if total<.18:return
        count=max(1,round(total/.85))
        steps=np.linspace(0,total,count+1)
        start=sh.line_interpolate_point(oriented,steps[:-1]+.008)
        end=sh.line_interpolate_point(oriented,steps[1:]-.008)
        a=sh.get_coordinates(start);b=sh.get_coordinates(end)
        d=b-a;length=np.linalg.norm(d,axis=1)
        keep=length>.05;a=a[keep];b=b[keep];d=d[keep]/length[keep,None]
        if not len(a):return
        inward=np.column_stack([-d[:,1],d[:,0]]) # left side of oriented pavement ring
        profile=[(0,.0),(0,.104),(.026,.128),(.148,.128),(.158,.115),(.158,.0)]
        va=[]
        for p in [a,b]:
            for w,h in profile:
                pos=p+inward*w
                va.append(np.column_stack([pos[:,0],self.height(pos[:,0],-pos[:,1])+h,-pos[:,1]]))
        vertices=np.transpose(np.array(va),(1,0,2));n=len(profile)
        # Split faces for flat normals and stable hard edges.
        faces=[[j,n+j,n+(j+1)%n,(j+1)%n] for j in range(n)]
        faces.extend([list(range(n)),list(range(2*n-1,n-1,-1))])
        for face in faces:
            quad=vertices[:,face,:];count=len(face)
            normal=np.cross(quad[:,1]-quad[:,0],quad[:,2]-quad[:,0])
            outward=quad.mean(axis=1)-vertices.mean(axis=1)
            flip=(normal*outward).sum(axis=1)<0
            quad[flip]=quad[flip,::-1]
            indices=np.arange(len(quad)*count).reshape(-1,count)
            tris=np.concatenate([indices[:,[0,j-1,j]] for j in range(2,count)])
            self.add(mat,quad.reshape(-1,3),tris)
    def flush(self,model):
        for mat,pieces in self.prims.items():
            v=[];f=[];u=[];base=0
            for pos,idx,uv in pieces:
                v.append(pos);f.append(idx+base);base+=len(pos)
                if uv is not None:u.append(uv)
            model.primitive(np.concatenate(v),np.concatenate(f),mat,np.concatenate(u) if u else None)
def category(f):
    fn=f['purpose']
    if fn in ['voetpad','voetgangersgebied','voetpad op trap','ruiterpad']:return 'walk'
    if fn=='fietspad':return 'cycle'
    if f['surface']=='open verharding':return 'setts'
    return 'traffic'

def painted_lines(image,span):
    # Keep pale, narrow survey-image components. Large vehicle roofs, buildings and broad glare fail the size test.
    rgb=np.asarray(image,dtype='float32')/255
    light=rgb.mean(axis=2)
    mask=(light>.56)&((rgb.max(axis=2)-rgb.min(axis=2))<.14)&(light-gaussian_filter(light,8)>.115)
    transform=from_bounds(-span/2,-span/2,span/2,span/2,*image.size)
    result=[]
    for geom,val in shapes(mask.astype('uint8'),mask=mask,transform=transform):
        p=shape(geom).buffer(0)
        if not .08<p.area<7:continue
        r=p.minimum_rotated_rectangle
        if r.geom_type!='Polygon':continue
        edges=np.linalg.norm(np.diff(np.asarray(r.exterior.coords),axis=0),axis=1)
        if .09<min(edges)<.82 and max(edges)>max(.55,2*min(edges)) and p.area/r.area>.48:
            result.append(r if p.area/r.area>.78 else p.buffer(.085,join_style='round').buffer(-.085).simplify(.035))
    return unary_union(result)
def assemble_street(model,r,dem,image,k):
    s=Street(r,dem);raw=json.loads((CACHE/k/'features.json').read_text())
    rows=sorted(raw,key=lambda row:-(row['level'] or 0))
    keys=list(dict.fromkeys(category(f) for f in rows))
    # Class priority resolves coincident ground-level survey boundaries without overlapping surfaces.
    by={key:unary_union([s.local(shape(f['geometry'])) for f in rows if category(f)==key]).buffer(0) for key in keys}
    occupied=Polygon()
    for key in ['walk','cycle','setts','traffic']:
        if key in by:
            by[key]=by[key].difference(occupied);occupied=occupied.union(by[key])
    district=next(i for i,site in enumerate(NL) if site[0]==k)
    roadmat=['asphalt_02','asphalt_04'][district%2]
    walkmat=['pavement_05','herringbone_pavement','brick_pavement_02'][district%3]
    mats={'traffic':roadmat,'walk':walkmat,'cycle':roadmat,'setts':'cobblestone_pavement'}
    curbstone=model.material('Bevelled precast curb',(.48,.46,.40))
    from hofplein import pavement_markings,paint_material
    wear=paint_material(model,CACHE/'asphalt_04'/'Diffuse.jpg',jpeg) if k=='hofplein' else model.material('Surveyed pale road markings',(.81,.80,.72))
    for key,geom in by.items():
        if geom.is_empty:continue
        surf=mats[key];mat=material(model,surf,tint=(.62,.27,.23) if key=='cycle' else (1,1,1))
        period=np.asarray(record(surf)['dimensions_mm'][:2])/1000
        h=.122 if key=='walk' else .017 if key=='cycle' else 0
        s.surface(geom,mat,h,period)
        if key=='walk':
            for poly in polygons(geom):
                poly=orient(poly,sign=1)
                for ring in [poly.exterior,*poly.interiors]:
                    # Exclude artificial crop boundaries from the curb network.
                    border=box(-s.span/2+.03,-s.span/2+.03,s.span/2-.03,s.span/2-.03)
                    for line in sh.get_parts(ring.intersection(border)):
                        if line.geom_type=='LineString':s.curb(line,curbstone)
    paint=pavement_markings() if k=='hofplein' else painted_lines(image,s.span)
    traffic=unary_union([by[key] for key in ['traffic','setts'] if key in by])
    if not traffic.is_empty and not paint.is_empty:s.surface(paint.intersection(traffic),wear,.019,[2,2] if k=='hofplein' else None)
    details=json.loads((CACHE/k/'details.json').read_text())
    detail_geo(s,model,details,by)
    carriage=unary_union([by[q] for q in ['traffic','setts','cycle'] if q in by])
    walk=by.get('walk',Polygon())
    aim=None;score=-np.inf
    for x in np.arange(-s.span*.46,s.span*.46,1.8):
        for y in np.arange(-s.span*.46,s.span*.46,1.8):
            point=Point(x,y)
            if not occupied.covers(point):continue
            margin=point.distance(occupied.boundary)
            feature_score=0 if walk.is_empty else 4/(1+abs(point.distance(walk.boundary)-1.1))
            value=min(7,margin)*1.5+feature_score+2*carriage.covers(point)-np.hypot(x,y)*.036
            if value>score:score=value;aim=[round(float(x),3),round(float(-y),3)]
    if k=='hofplein':aim=[8.7,-30.8]
    if aim:model.doc['asset']['extras']={'previewXZ':aim}
    landscape_used=[]
    verges=json.loads((CACHE/k/'verges.json').read_text())
    for kind,source,lift in [('planting','grass_ground',.065),('bare','brown_mud',.055),('paved',walkmat,.088)]:
        parts=[]
        for row in verges:
            cover=row['surface'] or ''
            target='planting' if row['layer']=='begroeidterreindeel' or cover=='groenvoorziening' else 'bare' if cover in ['onverhard','erf'] else 'paved'
            if target==kind:parts.append(s.local(shape(row['geometry'])))
        if not parts:continue
        region=unary_union(parts).difference(occupied)
        if region.is_empty or region.area<.04:continue
        occupied=occupied.union(region)
        m=material(model,source);period=np.asarray(record(source)['dimensions_mm'][:2])/1000
        s.surface(region,m,lift,period);landscape_used.append(source)
    s.flush(model)
    return sorted(set(landscape_used) | {mats[key] for key,g in by.items() if not g.is_empty})

def lathe(s,mat,x,z,base,profile,segments=24):
    a=np.arange(segments)*np.pi*2/segments
    rings=[np.column_stack([x+rad*np.cos(a),np.full(segments,base+h),z+rad*np.sin(a)]) for h,rad in profile]
    pos=np.concatenate(rings)
    tris=[]
    for j in range(len(rings)-1):
        for i in range(segments):
            v=j*segments+i;w=j*segments+(i+1)%segments
            tris.extend([[v,v+segments,w+segments],[v,w+segments,w]])
    s.add(mat,pos,tris)
    for front,ring in [(False,rings[0]),(True,rings[-1])]:
        ring=ring[::-1] if front else ring
        s.add(mat,ring,[[0,i,i+1] for i in range(1,len(ring)-1)])
def block(s,mat,x,y,z,w,h,d):
    corners=np.array([[-1,0,-1],[1,0,-1],[1,0,1],[-1,0,1],[-1,1,-1],[1,1,-1],[1,1,1],[-1,1,1]])*[w/2,h,d/2]+[x,y,z]
    for face in [[0,1,2,3],[4,7,6,5],[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0]]:
        s.add(mat,corners[face],[[0,1,2],[0,2,3]])
def detail_geo(s,model,details,areas):
    dark=model.material('Weathered cast iron',(.072,.068,.06),roughness=.72,metallic=.44)
    zinc=model.material('Galvanized street hardware',(.33,.35,.34),roughness=.5,metallic=.72)
    trim=model.material('Dark enamel',(.061,.08,.084),roughness=.42,metallic=.35)
    lens=model.material('Opal lens',(.80,.83,.78),roughness=.32)
    road=unary_union(list(areas.values()))
    tracks=[]
    for d in details:
        g=s.local(shape(d['geometry']))
        if d['layer']=='spoor':
            if d['kind'] in [None,'tram','lightrail','sneltram']:tracks.extend([p for p in sh.get_parts(g) if p.geom_type=='LineString'])
            continue
        if g.geom_type!='Point' or not road.covers(g):continue
        x,z=g.x,-g.y;y=float(s.height(np.array([x]),np.array([z]))[0])
        if 'walk' in areas and areas['walk'].covers(g):y+=.122
        elif 'cycle' in areas and areas['cycle'].covers(g):y+=.017
        kind=d['kind'] or ''
        if d['layer']=='put':
            if kind=='kolk':
                block(s,dark,x,y+.012,z,.43,.034,.50)
                for dx in np.linspace(-.177,.177,8):block(s,zinc,x+dx,y+.046,z,.014,.009,.42)
            else:
                radius=.31 if 'riool' in kind else .17
                lathe(s,dark,x,z,y+.012,[(0,radius),(.034,radius),(.047,radius-.015)],36)
                for p in np.linspace(-.7,.7,8)*radius:
                    width=2*np.sqrt((radius*.82)**2-p*p)
                    block(s,zinc,x,y+.059,z+p,width,.004,.009)
        elif kind=='lichtmast':
            lathe(s,zinc,x,z,y,[(0,.18),(.08,.18),(.12,.132),(.84,.124),(.89,.096),(5.35,.059)],20)
            block(s,trim,x+.34,y+5.24,z,.77,.085,.093)
            block(s,trim,x+.81,y+5.20,z,.50,.126,.24)
            block(s,lens,x+.82,y+5.18,z,.43,.027,.184)
        elif kind=='afsluitpaal':
            lathe(s,trim,x,z,y,[(0,.11),(.11,.118),(.14,.087),(.76,.077),(.81,.085),(.85,.056)],16)
            lathe(s,lens,x,z,y,[(.59,.083),(.64,.083)],16)
    if tracks:
        # BGT spoor represents a track axis. Two strips mark the running rails.
        rails=[]
        for line in tracks:
            for dist in [-.7175,.7175]:
                offset=line.offset_curve(dist)
                if not offset.is_empty:rails.append(offset.buffer(.036,cap_style='flat'))
        if rails:
            footprint=unary_union(rails).intersection(road)
            for key,region in areas.items():
                h=.122 if key=='walk' else .017 if key=='cycle' else 0
                s.surface(footprint.intersection(region),zinc,h+.024)

def build(site):
    k=site[0];r=record(k);terrain_asset=r['subtype']=='terrain'
    stem='roads-hq-'+k
    base=CACHE/k;dem=np.load(base/'dem.npy');image=Image.open(base/'ortho.png').convert('RGB')
    credits='© swisstopo' if terrain_asset else 'Kadaster LV-BGT / '+', '.join(r['authorities'])+'; AHN / Rijkswaterstaat; 2024 imagery © Samenwerkingsverband Beeldmateriaal'
    model=Model(r['name'],credits)
    if terrain_asset:
        surf='snow_02' if k in ['bernina'] else 'rock_face_03'
        terrain(model,r,dem,image,surf);used=[surf]
    else:used=assemble_street(model,r,dem,image,k)
    credits+='; '+', '.join(sorted(set(record(i)['author'] for i in used)))+' / Poly Haven'
    model.doc['asset']['copyright']=credits
    model.doc['asset']['extras']={**model.doc['asset'].get('extras',{}),'source':r['dtm_item'] if terrain_asset else r['footprints'],'unit':'meter','eastNorthCenter':r['center_east_north_m'],'datum':r['crs'],'altitudeOffsetM':float(dem.min())}
    target=ROOT/'models'/(stem+'.glb');model.write(target)
    rel='premium/roads/'
    license='swisstopo OGD (attribution required); Poly Haven CC0-1.0' if terrain_asset else 'BGT & AHN CC0-1.0; aerial marking reference CC-BY-4.0; Poly Haven CC0-1.0'
    size=r['span_m'];relief=float(np.ptp(dem))
    description=(f'{size} 米实测地形切片，高差 {relief:.1f} 米。0.5 米高程网格配准同范围正射影像，并叠加近景细部法线。' if terrain_asset else f'{size} 米取景范围内的真实道路边界与地形。按实物尺度铺设 PBR 地表，路面分类来自 BGT，路缘和街道设施依测绘位置重建。')
    notes={
        'damrak':'沿街并列慢行道、公共交通带和有轨线路。',
        'muntplein':'铸币广场南侧，多股弯曲轨道与街角步道汇合。',
        'leidseplein':'开阔石铺步行广场由有轨公交带分隔，保留测绘灯杆点位。',
        'weesperplein':'平行车行道和自行车道穿过分隔带，呈现多层次道路断面。',
        'rokin':'多条纵向铺面分带，红色骑行道沿街边缘延伸。',
        'hofplein':'截取环形交汇区的路缘、绿化地块和外侧车行道。',
        'blaak':'公共交通带、骑行道与人行铺面在同一截面内并排。',
        'coolsingel':'自行车道和停车带穿插于铺装区，可查看井盖及灯杆。',
        'vredenburg':'本地街巷与步行铺面交接，保留登记的路桩和地面公用设施。',
        'neude':'广场周边铺装、停车面和步道，设有按调查位置重建的排水构件。',
    }
    if k in notes:description=f"{size} 米街区裁片。"+notes[k]+"地面依据 AHN 测高，近景铺面使用实尺 PBR 纹理。"
    rec=dict(id=stem,name=r['name'],category='roads',description=description,file=rel+'models/'+target.name,author=credits,license=license,url=model.doc['asset']['extras']['source'],hash=hashlib.sha256(target.read_bytes()).hexdigest(),origin='derived',preview=rel+'previews/'+stem+'.webp',source=rel+'source/'+stem+'.zip',sourceRecord=rel+'source/records/'+k+'.json',subtype=r['subtype'])
    # Store the exact working survey window; remote OGC services can change between releases.
    with ZipFile(ROOT/'source'/(stem+'.zip'),'w',compression=ZIP_DEFLATED,compresslevel=4) as archive:
        for f in sorted(base.iterdir()):
            archive.write(f,k+'/'+f.name)
        archive.write(RECORDS/(k+'.json'),'records/'+k+'.json')
        for m in used: archive.write(RECORDS/(m+'.json'),'records/'+m+'.json')
        archive.writestr('CREDITS.txt',credits+'\n'+license+'\n'+rec['url']+'\n')
    print(k,len(model.doc['meshes'][0]['primitives']),target.stat().st_size,flush=True)
    return rec

if __name__=='__main__':
    from concurrent.futures import ThreadPoolExecutor
    from nearfield import ITEMS,build_detail
    from patches import PATCHES,build_patch
    selection=json.loads((ROOT/'source/selection.json').read_text())
    surveys=[s for s in NL+CH if 'roads-hq-'+s[0] in selection]
    with ThreadPoolExecutor(max_workers=3) as ex:rows=list(ex.map(build,surveys))
    rows.extend(build_patch(site) for site in PATCHES)
    rows.extend(build_detail(site) for site in ITEMS)
    for row in rows:
        review=selection[row['id']]
        if row['hash']!=review['hash']:raise ValueError('Rebuilt asset differs from reviewed binary: '+row['id'])
        row.update(qualityLevel=review['qualityLevel'],reviewStatus=review['reviewStatus'])
    save_json(ROOT/'manifest.json',rows)
