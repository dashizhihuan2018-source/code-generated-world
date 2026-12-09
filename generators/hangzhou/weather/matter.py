"""Common authored materials and watertight parametric surface patches."""
from math import sin,cos,pi,tau
from shapes import Batch,material
from surface_detail import grain

def water():
    return material('Water | fresh rain',(.72,.90,.92),.065,.91,1.333)

def grid(batch,nu,nv,point,flip=False,omit=None):
    rows=[]
    for j in range(nv+1):
        v=j/nv
        row=[batch.vert(point(i/nu,v)) for i in range(nu+1)]
        if rows:
            for i in range(nu):
                if omit and omit((i+.5)/nu,(j-.5)/nv):continue
                face=(rows[-1][i],rows[-1][i+1],row[i+1],row[i])
                batch.f.append(face[::-1] if flip else face)
        rows.append(row)
    return rows

def shell(batch,nu,nv,point,thick):
    a=grid(batch,nu,nv,point)
    def lower(u,v):
        x,y,z=point(u,v);return (x,y,z-thick)
    b=grid(batch,nu,nv,lower,True)
    def perimeter(rows):
        return rows[0]+[r[-1] for r in rows[1:]]+rows[-1][-2::-1]+[r[0] for r in rows[-2:0:-1]]
    batch.strip(perimeter(b),perimeter(a))

def tile_block(b,cx,cy,length,width,z,rough=0):
    outlines=[]
    for inset,h in [(.005,-.055),(.001,-.05),(0,z-.008),(.0015,z-.002),(.005,z)]:
        points=[]
        for sx,sy,a in [(1,1,0),(-1,1,pi/2),(-1,-1,pi),(1,-1,3*pi/2)]:
            r=min(.012,(width/2-inset)*.78,(length/2-inset)*.78)
            for j in range(8):
                t=a+pi/2*j/7
                x=cx+sx*(length/2-inset-r)+r*cos(t);y=cy+sy*(width/2-inset-r)+r*sin(t)
                points.append(b.vert((x,y,h+rough*(sin(34*x+32*y)+.6*sin(49*y-11*x)))))
        if outlines:b.strip(outlines[-1],points)
        outlines.append(points)
    b.f.extend((tuple(reversed(outlines[0])),tuple(outlines[-1])))

def finish_grain(b,name,color,rough,tile,seed,strength):
    obj=b.object(name,material(name,color,rough),True)
    grain(obj,seed,tile,strength,name+' microrelief')
    return obj
