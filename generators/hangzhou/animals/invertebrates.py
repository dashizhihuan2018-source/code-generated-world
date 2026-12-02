"""A mitten crab and a male common Mormon butterfly, constructed from anatomy."""
import numpy as np
from form import Spine,TAU,field,xyz,unit,smstep,mix,band,eye,hairs,curve

def crab(m):
    m.group='Transverse carapace with frontal teeth and gastric grooves'
    t=np.linspace(.0001,1,91)[:,None];a=np.linspace(0,TAU,181)[None,:]
    def signed(v,p):return np.sign(v)*np.abs(v)**p
    xx=.43*signed(np.cos(a),.66);yy=.53*signed(np.sin(a),.66)*(1+.11*np.cos(a))
    x=xx*t;y=yy*t
    def height(x,y,t):
        sulci=.024*np.exp(-((abs(y)-(.098+.26*abs(x+.025)))/.023)**2)*np.exp(-((x+.01)/.31)**4)
        return .235+.121*(1-t**2)**.82+.016*np.cos(15*x+2*np.sin(4*y))*np.cos(12*y)-sulci
    z=height(x,y,t)
    col=mix('4e4f38','87815a',.42+.18*np.cos(17*x)*np.cos(12*y)+.13*np.sin(47*x+37*y)+.06*np.cos(128*y))
    m.grid(xyz(x,y,z),col,'cuticle',True,planar=True,uvscale=(2,2))
    for i in range(2):
        h=.13 if i==0 else .235
        if i==0:m.grid(xyz(x,y,.096+.034*t**3),mix('a89970','797655',t),'cuticle',True,flip=True)
    m.grid(np.stack([xyz(xx,yy,.130+0*xx)[0],xyz(xx*1.007,yy*1.007,.197+0*xx)[0],xyz(xx,yy,z[-1])[0]]),'716e4e','cuticle',True)
    for s in [-1,1]:
        for j in range(4):
            a=.49+.241*j;p=np.array([.43*signed(np.cos(a),.66),s*.53*signed(np.sin(a),.66)*(1+.11*np.cos(a)),.223])
            m.tube([p,p+[.009,s*.014,.012],p+[.043,s*.056,.022]],[.037,.030,.0019],'67684b','cuticle',8,8)
        for j in range(2):
            p=np.array([.410,s*(.041+.089*j),.240]);m.tube([p,p+[.034,s*.006,.008],p+[.068,s*.007,.003]],[.030,.025,.0014],'676449','cuticle',8,9)
        m.group='Stalked eyes and antennules'
        p=np.array([.343,s*.223,.236]);tip=p+[.118,s*.061,.054];m.tube([p,(p+tip)/2,tip],[.035,.028,.022],'8b855f','cuticle',12,15)
        m.ell(tip,[.034,.027,.032],'282c26','eye',20,35)
        for j in range(2):
            p=np.array([.377,s*(.105+j*.028),.181]);m.tube([p,p+[.084,s*.026,.051],p+[.14,s*.018,.084]],[.010,.006,.0017],'9a8c65','cuticle',6,9)
        m.group='Walking limbs: merus, carpus, propodus and pointed dactylus'
        for j in range(4):
            x=.175-.167*j;f=.38-.25*j
            pts=np.array([[x,s*.375,.191],[x+.025,s*.477,.204],[x+f*.50,s*(.753-.03*j),.301],[x+f*.77,s*(.875-.03*j),.226],[x+f,s*(1.012-.04*j),.103],[x+f*1.12-.038,s*(1.094-.038*j),.032]])
            for k,(w,ratio) in enumerate([(.066,.71),(.061,.61),(.046,.65),(.034,.73),(.026,.69)]):
                base,end=pts[k:k+2];v=end-base
                m.ell(base,[w*.67,w*.72,w*.67],'746c52','cuticle',9,15)
                m.tube([base+.015*v,base+.26*v,base+.75*v,end],[w*.47,w,w*.79,w*(.09 if k==4 else .48)],mix('646347','9b8e68',k*.13),'cuticle',12,14,aspect=ratio)
        m.group='Setose chela, opposing fingers and cream tips'
        palm=np.array([.511,s*.618,.254]);m.tube([[.19,s*.38,.19],[.32,s*.62,.25],[.412,s*.69,.235],palm],[.090,.089,.077,.082],'6c654a','cuticle',18,31)
        m.ell(palm,[.144,.095,.103],'514d3b','fur',28,47)
        q=m.rng.uniform(-1,1,2200);ang=m.rng.uniform(0,TAU,len(q));r=(1-q*q)**.5;norm=xyz(r*np.cos(ang),r*np.sin(ang),q)
        starts=palm+norm*[.142,.093,.101]
        hairs(m,starts,norm+[.35,0,.09],m.rng.uniform(.008,.033,len(q)),m.rng.uniform(.0009,.0019,len(q)),mix('433d32','76674e',m.rng.random(len(q))),'chela')
        for k in [-1,1]:
            p=palm+[.086,s*.015,.043*k];d=np.array([.190,-s*.064,0])
            m.tube([p,p+d*.41+[0,0,.025*k],p+d*.77+[0,0,.008*k],p+d+[0,0,-.026*k]],[.041,.035,.024,.003],
                   lambda t,a:mix('857a57','d7c8a0',smstep((t-.48)*3)),'cuticle',13,22)
            for i in range(3):
                base=p+d*(.31+.15*i);m.tube([base,base+[.009,0,-k*.022]],[.009,.002],'a9a07c','cuticle',6,4)

def butterfly(m):
    m.group='Thorax, tapered abdominal rings, head and eyes'
    sp=Spine([(-.60,.204,.004,.007),(-.48,.224,.038,.042),(-.30,.244,.051,.059),(-.13,.267,.060,.070),(.008,.287,.077,.090),(.112,.292,.081,.083),(.189,.294,.052,.051),(.249,.296,.059,.059),(.298,.288,.031,.029)])
    sp.surface(m,lambda t,a:mix('282822','514a3b',.25+.22*field(t,a)+.15*np.cos(87*t)),'fur',105,77)
    for s in [-1,1]:
        eye(m,[.254,s*.051,.303],s,.035,'4f4c3e')
        for k in range(3):
            p=np.array([.118-.057*k,s*.041,.242]);tip=p+[.082-.06*k,s*.144,.0]
            m.tube([p,p+[.011,s*.063,.014],tip+[.026,s*.054,-.11],tip+[.049,s*.084,-.163]],[.009,.007,.005,.002],'514d3e','cuticle',8,13)
        p=np.array([.255,s*.029,.341]);q=p+[.258,s*.144,.12]
        m.tube([p,p+[.094,s*.041,.071],q-[.043,s*.026,.013],q],[.005,.004,.008,.003],'383930','cuticle',8,18)
    theta=np.linspace(0,2.8*np.pi,43);r=np.linspace(.051,.007,len(theta))
    m.tube(xyz(.29+r*np.sin(theta),np.zeros_like(theta),.227+r*np.cos(theta)),np.linspace(.007,.002,len(theta)),'4b4438','cuticle',8,len(theta))
    for s in [-1,1]:
        for fore in [False,True]:
            m.group=('Forewing' if fore else 'Tailed hindwing')+(' left' if s>0 else ' right')
            def surface(u,v):
                if fore:
                    lead=.112+.57*u-.105*u*u
                    trailing=.035-.273*np.sin(np.pi*u)**.78-.072*u
                    x=lead*(1-v)+trailing*v
                    y=.049+.93*u+.15*np.sin(np.pi*v)*u-.22*v**1.7*u**2
                else:
                    lead=-.036-.040*u
                    trailing=-.17-.51*np.maximum(.0001,np.sin(np.pi*(u*.83+.065)))**.80
                    trailing=trailing-.205*np.exp(-((u-.678)/.037)**2)*v
                    trailing+=.016*np.cos(31*u)*v
                    x=lead*(1-v)+trailing*v
                    y=.050+.714*u+.071*np.sin(np.pi*v)*u-.165*v**2*u
                z=.286+(.18 if fore else .13)*u+.022*np.sin(np.pi*v)*np.sin(np.pi*u)-.046*v+.008*np.cos(15*v)*u
                return xyz(x,s*y,z)
            u=np.linspace(.001,1,113)[:,None];v=np.linspace(0,1,109)[None,:]
            base=mix('292a25','453e36',.36+.15*np.cos(111*u+31*v)+.15*np.cos(247*v+12*u))
            if fore:
                # Male common Mormon carries a narrow row of cream fringe spots.
                spots=band(u,.69,.978,.016)*np.exp(-((v-(.94-.045*np.sin(8*u)))/.035)**2)*(.5+.5*np.cos(132*u))**.45
                col=mix(base,'c6ba9c',spots*.72)
            else:
                belt=np.exp(-((v-(.53-.15*u+.04*np.sin(6*u)))/(.102-.042*u))**4)*band(u,.105,.911,.03)
                gaps=1-.94*np.exp(-(np.sin(28*u+.7*v)/.18)**2)
                col=mix(base,'e7e2cd',belt*gaps)
                lunule=np.exp(-((v-.868)/.049)**2)*band(u,.04,.69,.05)*(.5+.5*np.cos(54*u))**4
                col=mix(col,'b66851',lunule*.75)
            m.grid(surface(u,v),col,'feather',uvscale=(2,2))
            # Fan of veins rooted at the wing base; cell crossbars connect branches.
            def vein(u0,v0,width):
                pts=surface(u0,v0)+[0,0,.0019];m.tube(pts,np.linspace(width,width*.39,len(pts)),'36372f','cuticle',6,len(pts))
            ts=np.linspace(0,1,33)
            for j in range(11):
                end=(.14+.085*j if not fore else .27+.073*j)
                vein(.009+(end-.009)*ts,.17+.82*ts**(.62+.072*j),.0047)
            for edge in [0,1]:vein(np.linspace(.002,.997,61),np.full(61,edge),.0038)
            vein(.22+.33*ts,.33+.23*np.sin(np.pi*ts),.0028)
