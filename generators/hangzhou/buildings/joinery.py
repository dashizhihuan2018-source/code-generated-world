"""Rain-shedding roofs, joinery, joinery screens, paving and workshop fittings."""
import math
from mesh import add,sub,mul,cross,unit
from details import plate,wall,door,arch,steps,panel

def rod(m,a,b,r,mat,n=10):
    m.tube(a,b,r,mat,n)

def box(m,x,y,z,w,d,h,mat,b=.009):plate(m,x,y,z,w,d,h,mat,b)

def course(m,w,d,z):
    box(m,0,0,z/2,w,d,z,'granite',.028)
    box(m,0,0,z-.045,w+.06,d+.06,.09,'bluestone')

def post(m,x,y,z,h,mat='ashwood',r=.115):
    m.tube((x,y,z),(x,y,z+.14),r*1.53,'granite',12)
    m.tube((x,y,z+.14),(x,y,z+.26),r*1.27,'granite',12,r*1.12)
    rod(m,(x,y,z+.26),(x,y,z+h),r,mat,16)
    box(m,x,y,z+h-.10,r*3.2,r*2.6,.16,mat)
    box(m,x,y,z+h+.025,r*4.4,r*3.2,.095,mat)

def lattice(m,x,y,z,w,h,wood='ashwood',paper=True):
    # Lower apron and geometric upper screen occupy distinct planes.
    if paper:box(m,x,y+.055,z+h/2,w,.045,h,'paper',0)
    for s in [-1,1]:box(m,x+s*(w/2-.033),y,z+h/2,.066,.103,h,wood)
    bot=h*.21
    for zz in [.045,bot,h-.045]:box(m,x,y-.012,z+zz,w,.094,.077,wood,.004)
    box(m,x,y+.005,z+bot/2,w-.12,.065,bot-.09,'pine')
    for s in [-1,1]:
        box(m,x+s*w*.22,y-.029,z+(h+bot)/2,.033,.042,h-bot-.08,wood,.002)
    for frac in [.27,.76]:
        zz=z+bot+(h-bot)*frac
        box(m,x,y-.030,zz,w-.09,.048,.035,wood,.003)
    # Interlocking hooked corners, sized in metres to read against the screen.
    for sx in [-1,1]:
        for sz in [-1,1]:
            px=x+sx*w*.37;py=z+bot+(h-bot)*(.14 if sz<0 else .87)
            box(m,px,y-.032,py,w*.15,.041,.026,wood,.002)
            box(m,px-sx*w*.075,y-.032,py+sz*.065,.026,.041,.15,wood,.002)

def gallery_rail(m,a,b,h=.85):
    dx,dy=b[0]-a[0],b[1]-a[1];L=math.hypot(dx,dy)
    with m.frame(a,math.atan2(dy,dx)):
        for z in [.18,.58,h]:box(m,L/2,0,z,L,.084,.072,'ashwood')
        for j in range(1,2*math.ceil(L/.64)):
            x=j*L/(2*math.ceil(L/.64))
            box(m,x,0,.37,.04,.053,.36,'pine',.003)
            if j%2:box(m,x,0,.72,.045,.055,.27,'ashwood',.003)

def gable_roof(m,w,d,z,rise):
    # Ridge parallel to local X. Barrel courses follow a shallow concave pitch.
    half=d/2
    def roofpt(x,side,t):
        corner=(abs(x)/(w/2))**7
        return (x,side*t*half,z+rise*(1-t)**1.43+corner*t*t*.14)
    nx=max(5,math.ceil(w/.286));ny=max(3,math.ceil(half/.63))
    for side in [-1,1]:
        for i in range(nx):
            a=-w/2+w*i/nx;b=-w/2+w*(i+1)/nx
            for j in range(ny):
                t=j/ny;u=(j+1)/ny
                pts=[roofpt(a,side,t),roofpt(b,side,t),roofpt(b,side,u),roofpt(a,side,u)]
                if side<0:pts.reverse()
                m.face(pts,'roofgrey',m.tint('slate'))
                # Individual pan tiles overlap across the fall, with a shallow exposed nose.
                for t_edge in [(j+.48)/ny,(j+.97)/ny]:
                    p0=roofpt(a+.037,side,t_edge);p1=roofpt(b-.033,side,t_edge)
                    p2=roofpt(b-.033,side,t_edge-.036);p3=roofpt(a+.037,side,t_edge-.036)
                    lip=[add(p,(0,0,offset)) for p,offset in zip([p0,p1,p2,p3],[.019,.019,.004,.004])]
                    m.face(lip if side<0 else lip[::-1],'roofgrey',m.tint('slate'))
                    m.face([p0,p1,lip[1],lip[0]] if side<0 else [p1,p0,lip[0],lip[1]],'ridge')
                # Each cap is a rolled half-round over the joint; collars catch the light.
                p=add(roofpt(a,side,t),(0,0,.032));q=add(roofpt(a,side,u),(0,0,.032))
                ridge_cap(m,p,q,.045)
                if j==ny-1:
                    rod(m,add(q,(0,-side*.035,0)),add(q,(0,side*.030,0)),.061,'ridge',10)
            p=roofpt(a,side,1);q=roofpt(b,side,1)
            m.beam(add(p,(0,0,-.053)),add(q,(0,0,-.053)),.105,.12,'ashwood')
        for i in range(-int(w/.45/2),int(w/.45/2)+1):
            x=i*.45;p=roofpt(x,side,.63);q=roofpt(x,side,1)
            m.beam(add(p,(0,0,-.12)),add(q,(0,0,-.12)),.077,.098,'pine')
        for x in [-w/2,w/2]:
            for j in range(ny):
                p=roofpt(x,side,j/ny);q=roofpt(x,side,(j+1)/ny)
                m.beam(add(p,(0,0,-.04)),add(q,(0,0,-.04)),.092,.142,'ridge')
    for j in range(math.ceil(w/.48)):
        a=-w/2+j*.48;b=min(a+.482,w/2)
        rod(m,(a,0,z+rise+.068),(b,0,z+rise+.068),.105,'ridge',10)

def ridge_cap(m,a,b,r):
    d=unit(sub(b,a));u=unit(cross(d,(0,0,1)));up=cross(u,d)
    rings=[[add(c,add(mul(u,r*math.cos(j*math.pi/4)),mul(up,r*math.sin(j*math.pi/4)))) for j in range(5)] for c in (a,b)]
    for j in range(4):m.face([rings[0][j],rings[1][j],rings[1][j+1],rings[0][j+1]],'ridge')
    # Close both ends of the molded ridge segment.
    for i,ring in enumerate(rings):m.face(ring if i==0 else ring[::-1],'ridge')

def pavilion_roof(m,n,r,z,rise,ang=0):
    # Radial sectors flare toward polygon corners. Independently modeled hip ridges.
    def pt(i,f,t):
        a=ang+math.tau*i/n;b=a+math.tau/n
        x=(math.cos(a)*(1-f)+math.cos(b)*f)*r*t
        y=(math.sin(a)*(1-f)+math.sin(b)*f)*r*t
        return (x,y,z+rise*(1-t)**1.52+.32*t**3*abs(2*f-1)**2)
    for i in range(n):
        cols=max(5,int(r*math.tau/n/.32))
        for j in range(cols):
            l=j/cols;rr=(j+1)/cols
            for k in range(4):
                u=.045+.955*k/4;v=.045+.955*(k+1)/4
                m.face([pt(i,l,v),pt(i,rr,v),pt(i,rr,u),pt(i,l,u)],'roofgrey',m.tint('slate'))
                if k:ridge_cap(m,add(pt(i,l,u),(0,0,.014)),add(pt(i,l,v),(0,0,.014)),.035)
            p=pt(i,l,1);q=pt(i,rr,1);m.beam(p,q,.105,.135,'ashwood')
        for k in range(5):
            p=pt(i,0,k/5);q=pt(i,0,(k+1)/5);rod(m,add(p,(0,0,.038)),add(q,(0,0,.038)),.082,'ridge',10)
        # Turned-up hip end and a short underside bracket.
        p=pt(i,0,1);a=ang+i*math.tau/n
        q=add(p,(.15*math.cos(a),.15*math.sin(a),.21));rod(m,p,q,.066,'ridge')
    m.tube((0,0,z+rise-.08),(0,0,z+rise+.16),.17,'ridge',14,.095)
    m.tube((0,0,z+rise+.16),(0,0,z+rise+.49),.095,'brass',12,.016)

def shell(m,w,d,h,z,front,material='chalk',gable=True):
    # front consists of a cut plaster skin, with independent recessed joinery.
    with m.frame((0,-d/2,z)):
        openings=[(x,b,a,c) for x,b,a,c,kind in front]
        wall(m,w,h,openings,material)
        for x,b,a,c,kind in front:
            if kind=='door':door(m,x,b,a,c,'ashwood')
            if kind=='paired':
                for hand in [-1,1]:
                    cx=x+hand*a/4
                    box(m,cx,.052,b+c/2,a/2-.012,.082,c-.025,'pine')
                    lattice(m,cx,-.025,b+c*.40,a/2-.035,c*.58,'ashwood')
                    for off in [-.28,.28]:
                        box(m,cx+a*off*.61,-.016,b+c*.21,.039,.069,c*.34,'ashwood')
                    for zz in [.09,.38]:box(m,cx,-.015,b+c*zz,a/2-.06,.073,.083,'ashwood')
                    px=x+hand*.09;pz=b+c*.42
                    box(m,px,-.029,pz,.079,.029,.146,'brass')
                    for j in range(12):
                        t=j*math.tau/12;u=(j+1)*math.tau/12
                        rod(m,(px+.051*math.cos(t),-.067,pz-.039+.059*math.sin(t)),(px+.051*math.cos(u),-.067,pz-.039+.059*math.sin(u)),.009,'brass',6)
            if kind=='screen':lattice(m,x,0,b,a,c)
    for side in [-1,1]:
        with m.frame((side*w/2,0,z),side*math.pi/2):
            a=min(d*.53,1.91);wall(m,d,h,[(0,.86,a,1.11)],material)
            lattice(m,0,-.018,.86,a,1.11)
    with m.frame((0,d/2,z),math.pi):
        a=w*.25;wall(m,w,h,[(0,.88,a,1.15)],material);lattice(m,0,-.01,.88,a,1.15)
    if not gable:return
    for side in [-1,1]:
        y=d/2;points=[(side*w/2,-y,z+h),(side*w/2,y,z+h),(side*w/2,0,z+h+d*.235)]
        m.face(points if side>0 else points[::-1],material)
def pot(m,x,y,z,r,mat='indigo'):
    for bot,top,ra,rb in [(0,.25,.54,.84),(.25,.92,.84,1),(.92,1.35,1,.60),(1.35,1.47,.60,.62)]:
        m.tube((x,y,z+bot*r),(x,y,z+top*r),ra*r,mat,20,rb*r)
def paving(m,w,d,z):
    nx=math.ceil(w/.98);ny=math.ceil(d/.53)
    for i in range(nx):
        for j in range(ny):
            box(m,-w/2+(i+.5)*w/nx,-d/2+(j+.5)*d/ny,z,w/nx-.014,d/ny-.011,.067,'granite',.006)
def sign(m,x,y,z,glyph):
    paths={'米':[[(-.29,.02),(.29,.02)],[(0,-.35),(0,.35)],[(-.22,.29),(-.10,.16)],[(.22,.29),(.10,.16)],[(0,.01),(-.28,-.27)],[(0,.01),(.28,-.27)]],
           '茶':[[(-.30,.21),(.30,.21)],[(-.14,.13),(-.14,.33)],[(.14,.13),(.14,.33)],[(-.28,-.02),(0,.14),(.28,-.02)],[(-.22,-.10),(.22,-.10)],[(0,-.04),(0,-.35)],[(-.07,-.13),(-.24,-.28)],[(.07,-.13),(.23,-.28)]]}
    box(m,x,y,z,.83,.074,.91,'ebony')
    for path in paths[glyph]:
        for a,b in zip(path,path[1:]):m.beam((x+a[0],y-.055,z+a[1]),(x+b[0],y-.055,z+b[1]),.038,.038,'brass',.002)
