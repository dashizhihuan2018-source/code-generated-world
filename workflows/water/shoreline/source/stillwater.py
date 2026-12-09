"""Metre-scale perched seep and compacted wheel tracks, with leaf litter from a scan."""
import numpy as np
import cv2
from functools import lru_cache
from scipy.ndimage import gaussian_filter, map_coordinates
from acquire import CACHE
from glb import unit


def tracks(x,z):
    offset=.066*np.sin(1.54*z)+.052*z
    return x-offset-.61, x-offset+.61


def still_depth(kind,x,z):
    if kind=='seep':
        turn=.13*np.sin(3*z+.5)-.17*z
        r=np.hypot((x-turn)/.92,(z-.23)/.85)
        pool=.195*(1-r**2)+.021*np.sin(7*x+3*z)+.011*np.cos(11*z-4*x)
        feeder=.093*(1-((x+.18+.25*z+.06*np.sin(5*z))/.12)**2-((z+.61)/.79)**4)
        hollow=.096*(1-((x+.71)/.47)**2-((z+.02)/.32)**2)
        d=np.maximum(np.maximum(pool,feeder),hollow)
        return np.maximum(d,0)+.19*np.tanh(np.minimum(d,0)/.19)
    a,b=tracks(x,z)
    # Two different local sills pond water in the same pair of tracks.
    macro=.018*np.sin(4.9*z+3*x)+.011*np.cos(10.4*z-5*x)+.005*np.sin(17.6*z+8*x)
    shoulder=.013*np.sin(6*z)+.010*np.cos(11.1*z+2*x)
    comp=np.maximum((.118+.017*np.sin(2.6*z))*np.exp(-((a+shoulder)/(.245+.041*np.cos(3*z)))**2),
                    (.101-.015*np.cos(2.1*z))*np.exp(-((b-shoulder)/(.227+.036*np.sin(4.6*z)))**2))
    grade=.051+.010*z+.021*np.sin(z*2.9+.41)+.009*np.sin(z*7.3)
    ridge=.015*np.exp(-((np.minimum(abs(a),abs(b))-.24)/.095)**2)
    cross=.070*np.exp(-((z+.43-.16*x)/.28)**2-(x/.80)**6)
    return comp-grade-ridge+cross+macro


@lru_cache(maxsize=1)
def compressed_soil():
    # Compacted mud has correlated irregularities at three spatial scales.
    raw=np.random.default_rng(713).normal(size=(360,260))
    return sum(weight*gaussian_filter(raw,sd,mode='wrap')*sd for sd,weight in [(3,.025),(8,.042),(17,.057)])


def rut_soil(x,z):
    field=compressed_soil()
    heights=map_coordinates(field,[np.atleast_1d(z+.0)*62+180,np.atleast_1d(x+.0)*62+130],order=1,mode='wrap')
    a,b=tracks(x,z);shoulder=np.minimum(np.abs(a),np.abs(b))
    return (heights[0] if np.ndim(x)==0 else heights)*(.21+.79*np.clip(shoulder/.25,0,1))


def tread(x,z):
    right,left=tracks(x,z)
    d=np.where(np.abs(right)<np.abs(left),right,left)
    # Alternating lateral lugs with a narrow uncrossed central groove.
    side=np.where(d>0,1.,-1.)
    phase=(z-.65*np.abs(d)+.062*side+.009*np.sin(7*z))/.166
    along=((phase+.5)%1-.5)*.166
    edge=np.exp(-((abs(d)-.128)/.094)**6)
    groove=np.exp(-(along/.025)**4)*edge
    wear=.73+.27*np.sin(7.3*z+2*x)*np.cos(2.4*z)
    return -.022*groove*wear+.006*np.exp(-((np.abs(along)-.036)/.011)**2)*edge


def still_waves(kind,x,z,depth):
    near=np.clip(depth/.025,0,1)
    if kind=='seep':
        centres=[(-.026,-.53,.0015,.087,.25)]
    else:
        centres=[(.60,.24,.00091,.069,.16),(-.63,-.79,.0012,.081,.21),(.52,-1.02,.00061,.063,.14)]
    h=.00041*np.sin(x*12+z*7+.5*np.cos(z*4))
    for cx,cz,amp,pitch,reach in centres:
        r=np.hypot(x-cx,z-cz)
        h+=amp*np.cos(r*(2*np.pi/pitch))*np.exp(-((r-reach*.69)/(reach*.69))**2)
    return h*near


def scan_leaves(scene):
    path=CACHE/'forest_floor'/'Diffuse.jpg'
    im=cv2.imread(str(path));height,width=im.shape[:2]
    texture=scene.tex('forest_floor albedo',path.read_bytes())
    mat=scene.mat(name='Wet leaf litter / photographed deciduous leaves',doubleSided=True,
        pbrMetallicRoughness=dict(baseColorTexture=dict(index=texture),metallicFactor=0,roughnessFactor=.46))
    # Centres of isolated blades in the master tile, marked on a 570-pixel proof.
    # Traced inside the photographic blade edge on each 160 px proof crop.
    samples=[((416,141),[(34,89),(44,69),(65,55),(87,51),(109,56),(130,73),(126,89),(107,110),(88,115),(62,109),(46,102)]),
             ((209,388),[(34,55),(55,46),(83,48),(103,64),(124,78),(143,92),(131,99),(103,100),(82,96),(63,86),(46,69)]),
             ((485,166),[(73,193),(84,203),(94,220),(101,243),(102,275),(99,299),(89,309),(75,302),(62,287),(57,264),(58,235),(63,215)]),
             ((140,369),[(76,199),(85,206),(105,226),(118,250),(125,282),(118,291),(95,294),(71,283),(54,266),(46,245),(48,227),(62,209)]),
             ((314,106),[(74,213),(83,221),(96,240),(101,268),(97,284),(79,295),(63,294),(50,282),(46,266),(49,246),(59,227)]),
             ((145,501),[(85,192),(99,210),(114,237),(117,266),(108,291),(95,306),(77,300),(60,284),(48,260),(49,243),(59,222)])]
    models=[]
    for i,((cx,cy),poly) in enumerate(samples):
        ix,iy=int(cx*width/570),int(cy*height/570)
        c=np.asarray(poly,dtype='float32')
        if i>=2:c[:,1]-=160
        c=c*(116/160)
        center=c.mean(axis=0)
        alpha=np.linspace(0,2*np.pi,36,endpoint=False)
        radial=np.stack([np.cos(alpha),np.sin(alpha)],axis=1)
        extent=[]
        for vec in radial:
            dist=1.
            while dist<81 and cv2.pointPolygonTest(c,tuple(center+dist*vec),False)>=0:dist+=1.
            extent.append(max(1,dist-1))
        outline=radial*np.array(extent)[:,None]
        rel=np.vstack([np.zeros(2),outline*.58,outline])
        actual=(rel+center+[ix-58,iy-58])/[width,height]
        # The photographed tile is 2.14 m across. Preserve real blade size.
        pos2=rel*2.14/width
        _,_,basis=np.linalg.svd(outline,full_matrices=False)
        across=pos2@basis[1];along=pos2@basis[0]
        up=.0022*(across/max(abs(across).max(),.002))**2 + .0015*np.sin(1.2*along/max(abs(along).max(),.002))
        p=np.column_stack((pos2[:,0],up,pos2[:,1]))
        f=[];k=len(alpha)
        for j in range(k):
            jj=(j+1)%k;f.extend([(0,1+jj,1+j),(1+j,1+jj,1+k+j),(1+jj,1+k+jj,1+k+j)])
        f=np.asarray(f);n=np.zeros_like(p);norm=np.cross(p[f[:,1]]-p[f[:,0]],p[f[:,2]]-p[f[:,0]])
        for ids in f.T:np.add.at(n,ids,norm)
        models.append(scene.mesh('Leaf blade '+str(i+1),p,f,unit(n),actual,mat))
    if not models:raise ValueError('No photographic leaf contours recovered')
    return models


def add_litter(scene,kind,bed,water,seed):
    rng=np.random.default_rng(seed);models=scan_leaves(scene)
    counts={'floating':0,'bed':0}
    for i in range(270):
        if kind=='seep':
            cx,cz=rng.choice([(-.58,.38),(.47,.67),(.28,-.42),(-.31,-.24)])
            x,z=rng.normal([cx,cz],[.19,.17])
        else:
            z=rng.uniform(-1.65,1.56)
            x=rng.choice([-.61,.61])+.066*np.sin(1.54*z)+.052*z+rng.uniform(-.24,.24)
        level,d=water(x,z)
        floating=i%4==0 and .018<d<.17
        count=counts['floating' if floating else 'bed']
        if floating and count>=(9 if kind=='seep' else 5):continue
        if not floating and (count>=(24 if kind=='seep' else 12) or not -.025<d<.094):continue
        angle=rng.uniform(-np.pi,np.pi);size=float(rng.uniform(.76,1.10))
        y=float(level if floating else bed(x,z))+.0016
        scene.place(models[count%len(models)],'Floating leaf' if floating else 'Leaf on silt',
           translation=[float(x),y,float(z)],scale=[size]*3,rotation=[0,float(np.sin(angle/2)),0,float(np.cos(angle/2))])
        counts['floating' if floating else 'bed']+=1
    # Small sediment lobes and gravel lag concentrate along a receding shore.
    mats=scene.mat(name='Mineral lag / wet fine gravel',pbrMetallicRoughness=dict(metallicFactor=0,roughnessFactor=.71))
    pts=[];faces=[];norms=[];cols=[]
    for _ in range(1450):
        if kind=='seep':
            a=rng.uniform(-np.pi,np.pi);rad=rng.uniform(.62,1.06)
            x=.91*rad*np.cos(a);z=.19+.81*rad*np.sin(a)
        else:
            z=rng.uniform(-1.78,1.72);x=rng.choice([-.61,.61])+.066*np.sin(1.54*z)+.052*z+rng.normal(0,.14)
        y=float(bed(x,z));d=-y
        if not -.024<d<.115:continue
        rad=rng.uniform(.0018,.0095);sz=rad*rng.uniform(.46,.81)
        shade=rng.uniform(.047,.24);colour=[shade*1.07,shade*.88,shade*.64]
        base=len(pts);angles=np.linspace(0,-np.pi*2,7,endpoint=False)+rng.uniform(0,6)
        for v in [(0,1,0),*[(np.cos(a),.24,np.sin(a)) for a in angles]]:
            pts.append([x+rad*v[0],y+sz*v[1],z+rad*.70*v[2]]);norms.append(v);cols.append(colour)
        for j in range(7):faces.append([base,base+1+j,base+1+(j+1)%7])
    scene.place(scene.mesh('Exposed sediment grains',pts,faces,norms,None,mats,cols),'Gravel lag')
    return dict(leafVariants=len(models),leafCounts=counts,grains=len(faces)//7)


# Bank failures alternate between outer and inner shoulders. Each tuple locates an
# eroded crescent and the foot of the dislodged mud, in local scene coordinates.
SLUMPS=[(.85,.55,-1,.095,.26),(.36,-.38,1,.12,.23),(-.78,-.74,1,.115,.33),
        (-.33,.89,-1,.072,.18),(.70,-1.42,-1,.059,.22),(-.88,1.38,1,.065,.13)]


def slump_relief(x,z):
    h=0.
    for cx,cz,side,width,length in SLUMPS:
        erode=((x-cx)/width)**2+((z-cz)/length)**2
        toe=((x-cx-side*.11)/(width*.76))**2+((z-cz-.075)/(length*.77))**2
        h+=-.055*np.exp(-erode)+.032*np.exp(-toe)
    return h


def mud_clods(scene,bed,material,tile,angle,seed):
    rng=np.random.default_rng(seed+59)
    p=[];f=[];uv=[];colors=[]
    for cx,cz,side,width,length in SLUMPS:
        for i in range(10):
            x=cx+side*rng.uniform(.04,.15);z=cz+rng.normal(.04,length*.43)
            y=float(bed(x,z))
            if y<-.058:continue
            rx=rng.uniform(.021,.074);rz=rx*rng.uniform(.66,1.48);height=rx*rng.uniform(.38,.67)
            phase=rng.uniform(0,6.28);k=12;theta=np.linspace(0,-2*np.pi,k,endpoint=False)
            contour=1+.13*np.sin(3*theta+phase)+rng.uniform(-.16,.16,k)
            start=len(p);vertices=[[x,y+height,z]]
            for scale,h in [(.66,.74),(1,-.12),(.70,-.64)]:
                for j,t in enumerate(theta):
                    vertices.append([x+rx*scale*contour[j]*np.cos(t),
                                     y+height*(h+.17*np.sin(2*t+phase)+rng.uniform(-.09,.09)),
                                     z+rz*scale*contour[j]*np.sin(t)])
            shade=np.clip(.68+.88*y,.38,.78)*rng.uniform(.74,.98)
            for px,py,pz in vertices:
                p.append([px,py,pz]);uv.append([(px*np.cos(angle)+pz*np.sin(angle))/tile,(pz*np.cos(angle)-px*np.sin(angle))/tile])
                colors.append([shade,shade*.98,shade*.93])
            for j in range(k):
                jj=(j+1)%k;f.append([start,start+j+1,start+jj+1])
                for ring in range(2):
                    a=start+1+ring*k;b=a+k
                    f.extend(([a+j,b+j,a+jj],[a+jj,b+j,b+jj]))
    p=np.asarray(p);f=np.asarray(f);n=np.zeros_like(p)
    normals=np.cross(p[f[:,1]]-p[f[:,0]],p[f[:,2]]-p[f[:,0]])
    for ids in f.T:np.add.at(n,ids,normals)
    scene.place(scene.mesh('Collapsed mud clods',p,f,unit(n),uv,material,colors),'Slumped mud at wheel shoulders')
    return len(p)//37
