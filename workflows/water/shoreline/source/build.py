"""Build each named metre-scale shoreline assembly from registered CC0 scans."""
import hashlib
import json
import sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
from acquire import CACHE,SCENES,SRC
from glb import Scene, scan_models, unit
from falls import exposed_face,falling_water
from sediment import gravel_bar,shell_hash,sand_phase,sand_microtexture
from landform import ground_height,outline,profiles,smooth,waves
from optics import as_png,borders,droplets,foam_atlas,foam_strength,grid_faces,wave_normal

OUT=SRC.parent
LOCK=json.loads((SRC/'sources.json').read_text())
PREFIX='premium/water/shoreline/'

def normals(h,dx,dz):
    hz,hx=np.gradient(h,dz,dx)
    return unit(np.stack((-hx,np.ones_like(h),-hz),axis=-1))


def mesh_layer(scene,label,p,f,n,uv,mat,col=None):
    if len(f):scene.place(scene.mesh(label,p,f,n,uv,mat,col),label)


def scan_scatter(scene,kind,asset,bed_at,water_at,seed,w,l):
    rng=np.random.default_rng(seed);models=scan_models(scene,asset)
    # Each object has its own measured shape and UV. Signs are dry bank, submerged or emergent.
    heroes={
      'seep':[(-.44,-.69,1.07),(.47,-.87,1.25),(-.88,-.06,.63),(.91,.31,.42),(-.70,.79,.34),(.26,.78,.16)],
      'ruts':[(.14,.19,.12),(-.82,.74,.078),(.68,-1.13,.064),(.28,-.85,.075)],
      'spring':[(-.95,-.16,.46),(.86,.38,.35),(-.50,.72,.35)],
      'riffle':[(-.72,-.92,1.0),(.62,-.08,.83),(-.38,.68,.58),(.77,1.23,.85)],
      'steps':[(-.82,-.65,1.06),(.79,-.62,.81),(-.76,.53,.90),(.78,.49,1.14)],
      'braid':[(-.20,-.53,.19),(.27,-.31,.15),(-1.52,.6,.11)],
      'tidepool':[(-1.18,-.15,2.0),(.13,-1.10,2.24),(1.18,.41,1.37)],
      'runnel':[(-.73,-.65,.118),(.70,.21,.132),(.55,1.08,.091)],
      'swash':[(-1.18,.45,1.28),(.60,.68,.76),(1.23,-.15,1.16)],
      'kettle':[(-.87,-.20,.42),(.80,-.27,.31),(-.4,.95,.41)],
      'backwater':[(.58,-.08,2.77)],
      'plunge':[(-1.05,-.53,.72),(1.04,-.57,.65),(-1.09,.65,.67),(.81,.83,.54)]
    }[kind]
    def place(x,z,size,i,theta=None):
        ix,bounds=models[i%len(models)]
        scale=float(size/max(bounds[0],bounds[2]))
        ang=float(rng.uniform(0,2*np.pi) if theta is None else theta)
        rad=size*.43
        samples=[bed_at(x+.8*rad*np.cos(a),z+.8*rad*np.sin(a)) for a in np.arange(6)*np.pi/3]
        h=float(np.percentile(samples,20))-.20*scale*bounds[1]
        if kind=='backwater':h=float(water_at(x,z)[0])-.10
        scene.place(ix,asset+' '+str(i+1),translation=[float(x),float(h),float(z)],scale=[scale]*3,rotation=[0,float(np.sin(ang/2)),0,float(np.cos(ang/2))])
    for i,(x,z,size) in enumerate(heroes):
        place(x,z,size,i,-.76 if kind=='backwater' else None)
    count={'seep':11,'ruts':8,'spring':28,'riffle':11,'steps':10,'braid':0,'tidepool':1,'runnel':3,'swash':2,'kettle':6,'backwater':0,'plunge':10}[kind]
    for i in range(count):
        x=rng.uniform(-w*.38,w*.38);z=rng.uniform(-l*.42,l*.42)
        if kind=='plunge' and -.85<z<.14:continue
        _,depth=water_at(x,z)
        if depth<-.26 and kind!='riffle':continue
        size=rng.uniform(.075,.24) if kind not in ('riffle','plunge','steps','swash','tidepool') else rng.uniform(.17,.39)
        if kind=='ruts':size=rng.uniform(.032,.072)
        if kind=='runnel':size=rng.uniform(.053,.091)
        place(x,z,size,len(heroes)+i)


def build(scene_info,idx):
    slug,name,desc,w,l,soil,prop,kind=scene_info
    seed=1601+idx*257
    still=kind in ('ruts','seep')
    inputs=[soil,prop]+(['forest_floor'] if kind=='ruts' else [])
    sources=[dict(asset=k,url=LOCK[k]['url'],authors=LOCK[k]['authors'],license='CC0-1.0') for k in inputs]
    scene=Scene(name,dict(sourceAssets=sources,unit='metre',origin='water datum',morphology=kind,
               scannedComponents=inputs,simulatedComponents=['bed form','water volume','waves','foam where flow breaks']))
    folder=CACHE/soil
    # 18–24 mm terrain sampling resolves the scans' displacement in the actual substrate.
    spacing=.014 if still or kind=='runnel' else .022
    nx=int(w/spacing)+1;nz=int(l/spacing)+1
    xs=np.linspace(-w/2,w/2,nx);zs=np.linspace(-l/2,l/2,nz);x,z=np.meshgrid(xs,zs)
    dx=xs[1]-xs[0];dz=zs[1]-zs[0]
    tile=np.clip(LOCK[soil]['dimensionsMM'][0]/1000,.65,3.3)
    scan_tile=tile
    if kind=='braid':tile=.62
    if kind=='runnel':tile=.83
    angle=.27+idx*.34
    u=(x*np.cos(angle)+z*np.sin(angle))/tile
    v=(z*np.cos(angle)-x*np.sin(angle))/tile
    uv=np.stack((u,v),axis=-1)
    disp=np.asarray(Image.open(folder/'Displacement.jpg').convert('L'),dtype='f4')/255
    def bed_at(px,pz):
        pu=(px*np.cos(angle)+pz*np.sin(angle))/tile
        pv=(pz*np.cos(angle)-px*np.sin(angle))/tile
        a=np.atleast_1d(pv % 1)*len(disp);b=np.atleast_1d(pu % 1)*disp.shape[1]
        field=nd.map_coordinates(disp,[a,b],order=1,mode='grid-wrap')-.5
        if np.ndim(px)==0:field=field[0]
        return ground_height(kind,px,pz,field)
    bed=bed_at(x,z)
    nominal,_=profiles(kind,x,z);depth=nominal-bed
    fluid=waves(kind,x,z,depth); n=normals(bed,dx,dz);wn=normals(fluid,dx,dz)
    def water_at(px,pz):
        t,_=profiles(kind,px,pz);d=t-bed_at(px,pz)
        return waves(kind,px,pz,d),d
    grid=grid_faces(nz,nx)
    faces=grid[np.all(outline(x,z,w,l).ravel()[grid],axis=1)]
    p=np.stack((x,bed,z),axis=-1)
    wp=np.stack((x,fluid,z),axis=-1)
    if kind=='runnel':
        albedo,normal_bytes=sand_microtexture(folder,seed)
    else:
        albedo=(folder/'Diffuse.jpg').read_bytes()
        normal_bytes=(folder/'nor_gl.jpg').read_bytes()
    color=scene.tex(soil+' albedo',albedo)
    normal=scene.tex(soil+' normal',normal_bytes)
    rough=scene.tex(soil+' packed roughness',(folder/'arm.jpg').read_bytes())
    def bank_material(label,r):
        return scene.mat(name=label,pbrMetallicRoughness=dict(baseColorTexture={'index':color},roughnessFactor=r,
             metallicRoughnessTexture={'index':rough},metallicFactor=0),normalTexture=dict(index=normal,scale=.83))
    drymat=bank_material('Exposed '+soil,.94);wetmat=bank_material('Wet '+soil,.51)
    wetness=smooth((depth+.15)/.17)
    tone=1-.25*wetness
    if still:
        capillary_band=.042
        if kind=='ruts':
            capillary_band+=.024*np.sin(3.1*x+2.4*z)+.015*np.cos(8.3*z-2.8*x)+.010*np.cos(13*x+5*z)
        wetness=smooth((depth+capillary_band)/.055)
        tone=1-.49*wetness
    # Dry-to-wet diffuse transition remains continuous across material boundaries.
    tint=np.stack((tone,tone*(1+.013*wetness),tone*(1+.014*wetness)),axis=-1)
    if kind=='runnel':
        trough=(1-np.sin(sand_phase(x,z)))*.5*(.52+.48*np.sin(1.6*x+3.3*z)**2)
        lag=smooth((depth+.04)/.22)*trough
        tint*=np.stack((1-.19*lag,1-.17*lag,1-.14*lag),axis=-1)
    wetbed=depth.ravel()[faces].mean(axis=1)>(-.025 if still else -.075)
    face_n=n.reshape(-1,3)[faces].mean(axis=1)
    steep=face_n[:,1]<(.22 if kind in ('runnel','braid') else .71)
    along_x=np.abs(face_n[:,2])>np.abs(face_n[:,0])
    for label,selected,mat in [('Dry bank',~wetbed,drymat),('Wet margin and bed',wetbed,wetmat)]:
        mesh_layer(scene,label,p,faces[selected&~steep],n,uv,mat,tint)
        for axis,side in [('X',along_x),('Z',~along_x)]:
            # A steep bank is textured in metres along its face, so the vertical view keeps grain.
            side_uv=np.stack(((x if axis=='X' else z)/tile,-bed/tile),axis=-1)
            mesh_layer(scene,label+' / slope '+axis,p,faces[selected&steep&side],n,side_uv,mat,tint)

    # Finish exposed cut edges vertically, with a side-projected metric UV.
    edge=borders(faces)
    links={int(a):int(b) for a,b in edge}
    rings=[]
    while links:
        first=next(iter(links));curr=first;ring=[]
        while curr in links:
            nxt=links.pop(curr);ring.append((curr,nxt));curr=nxt
        rings.append(np.asarray(ring))
    edge=np.concatenate(rings)
    top=p.reshape(-1,3)[edge]
    base=float(np.min(bed.ravel()[np.unique(faces)]))-.085
    depth_pts=top.copy();depth_pts[:,:,1]=base
    skirt=np.stack((top[:,0],top[:,1],depth_pts[:,1],depth_pts[:,0]),axis=1)
    # Unwrap each entire contour by arc length. Shared smooth normals keep a grid-cut
    # step from alternating black and white stripes on the vertical cross section.
    u_rows=[];side_normals=[]
    for ring in rings:
        loop=p.reshape(-1,3)[ring[:,0]]
        length=np.linalg.norm(np.roll(loop[:,[0,2]],-1,axis=0)-loop[:,[0,2]],axis=1)
        chain=np.r_[0,np.cumsum(length)]
        u_rows.append(np.stack((chain[:-1],chain[1:],chain[1:],chain[:-1]),axis=1))
        tangent=np.roll(loop,-4,axis=0)-np.roll(loop,4,axis=0)
        sn=unit(np.stack((-tangent[:,2],np.zeros(len(tangent)),tangent[:,0]),axis=1))
        next_sn=np.roll(sn,-1,axis=0)
        side_normals.append(np.stack((sn,next_sn,next_sn,sn),axis=1))
    suv=np.stack((np.concatenate(u_rows)/tile,-skirt[:,:,1]/tile),axis=-1)
    ids=np.arange(len(edge))*4
    sf=np.concatenate((np.stack((ids,ids+2,ids+1),1),np.stack((ids,ids+3,ids+2),1)))
    mesh_layer(scene,'Substrate cut edge',skirt,sf,np.concatenate(side_normals),suv,drymat)
    base_mat=scene.mat(name='Basal section',pbrMetallicRoughness=dict(baseColorFactor=[.065,.058,.046,1],roughnessFactor=.94,metallicFactor=0))
    # The domain is star-shaped. A perimeter fan closes the underside with O(perimeter) faces.
    for ring in rings:
        rim=p.reshape(-1,3)[ring[:,0]].copy();rim[:,1]=base
        bp=np.vstack((rim,np.mean(rim,axis=0)))
        i=np.arange(len(rim));bf=np.column_stack((np.full(len(i),len(rim)),(i+1)%len(i),i))
        mesh_layer(scene,'Basal closure',bp,bf,np.tile([0.,-1.,0.],(len(bp),1)),None,base_mat)

    flowing=kind in ('riffle','steps','swash','plunge','braid')
    ntex=scene.tex('Capillary ripple normal',wave_normal(seed,flowing),'image/png')
    hue={'runnel':[.81,.89,.73],'backwater':[.55,.78,.59],'tidepool':[.66,.91,.85],'kettle':[.55,.83,.76],
        'spring':[.63,.89,.84],'swash':[.63,.86,.85]}.get(kind,[.67,.85,.77])
    # Alpha compositing keeps the actual submerged geometry visible at the image edge
    # in real-time viewers. Reflections come from IOR, clearcoat and the wave normals.
    surface=scene.mat(name='Water / clear dielectric',alphaMode='BLEND',
         pbrMetallicRoughness=dict(baseColorFactor=[.047*hue[0],.16*hue[1],.135*hue[2],1],metallicFactor=0,roughnessFactor=.17 if flowing else .13),
         normalTexture=dict(index=ntex,scale=.59 if flowing else .34),
         extensions=dict(KHR_materials_ior={'ior':1.333},KHR_materials_specular=dict(specularFactor=1.0),
         KHR_materials_clearcoat=dict(clearcoatFactor=.87,clearcoatRoughnessFactor=.10,clearcoatNormalTexture=dict(index=ntex,scale=.46))))
    if still:
        sm=scene.doc['materials'][surface]
        sm['pbrMetallicRoughness'].update(baseColorFactor=[.032,.040,.018,1] if kind=='seep' else [.109,.060,.025,1],roughnessFactor=.053)
        sm['normalTexture']['scale']=.071
        sm['extensions']['KHR_materials_clearcoat'].update(clearcoatRoughnessFactor=.045,clearcoatNormalTexture=dict(index=ntex,scale=.058))
    wf=faces[(fluid-bed).ravel()[faces].mean(axis=1)>-.004]
    wuv=np.stack((x/(.81 if flowing else .62),z/(.81 if flowing else .62)),axis=-1)
    # The visible surface is separate from the bed. Only a freely falling sheet has
    # a second, closely spaced underside; no vertical wall is drawn through the water column.
    if kind in ('steps','plunge'):
        wf=wf[~exposed_face(kind,x,z).ravel()[wf].all(axis=1)]
    topids=np.unique(wf)
    water_color=np.ones((*x.shape,4));submerged_depth=np.maximum(fluid-bed,0)
    turbidity={'runnel':1.20,'backwater':1.05,'swash':.96,'kettle':.82,'spring':.69}.get(kind,.89)
    water_color[:,:,3]=(.10+.48*(1-np.exp(-submerged_depth*turbidity*3.7)))
    if kind=='runnel':water_color[:,:,3]*=.70
    if still:
        absorption=8 if kind=='seep' else 19
        water_color[:,:,3]=.20+.66*(1-np.exp(-submerged_depth*absorption))
    if flowing:water_color[:,:,3]+=.065
    mesh_layer(scene,'Water surface',wp,wf,wn,wuv,surface,water_color)
    strength=foam_strength(kind,x,z,depth,0)
    if kind in ('plunge','steps'):
        strength[:]=0  # Their impact beds follow the individual jets.
    if strength.max()>.19:
        tex=scene.tex('Foam bubble membranes',foam_atlas(seed),'image/png')
        mat=scene.mat(name='Foam rafts',doubleSided=True,alphaMode='BLEND',
             pbrMetallicRoughness=dict(baseColorTexture={'index':tex},baseColorFactor=[.93,1,.98,1],roughnessFactor=.58,metallicFactor=0))
        foam=wp.copy();foam[:,:,1]+=.004+.011*strength
        ff=wf[strength.ravel()[wf].max(axis=1)>.14]
        rgba=np.ones((*strength.shape,4));rgba[:,:,3]=.76*smooth((strength-.12)/.54)
        fuv=np.stack(((x+.036*np.sin(z*7.1))/.25,(z-fluid+.031*np.sin(x*9.3))/.19),axis=-1)
        mesh_layer(scene,'Separate foam rafts',foam,ff,normals(foam[:,:,1],dx,dz),fuv,mat,rgba)
    if kind in ('steps','plunge'):
        falling_water(scene,kind,seed,water_at,ntex)
    else:
        droplets(scene,kind,seed,water_at)
    scan_scatter(scene,kind,prop,bed_at,water_at,seed,w,l)
    if still:
        from stillwater import add_litter
        scene.doc['extras']['litter']=add_litter(scene,kind,bed_at,water_at,seed)
    if kind=='ruts':
        from stillwater import mud_clods
        scene.doc['extras']['slumpedMudClods']=mud_clods(scene,bed_at,wetmat,tile,angle,seed)
    if kind=='braid':
        pebble_mat=scene.mat(name='Water-worn scan crowns',pbrMetallicRoughness=dict(baseColorTexture={'index':color},
             metallicRoughnessTexture={'index':rough},metallicFactor=0,roughnessFactor=.79),normalTexture=dict(index=normal,scale=.23))
        count,types=gravel_bar(scene,disp,scan_tile,pebble_mat,bed_at,water_at,seed)
        scene.doc['extras']['clasts']={'count':count,'scanCrownShapes':types,'longAxisRangeMetres':[.022,.192]}
    if kind=='runnel':
        shell_hash(scene,bed_at,water_at,seed)
        scene.doc['extras']['sand']={'nominalRipplePitchMetres':.117,'shellChipTargetMetres':[.004,.0244]}
    model=OUT/'models'/(slug+'.glb')
    scene.save(model)
    assert model.stat().st_size<75*1024**2,(slug,model.stat().st_size)
    credit='；'.join(k+' ('+asset['asset']+')' for asset in sources for k in asset['authors'])
    row=dict(id='water-hq-shore-'+slug,name=name,category='water',description=desc,file=PREFIX+'models/'+model.name,
      author=credit+'；代码生成世界（水体预制件与组合）',license='CC0-1.0 (Poly Haven scan inputs); MIT (original assembly and tooling)',
      url=LOCK[prop]['url'],hash=hashlib.sha256(model.read_bytes()).hexdigest(),origin='derived',viewRange='shoreline-close',
      sourceAssets=sources,sourceRecord=PREFIX+'source/sources.json',editorSource=PREFIX+'README.md',spanMeters=[w,l],
      preview=PREFIX+'previews/'+slug+'.webp',alternatePreview=PREFIX+'previews/'+slug+'-reverse.webp',wholePreview=PREFIX+'previews/'+slug+'-whole.webp',bytes=model.stat().st_size,
      waterSurfaceTriangles=int(len(wf)),waterDepthMeters=round(float((fluid-bed).ravel()[topids].max()),3),
      containsFoam=bool(strength.max()>.19 or kind in ('plunge','steps')))
    if kind in ('steps','plunge'):
        row.update(viewRange='mid-far',usage='静帧水舌呈玻璃状，建议中远景。')
    if still:
        row.update(originalViews=[PREFIX+'previews/'+slug+'-bank-'+angle+'.png' for angle in ('a','b')],
                   artReview='待总控终审',usage='临水近景候选，可在支持环境光照的查看器中绕岸观察。')
    print(slug,row['bytes'],row['waterDepthMeters'],flush=True)
    return row

if __name__=='__main__':
    path=OUT/'manifest.json'; previous={i['id']:i for i in json.loads(path.read_text())} if path.exists() else {}
    for i,s in enumerate(SCENES):
        if sys.argv[1:] and s[0] not in sys.argv[1:]:continue
        item=build(s,i);previous[item['id']]=item
    path.write_text(json.dumps([previous['water-hq-shore-'+s[0]] for s in SCENES if 'water-hq-shore-'+s[0] in previous],indent=2,ensure_ascii=False)+'\n')
