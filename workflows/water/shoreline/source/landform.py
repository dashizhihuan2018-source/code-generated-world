"""Local geomorphic profiles. Coordinates and depths are in metres."""
import numpy as np

def smooth(x):
    v=np.clip(x,0,1)
    return v*v*(3-2*v)


def profiles(kind,x,z):
    if kind in ('seep','ruts'):
        from stillwater import still_depth
        return np.zeros_like(x),still_depth(kind,x,z)
    gx=np.zeros_like(x)
    water=gx.copy()
    meander=.29*np.sin(1.42*z+.3)+.13*np.sin(2.1*z)
    if kind=='spring':
        r=np.hypot((x+.10)/1.48,(z-.03)/1.08)
        depth=.43*(1-r**2)+.26*np.exp(-((x-.48)**2+(z+.26)**2)/.22)
    elif kind=='riffle':
        water=-.087*z+.047*np.tanh((-z-.32)/.19)
        w=.69+.17*np.cos(z*2)+.26*np.exp(-((z-1.25)/.63)**2)
        depth=.23*(1-((x-meander)/w)**2) +.14*np.exp(-((x+.23)**2+(z-.65)**2)/.32)
    elif kind=='steps':
        from falls import water_level
        water=water_level(kind,x,z)
        w=.97+.20*np.sin(2.4*z)
        depth=.20*(1-((x-.14*np.cos(z*1.5))/w)**4)+.10*np.exp(-((z-.95)/.44)**2)
    elif kind=='braid':
        water=-.029*z
        fork=1.04*np.exp(-((z-.05)/1.41)**2)
        centre=.14*np.sin(z*1.64)
        d1=.22*(1-((x-centre-fork)/(.56+.10*np.cos(1.5*z)))**2)
        d2=.29*(1-((x-centre+fork)/.66)**2)
        depth=np.maximum(d1,d2)
    elif kind=='tidepool':
        r=np.hypot((x+.04)/1.33,(z+.08)/1.12)+.08*np.sin(3.4*x+z)+.040*np.cos(4.6*z)
        depth=np.maximum(.46*(1-r**3),.13*(1-((z+.42*np.sin(x*1.8)+.04)/.27)**2)*smooth((x-.53)/.25)-.25*(1-smooth((x-.53)/.25)))
    elif kind=='runnel':
        a=.22*(1-((x-.44*np.sin(z*1.75))/.45)**2)
        b=.115*(1-((x-1.03-.74*np.cos(z*1.21+.19))/.30)**2)
        c=.18*(1-((x-.6)/1.25)**2-((z+.87)/.53)**2)
        depth=np.maximum.reduce([a,b,c]);water=-.013*z
    elif kind=='swash':
        dist=.68*z+.21*x+.23*np.sin(1.25*x)-.14
        water=.018*np.cos(1.2*x-.45*z)
        depth=-.32*dist+.035*np.sin(3.7*x+1.2*z)
    elif kind=='kettle':
        a=np.hypot((x+.40)/.80,(z+.06)/.76)
        b=np.hypot((x-.66)/.51,(z-.40)/.49)
        c=np.hypot((x-.07)/.85,(z-.12-.23*x)/.22)
        depth=np.maximum.reduce([.88*(1-a**3),.53*(1-b**4),.17*(1-c**2)])
    elif kind=='backwater':
        water=-.016*z
        channel=.29*(1-((x+.65-.26*np.sin(z*1.1))/.67)**2)
        oxbow=.51*(1-((x-.37)/1.22)**2-((z-.06)/.86)**2)
        depth=np.maximum(channel,oxbow)
    elif kind=='plunge':
        from falls import edge,water_level
        lip=edge(x,-.65)
        water=water_level(kind,x,z)
        upstream=.23*(1-((x+.10)/.66)**4)
        bowl=.64*(1-((x-.08)/1.17)**2-((z-.53)/1.06)**2)
        outlet=.17*(1-((x-.21-.12*np.sin(z*2.8))/.53)**2)
        depth=np.where(z<lip+.31,upstream,np.maximum(bowl,outlet))
    else:raise ValueError(kind)
    bank_height={'runnel':.105,'swash':.18,'spring':.17,'braid':.17,'backwater':.22,'riffle':.22,
                 'kettle':.27,'tidepool':.25,'plunge':.32,'steps':.30}[kind]
    depth=np.maximum(depth,0)+bank_height*np.tanh(np.minimum(0,depth)/bank_height)
    return water,depth


def outline(x,z,w,l):
    ang=np.arctan2(z/l,x/w)
    radius=(np.abs(2*x/w)**3.8+np.abs(2*z/l)**3.8)**(1/3.8)
    return radius < .945+.027*np.sin(5*ang+.8)+.02*np.cos(3*ang-.6)


def ground_height(kind,x,z,albedo_height):
    target,depth=profiles(kind,x,z)
    if kind in ('seep','ruts'):
        relief=.008*np.sin(7.2*x+3.1*z+.51*np.cos(z*3))+.004*np.sin(12.3*z-6.7*x)
        if kind=='ruts':
            from stillwater import tread,rut_soil,slump_relief
            return -depth+relief+tread(x,z)+rut_soil(x,z)+slump_relief(x,z)+albedo_height*.034
        return -depth+relief+albedo_height*.043
    rock=kind in ('kettle','steps','tidepool','plunge')
    broad=(.48*np.sin(x*2.2+z*1.85)+.28*np.sin(z*4.79-x*1.7)+.17*np.sin(x*7.25+z*3.83)+.07*np.cos(x*13.8-z*8.5))
    ridge=np.abs(np.sin(3.8*x+2.69*z+.62*np.sin(z*3.4)))
    shore=np.clip(-depth+.22,0,1)
    h=target-np.minimum(depth,.98)+(.10 if rock else (.022 if kind=='runnel' else .042))*broad+(.075 if rock else .018)*ridge*shore
    if kind=='plunge':
        from falls import edge
        lip=edge(x,-.65)
        release=smooth((z-lip+.04)/.09)*(1-smooth((z-lip-.23)/.18))*smooth((.75-np.abs(x+.10))/.23)
        h-=release*.67
    if kind in ('plunge','steps'):
        from falls import tooth_height
        h+=tooth_height(kind,x,z)
    if kind=='runnel':
        from sediment import sand_relief
        h+=sand_relief(x,z,depth)
    if kind=='swash':h+=.021*np.sin(13*z+3.6*x+.72*np.sin(x*2.9))
    # Substrate relief is sampled from the selected photographic displacement map.
    displacement_gain={'braid':.029,'runnel':.023}.get(kind,.16 if rock else .081)
    return h+albedo_height*displacement_gain


def waves(kind,x,z,depth):
    if kind in ('seep','ruts'):
        from stillwater import still_waves
        return still_waves(kind,x,z,depth)
    base,_=profiles(kind,x,z)
    amp={'spring':.0048,'riffle':.019,'steps':.025,'braid':.010,'tidepool':.0065,'runnel':.005,
         'swash':.036,'kettle':.004,'backwater':.0065,'plunge':.019}[kind]
    taper=smooth(np.maximum(depth,0)/.15)
    a=np.sin(9.5*z+1.3*x+.68*np.sin(2.4*x+z))
    b=np.sin(17.7*z-6.3*x+1.13*np.sin(z*1.8-x*.9))
    c=np.sin(10.3*x+4.1*z+.74*np.cos(z*2.3))
    h=amp*taper*(.62*a+.24*b+.27*c)
    if kind in ('spring','kettle','backwater'):
        r=np.hypot(x-.29,z+.18)
        h+=.007*np.sin(r*32)*np.exp(-r*1.9)*taper
    if kind=='swash':
        h+=.110*np.exp(-((.70*z+.21*x+.23*np.sin(1.25*x)+.36)/.20)**2)*taper
    return base+h
