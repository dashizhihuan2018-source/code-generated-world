"""Seamless original colour, normal and packed roughness maps, synthesized in memory."""
import hashlib
import io
from functools import lru_cache
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter

# sRGB endpoints, roughness and nominal tile width in metres
SURFACES={
 'basalt':('#25282c','#666762',.77,.57),'limestone':('#857560','#dbceb0',.82,.65),
 'tufa':('#816548','#ead6a5',.83,.46),'clay':('#634535','#aa8460',.80,.4),
 'sand':('#877354','#c7b889',.88,.38),'brick':('#683c34','#b17358',.83,.32),
 'cement':('#73736c','#c3bbaa',.80,.42),'timber':('#63492e','#aa8960',.73,.50),
 'oldwood':('#493c2d','#927d58',.78,.54),'bamboo':('#75713a','#b5a25e',.55,.26),
 'salt':('#b4a78f','#faf6dc',.77,.44),'ice':('#71a5b3','#e6f0ed',.29,.76),
 'silt':('#514736','#958664',.85,.41),'reed':('#687043','#bdad68',.66,.3),
 'iron':('#313938','#737d72',.51,.3),'bronze':('#496660','#927957',.48,.25),
 'pink':('#c0797e','#efd2cb',.48,.17),'lotusleaf':('#305333','#77965c',.54,.31),'green':('#3f613d','#96a769',.54,.31),
 'stem':('#546039','#a5a663',.58,.20),'shell':('#97846b','#ebe1ca',.47,.09),
 'algae':('#3e4d35','#898956',.81,.26)
}
# Wet coatings use the parent surface's UV and grain. Their optical response
# changes with absorption, pore filling and polish instead of a new noise pattern.
COATINGS={
    'wet-stone':('limestone',.53,.36,[.64,.70,.67]),
    'wet-brick':('brick',.51,.37,[.57,.63,.60]),
    'wet-lime':('tufa',.47,.36,[.72,.82,.69]),
    'wet-rock':('basalt',.42,.24,[.52,.64,.64]),
    'wet-mud':('silt',.48,.40,[.65,.61,.49]),
    'wet-wood':('timber',.46,.46,[.48,.53,.44]),
    'wet-ice':('ice',.39,.15,[.45,.71,.80]),
    'wet-bamboo':('bamboo',.39,.34,[.56,.64,.47])
}
SURFACES['rhizome']=('#5d492f','#c1a174',.67,.14)
for key,(parent,*_) in COATINGS.items():SURFACES[key]=SURFACES[parent]
SURFACES.update({
    'streamgravel':('#574638','#b89d72',.86,.37),'schist':('#354139','#786e58',.64,.53),
    'greyash':('#596164','#9a9d94',.74,.47),'oldlime':('#575c51','#929782',.79,.30),
    'banksilt':('#504338','#8f7352',.89,.38),'redsoil':('#6e4433','#ac7550',.86,.44),
    'driftsand':('#826c51','#c7b088',.84,.39),'plume':('#a68c63','#e4d6ad',.72,.12),
    'bark':('#494336','#8e7960',.83,.43),'sprig':('#3f602e','#99a854',.61,.18),
    'lotuspad':('#355c48','#9ba982',.54,.39),'seedhead':('#737642','#b7ad60',.62,.14),
    'tea':('#194c37','#689c4e',.46,.11),'foam':('#afc0ad','#f5f2da',.34,.081),
    'rope':('#675239','#b39869',.90,.13),'sedge':('#656b39','#a59758',.76,.25)
})
for key,parent in [('hz-wetstone','greyash'),('wet-gravel','streamgravel'),('hz-wetearth','banksilt'),('hz-wetred','redsoil'),('hz-wetsand','driftsand')]:
    COATINGS[key]=(parent,.52,.40,[.60,.68,.63]);SURFACES[key]=SURFACES[parent]
def rgb(s):return np.array([int(s[i:i+2],16) for i in (1,3,5)])/255

def encoded(array,quality=90):
    f=io.BytesIO();Image.fromarray(np.asarray(np.clip(array,0,1)*255+.5,dtype='uint8')).save(f,'JPEG',quality=quality,subsampling=0,optimize=False)
    return f.getvalue()

@lru_cache(maxsize=32)
def maps(key):
    n=1024
    rng=np.random.default_rng(int.from_bytes(hashlib.sha256(key.encode()).digest()[:4],'little'))
    v,u=np.mgrid[:n,:n]/n;tau=2*np.pi
    raw=rng.normal(size=(n,n))
    def field(size):
        a=gaussian_filter(raw,size,mode='wrap');return np.clip(a/max(.0001,a.std()),-3,3)
    grains,small,middle,broad=field(1),field(3.4),field(13),field(43)
    t=.50+.08*broad+.073*middle+.045*small+.032*grains
    relief=.17*grains+.33*small+.38*middle
    rough=SURFACES[key][2]+.037*small
    if key in ('timber','oldwood','bamboo','reed','stem'):
        # The V coordinate follows the length of each beam or stalk.
        warp=.31*np.sin(tau*v)+.18*np.sin(tau*(v+u))+.072*middle
        lines=np.cos(tau*(21*u+warp+.55*np.sin(tau*(4*u+warp*.11))))
        pores=np.exp(-((lines+1)/.26)**2)
        t+=.095*lines-.16*pores;relief+=.47*lines-.55*pores
    elif key in ('ice','basalt','limestone','tufa','salt','clay','cement','brick'):
        ridge=np.abs(np.cos(tau*(u*2+v*3)+.63*broad+.4*middle))
        seam=np.exp(-(ridge/.035)**2)
        pits=np.maximum(0,-small-1.35)*np.maximum(0,.7-grains)
        if key in ('ice','salt'):
            t+=.26*seam+.08*np.maximum(grains,0);relief+=.9*seam
        else:
            t-=.13*seam+.21*pits;relief-=.90*seam+1.8*pits
        if key=='tufa':
            band=np.sin(tau*(v*8+1.1*np.sin(tau*u)+.22*middle));t+=.065*band;relief+=.43*band
        if key=='basalt':t+=.065*np.maximum(0,grains-.8)
    elif key in ('green','lotusleaf'):
        mid=np.abs(np.sin(tau*(u*7+v+.06*middle)));vein=np.exp(-(mid/.11)**2)
        t+=.10*vein;relief+=.55*vein
    elif key in ('sand','silt'):
        t+=.073*grains;relief+=.34*grains
    if key=='bark':
        grooves=np.cos(tau*(17*u+.23*np.cos(tau*v*3)+.09*middle))
        t=.50+.09*broad+.07*small-.20*np.maximum(grooves,0)**4
        relief=.35*small-.66*np.maximum(grooves,0)**3
    if key in ('tea','sprig','lotuspad','sedge'):
        veins=np.exp(-(np.sin(tau*(9*v+2.3*np.abs(u-.5)))/.16)**2)
        t=.45+.06*broad+.04*middle+.16*veins+.12*np.exp(-((u-.50)/.026)**2)
        relief=.036*small+.41*veins
    if key=='streamgravel':
        granules=np.clip((small-.65)*1.3,0,1)
        t=.51+.085*broad+.105*granules+.08*grains+.06*middle
        relief=.26*grains+granules*.79+.31*small
    if key=='schist':
        drift=.50*np.sin(tau*u)+.35*middle
        fabric=np.tanh(np.sin(tau*(3*v+2*u)+drift)*4)
        t=.48+.094*broad+.10*fabric+.055*grains;relief=.29*middle+.22*fabric+.09*grains
    if key=='greyash':
        seam=np.cos(tau*(3*u+5*v+.12*middle+.31*np.sin(tau*u)))
        t=.48+.08*broad+.06*grains+.05*seam-.19*np.exp(-((seam+.97)/.065)**2)
    if key=='driftsand':
        band=np.cos(tau*(11*v+.38*np.sin(tau*u)+.07*middle))
        t=.51+.064*broad+.04*band+.07*grains;relief=.23*grains+.49*band
    if key=='foam':
        cells=np.maximum(0,small-.42);t=.78-.38*cells+.037*grains;relief=.32*small
    if key=='silt':
        aggregates=np.clip((.44-middle)*1.9,0,1)*np.clip((small+.6)*1.7,0,1)
        t=.49+.115*broad+.08*middle+.073*aggregates+.035*grains
        relief=.10*grains+.30*small+.72*aggregates
    if key=='basalt':
        flow=v*4+.36*np.sin(tau*u)+.09*broad
        band=np.cos(tau*flow)
        lichen=np.clip((broad-.69)*.57,0,1)*np.clip(.7+small*.4,0,1)
        t=.43+.075*broad+.045*middle+.084*band+.13*lichen+.052*grains
        relief=.18*small+.15*grains-.66*np.exp(-((band+.9)/.14)**2)
    if key=='tufa':
        lobes=np.clip((.39*middle+.6*small+.18*grains)-.48,0,1)
        lamina=np.cos(tau*(v*16+.30*np.sin(tau*u)+.072*middle))
        t=.57+.064*broad+.041*lamina-.29*lobes+.037*grains
        relief=.21*small+.12*grains-1.4*lobes+.19*lamina
    if key=='ice':
        pores=np.clip((small-1.45)*1.8,0,1)
        t=.51+.10*broad+.040*middle+.17*pores
        relief=.043*grains+.09*small+.27*pores
    a,b=map(rgb,SURFACES[key][:2]);color=a+(b-a)*np.clip(t,0,1)[:,:,None]
    dx=(np.roll(relief,1,1)-np.roll(relief,-1,1))*.42
    dy=(np.roll(relief,-1,0)-np.roll(relief,1,0))*.42
    normal=np.stack((dx,dy,np.ones_like(dx)),axis=-1);normal/=np.linalg.norm(normal,axis=2)[:,:,None]
    return encoded(color),encoded(normal*.5+.5,93),encoded(np.stack((np.ones_like(rough),np.clip(rough,0,1),np.zeros_like(rough)),axis=-1),87)

@lru_cache(maxsize=1)
def foam_membrane():
    """Translucent original cellular foam: bubble walls and collapsing membranes."""
    from scipy.ndimage import gaussian_filter
    from scipy.spatial import cKDTree
    TAU=2*np.pi
    rng=np.random.default_rng(83221);n=768
    z,x=np.mgrid[:n,:n]/n
    U=(x+.010*np.sin(TAU*z*3)+.005*np.sin(TAU*(z*7+x)))%1
    V=(z+.008*np.sin(TAU*x*4))%1
    centers=rng.random((850,2));d,_=cKDTree(centers,boxsize=1.).query(np.c_[U.ravel(),V.ravel()],k=2)
    gap=(d[:,1]-d[:,0]).reshape(x.shape)
    wall=np.exp(-(gap/.0044)**1.48)
    field=gaussian_filter(rng.normal(size=x.shape),12,mode='wrap');field/=field.std()
    mass=np.clip(.26+.22*field+.15*np.sin(TAU*(x*2-z)),0,.85)
    alpha=np.clip(.81*wall+mass*(1-.75*wall),0,.96)
    color=np.stack([.87+.11*wall,.87+.10*wall,.79+.14*wall,alpha],-1)
    f=io.BytesIO();Image.fromarray((255*color).astype('uint8')).save(f,'PNG');return f.getvalue()
