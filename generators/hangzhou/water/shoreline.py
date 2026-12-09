"""Metre-scale shoreline meshing and hand-built botanical and masonry forms."""
import numpy as np
from mesh import TAU,topology,norm

def noise(x,z):
    return .39*np.sin(3.1*x+2.7*z+.82*np.sin(3.3*z))+.28*np.sin(7.2*z-4.1*x)+.17*np.cos(10.2*x+6.3*z)+.11*np.sin(18.1*z-9.2*x)+.05*np.cos(33*x+13*z)
def grid(rx,rz,seed=0,n=187):
    a,r=np.meshgrid(np.linspace(0,TAU,n),np.linspace(.0001,1,101))
    k=(abs(np.cos(a))**3.7+abs(np.sin(a))**3.7)**(-1/3.7)
    k*=.946+.031*np.sin(3*a+seed)+.019*np.cos(7*a+.3*seed)+.011*np.sin(13*a)
    return rx*r*k*np.cos(a),rz*r*k*np.sin(a)
def bedmesh(m,kind,x,z,h,level=0):
    p=np.stack((x,h,z),-1);faces=topology(*x.shape)[:,::-1]
    from mesh import normalfield
    pp=p.reshape(-1,3);nn=normalfield(pp,faces);L=np.broadcast_to(level,h.shape).ravel();delta=pp[:,1]-L
    wet=delta[faces].mean(1)<.028
    tint=(.92+.097*noise(x,z)).reshape(-1,1)*np.array([1.,.985,.95])
    tint*=np.clip(.66+.34*(delta+.037)/.087,.62,1)[:,None]
    pair={'banksilt':'hz-wetearth','redsoil':'hz-wetred','driftsand':'hz-wetsand','greyash':'hz-wetstone','streamgravel':'wet-gravel'}
    for tag,sel,key in [('露岸',~wet,kind),('岸脚与淹水床',wet,pair[kind])]:
        m.part(tag,key,pp,faces[sel],color=tint,n=nn)
    # Follow the actual footprint profile instead of adding a vertical pedestal.
    t=np.linspace(0,1,10)[:,None];a=np.arctan2(z[-1],x[-1]);dist=.11+.04*np.sin(3*a)+.025*np.sin(9*a)
    l=np.hypot(x[-1],z[-1]);xx=x[-1]+t*dist*x[-1]/l;zz=z[-1]+t*dist*z[-1]/l
    y=h[-1]-.035*t+.018*np.sin(np.pi*t)*noise(xx,zz)
    m.grid('外岸自然薄缘',kind,xx,y,zz,reverse=True)
    m.grid('薄边收口',kind,np.stack([xx[-1]]*2),np.stack([y[-1],y[-1]-.003]),np.stack([zz[-1]]*2))
    m.grid('随形下衬',kind,x,h-.011,z)
    m.grid('渐薄下衬',kind,xx,y-(.011-.008*t),zz)
def gravel(m,bed,center,span,n,scale,kind='greyash'):
    rng=m.rng;X,Z=center;rx,rz=span
    for _ in range(n):
        a=rng.uniform(0,TAU);r=np.sqrt(rng.random());x=X+rx*r*np.cos(a);z=Z+rz*r*np.sin(a)
        s=rng.uniform(*scale);h=bed(x,z);tone=rng.uniform(.56,.98)
        m.stone('河床粒石',kind,x,h+s*.11,z,s,s*rng.uniform(.29,.58),s*rng.uniform(.63,1.08),[tone,tone*.98,tone*.94],10)
def limb(m,name,mat,points,radius,n=10):m.tube(name,mat,np.array(points),radius,n)
def leaf(m,name,mat,base,vector,width,lift,curl=0,serrate=0):
    base=np.asarray(base);v=np.asarray(vector);lat=norm([-v[2],0,v[0]])
    t=np.linspace(0,1,27);s=np.linspace(-1,1,5)
    W=width*(np.sin(np.pi*t)**.78+.004)*(1+serrate*np.cos(24*np.pi*t))
    P=base+t[:,None]*v;P[:,1]+=lift*np.sin(t*np.pi)+curl*t*t
    P=P[:,None,:]+W[:,None,None]*s[None,:,None]*lat
    P[:,:,1]+=.19*W[:,None]*(1-s*s)
    uv=np.stack(np.broadcast_arrays((s[None,:]+1)*.5,t[:,None]),-1)
    m.grid(name,mat,*P.transpose(2,0,1),uv)
def woodpost(m,name,x,z,base,top,r=.065):
    t=np.linspace(0,1,10)
    limb(m,name,'oldwood',np.c_[x+.010*t*t,base+(top-base)*t,z+.008*t],r*(1-.055*t),15)
def grass(m,base,n=8,reeds=False):
    q=m.rng;x,y,z=base
    for j in range(n):
        a=q.uniform(0,TAU);h=q.uniform(.12,.43);bend=q.uniform(.075,.24)
        leaf(m,'岸草叶带','sedge',(x+q.normal(0,.014),y,z+q.normal(0,.013)),(bend*np.cos(a),h,bend*np.sin(a)),q.uniform(.005,.012),.035,-.11)
def unitflow(m,name,x,z,base,bed,style,rings=()):
    m.water(name,x,z,base,base-bed,style,rings,True)
def course(m,name,centre,length,height=.17,depth=.21,axis=0,rows=3,material='greyash'):
    X,Y,Z=centre;q=m.rng
    for i in range(rows):
        edge=-length/2
        while edge<length/2-.01:
            step=min(length/2-edge,q.uniform(.29,.55)*( .64 if edge==-length/2 and i%2 else 1))
            offset=edge+step/2;tone=q.uniform(.78,1)
            m.block(name,material,(X+offset*np.cos(axis),Y+height*(i+.5),Z+offset*np.sin(axis)),(max(.007,step-.005),height-.002,depth),axis,min(.012,step*.06),[tone,tone*.995,tone*.97]);edge+=step
