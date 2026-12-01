"""Close-range surface relief derived from six independent Poly Haven datasets."""
import hashlib
import json
from concurrent.futures import ThreadPoolExecutor
from xml.etree import ElementTree as ET
from zipfile import ZipFile, ZIP_DEFLATED

import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_laplace,map_coordinates
from scipy.spatial import Delaunay
from acquire import CACHE,ROOT,RECORDS,fetch_material,download,save_json
from gltf import Model

PATCHES=[
 ('cobblestone_embedded_asphalt','铺面近摄 · 沥青包嵌卵石','road'),
 ('road_damaged','铺面近摄 · 破损路面断口','road'),
 ('asphalt_snow','铺面近摄 · 残雪沥青','road'),
 ('forest_ground_06','地表近摄 · 森林枯枝落叶','terrain'),
 ('red_laterite_soil_stones','地表近摄 · 红土碎石','terrain'),
 ('rock_boulder_cracked','地表近摄 · 裂隙岩块表面','terrain'),
]
def prepare(site):
    key=site[0]; fetch_material(key)
    r=json.loads((RECORDS/(key+'.json')).read_text())
    files=json.loads(download('https://api.polyhaven.com/files/'+key))
    for name,entry in [('height.png',files['Displacement']['2k']['png']),('surface.mtlx',files['mtlx']['2k']['mtlx'])]:
        r.setdefault('reliefSources',{})[name]={k:entry[k] for k in ['url','md5','size']}
        b=download(entry['url'])
        if hashlib.md5(b).hexdigest()!=entry['md5']:raise ValueError('Source hash '+key)
        (CACHE/key/name).write_bytes(b)
    mat=ET.parse(CACHE/key/'surface.mtlx')
    node=mat.find(".//displacement/input[@name='scale']")
    r['source_displacement_scale']=float(node.attrib['value'])
    save_json(RECORDS/(key+'.json'),r)
    return key
def build_patch(site):
    from build import material
    k,name,subtype=site
    rec=json.loads((RECORDS/(k+'.json')).read_text())
    res=385
    import rasterio
    with rasterio.open(CACHE/k/'height.png') as heightfile:
        source=heightfile.read(1)
    samples=source.astype('float32')/np.iinfo(source.dtype).max
    img=Image.fromarray(samples).resize((res,res),Image.Resampling.LANCZOS)
    h=np.asarray(img)*rec['source_displacement_scale']
    curv=np.abs(gaussian_laplace(h,1.05))
    # Regular support for broad slopes plus locally dense points on cracks and stones.
    yy,xx=np.mgrid[:res,:res]
    base=((xx%4==0)&(yy%4==0))|(xx==0)|(xx==res-1)|(yy==0)|(yy==res-1)
    middle=(xx%2==0)&(yy%2==0)&(curv>np.quantile(curv,.46))
    fine=curv>np.quantile(curv,.93)
    points=np.column_stack([xx[base|middle|fine],yy[base|middle|fine]])
    tri=Delaunay(points).simplices[:,[0,2,1]]
    uv=points.astype('float32')/(res-1)
    w,d=np.asarray(rec['dimensions_mm'][:2])/1000
    pos=np.column_stack([(uv[:,0]-.5)*w,h[points[:,1],points[:,0]]-h.min(),(uv[:,1]-.5)*d])
    author=rec['author']+' / Poly Haven';model=Model(name,author)
    model.primitive(pos,tri,material(model,k),uv)
    model.doc['asset']['extras']={'source':rec['url'],'unit':'meter','sourceDisplacementScale':rec['source_displacement_scale'],'previewXZ':[0,0]}
    stem='roads-hq-'+k.replace('_','-');dst=ROOT/'models'/(stem+'.glb');model.write(dst)
    rel='premium/roads/';zfile=ROOT/'source'/(stem+'.zip')
    with ZipFile(zfile,'w',compression=ZIP_DEFLATED,compresslevel=2) as z:
        for input_name in ['height.png','surface.mtlx']:z.write(CACHE/k/input_name,k+'/'+input_name)
        z.write(RECORDS/(k+'.json'),'records/'+k+'.json')
        z.writestr('CREDITS.txt',author+' — CC0-1.0\n'+rec['url']+'\n')
    return dict(id=stem,name=name,category='roads',subtype=subtype,kind='surface-relief',description=f'覆盖 {w:.2f} × {d:.2f} 米。依据独立表面高度图重建裂缝和起伏，2K 原色、法线及粗糙度适合贴地镜头。',file=rel+'models/'+dst.name,author=author,license='CC0-1.0',url=rec['url'],hash=hashlib.sha256(dst.read_bytes()).hexdigest(),origin='derived',preview=rel+'previews/'+stem+'.webp',source=rel+'source/'+zfile.name,sourceRecord=rel+'source/records/'+k+'.json')
if __name__=='__main__':
    with ThreadPoolExecutor(4) as pool:print(list(pool.map(prepare,PATCHES)),flush=True)
