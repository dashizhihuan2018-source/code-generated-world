"""Original canal, garden and craft props. Local references are in catalogue.py."""
from math import sin,cos,pi
from geometry import box,mesh,lathe,rail,rod,bend,tube,torus,plate,bolt,label
from form import braided
import random

def cargo_scale():
    for x in [-.52,.52]:
        box('Cross shoe','teak',(x,0,.032),(.094,.40,.064),.008)
        for y in [-.165,.165]:rail('Braced trestle','pine',(x,y,.055),(x,0,1.105),.045,.050)
        box('Tie below truss','teak',(x,0,.23),(.064,.30,.048),.004)
    box('Trestle lintel','teak',(0,0,1.105),(1.15,.078,.083),.008)
    for x in [-.52,.52]:
        for y in [-.046,.046]:bolt((x,y,1.106),.009,(0,1 if y>0 else -1,0))
    rod('Tapered balance beam','teak',(-.46,-.01,.829),(.48,-.01,.811),.017,.010)
    for i in range(44):
        x=-.024+i*.010
        rod('Inlaid scale star','brass',(x,-.023,.822-.019*x),(x,-.025,.822-.019*x),.0024 if i%5 else .0036,segments=10)
    for x in [-.46,.47]:rod('Brass end ferrule','brass',(x-.012,-.01,.82-.019*x),(x+.011,-.01,.82-.019*x),.017 if x<0 else .011)
    x=-.102
    torus('Beam suspension shackle','iron',(x,-.01,.825),.024,.004,'X')
    for dx in [-.014,.014]:
        tube('Balance suspension cord','rope',[(x+dx,0,1.126),(x+dx*1.4,-.032,1.08),(x+dx*.22,-.01,.849)],.0034)
    x=-.376;z=.823
    torus('Pan link','brass',(x,-.01,z),.023,.004,'X')
    for i in range(3):
        a=i*2*pi/3+.22
        px=x+.145*cos(a);py=.145*sin(a)
        tube('Three point pan cord','rope',[(x,-.01,.805),((x+px)/2,(py-.01)/2,.637),(px,py,.475)],.0028)
        torus('Pan eyelet','brass',(px,py,.476),.006,.002,'Y',20)
    lathe('Weighing pan','brass',(x,0,.422),[(0,0),(.052,.002),(.105,.020),(.151,.048),(.153,.054),(.15,.057),(.104,.025),(.05,.008),(0,.006)],72)
    x=.26
    torus('Poise sliding ring','iron',(x,-.01,.816),.021,.003,'X')
    rod('Poise tether','rope',(x,-.01,.797),(x,-.01,.704),.0037)
    lathe('Cast pear poise','iron',(x,-.01,.565),[(0,0),(.045,0),(.052,.015),(.047,.071),(.027,.107),(.013,.117),(.01,.134),(0,.136)],48)
    torus('Poise brass collar','brass',(x,-.01,.674),.018,.003,segments=32)

def mooring_ring():
    rnd=random.Random(36)
    outline=[(-.49,-.208),(-.456,-.258),(.423,-.267),(.484,-.207),(.49,.193),(.421,.25),(-.426,.254),(-.494,.194)]
    v=[];f=[];n=len(outline)
    for z,scale in [(0,.97),(.012,1),(.235,1),(.259,.971)]:
        for x,y in outline:v.append((x*scale,y*scale,z+rnd.uniform(-.004,.004) if z else 0))
    for j in range(3):
        for i in range(n):k=(i+1)%n;f.append((j*n+i,j*n+k,(j+1)*n+k,(j+1)*n+i))
    f+=[tuple(reversed(range(n))),tuple(range(3*n,4*n))];mesh('Chipped revetment capstone',v,f,'stone',bevel=.002)
    x=-.13
    bend('Embedded wrought staple','rust',[(x,-.049,.245),(x,-.049,.320),(x,-.034,.354),(x,.034,.354),(x,.049,.320),(x,.049,.245)],.012)
    for y in [-.049,.049]:
        lathe('Lead socket','iron',(x,y,.257),[(0,0),(.022,0),(.022,.004),(.014,.007),(0,.007)],32)
    # Ring stands on the stone, its upper quadrant passes through the eye opening.
    pts=[]
    for j in range(104):
        a=2*pi*j/104;pts.append((x+.084+.097*cos(a),.036*sin(a),.300+.038*sin(a)))
    tube('Hammered mooring ring','iron',pts,.012,True,16)
    pts=[]
    for j in range(501):
        t=j/500;a=t*2*pi*2.45;rr=.055+.087*t
        pts.append((.213+rr*cos(a),.015+rr*.87*sin(a),.267+.0015*cos(3*a)))
    braided('Coiled mooring line',pts,.008)
    for j in range(12):
        xx=-.37+.068*j
        tube('Hand dressed chisel mark','iron',[(xx,-.255,.148),(xx+.013,-.257,.163)],.00085,sides=5)

def water_staff():
    box('Square timber pile','teak',(0,0,.93),(.160,.155,1.86),.008)
    for z in [.085,.33,1.75]:box('Pile strap','iron',(0,0,z),(.171,.166,.031),.004)
    box('Pile cap','rust',(0,0,1.864),(.173,.166,.018),.004)
    for j in range(4):
        z=.155+j*.40
        box('Enamel gauge tile','white',(0,-.084,z+.198),(.137,.014,.395),.005)
        for i in range(4):
            zz=z+i*.10;color='red' if (i+j)%2==0 else 'navy'
            box('Decimetre upright',color,(-.050,-.093,zz+.050),(.008,.004,.086),.0008)
            for k in range(5):
                width=.045 if k in (0,2,4) else .024
                box('Staff subdivision',color,(-.051+width/2,-.094,zz+.01+k*.02),(width,.004,.0065),.0006)
            label(str((4*j+i)%10),(.036,-.094,zz+.049),.034,color)
        for dx in [-.056,.056]:
            for h in [.012,.382]:bolt((dx,-.093,z+h),.0035,(0,-1,0))
    box('Nameplate','brass',(0,-.086,1.816),(.140,.006,.042),.003)
    label('G C Q   /   m',(0,-.091,1.815),.019,'coal')

def garden_seat():
    # Two tapering capstones with recessed feet under the curved bench.
    def ycurve(x):return .19*(x/.87)**2-.08
    for x in [-.58,.58]:
        y=ycurve(x);v=[];f=[]
        for z,hw,hd in [(0,.13,.155),(.032,.149,.17),(.078,.120,.139),(.279,.106,.132),(.34,.139,.165)]:
            corner=.008
            outline=[(-hw+corner,-hd),(hw-corner,-hd),(hw,-hd+corner),(hw,hd-corner),
                     (hw-corner,hd),(-hw+corner,hd),(-hw,hd-corner),(-hw,-hd+corner)]
            v.extend((x+dx+.035*x*z,y+dy,z) for dx,dy in outline)
        for j in range(4):
            for i in range(8):
                k=(i+1)%8;f.append((j*8+i,j*8+k,j*8+k+8,j*8+i+8))
        f+=[tuple(reversed(range(8))),tuple(range(32,40))]
        mesh('Tooled flared stone corbel',v,f,'stone')
        box('Galvanized support saddle','iron',(x,y,.352),(.119,.416,.025),.006)
    for j in range(6):
        offset=(j-2.5)*.073
        v=[];f=[]
        for k in range(55):
            x=(k/54-.5)*1.74
            for dy,z in [(-.032,.365),(.032,.365),(.032,.413),(-.032,.413)]:v.append((x,ycurve(x)+offset+dy,z))
        for k in range(54):
            for i in range(4):
                a=4*k+i;b=4*k+(i+1)%4;f.append((a,b,b+4,a+4))
        f.extend([(3,2,1,0),(216,217,218,219)])
        mesh('Curved timber stave',v,f,'teak',bevel=.0045)
        for x in [-.58,.58]:
            rod('Recessed fixing plug','bamboo',(x,ycurve(x)+offset,.412),(x,ycurve(x)+offset,.414),.006,segments=16)

def paper_fan():
    # Black paper is folded and pinned to individually tapered bamboo sticks.
    z0=.026;count=18;radius=.298;opening=1.12
    def point(t,r,front=0):
        base=int(t);fraction=t-base
        pleat=(1-fraction)*(base%2)+fraction*((base+1)%2)
        a=-opening+2*opening*t/(count*2)
        return (r*sin(a),-.010-(r/radius)*.008*pleat+front,z0+r*cos(a))
    for j in range(count*2):
        v=[point(j,.14),point(j+1,.14),point(j+1,radius),point(j,radius)]
        ob=mesh('Folded lacquer paper',v,[(0,1,2,3)],'ink')
        m=ob.modifiers.new('Paper thickness','SOLIDIFY');m.thickness=.00045
        for r in [.154,.284,.289]:
            tube('Gold ruled margin','brass',[point(j,r,-.0008),point(j+1,r,-.0008)],.00055,sides=6)
        # A continuing hill contour folded with each facet.
        rr=lambda t:.208+.025*sin(t*.27)+.011*cos(t*.53)
        tube('Gilded hill contour','brass',[point(j+k/4,rr(j+k/4),-.00085) for k in range(5)],.00072,sides=6)
    for j in range(count+1):
        a=-opening+2*opening*j/count;w=.005 if j in (0,count) else .0024
        v=[]
        for r,width in [(0,.0055),(.025,.006),(.12,w),(.153,w),(.285,w*.5)]:
            for side in [-1,1]:v.append((r*sin(a)+side*width*cos(a),-.006+.00034*j*max(0,1-r/.17),z0+r*cos(a)-side*width*sin(a)))
        ob=mesh('Tapered bamboo splint',v,[(2*k,2*k+1,2*k+3,2*k+2) for k in range(4)],'teak' if j in (0,count) else 'bamboo')
        m=ob.modifiers.new('Splint thickness','SOLIDIFY');m.thickness=.00028
    rod('Fan rivet','brass',(0,-.017,z0),(0,.006,z0),.007,segments=32)
    box('Display plinth','teak',(0,.013,.009),(.135,.072,.018),.005)
    for x in [-.041,.041]:bend('Cradle pin','brass',[(x,.015,.014),(x,.013,.080),(x,-.009,.08)],.0028)
    tube('Tassel knot','cinnabar',[(.003,-.014,.025),(.038,-.030,.011),(.071,-.032,.005)],.0018)
    for i in range(17):
        t=(i-8)/8;tube('Silk tassel fringe','cinnabar',[(.068,-.032,.005),(.079,-.033+t*.002,.004),(.105+.004*cos(i),-.032+t*.009,.002)],.0009,sides=6)

def lotus_urn():
    lathe('Deep celadon water jar','clay',(0,0,0),[(0,0),(.142,0),(.151,.01),(.15,.035),(.17,.045),(.21,.10),(.25,.24),(.255,.325),(.249,.349),(.253,.361),(.264,.37),(.264,.38),(.258,.385),(.243,.382),(.240,.366),(.238,.29),(.199,.12),(.148,.056),(0,.05)],112)
    for z,r in [(.038,.151),(.344,.249),(.356,.25)]:torus('Thrown ridgeline','clay',(0,0,z),r,.0034)
    lathe('Water visible inside rim','water',(0,0,.333),[(0,0),(.240,0),(.240,.001),(0,.001)],84)
    rnd=random.Random(23)
    for j,(x,y,z,r) in enumerate([(-.16,.02,.65,.132),(.17,.08,.61,.112),(.02,.145,.77,.12),(-.07,-.13,.49,.113),(.17,-.105,.48,.089)]):
        bend('Leaf stalk','leaf',[(x*.27,y*.27,.333),(x*.60,y*.64,(z+.333)/2),(x,y,z)],.0045)
        phase=rnd.random()*pi
        def leaf_point(t,a):
            rad=r*t*(1+.055*cos(5*a+phase)+.035*sin(9*a))
            zz=z+.035*t**1.5+.012*t*t*sin(6*a+phase)+.015*t*cos(a+phase)
            return (x+rad*cos(a),y+rad*sin(a),zz)
        v=[(x,y,z)];f=[];seg=60
        for k in range(1,10):
            for i in range(seg):v.append(leaf_point(k/9,2*pi*i/seg))
        for i in range(seg):f.append((0,1+i,1+(i+1)%seg))
        for k in range(8):
            for i in range(seg):
                a=1+k*seg+i;b=1+k*seg+(i+1)%seg;f.append((a,a+seg,b+seg,b))
        ob=mesh('Radial lotus leaf',v,f,'leaf' if j%2 else 'sprout',True)
        m=ob.modifiers.new('Leaf thickness','SOLIDIFY');m.thickness=.0011
        for i in range(16):
            a=2*pi*i/16;pts=[leaf_point(k/10,a+.035*sin(k*pi/10)) for k in range(1,10)]
            tube('Radiating leaf vein','vein',[(xx,yy,zz+.0007) for xx,yy,zz in pts],.00063,sides=6)
    for bx,by,bz,closed in [(.075,-.052,.70,False),(-.105,.11,.78,True)]:
        bend('Flower stalk','leaf',[(bx*.6,by*.4,.333),(bx+.018,by,.54),(bx,by,bz)],.0045)
        for layer,count in enumerate([12,10,8] if not closed else [7,6]):
            for j in range(count):
                a=2*pi*(j+.42*layer)/count;v=[];f=[]
                for k in range(13):
                    t=k/12
                    for col in range(7):
                        h=(col-3)/3
                        width=(.0006+.020*sin(pi*t)**.72)*(1-.12*layer)
                        dr=.005+.006*layer+(.043-.009*layer)*t**1.4+.008*(1-h*h)*sin(pi*t)
                        dz=(.044+.01*layer)*t+.010*sin(pi*t)-.004*h*h*sin(pi*t)
                        if closed:dr=.002+.012*sin(pi*t)+.005*(1-t);width*=.62;dz=.06*t
                        v.append((bx+dr*cos(a)-h*width*sin(a),by+dr*sin(a)+h*width*cos(a),bz+dz))
                        if k and col:
                            q=7*k+col;f.append((q-8,q-1,q,q-7))
                ob=mesh('Overlapping lotus petal',v,f,'petal' if layer==0 or closed else 'pale',True)
                m=ob.modifiers.new('Petal skin','SOLIDIFY');m.thickness=.0006
        if not closed:
            lathe('Seed cup','yellow',(bx,by,bz+.015),[(0,0),(.008,0),(.012,.015),(.009,.017),(0,.017)],32)
