"""Canal landing, mooring and tidal flats. Y-up metre coordinates."""
import numpy as np
from mesh import TAU,topology
from processes import relief
from shoreline import grid,noise,bedmesh,unitflow,course,woodpost,limb,gravel

def qiaoxi_water_steps(m):
    x,z=grid(1.54,1.37,.4)
    def bed(x,z):
        quay=.57-.72/(1+np.exp(np.clip(-(z+.67)/.058,-60,60)))
        wing=.57-.78/(1+np.exp(np.clip(-(z+.12)/.045,-60,60)))
        return np.where(abs(x)<.71,quay,wing)-.10+.014*noise(x,z)
    h=bed(x,z);bedmesh(m,'greyash',x,z,h)
    for i in range(6):
        front=.59-i*.226;top=-.172+i*.126
        course(m,'错缝踏步',(.0,top-.135,front-.112),1.41,.135,.241,0,1,'hz-wetstone' if top<.075 else 'greyash')
    for sign in [-1,1]:
        course(m,'河埠两侧驳岸',(sign*.89,-.22,.015),.37,.145,.37,0,5)
        course(m,'沿岸错缝墙',(sign*1.18,-.24,-.15),.66,.145,.34,0,5)
        course(m,'埠口压顶',(sign*1.15,.48,-.14),.78,.072,.38,0,1,'greyash')
    # Solid stonework backs the joints; narrow faces follow the stair profile.
    for i in range(6):
        front=.59-i*.226;top=-.172+i*.126
        m.block('踏步背衬','oldlime',(0,(top-.29)/2,front-.116),(1.39,top+.29,.219),bevel=.002)
    H=.013*np.sin(16*z+2.3*x+.39*np.cos(2*x))+.004*np.cos(21*z-2*x)
    # Clip the water to the actual riser front so it enters the drowned treads.
    ht=np.full_like(x,-1.)
    for i in range(6):
        front=.59-i*.226
        ht=np.where((abs(x)<.706)&(z<=front)&(z>front-.242),-.172+i*.126,ht)
    ht=np.where((abs(x)>=.70)&(z<.20),.51,ht)
    unitflow(m,'石阶返浪',x,z,H,np.maximum(h,ht),'canal')
    gravel(m,bed,(.06,.74),(.68,.28),44,(.005,.019))

def xiaohe_wharf(m):
    x,z=grid(1.58,1.32,2.1)
    def bed(x,z):return -.30+.46/(1+np.exp(np.clip((z+.69)/.064,-50,50)))+.018*noise(x,z)
    h=bed(x,z);bedmesh(m,'banksilt',x,z,h)
    posts=[(-.69,.19),(.0,.26),(.71,.19)]
    H=.009*np.sin(14*x-4*z+.60*np.sin(2*z))
    for X,Z in posts:
        downstream=np.maximum(x-X,0);cross=z-Z
        H+=np.where(x>X,.013*np.exp(-downstream/.57)*np.cos(25*downstream-16*abs(cross))*np.exp(-((abs(cross)-.29*downstream)/.077)**2),0)
        woodpost(m,'木护桩',X,Z,-.33,.47,.055)
        # Distinct wet sleeve and rope fender lashings.
        limb(m,'桩脚水线','wet-wood',[[X, -.23,Z],[X+.004,.032,Z+.004]],.0558,18)
        for y in [.13,.16,.19]:
            t=np.linspace(0,TAU,38);limb(m,'护桩绕缆','rope',np.c_[X+.060*np.cos(t),y+.0015*np.sin(t*3),Z+.061*np.sin(t)],.0062,7)
    unitflow(m,'穿桩尾涡',x,z,H,h,'canal')
    for X in [-.71,.0,.70]:
        woodpost(m,'下承柱',X,-.44,-.28,.31,.073)
        m.block('平台挑梁','oldwood',(X,.302,-.24),(.124,.093,.94))
        limb(m,'斜撑','oldwood',[[X,-.034,-.47],[X,.30,.09]],.043,8)
    for i in range(9):
        z0=-.70+i*.101
        m.block('滨水纵铺板','timber',(0,.369,z0),(1.86,.054,.097),bevel=.004)
        for X in [-.69,.69]:limb(m,'面板钉帽','iron',[[X,.396,z0],[X,.398,z0]],.006,8)
    for X in [-.75,.73]:
        limb(m,'系缆铁柱','iron',[[X,.395,-.26],[X,.527,-.26]],[.034,.038],20)
        limb(m,'系缆柱帽','iron',[[X,.524,-.26],[X,.545,-.26]],.052,22)
    t=np.linspace(0,TAU*1.65,76);limb(m,'盘缆','rope',np.c_[.69+(.056+.008*t)*np.cos(t),.405+.002*np.cos(3*t),-.25+(.056+.008*t)*np.sin(t)],.008,8)

def qiantang_bore(m):
    x,z=grid(2.05,1.54,.89,n=253)
    def bed(x,z):return -.20+.117*z+.11*x+.025*np.sin(29*z+6*x+.72*np.sin(3*x))+.017*noise(x,z)
    def front(x):
        return .12+.22*x+.12*np.sin(2.4*x+.3)+.043*np.sin(7*x-.5)+.022*relief(x,.1*x,844)
    def surge(x,z):
        d=z-front(x)
        width=.068+.034*(1+np.sin(3.7*x+.55*np.sin(8*x)))
        strength=.235+.035*np.sin(4.3*x)+.043*np.exp(-((x+.51)/.39)**2)
        face=strength/(1+np.exp(np.clip(d/width,-55,55)))
        curling=.092*np.exp(-((d+.032)/(.083+.016*np.cos(8*x)))**2)*(.66+.34*np.sin(6.1*x))
        boil=.072*relief(x*1.5,z*1.4,844)*np.exp(-((d+.28)/.47)**2)
        return -.020+face+curling+boil+.008*noise(x,z)
    h=bed(x,z);H=surge(x,z);bedmesh(m,'driftsand',x,z,h,H);unitflow(m,'含沙江水和涌潮前锋',x,z,H,h,'tide')
    q=m.rng
    # Five plunging lobes occupy only short stretches of the front. Each lip
    # rolls forward and curls underneath. The intervening patches remain open.
    for i,(cx,span,reach) in enumerate([(-1.38,.24,.09),(-.83,.19,.12),(-.29,.32,.16),(.32,.16,.086),(.82,.22,.117)]):
        s,t=np.meshgrid(np.linspace(-1,1,47),np.linspace(0,1,23));X=cx+s*span
        weight=(1-s*s)**.67
        base=front(X)-.102+.018*np.cos(6*s+i)
        Z=base+reach*np.sin(t*np.pi*.89)*weight+.045*t
        Y=surge(X,base)+weight*(.043*np.sin(t*np.pi)-(.127+.039*np.cos(s*3))*t*t)
        p=np.stack((X,Y,Z),-1);f=topology(*X.shape)
        m.part('翻卷浪唇','water-falling',p,f)
        # Bubbles stay on the turnover only, not the entire vertical face.
        sel=(t>.24)&(t<.72+.11*np.sin(8*s+i))&(abs(s)<.91)&(np.sin(9*s+4*t+i)<.78)
        faces=f[sel.ravel()[f].all(1)]
        P=np.stack((X,Y+.002, Z+.0026),-1)
        m.part('浪唇充气薄膜','membrane',P,faces,uv=np.stack((X/.24,(Y+Z*.35)/.24),-1))
    # Air pockets are discrete convex patches with irregular, scalloped edges.
    # They drift downstream into long broken tails, each with its own direction.
    for i in range(242):
        X=q.uniform(-1.78,1.78);front_z=front(X)
        if i<118:
            d=q.normal(-.064,.047)
        else:
            d=-q.uniform(.12,.76)
        Z=front_z+d
        if surge(X,Z)<bed(X,Z)+.034 or (i>117 and np.sin(9*X+4*d)<-.36):continue
        a,r=np.meshgrid(np.linspace(0,TAU,15),np.linspace(.013,1.,5))
        taper=1+.18*np.sin(3*a+i)+.105*np.cos(6*a-.3*i)
        width=q.uniform(.015,.073) if i<118 else q.uniform(.009,.040)
        length=width*q.uniform(.75,1.9) if i<118 else q.uniform(.050,.16)
        xx=X+r*taper*width*np.cos(a)+.36*r*length*np.sin(a)
        zz=Z+r*taper*length*np.sin(a)
        Y=surge(xx,zz)+.0025+(.008 if i>117 else .020)*(1-r**2)
        m.grid('离散充气团与拖尾','membrane',xx,Y,zz,uv=np.stack((xx/.26,(zz-Y*.21)/.26),-1),reverse=True)
    for i in range(95):
        X=q.uniform(-1.63,1.47);Z=front(X)+q.normal(.008,.047);Y=surge(X,Z);s=q.uniform(.0019,.008)
        if Y>bed(X,Z)+.07:m.stone('潮锋碎珠','foam',X,Y+q.uniform(.005,.048),Z,s,s*1.24,s*.76,n=7)
