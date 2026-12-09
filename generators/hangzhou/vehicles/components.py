"""Machined parts, wheel assemblies, controls and textile trim."""
from geometry import *
S=(-1,1)
def disc(m,name,mat,at,r,depth,axis='y',n=48):
    v={'x':(1,0,0),'y':(0,1,0),'z':(0,0,1)}[axis]
    m.tube(name,mat,[add(at,mul(v,-depth/2)),add(at,mul(v,depth/2))],r,n)
def ringpart(m,name,mat,at,r,thick,axis='y',n=64):
    profile=[(thick*math.sin(t),r+thick*math.cos(t)) for t in ring(10)+[TAU]]
    # Start at outer crown and head towards positive offset.
    m.revol(name,mat,at,profile,axis,n)
def bolt(m,at,r=.012,axis='y',mat='alloy'):disc(m,'Hex fasteners',mat,at,r,r*.85,axis,6)
def rod(m,a,b,r,mat='iron',name='Linkage'):m.tube(name,mat,[a,b],r)
def pipe(m,name,mat,pts,r,steps=6):m.tube(name,mat,pts,r,14,steps)
def frame(m,pts,r,mat='teal'):pipe(m,'Welded frame',mat,pts,r)
def fastrow(m,a,b,count,r=.008,axis='y'):
    for i in range(count):bolt(m,lerp(a,b,i/max(count-1,1)),r,axis)
def wheel(m,x,y,r,w,style='steel',rim='alloy'):
    c=(x,y,r)
    skinny=style in ('cycle','wire')
    bead=r-(w*.86 if skinny else r*.31)
    # Tire profile is a continuous sidewall and crown, with separate bead wires.
    prof=[(-.32*w,bead),(-.48*w,bead+.17*(r-bead)),(-.50*w,bead+.56*(r-bead)),(-.40*w,bead+.85*(r-bead)),(-.24*w,r-.004),(0,r),(.24*w,r-.004),(.4*w,bead+.85*(r-bead)),(.5*w,bead+.56*(r-bead)),(.48*w,bead+.17*(r-bead)),(.32*w,bead)]
    m.revol('Inner sidewall','sidewall',c,prof[:4],segments=88)
    m.revol('Road contact crown','tire',c,prof[3:8],segments=88)
    m.revol('Outer sidewall','sidewall',c,prof[7:],segments=88)
    for side in S:
        ringpart(m,'Raised sidewall lettering band','edge',(x,y+side*.486*w,r),bead+.28*(r-bead),min(.0028,w*.035))
        ringpart(m,'Rolled rim flange',rim,(x,y+side*w*.35,r),bead,.006 if skinny else .011)
    m.revol('Rim barrel',rim,c,[(-.35*w,bead),(-.33*w,bead*.95),(-.24*w,bead*.91),(.24*w,bead*.91),(.33*w,bead*.95),(.35*w,bead)])
    hub=r*(.12 if skinny else .22)
    disc(m,'Hub shell','iron',c,hub,w*.94,n=40)
    if style in ('cycle','wire','vintage'):
        count=32 if style=='cycle' else 40
        for i,a in enumerate(ring(count)):
            side=1 if i%2 else -1
            h=a+side*(.74 if skinny else .55)
            start=(x+hub*math.cos(h),y+side*w*.40,r+hub*math.sin(h))
            end=(x+bead*.95*math.cos(a),y+side*w*.095,r+bead*.95*math.sin(a))
            rod(m,start,end,.0022 if style=='cycle' else .004,'bright','Cross-laced spokes')
            rod(m,lerp(start,end,.93),end,.0038 if style=='cycle' else .006,'alloy','Spoke nipples')
    else:
        for side in S:
            dish=(x,y+side*w*.30,r)
            for a in ring(7 if style=='alloy' else 8):
                p=(x+math.cos(a)*hub*.60,y+side*w*.41,r+math.sin(a)*hub*.60)
                q=(x+math.cos(a+.20)*bead*.96,y+side*w*.29,r+math.sin(a+.20)*bead*.96)
                rod(m,p,q,r*(.052 if style=='alloy' else .063),rim,'Cast wheel webs')
            disc(m,'Pressed centre',rim,dish,hub*1.33,w*.19)
            for a in ring(5):
                bolt(m,(x+hub*.89*math.cos(a),y+side*w*.415,r+hub*.89*math.sin(a)),r*.034)
    if style in ('cycle','wire','alloy'):
        sy=y-w*.36;rr=r*(.31 if style=='cycle' else .56)
        m.revol('Ventilated brake track','alloy',(x,sy,r),[(-.002,rr*.80),(-.003,rr),(.003,rr),(.003,rr*.80)],segments=72)
        for a in ring(6):
            rod(m,(x+hub*.65*math.cos(a),sy,r+hub*.65*math.sin(a)),(x+rr*.88*math.cos(a+.33),sy,r+rr*.88*math.sin(a+.33)),rr*.043,'iron','Rotor spider')
        m.box('Brake caliper','iron',(x-rr*.84,sy,r+rr*.39),(rr*.25,.02+rr*.17,rr*.42),.009,-.45)
    if not skinny or style=='wire':
        # Independent trapezoidal tread blocks follow the tire circumference.
        coarse=style=='field';count=25 if coarse else 58
        for a in ring(count):
            for side in S:
                coords=[];arc=TAU/count
                for lift in (0,.021 if coarse else .0028):
                    for lat,phase in [(.035,-.26),(.40,.06),(.39,.34),(.04,.11)]:
                        u=a+phase*arc*side
                        if lat <= .24:
                            base=r-.004*lat/.24
                        else:
                            base=(r-.004)+(bead+.85*(r-bead)-(r-.004))*(lat-.24)/.16
                        radius=base-.0006+lift
                        coords.append((x+radius*math.cos(u),y+w*lat*side,r+radius*math.sin(u)))
                fs=[(4,5,6),(4,6,7),(0,1,5),(0,5,4),(1,2,6),(1,6,5),(2,3,7),(2,7,6),(3,0,4),(3,4,7)]
                # Orient each face outwards around this individual tread lug.
                center=tuple(sum(pt[k] for pt in coords)/8 for k in range(3));ps=[];tri=[]
                for aa,bb,cc in fs:
                    v=[coords[q] for q in (aa,bb,cc)]
                    if dot(cross(sub(v[1],v[0]),sub(v[2],v[0])),sub(v[0],center))<0:v.reverse()
                    idx=len(ps);ps.extend(v);tri.append((idx,idx+1,idx+2))
                m.mesh('Moulded tread blocks','tread',ps,tri)
    for side in S:
        # The valve passes through the rim between adjacent spokes.
        a=2.38;radial=(math.cos(a),0,math.sin(a));base=add((x,y+side*w*.23,r),mul(radial,bead*.955))
        end=add(base,mul(radial,-min(.027,bead*.12)))
        rod(m,base,end,min(.0038,.036*w),'black','Valve stem')
        disc(m,'Hub washer',(rim if style=='field' else 'iron'),(x,y+side*w*.496,r),hub*.57,max(.004,w*.036))
    for side in S:disc(m,'Axle nut','alloy',(x,y+side*w*.52,r),hub*.41,max(.008,w*.11),n=8)
def axle(m,x,r,track):rod(m,(x,-track/2,r),(x,track/2,r),r*.145,'iron','Axle beam')
def fender(m,x,y,r,w,mat='cream',a0=.17,a1=2.95):
    R=r+max(.018,r*.066);pr=[(-w*.56,R-.021),(-w*.58,R-.003),(-w*.49,R+.011),(0,R+.024),(w*.49,R+.011),(w*.58,R-.003),(w*.56,R-.021)]
    m.revol('Pressed mudguard',mat,(x,y,r),pr,segments=52,start=a0,end=a1)
def spring(m,a,b,r,turns=7):
    rod(m,a,b,r*.43,'bright','Damper piston');vec=sub(b,a);ax=unit(vec);u=unit(cross(ax,(0,1,0)));v=cross(ax,u)
    path=[add(lerp(a,b,i/(turns*12)),add(mul(u,r*math.cos(i*TAU/12)),mul(v,r*math.sin(i*TAU/12)))) for i in range(turns*12+1)]
    m.tube('Coil spring','iron',path,r*.20,8)
def lamp(m,x,y,z,r,mat='bright'):
    m.revol('Headlamp casting',mat,(x,y,z),[(-r*.92,r*.19),(-r*.78,r*.55),(-r*.48,r*.87),(-r*.12,r),(0,r*.97)],'x')
    disc(m,'Lamp backing','iron',(x+.001,y,z),r*.925,.005,'x')
    m.revol('Parabolic reflector','alloy',(x,y,z),[(.003,r*.02),(.010,r*.47),(.02,r*.80),(.024,r*.94)],'x')
    disc(m,'Optical lens','lens',(x+.023,y,z),r*.90,.005,'x')
    ringpart(m,'Chromed retaining ring','bright',(x+.028,y,z),r*.94,r*.040,'x')
    for j in range(-5,6):
        delta=r*j/6;v=math.sqrt(max(0,(r*.85)**2-delta**2))
        if v>.01:rod(m,(x+.027,y+delta,z-v),(x+.027,y+delta,z+v),r*.008,'alloy','Lens flutes')
def bar(m,x,z,width,forward=.04):
    path=[(x-forward,-width/2,z+.015),(x,-width*.34,z),(x-.02,-.1,z-.045),(x-.02,.1,z-.045),(x,width*.34,z),(x-forward,width/2,z+.015)]
    pipe(m,'Bent handlebar','bright',path,.011)
    for s in S:
        a=(x-forward,s*width*.5,z+.015);b=(x,s*width*.34,z)
        rod(m,a,b,.018,'edge','Grip sleeve')
        for i in range(7):disc(m,'Grip ribs','black',lerp(a,b,i/7),.019,.0024,n=16)
        pipe(m,'Brake levers','alloy',[(x,s*width*.33,z),(x+.035,s*width*.36,z-.006),(x+.037,s*width*.48,z-.012)],.005)
def saddle(m,x,z,w=.15,mat='leather'):
    m.loft('Sewn saddle',mat,[(x-.13,0,z,.55*w,.016),(x-.09,0,z+.013,w,.032),(x-.015,0,z,w*.90,.031),(x+.09,0,z-.005,w*.34,.026),(x+.17,0,z,w*.19,.014)],.80)
    for s in S:pipe(m,'Saddle rails','bright',[(x-.092,.065*s,z-.022),(x-.07,.045*s,z-.065),(x+.07,.025*s,z-.065),(x+.12,.021*s,z-.02)],.005)
def upholstery_edge(m,name,mat,center,half_a,half_b,angle,vertical=False):
    # A rounded rectangle traces the upholstery welt where the sewn panels meet.
    coords=[]
    co,si=math.cos(angle),math.sin(angle)
    for a in ring(88)+[TAU]:
        u=half_a*spow(math.cos(a),.28);v=half_b*spow(math.sin(a),.28)
        dx,dy,dz=(.050,v,u) if vertical else (u,v,.036)
        coords.append(add(center,(co*dx+si*dz,dy,-si*dx+co*dz)))
    m.tube(name,mat,coords,.0036,8)

def seat(m,x,y,z,w=.46,mat='seat'):
    m.box('Cushion frame','black',(x,y,z-.025),(.41,w+.02,.07),.038)
    m.box('Cushion',mat,(x,y,z+.017),(.435,w,.12),.056,-.04)
    m.box('Seat back',mat,(x-.195,y,z+.249),(.106,w,.46),.052,-.15)
    for s in S:
        pipe(m,'Seat piping','stitch',[(x-.188,y+s*w*.46,z+.058),(x-.08,y+s*w*.47,z+.077),(x+.16,y+s*w*.45,z+.060)],.0029)
    welt='leather' if mat=='leather' else 'edge'
    upholstery_edge(m,'Boxed seat cushion welt',welt,(x,y,z+.017),.210,w*.487,-.04)
    upholstery_edge(m,'Bound backrest perimeter',welt,(x-.195,y,z+.249),.209,w*.467,-.15,True)
    for i in range(1,7):
        yy=y+w*(i/7-.5);rod(m,(x-.126,yy,z+.080),(x+.15,yy,z+.068),.002,'edge','Cushion channels')
def gauge(m,x,y,z,r=.046):
    disc(m,'Instrument bezel','bright',(x,y,z),r,.026,'z');disc(m,'Instrument dial','dial',(x,y,z+.014),r*.90,.003,'z')
    for i in range(11):
        t=TAU*(.12+i*.072);v=(math.cos(t),math.sin(t),0)
        rod(m,add((x,y,z+.017),mul(v,r*.70)),add((x,y,z+.017),mul(v,r*.83)),r*.025,'ink','Dial index')
    rod(m,(x,y,z+.019),(x+r*.46,y-r*.47,z+.019),r*.032,'amber','Dial needle')
def steering(m,x,y,z,r=.155):
    rod(m,(x+.24,y,z-.28),(x,y,z),.025,'iron','Steering column')
    axis=unit((-.7,0,.72));u=(0,1,0);v=cross(axis,u);c=(x,y,z)
    path=[add(c,add(mul(u,r*math.cos(a)),mul(v,r*math.sin(a)))) for a in ring(48)+[TAU]]
    m.tube('Steering rim','leather',path,.013,12)
    for a in [0,math.pi,1.5*math.pi]:rod(m,c,add(c,add(mul(u,r*math.cos(a)),mul(v,r*math.sin(a)))),.009,'alloy','Steering spokes')
