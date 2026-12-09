"""Shared original fabrication tools for Hangzhou street props."""
from math import pi,cos,sin
from geometry import mesh,tube
def ribbon(name,mat,path,width,thick,lateral):
    vertices=[];faces=[]
    for i,p in enumerate(path):
        dx,dy,dz=lateral(i)
        for u,v in [(-1,-1),(1,-1),(1,1),(-1,1)]:
            vertices.append((p[0]+u*dx*width/2,p[1]+u*dy*width/2,p[2]+u*dz*width/2+v*thick/2))
    for i in range(len(path)-1):
        for j in range(4):
            k=(j+1)%4
            faces.append((4*i+j,4*i+k,4*i+4+k,4*i+4+j))
    faces.extend([(3,2,1,0),tuple(range(len(vertices)-4,len(vertices)))])
    return mesh(name,vertices,faces,mat)

def leaf_scatter(x,y,z,spread,count,seed=42):
    import random,math
    r=random.Random(seed);batches=[([],[]) for _ in range(3)]
    for j in range(count):
        rad=spread*math.sqrt(r.random());pos=r.random()*2*pi
        cx=x+rad*cos(pos);cy=y+rad*sin(pos);cz=z+.003*r.random()+.006*(1-rad/spread)
        angle=r.random()*2*pi;l=r.uniform(.013,.030);w=l*r.uniform(.17,.28)
        v,f=batches[j%3];start=len(v)
        for i in range(7):
            t=i/6;half=w*(.025+sin(pi*t)**.8);xx=(t-.5)*l
            for s in [-1,0,1]:
                yy=s*half+.07*l*sin(pi*t);zz=cz+.003*t*t+.0018*(1-abs(s))*sin(pi*t)
                v.append((cx+xx*cos(angle)-yy*sin(angle),cy+xx*sin(angle)+yy*cos(angle),zz))
        for i in range(6):
            for s in range(2):
                a=start+3*i+s;f.append((a,a+3,a+4,a+1))
    for (v,f),m in zip(batches,['leaf','sprout','chaff']):mesh('Hand picked tea shoots',v,f,m,True)

def braided(name,points,r):
    from mathutils import Vector
    pts=[Vector(p) for p in points];dist=0;phases=[[] for _ in range(3)]
    for i,p in enumerate(pts):
        if i:dist+=(p-pts[i-1]).length
        t=(pts[min(len(pts)-1,i+1)]-pts[max(0,i-1)]).normalized()
        n=t.cross(Vector((0,0,1))).normalized();b=t.cross(n)
        for k in range(3):
            phi=2*pi*(dist/(r*8)+k/3);phases[k].append(p+r*.48*(cos(phi)*n+sin(phi)*b))
    for line in phases:tube(name,'rope',line,.55*r,sides=7)
