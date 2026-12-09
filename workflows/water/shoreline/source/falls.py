"""Broken rock sills, overlapping ballistic water tongues and their impact boils."""
import numpy as np
from scipy import ndimage as nd
from glb import unit
from optics import as_png, borders, grid_faces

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
    a=np.uint8(255*np.clip((foam-.12)*1.45,0,1))
    fine=nd.gaussian_filter(rng.normal(size=field.shape),1.45,mode='wrap')
    fine=np.clip(.55+.23*fine/fine.std(),0,1)
    pores=np.clip(.53*foam+.32*fine+.15*np.clip(field+0.60,0,1),0,1)
    rgb=np.stack([.36+.55*pores,.47+.45*pores,.47+.43*pores],axis=-1)
    return as_png(np.dstack((np.uint8(255*rgb),a)))


def falling_water(scene,kind,seed,water_at,ntex):
    rng=np.random.default_rng(seed+12)
    sheet=scene.mat(name='Folded water tongues',alphaMode='BLEND',doubleSided=False,
        pbrMetallicRoughness=dict(baseColorFactor=[.80,.90,.89,1],metallicFactor=0,roughnessFactor=.17),
        normalTexture=dict(index=ntex,scale=.56),extensions=dict(KHR_materials_ior={'ior':1.333},
        KHR_materials_clearcoat=dict(clearcoatFactor=.80,clearcoatRoughnessFactor=.13)))
    foam_tex=scene.tex('Impact foam / broken cells',boil_texture(seed),'image/png')
    foam_mat=scene.mat(name='Dense impact foam and bubble fringes',alphaMode='MASK',alphaCutoff=.28,doubleSided=True,
        pbrMetallicRoughness=dict(baseColorTexture={'index':foam_tex},roughnessFactor=.68,metallicFactor=0))
    splash_p=[];splash_f=[];splash_n=[];impacts=[]
    for stage,(z0,drop,lobes) in enumerate(DROPS[kind]):
        for k,(cx,width,reach,drift) in enumerate(lobes):
            # Elliptical sections thicken in the middle. As the jet falls its width and
            # side fold change, and neighbouring jets overshoot different points in the basin.
            ts=np.linspace(-.16,1.17,55);angles=np.linspace(0,2*np.pi,30,endpoint=False)
            t,a=np.meshgrid(ts,angles,indexing='ij')
            phase=rng.uniform(0,6.28);progress=np.clip(t,0,1);u=np.cos(a)
            xx=cx+drift*progress**1.4+width*.51*u*(1+.12*np.sin(progress*5+phase)-.28*progress)
            xx+=.042*np.sin(8.1*t+phase)*progress+.023*np.sin(t*14+u*4.1+phase)*progress
            xx+=.009*np.sin(t*21+phase+u*6.3)*progress
            start=edge(xx,z0)
            zz=start+t*reach+.055*progress*u*np.sin(phase+3.7*t)
            upstream=water_level(kind,xx,start-.09)
            thick=(.032+.081*width)*(1-.32*progress)
            arc=np.clip(t,0,1.17)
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
            cloud=np.clip(.36+.28*np.sin(5.7*u+.9*phase+4.3*t)+.25*np.cos(10*u-8.1*t+phase)
                          +.16*np.sin(17*u+11*t+1.3*phase)+.24*progress,0,1)
            cloud*=.46+.54*progress
            colors=np.stack((.08+.73*cloud,.27+.63*cloud,.24+.63*cloud,.27+.55*cloud),axis=-1)
            # Close the start/end sections as well as the perimeter, retaining thickness
            # when a sheet is inspected from underneath or separated in the editor.
            border=borders(faces);last=(len(ts)-1)*nr
            rings=[np.arange(nr),last+np.arange(nr)]
            first_cap=len(points)
            points=np.vstack((points,*[points[ring].mean(axis=0) for ring in rings]))
            uv=uv.reshape(-1,2);colors=colors.reshape(-1,4)
            uv=np.vstack((uv,*[uv[ring].mean(axis=0) for ring in rings]))
            colors=np.vstack((colors,*[colors[ring].mean(axis=0) for ring in rings]))
            centres=np.where(border[:,0]<nr,first_cap,first_cap+1)
            faces=np.vstack((faces,np.column_stack((border[:,1],border[:,0],centres))))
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
        # Break the boundary into shear eddies and short downstream rafts.
        sx=x+.035*np.sin(24*z+5*x)+.019*np.sin(41*x+8*z)
        sz=z+.052*np.sin(14*x+8*z)+.019*np.cos(31*x-19*z)
        for cx,cz,w,d in group:
            density+=1.48*np.exp(-((sx-cx)/(.095+.49*w))**2-((sz-cz+.018)/(.12+.13*d))**2)
            density+=.43*np.exp(-((sx-cx-.07*np.sin(12*z))/(.075+.27*w))**2-((sz-cz-.24)/.30)**2)
            for _ in range(4):
                ox=cx+rng.uniform(-.24,.24);oz=cz+rng.uniform(.23,.53)
                density+=rng.uniform(.40,.70)*np.exp(-((sx-ox)/rng.uniform(.044,.088))**2-((sz-oz)/rng.uniform(.06,.12))**2)
        ripple=.17*np.sin(24*x+13*z+1.8*np.sin(14*z))+.12*np.cos(37*z-9*x)
        density=np.clip(density+ripple*np.minimum(density,1),0,1)
        # Treat the foam as a receiving-pool surface; it cannot climb the upstream
        # waterfall face. The wet/bed test still uses the actual local substrate.
        upstream_level,local_depth=water_at(x,z)
        tail=np.maximum(z,edge(x,z0)+.355)
        level,_=water_at(x,tail)
        depth=level-(upstream_level-local_depth)
        y=level+.012+.048*density*(.61+.21*np.sin(23*z+13*x)+.18*np.cos(35*x-14*z))
        p=np.stack((x,y,z),axis=-1).reshape(-1,3)
        f=grid_faces(*x.shape)
        f=f[((density>.075)&(depth>.009)).ravel()[f].all(axis=1)]
        if not len(f):continue
        uv=np.stack(((x+.017*np.sin(24*z))/.34,(z+.022*np.sin(16*x))/.38),axis=-1)
        color=np.ones((*x.shape,4));color[:,:,3]=np.clip(.22+1.19*density,0,.96)
        shade=np.clip(.67+.25*density+.10*np.sin(18*x-13*z)*np.cos(11*z+7*x),.52,.99)
        color[:,:,:3]=shade[:,:,None]*np.array([.82,.94,.91])
        ix=scene.mesh(f'Impact boil {stage+1}',p,f,face_normals(p,f),uv,foam_mat,color)
        scene.place(ix,f'落点泡沫床 {stage+1}')
    if splash_f:
        mat=scene.mat(name='Ballistic spray',alphaMode='BLEND',pbrMetallicRoughness=dict(baseColorFactor=[.84,.95,.91,.73],metallicFactor=0,roughnessFactor=.31))
        scene.place(scene.mesh('Ballistic spray',splash_p,splash_f,splash_n,None,mat),'溅起的水珠')
