"""Original sculpting functions for longitudinal cross sections, pigment and hair."""
import numpy as np
from geometry import TAU, xyz, unit, curve, rgb, mix, smstep, MATERIALS

MATERIALS.update({'feather':(.78,0,'feather',.29),'fur':(.81,0,'fur',.32),
                  'bill':(.34,0,'chitin',.13),'scale':(.35,.08,'skin',.25),
                  'wet':(.32,0,'skin',.31),'cuticle':(.43,.024,'chitin',.19),
                  'fin':(.51,0,'plume',.17),'iris':(.28,0,None,0)})


class Spine:
    """A curved longitudinal axis; width and height follow anatomical sections."""
    def __init__(self,sections):
        p=curve(np.asarray(sections),241)
        self.x,self.z,self.w,self.h=p.T
        self.w=np.maximum(.0002,self.w);self.h=np.maximum(.0002,self.h)
        tang=unit(np.stack((np.gradient(self.x),np.gradient(self.z)),axis=-1))
        self.nx=-tang[:,1];self.nz=tang[:,0]
        self.ts=np.linspace(0,1,len(p))

    def at(self,t,a,lift=0):
        x,z,w,h,nx,nz=(np.interp(t,self.ts,k) for k in (self.x,self.z,self.w,self.h,self.nx,self.nz))
        return xyz(x+nx*(h+lift)*np.cos(a),(w+lift)*np.sin(a),z+nz*(h+lift)*np.cos(a))

    def surface(self,m,col,mat,rows=145,cols=105):
        t=np.linspace(0,1,rows)[:,None];a=np.linspace(0,TAU,cols)[None,:]
        m.grid(self.at(t,a),col(t,a),'%s'%mat,True,(3,2))

def field(t,a):
    return .5+.19*np.sin(15*t+3*np.cos(a*3))+.11*np.sin(44*t+7*np.sin(2*a))+.12*np.cos(21*a+53*t)+.08*np.sin(73*a-145*t)

def band(q,lo,hi,edge):
    return smstep((q-lo)/edge)*smstep((hi-q)/edge)

def leaf(m,root,tip,across,width,base,edge,mat='feather',bow=(0,0,.01),shaft=True,spot=None):
    """Cambered, pointed vane with two unequal webs and a raised integral rachis."""
    root,tip,across,bow=map(np.asarray,(root,tip,across,bow))
    t=np.linspace(0,1,25)[:,None];v=np.linspace(-1,1,13)[None,:]
    normal=unit(np.cross(tip-root,across))
    if normal[2]<0:normal=-normal
    envelope=np.maximum(.0003,np.sin(np.pi*t**.84))**.69*(.83+.17*t)
    rr=root+(tip-root)*t[...,None]+np.sin(np.pi*t)[...,None]*bow
    asym=1+.13*np.sign(v)
    p=rr+(v*envelope*asym*width)[...,None]*across
    p+=(envelope*(1-v*v)*width*.19)[...,None]*normal
    pigment=.22+.31*np.abs(v)+.11*np.sin(95*t+13*np.abs(v))+.12*t
    pigment+=.15*np.exp(-(v/.095)**2)
    col=mix(base,edge,pigment)
    if spot is not None:
        mark=np.exp(-(((t-.79)/.105)**2+((v+.13)/.32)**2)**2)
        col=mix(col,spot,mark*.90)
    m.grid(p,col,mat)
    if shaft:
        k=p[:,6]+normal*width*.014
        m.tube(k, (.002+(.017*(1-t[:,0])**.7))*width, mix(base,edge,.60),mat,5,len(k))

def hairs(m,starts,directions,lengths,widths,colours,mat):
    """Tapered triangular-section strands in a single indexed primitive."""
    p=np.asarray(starts);d=unit(np.array(directions));l=np.asarray(lengths)[:,None]
    rad=np.broadcast_to(np.asarray(widths).reshape(-1,1),(len(p),1))
    ax=np.tile([0.,1.,0.],(len(p),1));ax[np.abs(d[:,1])>.88]=[0,0,1]
    u=unit(np.cross(d,ax));v=unit(np.cross(d,u))
    rings=np.array([u*np.cos(i*TAU/3)+v*np.sin(i*TAU/3) for i in range(3)]).transpose(1,0,2)
    root=p[:,None,:]+rad[:,None,:]*rings
    mid=p[:,None,:]+.52*l[:,None,:]*d[:,None,:]+rad[:,None,:]*rings*.60
    tip=p+l*d
    pp=np.concatenate([root,mid,tip[:,None,:]],axis=1);nn=np.concatenate([rings,rings,d[:,None,:]],axis=1)
    idx=np.array([[0,3,1],[1,3,4],[1,4,2],[2,4,5],[2,5,0],[0,5,3],[3,6,4],[4,6,5],[5,6,3]])
    ix=(np.arange(len(p))[:,None,None]*7+idx).reshape(-1,3)
    co=np.broadcast_to(np.array(colours)[:,None,:],pp.shape)
    name='fibres '+mat
    MATERIALS[name]=(.8,0,None,0)
    m.facets(pp.reshape(-1,3),nn.reshape(-1,3),co.reshape(-1,3),ix,name)

def eye(m,center,side,r,iris,shape=1):
    c=np.asarray(center)
    m.ell(c,[r*1.05,r*.41,r*.92], '242320','iris',17,33)
    c=c+[0,side*r*.24,0]
    m.ell(c,[r*.84,r*.30,r*.76],iris,'iris',19,39)
    m.ell(c+[.03*r,side*r*.21,0],[r*.49,r*.19,r*.51*shape],'100f10','eye',17,35)
