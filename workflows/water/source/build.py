"""Build self-contained, metre-scale glTF 2.0 meshes from the spatial source windows."""
import hashlib
import io
import json
import struct
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
from vegetation import canopy_map, add_trees
from rock import apply_cliffs

SRC = Path(__file__).resolve().parent
OUT = SRC.parent
CREDIT = '© swisstopo. Base map attribution: © swisstopo, © FDFA, © FOEN, © FOCP, © SAC, © Naturefriends Switzerland, © opentransportdata.swiss'
LICENSE = 'swisstopo Open Government Data — free use for all purposes with attribution'
CONDITIONS = 'https://www.swisstopo.admin.ch/en/conditions-geodata'
SITES = json.loads((SRC/'sites.json').read_text())
MODEL_FOLDER = 'premium/water/models/'
PREVIEW_FOLDER = 'premium/water/previews/'
# These outlines are traced against the delivered orthophoto, in tenths of its extent.
# They correct mobile bars absent from the vector map and emerge above simulated waves.
BARS = {
    'kander-delta': [
        [(0,4.24),(2.3,3.55),(3.5,2.7),(5.1,2.15),(6.95,1.55),(7.2,3.5),(7.7,4.5),(8.52,6.42),(8.23,6.72),(6.4,6.72),(5.2,6.1),(3.3,5.64),(0,5.20)],
        [(0,0),(3.8,0),(3.4,.45),(2.2,.83),(0,1.45)],
        [(0,6.93),(2,7.36),(4.8,8.13),(6.0,8.42),(5.45,8.7),(5.04,10),(0,10)]],
    'reichenau': [
        [(0,0),(2.38,0),(2.40,1.57),(1.85,1.98),(.75,2.35),(0,2.8)],
        [(4.22,0),(10,0),(10,2.05),(7.35,2.61),(6.0,3.45),(5.55,3.96),(5.13,3.73),(4.83,3.26),(4.85,2.13)],
        [(3.12,10),(3.44,8.1),(3.70,7.05),(4.06,6.54),(4.97,7.05),(6.55,7.68),(6.95,8.05),(8.2,7.93),(9.46,7.32),(10,6.9),(10,10)]],
    'caumasee': [[(8.23,2.95),(8.8,2.58),(9.25,2.88),(9.45,3.24),(9.05,3.52),(8.4,3.5)]],
}


def resize(data, size, resample=Image.Resampling.BILINEAR):
    return np.asarray(Image.fromarray(data).resize((size,size), resample))


def water_mask(slug, mapped, photo):
    size = 640
    guide = Image.fromarray(resize(mapped * 255, size, Image.Resampling.NEAREST))
    if slug in ('kander-delta', 'reichenau'):
        guide = Image.new('L', (size,size), 255)
    for polygon in BARS.get(slug, []):
        ImageDraw.Draw(guide).polygon([(round(x*size/10),round(y*size/10)) for x,y in polygon],fill=0)
    wet = np.asarray(guide) > 0
    di = nd.distance_transform_edt(wet)
    do = nd.distance_transform_edt(~wet)
    trimap = np.where(wet,cv2.GC_PR_FGD,cv2.GC_PR_BGD).astype('uint8')
    radius = 10 if slug in ('kander-delta','reichenau') else 20
    trimap[di > radius] = cv2.GC_FGD
    trimap[do > radius] = cv2.GC_BGD
    cv2.setRNGSeed(42)
    rgb = np.asarray(photo.resize((size,size), Image.Resampling.LANCZOS))
    cv2.grabCut(np.ascontiguousarray(rgb[:,:,::-1]),trimap,None,np.zeros((1,65)),np.zeros((1,65)),3,cv2.GC_INIT_WITH_MASK)
    refined = (trimap % 2).astype('uint8')
    return nd.median_filter(refined,size=3)


def png(array):
    b = io.BytesIO()
    Image.fromarray(array.astype('uint8')).save(b,'PNG',compress_level=6)
    return b.getvalue()


def normal_map(gx, gy):
    inv = 1 / np.sqrt(1 + gx*gx + gy*gy)
    return np.uint8(np.clip(np.stack((-gx*inv, gy*inv, inv), axis=-1)*127.5+127.5,0,255))


def ripple_texture(seed, direction):
    """A seamless, band-limited short-wave spectrum, stored in tangent-space RGB."""
    size = 1024
    rng = np.random.default_rng(seed)
    noise = np.fft.rfft2(rng.normal(size=(size,size)))
    kx = np.fft.rfftfreq(size)[None,:]*size
    ky = np.fft.fftfreq(size)[:,None]*size
    k = np.hypot(kx,ky)
    angle = np.arctan2(ky,kx) - direction
    spectrum = np.zeros_like(k)
    for f, weight, spread in [(5.2,0.76,0.38),(13,0.28,0.40),(37,0.095,0.47),(83,0.035,0.48)]:
        band = np.exp(-0.5*(np.log(np.maximum(k,0.1)/f)/spread)**2)
        spectrum += weight * band * (0.13+0.87*np.cos(angle+0.22*np.log(np.maximum(k,1)))**6) / np.maximum(k,1)
    h = np.fft.irfft2(noise*spectrum, s=(size,size), axes=(0,1))
    gx = (np.roll(h,-1,axis=1)-np.roll(h,1,axis=1)) / 2
    gy = (np.roll(h,-1,axis=0)-np.roll(h,1,axis=0)) / 2
    factor = 0.23 / max(np.hypot(gx,gy).std(),1e-9)
    return png(normal_map(gx*factor, gy*factor))


def scene_fields(site, survey, photo):
    slug,_,_,_,_,_,span,kind,_,amplitude,wavelength,bearing = site
    ground, surface = survey['ground'], survey['surface']
    n = ground.shape[0]
    water = water_mask(slug,survey['water'],photo)
    wet = resize(water * 255, n) > 127
    pix = span/(n-1)
    signed = (nd.distance_transform_edt(wet)-nd.distance_transform_edt(~wet))*pix
    wave_envelope = np.clip((signed-0.1)/2.4,0,1)
    y_axis = np.linspace(-span/2,span/2,n)
    x,z = np.meshgrid(y_axis,y_axis)
    direction = np.deg2rad(bearing-90)
    rng = np.random.default_rng(sum(slug.encode()))
    phase_noise = 0.8*np.sin(x/8.1+z/11.3) + 0.43*np.cos(x/4.2-z/7.7)
    waves = np.zeros_like(x)
    for scale, part, offset in [(1,0.61,0),(.59,.25,.43),(1.93,.30,-.66),(.33,.08,.87)]:
        a = direction+offset
        theta = 2*np.pi*(x*np.cos(a)+z*np.sin(a))/(wavelength*scale)+phase_noise+rng.uniform(0,6)
        waves += part*(np.sin(theta)+.15*np.sin(2*theta))
    water_z = nd.gaussian_filter(ground,1.25)
    lakes = ('caumasee','seealpsee','oeschinensee','derborence','kander-delta')
    if slug in lakes:
        pool = float(np.median(ground[wet & (signed>2.0)]))
        water_z = np.full_like(ground,pool)
    # Return a continuous shoreline. Offshore is surveyed or level water with gravity waves.
    # The canopy returns are segmented separately from the ground and water.
    relief = np.maximum(0, nd.median_filter(surface-ground,size=3))
    canopy, crown = canopy_map(survey, photo, wet)
    # High first returns over vegetation belong to crowns. Keep ground available between stems.
    # Across exposed rock, DTM and orthophoto agree better than isolated high laser returns.
    structural = np.where(nd.maximum_filter(canopy, size=7),0,relief)
    if slug not in ('jonction',):
        structural = np.minimum(structural, 0.85)
    bank = ground + nd.gaussian_filter(structural, 0.70)
    if slug in ('kander-delta','reichenau'):
        bank += (1-np.exp(-np.maximum(-signed,0)/4))*0.30
    cross = np.clip((signed+1.3)/2.6,0,1)
    cross = cross*cross*(3-2*cross)
    elevations = (1-cross)*bank + cross*water_z + wave_envelope*amplitude*waves
    return x, z, elevations, wet, water, direction, crown


class GLB:
    def __init__(self, extras):
        self.payload = bytearray()
        self.j = dict(asset=dict(version='2.0',generator='代码生成世界 / surveyed waters',copyright=CREDIT),
            buffers=[{}],bufferViews=[],accessors=[],images=[],textures=[],
            samplers=[dict(magFilter=9729,minFilter=9987,wrapS=10497,wrapT=10497),
                      dict(magFilter=9729,minFilter=9987,wrapS=33071,wrapT=33071)],
            materials=[],meshes=[],nodes=[],scenes=[{'nodes':[0]}],scene=0,extras=extras)

    def view(self, data, **kwargs):
        while len(self.payload)%4: self.payload.append(0)
        i = len(self.j['bufferViews'])
        self.j['bufferViews'].append(dict(buffer=0,byteOffset=len(self.payload),byteLength=len(data),**kwargs))
        self.payload.extend(data)
        return i

    def attribute(self, values, kind, indices=False):
        values = np.ascontiguousarray(values,dtype='<u4' if indices else '<f4')
        view = self.view(values.tobytes(),target=34963 if indices else 34962)
        accessor = dict(bufferView=view,componentType=5125 if indices else 5126,count=len(values),type=kind)
        if kind == 'VEC3':
            accessor.update(min=values.min(axis=0).tolist(),max=values.max(axis=0).tolist())
        self.j['accessors'].append(accessor)
        return len(self.j['accessors'])-1

    def texture(self,data,mime,name,tile=False):
        i=len(self.j['images'])
        self.j['images'].append(dict(bufferView=self.view(data),mimeType=mime,name=name))
        self.j['textures'].append(dict(source=i,sampler=0 if tile else 1))
        return i

    def save(self,path):
        self.j['buffers'][0]['byteLength']=len(self.payload)
        doc=json.dumps(self.j,ensure_ascii=False,separators=(',',':')).encode()
        doc+=b' '*(-len(doc)%4)
        self.payload+=b'\0'*(-len(self.payload)%4)
        header=struct.pack('<4sII',b'glTF',2,28+len(doc)+len(self.payload))
        path.write_bytes(header+struct.pack('<I4s',len(doc),b'JSON')+doc+struct.pack('<I4s',len(self.payload),b'BIN\0')+self.payload)


def product(site):
    slug,name,_,_,_,_,span,kind,desc,amplitude,wavelength,_=site
    folder=SRC/'sites'/slug
    evidence=json.loads((folder/'evidence.json').read_text())
    photo_bytes=(folder/'orthophoto.jpg').read_bytes()
    photo=Image.open(io.BytesIO(photo_bytes))
    with np.load(folder/'survey.npz') as survey:
        x,z,heights,wet,mask,direction,crown=scene_fields(site,survey,photo)
        measured_ground=survey['ground']
    n=len(x)
    datum=round(float(heights.min())-0.03,2)
    geometry=GLB(dict(surveyBoundsLV95=evidence['boundsLV95'],verticalDatumMetersLN02=datum,units='m',
        copyright=CREDIT,license=LICENSE,terms=CONDITIONS,sourcePhoto=evidence['orthophoto']['url'],
        sourceDEM=[s['item'] for s in evidence['ground']],sourceDSM=[s['item'] for s in evidence['surface']],
        mappedWater=[s['url'] for s in evidence['outlines']],waveAmplitudeMetres=amplitude,waveLengthMetres=wavelength))
    gl=geometry.j
    rgb=np.asarray(photo.resize((1024,1024),Image.Resampling.LANCZOS),dtype='f4')/255
    luminance=rgb @ np.array([.2126,.7152,.0722],dtype='f4')
    do=nd.distance_transform_edt(1-mask)*span/len(mask)
    near=resize(np.exp(-do/1.25).astype('f4'),1024)
    base=geometry.texture(photo_bytes,'image/jpeg','SWISSIMAGE · 2048 px')
    # Fine stone/sediment detail from the orthophoto, restricted to a short spatial band.
    # Long shadows are not converted into surface relief.
    bump=nd.gaussian_filter(luminance,.9)-nd.gaussian_filter(luminance,3.3)
    dz,dx=np.gradient(bump)
    shore_n=geometry.texture(png(normal_map(dx*3.0,dz*3.0)),'image/png','Bank microrelief')
    wave_n=geometry.texture(ripple_texture(sum(slug.encode()),direction),'image/png','Short wave normal',True)
    water_rough=.13+.14*np.clip(luminance,0,1)+.38*np.clip((luminance-.48)*2.3,0,1)
    bank_rough=.88-.43*near+.06*(luminance-.5)
    orm=np.zeros((*luminance.shape,3),dtype='uint8');orm[:,:,0]=255
    mask_tex=resize(mask*255,1024)>127
    orm[:,:,1]=np.uint8(255*np.clip(np.where(mask_tex,water_rough,bank_rough),.09,.96))
    rough=geometry.texture(png(orm),'image/png','Foam and wet-shore roughness')
    for label,normal,uv,strength in [('Surveyed bank',shore_n,0,.72),('Water and whitewater',wave_n,1,min(.96,.50+amplitude*2.8))]:
        gl['materials'].append(dict(name=label,pbrMetallicRoughness=dict(baseColorTexture={'index':base},
            metallicFactor=0,roughnessFactor=1,metallicRoughnessTexture={'index':rough}),
            normalTexture=dict(index=normal,texCoord=uv,scale=strength)))
    p=np.stack((x,heights-datum,z),axis=-1)
    hz,hx=np.gradient(heights,span/(n-1))
    normals=np.stack((-hx,np.ones_like(hx),-hz),axis=-1)
    normals/=np.linalg.norm(normals,axis=-1,keepdims=True)
    tangent=np.stack((np.ones_like(hx),hx,np.zeros_like(hx)),axis=-1)
    tangent/=np.linalg.norm(tangent,axis=-1,keepdims=True)
    tangent=np.concatenate([tangent,-np.ones((*hx.shape,1))],axis=-1)
    coords=np.stack((x/span+.5,z/span+.5),axis=-1)
    repeat=2.9+1.10*wavelength
    uv1=np.stack(((x+span/2)/repeat,(z+span/2)/repeat),axis=-1)
    attrs=dict(POSITION=geometry.attribute(p.reshape(-1,3),'VEC3'),TANGENT=geometry.attribute(tangent.reshape(-1,4),'VEC4'),NORMAL=geometry.attribute(normals.reshape(-1,3),'VEC3'),
               TEXCOORD_0=geometry.attribute(coords.reshape(-1,2),'VEC2'),TEXCOORD_1=geometry.attribute(uv1.reshape(-1,2),'VEC2'))
    a=np.arange(n*n,dtype='uint32').reshape(n,n)[:-1,:-1].ravel()
    faces=np.concatenate([np.stack((a,a+n,a+1),axis=1),np.stack((a+1,a+n,a+n+1),axis=1)])
    is_water=wet.ravel()[faces].sum(axis=1)>=2
    gl['nodes']=[dict(name=name,children=[1,2]),dict(name='实测岸坡与地表',mesh=0),dict(name='水面与波形',mesh=1)]
    cliffs=[]
    is_cliff=np.zeros(len(faces),dtype=bool)
    if slug in ('maggia','verzasca','rhine-falls'):
        cliffs,is_cliff=apply_cliffs(geometry,faces,is_water,p,normals,photo)
    for i,label in enumerate(['Surveyed shore','Survey-constrained water']):
        indices=faces[(is_water==bool(i))&~is_cliff].ravel()
        assert len(indices)>0
        gl['meshes'].append(dict(name=label,primitives=[dict(attributes=attrs if i else {k:v for k,v in attrs.items() if k!='TEXCOORD_1'},indices=geometry.attribute(indices,'SCALAR',True),material=i,mode=4)]))
    gl['meshes'][0]['primitives'].extend(cliffs)
    license_text=LICENSE
    authors='Swiss Federal Office of Topography swisstopo（测绘、影像）／代码生成世界（衍生网格、波形与材质）'
    other_sources=[]
    if cliffs:
        license_text+='; Rock Face 03: CC0-1.0'
        authors+='／Dario Barresi、Rico Cilliers（岩面微材质）'
        other_sources=['https://polyhaven.com/a/rock_face_03']
        gl['extras'].update(license=license_text,rockMaterialSources=other_sources,rockMaterialCredit='Dario Barresi, Rico Cilliers / Poly Haven')
    crown_triangles=add_trees(geometry,site,measured_ground,datum,photo,crown)
    model=OUT/'models'/f'{slug}.glb'
    geometry.save(model)
    proof=f'premium/water/source/sites/{slug}/evidence.json'
    return dict(id='water-hq-'+slug,name=name,category='water',description=desc,file=MODEL_FOLDER+model.name,
        author=authors,supplementalSources=other_sources,
        license=license_text,url=evidence['ground'][0]['item'],hash=hashlib.sha256(model.read_bytes()).hexdigest(),origin='derived',
        attribution=CREDIT,licenseUrl=CONDITIONS,sourceRecord=proof,preview=PREVIEW_FOLDER+slug+'.webp',
        orthophoto=evidence['orthophoto']['url'],sourceFiles=[f'premium/water/source/sites/{slug}/'+k for k in ['survey.npz','orthophoto.jpg']],
        type=kind,spanMeters=span,triangles=len(faces)+crown_triangles,terrainAndWaterTriangles=len(faces),waterTriangles=int(is_water.sum()),waterFraction=round(float(is_water.mean()),4),
        heightRangeMeters=round(float(heights.max()-heights.min()),2),bytes=model.stat().st_size)


if __name__=='__main__':
    results=[product(site) for site in SITES]
    (OUT/'manifest.json').write_text(json.dumps(results,indent=2,ensure_ascii=False)+'\n')
    for entry in results: print(entry['id'],entry['triangles'],entry['waterFraction'],entry['bytes'])
