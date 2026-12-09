"""Deterministic tileable albedo, tangent-space relief, and roughness fields, generated in memory."""
import bpy
import numpy as np
import zlib
from math import pi

FINISH = {
 'bamboo':('reed','#bf9658',0,.51), 'split':('reed','#d1b67b',0,.59),
 'clay':('ceramic','#729b86',.08,.22), 'porcelain':('ceramic','#dfdfc7',.06,.20),
 'indigo':('cloth','#304e63',0,.85), 'ink':('paper','#302d29',0,.41),
 'stone':('stone','#737c74',0,.84), 'rust':('cast','#69503d',.40,.70),
 'petal':('petal','#db8894',0,.49), 'pale':('petal','#eed6c3',0,.52),
 'sprout':('leaf','#779748',0,.61), 'vein':('leaf','#8cab6e',0,.59),
 'water':('ceramic','#39564e',.20,.12),'chaff':('leaf','#496c3a',0,.7),
 'cinnabar':('cloth','#a84338',0,.69),'tea':('ceramic','#a08335',.05,.19),
 'pine': ('wood','#a77146',0,.61), 'teak': ('wood','#815433',0,.53),
 'pine_end': ('endgrain','#ad7952',0,.71), 'teak_end': ('endgrain','#815938',0,.67),
 'sage': ('enamel','#537e71',.28,.40), 'navy': ('enamel','#255165',.33,.39),
 'red': ('enamel','#a34435',.30,.42), 'yellow': ('enamel','#d69c37',.28,.42),
 'ivory': ('enamel','#e1d8bd',.20,.40), 'iron': ('cast','#3b4341',.52,.59),
 'steel': ('brush','#b3b9b4',.82,.32), 'brass': ('brush','#b99452',.73,.35),
 'rubber': ('rubber','#303432',.035,.82), 'rope': ('fiber','#ba9d73',0,.83),
 'canvas': ('cloth','#e6dfc7',0,.8), 'stripe': ('cloth','#3c706b',0,.8),
 'leaf': ('leaf','#608250',0,.66), 'lens': ('lens','#19383d',.46,.12),
 'coal': ('enamel','#26383c',.22,.44), 'white': ('enamel','#f2ead1',.12,.40),
}
materials={}

def field(rng, cells_y, cells_x, n):
    grid=rng.random((cells_y,cells_x),dtype=np.float32)
    x=np.arange(n)*cells_x/n; y=np.arange(n)*cells_y/n
    ix=x.astype(int); iy=y.astype(int); x=x%1; y=y%1
    x=x*x*(3-2*x); y=y*y*(3-2*y)
    a=grid[iy[:,None],ix]; b=grid[iy[:,None],(ix+1)%cells_x]
    c=grid[(iy+1)[:,None]%cells_y,ix]; d=grid[(iy+1)[:,None]%cells_y,(ix+1)%cells_x]
    return ((a*(1-x)+b*x)*(1-y[:,None])+(c*(1-x)+d*x)*y[:,None]).astype('f')

def image(name,data,color_space):
    h,w=data.shape[:2]
    im=bpy.data.images.new(name,w,h,alpha=False)
    im.colorspace_settings.name=color_space
    rgba=np.ones((h,w,4),dtype='f'); rgba[:,:,:3]=data
    im.pixels.foreach_set(rgba.ravel()); im.update(); im.pack()
    return im

def material(key):
    if key in materials:return materials[key]
    family,hexcolor,metal,rough=FINISH[key]
    n=512
    rng=np.random.default_rng(zlib.crc32(key.encode()))
    macro=field(rng,6,6,n); mid=field(rng,37,37,n); grain=rng.random((n,n),dtype='f')
    yy,xx=np.indices((n,n),dtype='f')/n
    color=np.array([int(hexcolor[i:i+2],16)/255 for i in (1,3,5)])
    variation=.94+.11*macro+.035*(grain-.5)
    height=.16*mid+.15*grain; roughmap=rough+.11*(mid-.5)
    if family=='stone':
        chips=np.maximum(0,grain-.58)*.64
        variation=.73+.22*macro+.23*mid+chips+np.maximum(0,.32-grain)*.25
        height=.50*grain+.30*mid;roughmap+=.11*(grain-.45)
    elif family=='reed':
        lines=field(rng,186,8,n);variation=.86+.18*lines+.08*macro
        height=.22*lines+.08*grain
    elif family=='ceramic':
        variation=.93+.12*macro+.015*mid;height=.04*mid+.013*grain
    elif family=='paper':
        fiber=field(rng,144,14,n);variation=.90+.13*macro+.07*fiber;height=.16*fiber+.09*grain
    elif family in ('leaf','petal'):
        variation=.88+.16*macro+.10*field(rng,100,6,n);height=.12*mid+.05*grain
    elif family=='wood':
        broad=field(rng,13,3,n);fiber=field(rng,174,11,n)
        bend=.014*field(rng,7,4,n)+.005*np.sin(2*pi*(xx*2+yy))
        knots=np.zeros_like(yy)
        for cx,cy in [(0.24,.27),(.76,.69)]:
            dx=(xx-cx+.5)%1-.5;dy=(yy-cy+.5)%1-.5
            rr=(dx/.088)**2+(dy/.024)**2
            bend+=.029*np.sign(dy)*np.exp(-rr*.65)*(1-np.exp(-rr*8))
            knots+=np.exp(-rr*6)
        latewood=(.5+.5*np.sin(2*pi*(yy+bend+.006*broad)*36))**9
        variation=.80+.26*broad+.18*fiber-.14*latewood+.08*macro-.40*knots
        height=.24*fiber-.19*latewood+.05*grain-.19*knots
        roughmap+=.10*(broad-.5)+.08*knots
    elif family=='endgrain':
        radius=np.sqrt(((xx-.39)*1.04)**2+((yy+.17)*.96)**2)
        growth=(.5+.5*np.sin(2*pi*(radius+.009*macro)*27))**7
        rays=np.cos(np.arctan2(yy+.17,xx-.39)*44)**12
        variation=.88+.17*macro-.18*growth-.09*rays+.07*grain
        height=.13*grain-.18*growth
    elif family=='enamel' or family=='cast':
        flecks=np.clip((mid*.50+macro*.26+grain*.24-.72)*10,0,1)
        scratches=np.clip((field(rng,270,6,n)-.85)*5,0,1)*np.clip((macro-.43)*4,0,1)
        wear=flecks*.65+scratches*.4
        variation=variation-(wear*(.35 if family=='enamel' else .22))
        height=height-wear*.8; roughmap+=wear*.24
    elif family=='brush':
        hair=field(rng,240,3,n)
        variation=.95+.055*hair+.043*macro; height=.075*hair+.025*grain
        roughmap+=.10*(hair-.5)
    elif family in ('cloth','fiber'):
        warp=np.sin(2*np.pi*(xx*95+.12*np.sin(2*np.pi*yy*90)))
        weft=np.sin(2*np.pi*(yy*90+.12*warp))
        height=.24*(warp+weft)+.14*grain;variation=.96+.10*height+.08*(macro-.5)
    nx=(np.roll(height,1,axis=1)-np.roll(height,-1,axis=1))*.72
    ny=(np.roll(height,1,axis=0)-np.roll(height,-1,axis=0))*.72
    normal=np.stack([nx,ny,np.ones_like(nx)],axis=-1)
    normal=normal/np.linalg.norm(normal,axis=2)[:,:,None]
    mat=bpy.data.materials.new(key+' | '+family);mat.use_nodes=True
    tree=mat.node_tree; bs=tree.nodes.get('Principled BSDF')
    bs.inputs['Metallic'].default_value=metal
    def tex(name,data,cs):
        node=tree.nodes.new('ShaderNodeTexImage');node.image=image(key+'_'+name,data,cs);return node
    rgb=np.clip(variation[:,:,None]*color,0,1)
    tree.links.new(tex('pigment',rgb,'sRGB').outputs['Color'],bs.inputs['Base Color'])
    normal_map=tree.nodes.new('ShaderNodeNormalMap')
    tree.links.new(tex('relief',normal*.5+.5,'Non-Color').outputs['Color'],normal_map.inputs['Color'])
    tree.links.new(normal_map.outputs[0],bs.inputs['Normal'])
    orm=np.dstack((np.ones_like(height),np.clip(roughmap,.04,.97),np.full_like(height,metal)))
    split=tree.nodes.new('ShaderNodeSeparateColor')
    tree.links.new(tex('ORM',orm,'Non-Color').outputs['Color'],split.inputs[0])
    tree.links.new(split.outputs['Green'],bs.inputs['Roughness']);tree.links.new(split.outputs['Blue'],bs.inputs['Metallic'])
    materials[key]=mat
    return mat
