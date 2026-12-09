"""Tileable capillary normals and contour-foam geometry."""
import io
import numpy as np
from scipy import ndimage as nd
from scipy.spatial import cKDTree
from PIL import Image
from glb import unit
from landform import smooth

def as_png(pixels):
    b=io.BytesIO(); Image.fromarray(pixels).save(b,'PNG',compress_level=6); return b.getvalue()


def wave_normal(seed,rough):
    rng=np.random.default_rng(seed);n=1024
    x=np.arange(n)[None,:]/n;z=np.arange(n)[:,None]/n
    gx=np.zeros((n,n));gz=gx.copy()
    for freq,power in [(3,.080),(6,.075),(12,.064),(22,.041),(42,.019),(73,.009)]:
        for _ in range(6):
            angle=rng.uniform(-.90,.90)+(0.67 if rough else .22)
            ax=round(freq*np.cos(angle));az=round(freq*np.sin(angle))
            theta=2*np.pi*(ax*x+az*z)+rng.uniform(0,6.28)+.85*np.sin(2*np.pi*(x+z))+.43*np.cos(2*np.pi*(x-2*z))
            value=power*.49*np.cos(theta)
            gx+=value*np.cos(angle);gz+=value*np.sin(angle)
    normal=unit(np.stack((-gx,gz,np.ones_like(gx)),axis=-1))
    return as_png(np.uint8(127.5+127.5*normal))


def foam_atlas(seed):
    # Membranes between small bubbles. Interior holes reveal the water below.
    rng=np.random.default_rng(seed);size=512
    pts=rng.uniform(0,1,(170,2))
    tree=cKDTree(pts,boxsize=1.)
    iy,ix=np.mgrid[:size,:size]
    dist,_=tree.query(np.c_[ix.ravel()/size,iy.ravel()/size],k=2)
    gap=(dist[:,1]-dist[:,0]).reshape(size,size)
    outer=np.clip((.009-gap)/.006,0,1)
    haze=nd.gaussian_filter(rng.uniform(0,1,(size,size)),12,mode='wrap')
    variation=np.clip(.50+(haze-haze.mean())*85,0,1)
    rgba=np.empty((size,size,4),dtype='uint8');rgba[:,:,:3]=(225,239,229)
    rgba[:,:,3]=np.uint8(np.clip(outer*(.44+.56*variation),0,1)*255)
    return as_png(rgba)


def grid_faces(nz,nx):
    a=np.arange(nz*nx,dtype=np.uint32).reshape(nz,nx)[:-1,:-1].ravel()
    return np.concatenate((np.stack((a,a+nx,a+1),axis=1),np.stack((a+1,a+nx,a+nx+1),axis=1)))


def borders(faces):
    e=np.concatenate((faces[:,[0,1]],faces[:,[1,2]],faces[:,[2,0]]))
    key=np.sort(e,axis=1)
    _,i,count=np.unique(key,axis=0,return_index=True,return_counts=True)
    return e[i[count==1]]


def foam_strength(kind,x,z,depth,speed):
    def ring(cx,cz,rx,rz):
        d=np.hypot((x-cx)/rx,(z-cz)/rz)
        return np.exp(-((d-1)/.14)**2)
    if kind=='steps':
        s=np.exp(-((z+.45+.09*np.sin(x*7))/.18)**2)+.9*np.exp(-((z-.77+.08*np.sin(x*5))/.20)**2)
    elif kind=='plunge':
        s=.91*np.exp(-((z+.08+.15*np.sin(2.8*x))/.23)**2)+.55*ring(.02,.20,.62,.43)
    elif kind=='swash':
        s=np.exp(-((.70*z+.21*x+.23*np.sin(1.25*x)+.29)/.155)**2)+.29*np.exp(-((.70*z+.21*x+.17*np.sin(1.52*x)+.68)/.14)**2)
    elif kind=='riffle':s=.64*np.exp(-((z-.10+.33*np.cos(3*x))/.37)**2)*(.6+.4*np.sin(7*x+2*z)**2)
    elif kind=='braid':s=.37*np.exp(-((z-1.25)/.58)**2)*(.45+.55*np.sin(4*x+2.3*z)**2)
    elif kind=='tidepool':s=.35*np.exp(-((x-.98)/.51)**2)*np.exp(-((z+.31)/.30)**2)
    else:s=np.zeros_like(x)
    v=(.67+.33*np.sin(4.7*x+7.3*z+.62*np.sin(6*x))*.52+.16*np.sin(15.3*x-6.1*z))
    return np.clip(s*v*smooth(depth/.042),0,1)


def droplets(scene,kind,seed,water_at):
    if kind not in ('plunge','steps','riffle','swash'):return
    rng=np.random.default_rng(seed);pts=[];normals=[];faces=[]
    qty={'plunge':190,'steps':120,'swash':75,'riffle':36}[kind]
    mat=scene.mat(name='Entrained air / separate spray',pbrMetallicRoughness=dict(baseColorFactor=[.78,.91,.86,.84],roughnessFactor=.38,metallicFactor=0),alphaMode='BLEND')
    for _ in range(qty):
        x=rng.uniform(-.85,.85);z=rng.uniform(-.14,.26)
        if kind=='steps':z+=rng.choice([-.52,.64])
        elif kind=='plunge':z-=.14-.10*np.sin(2.7*x)
        elif kind=='swash':z=(-.36-.21*x-.23*np.sin(1.25*x))/.70+rng.uniform(-.04,.04)
        level,depth=water_at(x,z)
        if depth<.045:continue
        r=rng.uniform(.0018,.0085);h=r*rng.uniform(1.1,1.9)
        y=level+(rng.random()**3)*(.11 if kind=='plunge' else .043)+.008
        start=len(pts)
        for a,b,c in [(0,1,0),(1,0,0),(0,0,1),(-1,0,0),(0,0,-1),(0,-1,0)]:
            pts.append((x+r*a,y+h*b,z+r*c));normals.append((a,b,c))
        for i in range(4):
            a=1+i;b=1+(i+1)%4;faces.extend([(start,start+b,start+a),(start+5,start+a,start+b)])
    if faces:scene.place(scene.mesh('Spray beads',pts,faces,normals,None,mat),'独立飞沫')
