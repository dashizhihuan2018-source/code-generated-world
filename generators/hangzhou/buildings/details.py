"""Exterior joinery, structural skins, roof build-ups and hardware, authored in metres."""
import math
from mesh import add,sub,mul,unit,cross

def plate(m,x,y,z,w,d,h,mat, bevel=.012):
    m.block((x,y,z),(w,d,h),mat,b=bevel)

def wall(m,w,h,holes=(),finish='lime',thick=.22):
    # Front is local -Y. Cut the substrate and its finish around each rough opening.
    xs=sorted({-w/2,w/2,*[x+s*a/2 for x,z,a,b in holes for s in (-1,1)]})
    zs=sorted({0,h,*[v for x,z,a,b in holes for v in (z,z+b)]})
    rects=[]
    for l,r in zip(xs,xs[1:]):
        for lo,hi in zip(zs,zs[1:]):
            if any(x-a/2<(l+r)/2<x+a/2 and z<(lo+hi)/2<z+b for x,z,a,b in holes):continue
            rects.append((l,r,lo,hi))
            plate(m,(r+l)/2,thick/2,(lo+hi)/2,r-l,thick,hi-lo,'mortar' if finish in ('brick','stone','cedar','greenwood') else finish,0)
    if finish not in ('brick','stone','cedar','greenwood'):return
    row={'brick':.101,'stone':.267,'cedar':.198,'greenwood':.18}[finish]
    length={'brick':.257,'stone':.52,'cedar':2.27,'greenwood':2.1}[finish]; seam=.009 if finish!='stone' else .018
    # Lay running courses continuously across wall slivers around jambs.
    for k in range(math.ceil(h/row)):
        lo=k*row;hi=min(h,lo+row);x=-w/2-(.5*length if k%2 else 0)
        while x<w/2:
            r=x+length*(m.rng.uniform(.65,1.4) if finish=='stone' else 1)
            for l0,r0,z0,z1 in rects:
                a,b=max(x,l0),min(r,r0);c,d=max(lo,z0),min(hi,z1)
                if b-a<seam+.005 or d-c<seam+.005:continue
                depth=m.rng.uniform(.027,.045)
                if finish=='stone':
                    # Fractured ashlar has four roughly dressed faces and chipped arrises.
                    left,right=a+seam/2,b-seam/2;low,high=c+seam/2,d-seam/2
                    cham=min(.042,(right-left)*.14,(high-low)*.16)*m.rng.uniform(.45,1)
                    poly=[(left+cham,low),(right-cham*.63,low),(right,low+cham*.59),(right,high-cham*.76),(right-cham,high),(left+cham*.52,high),(left,high-cham*.59),(left,low+cham)]
                    face=[(px,-depth,pz) for px,pz in poly]
                    back=[(px,0,pz) for px,pz in poly]
                    shade=m.tint('stone');off=(m.rng.random(),m.rng.random())
                    m.face(face,'stone',shade,uv_offset=off)
                    for idx in range(len(poly)):
                        nex=(idx+1)%len(poly);m.face([face[nex],face[idx],back[idx],back[nex]],'stone',shade,uv_offset=off)
                else:plate(m,(a+b)/2,-depth/2,(c+d)/2,b-a-seam,depth,d-c-seam,finish,0)
            x=r


def door(m,x,z,w=1,h=2.07,paint='oak'):
    with m.frame((x,0,z)):
        plate(m,0,.075,h/2,w,.055,h,'ebony')
        for i in range(7):
            plate(m,-w/2+.075+(i+.5)*(w-.15)/7,.023,h/2,(w-.15)/7-.004,.044,h-.09,paint,.004)
        for s in [-1,1]:
            plate(m,s*(w/2-.031),-.031,h/2,.062,.152,h+.03,'ebony',.005)
        plate(m,0,-.03,h+.014,w+.12,.16,.085,'ebony')
        for v in [.23,h-.24]:
            plate(m,0,-.010,v,w-.17,.05,.105,paint,.005)
            plate(m,-w*.29,-.044,v,w*.31,.018,.056,'iron',.005)
            for dx in [-.08,.02]:
                m.tube((-w*.29+dx,-.055,v),(-w*.29+dx,-.068,v),.013,'iron',8)
        plate(m,w*.29,-.036,.99,.070,.025,.188,'brass',.006)
        m.beam((w*.29,-.052,1.01),(w*.29,-.123,1.01),.022,.026,'brass')
        m.beam((w*.29,-.123,1.01),(w*.29-.095,-.123,1.01),.026,.025,'brass')
        plate(m,0,-.095,.020,w+.08,.32,.040,'basalt',.005)


def panel(m,points,thick,material):
    n=unit(cross(sub(points[1],points[0]),sub(points[2],points[0])))
    if n[2]<0:points=points[::-1];n=mul(n,-1)
    bottom=[sub(p,mul(n,thick)) for p in points]
    m.face(points,material);m.face(bottom[::-1],material)
    for i,p in enumerate(points):
        j=(i+1)%len(points);m.face([p,bottom[i],bottom[j],points[j]],material)


def steps(m,x,y,z,w,n=3):
    for i in range(n):
        hi=z*(i+1)/n;plate(m,x,y-(n-i-.5)*.27,hi/2,w,.29,hi,'stone')

def arch(m,cx,y,base,r,band,depth,material='sandstone',count=17):
    # Voussoirs are individual closed wedge prisms in the vertical XZ plane.
    for i in range(count):
        a=i*math.pi/count+.004;b=(i+1)*math.pi/count-.004
        ring=[(cx+rad*math.cos(t),base+rad*math.sin(t)) for rad,t in [(r,a),(r+band,a),(r+band,b),(r,b)]]
        front=[(x,y-depth/2,z) for x,z in ring];back=[(x,y+depth/2,z) for x,z in ring];sh=m.tint(material)
        m.face(front,material,sh);m.face(back[::-1],material,sh)
        for j in range(4):
            k=(j+1)%4;m.face([front[j],back[j],back[k],front[k]],material,sh)
