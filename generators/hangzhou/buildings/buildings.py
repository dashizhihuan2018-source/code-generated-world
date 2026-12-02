"""Ten original architectural scenes, built in local metres. Front faces local -Y."""
from joinery import *

def beam(m,a,b,w=.13,h=.16,wood='ashwood'):
    m.beam(a,b,w,h,wood)
def hall(m):
    with m.frame(layer='Courtyard paving and rain channel'):
        course(m,9.14,7.60,.23);paving(m,9,7.40,.236)
        for side in [-1,1]:
            for j in range(10):
                box(m,side*2.21,-3.18+j*.42,.282,.24,.40,.053,'bluestone')
                for k in [-.06,.06]:box(m,side*2.21+k,-3.18+j*.42,.310,.018,.22,.008,'recess',0)
    with m.frame((0,2.20,.273),layer='Main ancestral hall'):
        shell(m,8.78,2.93,2.94,0,[(-2.69,.58,1.72,1.80,'screen'),(0,0,1.65,2.36,'paired'),(2.69,.58,1.72,1.80,'screen')])
        # A timber lintel sits above the paired doors; visible round bosses pin its ends.
        box(m,0,-1.54,2.56,2.19,.20,.19,'ashwood')
        for xx in [-.91,.91]:rod(m,(xx,-1.64,2.56),(xx,-1.69,2.56),.052,'pine')
        for x in [-3.91,-1.35,1.35,3.91]:
            for y in [-1.68,0,.97]:
                top=2.88 if y else 3.70;post(m,x,y,0,top,'ashwood',.113)
            for z in [2.27,2.78]:
                beam(m,(x,-1.75,z),(x,1.1,z),.13,.16)
                box(m,x,-1.80,z,.086,.11,.105,'pine')
        beam(m,(-4.45,-1.66,2.91),(4.45,-1.66,2.91),.19,.22)
        gable_roof(m,9.12,3.80,2.96,.98)
    for side in [-1,1]:
        with m.frame((side*3.36,-1.38,.27),-side*math.pi/2,layer='Facing courtyard wings'):
            shell(m,4.39,2.06,2.25,0,[(-1,.50,1.28,1.48,'screen'),(.84,0,1.02,2.02,'door')])
            gable_roof(m,4.64,2.52,2.26,.69)
    with m.frame(layer='Stone entry'):
        for x in [-2.26,2.26]:box(m,x,-3.52,.57,.40,.41,.6,'granite')
        steps(m,0,-3.78,.245,2.76,2)

def lake_pavilion(m):
    # Six posts on a projecting granite platform; an offset landing connects the bank.
    n=6;r=2.04;angle=0
    with m.frame(layer='Stone landing and lake piles'):
        for i in range(6):
            a=angle+i*math.tau/6;x=r*math.cos(a);y=r*math.sin(a)
            m.tube((x,y,0),(x,y,1.24),.22,'granite',12)
        for x in [-.69,.69]:
            for y in [-3,-4.82]:box(m,x,y,.61,.29,.33,1.22,'granite')
        m.tube((0,0,1.15),(0,0,1.34),2.53,'bluestone',6)
        m.tube((0,0,1.34),(0,0,1.43),2.57,'granite',6)
        for j in range(9):box(m,0,-2.31-j*.33,1.34,1.73,.322,.18,'granite')
        for s in [-1,1]:gallery_rail(m,(s*.79,-4.95,1.43),(s*.79,-2.11,1.43))
    with m.frame(layer='Lake pavilion posts and upturned eaves'):
        for i in range(n):
            a=angle+i*math.tau/n;b=a+math.tau/n
            p=(r*math.cos(a),r*math.sin(a),1.43);q=(r*math.cos(b),r*math.sin(b),1.43)
            post(m,*p,2.77,'lacquer',.118)
            beam(m,add(p,(0,0,2.65)),add(q,(0,0,2.65)),.18,.21,'lacquer')
            for aa,bb in [(p,q),(q,p)]:
                beam(m,add(aa,(0,0,2.12)),add(add(aa,mul(sub(bb,aa),.29)),(0,0,2.62)),.069,.115,'pine')
            if (p[1]+q[1])/2>-1.61:
                gallery_rail(m,p,q)
                c=mul(add(p,q),.5);span=math.dist(p,q)
                with m.frame(c,math.atan2(q[1]-p[1],q[0]-p[0])):
                    box(m,0,.13,.48,span-.25,.33,.094,'pine')
        pavilion_roof(m,6,3.03,4.28,1.48,angle)

def garden_walk(m):
    # L-shaped path with return corner. A small square apex covers the roof junction.
    for pos,ang,L in [((-2.29,0,0),0,4.59),((0,2.12,0),math.pi/2,4.25)]:
        with m.frame(pos,ang,layer='Covered poolside walks'):
            course(m,L,1.72,.26);paving(m,L,1.65,.266)
            for x in [-L/2,-L/6,L/6]:
                for y in [-.68,.68]:
                    post(m,x,y,.30,2.27,'ashwood',.083)
                if x<-L/4:
                    gallery_rail(m,(x,-.68,.30),(x+L/3,-.68,.30))
            for y in [-.68,.68]:beam(m,(-L/2,y,2.53),(L/2,y,2.53),.13,.16)
            gable_roof(m,L+.10,2.18,2.64,.55)
    with m.frame((0,0,0),layer='Junction pavilion'):
        course(m,2.05,2.05,.30)
        for x in [-.79,.79]:
            for y in [-.79,.79]:post(m,x,y,.3,2.87,'ashwood',.09)
        pavilion_roof(m,4,2.02,3.19,.96,math.pi/4)
    with m.frame((-2.36,.80,.29),layer='Pierced geometric garden screens'):
        width=4.54
        for j in range(3):
            cx=-1.48+j*1.48
            with m.frame((cx,0,0)):
                wall(m,1.48,2.18,[(0,.66,1.05,1.03)],'chalk',.17)
                # Octagonal pierced border with intersecting diagonals.
                r=.47;points=[(r*math.cos((k+.5)*math.tau/8),-.045,1.17+r*math.sin((k+.5)*math.tau/8)) for k in range(8)]
                for k in range(8):
                    beam(m,points[k],points[(k+1)%8],.063,.061,'greybrick')
                    if k%2==0:beam(m,points[k],points[(k+2)%8],.031,.041,'greybrick')
                box(m,0,-.022,.63,1.22,.23,.081,'bluestone')

def stone_bridge(m):
    with m.frame(layer='Three arch barrels and stone spandrels'):
        d=2.52
        spans=[(-4.57,1.17,.47), (0,2.27,.54),(4.57,1.17,.47)]
        def deck(x):return 1.86+1.62*math.cos(min(abs(x),6.4)*math.pi/12.8)**1.2
        for cx,r,z in spans:
            for side in [-1,1]:arch(m,cx,side*(d/2-.11),z,r,.24,.26,'bluestone',23)
            # True opening runs the width of the bridge, with a continuous intrados.
            for i in range(30):
                a=i*math.pi/30;b=(i+1)*math.pi/30
                points=[(cx+r*math.cos(t),y,z+r*math.sin(t)) for t,y in [(a,-d/2),(a,d/2),(b,d/2),(b,-d/2)]]
                m.face(points[::-1],'granite')
        def underside(x):
            for cx,r,z in spans:
                if abs(x-cx)<r+.20:return z+math.sqrt(max(0,(r+.20)**2-(x-cx)**2))
            return 0
        for i in range(150):
            x=-6.60+(i+.5)*13.20/150
            low=underside(x);hi=deck(x)
            if hi>low:box(m,x,0,(hi+low)/2,13.20/150+.001,d-.21,hi-low,'granite',0)
        # Split stones at the springing lines and clip each end to the arch and deck.
        limits=[cx+s*(r+.208) for cx,r,z in spans for s in [-1,1]]
        for k in range(15):
            lo=k*.255+.006;hi=lo+.244
            left=-6.60-(.29 if k%2 else 0)
            while left<6.60:
                a=max(-6.60,left)+.006;b=min(6.60,left+.59)-.006
                cuts=sorted([a,b]+[v for v in limits if a<v<b])
                for l,rr in zip(cuts,cuts[1:]):
                    if rr-l<.025:continue
                    for j in range(5):
                        x0=l+(rr-l)*j/5;x1=l+(rr-l)*(j+1)/5
                        z0=max(lo,underside(x0+.001));z1=max(lo,underside(x1-.001))
                        h0=min(hi,deck(x0));h1=min(hi,deck(x1))
                        if min(h0-z0,h1-z1)<.004:continue
                        for side in [-1,1]:
                            y=side*(d/2-.051)
                            pts=[(x0,y,z0),(x1,y,z1),(x1,y,h1),(x0,y,h0)]
                            m.face(pts if side<0 else pts[::-1],'granite',int(232+15*math.sin(7*left+3*k)))
                left+=.59
        for i in range(37):
            x=-6.6+(i+.5)*13.2/37;z=deck(x)
            box(m,x,0,z+.035,13.2/37+.009,2.68,.112,'granite',.008)
        for side in [-1,1]:
            y=side*1.23
            for i in range(13):
                x=-6.48+i*1.08;z=deck(x)+.08
                box(m,x,y,z+.29,.16,.19,.58,'bluestone')
                m.tube((x,y,z+.57),(x,y,z+.66),.128,'granite',8,.088)
                if i<12:
                    z2=deck(x+1.08)+.08
                    beam(m,(x,y,z+.53),(x+1.08,y,z2+.53),.122,.128,'granite')
                    beam(m,(x,y,z+.19),(x+1.08,y,z2+.19),.082,.087,'bluestone')
        for s in [-1,1]:
            for j in range(7):
                hi=1.89-(j+1)*.236
                box(m,s*(6.65+j*.29),0,hi/2,.30,2.69,hi,'granite')

def canal_godown(m):
    with m.frame(layer='Raised unloading dock'):
        course(m,9.22,5.85,.83)
        for i in range(12):box(m,-4.27+i*.78,-2.22,.872,.765,1.44,.082,'bluestone')
        steps(m,3.62,-2.95,.84,1.50,5)
        for x in [-3.90,.25]:
            m.tube((x,-2.69,.89),(x,-2.69,1.28),.116,'iron',14,.09)
            m.tube((x,-2.69,1.25),(x,-2.69,1.34),.139,'iron',16)
    with m.frame((0,.55,.85),layer='Canal warehouse and hoist'):
        shell(m,9.0,4.62,3.04,0,[(-2.50,0,2.40,2.64,'open'),(1.07,0,2.46,2.64,'open'),(3.54,1.2,.94,.9,'screen')],'greybrick')
        for cx in [-2.50,1.07]:
            for s in [-1,1]:
                with m.frame((cx+s*.60,-2.34,0)):
                    for j in range(8):box(m,-.51+j*.145,0,1.28,.140,.085,2.56,'pine',.004)
                    for z in [.20,2.37]:box(m,0,-.055,z,1.15,.093,.13,'ashwood')
                    beam(m,(-.51,-.056,.22),(.51,-.056,2.34),.074,.104,'ashwood')
                    for xx in [-.38,.38]:
                        box(m,xx,-.065,2.65,.052,.057,.22,'iron')
                        rod(m,(xx,-.043,2.76),(xx,-.13,2.76),.075,'iron',12)
            box(m,cx,-2.45,2.79,2.90,.076,.077,'iron')
        gable_roof(m,9.44,5.24,3.13,1.14)
        x=-3.91
        beam(m,(x,-2.55,1.42),(x,-2.55,3.27),.18,.19)
        beam(m,(x,-2.57,3.22),(x,-3.58,3.22),.18,.19)
        beam(m,(x,-2.57,2.35),(x,-3.48,3.19),.12,.15)
        rod(m,(x-.095,-3.44,3.04),(x+.095,-3.44,3.04),.127,'iron',18)
        for xx in [x-.094,x+.093]:rod(m,(xx,-3.44,3.04),(xx,-3.44,1.22),.013,'bamboo')
    with m.frame((-2.65,-2.18,.92),layer='Dock handcart'):
        box(m,0,0,.27,1.35,.68,.095,'pine')
        for y in [-.37,.37]:
            rod(m,(.1,y-.045,.21),(.1,y+.045,.21),.20,'iron',16)
            beam(m,(-.42,y,.26),(-1.12,y,.61),.04,.047,'ashwood')
        for x in [-.32,.25]:box(m,x,0,.51,.52,.48,.38,'bamboo')

def rice_shop(m):
    with m.frame(layer='River steps and counting house'):
        course(m,4.55,6.10,.75)
        steps(m,-.57,-3.03,.76,2.73,5)
        for x in [-1.88,1.9]:
            box(m,x,-2.88,.96,.28,.36,.47,'bluestone')
        with m.frame((0,.52,.75)):
            shell(m,4.35,4.95,2.56,0,[(-.79,0,.94,2.10,'door'),(.82,.74,1.62,1.43,'open')])
            box(m,.82,-2.55,.78,1.84,.52,.11,'pine')
            for i in range(4):
                pot(m,.20+i*.39,-2.54,.843,.139,'sandstone')
            lattice(m,.79,-2.47,1.78,1.67,.39,'ashwood',False)
            box(m,0,0,2.62,4.49,5.02,.17,'ashwood')
            shell(m,4.35,4.95,2.35,2.70,[(-1.24,.64,1.1,1.30,'screen'),(0,.64,1.1,1.30,'screen'),(1.24,.64,1.10,1.30,'screen')],'chalk')
            gable_roof(m,4.86,5.61,5.13,1.26)
            for x in [-1.85,1.85]:
                post(m,x,-3.01,0,2.59,'ashwood',.094)
                beam(m,(x,-3.04,2.09),(x,-2.54,2.53),.097,.13,'pine')
            box(m,0,-2.80,2.64,4.49,.85,.14,'pine')
            box(m,1.57,-2.68,2.47,.085,.65,.083,'ashwood')
            sign(m,1.54,-3.10,2.16,'米')

def tea_table(m,x,y,z):
    box(m,x,y,z+.66,1.12,.63,.085,'pine')
    for a in [-.43,.43]:
        for b in [-.19,.19]:box(m,x+a,y+b,z+.325,.074,.074,.65,'ashwood')
    for s in [-1,1]:
        box(m,x,y+s*.66,z+.37,.86,.27,.08,'bamboo')
        for a in [-.31,.31]:box(m,x+a,y+s*.66,z+.18,.09,.19,.36,'ashwood')
    pot(m,x-.12,y,z+.71,.109,'indigo')
    for a in [-.34,.30]:
        m.tube((x+a,y-.11,z+.71),(x+a,y-.11,z+.77),.036,'creamwood',14,.051)

def tea_house(m):
    with m.frame(layer='Terraced slope and tea deck'):
        course(m,6.81,4.80,.67)
        for j in range(18):
            box(m,-3.20+j*.376,-3.26,.68,.365,2.06,.115,'pine')
        for x in [-3.12,-1.03,1.03,3.12]:
            for y in [-3.97,-2.42]:post(m,x,y,0,.57,'ashwood',.09)
        for x in [-1.72,1.67]:tea_table(m,x,-3.28,.74)
        for s in [-1,1]:gallery_rail(m,(s*3.30,-4.23,.73),(s*3.30,-2.3,.73))
        steps(m,0,-4.31,.72,1.46,4)
    with m.frame((0,0,.66),layer='Teahouse with lifted shutters'):
        shell(m,6.57,4.5,2.59,0,[(-2.18,.75,1.60,1.42,'open'),(0,0,1.18,2.11,'door'),(2.18,.75,1.60,1.42,'open')])
        for x in [-2.18,2.18]:
            box(m,x,-2.32,.78,1.84,.40,.088,'pine')
            lattice(m,x,-2.23,.81,1.54,1.27,'pine',False)
            for s in [-1,1]:
                beam(m,(x+s*.68,-2.28,1.67),(x+s*.68,-2.93,2.13),.034,.034,'iron')
            panel(m,[(x-.87,-2.94,2.12),(x+.87,-2.94,2.12),(x+.87,-2.25,2.32),(x-.87,-2.25,2.32)],.049,'bamboo')
        sign(m,.98,-2.30,1.61,'茶')
        gable_roof(m,7.12,5.19,2.67,1.14)

def roasting_pan(m,x,y,z):
    # Curved iron bowl recessed into an annular brick stove.
    r=.52
    for k in range(3):
        for i in range(22):
            a=i*math.tau/22;b=(i+1)*math.tau/22
            rings=[[(x+rad*math.cos(t),y+rad*math.sin(t),zz) for t in [a,b]] for rad,zz in [(r+.12,z+k*.25),(r+.12,z+(k+1)*.25),(r,z+(k+1)*.25)]]
            m.face([rings[0][0],rings[0][1],rings[1][1],rings[1][0]],'greybrick',m.tint('stone'))
            if k==2:m.face([rings[1][0],rings[1][1],rings[2][1],rings[2][0]],'bluestone')
    for k in range(6):
        r1=(k+.02)*r/6;r2=(k+1.02)*r/6
        for i in range(30):
            a=i*math.tau/30;b=(i+1)*math.tau/30
            def pt(rad,t):return (x+rad*math.cos(t),y+rad*math.sin(t),z+.44+.32*(rad/r)**1.75)
            m.face([pt(r1,a),pt(r2,a),pt(r2,b),pt(r1,b)],'iron',249)
    box(m,x,y-.632,z+.23,.27,.033,.22,'recess')
    rod(m,(x-.51,y+.11,z+.76),(x+.34,y-.09,z+.83),.027,'bamboo')
    for j in range(5):
        for i in range(9):
            angle=m.rng.random()*math.tau;rr=m.rng.uniform(.04,.26)
            px=x+rr*math.cos(angle);py=y+rr*math.sin(angle);zz=z+.45+.32*(rr/r)**1.75
            beam(m,(px,py,zz+.014),(px+.042,py+.028,zz+.018),.011,.009,'tea')
def tea_works(m):
    with m.frame(layer='Open roasting bay'):
        course(m,7.85,5.03,.22)
        with m.frame((0,1.12,.22)):
            shell(m,7.55,2.23,2.37,0,[(0,0,1.17,2.11,'door'),(-2.63,.82,1.43,1.19,'screen'),(2.63,.82,1.43,1.19,'screen')])
        for x in [-3.48,0,3.48]:
            post(m,x,-2.24,.22,2.64,'pine',.108)
            beam(m,(x,-2.28,2.47),(x,-1.74,2.89),.093,.14)
        beam(m,(-3.83,-2.25,2.86),(3.83,-2.25,2.86),.14,.21)
        gable_roof(m,8.25,5.62,2.89,.99)
        for x in [-2.45,-.84]:roasting_pan(m,x,-1.12,.24)
    with m.frame((1.89,-1.17,.22),layer='Bamboo withering racks'):
        for x in [-.91,.91]:
            for y in [-.38,.38]:rod(m,(x,y,0),(x,y,1.55),.046,'bamboo')
        for k in range(4):
            z=.38+k*.33
            for y in [-.38,.38]:beam(m,(-.98,y,z),(.98,y,z),.052,.05,'bamboo')
            for x in [-.47,.47]:
                m.tube((x,0,z+.018),(x,0,z+.082),.398,'bamboo',28,.414)
                m.tube((x,0,z+.080),(x,0,z+.087),.367,'tea',28)

def loom(m,x,y,z):
    with m.frame((x,y,z)):
        # A woven length falls off the take-up beam, with real selvages and weft.
        def cloth_point(u,v):
            return (u,-.85-.055*math.cos(v*math.pi)+.009*math.sin(26*u),.89-.48*v+.013*math.cos(u*13)*v)
        for j in range(12):
            u=-.416+j*.0693
            for k in range(7):
                v=k/7
                pts=[cloth_point(u,v),cloth_point(u+.0693,v),cloth_point(u+.0693,v+1/7),cloth_point(u,v+1/7)]
                m.face(pts[::-1],'indigo' if j in [1,10] else 'silk');m.face(pts,'silk')
        for xx in [-.52,.52]:
            for yy in [-.70,.71]:
                box(m,xx,yy,.70,.092,.108,1.40,'pine')
            for zz in [.25,.97,1.4]:
                beam(m,(xx,-.78,zz),(xx,.84,zz),.083,.090,'ashwood')
        for yy,zz in [(-.74,.86),(.76,1.24)]:
            rod(m,(-.65,yy,zz),(.65,yy,zz),.105,'pine',18)
            rod(m,(-.43,yy,zz),(.43,yy,zz),.119,'silk',20)
        for i in range(35):
            xx=-.42+i*.025
            rod(m,(xx,-.73,.98),(xx,.74,1.365),.006,'silk',5)
        for xx in [-.48,.48]:
            beam(m,(xx,-.09,.77),(xx,-.09,1.63),.037,.042,'pine')
        for zz in [.80,1.60]:beam(m,(-.49,-.09,zz),(.49,-.09,zz),.054,.06,'ashwood')
        for i in range(27):rod(m,(-.40+i*.030,-.087,.84),(-.40+i*.03,-.087,1.56),.007,'linen',5)
        for xx in [-.13,.13]:beam(m,(xx,-.77,.11),(xx,.13,.28),.089,.04,'pine')
def silk_hall(m):
    with m.frame(layer='Parallel weaving bays and glazed monitor'):
        course(m,8.71,5.68,.27);base=.27
        with m.frame((0,0,base)):
            shell(m,8.38,5.29,2.89,0,[(-2.43,.11,2.77,2.51,'open'),(.99,.11,2.77,2.51,'open'),(3.30,0,1.05,2.25,'door')],'greybrick',gable=False)
            for x in [-3.64,-.86,2.51]:
                box(m,x,-2.72,1.47,.17,.21,2.91,'brick')
            for x in [-2.54,.98]:
                loom(m,x,-2.05,0)
                box(m,x,-2.98,.38,.97,.27,.076,'pine')
                for xx in [-.36,.36]:box(m,x+xx,-2.98,.18,.095,.20,.36,'ashwood')
            # A textile bolt rack gives the sightline through the work bays an interior stop.
            for xx in [-3.76,-.30,2.27]:
                for yy in [.48,.95]:box(m,xx,yy,.95,.104,.095,1.90,'ashwood')
            for zz in [.49,1.08,1.67]:box(m,-.74,.71,zz,6.13,.61,.077,'pine')
            for tier in range(2):
                for j in range(14):
                    xx=-3.55+j*.409;zz=.66+tier*.59
                    rod(m,(xx,.42,zz),(xx,.98,zz),.133,'indigo' if (tier+j)%3==0 else 'silk',18)
                    rod(m,(xx,.40,zz),(xx,.42,zz),.030,'pine',12)
            for xx in [-2.55,1.02]:
                for i in range(4):
                    px=xx-.6+i*.40
                    rod(m,(px,-1.12,.23),(px,-1.12,1.04),.075,'bamboo')
                    rod(m,(px,-1.12,.39),(px,-1.12,.82),.11,'silk')
            # Split shed roofs flank a raised central daylight monitor.
            for s in [-1,1]:
                panel(m,[(-4.38,s*2.92,2.99),(4.38,s*2.92,2.99),(4.38,s*.62,3.83),(-4.38,s*.62,3.83)],.12,'roofgrey')
                for i in range(27):
                    xx=-4.33+i*.333;ridge_cap(m,(xx,s*.64,3.87),(xx,s*2.91,3.04),.042)
                for i in range(9):
                    xx=-3.88+i*.97
                    box(m,xx,s*.64,4.08,.92,.037,.51,'glass',0)
                    box(m,xx-.47,s*.64,4.08,.06,.083,.58,'iron')
                for zz in [3.83,4.36]:box(m,0,s*.64,zz,8.77,.11,.075,'iron')
            gable_roof(m,8.95,1.72,4.38,.33)
        steps(m,3.28,-2.85,base,1.37,2)

def tide_tower(m):
    n=8;start=math.pi/8
    with m.frame(layer='Masonry podium and octagonal galleries'):
        for k in range(3):
            m.tube((0,0,k*.13),(0,0,(k+1)*.13),3.06-k*.12,'granite',8)
        for level,(r,z,h) in enumerate([(2.35,.39,2.62),(1.84,3.70,1.99),(1.36,6.23,1.65)]):
            inner=r*.78;panelw=2*inner*math.tan(math.pi/8)
            for i in range(n):
                a=i*math.tau/n;nx,ny=math.cos(a),math.sin(a)
                with m.frame((inner*nx,inner*ny,z),a+math.pi/2):
                    w=.83 if level==0 else .60
                    if level==0 and i==6:
                        wall(m,panelw,h,[(0,0,w,1.95)],'greybrick');door(m,0,0,w,1.95,'lacquer')
                    else:
                        cut=min(.91,h*.54)
                        wall(m,panelw,h,[(0,.51,w,cut)],'greybrick');lattice(m,0,-.012,.51,w,cut,'lacquer')
                a+=start
                p=(r*math.cos(a),r*math.sin(a),z);q=(r*math.cos(a+math.tau/n),r*math.sin(a+math.tau/n),z)
                post(m,*p,h,'lacquer',.105 if level==0 else .082)
                beam(m,add(p,(0,0,h-.09)),add(q,(0,0,h-.09)),.12,.17,'lacquer')
                if i!=5 or level:gallery_rail(m,p,q,.65)
            if level<2:
                # Annular sloped eaves leave a well for the storey above.
                outer=r+.67;hi=r*.67
                for i in range(n):
                    a=start+i*math.tau/n;b=a+math.tau/n
                    def ring(t,rad,zz):return (rad*math.cos(t),rad*math.sin(t),zz)
                    low=z+h+.04;high=low+.55
                    pts=[ring(a,outer,low),ring(b,outer,low),ring(b,hi,high),ring(a,hi,high)]
                    panel(m,pts,.103,'roofgrey');beam(m,pts[0],pts[1],.12,.14,'lacquer')
                    for j in range(10):
                        u=j/10;p=add(mul(pts[0],1-u),mul(pts[1],u));q=add(mul(pts[3],1-u),mul(pts[2],u))
                        ridge_cap(m,add(q,(0,0,.025)),add(p,(0,0,.025)),.036)
                nextz=[3.70,6.23][level]
                m.tube((0,0,high-.06),(0,0,nextz),r*.86,'pine',8)
            else:pavilion_roof(m,8,r+.59,z+h+.04,1.44,start)
