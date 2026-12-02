"""Procedural contextual terrain used only when photographing the atmospheric volumes."""
from math import sin,cos,exp
from shapes import Batch,material
from matter import grid
from skies import PARAM
from mathutils import noise,Vector

def surroundings(slug):
    dims,step,_=PARAM[slug];unit=dims[0]*step/2
    def patch(name,nx,ny,surface,col,rough):
        mesh=Batch()
        grid(mesh,nx,ny,lambda u,v: tuple(value*unit for value in surface(u,v)))
        return mesh.object(name,material(name,col,rough),True)
    if slug=='river-fog':
        def water(u,v):
            x=(u-.5)*11;y=(v-.5)*7
            h=-.066+.00085*sin(143*y+7*x+sin(x*9))+.00071*sin(121*y-31*x)
            return x,y,h
        patch('Photographic setting | river',380,300,water,(.065,.16,.175),.27)
        for i in range(2):
            def bank(u,v):
                x=(u-.5)*11;y=2.0+i+.85*v
                h=(.04+.055*cos(2.6*x+i)+.028*cos(6*x+i)+.01*sin(17*x))*(sin(3.14159*v)**.75)
                return x,y,-.067+h*(i+.52)
            patch('Far river bank '+str(i),190,12,bank,(.11+i*.048,.18+i*.05,.16+i*.055),.90)
    elif slug=='valley-cloud':
        def wooded(u,v):
            x=(u-.5)*10;y=(v-.5)*8
            channel=abs(y-.11*sin(4*x))
            for side,start,length in [(1,-.14,.68),(-1,-.34,.61),(1,.33,.44)]:
                t=max(0,min(1,(x-start)/length))
                offset=.11*sin(4*x)+side*.48*(1-t)**1.35
                channel=min(channel,abs(y-offset)+max(0,abs(x-start-.25*length)-length))
            ridge=(1-exp(-3.6*channel**2))*(.59+.19*cos(3.1*x-2.4*y)+.12*sin(5.2*y+1.1*x))
            folded=(.055*noise.fractal(Vector((x*5,y*5,.71)),.87,2,4)+.012*noise.noise(Vector((x*37,y*37,.82))))*min(channel*3,1)
            return x,y,-.13+ridge+folded
        patch('Photographic setting | wooded valley',405,350,wooded,(.071,.144,.104),.91)
