"""A short stranded conductor bearing a closed, eccentric glaze-ice accretion."""
from math import sin, cos, exp, pi, tau, sqrt
from random import Random
from mathutils import Vector, noise
from shapes import Batch, material

def wire_glaze():
    rng=Random(20240206)
    steel,wire,ice,bubbles=Batch(),Batch(),Batch(),Batch()
    def axis(x):
        return Vector((x,.014*sin(5.2*x)+.038*x,.112+.267*x*x+.072*x))
    core_mat=material('Galvanized core',(.162,.175,.18),.42)
    alloy=material('Drawn aluminium strands',(.47,.51,.52),.34)
    for mat in (core_mat,alloy):
        mat.node_tree.nodes.get('Principled BSDF').inputs['Metallic'].default_value=.88
    for radius,n,r,rot,mat in [(0,1,.00245,0,steel),(.00465,6,.00238,-1,steel),(.00920,12,.00242,1,wire)]:
        for k in range(n):
            points=[]
            for i in range(361):
                x=-.266+.536*i/360;a=k*tau/n+rot*x*tau/.116
                points.append(axis(x)+Vector((0,radius*cos(a),radius*sin(a))))
            mat.tube(points,[r]*len(points),12)
    steel.object('Inner strand and six helices',core_mat,True)
    wire.object('Twelve aluminium outer strands',alloy,True)
    # Pendant roots overlap only at their shoulders. Each deforms the same
    # outer surface as the upper ice jacket, allowing light through their necks.
    pendants=[(-.160,.024,.0069),(-.126,.051,.0087),(-.109,.016,.0057),
              (-.051,.026,.0103),(-.023,.080,.0138),(-.007,.033,.0061),
              (.057,.045,.0094),(.089,.018,.007),(.129,.059,.0116),(.167,.024,.0064)]
    def margin(a,left):
        if left:return -.214+.013*sin(2*a+.4)+.009*cos(5*a)+.004*sin(9*a)
        return .201+.015*sin(a-.62)-.026*exp(-((a-pi)/.63)**2)+.006*sin(5*a+.3)
    def surface(x,a,lip):
        ny,nz=cos(a),sin(a)
        c=axis(x)
        topwind=.5+.5*cos(a-2.74)
        coarse=noise.noise(Vector((x*23,ny*1.8,nz*1.8)))
        grain=noise.noise(Vector((x*103,ny*7,nz*7)))
        # Partly exposed outer strands, millimetre-scale frozen rivulets and dense clear ice.
        thickness=(.0024+.0148*topwind**1.65+.0039*(.5+.5*sin(14*x+.4))+
                   .00225*coarse+.0009*grain+.0015*exp(-((sin(a+15*x+.4))/.19)**2))
        r=.01105+lip*max(.0014,thickness)
        down=(a-1.50*pi+pi)%tau-pi
        length=0;bulb=0;drift=0;lean=0
        for root,h,width in pendants:
            dx=(x-root)/width
            if abs(dx)>3.5:continue
            angle=down-.11*sin(6*root+1)-.09*dx
            # Rounded shoulders blend into a steeper pointed runback.
            g=exp(-(dx*dx+.98*(angle/.37)**2))
            fraction=.24*g+.76*g**2.28
            l=h*fraction
            length+=l
            # Small tilted shoulders and interrupted growth ribs follow the runoff.
            bend=sin(root*83)
            drift+=l*(.12+.24*bend)*fraction
            lean+=l*(.07+.24*cos(root*69))*fraction
            ripple=(.00075+.00055*bend)*sin(l*690+2.3*dx+5*angle)*g*(1-g)
            bulb+=ripple
            bulb+=.0026*g
        return (c.x+drift,c.y+(r+bulb)*ny-lean,c.z+(r+bulb)*nz-length)
    segments,rings=180,486
    def end_loop(left,inside=False):
        row=[]
        for j in range(segments):
            a=j*tau/segments;x=margin(a,left);c=axis(x)
            if inside:pt=c+Vector((0,.0108*cos(a),.0108*sin(a)))
            else:pt=surface(x,a,.25)
            row.append(ice.vert(pt))
        return row
    first=end_loop(True)
    prev=first
    for i in range(1,rings):
        t=i/rings;row=[]
        for j in range(segments):
            a=j*tau/segments;x=(1-t)*margin(a,True)+t*margin(a,False)
            lip=.25+.75*min(1,min(t,1-t)*62)**.70
            row.append(ice.vert(surface(x,a,lip)))
        ice.strip(prev,row);prev=row
    last=end_loop(False);ice.strip(prev,last)
    inner_left=end_loop(True,True);inner_right=end_loop(False,True)
    ice.strip(inner_left,first);ice.strip(last,inner_right);ice.strip(inner_right,inner_left)
    ice.object('Windward glaze sheath and integrated runback pendants',
               material('Dense clear glaze',(.78,.91,.92),.135,.94,1.31),True)
    # Trapped air trails concentrate near a few freezing fronts, leaving areas
    # of clear ice between them. The exposed aluminium is visible at both ends.
    for _ in range(43):
        xc=rng.uniform(-.178,.164);ac=rng.uniform(1.75,4.43)
        for j in range(rng.randint(5,20)):
            x=xc+rng.gauss(0,.0048);a=ac+rng.gauss(0,.12)
            outer=Vector(surface(x,a,1));inner=axis(x)+Vector((0,.0120*cos(a),.0120*sin(a)))
            p=inner.lerp(outer,rng.uniform(.29,.86))
            r=rng.uniform(.00016,.00059)
            bubbles.ellipsoid(p,(r*rng.uniform(.9,1.7),r*.83,r*rng.uniform(.68,1.07)),10,6)
    bubbles.object('Arrested air trails',material('Air inclusions',(.67,.76,.78),.24,.30),True)
