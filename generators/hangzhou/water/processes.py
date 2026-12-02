"""Local branch transitions, eroded clay and suspended sediments."""
import numpy as np
from scipy.ndimage import gaussian_filter, map_coordinates
from functools import lru_cache
from mesh import TAU,norm,topology
from shoreline import limb,leaf

@lru_cache(maxsize=4)
def random_land(seed):
    rng=np.random.default_rng(seed);raw=rng.normal(size=(336,336))
    return sum(gaussian_filter(raw,sd,mode='wrap')*sd*weight for sd,weight in [(2,.18),(6,.37),(19,.8),(36,.64)])
def relief(x,z,seed):
    x,z=np.broadcast_arrays(x,z);shape=x.shape
    return map_coordinates(random_land(seed),[(z.ravel()+2)*71,(x.ravel()+2)*71],order=1,mode='wrap').reshape(shape)

def forked_willow(m,base,waterbed):
    q=m.rng
    for j in range(4):
        direction=np.array([.64+.11*j,.32,[-.83,-.43,.48,.85][j]])
        start=base[2 if j%2==0 else 3]
        t=np.linspace(0,1,22)
        P=start+t[:,None]*direction;P[:,1]+=.18*np.sin(np.pi*t)-.075*t*t;P[:,0]+=.036*np.sin(8*t+j)*t
        radii=(.074 if j%2==0 else .061)*(1-t)**1.25+.006
        limb(m,'老柳分杈主枝','bark',P,radii,19)
        for a in [0,.98,2.21,4.16]:
            D=np.gradient(P,axis=0);u=norm(np.cross(D,[0,1,0]));v=norm(np.cross(D,u))
            S=P+(.96*radii)[:,None]*(u*np.cos(a+.18*np.sin(5*t))[:,None]+v*np.sin(a+.18*np.sin(5*t))[:,None])
            limb(m,'主枝树皮纵棱','bark',S[:15],.005-.004*t[:15],6)
        for k,idx in enumerate([7,12,17,20]):
            start=P[idx];side=(-1)**(j+k)
            t2=np.linspace(0,1,19)
            vec=np.array([q.uniform(.095,.22),q.uniform(-.19,.059),side*q.uniform(.11,.28)])
            B=start+vec*t2[:,None];B[:,1]+=.051*np.sin(np.pi*t2)
            r0=radii[idx]*.56
            limb(m,'二级侧枝','bark',B,(r0-.0028)*(1-t2)**.87+.0028,12)
            for fork in [8,15]:
                start=B[fork];r=q.uniform(.25,.75)
                # Lowest sprigs form separate arcs at the water instead of stopping in mid-air.
                dr=start[1]-.020 if j==1 and k in (2,3) and fork==15 else r
                tw=np.linspace(0,1,32);W=start+np.c_[.13*tw+.06*np.sin(3*tw),-.02*tw-dr*tw**1.23,side*.08*tw+.018*np.sin(4*tw)]
                limb(m,'柔垂柳梢','stem',W,.0038-.0031*tw,7)
                for n in range(4,31,4):
                    sg=(-1)**(n//4+j);L=q.uniform(.047,.083)
                    leaf(m,'垂梢新柳叶','sprig',W[n],(.036*sg,-L,.020*np.sin(k+n)),q.uniform(.0048,.008),.006,-.007)
def clods(m,bed,x,z,size,material='hz-wetearth'):
    rng=m.rng
    for j in range(5):
        X=x+rng.normal(0,size*.65);Z=z+rng.normal(0,size*.62);s=size*rng.uniform(.37,.95)
        m.stone('崩落泥团与剥片',material,X,bed(X,Z)+s*.12,Z,s,s*rng.uniform(.27,.61),s*rng.uniform(.57,1.24),[rng.uniform(.59,.90)]*3,n=13)

def sediment_fan(m,cx,cz,bed,wetlevel,radius,direction,material='driftsand'):
    a,r=np.meshgrid(np.linspace(-1,1,43),np.linspace(.01,1,33));ang=direction+a*.64
    reach=r*radius*(1+.10*np.sin(5*a)+.07*np.cos(9*a))
    x=cx+reach*np.cos(ang);z=cz+reach*np.sin(ang)
    lift=.008*(1-r*r)*(1-a*a)
    y=bed(x,z)+.001+lift
    P=np.stack((x,y,z),-1)
    f=topology(*x.shape)[:,::-1]
    m.part('口下分选细砂舌',material,P,f,color=(.69+.20*r).ravel()[:,None])
