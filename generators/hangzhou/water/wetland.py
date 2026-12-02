"""West Lake and Xixi waterline structures, including original botanical meshes."""
import numpy as np
from mesh import TAU,norm
from processes import relief,forked_willow,clods,sediment_fan
from shoreline import grid,noise,bedmesh,unitflow,gravel,limb,leaf,grass,woodpost

def shorelake(x,z):
    edge=-.58+.28*np.sin(1.52*z+.4)+.085*np.sin(5.3*z)
    return .19*np.tanh((edge-x)/.37)-.058+.021*noise(x,z)

def quyuan_lotus(m):
    x,z=grid(1.43,1.22,.42);bed=lambda x,z:-.235+.26*np.exp(-((x+.90+.22*z)/.46)**2)+.029*noise(x,z)
    h=bed(x,z);bedmesh(m,'banksilt',x,z,h);rings=[(.16,.30,.0034,78,5.7),(-.15,-.23,.0023,83,6.4)]
    unitflow(m,'叶间雨水面',x,z,0,h,'lake',rings)
    q=m.rng
    for i,(X,Z,R,H) in enumerate([(-.51,.35,.315,.09),(.37,-.30,.28,.041),(-.41,-.26,.245,.14),(.71,.30,.205,.015),(-.02,.57,.166,.031)]):
        phase=.83*i;A,S=np.meshgrid(np.linspace(.045,TAU-.036,145),np.linspace(.004,1,35))
        A+=.12*S**2*np.exp(-(A/.3)**2)
        rad=R*S*(1+.046*np.sin(6*A+phase)+.013*np.sin(13*A-.4))
        def blade_y(a,t):return H-.026*np.exp(-6*t)+.046*t*t+.013*t*t*np.sin(5*a+phase)+.005*np.cos(11*a)*t*t
        xx=X+rad*np.cos(A+phase);zz=Z+rad*np.sin(A+phase);yy=blade_y(A,S)
        uv=np.stack((.5+.48*S*np.cos(A),.5+.48*S*np.sin(A)),-1)
        m.grid('盆状荷叶','lotuspad',xx,yy,zz,uv,reverse=True)
        for j in range(11):
            a=.17+j*(TAU-.35)/11;t=np.linspace(.025,.96,24);r=R*t*(1+.046*np.sin(6*a+phase)+.013*np.sin(13*a-.4))
            limb(m,'荷叶主脉','stem',np.c_[X+r*np.cos(a+phase),blade_y(a,t)+.0008,Z+r*np.sin(a+phase)],.0019-.0014*t,6)
        for j in range(4):
            a=q.uniform(.3,6);t=q.uniform(.18,.73);r=R*t*(1+.046*np.sin(6*a+phase)+.013*np.sin(13*a-.4));v=q.uniform(.0025,.007)
            m.stone('荷叶雨珠','water-spring',X+r*np.cos(a+phase),blade_y(a,t)+.002,Z+r*np.sin(a+phase),v,v*.58,v,n=12)
        t=np.linspace(0,1,18);x0=X+.10;z0=Z-.04;y0=bed(x0,z0)-.014
        limb(m,'穿水荷柄','stem',np.c_[X+.10*(1-t)**2,y0+(H-.024-y0)*t,Z-.04*(1-t)],.0085-.0017*t)
    for i,(X,Z,H,R) in enumerate([(-.13,.016,.41,.069),(.44,-.57,.32,.05),(-.65,-.52,.51,.058)]):
        t=np.linspace(0,1,22);y0=bed(X+.075,Z)-.012
        limb(m,'莲蓬柄','stem',np.c_[X+.075*(1-t)**2,y0+(H-y0)*t,Z+.017*np.sin(t*np.pi)],.008)
        a=np.linspace(0,TAU,55);r=np.array([.12,.56,.97,1.01,.94])*R;y=np.array([-.040,-.031,-.008,.001,.006])
        m.grid('莲蓬杯形花托','seedhead',X+r[:,None]*np.cos(a),H+y[:,None]+a*0,Z+r[:,None]*np.sin(a))
        # An analytic top includes actual dimples; individual seeds sit below their lips.
        aa,ss=np.meshgrid(a,np.linspace(.0001,1,24));xx=R*.94*ss*np.cos(aa);zz=R*.94*ss*np.sin(aa);yt=np.full_like(xx,H+.006)
        holes=[(0,0)]+[(.57*R*np.cos(t),.57*R*np.sin(t)) for t in np.arange(7)*TAU/7]
        for px,pz in holes:yt-=.012*np.exp(-((xx-px)**2+(zz-pz)**2)/(R*.165)**2)
        m.grid('带种孔莲房','seedhead',X+xx,yt,Z+zz,reverse=True)
        for px,pz in holes:m.stone('种孔中莲子','silt',X+px,H-.0004,Z+pz,R*.117,.003,R*.116,n=10)
    # An emerging blade is wound around its long axis.
    a,t=np.meshgrid(np.linspace(0,1.55*TAU,38),np.linspace(0,1,29))
    R=.004+(.017+.007*a)*np.sin(np.pi*t)**.68
    m.grid('卷筒状新荷','lotuspad',-.78+.11*t+R*np.cos(a),-.038+.37*t+.011*np.sin(a),.29+R*np.sin(a))
    grass(m,(-.93,bed(-.93,.70),.70),9)

def sudi_willow(m):
    x,z=grid(1.55,1.31,2.9);h=shorelake(x,z);bedmesh(m,'banksilt',x,z,h)
    wave=.0041*np.sin(16*x+2*z+.69*np.sin(2*z))*np.clip((x+.55)/.8,.14,1)
    unitflow(m,'根湾湖水',x,z,wave,h,'lake',[(.16,.11,.0024,67,5)])
    X,Z=-.76,-.12;q=m.rng;yy=shorelake(X,Z)
    trunk=np.array([[X,yy-.074,Z],[X-.045,yy+.11,Z+.012],[X-.105,.45,Z-.055],[X-.24,.84,Z-.17],[X-.36,1.06,Z-.30]])
    limb(m,'柳岸老桩','bark',trunk,[.16,.146,.106,.080,.046],24)
    for i in range(11):
        a=q.uniform(-1.55,1.5);length=q.uniform(.28,.73);t=np.linspace(0,1,34)
        xx=X+t*length*np.cos(a)+.035*np.sin(5*t)*t;zz=Z+t*length*np.sin(a)+.044*np.sin(np.pi*t)
        yy=shorelake(xx,zz)+(.077*(1-t)+.047*np.sin(6*t+i)*(1-t)-.048*t**2)
        limb(m,'露出泥唇的柳根','bark',np.c_[xx,yy,zz],.055*(1-t)**1.4+.003,13)
    forked_willow(m,trunk,shorelake)
    gravel(m,shorelake,(-.29,.08),(.33,.98),74,(.007,.036))
    for i in range(15):
        xx,zz=q.normal([-.23,.32],[.20,.31])
        if shorelake(xx,zz)<-.014:leaf(m,'湾内积落柳叶','sedge',(xx,.003,zz),(.060,.001,.027*np.sin(i)),.006,.001)

def qiuxue_reeds(m):
    x,z=grid(1.52,1.35,1.6)
    def bed(x,z):
        bank=.36*np.tanh((-x-.25+.26*np.sin(2*z))/.46)*.5
        return bank-.046-.12*np.exp(-((z+.22-.43*x)/.24)**2)+.032*noise(x,z)
    h=bed(x,z);bedmesh(m,'banksilt',x,z,h);unitflow(m,'芦汊缓水',x,z,0,h,'bog',[(.12,.19,.0018,51,4.6)])
    q=m.rng
    for i in range(45):
        X,Z=q.normal([-.54,-.14],[.29,.54])
        if abs(Z)>1.19 or X<-1.25 or bed(X,Z)<-.117:continue
        H=q.uniform(.64,1.25);wind=q.uniform(.06,.25);Y=bed(X,Z)-.012;t=np.linspace(0,1,20)
        P=np.c_[X+wind*t*t,Y+H*t,Z+.071*t*t]
        limb(m,'芦苇节秆','reed',P,.0064-.0039*t,8)
        for j in (6,10,14):
            leaf(m,'长鞘芦叶','sedge',P[j],((-.21 if j==10 else .23)*q.uniform(.75,1.1),.061,.10*np.sin(i+j)),.012,.051,-.077)
        top=P[-1]
        for j in range(16):
            f=j/16;a=2.40*j
            b=top+[.09*f,.10*f,.018*f];L=.06+.075*(1-f)
            end=b+[L*(.76+.45*np.cos(a)),.055-.074*(1-f),L*.57*np.sin(a)]
            tt=np.linspace(0,1,8);path=b+tt[:,None]*(end-b);path[:,1]+=.026*np.sin(tt*np.pi)
            limb(m,'芦花序侧枝','reed',path,.0018-.0011*tt,5)
            for v in [3,5,7]:
                off=.015*(1-f)+.009
                leaf(m,'芦花颖毛束','plume',path[v],(off,.014,off*np.sin(a+.4*v)),.0046,.004)
    for i in range(12):
        X,Z=q.normal([-.17,.25],[.18,.36]);Y=bed(X,Z);limb(m,'折茬芦根','oldwood',[[X,Y-.015,Z],[X+.004,Y+.084,Z+.006]],.007,7)

def xixi_pond_cut(m):
    x,z=grid(1.62,1.38,.92)
    def bed(x,z):
        d=z-.22*x-.082*np.sin(3.6*x)
        # Scoured left shoulder is steep and undercut in plan; the downstream
        # right shoulder tapers into a deposition lobe on a gentler slope.
        center=.105*np.exp(-((d+.19)/.23)**2)-.085*np.tanh(3.4*d)
        left=(.27+.070*np.cos(6*d));right=(.42+.13*np.exp(-((d+.30)/.31)**2))
        offset=x-center;w=np.where(offset<0,left,right)
        bank=(.48+.082*np.tanh(-2.9*x))*np.exp(-(d/(.32+.060*np.sin(2.3*x)))**4)
        wall=1-np.exp(-np.abs(offset/w)**np.where(offset<0,4.1,1.9))
        pocket=.094*np.exp(-((x+.29)/.16)**2-((d+.18)/.23)**2)
        toe=.118*np.exp(-((x-.33)/.21)**2-((d+.31)/.25)**2)
        return -.211+bank*wall+.041*np.tanh(3*d)+.043*relief(x,z,7021)-pocket+toe
    def level(x,z):return -.014+.051*np.tanh((z-.18*x+.07)/.24)
    h=bed(x,z);H=level(x,z);bedmesh(m,'banksilt',x,z,h,H)
    center=.10*np.exp(-((z+.20)/.27)**2)-.07*np.tanh(z*4)
    taper=.085+.18*np.clip(-z,0,.8)
    H+=.0048*np.cos(19*(x-center)/(1+3*np.maximum(-z,0))-.9*z)*np.exp(-((x-center)/taper)**2-(z/.64)**2)
    unitflow(m,'过水口双塘水位',x,z,H,h,'bog',[(.12,-.48,.0019,43,5)])
    for X,Z in [(-.29,-.12),(-.22,-.22),(.27,-.37),(.33,-.29)]:clods(m,bed,X,Z,.066)
    sediment_fan(m,.16,-.20,bed,level,.42,-1.42)
    q=m.rng
    for side in [-1,1]:
        for j in range(8 if side<0 else 5):
            zz=-.19+j*.062;xx=side*(.33+.069*np.sin(j/2))+.055*zz
            woodpost(m,'护肩束桩',xx,zz,bed(xx,zz)-.044,.163+q.uniform(-.028,.022),.024)
        for height in [.060,.113]:
            t=np.linspace(-.29,.31,37);limb(m,'桩间编枝', 'oldwood',np.c_[side*(.31+.018*np.sin(43*t))+.05*t,height+.012*np.sin(12*t),t],.009,7)
        for j in range(5):
            xx=side*(.49+.15*j);zz=.18*xx+.06*np.sin(2*xx);grass(m,(xx,bed(xx,zz),zz),7)
    gravel(m,bed,(.0,-.07),(.223,.49),69,(.011,.054))
