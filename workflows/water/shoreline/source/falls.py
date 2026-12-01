"""Broken rock sills, overlapping ballistic water tongues and their impact boils."""
import numpy as np
from scipy import ndimage as nd
from glb import unit
from optics import as_png, grid_faces

# Local centres, widths, free trajectories and lateral deflection, in metres.
DROPS={
    'steps': [
        (-.82,.34,[(-.72,.33,.25,.07),(-.40,.42,.46,.15),(-.12,.19,.30,-.09),(.19,.46,.41,-.12),(.61,.28,.31,.035)]),
        (.50,.23,[(-.72,.21,.26,.08),(-.41,.49,.39,.10),(.05,.31,.27,-.11),(.42,.55,.42,-.17),(.76,.14,.22,.025)])],
    'plunge': [
        (-.65,.77,[(-.48,.32,.40,.13),(-.22,.53,.62,.18),(.10,.24,.36,-.055),(.33,.36,.52,-.14),(.58,.17,.34,-.025)])]
}


def edge(x,z0):
    return (z0+.135*np.tanh(6.5*(x+.29))-.112*np.tanh(9.1*(x-.25))
            -.16*np.exp(-((x+.17)/.17)**2)+.051*np.sin(11.3*x+2*z0)+.025*np.sin(24.7*x+.6))


def water_level(kind,x,z):
    level=-.013*z
    for z0,drop,_ in DROPS[kind]:
        t=np.clip((z-edge(x,z0))/.32,0,1)
        level=level+drop*(1-t*t)
    return level


def tooth_height(kind,x,z):
    h=np.zeros_like(x)
    for z0,_,lobes in DROPS[kind]:
        for cx,w,_,_ in lobes[:-1]:
            gap=cx+w*.53
            h+=.13*np.exp(-((x-gap)/.092)**2-((z-edge(gap,z0)+.016)/.115)**2)
    return h


def exposed_face(kind,x,z):
    mask=np.zeros_like(x,dtype=bool)
    for z0,_,lobes in DROPS[kind]:
        t=z-edge(x,z0)
        # The exposed drop is interrupted by rock windows between adjacent tongues.
        left=lobes[0][0]-lobes[0][1]*.52
        right=lobes[-1][0]+lobes[-1][1]*.52
        mask|=(t>-.035)&(t<.33)&(x>left-.10)&(x<right+.10)
    return mask


def face_normals(p,f):
    fn=np.cross(p[f[:,1]]-p[f[:,0]],p[f[:,2]]-p[f[:,0]])
    n=np.zeros_like(p)
    for i in range(3):np.add.at(n,f[:,i],fn)
    return unit(n)


def boil_texture(seed):
    rng=np.random.default_rng(seed);size=768
    field=np.zeros((size,size))
    for sigma,weight in [(27,.22),(11,.27),(4.3,.25),(1.8,.17),(.7,.09)]:
        noise=nd.gaussian_filter(rng.normal(size=field.shape),sigma,mode='wrap')
        field+=weight*noise/noise.std()
    foam=np.clip(.62+.44*field,0,1)
    a=np.uint8(255*np.clip((foam-.19)*1.5,0,1))
    rgb=np.stack([.77+.21*foam,.85+.14*foam,.83+.16*foam],axis=-1)
    return as_png(np.dstack((np.uint8(255*rgb),a)))


def falling_water(scene,kind,seed,water_at,ntex):
    rng=np.random.default_rng(seed+12)
    sheet=scene.mat(name='Folded water tongues',alphaMode='BLEND',doubleSided=False,
        pbrMetallicRoughness=dict(baseColorFactor=[.55,.76,.73,1],metallicFactor=0,roughnessFactor=.17),
        normalTexture=dict(index=ntex,scale=.56),extensions=dict(KHR_materials_ior={'ior':1.333},
        KHR_materials_clearcoat=dict(clearcoatFactor=.80,clearcoatRoughnessFactor=.13)))
    foam_tex=scene.tex('Impact foam / broken cells',boil_texture(seed),'image/png')
    foam_mat=scene.mat(name='Dense impact foam and bubble fringes',alphaMode='BLEND',doubleSided=True,
        pbrMetallicRoughness=dict(baseColorTexture={'index':foam_tex},roughnessFactor=.68,metallicFactor=0))
    splash_p=[];splash_f=[];splash_n=[];impacts=[]
    for stage,(z0,drop,lobes) in enumerate(DROPS[kind]):
        for k,(cx,width,reach,drift) in enumerate(lobes):
            # Elliptical sections thicken in the middle. As the jet falls its width and
            # side fold change, and neighbouring jets overshoot different points in the basin.
            ts=np.linspace(-.10,1.04,47);angles=np.linspace(0,2*np.pi,30,endpoint=False)
            t,a=np.meshgrid(ts,angles,indexing='ij')
            phase=rng.uniform(0,6.28);progress=np.clip(t,0,1);u=np.cos(a)
            xx=cx+drift*progress**1.4+width*.51*u*(1+.12*np.sin(progress*5+phase)-.28*progress)
            xx+=.024*np.sin(9*t+phase)*progress+.017*np.sin(t*13+u*3.5+phase)*progress
            start=edge(xx,z0)
            zz=start+t*reach+.055*progress*u*np.sin(phase+3.7*t)
            upstream=water_level(kind,xx,start-.09)
            thick=(.032+.081*width)*(1-.32*progress)
            arc=np.clip(t,0,1.1)
            yy=upstream-drop*arc**1.82+thick*np.sin(a)
            yy+=.017*np.sin(4.7*u+phase+t*4)*(.35+.65*progress)
            zz+=thick*np.sin(a)*progress*.84
            points=np.stack((xx,yy,zz),axis=-1).reshape(-1,3)
            nr=len(angles);r=np.arange((len(ts)-1)*nr);i=r%nr
            right=r-i+(i+1)%nr
            faces=np.vstack((np.column_stack((r,right,r+nr)),np.column_stack((right,right+nr,r+nr))))
            # At the top of the section the outward normal points up.
            if face_normals(points,faces)[nr+nr//4,1]<0:faces=faces[:,::-1]
            uv=np.stack((xx/.33,(zz-yy*.7)/.44),axis=-1)
            turbulence=np.clip(.37+.34*progress+.19*np.sin(phase+u*5+t*9)*progress,0,1)
            colors=np.stack((.30+.59*turbulence,.57+.41*turbulence,.55+.40*turbulence,.64+.26*turbulence),axis=-1)
            mesh=scene.mesh(f'Thick tongue {stage+1}.{k+1}',points,faces,face_normals(points,faces),uv,sheet,colors)
            scene.place(mesh,f'水舌 {stage+1}.{k+1}')
            impact_x=cx+drift
            impact_z=float(edge(impact_x,z0)+reach+.028)
            impacts.append((impact_x,impact_z,width,drop))
            # Droplets are clustered over the impact footprint. A few broken crowns
            # rise above the foam; their heights follow ballistic arches.
            for _ in range(int(46+width*160)):
                a0=rng.uniform(0,2*np.pi);q=rng.random()
                distance=rng.uniform(.045,.22)*(drop/.54)**.4
                x0=impact_x+rng.normal(0,width*.29)+distance*q*np.cos(a0)
                z1=impact_z+rng.normal(0,.049)+distance*q*np.sin(a0)
                level,d=water_at(x0,z1)
                if d<.025:continue
                radius=rng.uniform(.0014,.0052)*(1+.48*(1-q))
                y0=level+.015+4*q*(1-q)*rng.uniform(.025,.19)*np.sqrt(drop/.65)
                axis=np.array([[0,1,0],[1,0,0],[0,0,1],[-1,0,0],[0,0,-1],[0,-1,0]])
                offset=len(splash_p);splash_p.extend(axis*np.array([radius,radius*1.45,radius])+[x0,y0,z1]);splash_n.extend(axis)
                for j in range(4):
                    a1=1+j;b=1+(j+1)%4;splash_f.extend([(offset,offset+b,offset+a1),(offset+5,offset+a1,offset+b)])
    # One continuous bed per stage, with overlapping boils and a downstream tail.
    for stage,(z0,drop,lobes) in enumerate(DROPS[kind]):
        group=impacts[:len(lobes)];impacts=impacts[len(lobes):]
        x,z=np.meshgrid(np.linspace(-1.22,1.22,175),np.linspace(z0+.05,z0+1.30,97))
        density=np.zeros_like(x)
        for cx,cz,w,d in group:
            density+=1.32*np.exp(-((x-cx)/(.12+.52*w))**2-((z-cz-.045)/(.12+.11*d))**2)
            density+=.43*np.exp(-((x-cx-.04*np.sin(9*z))/(.11+.35*w))**2-((z-cz-.24)/.31)**2)
        ripple=.17*np.sin(24*x+13*z+1.8*np.sin(14*z))+.12*np.cos(37*z-9*x)
        density=np.clip(density+ripple*np.minimum(density,1),0,1)
        level,depth=water_at(x,z)
        y=level+.007+.068*density*(.66+.22*np.sin(23*z+13*x)+.12*np.cos(35*x-14*z))
        p=np.stack((x,y,z),axis=-1).reshape(-1,3)
        f=grid_faces(*x.shape)
        f=f[((density>.075)&(depth>.009)).ravel()[f].all(axis=1)]
        if not len(f):continue
        uv=np.stack(((x+.017*np.sin(24*z))/.34,(z+.022*np.sin(16*x))/.38),axis=-1)
        color=np.ones((*x.shape,4));color[:,:,3]=np.clip(1.47*density-.045,0,.94)
        ix=scene.mesh(f'Impact boil {stage+1}',p,f,face_normals(p,f),uv,foam_mat,color)
        scene.place(ix,f'落点泡沫床 {stage+1}')
    if splash_f:
        mat=scene.mat(name='Ballistic spray',alphaMode='BLEND',pbrMetallicRoughness=dict(baseColorFactor=[.84,.95,.91,.73],metallicFactor=0,roughnessFactor=.31))
        scene.place(scene.mesh('Ballistic spray',splash_p,splash_f,splash_n,None,mat),'溅起的水珠')
