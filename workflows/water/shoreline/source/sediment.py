"""Scan-derived sorted gravel and shell hash in metre-scale intertidal bedforms."""
import numpy as np
from scipy import ndimage as nd
from skimage.segmentation import watershed
from skimage.feature import peak_local_max
from glb import unit
from PIL import Image
import io


def clast_prototypes(disp,tile):
    # Segment exposed pebble crowns in the actual metric displacement scan.
    reduced=nd.gaussian_filter(disp[::3,::3],1.2)
    peaks=peak_local_max(reduced,min_distance=5,threshold_abs=float(np.percentile(reduced,51)),exclude_border=18)
    seeds=np.zeros(reduced.shape,dtype=int)
    seeds[tuple(peaks.T)]=np.arange(1,len(peaks)+1)
    labels=watershed(-reduced,seeds,mask=reduced>np.percentile(reduced,27))
    result=[];nt=20
    for number,window in enumerate(nd.find_objects(labels),1):
        if window is None:continue
        cut=(labels[window]==number)
        if not 80<cut.sum()<1600:continue
        yy,xx=np.nonzero(cut)
        cov=np.cov(np.stack((xx,yy)))
        vals,axes=np.linalg.eigh(cov)
        if vals[0]<2 or vals[1]/vals[0]>6.0:continue
        cx,cy=xx.mean(),yy.mean()
        angles=np.arange(nt)*2*np.pi/nt
        radii=[]
        for angle in angles:
            d=np.arange(0,70,.45)
            ax=np.rint(cx+d*np.cos(angle)).astype(int);ay=np.rint(cy+d*np.sin(angle)).astype(int)
            inside=(ax>=0)&(ax<cut.shape[1])&(ay>=0)&(ay<cut.shape[0])
            inside[inside]&=cut[ay[inside],ax[inside]]
            stop=np.flatnonzero(~inside)
            radii.append(d[stop[0]] if len(stop) else d[-1])
        if min(radii)<2.6:continue
        radii=nd.gaussian_filter1d(radii,.72,mode='wrap')
        bx,by=cx+window[1].start,cy+window[0].start
        # The original photographed displacement controls crown relief. Continue the
        # measured outline around a rounded shoulder; bury the underside below the bed.
        # Arc-length UVs retain colour variation down the sides.
        latitude=np.deg2rad([19,39,58,78,102])
        coord=[[bx,by]];geometry_xy=[[0.,0.]]
        ring_h=[1.0]
        for lat in latitude:
            sample_r=.90*lat/latitude[-1]
            coord.extend(np.stack((bx+sample_r*radii*np.cos(angles),by+sample_r*radii*np.sin(angles)),axis=1))
            geometry_xy.extend(np.stack((np.sin(lat)*radii*np.cos(angles),np.sin(lat)*radii*np.sin(angles)),axis=1))
            ring_h.extend(np.full(nt,np.cos(lat)))
        pixels=np.asarray(coord)
        h=nd.map_coordinates(reduced,[pixels[:,1],pixels[:,0]],order=1)
        uv=pixels*3/np.array(disp.shape[::-1])
        horiz=np.asarray(geometry_xy)*(tile/reduced.shape[1])
        horiz=horiz@axes[:,::-1]
        length=np.ptp(horiz[:,0])
        if length<.03:continue
        shape=np.asarray(ring_h)
        capture=(h-np.median(h))/max(.06,np.ptp(h))
        height=length*(.24*shape+.073*capture*np.maximum(shape,0))
        pos=np.stack((horiz[:,0],height,horiz[:,1]),axis=1)/length
        f=[(0,1+i,1+(i+1)%nt) for i in range(nt)]
        for ring in range(4):
            for i in range(nt):
                a=1+nt*ring+i;b=1+nt*ring+(i+1)%nt
                f.extend(((a,a+nt,b),(b,a+nt,b+nt)))
        f=np.asarray(f)
        fn=np.cross(pos[f[:,1]]-pos[f[:,0]],pos[f[:,2]]-pos[f[:,0]])
        if np.mean(fn[:,1])<0:f=f[:,::-1];fn=-fn
        n=np.zeros_like(pos)
        for col in range(3):np.add.at(n,f[:,col],fn)
        result.append((pos,unit(n),uv,f))
    if len(result)<5:raise ValueError('Insufficient distinct scan crowns')
    return result


def gravel_bar(scene,disp,tile,mat,bed_at,water_at,seed):
    rng=np.random.default_rng(seed);proto=clast_prototypes(disp,tile)
    p=[];n=[];uv=[];f=[];colors=[];offset=0;bins={}
    for _ in range(7300):
        z=rng.uniform(-2.46,2.53)
        fork=1.04*np.exp(-((z-.05)/1.41)**2)
        x=rng.normal(.14*np.sin(1.64*z),.22+.66*fork)
        if abs(x)>1.99:continue
        bed=float(bed_at(x,z));_,d=water_at(x,z)
        if d>.22 or (abs(z)>1.64 and abs(x)<.52):continue
        # Coarse armour at the bifurcation nose; diagonal lee sheets fine downstream.
        head=np.clip((1.50-z)/2.8,0,1)
        L=np.clip(rng.lognormal(np.log(.035+.081*head),.39),.022,.192)
        r=L*.38;bx,bz=int(np.floor(x/.12)),int(np.floor(z/.12))
        if any((x-ax)**2+(z-az)**2<(.89*(r+ar))**2 for i in range(bx-2,bx+3)
               for j in range(bz-2,bz+3) for ax,az,ar in bins.get((i,j),[])):continue
        bins.setdefault((bx,bz),[]).append((x,z,r))
        pp,nn,tx,ff=proto[rng.integers(len(proto))]
        # Flat clasts overlap like shingles, dipping upstream. Diverging channel
        # tangents rotate the fabric differently along the two flanks.
        slope=.23*np.cos(1.64*z)+np.sign(x)*fork*(-2*(z-.05)/1.41**2)
        a=np.arctan(slope)+rng.normal(0,.30+.27*(1-head))
        pitch=rng.uniform(.08,.31)
        ca,sa=np.cos(a),np.sin(a);cp,sp=np.cos(pitch),np.sin(pitch)
        rot=np.array([[ca,sa*sp,sa*cp],[0,cp,-sp],[-sa,ca*sp,ca*cp]])
        scale=np.array([L,L*rng.uniform(.69,1.04),L*rng.uniform(.85,1.13)])
        eps=max(.025,.42*L)
        px=np.array([x+eps,x-eps,x,x]);pz=np.array([z,z,z+eps,z-eps])
        survey=bed_at(px,pz)
        gx,gz=np.clip([(survey[0]-survey[1])/(2*eps),(survey[2]-survey[3])/(2*eps)],-1.2,1.2)
        up=unit(np.array([-gx,1.,-gz]));east=unit(np.array([1.,gx,0.]))
        slope_frame=np.column_stack((east,up,np.cross(east,up)))
        orient=slope_frame@rot
        p.append((pp*scale)@orient.T+[x,bed-.015*L,z]);n.append(unit((nn/scale)@orient.T))
        uv.append(tx);f.append(ff+offset);offset+=len(pp)
        value=rng.uniform(.78,1.0)*(.78 if d>-.017 else 1)
        colors.append(np.tile([value*.99,value,value*.98],(len(pp),1)))
    mesh=scene.mesh('Flow-imbricated scanned clasts',np.vstack(p),np.vstack(f),np.vstack(n),np.vstack(uv),mat,np.vstack(colors))
    scene.place(mesh,'粗头细尾的叠瓦状扫描卵石')
    return sum(len(v) for v in bins.values()),len(proto)


def sand_phase(x,z):
    # Wave-vector direction refracts around the larger runnel and forks at the bar.
    return 2*np.pi*(z/.117+.76*x+1.12*np.sin(1.69*x+.50*z)
            +.32*np.sin(4.1*x-1.35*z)+.55*np.sin(1.38*z+1.7*x)
            +.29*np.sin(2.46*z-1.8*x)+.26*np.arctan2(z+.71,x-1.35)/np.pi)


def sand_relief(x,z,depth):
    phase=sand_phase(x,z)
    # Asymmetric stoss and lee slopes, muted where the active thalweg scours the bed.
    shape=np.sin(phase)+.29*np.sin(2*phase-.56)+.08*np.sin(3*phase-.91)
    patch=np.clip(.48+.39*np.sin(2.35*x-1.8*z)+.25*np.cos(3*z+1.41*x)+.14*np.sin(5.3*x+.67*z),.13,1)
    amp=(.0038+.0053*np.exp(-((depth-.015)/.12)**2))*(.35+.65*patch)
    second=.0025*(1-patch)*np.sin(2*np.pi*(z/.16+1.47*x)+2.34*np.sin(x*3.42-z*.81))
    return amp*shape+second


def shell_hash(scene,bed_at,water_at,seed):
    from acquire import CACHE
    import json
    folder=CACHE/'lambis_shell';doc=json.loads((folder/'model.gltf').read_text())
    raw=(folder/doc['buffers'][0]['uri']).read_bytes()
    def attr(id,dims):
        ac=doc['accessors'][id];view=doc['bufferViews'][ac['bufferView']]
        dt={5126:'<f4',5125:'<u4',5123:'<u2'}[ac['componentType']]
        return np.ndarray((ac['count'],dims),np.dtype(dt),raw,view.get('byteOffset',0)+ac.get('byteOffset',0),
                    strides=(view.get('byteStride',dims*np.dtype(dt).itemsize),np.dtype(dt).itemsize)).copy()
    prim=doc['meshes'][0]['primitives'][0];a=prim['attributes']
    pos=attr(a['POSITION'],3);nor=attr(a['NORMAL'],3);tx=attr(a['TEXCOORD_0'],2)
    face=attr(prim['indices'],1).reshape(-1,3);mid=pos[face].mean(axis=1)
    mat=next(i for i,m in enumerate(scene.doc['materials']) if 'lambis' in m.get('name','').lower())
    rng=np.random.default_rng(seed);pieces=[]
    for centre in mid[rng.permutation(len(mid))]:
        dist=np.linalg.norm(mid-centre,axis=1)
        selected=face[(dist<rng.uniform(.006,.012))&(nor[face].mean(axis=1)[:,1]>.25)]
        if len(selected)<15:continue
        used,index=np.unique(selected,return_inverse=True);pp=pos[used].copy()
        pp-=pp.mean(axis=0);pp[:,1]-=pp[:,1].min()
        pieces.append((pp,nor[used],tx[used],index.reshape(-1,3)))
        if len(pieces)==22:break
    points=[];norm=[];coords=[];faces=[];tints=[];offset=0
    for k in range(1150):
        z=rng.uniform(-1.84,1.81)
        # Lag deposits gather along the trough and in short trains on inside bends.
        centre=.44*np.sin(z*1.75) if rng.random()<.71 else 1.03+.74*np.cos(z*1.21+.19)
        x=centre+rng.normal(.18*np.sin(2.2*z),.18 if rng.random()<.63 else .36)
        if abs(x)>2.2:continue
        _,depth=water_at(x,z)
        if depth<-.079:continue
        if rng.random()<.31 and np.cos(sand_phase(x,z))>.10:continue
        pp,nn,uv,ff=pieces[k%len(pieces)]
        ang=rng.uniform(0,6.28);ca=np.cos(ang);sa=np.sin(ang)
        rot=np.array([[ca,0,sa],[0,1,0],[-sa,0,ca]])
        target=rng.uniform(.004,.020)*(1.22 if depth>.12 else 1)
        scale=target/max(np.ptp(pp[:,0]),np.ptp(pp[:,2]))
        points.append(pp@rot.T*scale+[x,bed_at(x,z)-target*.04,z])
        norm.append(nn@rot.T);coords.append(uv);faces.append(ff+offset);offset+=len(pp)
        v=rng.uniform(.65,1);tints.append(np.tile((v,.97*v,.94*v),(len(pp),1)))
    ix=scene.mesh('Scanned shell hash in ripple troughs',np.vstack(points),np.vstack(faces),np.vstack(norm),np.vstack(coords),mat,np.vstack(tints))
    scene.place(ix,'湿砂槽底的碎壳沉积')


def sand_microtexture(folder,seed):
    # At 0.83 m per 2048 texels, one texel spans about 0.4 mm. Add resolved grain
    # relief and dark heavy-mineral flecks to the original photographed sand.
    rng=np.random.default_rng(seed)
    rgb=np.asarray(Image.open(folder/'Diffuse.jpg').convert('RGB'),dtype=np.float32)/255
    nor=np.asarray(Image.open(folder/'nor_gl.jpg').convert('RGB'),dtype=np.float32)/127.5-1
    noise=rng.normal(size=rgb.shape[:2]).astype(np.float32)
    grain=nd.gaussian_filter(noise,.68,mode='wrap')
    grain/=grain.std()
    mineral=np.clip((-grain-1.15)*.75,0,1)
    modulation=np.clip(1+.080*grain-.27*mineral,.54,1.25)
    rgb=np.clip(rgb*modulation[:,:,None],0,1)
    gy,gx=np.gradient(grain)
    nor[:,:,0]-=.10*gx;nor[:,:,1]+=.10*gy
    packed=[]
    for array in [rgb,(unit(nor)+1)*.5]:
        b=io.BytesIO();Image.fromarray(np.uint8(np.clip(255*array,0,255))).save(b,'JPEG',quality=96,subsampling=0)
        packed.append(b.getvalue())
    return packed
