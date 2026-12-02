"""Localized rain interacting with flagstones, clay roof tiles and a lake shore."""
from math import sin,cos,sqrt,exp,atan2,tau,pi
from random import Random
from shapes import Batch,material
from matter import grid,shell,tile_block,finish_grain,water

from paving import paving

def eaves():
    rng=Random(1705); clay=[Batch(),Batch(),Batch()];liquid=Batch()
    for lane in range(-2,3):
        cx=lane*.115
        for k in range(2):
            y0=-.145+.131*k-.009*cos(3*lane)
            def trough(u,v):
                x=(u-.5)*.117
                return cx+x,y0+.175*v,.13+.29*(y0+.175*v)+.035*(2*u-1)**2+.009*k+.001*sin(u*13+v*2+lane)
            shell(clay[(lane+k)%3],25,20,trough,.009)
        if lane<2:
            for k in range(2):
                y0=-.139+.132*k
                def ridge(u,v):
                    a=(u-.5)*pi
                    return cx+.057+.035*sin(a),y0+.179*v,.151+.29*(y0+.179*v)+.039*cos(a)+.009*k
                shell(clay[(lane+k+1)%3],26,18,ridge,.009)
        end=-.145-.009*cos(3*lane)
        z=.13+.29*end+.001*sin(6.5+lane)
        # A shallow wetted ribbon broadens in the trough and then curls under the lip.
        def rivulet(u,v):
            yy=.052+(end-.052)*v
            half=.0012+.0021*sin(pi*v)**.73+.0013*v
            dx=(2*u-1)*half+.0007*sin(v*7+lane)
            dz=.13+.29*yy+.035*(dx/.0585)**2+.001*sin((dx/.117+.5)*13+lane)
            return cx+dx,yy,dz+.00034+.0008*(1-(2*u-1)**2)
        shell(liquid,13,44,rivulet,.00029)
        length=.021+.010*cos(lane*2)
        # Interpolate the water profile smoothly through its pinched neck and rounded bulb.
        keys=[(0,.0031),(.16,.0024),(.42,.00125),(.59,.0021),(.73,.00345),(.83,.00385),(.91,.0032),(.97,.00195),(1,.00012)]
        centers=[];radii=[]
        for j in range(53):
            t=j/52
            i=next((k for k in range(len(keys)-1) if t<=keys[k+1][0]),len(keys)-2)
            ta,ra=keys[i];tb,rb=keys[i+1];f=(t-ta)/(tb-ta)
            radius=ra+(rb-ra)*(f*f*(3-2*f))
            centers.append((cx+.0007*sin(7+lane),end-.0008-.0022*sin(pi*t/2),z+.00024-length*t))
            radii.append(radius)
        liquid.tube(centers,radii,30)
        if lane in (-2,0,1):
            r=.0037
            liquid.ellipsoid((cx,end-.004,z-length-.015-.012*(lane+1)),(r,r,r*1.23),24,14)
    for i,b in enumerate(clay):
        finish_grain(b,'Weathered grey fired tile '+str(i),(.037+.008*i,.043+.009*i,.041+.008*i),.59,.085,129+i,.24)
    liquid.object('Channels, necks and released rain',water(),True)
