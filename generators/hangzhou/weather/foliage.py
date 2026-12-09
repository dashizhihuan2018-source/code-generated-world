"""Parametric shield leaf and tea shoot; droplets and frost grow on their surfaces."""
from math import sin,cos,pi,tau,sqrt,exp
from random import Random
from mathutils import Vector
from shapes import Batch,material
from matter import water

def lotus():
    rng=Random(3301)
    leaf,veins,petiole,drops=Batch(),Batch(),Batch(),Batch()
    def surface(r,a):
        edge=1+.07*sin(5*a+.3)+.046*cos(8*a-.7)+.016*sin(17*a)
        fold=sin(10*a+.72*sin(3*a)+.59*r)
        z=.078+.023*r**1.52+.0095*r**1.7*fold+.008*r*cos(a-.5)+.0017*r*sin(a*24+2*r)
        return Vector((.122*edge*r*cos(a)-.012*r*r,.102*edge*r*sin(a),z))
    n=240;middle=leaf.vert(surface(0,0),(.116,.221,.061));last=None
    for j in range(1,73):
        r=j/72
        row=[]
        for i in range(n):
            a=tau*i/n;f=(.7+.22*cos(10*a+.6*r)+.10*sin(39*a+r*17))*(.95+.05*cos(r*17+3*a))
            row.append(leaf.vert(surface(r,a),(.073*f+.012*r,.239*f+.016*r,.102*f)))
        if last:leaf.strip(row,last)
        else:leaf.f.extend((middle,row[i],row[(i+1)%n]) for i in range(n))
        last=row
    low=[leaf.vert(Vector(leaf.v[i])-Vector((0,0,.00055)),(.075,.155,.071)) for i in last]
    leaf.strip(low,last)
    base=leaf.vert((0,0,.077),(.071,.15,.064))
    leaf.f.extend((base,low[(i+1)%n],low[i]) for i in range(n))
    leaf.object('Wavy peltate lamina',material('Waxy jade leaf',(.1,.28,.1),.59,paint=True),True)
    for i in range(19):
        angle=i*tau/19+.07*sin(i)
        def main(t):return angle+.087*t*sin(2*angle+.3)
        pts=[surface(.035+.93*j/30,main(j/30))+Vector((0,0,.00021)) for j in range(31)]
        veins.tube(pts,[.00057*(1-.86*j/30) for j in range(31)],7)
        for j in range(2,9):
            t=j/10;a=main(t)
            for side in [-1,1]:
                end=min(.97,t+.16)
                pts=[surface(t+(end-t)*q/9,a+side*.119*(q/9)**.87)+Vector((0,0,.00009)) for q in range(10)]
                veins.tube(pts,[.00018*(1-.88*q/9) for q in range(10)],5)
    veins.object('Radiating primary and forked veins',material('Leaf nerves',(.181,.329,.122),.59),True)
    petiole.tube([(.020,-.008,0),(.013,-.006,.03),(.005,-.003,.06),(0,0,.078)],[.0033,.0035,.0039,.0049],24)
    petiole.object('Underside petiole',material('Lotus petiole',(.125,.209,.068),.56),True)
    samples=[(.052,1,.0057),(.17,5,.0031),(.31,4.16,.0038),(.58,.73,.00325)]
    occupied=[]
    for _ in range(430):
        samples.append((sqrt(rng.random())*.97,rng.random()*tau,rng.uniform(.00048,.0019)**1))
    for r,a,sz in samples:
        p=surface(r,a)
        if any((p-q).length<1.15*(sz+other) for q,other in occupied):continue
        occupied.append((p,sz))
        drops.ellipsoid(p+Vector((0,0,sz*.83)),(sz*1.04,sz,sz*.94),20 if sz>.002 else 12,12 if sz>.002 else 8)
    drops.object('Condensation and coalesced beads',water(),True)

def tea():
    rng=Random(1419)
    leaf,veins,branch,bud,crystals=Batch(),Batch(),Batch(),Batch(),Batch()
    frost_grains=Batch()
    path=lambda t: Vector((.012*t+.005*sin(3*t),.006*t,.099*t))
    branch.tube([path(i/16) for i in range(17)],[.0022*(1-.69*i/16) for i in range(17)],16)
    branch.object('Young tea shoot',material('Tea bark',(.159,.184,.058),.53),True)
    for k,(t,a,L,W,tip) in enumerate([(.25,3.83,.061,.013,.018),(.45,.09,.067,.016,.022),(.61,2.65,.058,.012,.025),(.78,5.37,.043,.009,.029),(.91,2.0,.028,.005,.023)]):
        org=path(t);direction=Vector((cos(a),sin(a),0));side=Vector((-sin(a),cos(a),0))
        def point(s,v):
            tooth=1-.049*(1-abs((s*31)%1*2-1))**2*abs(v)**4
            w=(.026+.974*sin(pi*s)**.80)*W*tooth
            return org+direction*(L*s)+side*(w*v+.002*s*s*sin(a)) +Vector((0,0,tip*s+.006*sin(pi*s)-.0039*abs(v)**1.18*sin(pi*s)+.0013*v*sin(4*s+k)))
        last=None
        for j in range(127):
            s=j/126;row=[]
            for i in range(15):
                v=i/7-1;f=.70+.20*(1-abs(v))+.12*sin(pi*s)+.07*sin(17*s+v)
                row.append(leaf.vert(point(s,v),((.061+.012*k)*f,(.177+.027*k)*f,.064*f)))
            if last:leaf.strip(row,last,False)
            last=row
        veins.tube([point(j/28,0)+Vector((0,0,.00016)) for j in range(29)],[.00038*(1-.84*j/28) for j in range(29)],8)
        for j in range(1,10):
            for sign in [-1,1]:
                pts=[point(.067+j*.080+.099*q/9,sign*.91*q/9)+Vector((0,0,.000085)) for q in range(10)]
                veins.tube(pts,[.00015*(1-.83*q/9) for q in range(10)],6)
        # Crystals nucleate in patchy colonies well inside the serrated rim.
        # The apex stays exposed and flattened micrograins follow the leaf slope.
        for colony in range(67):
            s0=rng.uniform(.075,.86)
            v0=rng.choice((-1,1))*rng.uniform(.17,.84)
            spread=rng.uniform(.018,.073)
            for _ in range(rng.randint(14,29)):
                s=max(.042,min(.89,rng.gauss(s0,spread*.39)))
                v=max(-.92,min(.92,rng.gauss(v0,spread*2.4)))
                p=point(s,v)
                size=rng.uniform(.00009,.00032)*(1-.26*s)
                frost_grains.ellipsoid(p+Vector((0,0,size*.27)),(size*1.15,size*.80,size*.58),6,4)
                if rng.random()<.12:
                    length=size*rng.uniform(1.0,1.78)
                    crystal_tip=p+direction*(length*rng.uniform(-.80,.80))+side*(length*rng.uniform(-.8,.8))+Vector((0,0,length*.44))
                    crystals.blade(p,crystal_tip,size*.26,size*.13,tilt=rng.uniform(-1.3,1.3),small=True)
    leaf.object('Serrate alternate tea leaves',material('Tea foliage',(.1,.25,.08),.50,paint=True),True)
    veins.object('Tea midribs and lateral veins',material('Young veins',(.168,.278,.080),.54),True)
    for k in range(3):
        a=k*tau/3
        bud.blade(path(.93)+Vector((.0009*cos(a),.0009*sin(a),0)),path(1)+Vector((.0012*cos(a),.0012*sin(a),.011-k*.0018)),.0023,.0010,a)
    bud.object('Folded apical bud',material('Bud scales',(.31,.40,.125),.60),True)
    frost_grains.object('Submillimetre frost colonies',material('Granular frost',(.59,.72,.70),.52,.20),True)
    crystals.object('Edge-bound hoarfrost microcrystals',material('Frost on tea',(.79,.89,.91),.29,.35),False)
