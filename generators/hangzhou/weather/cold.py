"""Bamboo-supported wet snow and a last pocket of hail over a storm drain."""
from math import cos,sin,pi,tau,sqrt,exp
from random import Random
from mathutils import Vector,noise
from shapes import Batch,material
from matter import grid,shell,tile_block,finish_grain,water

def bamboo():
    rng=Random(6310);canes=Batch();rings=Batch();snow=Batch();cord=Batch();grains=Batch();melt=Batch()
    def pole(start,end,r,stops,patches):
        start,end=Vector(start),Vector(end);d=(end-start).normalized()
        up=(Vector((0,0,1))-d*d.z).normalized();side=d.cross(up)
        center=lambda t:start.lerp(end,t)
        points=[center(i/30) for i in range(31)]
        canes.tube(points,[r*(1-.075*i/30) for i in range(31)],48)
        for t in stops:
            sizes=[1.015,1.12,1.14,1.035]
            rings.tube([center(t+v) for v in [-.008,-.002,.003,.010]],[r*(1-.075*t)*v for v in sizes],48)
        for low,high,depth in patches:
            def pos(u,v):
                t=low+(high-low)*u
                taper=.10+.90*sin(pi*u)**.71
                cross=2*v-1
                loose=noise.noise(Vector((t*46,v*3.6,low*9)))
                # Exposed shoulder scours back; downwind crystals extend over the flank.
                angular=cross*(.88+.24*sin(37*t)+.17*sin(97*t)+.25*loose)*taper**.52-.32
                foot=r*(1-.075*t)
                profile=max(0,1-cross*cross)**1.12
                ridge=.56+.20*sin(t*47+1)+.16*loose
                drift=exp(-((t-.434)/.058)**2) if r>.025 else 0
                texture=noise.fractal(Vector((t*102,v*11,4.1)),.8,2,3)
                rr=foot+.00028+taper*profile*max(.0005,(depth*ridge+.012*drift)*max(.26,1-.7*cross)+.0031*texture)
                return center(t)+rr*(up*cos(angular)+side*sin(angular))
            def bare(u,v):
                t=low+(high-low)*u
                return abs(2*v-1)>.70 and noise.noise(Vector((t*135,v*23,2)))>.36
            grid(snow,114,39,pos,omit=bare)
            for j in range(345):
                u=rng.random()
                if j%4:
                    v=rng.choice((.09,.90))+rng.uniform(-.12,.10)
                else:
                    v=rng.uniform(.12,.86)
                rad=rng.uniform(.00065,.0021)*(1.2 if v<.3 else .77)
                pt=pos(u,min(1,max(0,v)))
                if v<0 or v>1:pt+=side*((v-min(1,max(0,v)))*.023)
                grains.ellipsoid(pt,(rad*1.16,rad*.91,rad*rng.uniform(.55,.92)),7,5)
            for j in range(5):
                pt=pos(rng.uniform(.17,.83),.07);rad=rng.uniform(.0008,.0020)
                melt.ellipsoid(pt-Vector((0,0,rad*.57)),(rad,rad,rad*1.14),12,7)
    pole((-.34,0,.153),(.36,.021,.183),.026,[.13,.52,.85],
         [(.043,.247,.013),(.28,.337,.004),(.349,.502,.025),(.541,.642,.006),(.67,.878,.017),(.90,.969,.005)])
    pole((-.11,.027,.0),(.06,.051,.312),.022,[.26,.77],[(.395,.562,.010),(.635,.69,.003),(.76,.944,.008)])
    # Wet granules lodge between the upper turns of the knot in a denser saddle.
    for _ in range(430):
        dx=rng.gauss(-.031,.010);angle=rng.gauss(1.64,.40)
        if not -.060<dx<.002:continue
        radius=rng.uniform(.001,.0031)
        pos=(dx,.022+.047*cos(angle),.171+.039*sin(angle)+rng.uniform(-.0003,.0027))
        grains.ellipsoid(pos,(radius*1.29,radius,radius*.78),8,5)
    # Turns pass over the horizontal rail and around the diagonal support.
    for i in range(6):
        x=-.042+i*.0044;pts=[]
        for j in range(67):
            a=tau*j/66;pts.append((x+.008*sin(a)+.0015*j/66,.022+.047*cos(a),.171+.039*sin(a)))
        cord.tube(pts,[.002]*len(pts),10,lambda j,a:1+.075*cos(3*a+j*.8))
    cord.tube([(-.031,.051,.146),(-.026,.041,.127),(-.018,.031,.117),(-.023,.021,.097)],[.0025,.0023,.002,.0016],11)
    finish_grain(canes,'Golden bamboo epidermis',(.285,.203,.075),.50,.13,619,.13)
    rings.object('Raised culm nodes',material('Node wax',(.307,.247,.119),.57),True)
    cord.object('Lashing and free hemp end',material('Damp hemp',(.132,.080,.039),.72),True)
    finish_grain(snow,'Settled and thawing snow',(.66,.76,.80),.70,.035,421,.63)
    grains.object('Peripheral snow granules',material('Wet granular snow',(.69,.81,.88),.45,.09),True)
    melt.object('Thaw at lower snow lip',water(),True)

def hail():
    rng=Random(8903);frame=Batch();bars=Batch();base=Batch();pellets=Batch();clear=Batch();waterfilm=Batch()
    for x in (-.139,.139):tile_block(frame,x,0,.022,.24,.020)
    for y in (-.110,.110):tile_block(frame,0,y,.262,.020,.020)
    for i in range(9):
        x=(i-4)*.030;tile_block(bars,x,0,.016,.203,.020+.001*cos(i))
    tile_block(base,0,0,.300,.240,-.031)
    finish_grain(frame,'Cast drain frame',(.087,.072,.051),.57,.060,616,.35)
    finish_grain(bars,'Wet oxidized iron bars',(.063,.075,.072),.39,.037,907,.28)
    base.object('Recess under drain slots',material('Drain depth',(.014,.020,.021),.78),True)
    centers=[]
    flaws=Batch()
    for k in range(490):
        x=rng.uniform(-.13,.13);y=rng.uniform(-.10,.096)
        stream=exp(-((y+.043+.22*x)/.049)**2)*exp(-((x+.056)/.105)**2)
        if rng.random()>.07+.87*stream:continue
        r=.0023+.0086*rng.random()**1.7
        across=abs((x+.015)%.030-.015)
        half_slot=across-.008
        if half_slot>r*.90 and abs(y)<.091:
            z=-.032+r*.82
        else:
            z=.020+sqrt(max(0,r*r-max(0,half_slot)**2))*.68
        for qx,qy,qz,qr in centers:
            sep=(x-qx)**2+(y-qy)**2
            if sep<(r+qr)**2:z=max(z,qz+.80*sqrt((r+qr)**2-sep))
        if z>.046:continue
        centers.append((x,y,z,r))
        phase=rng.random()*tau;sx=rng.uniform(.85,1.30);sy=rng.uniform(.76,1.06);sz=rng.uniform(.58,.94)
        core=rng.uniform(.45,.73);offset=Vector((.18*r*cos(phase),.18*r*sin(phase),.045*r))
        lobes=[]
        for _ in range(rng.randrange(3,7)):
            a=rng.uniform(0,tau);b=rng.uniform(.32,2.77)
            lobes.append((Vector((sin(b)*cos(a),sin(b)*sin(a),cos(b))),rng.uniform(.13,.32),rng.uniform(9,26)))
        def outer(a,b):
            unit=Vector((sin(b)*cos(a),sin(b)*sin(a),cos(b)))
            bulge=1+sum(amp*exp(-sharp*(1-unit.dot(axis))) for axis,amp,sharp in lobes)
            bulge+=.043*sin(5*a+phase)*sin(b)**2+.027*cos(5*b-2*a+phase)*sin(b)
            return Vector((r*bulge*sx*unit.x,r*bulge*sy*unit.y,r*bulge*sz*unit.z))
        origin=Vector((x,y,z))
        for batch,fac in [(pellets,core),(clear,1)]:
            o=origin+(offset if batch is pellets else Vector((0,0,0)))
            top=batch.vert(o+outer(0,0)*fac);prev=None;n=26
            for j in range(1,16):
                b=pi*j/16
                row=[batch.vert(o+outer(i*tau/n,b)*fac) for i in range(n)]
                if prev:batch.strip(row,prev)
                else:batch.f.extend((top,row[i],row[(i+1)%n]) for i in range(n))
                prev=row
            bot=batch.vert(o+outer(0,pi)*fac);batch.f.extend((bot,prev[(i+1)%n],prev[i]) for i in range(n))
        if r>.0055:
            a=phase;b0=rng.uniform(.32,.92);length=rng.uniform(.43,1.36)
            for fork in [0,1]:
                path=[]
                for j in range(8):
                    v=j/7; b=b0+length*(v if not fork else .48+v*.49)
                    side=a+.16*sin(b*11+phase)+fork*v*.46
                    path.append(origin+outer(side,b)*.978)
                flaws.tube(path,[r*(.018*(1-j/8)+.002) for j in range(8)],5)
        if .017<z<.030 and half_slot<.001:
            w=min(.0068,r*1.22)
            waterfilm.ellipsoid((x,y,.0209),(w,w*rng.uniform(1.32,2.26),.00049),18,7)
    for i in range(-4,5):
        xx=i*.030
        for y0,length in [(-.076,.045),(-.011,.032)]:
            yy=y0+rng.uniform(-.012,.012);pts=[]
            for j in range(15):
                t=j/14;pts.append((xx+.0031*sin(3.4*t+i),yy+t*length,.0207+.001*cos(i)))
            waterfilm.tube(pts,[.0004+.0012*sin(pi*j/14) for j in range(15)],8)
    pellets.object('Offset milky hail cores',material('Compact graupel',(.47,.60,.62),.44,.19),True)
    clear.object('Lobate and partly melted hail',material('Clear irregular hail rinds',(.69,.83,.84),.19,.95,1.31),True)
    flaws.object('Branching air-filled ice fractures',material('Internal fractures',(.71,.83,.83),.38,.15),True)
    waterfilm.object('Menisci and runoff on grate',water(),True)
