"""Rain on flagstones. The waterline follows the local relief and joint network."""
from random import Random
from pathlib import Path
import math
import bpy
import numpy as np
from shapes import Batch, material

def paving():
    rng=Random(4027)
    stones=[]
    for row,widths in enumerate(([.36,.35,.34],[.19,.36,.32,.17],[.36,.35,.34])):
        left=-.54
        for width in widths:
            stones.append((left+width/2,(row-1)*.202,width-.003,.198))
            left+=width+.005

    n=1024
    y,x=np.mgrid[-.318:.318:1024j,-.56:.56:1024j]
    g=np.random.default_rng(413)
    micro=g.normal(0,.00009,x.shape)
    relief=.015+.0017*np.sin(19*x+3*y)+.0013*np.sin(27*y-5*x)+.00045*np.sin(52*y+39*x)
    relief-=.0058*np.exp(-((x+.112)/.22)**2-((y+.045)/.10)**2)
    relief-=.0034*np.exp(-((x-.22)/.14)**2-((y-.07)/.078)**2)
    gap=np.full_like(x,1.)
    for cx,cy,w,h in stones:
        inside=(np.abs(x-cx)<w/2+.003) & (np.abs(y-cy)<h/2+.003)
        edge=np.minimum(w/2-np.abs(x-cx),h/2-np.abs(y-cy))
        gap=np.where(inside,np.minimum(gap,np.maximum(edge,0)),gap)
    relief-=.0019*np.exp(-gap/.013)
    level=.0141
    depth=np.maximum(0,level-relief)
    wet=np.clip((level+.0011-relief)/.0019,0,1)
    # Unequal envelopes, phases and wavenumbers interfere where wave packets meet.
    waves=np.zeros_like(x)
    for cx,cy,radius,wavelength,amp in [
        (-.159,-.051,.083,.018,.00145),(-.076,-.017,.073,.014,.00086),
        (-.101,-.110,.041,.011,.00054),(.028,.023,.13,.025,.00115),
        (.185,.065,.056,.014,.0008),(.246,.028,.085,.020,.00093),
        (-.271,.032,.092,.021,.0006),(.105,-.071,.044,.009,.00047)]:
        dx,dy=x-cx,y-cy;dist=np.hypot(dx,dy)
        phase=2*np.pi*(dist/wavelength+.48*(dist/radius)**1.4)+.31*np.sin(27*dx-12*dy)
        packet=np.exp(-((dist-radius*.66)/(radius*.40))**2)
        waves+=amp*packet*np.sin(phase)*(1+.19*np.sin(19*dx+31*dy))
    height=relief+depth+np.clip(depth/.0014,0,1)*waves+micro*(1-wet)*.6
    rough=np.clip(.73-.61*wet+.042*g.normal(size=x.shape)*(1-.86*wet),.070,.90)
    def sample(a,px,py):
        ix=min(n-1,max(0,round((px+.56)/1.12*(n-1))))
        iy=min(n-1,max(0,round((py+.318)/.636*(n-1))))
        return float(a[iy,ix])
    top=Batch();side=Batch()
    for cx,cy,w,h in stones:
        nx,ny=round(w*360),round(h*360)
        rows=[]
        for j in range(ny+1):
            v=j/ny
            row=[]
            for i in range(nx+1):
                u=i/nx;lx=(u-.5)*w;ly=(v-.5)*h
                # Project just the tiny corner squares onto their bevel arcs.
                rad=.009;ax=max(abs(lx)-w/2+rad,0);ay=max(abs(ly)-h/2+rad,0)
                if ax*ay and math.hypot(ax,ay)>rad:
                    f=rad/math.hypot(ax,ay)
                    lx=math.copysign(w/2-rad+ax*f,lx);ly=math.copysign(h/2-rad+ay*f,ly)
                px,py=cx+lx,cy+ly
                moisture=sample(wet,px,py);tone=(.94+.095*math.sin(38*px+20*py)+.09*rng.random())*(1-.64*moisture)
                row.append(top.vert((px,py,sample(height,px,py)),(.102*tone,.122*tone,.116*tone)))
            if rows:top.strip(rows[-1],row,False)
            rows.append(row)
        outline=rows[0]+[r[-1] for r in rows[1:]]+rows[-1][-2::-1]+[r[0] for r in rows[-2:0:-1]]
        rim=[];low=[]
        for idx in outline:
            xx,yy,zz=top.v[idx]
            rim.append(side.vert((xx,yy,zz)));low.append(side.vert((xx,yy,-.021)))
        side.strip(low,rim);side.f.append(tuple(reversed(low)))
    side.object('Flagstone joints and flanks',material('Basalt sides',(.043,.056,.051),.71))
    mat=material('Porous basalt under a continuous rain film',(.11,.13,.13),.3,paint=True)
    obj=top.object('Capillary front on stone relief',mat,True)
    mesh=obj.data
    uv=mesh.uv_layers.new(name='Waterline coordinates')
    for li,loop in enumerate(mesh.loops):
        px,py,_=mesh.vertices[loop.vertex_index].co
        uv.data[li].uv=((px+.56)/1.12,(py+.318)/.636)
    rgba=np.empty((n,n,4),dtype='f');rgba[:,:,:3]=rough[:,:,None];rgba[:,:,3]=1
    img=bpy.data.images.new('Wetness-dependent stone roughness',width=n,height=n,alpha=False)
    img.colorspace_settings.name='Non-Color';img.pixels.foreach_set(rgba.ravel());img.file_format='PNG';img.pack()
    node=mat.node_tree.nodes.new('ShaderNodeTexImage');node.image=img
    split=mat.node_tree.nodes.new('ShaderNodeSeparateColor')
    mat.node_tree.links.new(node.outputs['Color'],split.inputs[0])
    mat.node_tree.links.new(split.outputs['Green'],mat.node_tree.nodes.get('Principled BSDF').inputs['Roughness'])
    # Water in open joints sits below the stone crown; geometry is restricted to slots.
    joints=Batch()
    for cy in (-.101,.101):
        for j in range(106):
            xx=-.52+j*.010
            if sample(wet,xx,cy)<.70:continue
            row=[joints.vert((xx+a,cy+b,.0108+.0004*math.sin(33*xx))) for a,b in [(0,-.0022),(.010,-.0022),(.010,.0022),(0,.0022)]]
            joints.f.append(tuple(row))
    for cx,cy,w,h in stones:
        xx=cx+w/2+.002
        if xx>.48:continue
        for j in range(20):
            yy=cy-h/2+j*h/20
            if sample(wet,xx,yy)<.72:continue
            row=[joints.vert((xx+a,yy+b,.0109)) for a,b in [(-.002,0),(.002,0),(.002,h/20),(-.002,h/20)]]
            joints.f.append(tuple(row))
    joints.object('Capillary runoff between slabs',material('Dark water in joints',(.026,.041,.041),.12),True)
    beads=Batch()
    for cx,cy in [(-.159,-.051),(.028,.023),(.185,.065),(-.101,-.11)]:
        for i in range(rng.randrange(4,10)):
            a=rng.random()*math.tau;r=rng.uniform(.001,.006);s=rng.uniform(.00045,.00125)
            beads.ellipsoid((cx+r*math.cos(a),cy+r*math.sin(a),level+rng.uniform(.001,.007)),(s,s,s*1.22),12,7)
    beads.object('Rain rebound',material('Rain beads',(.73,.88,.91),.065,.92,1.333),True)
