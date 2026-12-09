"""Freshwater vertebrates. Axial bodies, separate appendages, local skin structure."""
import numpy as np
from form import Spine,TAU,field,xyz,unit,curve,smstep,mix,band,leaf,eye,hairs

def squirrel(m):
    m.group='Haunches, breast, arched neck and muzzle'
    sp=Spine([(-.43,.35,.032,.09),(-.35,.37,.24,.29),(-.17,.43,.30,.365),(.04,.51,.247,.287),(.15,.66,.181,.221),(.21,.79,.164,.178),(.30,.86,.156,.137),(.425,.86,.098,.089),(.505,.806,.047,.038)])
    def coat(t,a):
        return mix(mix('865136','b5764c',field(t,a)),mix('4a493e','817764',field(t,a)),
                   smstep((.63+np.cos(a)+.12*np.sin(16*t))*2.8))
    sp.surface(m,coat,'fur')
    m.group='Agouti guard hairs'
    t=m.rng.uniform(.02,.98,12500);a=m.rng.uniform(0,TAU,len(t))
    p=sp.at(t,a,.001);d=unit(sp.at(np.maximum(0,t-.016),a)-p)
    direction=d+np.stack([a*0,.22*np.sin(a),.22*np.cos(a)],axis=1)
    hairs(m,p,direction,m.rng.uniform(.012,.033,len(t)),m.rng.uniform(.00045,.0012,len(t)),mix(coat(t,a),'baa487',m.rng.uniform(.06,.34,len(t))),'agouti')
    m.group='Long arched brush and silver-tipped guard hairs'
    axis=curve([[-.27,0,.31],[-.55,.035,.28],[-.78,.044,.53],[-.82,.056,.88],[-.74,.076,1.14],[-.60,.073,1.34],[-.48,.055,1.40]],131)
    tang=unit(np.gradient(axis,axis=0));ey=np.array([0,1.,0]);n=unit(np.cross(tang,ey));b=unit(np.cross(n,tang))
    rr=np.interp(np.linspace(0,1,len(axis)),[0,.17,.37,.60,.81,1],[.069,.105,.15,.17,.142,.009])
    phi=np.linspace(0,TAU,97)[None,:];out=b[:,None,:]*np.sin(phi)[...,None]+n[:,None,:]*np.cos(phi)[...,None]
    m.grid(axis[:,None,:]+rr[:,None,None]*out,mix('594f43','a9997c',.25+.30*np.cos(phi)**2+.15*np.cos(21*phi)),'fur',True,flip=True)
    i=m.rng.integers(1,len(axis)-1,12500);ang=m.rng.uniform(0,TAU,len(i))
    radial=b[i]*np.sin(ang)[:,None]+n[i]*np.cos(ang)[:,None]
    p=axis[i]+rr[i,None]*radial
    col=mix('4b443e','ae9d82',m.rng.uniform(0,1,len(i)));col=mix(col,'bda78d',.25*(i/len(axis)))
    hairs(m,p,tang[i]*.68+radial*.87,m.rng.uniform(.027,.088,len(i)),m.rng.uniform(.0011,.0022,len(i)),col,'tail')
    m.group='Folded pinnae, eyes and whisker pads'
    for s in [-1,1]:
        u=np.linspace(.001,1,37)[:,None];a=np.linspace(0,TAU,63)[None,:]
        x=.20+.067*u*np.cos(a)*(1-.20*u*np.sin(a))-.026*u*np.sin(a)
        z=.981+.093*u*np.sin(a);y=s*(.116+.012*(1-u*u)+.023*u**4+.008*u*np.cos(2*a))
        m.grid(xyz(x,y,z),mix('8c7161','524c42',u**2+.09*np.sin(9*a)*u),'fur',True)
        # The pinna has an outer shell as well as its recessed concha.
        m.ell([.198,s*.079,.986],[.066,.035,.087],'605746','fur',24,41)
        rr=m.rng.uniform(.65,1,950);ang=m.rng.uniform(0,TAU,len(rr))
        roots=xyz(.20+.067*rr*np.cos(ang)*(1-.20*rr*np.sin(ang))-.026*rr*np.sin(ang),
                  s*(.116+.012*(1-rr*rr)+.023*rr**4+.008*rr*np.cos(2*ang)),
                  .981+.093*rr*np.sin(ang))
        flow=xyz(-.37+.32*np.cos(ang),s*.17,.50+.46*np.sin(ang))
        hairs(m,roots,flow,m.rng.uniform(.009,.024,len(rr)),m.rng.uniform(.0006,.0011,len(rr)),mix('746253','ab9480',m.rng.random(len(rr))),'ear')
        eye(m,[.362,s*.134,.901],s,.032,'51402e')
        for j in range(12):
            p=np.array([.428+.043*m.rng.random(),s*.073,.817+.053*m.rng.random()])
            m.tube([p,p+[.030,s*.049,.001],p+[.042,s*.132,.011*(j-5)]],[.0018,.0011,.0003],'655d4c','fur',4,6)
    m.ell([.497,0,.809],[.026,.037,.020],'493b35','wet',17,31)
    m.group='Crouched hind feet and curled forepaws'
    for s in [-1,1]:
        for hind in [True,False]:
            pts=([[-.24,s*.168,.38],[-.064,s*.228,.30],[-.26,s*.221,.091],[-.12,s*.231,.052],[.031,s*.239,.047]] if hind else
                 [[.13,s*.139,.68],[.021,s*.192,.476],[.182,s*.107,.476],[.246,s*.075,.51]])
            radii=[.135,.119,.052,.055,.029] if hind else [.069,.062,.044,.031]
            m.tube(pts,radii,'826a52','fur',23,44)
            axis=curve(pts,61);tg=unit(np.gradient(axis,axis=0));sel=m.rng.integers(1,59,4200 if hind else 2300)
            w=unit(np.cross(tg[sel],[0,1,0]));v=unit(np.cross(tg[sel],w))
            ang=m.rng.uniform(0,TAU,len(sel));n=w*np.cos(ang)[:,None]+v*np.sin(ang)[:,None]
            rr=curve(np.array(radii)[:,None],61)[sel,0];roots=axis[sel]+n*rr[:,None]
            hairs(m,roots,tg[sel]+.19*n,m.rng.uniform(.014,.035,len(sel)),m.rng.uniform(.0008,.0016,len(sel)),mix('625344','9b8066',m.rng.uniform(.2,.9,len(sel))),'limb')
            for j in range(4):
                p=np.array(pts[-1])+[0,s*.014*(j-1.5),.003]
                d=np.array([.062 if hind else .043,s*.012*(j-1.5),-.003 if hind else .021])
                m.tube([p,p+.5*d+[0,0,.008],p+d],[.012,.009,.005],'937c66','skin',9,9)
                m.tube([p+d,p+1.18*d+[0,0,-.003],p+1.25*d+[0,0,-.014]],[.005,.003,.0005],'504037','bill',6,6)

def frog(m):
    m.group='Low crouched trunk, wedge-shaped muzzle and dorsolateral folds'
    sp=Spine([(-.57,.21,.036,.038),(-.49,.22,.196,.124),(-.32,.252,.243,.177),(-.075,.27,.245,.167),(.130,.282,.213,.146),(.28,.29,.209,.129),(.425,.28,.156,.084),(.53,.264,.068,.038),(.56,.257,.016,.014)])
    def skin(t,a):
        g=field(t,a);back=.5+.5*np.cos(a)
        col=mix('657134','969247',g*.71)
        freckle=smstep((np.cos(43*t+2*np.sin(7*a))*.6+np.cos(19*a+10*t)*.4-.60)*4)
        col=mix(col,'424c2a',freckle*.66)
        col=mix('d3c6a0',col,smstep((back-.30)*8))
        return mix(col,'c6bb65',np.exp(-(np.sin(a*.5)/.040)**2)*.71)
    # Fine, low relief follows the same continuous skin including the orbital ridges.
    t=np.linspace(0,1,213)[:,None];a=np.linspace(0,TAU,159)[None,:]
    relief=.0019*(np.cos(164*t+6*np.cos(7*a))*np.cos(43*a+31*t))**4
    p=sp.at(t,a,relief);orb=np.exp(-((p[...,0]-.305)/.126)**2-((abs(p[...,1])-.123)/.073)**2)
    p[...,2]+=.054*orb*smstep((np.cos(a)-.08)*3)
    tym=np.sqrt(((p[...,0]-.174)/.045)**2+((p[...,2]-.309)/.040)**2)
    mask=smstep((abs(p[...,1])-.12)*14)
    p[...,1]+=np.sign(p[...,1])*(.0034*np.exp(-((tym-.92)/.21)**2)-.0021*np.exp(-tym**4))*mask
    sc=skin(t,a);sc=mix(sc,'887e4b',.38*np.exp(-(tym/.86)**4)*mask)
    m.grid(p,sc,'wet',True,(1.3,1.8))
    for s in [-1,1]:
        t=np.linspace(.10,.72,53);a=s*(.90+.10*np.sin(5*t));p=sp.at(t,a,.003)
        m.tube(p,.006+.009*np.sin(np.linspace(0,np.pi,len(t))), 'c2b362','wet',9,len(t))
        m.ell([.298,s*.149,.369],[.085,.050,.053],'74803e','wet',24,42)
        eye(m,[.309,s*.183,.380],s,.040,'a9a258',.36)
        arc=np.linspace(-.15,np.pi+.15,21)
        lid=xyz(.309+.045*np.cos(arc),s*(.192+.004*np.sin(arc)),.379+.036*np.sin(arc))
        m.tube(lid,.002+.008*np.maximum(0,np.sin(arc)),'7b8144','wet',9,len(arc))
        p=sp.at(np.linspace(.62,.977,25),s*1.77,.003);m.tube(p,np.linspace(.005,.0014,len(p)),'6d6741','wet',6,len(p))
        m.ell([.472,s*.080,.325],[.013,.009,.005],'4b5235','wet',9,15)
        m.group='Folded femora, shanks, metatarsi and interdigital webs'
        ha=np.array([-.31,s*.090,.215]);k=np.array([-.014,s*.271,.191]);h=np.array([-.503,s*.322,.095]);ank=np.array([-.231,s*.403,.062])
        m.tube([ha,(ha+k)/2+[0,0,.045],k,k+.36*(h-k),h,(h+ank)/2,ank],[.110,.129,.071,.069,.039,.041,.026],
               lambda t,a:mix('5c6840','959954',.54+.24*np.cos(40*t+2*a)),'wet',21,56)
        for front,base in [(True,np.array([.333,s*.286,.056])),(False,ank)]:
            if front:m.tube([[.155,s*.105,.245],[.136,s*.181,.220],[.103,s*.223,.182],[.059,s*.273,.136],base],[.055,.076,.064,.043,.025],'7d8050','wet',15,26)
            tips=[]
            for j in range(4 if front else 5):
                a=-.73+j*(.39 if front else .34);L=(.094 if front else .189)*(.72+.28*np.sin((j+1)*.65))
                d=np.array([np.cos(a),s*np.sin(a),0])*L;tip=base+d+[0,0,-.027];tips.append(tip)
                m.tube([base,base+d*.34+[0,0,-.01],base+d*.71+[0,0,-.015],tip],[.012,.009,.007,.003],'8c8956','wet',8,13)
            if not front:
                for j in range(4):
                    u=np.linspace(.05,.78,11)[:,None];v=np.linspace(0,1,11)[None,:];p=base+u[...,None]*((1-v[...,None])*(tips[j]-base)+v[...,None]*(tips[j+1]-base))
                    p[...,0]-=.03*np.sin(v*np.pi)*u**2;m.grid(p,'9e995f','wet')

def crucian(m):
    m.group='Compressed body, lateral line and caudal peduncle'
    sp=Spine([(-.82,.44,.015,.058),(-.66,.43,.054,.085),(-.51,.44,.106,.168),(-.30,.46,.159,.267),(-.02,.48,.183,.330),(.22,.47,.160,.286),(.40,.45,.129,.226),(.56,.425,.095,.148),(.69,.412,.049,.072),(.73,.417,.019,.034)])
    def skin(t,a):
        b=.5+.5*np.cos(a);return mix(mix('c4c5af','cccbb7',field(t,a)),mix('6d7460','8b9076',field(t,a)),b**.66)
    t=np.linspace(0,1,180)[:,None];a=np.linspace(0,TAU,121)[None,:]
    hinge=.681+.047*np.sin(a)**2-.020*np.cos(a)
    plate=.017*np.exp(-((t-(hinge+.036))/.061)**2)*np.sin(a)**2
    seam=.005*np.exp(-((t-hinge)/.011)**2)*np.sin(a)**2
    p=sp.at(t,a,plate-seam)
    m.grid(p,mix(skin(t,a),'736f56',.29*np.exp(-((t-hinge)/.009)**2)),'scale',True)
    m.group='Overlapping cycloid scales'
    for s in [-1,1]:
        for row in range(13):
            a=s*(.28+row*.19)
            for j in range(29):
                t=.17+(j+.5*(row%2))*.0180+.0027*np.cos(.63*j+row*.53)
                a=s*(.28+row*.19+.036*np.sin(j*.15+row*.24))
                u=np.linspace(.006,1,6)[:,None];v=np.linspace(0,TAU,15)[None,:]
                tt=t+(.013+.005*np.sin(t*np.pi))*(1+.082*np.cos(j+row))*u*np.cos(v);aa=a+(.105+.03*np.sin(t*np.pi))*u*np.sin(v)
                q=sp.at(tt,aa,.001+.005*(1-u**2)+.0023*smstep((-np.cos(v)))*u)
                col=mix(skin(tt,aa),'c9c5a7',u**4*(.36+.12*np.cos(v)))
                m.grid(q,col,'scale',True)
        eye(m,sp.at(.811,s*1.33,.004),s,.045,'bfae75')
    m.group='Flexible ray fans'
    def fin(base,edge,n,colour):
        b=curve(base,n);e=curve(edge,n);v=np.linspace(0,1,15)[None,:]
        pp=b[:,None,:]+v[...,None]*(e-b)[:,None,:];pp[:,:,1]+=.009*np.sin(np.linspace(0,np.pi,n)[:,None]*5)*v
        m.grid(pp,mix(colour,'a7a184',v*.51),'fin')
        for j in range(0,n,2):
            p=pp[j];m.tube(p,np.linspace(.0045,.0008,len(p)),'88856e','fin',6,len(p))
    fin([[-.66,0,.512],[-.81,0,.44],[-.66,0,.363]],[[-1.06,.02,.68],[-.985,.067,.432],[-1.073,.092,.201]],41,'837e68')
    fin([[-.46,0,.593],[-.18,0,.75],[.17,0,.75]],[[-.54,.032,.702],[-.28,.045,.849],[.097,.034,.984]],43,'797a61')
    fin([[-.48,0,.29],[-.35,0,.23]],[[-.59,.025,.18],[-.48,.017,.117]],17,'8f846e')
    for s in [-1,1]:
        # Fleshy shoulder tapers continuously into a thin trailing fan of rays.
        t=np.linspace(0,1,36)[:,None];w=np.linspace(-1,1,29)[None,:];span=.015+.062*np.sin(t*np.pi*.67)**.8
        x=.299-.285*t+.025*w*t+.027*t*t*w*w;z=.397-.077*t+span*w
        y=s*(.135+.134*t**.68+.011*(1-w*w)*np.sin(np.pi*t))
        fan=xyz(x,y,z);m.grid(fan,mix('9e9980','b5ad8f',.46*t+.25*w*w),'fin')
        for j in range(0,29,3):
            ray=fan[:,j].copy();ray[:,1]+=s*.001
            m.tube(ray,np.linspace(.0037,.00068,len(ray)),'969078','fin',6,len(ray))
        for sg in [-1,1]:
            root=fan[:11,0 if sg<0 else -1]
            m.tube(root,np.linspace(.011,.002,len(root)), '96947a','scale',10,len(root))
        fin([[0,s*.088,.215],[-.099,s*.081,.202]],[[-.095,s*.15,.115],[-.206,s*.139,.119]],15,'a0977b')
    m.group='Paired labial folds'
    for k in [-1,1]:
        pts=[[.682,-.050,.412],[.723,-.029,.419+k*.015],[.740,0,.418+k*.020],[.722,.029,.419+k*.015],[.682,.050,.412]]
        m.tube(pts,[.008,.012,.012,.012,.008],'a49e86','wet',9,17)
