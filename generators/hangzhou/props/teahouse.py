"""Original Hangzhou tea and umbrella-making props. Dimensions are in metres."""
from math import pi,sin,cos,sqrt
from geometry import box,lathe,rod,rail,tube,torus,mesh,bolt,bend,label
from form import ribbon,leaf_scatter

def tea_tray():
    radius=.345;pitch=.0125
    for axis in range(2):
        for k in range(-26,27):
            cross=k*pitch
            end=sqrt(radius**2-cross**2)
            points=[]
            steps=int(4*end/pitch)+1
            for j in range(steps+1):
                u=-end+j*(2*end)/steps
                z=.028+.034*((u*u+cross*cross)/radius**2)**3
                z+=.00165*cos(pi*(u/pitch+k+axis))
                points.append((u,cross,z) if axis==0 else (cross,u,z))
            ribbon('Interlaced split culm', 'bamboo' if (k+axis)%4 else 'split',points,.0115,.0011,
                   lambda i:(0,1,0) if axis==0 else (1,0,0))
    torus('Upper rim cane','bamboo',(0,0,.064),radius,.006)
    torus('Lower rim cane','split',(0,0,.054),radius,.004)
    torus('Foot hoop','bamboo',(0,0,.014),.237,.014)
    points=[]
    for i in range(1584):
        t=2*pi*i/1584;p=132*t
        rr=radius+.006*cos(p)
        points.append((rr*cos(t),rr*sin(t),.059+.009*sin(p)))
    tube('Continuous wrapped edge binding','split',points,.0025,True,6)
    leaf_scatter(-.015,0,.033,.223,980)

def tea_wok():
    # Octagonal wooden casing surrounds a genuine circular aperture.
    n=96;outer=[];inner=[]
    for i in range(n):
        t=i*2*pi/n;c,s=cos(t),sin(t)
        scale=min(.44/max(abs(c),1e-8),.39/max(abs(s),1e-8),.735/max(abs(c)+abs(s),1e-8))
        outer.append((scale*c,scale*s));inner.append((.326*c,.326*s))
    for i in range(8):
        v=[];f=[]
        for j in range(13):
            k=(i*12+j)%n
            for points,z in [(outer,.69),(inner,.69),(inner,.720),(outer,.720)]:
                x,y=points[k];v.append((x,y,z))
        for j in range(12):
            for t in range(4):
                a=j*4+t;b=j*4+(t+1)%4;f.append((a,b,b+4,a+4))
        mesh('Segmented heat shield',v,f,'iron')
    for x in [-.32,.32]:
        for y in [-.27,.27]:
            box('Recessed foot','iron',(x,y,.049),(.115,.115,.098),.014)
    box('Enclosed heat cabinet','coal',(0,0,.266),(.78,.665,.30),.025)
    for k in range(11):
        x=(k-5)*.069
        box('Front cabinet stave','teak',(x,-.342,.40),(.064,.025,.555),.004)
    for y in [-.24,-.145,-.05,.045,.14,.235]:
        for x in [-.397,.397]:box('End stave','teak',(x,y,.4),(.022,.087,.55),.004)
    for z in [.113,.668]:
        for y in [-.343,.343]:box('Cabinet rail','iron',(0,y,z),(.82,.025,.035),.005)
        for x in [-.398,.398]:box('Cabinet end rail','iron',(x,0,z),(.025,.675,.035),.005)
    # The cabinet backer ends below the bowl.
    lathe('Hand seasoned concave iron pot','iron',(0,0,.720),
          [(0,-.201),(.055,-.198),(.14,-.168),(.23,-.115),(.30,-.047),(.33,-.010),(.34,-.004),(.342,.003),(.338,.006),(.326,.002),(.297,-.038),(.225,-.103),(.15,-.15),(.07,-.181),(0,-.186)],112)
    box('Thermostat plate','navy',(.19,-.361,.475),(.213,.014,.143),.009)
    rod('Dial control','iron',(.19,-.365,.474),(.19,-.392,.474),.039,segments=36)
    box('Dial index','ivory',(.19,-.394,.489),(.004,.003,.024),.001)
    for j in range(13):
        t=pi*(.12+j*.76/12)
        box('Graduation','ivory',(.19+.05*cos(t),-.370,.474+.05*sin(t)),(.002,.004,.009),.0007,rot=(0,-t+pi/2,0))
    for k in range(6):box('Louvre fin','iron',(-.18,-.365,.325+k*.027),(.207,.022,.014),.004)
    for x in [-.26,-.10,.10,.28]:bolt((x,-.356,.60),.006,(0,-1,0))
    leaf_scatter(0,0,.537,.064,70)

def umbrella_frame():
    for x in [-.28,.28]:
        for y in [-.19,.19]:
            rail('Splayed workbench leg','teak',(x*1.15,y*1.15,.006),(x,y,.463),.046,.046)
        rail('Apron tenon','teak',(x,-.204,.37),(x,.204,.37),.035,.074)
    for y in [-.183,.183]:box('Mortised apron','teak',(0,y,.369),(.59,.04,.079),.006)
    for k in range(5):box('Bench plank','pine',(0,(k-2)*.094,.443),(.72,.091,.044),.005)
    for side in [-1,1]:
        box('Clamp jaw','teak',(side*.048,0,.50),(.069,.12,.066),.005)
    rod('Vice screw','iron',(-.135,-.03,.497),(.131,-.03,.497),.009)
    rod('Vice slide handle','brass',(-.112,-.08,.49),(-.112,.031,.51),.004)
    rod('Umbrella spindle','bamboo',(0,0,.45),(0,0,.91),.011,segments=32)
    for z in [.68,.876]:lathe('Turned hub','teak',(0,0,z),[(0,0),(.019,0),(.024,.008),(.020,.024),(.012,.028),(0,.028)],36)
    count=28
    def rib(a,t):
        return (.373*t*cos(a),.373*t*sin(a),.889-.028*t-.138*t*t)
    for j in range(count):
        a=2*pi*j/count
        path=[rib(a,i/22) for i in range(23)]
        ribbon('Split bamboo main rib','bamboo',path,.0075,.004,lambda i:(-sin(a),cos(a),0))
        rod('Short umbrella stretcher','split',(.014*cos(a),.014*sin(a),.694),rib(a,.52),.0028,segments=10)
        p=rib(a,.52);rod('Binding at rib pivot','cinnabar',(p[0],p[1],p[2]-.0045),(p[0],p[1],p[2]+.0045),.005,segments=10)
    for i in range(3):
        pts=[rib(2*pi*j/count,.40+.055*i+.032*(j%2)) for j in range(count)]
        tube('Threaded radial ornament','cinnabar' if i!=1 else 'split',pts,.0017,True,8)
    for x in [.19,.24]:
        lathe('Spool of tying thread','teak',(x,-.10,.465),[(0,0),(.022,0),(.022,.005),(.013,.007),(.013,.061),(.023,.063),(.022,.069),(0,.069)],32)
        for k in range(8):torus('Wound silk cord','cinnabar',(x,-.1,.477+k*.006),.015,.0033,segments=20)

def tea_stall():
    for x in [-.67,.67]:
        for y in [-.30,.30]:
            box('Timber post','teak',(x,y,.9325),(.059,.059,1.865),.005)
            box('Raised iron shoe','iron',(x,y,.044),(.073,.073,.088),.006)
    for z in [.15,.82]:
        for y in [-.31,.31]:box('Mortised sill','teak',(0,y,z),(1.40,.064,.075),.006)
    for j in range(21):
        x=(j-10)*.063
        box('Bamboo counter front','bamboo',(x,-.313,.477),(.06,.016,.578),.003)
    for x in [-.667,.667]:
        for k in range(8):
            box('End panel','teak',(x,(k-3.5)*.075,.484),(.024,.070,.585),.004)
    for j in range(5):box('Serving counter','pine',(0,(j-2)*.154,.865),(1.48,.15,.054),.005)
    for y in [-.37,.37]:
        box('Eaves rail','teak',(0,y,1.901),(1.56,.046,.046),.004)
    for x in [-.67,0,.67]:
        for y in [-.37,.37]:
            rail('Sloping rafter','bamboo',(x,0,2.061),(x,y,1.865),.036,.030)
    rod('Ridge pole','bamboo',(-.80,0,2.095),(.80,0,2.095),.021)
    for s in [-1,1]:
        v=[];f=[]
        for j in range(49):
            x=-.81+1.62*j/48
            for k in range(15):
                t=k/14;v.append((x,s*t*.44,2.116-.228*t-.023*sin(pi*t)+.006*cos(j*pi/4)*sin(t*pi)))
                if j and k:
                    a=j*15+k;f.append((a-16,a-1,a,a-15))
        ob=mesh('Woven market canopy',v,f,'indigo',True);mod=ob.modifiers.new('Stitched thickness','SOLIDIFY');mod.thickness=.003
        for j in range(9):
            x0=-.81+j*.18
            v=[];f=[]
            for k in range(13):
                x=x0+.18*k/12;v.extend([(x,s*.44,1.888),(x,s*.444,1.805-.014*sin(pi*k/12))])
                if k:f.append((2*k-2,2*k-1,2*k+1,2*k))
            mesh('Short indigo valance',v,f,'indigo',True)
            tube('Cream stitched valance hem','canvas',v[1::2],.0028,sides=8)
    for i in range(3):
        x=-.43+i*.14;y=.12
        lathe('Glazed tea sample jar','clay',(x,y,.893),[(0,0),(.044,0),(.052,.011),(.057,.101),(.045,.118),(.039,.125),(0,.125)],40)
        lathe('Wooden lid','teak',(x,y,1.015),[(0,0),(.042,0),(.044,.009),(.039,.014),(.013,.016),(.013,.028),(0,.031)],32)
    for x in [-.23,-.08,.07,.22]:
        lathe('Tasting cup','porcelain',(x,-.18,.893),[(0,0),(.018,0),(.021,.006),(.032,.041),(.032,.046),(.029,.046),(.017,.010),(0,.008)],40)
        lathe('Infused tea','tea',(x,-.18,.930),[(0,0),(.027,0),(.027,.001),(0,.001)],32)
    x=.39;y=.046
    for z,prof in [(.893,[(0,0),(.071,0),(.087,.010),(.083,.015),(.03,.005),(0,.006)]),(.901,[(0,0),(.034,0),(.062,.04),(.067,.068),(.064,.07),(.03,.015),(0,.01)]),(.960,[(0,0),(.06,0),(.058,.007),(.022,.017),(.016,.03),(.022,.038),(0,.039)])]:
        lathe('Lidded gaiwan and saucer','porcelain',(x,y,z),prof,48)
    for j in range(3):torus('Celadon ware band','clay',(x,y,.947+j*.005),.063+j*.001,.0014,segments=48)

    # A double-sided textile banner in front of the posts. The two characters are drawn
    # here as original centreline strokes. No system font or bitmap is required.
    bx=-.42
    for xy in [[(-.542,-.338,1.897),(-.542,-.338,1.778)], [(-.298,-.338,1.897),(-.298,-.338,1.778)]]:
        tube('Tea banner hanging cord','rope',xy,.002)
    rod('Banner crossbar','bamboo',(-.565,-.338,1.775),(-.275,-.338,1.775),.005)
    v=[];faces=[]
    for j in range(21):
        for k in range(9):
            v.append((bx+(k/8-.5)*.241,-.344+.008*sin(j*.39)*(1-k/22),1.769-j*.0200))
            if j and k:
                q=9*j+k;faces.append((q-10,q-1,q,q-9))
    flag=mesh('Cotton hanging shop sign',v,faces,'canvas',True)
    thick=flag.modifiers.new('Two sided cotton','SOLIDIFY');thick.thickness=.0014
    # Normalized pen paths for 春 and 茶, from top to bottom.
    spring=[[(.20,.22),(.83,.20)],[(.15,.36),(.85,.34)],[(.08,.50),(.93,.47)],[(.45,.09),(.40,.36),(.32,.53),(.13,.69)],[(.56,.43),(.70,.60),(.90,.68)],[(.32,.62),(.32,.93)],[(.31,.62),(.69,.62),(.68,.94)],[(.33,.76),(.65,.75)],[(.33,.9),(.67,.90)]]
    tea=[[(.12,.23),(.87,.20)],[(.35,.10),(.37,.33)],[(.68,.08),(.64,.32)],[(.48,.34),(.38,.47),(.14,.61)],[(.49,.35),(.66,.48),(.87,.53)],[(.25,.65),(.75,.63)],[(.50,.52),(.50,.95)],[(.38,.70),(.19,.88)],[(.60,.70),(.78,.87)]]
    for zn,glyph in [(1.739,spring),(1.553,tea)]:
        for stroke in glyph:
            pts=[]
            for gx,gy in stroke:
                z=zn-gy*.15;j=(1.769-z)/.020
                x=bx+(gx-.5)*.165;k=((x-bx)/.241+.5)*8
                pts.append((x,-.348+.008*sin(j*.39)*(1-k/22),z))
            tube('Printed tea lettering','indigo',pts,.0025,sides=6)
