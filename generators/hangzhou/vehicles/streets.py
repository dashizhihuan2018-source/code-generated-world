"""Original Hangzhou road vehicles. Lengths are metres, X is forward."""
from marine import *
def chassis(m,a,b,y,z):
    for side in S:m.box('Frame rail','iron',((a+b)/2,side*y,z),(b-a,.066,.11),.016)
    for t in [0,.27,.51,.74,1]:
        x=a+t*(b-a);m.box('Cross member','iron',(x,0,z),(.081,2*y,.073),.012)
def signal(m,pos,size,mat):
    m.box('Optic surround','edge',pos,size,.018)
    x,y,z=pos
    m.box('Signal lens',mat,(x+math.copysign(size[0]*.43,x),y,z),(size[0]*.43,size[1]*.89,size[2]*.8),.013)
def bicycle(m):
    rear,front=-.556,.557;r=.331
    for x in [rear,front]:
        wheel(m,x,0,r,.043,'cycle');fender(m,x,0,r,.052,'red' if x==rear else 'cream',.22,2.95)
    crank=(-.095,0,.277);seatpost=(-.24,0,.712);head=(.401,0,.736)
    pipe(m,'Low step down tube','red',[head,(.29,0,.54),(.10,0,.337),(.005,0,.284),crank],.035)
    rod(m,crank,seatpost,.030,'red','Seat tube')
    for s in S:
        rod(m,(rear,s*.064,r),add(crank,(0,s*.025,0)),.014,'red','Chain stay')
        rod(m,(rear,s*.064,r),(-.225,s*.024,.628),.014,'red','Seat stay')
        pipe(m,'Curved fork','red',[(.43,s*.033,.644),(.455,s*.049,.46),(front,s*.053,r)],.016)
        rod(m,(rear,s*.052,r),(-.761,s*.033,.529),.006,'bright','Mudguard stay')
    rod(m,(.433,0,.639),(.384,0,.792),.035,'red','Head tube')
    rod(m,(.39,0,.761),(.331,0,.916),.014,'bright','Quill stem');bar(m,.327,.924,.555,.042)
    rod(m,seatpost,(-.273,0,.842),.017,'bright','Adjustable pillar');saddle(m,-.274,.863,.107,'black')
    for s in S:
        rod(m,(-.095,s*.056,.277),(-.095+s*.115,s*.076,.277+s*.118),.012,'alloy','Crank arm')
        m.box('Pedal','edge',(-.095+s*.115,s*.127,.277+s*.118),(.069,.095,.027),.009)
    for x,z,rr in [(rear,r,.043),(-.095,.277,.087)]:
        disc(m,'Chain sprocket','alloy',(x,-.064,z),rr,.008)
    for s in S:rod(m,(rear,-.063,r+s*.042),(-.095,-.063,.277+s*.086),.004,'iron','Chain run')
    m.loft('Pressed chain guard','red',[(-.61,-.074,.334,.015,.025),(-.53,-.078,.342,.014,.041),(-.21,-.078,.32,.015,.058),(-.092,-.078,.313,.015,.064),(-.019,-.078,.296,.013,.044)],.68,32,3)
    for s in S:
        pipe(m,'Rack stay','bright',[(rear,s*.064,r),(-.69,s*.073,.653),(-.415,s*.079,.674)],.006)
        rod(m,(front,s*.058,r),(.644,s*.106,.709),.006,'iron','Basket stay')
    for j in range(4):
        rod(m,(-.724,(j-1.5)*.043,.661),(-.441,(j-1.5)*.043,.675),.006,'bright','Carrier deck bars')
    for x,z in [(-.724,.661),(-.441,.675)]:
        rod(m,(x,-.078,z),(x,.078,z),.008,'bright','Carrier bridge')
    m.box('Electronic wheel lock','edge',(-.437,0,.639),(.104,.090,.085),.025,-.35)
    m.box('Lock indicator','sage',(-.43,.047,.647),(.035,.009,.017),.005)
    # Basket lattice follows a flared rectangle; each upright meets both rails.
    def basket(t,h):
        return (.574+.142*spow(math.cos(t),.44)*(1+.26*h),
                .161*spow(math.sin(t),.42)*(1+.18*h),.702+.203*h)
    for h in [0,.24,.49,.74,1]:
        m.tube('Basket rim and rails','iron',[basket(a,h) for a in ring(72)+[TAU]],.0048 if h in (0,1) else .0026,8)
    for a in ring(36):rod(m,basket(a,0),basket(a,1),.0026,'iron','Basket wires')
    for x in [.48,.53,.58,.63,.67]:rod(m,(x,-.14,.702),(x,.14,.702),.003,'iron','Basket floor')
    rod(m,(.41,0,.716),(.55,0,.706),.012,'iron','Basket bracket')
    for s in S:pipe(m,'Brake cable','wire',[(.32,s*.22,.928),(.44,s*.165,.854),(.417,s*.091,.710),(.466,s*.042,.609)],.003)
    rod(m,(-.19,0,.249),(-.30,.15,.029),.008,'iron','Prop stand')
def parcel(m):
    r=.244;front=.93;rear=-.55
    wheel(m,front,0,r,.101,'alloy')
    for s in S:
        wheel(m,rear,s*.487,r,.126,'steel','alloy')
        fender(m,rear,s*.487,r,.147,'navy',.17,2.96)
        rod(m,(front,s*.073,r),(.745,s*.067,.69),.021,'bright','Fork leg')
        spring(m,(-.64,s*.376,.255),(-.50,s*.365,.475),.023)
    axle(m,rear,r,.97);chassis(m,-1.23,.73,.32,.326)
    m.box('Traction battery','iron',(.22,0,.373),(.62,.51,.145),.042)
    m.box('Footboard','deck',(.53,0,.422),(.58,.72,.052),.025)
    m.box('Seat pedestal','navy',(.16,0,.552),(.34,.61,.295),.048)
    seat(m,.136,0,.705,.50,'black')
    m.box('Rear cargo sill','iron',(-.69,0,.539),(1.32,.95,.116),.021)
    m.box('Folded cargo case','ivory',(-.70,0,1.035),(1.32,1.00,.919),.041)
    for s in S:
        for z in [.602,1.465]:m.box('Extruded box edging','alloy',(-.70,s*.502,z),(1.32,.034,.037),.008)
        for x in [-1.334,-.066]:m.box('Corner extrusion','alloy',(x,s*.498,1.034),(.035,.047,.86),.008)
        for x in [-1.07,-.77,-.47]:
            m.box('Pressed vertical bead','ivory',(x,s*.505,1.03),(.030,.014,.666),.006)
        m.box('Reflector rail','amber',(-.69,s*.524,.64),(.96,.009,.024),.004)
        # Cargo door leaves, hinge straps, locking bars, handles and receivers.
        m.box('Rear door','white',(-1.369,s*.233,1.031),(.030,.444,.837),.014)
        rod(m,(-1.40,s*.195,.662),(-1.40,s*.195,1.384),.010,'bright','Door locking rod')
        for z in [.70,1.03,1.36]:
            m.box('Door hinge strap','alloy',(-1.394,s*.414,z),(.018,.114,.037),.006)
            m.box('Rod receiver','iron',(-1.408,s*.196,z),(.018,.048,.039),.005)
        rod(m,(-1.415,s*.197,.984),(-1.415,s*.085,.965),.009,'iron','Cam handle')
        pipe(m,'Cab frame','navy',[(.84,s*.32,.416),(.932,s*.333,1.03),(.795,s*.353,1.514),(.642,s*.357,1.58),(-.044,s*.357,1.58)],.020)
        signal(m,(-1.377,s*.36,.578),(.048,.10,.065),'redlight')
    pane(m,'Driver windshield',[(.929,-.312,1.045),(.929,.312,1.045),(.796,.334,1.484),(.796,-.334,1.484)])
    m.box('Rain roof','navy',(.373,0,1.584),(.97,.797,.068),.03)
    m.box('Front apron','navy',(.852,0,.73),(.116,.66,.60),.052,-.094)
    rod(m,(.82,0,.605),(.656,0,.93),.035,'iron','Steering head')
    bar(m,.642,.931,.61);lamp(m,.948,0,.884,.070)
    fender(m,front,0,r,.123,'navy',.22,2.92)
    for s in S:
        pipe(m,'Mirror stay','bright',[(.66,s*.25,.93),(.69,s*.32,1.095),(.73,s*.393,1.135)],.006)
        m.box('Wing mirror','black',(.731,s*.409,1.154),(.039,.096,.066),.017)
def bus_sidewall(m,s,interval,axles,r=.46):
    a,b=interval
    rows=[]
    for j in range(131):
        x=a+(b-a)*j/130;lower=.331
        for wx in axles:
            dx=abs(x-wx)
            if dx<r+.12:lower=max(lower,.44+math.sqrt(max(0,(r+.12)**2-dx**2)))
        rows.append([(x,s*1.16,lower),(x,s*1.182,.52+lower*.51),(x,s*1.19,1.36)])
    m.grid('Rolled skirt with wheel openings','teal',rows)
    m.tube('Lower panel weather lip','edge',[v[0] for v in rows],.017,8)
def bus(m):
    wheels=[-2.71,2.67];r=.46
    chassis(m,-4.61,4.57,.67,.407)
    for x in wheels:
        axle(m,x,r,2.18)
        for s in S:wheel(m,x,s*1.015,r,.254,'steel','alloy')
    m.box('Low aisle floor','deck',(0,0,.621),(9.25,1.68,.10),.036)
    for side in S:
        intervals=[(-4.69,4.69)] if side>0 else [(-4.69,-1.67),(-.60,3.30),(4.31,4.69)]
        for rng in intervals:bus_sidewall(m,side,rng,wheels)
        for a,b in intervals:
            m.box('Window waist seal','black',((a+b)/2,side*1.171,1.388),(b-a,.071,.09),.02)
            n=max(1,round((b-a)/1.34))
            for j in range(n):
                x=a+(b-a)*j/n;xx=a+(b-a)*(j+1)/n;y=side*1.163
                pane(m,'Tinted passenger glazing',[(x+.035,y,1.421),(xx-.033,y,1.421),(xx-.033,y,2.59),(x+.035,y,2.59)],.028)
                m.box('Body pillar','edge',(x+.013,y,2.03),(.071,.085,1.36),.018)
        for x in wheels:
            for side2 in [-1,1]:
                x0=x+side2*.60
                m.box('Service hatch latch','alloy',(x0,side*1.196,1.159),(.079,.014,.030),.006)
        m.box('Upper window rail','teal',(0,side*1.163,2.672),(9.49,.12,.14),.045)
    for a,b in [(-1.67,-.60),(3.30,4.31)]:
        for j in range(2):
            x=a+(b-a)*j/2;xx=x+(b-a)/2;y=-1.15;w=xx-x
            m.box('Entry door kick plate','teal',((x+xx)/2,y,.512),(w-.014,.061,.33),.017)
            pane(m,'Door glass',[(x+.035,y,.707),(xx-.035,y,.707),(xx-.035,y,2.525),(x+.035,y,2.525)],.018)
            m.box('Door closing stile','black',(x+.010,y,1.445),(.031,.072,2.16),.01)
        m.box('Door step','deck',((a+b)/2,-.962,.351),(b-a,.392,.057),.015)
    for side in S:
        for x in [-4.44,-2.01,.19,2.01]:
            rod(m,(x,side*1.19,.654),(x,side*1.19,1.291),.005,'edge','Removable skirt panel gap')
            m.box('Flush service latch','iron',(x+.09,side*1.199,1.199),(.090,.015,.028),.005)
        for j in range(11):
            x=-4.34+j*.072
            m.box('Rear equipment louvers','edge',(x,side*1.196,1.07),(.028,.023,.286),.009,-.11)
    m.box('Moulded roof','ivory',(-.03,0,2.744),(9.63,2.36,.19),.081)
    m.box('Roof heat exchanger','white',(-.59,0,2.925),(2.72,1.33,.236),.085)
    for x in [-1.24,.087]:
        disc(m,'Fan grille','edge',(x,0,3.046),.413,.018,'z')
        for j in range(6):ringpart(m,'Concentric fan guard','alloy',(x,0,3.062),.08+.061*j,.006,'z',64)
    m.box('Front nose','teal',(4.66,0,.875),(.30,2.32,.90),.125)
    m.box('Front rubbing strip','edge',(4.805,0,.566),(.094,2.06,.103),.039)
    pane(m,'Curved front windshield',[(4.810,-1.13,1.34),(4.87,0,1.32),(4.81,1.13,1.34),(4.56,1.13,2.59),(4.61,0,2.62),(4.56,-1.13,2.59)],.037)
    m.box('Destination box','black',(4.664,0,2.459),(.128,1.63,.256),.035)
    legend(m,'灵隐',(4.734,-.246,2.356),(0,1,0),(0,0,1),.203,'amber')
    for side in S:
        y=side*1.201
        m.box('Route plate','navy',(1.31,y,1.168),(.732,.018,.250),.013)
        legend(m,'灵隐',(1.31+side*.24,y+side*.018,1.069),(-side,0,0),(0,0,1),.203,'ivory')
    for s in S:
        for yy in [.75,.90]:
            lamp(m,4.802,s*yy,.921,.076)
        pipe(m,'Wiper blade support','iron',[(4.831,s*.72,1.42),(4.781,s*.51,1.64),(4.757,s*.25,1.78)],.009)
        rod(m,(4.80,s*.60,1.58),(4.73,s*.02,1.88),.017,'black','Wiper blade')
        pipe(m,'Mirror arm','edge',[(4.39,s*1.15,2.52),(4.50,s*1.37,2.49),(4.58,s*1.39,2.27)],.024)
        m.box('Rear-view assembly','edge',(4.57,s*1.39,2.18),(.161,.090,.28),.038)
    m.box('Rear fascia','teal',(-4.72,0,.91),(.20,2.31,1.01),.086)
    pane(m,'Rear glazing',[(-4.75,-1.13,1.42),(-4.75,1.13,1.42),(-4.75,1.13,2.59),(-4.75,-1.13,2.59)])
    for s in S:signal(m,(-4.817,s*.956,.96),(.046,.137,.31),'redlight')
    m.box('Dashboard','navy',(4.24,.35,1.19),(.62,1.34,.28),.078);steering(m,3.87,.64,1.45,.211)
    for j in range(8):
        x=-4.01+j*1.035
        for s in S:
            if s<0 and (-1.74<x<-.60 or x>2.8):continue
            for y in [.39,.82]:
                m.box('Passenger cushion','navy',(x,s*y,.984),(.398,.369,.095),.045)
                m.box('Seat shell','teal',(x-.169,s*y,1.19),(.085,.364,.46),.039,-.13)
            rod(m,(x,s*.61,.66),(x,s*.61,.96),.048,'iron','Seat mounting')
    for x in [-3.65,-1.75,.52,2.98]:
        rod(m,(x,-.40,.672),(x,-.40,2.62),.017,'brass','Passenger grab pole')
    rod(m,(-4,-.40,2.39),(3.23,-.40,2.39),.018,'brass','Overhead handrail')
def tourer(m):
    xs=[-1.73,1.77];r=.293
    chassis(m,-2.40,2.45,.55,.365)
    for x in xs:
        axle(m,x,r,1.38)
        for s in S:
            wheel(m,x,s*.685,r,.160,'steel','cream');fender(m,x,s*.685,r,.180,'jade',.12,3.02)
    m.box('Boarding deck','deck',(0,0,.51),(4.82,1.35,.087),.035)
    # Seat spacing allows a complete path from each step to the aisle.
    for x in [-1.78,-.77,.24,1.25]:
        m.box('Bench plinth','jade',(x,0,.705),(.414,1.14,.325),.05)
        for y in [-.29,.29]:seat(m,x,y,.879,.55,'leather')
        for s in S:
            y=s*.598
            pipe(m,'Seat side rail','bright',[(x-.20,y,.826),(x-.235,y,1.21),(x-.16,y,1.28),(x+.074,y,1.27),(x+.12,y,.82)],.014)
            m.box('Seat rail brackets','iron',(x-.045,s*.582,.817),(.39,.081,.049),.012)
    for s in S:
        for x in [-2.07,-.98,.03,1.06]:
            rod(m,(x,s*.60,.427),(x,s*.731,.35),.025,'iron','Tread bracket')
            m.box('Low passenger step','deck',(x+.18,s*.726,.345),(.71,.21,.045),.016)
        for x in [-2.19,-.97,.042,1.09,2.07]:
            rod(m,(x,s*.622,.548),(x-.035,s*.662,1.973),.025,'jade','Canopy post')
            m.box('Post socket','alloy',(x,s*.627,.582),(.084,.085,.092),.016)
            for a in [-.027,.027]:bolt(m,(x+a,s*.629,.633),.008,'z')
        rod(m,(-2.33,s*.663,1.98),(2.26,s*.663,1.98),.039,'jade','Canopy stringer')
    for x in [-2.19,-.97,.04,1.09,2.07]:rod(m,(x,-.66,1.98),(x,.66,1.98),.030,'jade','Roof bow')
    m.loft('Arched canopy','cream',[(-2.47,0,2.02,.605,.022),(-2.39,0,2.039,.753,.052),(-1.91,0,2.069,.769,.059),(1.75,0,2.069,.77,.059),(2.23,0,2.048,.748,.047),(2.37,0,2.023,.633,.02)],.48,56,4)
    m.loft('Painted nose','jade',[(1.73,0,.743,.54,.158),(1.88,0,.768,.684,.228),(2.16,0,.744,.692,.201),(2.42,0,.66,.594,.146),(2.48,0,.648,.51,.088)],.54)
    pane(m,'Driver windshield',[(2.09,-.60,.91),(2.09,.60,.91),(2.034,.633,1.918),(2.034,-.633,1.918)],.022,'jade')
    steering(m,1.69,.302,1.16,.14);gauge(m,1.942,.30,.967,.049)
    for s in S:
        lamp(m,2.439,s*.410,.736,.065)
        signal(m,(-2.404,s*.486,.678),(.052,.108,.083),'redlight')
    m.box('Rear body','jade',(-2.32,0,.67),(.17,1.27,.246),.054)
