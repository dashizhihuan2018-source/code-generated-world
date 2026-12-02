"""Five local birds, with independently authored skeleton lines and plumage tracts."""
import numpy as np
from form import TAU, Spine, xyz, unit, curve, rgb, mix, smstep, band, field, leaf, eye, hairs

# Tail to forehead. Each station gives x, height, lateral radius, sagittal radius.
SKELETONS={
 'little-egret':[(-.93,.90,.008,.012),(-.73,.94,.175,.12),(-.47,.98,.260,.23),(-.10,1.02,.275,.30),(.18,1.07,.19,.23),(.27,1.27,.108,.130),(.11,1.48,.087,.112),(.19,1.65,.075,.091),(.43,1.74,.107,.115),(.56,1.76,.105,.095),(.66,1.74,.055,.047)],
 'night-heron':[(-.89,.52,.015,.022),(-.70,.60,.18,.13),(-.40,.68,.31,.24),(-.04,.72,.35,.32),(.23,.72,.25,.29),(.32,.81,.203,.21),(.27,.97,.185,.168),(.33,1.07,.18,.169),(.49,1.12,.194,.177),(.63,1.10,.151,.132),(.71,1.06,.09,.062)],
 'mandarin':[(-1,.31,.013,.020),(-.80,.37,.17,.14),(-.52,.39,.32,.24),(-.14,.40,.41,.29),(.24,.41,.39,.30),(.42,.47,.285,.27),(.44,.63,.193,.19),(.36,.81,.193,.177),(.42,.91,.202,.202),(.56,.92,.176,.16),(.67,.86,.102,.064)],
 'kingfisher':[(-.70,.48,.018,.025),(-.52,.49,.12,.10),(-.32,.56,.20,.184),(-.10,.67,.232,.255),(.07,.79,.23,.235),(.09,.90,.215,.216),(.13,.99,.224,.216),(.23,1.045,.211,.184),(.34,1.055,.177,.141),(.44,1.02,.116,.099),(.50,.99,.067,.061)],
 'light-vented-bulbul':[(-.76,.46,.012,.022),(-.54,.48,.110,.09),(-.31,.51,.172,.161),(-.07,.57,.207,.221),(.13,.63,.194,.23),(.22,.72,.143,.162),(.22,.84,.130,.138),(.25,.94,.139,.139),(.34,.975,.140,.132),(.427,.96,.107,.095),(.49,.929,.056,.046)]}

# Upper bill length, basal width and height, eye radius, feet, wing and tail palette.
DETAIL={
 'little-egret':(.47,.056,.045,.029,'bccca2','ecebe0','c1c1b4','bcbbaa','33352b','b7af50'),
 'night-heron':(.37,.087,.075,.047,'aa3928','9ba8ae','626e7d','3c4957','a79c69','ac986e'),
 'mandarin':(.272,.117,.053,.041,'5b3929','75604c','383f43','413731','b1764c','aa7347'),
 'kingfisher':(.405,.072,.065,.037,'322d25','31697c','1d475c','155e76','b1543e','ba593e'),
 'light-vented-bulbul':(.175,.049,.046,.033,'362e29','77805c','504e3d','565947','574d44','584d43')}

def plumage(sp,kind,t,a):
    p=sp.at(t,a);x,y,z=p[...,0],p[...,1],p[...,2]
    fleck=field(t,a);back=.5+.5*np.cos(a)
    if kind=='little-egret':
        co=mix('cdcabc','faf8ea',.45*back+.42*fleck+.1)
        return mix(co,'eee8d4',.30*smstep((t-.49)*12))
    if kind=='night-heron':
        co=mix('bdbcb0','f1ebd9',fleck*.50+.15)
        co=mix(co,mix('2d3c3c','46535a',fleck),smstep((back-.82)*13)*smstep((.53-t)*19))
        cap=smstep((z-1.128-.12*(x-.52))*44)*smstep((t-.62)*16)
        return mix(co,mix('253434','465151',fleck),cap)
    if kind=='mandarin':
        co=mix('d9c8a2','f0e6ca',fleck)
        co=mix(co,mix('8b633c','b98b59',fleck+.17*np.cos(142*t+24*a)),smstep((back-.24)*6))
        co=mix(co,'563846',band(t,.39,.66,.05)*smstep((.77-back)*10))
        bars=band(t,.375,.393,.005)+band(t,.412,.429,.005)
        co=mix(co,'f5eada',bars*band(back,.25,.68,.045))
        head=smstep((t-.62)*19)
        face=mix('965831','ba7040',fleck)
        face=mix(face,'40695e',smstep((z-.972)*23))
        stripe=band(z,.916+.16*(.51-x),1.026+.14*(.51-x),.018)
        face=mix(face,'f6e8cf',stripe)
        return mix(co,face,head)
    if kind=='kingfisher':
        co=mix('af6239','d58945',fleck)
        co=mix(co,mix('175775','2e91ac',fleck),smstep((back-.61)*10))
        co=mix(co,'66c8cc',smstep((back-.94)*32)*band(t,.04,.57,.035))
        co=mix(co,'ece3c8',band(t,.50,.70,.047)*smstep((.54-back)*8))
        crown=smstep((z-1.025)*27)*smstep((t-.55)*15)
        spots=smstep((np.cos(91*t+3*np.sin(a*9))*.65+.35*np.cos(33*a)-.34)*3.8)
        co=mix(co,mix('174e63','57adbb',spots),crown)
        return mix(co,'f4ead1',band(x,.17,.25,.022)*band(z,.91,.986,.019)*smstep((t-.60)*20))
    co=mix('d1cabb','ece8d8',fleck*.78)
    co=mix(co,mix('71765c','989d73',fleck),smstep((back-.50)*8))
    mask=smstep((t-.565)*19)
    face=mix('33372e','4a4b3c',fleck)
    white=smstep((z-.975+.15*(.28-x))*44)*smstep((.352-x)*28)
    face=mix(face,'e9e7d6',white)
    face=mix(face,'ede9d9',smstep((.937-z)*32)*smstep((x-.31)*24))
    return mix(co,face,mask)

def bill(m,kind,c,L,w,h):
    m.group='Maxilla, mandible and nares'
    duck=kind=='mandarin';c=np.array(c);curve_tip=-.045 if duck else (-.037 if kind=='night-heron' else -.012)
    u=np.linspace(0,1,55)[:,None];a=np.linspace(0,TAU,59)[None,:]
    breadth=np.interp(u,[0,.17,.59,.83,.96,1],[.76,1,.94,1,.64,.02] if duck else [1,.83,.47,.25,.074,.008])
    depth=(1-u)**(.46 if duck else .76)+.001
    for upper in [True,False]:
        g=np.sin(a);zbase=c[2]+curve_tip*u**1.6
        z=zbase+(.007 if upper else -.004)*depth+(h*(.90 if upper else .62))*depth*(np.maximum(0,g) if upper else np.minimum(0,g))
        p=xyz(c[0]+L*u,c[1]+w*breadth*np.cos(a),z)
        pigment=mix('93473e' if duck else '2b3030','e28b71' if duck else '56574b',.22+.39*u+.12*g)
        if duck:pigment=mix(pigment,'d8b294',smstep((u-.85)*9)*.76)
        m.grid(p,pigment,'bill',True,flip=True)
    for s in [-1,1]:
        m.ell(c+[L*(.24 if duck else .16),s*w*(.78 if duck else .82),h*.33],[L*.044,w*.13,h*.15],'34342e','bill',10,23)

def folded(m,sp,kind):
    palette=DETAIL[kind];m.group='Overlapping flight feathers and wing coverts'
    for s in [-1,1]:
        for layer,(count,first,last,end,wd,lift) in enumerate([(12,.29,.44,-.10,.053,.0),(13,.31,.49,.045,.047,.011),(13,.34,.52,.155,.044,.019)]):
            for j in range(count):
                f=j/(count-1);theta=s*(.38+1.60*f);t=first+(last-first)*np.sin(np.pi*f)
                target=end+.124*f
                u=np.linspace(0,1,29)[:,None];v=np.linspace(-1,1,15)[None,:]
                span=t+(target-t)*u
                angle=theta+(s*(.59+1.33*f)-theta)*u
                vane=np.maximum(.0001,np.sin(np.pi*u**.85))**.67
                angle=angle+v*wd*vane/(.19+.08*f)
                height=(.007+lift*.55)*(.18+.82*np.sin(np.pi*u))+.005*vane*(1-v*v)
                surface=sp.at(np.maximum(.018,span),angle,height)
                surface[...,0]+=.92*np.minimum(0,span-.018)
                surface[...,2]-=.21*np.maximum(0,.018-span)
                base=palette[6] if layer==0 else palette[5]
                edge=mix(palette[5],'d6d4b5',.16) if layer else palette[5]
                tone=mix(base,edge,.25+.33*np.abs(v)+.09*np.cos(89*u+13*np.abs(v)))
                if kind=='kingfisher' and layer>0:
                    mark=np.exp(-(((u-.76)/.096)**2+((v+.11)/.31)**2)**2)
                    tone=mix(tone,'8fc2cc',.84*mark)
                m.grid(surface,tone,'feather')
    m.group='Layered rectrices'
    length={'little-egret':.14,'night-heron':.16,'mandarin':.23,'kingfisher':.14,'light-vented-bulbul':.57}[kind]
    for j in range(11):
        f=(j-5)/5;root=sp.at(.14,abs(f)*.65*np.sign(f),.005)
        tip=sp.at(.02,0)+[-length*(1-.17*abs(f)),.125*f,-.045-.095*abs(f)]
        leaf(m,root,tip,unit([.06*f,1,.24*f]),.041,palette[7],palette[5],bow=(0,0,.025))

def avian_feet(m,kind):
    m.group='Tarsi, scutes, toes and unguals'
    duck=kind=='mandarin';wader=kind in ('little-egret','night-heron')
    for s in [-1,1]:
        hipz={'little-egret':.95,'night-heron':.59,'mandarin':.28,'kingfisher':.54,'light-vented-bulbul':.46}[kind]
        stride=(.14*s if wader else -.01*s)
        hip=np.array([-.15,.13*s,hipz])
        heel=hip+[(-.21 if wader else -.10),.023*s,-hipz*(.50 if wader else .45)]
        foot=np.array([-.16+stride+(0 if wader else .07),s*(.152 if wader else .129),.055 if not duck else .079])
        rad=.023 if wader else .019
        m.tube([hip,hip+[-.05,.003*s,-.09],heel,heel*.63+foot*.37,foot],[rad*1.65,rad*1.22,rad*1.32,rad*.78,rad*.88],DETAIL[kind][8],'scale',13,35)
        for j in range(11):
            t=(j+1)/13;q=heel*(1-t)+foot*t
            m.ell(q,[rad*(.88+.10*t),rad*.90,rad*.40],mix(DETAIL[kind][8],'897c61',.24),'scale',6,12)
        toe_len=.24 if wader else (.20 if duck else .108)
        tips=[]
        for j,ang in enumerate([-.64,.00,.65,2.97]):
            d=np.array([np.cos(ang),s*np.sin(ang),0]);L=toe_len*(1 if j==1 else (.60 if j==3 else .81))
            tip=foot+d*L+[0,0,-.047];tips.append(tip)
            m.tube([foot,foot+.32*L*d+[0,0,-.012],foot+.70*L*d+[0,0,-.024],tip],
                   [rad*.72,rad*.55,rad*.44,rad*.24],DETAIL[kind][9],'scale',10,13)
            m.tube([tip,tip+d*.017+[0,0,-.002],tip+d*.023+[0,0,-.009]],[rad*.30,rad*.19,.0005],'5c5546','bill',7,6)
        if duck:
            for j in range(2):
                u=np.linspace(.02,.99,19)[:,None];v=np.linspace(0,1,13)[None,:]
                p=foot+u[...,None]*((1-v[...,None])*(tips[j]-foot)+v[...,None]*(tips[j+1]-foot))
                p[...,0]-=.038*u*u*np.sin(np.pi*v);m.grid(p,'b9794c','skin')

def build_bird(m,kind):
    sp=Spine(SKELETONS[kind]);m.group='Continuous breast, neck, skull and plumage'
    t=np.linspace(0,1,393)[:,None];a=np.linspace(0,TAU,301)[None,:]
    # Pigment and low surface relief follow overlapping scalloped contour feathers.
    # The face remains paler than the throat and the eye socket lies outside this relief.
    phase=TAU*36*t+.95*np.cos(39*a+11*t)+.63*np.sin(18*a-5*t)
    cover=np.maximum(0.,np.cos(phase))**4
    groove=.5+.5*np.cos(87*a+4.1*np.sin(phase))
    p=sp.at(t,a,.0017*cover+.0006*groove)
    pigment=plumage(sp,kind,t,a)
    pigment=mix(pigment,'786e59',.043*cover+.026*groove)
    m.grid(p,pigment,'feather',True,(3,2))
    folded(m,sp,kind);avian_feet(m,kind)
    length,w,h,r,iris,*_=DETAIL[kind];mouth=np.array(SKELETONS[kind][-1][:2]);mouth=np.array([mouth[0]-.103,0,mouth[1]-.009])
    length+=.048
    bill(m,kind,mouth,length,w,h)
    m.group='Eyes, orbital skin and ear coverts'
    for s in [-1,1]:
        center=sp.at(.852,s*1.33,.0015)
        skin='90a16c' if kind=='little-egret' else ('a6a48b' if kind=='night-heron' else '564c3f')
        scale=.76 if kind in ('kingfisher','night-heron') else .83
        r0=r*scale
        c=center+[0,-s*r0*.18,0]
        eye(m,c,s,r0,iris)
        for top in [True,False]:
            phi=np.linspace(-.09,np.pi+.09,28) if top else np.linspace(np.pi-.06,TAU+.06,26)
            lid=xyz(c[0]+r0*.91*np.cos(phi),c[1]+s*r0*(.45+.16*np.sin(phi)**2),
                    c[2]+r0*(.69 if top else .66)*np.sin(phi))
            m.tube(lid,np.maximum(.045,.085+.065*np.abs(np.sin(phi)))*r0,
                   mix(skin,'5a5446',.5 if top else .32),'skin',8,len(phi))
    if kind in ('little-egret','night-heron'):
        m.group='Nuchal plumes and elongated scapulars'
        for j in range(3 if kind=='night-heron' else 2):
            p=sp.at(.75,.21*(j-1),.002)
            target=p+[-.43-.05*j,(j-1)*.032,-.19-.023*j]
            leaf(m,p,target,unit([0,1.,.08]),.010,'c7c6b8','f9f5e7',bow=(0,0,.070))
        if kind=='little-egret':
            for j in range(27):
                s=(-1)**j;root=sp.at(.36,s*(.22+.62*(j%13)/12),.018)
                target=root+[-.55-.10*np.sin(j),s*.108,-.110]
                leaf(m,root,target,unit([0,1.,.1]),.006,'c0c0b4','fcf9e9',bow=(0,0,.04),shaft=False)
    elif kind=='mandarin':
        m.group='Raised orange tertial sails, facial ruff and crest'
        for s in [-1,1]:
            # A curved rachis and two asymmetric vanes form each flattened sail.
            u=np.linspace(.001,1,73)[:,None];v=np.linspace(-1,1,51)[None,:]
            span=(.008+.167*np.sin(np.pi*u**1.38)**.70)
            x=-.18-.39*u+span*v*(.84+.23*np.sign(v))
            z=.59+.413*u+.071*np.sin(np.pi*u)-.061*v*span/.16
            y=s*(.255+.047*np.sin(np.pi*u)+.030*u+.026*v*u+.018*(1-v*v))
            radial=64*u+6.5*abs(v)+.75*np.sin(5*u)
            tone=mix('975426','d99756',.42+.14*v+.19*np.cos(radial)+.08*np.cos(radial*3))
            upper=smstep((u-.85)*8)
            tone=mix(tone,'795035',upper*smstep((-v-.28)*4)*.86)
            edge=smstep((abs(v)-.93)*16)*(.32+.52*upper)
            surf=xyz(x,y,z);m.grid(surf,mix(tone,'e9bf82',edge),'feather')
            quill=surf[:,25].copy();quill[:,1]+=s*.002
            m.tube(quill,np.linspace(.0063,.0011,len(quill)),'d09b67','feather',8,len(quill))
            for j in range(17):
                f=j/16;root=sp.at(.82-.155*f,s*(1.42+.72*f),.001)
                leaf(m,root,root+[-.145+.043*f,.011*s,-.078-.027*f],unit([-.27,0.,.96]),.0095,'995631','de985b',bow=(0,s*.007,.003))
            for j in range(7):
                p=sp.at(.78,s*(.22+.13*j),-.010)
                leaf(m,p,p+[-.21,s*.017,-.097-.004*j],unit([0.,s*.81,-.59]),.025,'314f48','566c52',bow=(0,0,.001))
