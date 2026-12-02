"""Three authored scalar fields; no input images, meshes or volume files."""
import math
import re
import uuid
import numpy as np
import openvdb

PARAM = {
    'river-fog': ((332,160,78),1.5,1181),
    'valley-cloud': ((320,226,126),2.8,2432),
    'shower-cell': ((274,196,286),12.,3743),
}


def smooth(x):
    t=np.clip(x,0,1)
    return t*t*(3-2*t)


class Noise:
    def __init__(self, seed):
        self.cells=np.random.default_rng(seed).uniform(-1,1,(64,64,64)).astype('f')

    def __call__(self,x,y,z):
        i,j,k=(np.floor(v).astype('i') for v in (x,y,z))
        a,b,c=(smooth(v-base) for v,base in zip((x,y,z),(i,j,k)))
        result=0
        for u in (0,1):
            for v in (0,1):
                for w in (0,1):
                    weight=(a if u else 1-a)*(b if v else 1-b)*(c if w else 1-c)
                    result=result+weight*self.cells[(i+u)%64,(j+v)%64,(k+w)%64]
        return result


def river(x,y,z,n):
    field=0
    for i,(cy,length,width,h) in enumerate([(-.19,.70,.105,.041),(-.083,.92,.135,.054),(.097,.82,.14,.068),(.25,.54,.067,.052)]):
        axis=cy+.055*np.sin(4*x+1.9*i)+.021*np.sin(11*x-.7*i)
        top=-.025+.025*np.sin(6*x+i)+.032*n
        d=((x+.03*i)/length)**2+((y-axis)/width)**2+((z-top)/h)**2
        field=np.maximum(field,smooth(.85-d+.91*n)*(.79+.21*np.sin(18*x+4*y+1.4*n+i)))
    return field


def valley(x,y,z,n):
    field=0
    for i,(side,start,length) in enumerate([(1,-.14,.68),(-1,-.34,.61),(1,.33,.44)]):
        t=np.clip((x-start)/length,0,1)
        axis=.11*np.sin(4*x)+side*(.48*(1-t)**1.35)
        center=.12*(1-t)**1.8-.04+.04*np.sin(6*x+i)
        d=((x-start-.25*length)/length)**2+((y-axis)/(.13+.045*t))**2+((z-center)/(.075+.058*t))**2
        field=np.maximum(field,smooth(1.00-d+1.03*n))
    d=(x/.9)**2+((y-.11*np.sin(4*x))/.18)**2+((z+.075-.038*np.sin(5*x))/.083)**2
    return np.maximum(field,smooth(.90-d+.94*n))


def storm(x,y,z,n):
    mass=0
    towers=[(-.27,.09,.01,.32,.29,.41),(-.39,-.05,.23,.21,.19,.40),(-.36,-.02,.53,.14,.15,.20),
            (-.17,.05,.43,.17,.18,.22),(.05,.08,.09,.31,.25,.34),(.23,.0,-.015,.25,.22,.23),
            (.42,.04,-.09,.22,.17,.14),(-.53,.11,-.06,.20,.16,.21),(-.48,-.10,.29,.11,.12,.18)]
    for cx,cy,cz,rx,ry,rz in towers:
        d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2
        mass=np.maximum(mass,smooth(1.14-d+.68*n))
    mass*=smooth((z+.25+.045*n)*24)
    t=np.clip((-z-.17)/.60,0,1)
    curtain=(x-.10-.30*t)/(.34-.14*t)
    rain=smooth(1-curtain**2-((y+.03+.06*t)/.19)**2+.17*n)
    streak=.58+.23*np.cos(x*64+y*38+z*16+1.7*n)+.1*np.sin(y*83+x*41+z*12)
    return np.maximum(mass,rain*streak*.46*smooth((z+.77+.055*n)*12)*smooth((-.14-z)*15))


def generate(slug,target):
    dims,spacing,seed=PARAM[slug]
    noise=Noise(seed)
    size=dims[0]/2
    x,y,z=[(np.arange(v,dtype='f')-(v-1)/2)/size for v in dims]
    x=x[:,None,None];y=y[None,:,None]
    field=np.zeros(dims,dtype='f')
    envelope={'river-fog':river,'valley-cloud':valley,'shower-cell':storm}[slug]
    for k in range(0,dims[2],8):
        zz=z[None,None,k:k+8]
        coarse=noise(x*3.5+7,y*4.5-2,zz*5.8+1)
        mid=noise(x*10.6+coarse,y*11.6-.6*coarse,zz*13+4)
        fine=noise(x*31+mid,y*34,zz*36+3)
        grit=noise(x*73,y*75+fine,zz*77)
        n=.66*coarse+.43*mid+.23*fine+.095*grit
        d=envelope(x+.046*mid,y+.034*coarse,zz+.013*mid,n)
        if slug in {'river-fog','valley-cloud'}:
            d*=smooth(.75+.79*mid+.34*fine+.12*grit)
        border=np.minimum(np.minimum((1-np.abs(x))/.09,(dims[1]/dims[0]-np.abs(y))/.08),(dims[2]/dims[0]-np.abs(zz))/.07)
        d*=smooth(border)*np.clip(.74+.55*n,.07,1.20)
        d[d<.003]=0
        field[:,:,k:k+8]=d
    grid=openvdb.FloatGrid()
    grid.name='density';grid.gridClass=openvdb.GridClass.FOG_VOLUME
    grid.saveFloatAsHalf=True
    grid.transform=openvdb.createLinearTransform(spacing)
    grid.transform.postTranslate(tuple(-(v-1)*spacing/2 for v in dims))
    grid.copyFromArray(field)
    grid['length_unit']='metre'
    openvdb.write(str(target),grids=[grid])
    data=bytearray(target.read_bytes())
    m=re.search(rb'[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}',data[:160])
    if m:
        data[m.start():m.end()]=str(uuid.uuid5(uuid.NAMESPACE_URL,'weather-proc-hz-'+slug)).encode()
        target.write_bytes(data)
