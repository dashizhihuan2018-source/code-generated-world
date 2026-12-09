"""Watercraft drawn in a metric fore-and-aft frame; X points at the bow."""
from components import *
from lettering import legend
PALETTE.update({
 'teak':('785036',.01,.44,'wood'),'elm':('b68653',0,.47,'wood'),
 'railwood':('542e23',.03,.30,'wood'),'tile':('475456',.18,.35),
 'canvas':('ab9568',0,.85,'cloth'),'silk':('bc4a32',0,.72,'cloth'),
 'ivory':('e9dfc5',.12,.35),'jade':('23614f',.21,.29),
 'copper':('aa6142',.76,.32),'carbon':('222928',.26,.36,'cloth'),
 'rope':('a99977',0,.88,'cloth'),'life':('d05a26',.04,.62),
 'vermilion':('a72b24',.12,.29),'goldleaf':('b39a52',.66,.29)})
def face(m,name,mat,points):
    m.mesh(name,mat,points,[(0,i,i+1) for i in range(1,len(points)-1)])
def pane(m,name,points,r=.018,mat='edge'):
    face(m,name,'glass',points)
    m.tube(name+' weather seal',mat,points+[points[0]],r,10)
def hull(m,length,width,depth,style='teak',sharp=.70,stern=.24,rise=.14):
    """Double shell with continuous gunwale. Shape returns the design section."""
    def section(t):
        u=(1+t)/2
        beam=width*.5*max(.018,(1-u**3.45)**sharp)*(stern+(1-stern)*(1-(1-u)**4)**sharp)
        sheer=depth+rise*(max(0,t)**2+.59*max(0,-t)**2)
        bottom=.03+.38*depth*(abs(t)**3)
        return t*length/2,beam,sheer,bottom
    stations=[section(-1+2*i/80) for i in range(81)]
    profile=[(-1,1),(-.98,.76),(-.88,.45),(-.68,.19),(-.35,.045),(0,0),(.35,.045),(.68,.19),(.88,.45),(.98,.76),(1,1)]
    def shell(point,lat,h,inside=False):
        x,b,top,bot=point
        return x,lat*b*(.966 if inside else 1),bot+(top-bot)*h+(.021*(1-h) if inside else 0)
    exterior=[[shell(p,y,z) for y,z in profile] for p in stations]
    interior=[[shell(p,y,z,True) for y,z in profile] for p in stations]
    m.grid('Outer formed hull',style,exterior,True);m.grid('Inside bilge',style,interior)
    for j in [0,-1]:m.grid('Gunwale cap',style,[[out[j],inn[j]] for out,inn in zip(exterior,interior)])
    for i in [0,-1]:face(m,'Closed stem and transom',style,exterior[i])
    for side in S:
        m.tube('Gunwale rubbing strake','railwood' if style=='teak' else 'edge',[(x,side*b,h) for x,b,h,l in stations],min(.044,width*.017))
    return section
def decking(m,sec,start,end,mat='elm',n=13):
    rows=[sec(start+(end-start)*i/38) for i in range(39)]
    for j in range(n):
        lo,hi=-.96+1.92*j/n,-.96+1.92*(j+1)/n
        m.grid('Fitted deck strakes',mat,[[(x,b*lo+.001,h-.014),(x,b*hi-.001,h-.014)] for x,b,h,l in rows])
def bilge(m,sec,clear=.3):
    for i in range(1,18):
        x,b,z,bot=sec(i/9-1)
        m.tube('Bent timber ribs','railwood',[(x,s*b,bot+(z-bot)*h) for s,h in [(-.947,.99),(-.85,.55),(-.64,.24),(0,.09),(.64,.24),(.85,.55),(.947,.99)]],.022,10)
    for side in S:
        for k in range(2):
            secpts=[sec(i/32-1) for i in range(65)]
            m.tube('Caulked plank seam','railwood',[(x,side*b*(.88 if k==0 else .98),bot+(z-bot)*(.45 if k==0 else .76)) for x,b,z,bot in secpts],.0045,8)
def cleat(m,x,y,z):
    for dx in [-.055,.055]:rod(m,(x+dx,y,z),(x+dx,y,z+.058),.018,'iron','Mooring cleat legs')
    rod(m,(x-.124,y,z+.068),(x+.124,y,z+.068),.023,'iron','Cleat horns')
def bench(m,x,z,half,back=False,mat='elm'):
    for y in [-half*.75,half*.75]:
        m.box('Seat bearer','railwood',(x,y,z-.15),(.23,.055,.29),.015)
    for dx in [-.096,0,.096]:m.box('Bench slats',mat,(x+dx,0,z),(.09,2*half,.047),.01)
    if back:
        for y in [-half*.85,half*.85]:rod(m,(x-.13,y,z-.03),(x-.17,y,z+.37),.017,'railwood','Back posts')
        for dz in [.18,.29]:m.box('Back slats',mat,(x-.155,0,z+dz),(.043,half*2,.085),.012,-.08)
def blade(m,name,mat,a,b,width):
    vec=sub(b,a);axis=unit(vec);u=unit(cross((0,0,1),axis));v=cross(axis,u)
    rows=[]
    for t,w in [(0,.10),(.12,.38),(.35,.82),(.74,1),(1,.77)]:
        rows.append([add(lerp(a,b,t),add(mul(u,width*w*math.cos(q)),mul(v,.015*math.sin(q)))) for q in ring(24)+[TAU]])
    m.grid(name,mat,rows,True);face(m,name,mat,rows[-1][:-1])
def oar(m,handle,neck,tip,r=.021,mat='elm',blade_mat='elm',w=.085):
    rod(m,handle,neck,r,mat,'Oar shaft');blade(m,'Shaped oar blade',blade_mat,neck,tip,w)
    rod(m,handle,lerp(handle,neck,.11),r*1.13,'leather','Bound hand grip')
def awning(m,start,end,half,eave,crown):
    rows=[]
    for i in range(31):
        x=start+(end-start)*i/30
        row=[]
        for j in range(33):
            u=j/16-1
            row.append((x,u*half,eave+crown*(1-u*u)-.024*math.sin(i*math.pi/7.5)**2))
        rows.append(row)
    m.grid('Tensioned cloth canopy','canvas',rows)
    for x in [start,start+(end-start)/3,end-(end-start)/3,end]:
        pts=[(x,u*half,eave+crown*(1-u*u)-.014) for u in [j/12-1 for j in range(25)]]
        m.tube('Bent canopy bow','elm',pts,.026,12)
        for s in S:
            rod(m,(x,s*(half-.04),.57),(x,s*half,eave),.027,'railwood','Socketed bow upright')
            rod(m,(x,s*(half-.04),.56),(x,s*(half-.04),.66),.036,'brass','Post socket')
    for s in S:
        m.tube('Stitched valance','canvas',[(row[0 if s<0 else -1][0],s*half,eave-.034) for row in rows],.038)
def sculler(m):
    sec=hull(m,6.35,1.62,.60,'teak',.73,.27,.24);bilge(m,sec)
    decking(m,sec,-1,-.53);decking(m,sec,.66,1)
    for x in [-.96,.04,1.07]:bench(m,x,.49,.62,True)
    for j in range(6):
        y=(j-2.5)*.14
        # End of each plank stays inside the narrowing inner bilge.
        m.box('Sole boards','elm',(.07,y,.259),(3.17,.135,.035),.008)
    awning(m,-1.35,1.48,.696,1.60,.23)
    pivot=(-2.36,.39,.86);rod(m,(-2.36,.39,.61),pivot,.046,'teak','Scull post');disc(m,'Oar pin','brass',pivot,.043,.07,'z')
    # Handle, pivot and blade lie on the same shaft line.
    hand=(-1.58,.04,1.18);neck=lerp(hand,pivot,2.46);tip=lerp(hand,pivot,3.4)
    oar(m,hand,neck,tip,.033,'elm','teak',.102)
    for p in [(-2.11,-.27,.67),(2.52,0,.72)]:cleat(m,*p)
def roof(m,x0,x1,w,z):
    # Hipped roof tapers along its ridge. The corners lift independently of the ridge.
    def location(u,v):
        e=max(0,(abs(u)-.69)/.31)
        height=.68*(1-abs(v))**1.58*(1-e)+.17*(abs(v)**3)*(abs(u)**5)
        return (x0+(x1-x0)*(u+1)/2,v*w,z+height)
    for s in S:
        rows=[[location(i/28-1,s*j/24) for j in range(25)] for i in range(57)]
        m.grid('Hipped ceramic roof','tile',rows,s<0)
        for i in range(83):
            u=-1+2*i/82
            m.tube('Rounded roof tile caps','tile',[location(u,s*j/16) for j in range(17)],.020,8)
        m.tube('Lacquered eave fascia','railwood',[location(i/32-1,s) for i in range(65)],.051)
    m.tube('Glazed roof ridge','tile',[location(i/32-1,0) for i in range(65)],.051)
def life_ring(m,p,r=.23):
    ringpart(m,'Flotation ring','life',p,r,.052,'y',60)
    x,y,z=p
    for a in ring(4):
        m.tube('Rescue ring bindings','ivory',[(x+r*math.cos(a+t*.019),y,z+r*math.sin(a+t*.019)) for t in range(-3,4)],.054,10)
def pavilion(m):
    sec=hull(m,10.8,3.08,.86,'teak',.62,.57,.16);decking(m,sec,-1,1)
    for s in S:
        y=s*1.04
        for x in [-3.08,-1.53,0,1.53,3.08]:
            m.box('Column shoe','railwood',(x,y,.96),(.168,.168,.19),.023)
            rod(m,(x,y,.97),(x,y,2.82),.062,'vermilion','Pavilion column')
            for z,r in [(1.04,.084),(2.65,.084),(2.74,.112)]:disc(m,'Carved column collar','goldleaf',(x,y,z),r,.044,'z',16)
            for d in [-1,1]:pipe(m,'Curved bracket','railwood',[(x,y,2.51),(x+.12*d,y,2.65),(x+.30*d,y,2.72)],.039)
        m.box('Longitudinal lintel','railwood',(0,y,2.79),(6.75,.15,.17),.029)
        for b in [-2.31,-.765,.765,2.31]:
            for z in [1.02,1.33,2.42,2.64]:m.box('Lattice rail','railwood',(b,y,z),(1.43,.054,.045),.009)
            for j in range(7):
                m.box('Frieze fretwork','elm',(b+(j-3)*.204,y,2.53),(.028,.048,.19),.005)
                m.box('Open baluster','railwood',(b+(j-3)*.204,y,1.18),(.027,.047,.27),.006)
        for x in [-3.75,3.75]:cleat(m,x,s*.81,sec(x/5.4)[2])
    for x in [-3.08,-1.53,0,1.53,3.08]:
        m.box('Tie beam','railwood',(x,0,2.78),(.13,2.42,.15),.02)
    for x in [-2.37,-.86,.66,2.17]:bench(m,x,1.20,.80,True)
    roof(m,-3.68,3.68,1.40,2.89)
    for s in S:
        pts=[(3.23,s*1.11,1.44),(3.86,s*.93,1.44),(4.45,s*.70,1.44)]
        m.tube('Foredeck rail','railwood',pts,.033)
        for x,y,z in pts:rod(m,(x,y,sec(x/5.4)[2]),(x,y,z),.026,'railwood','Foredeck stanchion')
    life_ring(m,(-2.13,1.075,1.51),.203)
def helmseat(m,x,y,z):
    seat(m,x,y,z,.40,'seat');m.box('Seat plinth','ivory',(x,y,z-.18),(.28,.30,.31),.048)
def runabout(m):
    sec=hull(m,3.48,1.56,.48,'teal',.59,.75,.10);decking(m,sec,-1,-.73,'ivory');decking(m,sec,.53,1,'ivory')
    m.box('Cockpit floor','deck',(-.08,0,.19),(2.81,1.11,.075),.035)
    for x in [-.80,.17]:
        for y in [-.32,.32]:helmseat(m,x,y,.382)
    for s in S:
        path=[]
        for i in range(45):
            x=-1.32+2.47*i/44
            _,b,h,bot=sec(x/1.74)
            path.append((x,s*b*.963,h-.018))
        m.tube('Cockpit bumper coaming','ivory',path,.030,12)
        pane(m,'Quarter windshield',[(.34,s*.62,.56),(.77,s*.58,.582),(.655,s*.575,.86),(.37,s*.61,.73)])
        cleat(m,-1.26,s*.51,.54)
    for y0,y1 in [(-.58,-.018),(.018,.58)]:
        pane(m,'Split windshield',[(.82,y0,.594),(.82,y1,.594),(.65,y1,.862),(.65,y0,.862)])
    m.box('Dashboard','ivory',(.69,0,.546),(.22,1.16,.14),.045)
    steering(m,.45,.31,.642,.106);gauge(m,.66,.31,.618,.052)
    m.box('Battery service cover','teal',(-1.43,0,.537),(.40,.82,.061),.028)
    for i in range(6):rod(m,(-1.55+i*.048,-.24,.573),(-1.55+i*.048,.24,.573),.007,'edge','Cooling slots')
    m.box('Drive leg','iron',(-1.71,0,.242),(.119,.108,.354),.044)
    for s in S:lamp(m,1.36,s*.28,.523,.045)
def ferry(m):
    sec=hull(m,15.6,3.53,1.07,'navy',.66,.73,.24);decking(m,sec,-1,1,'deck')
    # Individual windows give a hollow, accessible passenger cabin.
    for s in S:
        y=s*1.39
        for a,b in [(-5.94,2.43),(3.55,5.06)]:
            m.box('Cabin lower sill','ivory',((a+b)/2,y,1.421),(b-a,.12,.68),.036)
        m.box('Boarding sill','deck',(2.99,y,1.125),(1.14,.26,.088),.023)
        m.box('Vessel nameplate','navy',(-.56,y+s*.068,1.435),(1.26,.037,.35),.016)
        legend(m,'运河',(-.56+s*.295,y+s*.09,1.31),(-s,0,0),(0,0,1),.254,'ivory')
        m.box('Cabin header','teal',(-.46,y,2.95),(10.95,.14,.21),.047)
        for j in range(9):
            x=-5.91+j*1.37
            rod(m,(x,y,1.50),(x,y,2.97),.045,'ivory','Window mullion')
            if j<8 and j!=6:
                pane(m,'Passenger window',[(x+.05,y,1.80),(x+1.32,y,1.80),(x+1.32,y,2.83),(x+.05,y,2.83)],.027)
        # Opening in the bulwark is closed by a drop gate above the boarding sill.
        m.box('Boarding gate','teal',(2.99,y,1.76),(.97,.073,.81),.031)
        for z in [1.43,2.08]:disc(m,'Gate hinge','alloy',(2.48,y+s*.042,z),.046,.079,'z')
        for x in [-5.3,-2.95,.20,3.43,5.1]:
            b=sec(x/7.8)[1]
            pipe(m,'Fender lanyard','rope',[(x,s*(b-.09),1.13),(x,s*(b+.10),.84)],.015)
            disc(m,'Vertical marine fender','edge',(x,s*(b+.09),.65),.098,.50,'z')
    m.box('Main roof','ivory',(-.48,0,3.087),(11.15,2.99,.17),.070)
    for x in [-3.57,-.93]:
        m.box('HVAC fairing','white',(x,0,3.236),(1.56,.99,.18),.073)
        for j in range(9):rod(m,(x-.56+j*.14,-.31,3.33),(x-.56+j*.14,.31,3.33),.013,'edge','Fan grille')
    for j in range(9):
        for y in [-.87,.87]:
            x=-4.98+j*.93
            m.box('Passenger seat','teal',(x,y,1.53),(.42,.63,.11),.047)
            m.box('Passenger back','teal',(x-.18,y,1.73),(.092,.63,.41),.044,-.13)
            rod(m,(x,y,1.10),(x,y,1.51),.047,'iron','Seat pedestal')
    for s in S:
        pane(m,'Wheelhouse front',[(5.67,0,1.80),(5.39,s*1.35,1.80),(4.98,s*1.35,2.88),(5.25,0,2.88)],.034)
        face(m,'Wheelhouse apron','ivory',[(5.67,0,1.80),(5.39,s*1.40,1.80),(5.39,s*1.40,1.08),(5.67,0,1.08)])
        pane(m,'Pilot quarter',[(4.99,s*1.39,1.81),(5.38,s*1.37,1.81),(4.98,s*1.37,2.84),(4.99,s*1.39,2.84)],.02)
    for s in S:
        face(m,'Pilot side return','ivory',[(5.004,s*1.39,1.082),(5.39,s*1.40,1.082),(5.39,s*1.40,1.80),(5.004,s*1.39,1.80)])
    face(m,'Pilot roof visor','ivory',[(4.94,-1.42,2.98),(5.31,0,2.98),(4.94,1.42,2.98),(4.64,1.43,2.98),(4.64,-1.43,2.98)])
    m.box('Chart table','navy',(4.97,0,1.82),(.57,2.38,.39),.08)
    steering(m,4.53,.44,2.1,.19)
    face(m,'Aft cabin bulkhead','ivory',[(-5.93,-1.38,1.09),(-5.93,1.38,1.09),(-5.93,1.38,2.94),(-5.93,-1.38,2.94)])
    for s in S:
        path=[]
        for x in [5.53,6.09,6.63,7.12]:
            y=s*sec(x/7.8)[1]*.80;top=sec(x/7.8)[2]
            rod(m,(x,y,top),(x,y,top+.60),.024,'bright','Bow rail stanchion');path.append((x,y,top+.60))
        m.tube('Bow handrail','bright',path,.028)
        life_ring(m,(-4.39,s*1.47,1.53))
        cleat(m,6.02,s*.63,1.23)
def dragon(m):
    sec=hull(m,11.1,1.11,.44,'vermilion',.66,.18,.27);bilge(m,sec)
    decking(m,sec,.65,1);decking(m,sec,-1,-.76)
    for i in range(10):
        x=-3.76+i*.745;w=sec(x/5.55)[1]*.92
        m.box('Paired paddlers thwart','elm',(x,0,.418),(.203,2*w,.049),.012)
        for s in S:
            rod(m,(x,s*w*.74,.166),(x,s*w*.82,.402),.023,'teak','Seat knees')
            for j in range(2):
                p=x+(j-.5)*.325
                path=[]
                for k in range(9):
                    xx=p+(k-4)*.039
                    _,b,h,bt=sec(xx/5.55)
                    phase=k/8;frac=.73-.21*math.sin(phase*math.pi)
                    path.append((xx,s*b*(.91+.07*(frac-.5)/.25),bt+(h-bt)*frac))
                m.tube('Gilded scale arcs','goldleaf',path,.009,8)
    # Wooden paddles lie on the seats at rest.
    for s in S:
        for x in [-2.94,-.66,1.48]:
            oar(m,(x-.56,s*.09,.475),(x+.34,s*.36,.498),(x+.78,s*.455,.50),.017,'elm','vermilion',.072)
    for y in [-.20,.20]:m.box('Drum saddle','teak',(3.74,y,.59),(.50,.055,.31),.018)
    m.revol('Stave drum','vermilion',(3.74,0,.93),[(-.26,.258),(-.23,.30),(0,.36),(.22,.32),(.25,.3)],'z',72)
    disc(m,'Rawhide drumhead','canvas',(3.74,0,1.183),.31,.023,'z')
    for a in ring(28):
        x,y=3.74+.314*math.cos(a),.314*math.sin(a)
        disc(m,'Drum tacks','brass',(x,y,1.16),.011,.009,'z',8)
    # Stylized carved dragon made of interlocking, swept solids.
    m.loft('Carved dragon neck','goldleaf',[(4.66,0,.58,.12,.12),(5.03,0,.66,.20,.22),(5.25,0,.87,.18,.31),(5.40,0,1.11,.168,.265),(5.61,0,1.24,.174,.15)],.78)
    def head(name,mat,sections):m.loft(name,mat,sections,.76,48,4)
    head('Dragon brow and snout','vermilion',[(5.31,0,1.26,.10,.12),(5.49,0,1.37,.219,.20),(5.70,0,1.35,.201,.185),(5.86,0,1.26,.156,.107),(6.12,0,1.28,.145,.075),(6.19,0,1.30,.095,.045)])
    head('Lower carved jaw','goldleaf',[(5.57,0,1.20,.168,.086),(5.76,0,1.10,.168,.049),(6.06,0,1.13,.105,.041)])
    for a in ring(20):
        x,y=3.74+.312*math.cos(a),.312*math.sin(a)
        xx,yy=3.74+.313*math.cos(a+.14),.313*math.sin(a+.14)
        pipe(m,'Drum tension cord','rope',[(x,y,1.165),(3.74+.354*math.cos(a+.07),.354*math.sin(a+.07),.931),(xx,yy,.711)],.006)
    for s in S:
        for j in range(5):
            x=5.43-.065*j;z=1.36-.083*j
            path=curve([(x,s*.14,z),(x-.12,s*.223,z+.03),(x-.21,s*.236,z+.10)],5)
            m.tube('Lacquered mane curls','jade',path,[.035-i*.0028 for i in range(11)],12)
        pipe(m,'Carved cheek scroll','goldleaf',[(5.85,s*.16,1.28),(5.75,s*.19,1.27),(5.66,s*.194,1.30),(5.61,s*.2,1.29)],.012)
        disc(m,'Eye surround','ivory',(5.62,s*.195,1.40),.065,.025)
        ringpart(m,'Painted eye liner','jade',(5.62,s*.208,1.40),.066,.009)
        disc(m,'Dragon pupil','black',(5.641,s*.211,1.409),.032,.014)
        pipe(m,'Dragon eyebrow','goldleaf',[(5.47,s*.172,1.48),(5.57,s*.205,1.49),(5.70,s*.176,1.445)],.023)
        m.tube('Forked antler','elm',curve([(5.46,s*.088,1.51),(5.35,s*.14,1.68),(5.17,s*.166,1.82)],5),[.031-i*.0022 for i in range(11)],12)
        pipe(m,'Antler branch','elm',[(5.36,s*.136,1.66),(5.43,s*.16,1.78),(5.42,s*.16,1.82)],.014)
        pipe(m,'Dragon whisker','goldleaf',[(5.96,s*.134,1.27),(5.92,s*.286,1.23),(5.72,s*.35,1.14),(5.65,s*.285,1.09)],.012)
        for i in range(4):
            rod(m,(5.78+.071*i,s*.107,1.206),(5.79+.071*i,s*.107,1.166),.009,'ivory','Carved teeth')
    m.loft('Upturned dragon tail','jade',[(-5.86,0,1.06,.014,.083),(-5.66,0,.93,.072,.20),(-5.50,0,.78,.11,.22),(-5.28,0,.65,.15,.151),(-5.08,0,.60,.10,.082)],.74)
def racing(m):
    sec=hull(m,7.92,.47,.218,'cream',.66,.07,.071)
    decking(m,sec,-1,-.238,'cream',3);decking(m,sec,.28,1,'cream',3)
    for s in S:
        p=[]
        for i in range(33):
            t=-.22+i*.015;xx,b,h,bot=sec(t);p.append((xx,s*.91*b,h+.026))
        m.tube('Cockpit lip','red',p,.017)
        rod(m,(-.61,s*.080,.131),(.37,s*.080,.131),.012,'bright','Slide rail')
        for x in [-.27,-.13]:disc(m,'Seat wheel','edge',(x,s*.078,.146),.021,.019)
    m.box('Sliding seat carriage','carbon',(-.195,0,.187),(.25,.268,.058),.026)
    for s in S:
        m.box('Seat pressure pads','seat',(-.184,s*.064,.215),(.201,.108,.037),.017)
        m.box('Foot stretcher shoe','navy',(.51,s*.074,.186),(.232,.091,.079),.037,-.41)
        m.box('Heel retainer','leather',(.423,s*.075,.194),(.053,.106,.071),.019)
        pivot=(.042,s*.802,.373)
        for x in [-.43,.405]:
            rod(m,(x,s*.194,.238),pivot,.022,'alloy','Triangulated wing rigger')
            disc(m,'Rigger clamp','iron',(x,s*.188,.258),.025,.021,'z')
        disc(m,'Gate pin','bright',pivot,.013,.085,'z')
        p=(.042,s*.802,.400)
        m.box('Oarlock gate','sage',p,(.105,.062,.072),.022)
        h=(-.10,s*.037,.454);shaft=lerp(h,p,2.43);tip=lerp(h,p,2.94)
        oar(m,h,shaft,tip,.017,'carbon','red',.085)
        rod(m,lerp(h,p,.89),lerp(h,p,1.09),.023,'goldleaf','Pitch sleeve')
    m.box('Footplate','carbon',(.51,0,.134),(.29,.32,.033),.015,-.40)
    disc(m,'Bow safety ball','ivory',(3.958,0,.274),.032,.055,'x')
