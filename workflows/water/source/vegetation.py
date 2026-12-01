"""Canopy placement from measured DSM height, horizontal crown support and orthophoto colours."""
import io
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd


def canopy_map(survey, photo, water):
    height=np.maximum(0,survey['surface']-survey['ground'])
    n=len(height)
    rgb=np.asarray(photo.resize((n,n),Image.Resampling.LANCZOS),dtype=float)
    r,g,b=rgb.transpose(2,0,1)
    green=(g>r*.93)&(g>b*1.03)&(r<140)
    support=nd.gaussian_filter(green.astype(float),2)>.40
    candidate=(height>2.1)&support&~water
    fraction=nd.gaussian_filter(candidate.astype(float),1.9)
    canopy=(fraction>.26)&~water
    crown=nd.gaussian_filter(np.where(canopy,height,0),1.45)
    return canopy, crown


def foliage_atlas():
    # Two photographed-colour-modulated sprites. Left is a flat fir bough, right a leaf spray.
    rng=np.random.default_rng(78124)
    image=Image.new('RGBA',(1024,512))
    draw=ImageDraw.Draw(image)
    for tile in range(2):
        base=tile*512
        def twig(x1,y1,x2,y2,width,light):
            value=int(255*light)
            draw.line((base+x1,y1,base+x2,y2),fill=(value,value,value,255),width=width)
        twig(256,496,254,18,5,.56)
        for j in range(40):
            t=(j+.55)/40
            cy=487-t*466
            width=40+153*(1-t)**.58
            for side in (-1,1):
                endx=256+side*width*rng.uniform(.69,1.14)
                endy=cy-rng.uniform(25,69)
                twig(256,cy,endx,endy,3,.68)
                for k in range(27):
                    p=(k+rng.uniform(.1,.9))/27
                    x=256+(endx-256)*p
                    y=cy+(endy-cy)*p
                    light=rng.uniform(.50,.98)
                    if tile==0:
                        length=(9+16*(1-p))*rng.uniform(.7,1.37)
                        twig(x,y,x+side*length*.6,y-length,2,light)
                        twig(x,y,x+side*length*.85,y+length*.55,2,light*.85)
                    else:
                        radius=rng.uniform(3.3,7.6)
                        val=int(255*light)
                        draw.ellipse((base+x-radius,y-radius,base+x+radius,y+radius*.60),fill=(val,val,val,255))
    stream=io.BytesIO();image.save(stream,'PNG'); return stream.getvalue()


def add_trees(glb,site,ground,datum,photo,crown):
    rng=np.random.default_rng(1304+sum(site[0].encode()))
    # 0.5 m grid. Local maxima and physical separation approximate individual stems.
    peaks=(crown==nd.maximum_filter(crown,size=11))&(crown>3.35)
    rows,cols=np.nonzero(peaks)
    order=np.argsort(crown[rows,cols])[::-1]
    trees=[]
    n=len(crown); span=site[6]; step=span/(n-1)
    rgb=np.asarray(photo.resize((n,n)),dtype=float)/255
    for idx in order:
        row,col=rows[idx],cols[idx]
        height=min(crown[row,col],35.)
        radius=np.clip(height*.205,1.12,5.3)
        if any((row-ar)**2+(col-ac)**2 < ((radius+rad)*.59/step)**2 for ar,ac,rad in trees):
            continue
        trees.append((row,col,radius))
    if not trees:
        return 0
    positions=[];normals=[];colors=[];uv=[];indices=[]
    wood_p=[];wood_n=[];wood_uv=[];wood_i=[]
    conifers=site[0] in ('caumasee','oeschinensee','seealpsee','derborence')
    for row,col,r in trees:
        x=(col/(n-1)-.5)*span; z=(row/(n-1)-.5)*span; y=ground[row,col]-datum
        h=min(crown[row,col],35.)
        # Modulate foliage by the bright half of its surveyed crown, not the cast shadow.
        hood=rgb[max(0,row-3):row+4,max(0,col-3):col+4]
        tint=np.percentile(hood.reshape(-1,3),62,axis=0)
        tint=np.clip((tint/.96)**2.15*1.42,[.024,.043,.017],[.25,.33,.17])
        trunk=max(.065,h*.011)
        start=len(wood_p)
        for elev,rad in [(0,trunk),(h*.83,trunk*.28)]:
            for side in range(6):
                a=side*np.pi/3
                wood_p.append((x+rad*np.cos(a),y+elev,z+rad*np.sin(a)));wood_n.append((np.cos(a),0,np.sin(a)));wood_uv.append((side/6,elev))
        for side in range(6):
            a=start+side;b=start+(side+1)%6
            wood_i.extend((a,a+6,b,b,a+6,b+6))
        levels=14 if conifers else 11
        for level in range(levels):
            t=(level+.25)/levels
            yy=y+h*((.13 if conifers else .36)+t*(.85 if conifers else .62))
            radius=r*((1-t)**.65 if conifers else (np.sin(np.pi*(.13+.85*t))**.6))
            count=9 if conifers else 12
            for leaf in range(count):
                a=2*np.pi*(leaf/count+level*.3819+rng.uniform(-.04,.04))
                d=np.array([np.cos(a),0,np.sin(a)])
                lateral=np.array([-d[2],0,d[0]])
                length=radius*rng.uniform(.80,1.23)
                width=(.29 if conifers else .42)*length
                anchor=np.array([x,yy+rng.uniform(-.025,.025)*h,z])+d*(.025 if conifers else .12)*length
                middle=anchor+d*length*.53
                droop=length*(.32 if conifers else -.05)
                middle[1]-=droop*.38
                tip=anchor+d*length;tip[1]-=droop
                wing=lateral*width;wing[1]=rng.uniform(-.4,.4)*width
                points=[anchor,middle-wing,tip,middle+wing]
                start=len(positions)
                brightness=rng.uniform(.87,1.2)*(.86+.15*t)
                light=np.clip(tint*brightness,0,1)
                normal=np.array([d[0]*.52,.85,d[2]*.52])
                normal/=np.linalg.norm(normal)
                for point in points:
                    positions.append(point);colors.append(light);normals.append(normal)
                shift=0 if conifers else .5
                uv.extend(((shift+.25,.97),(shift+.015,.50),(shift+.25,.025),(shift+.485,.50)))
                indices.extend((start,start+2,start+1,start,start+3,start+2))
    gl=glb.j
    def mesh(name,mat,attributes,ind):
        attributes={key:glb.attribute(np.asarray(value),kind) for key,(value,kind) in attributes.items()}
        primitive=dict(attributes=attributes,indices=glb.attribute(np.asarray(ind),'SCALAR',True),material=mat,mode=4)
        gl['nodes'][0]['children'].append(len(gl['nodes']))
        gl['nodes'].append(dict(name=name,mesh=len(gl['meshes'])))
        gl['meshes'].append(dict(name=name,primitives=[primitive]))
    mat=len(gl['materials']);tex=glb.texture(foliage_atlas(),'image/png','Survey-positioned foliage')
    gl['materials'].append(dict(name='Branch foliage',doubleSided=True,alphaMode='MASK',alphaCutoff=.30,
       pbrMetallicRoughness=dict(baseColorTexture={'index':tex},metallicFactor=0,roughnessFactor=.84)))
    mesh('冠层枝叶',mat,{'POSITION':(positions,'VEC3'),'NORMAL':(normals,'VEC3'),'TEXCOORD_0':(uv,'VEC2'),'COLOR_0':(colors,'VEC3')},indices)
    gl['materials'].append(dict(name='Sheltered bark',pbrMetallicRoughness=dict(baseColorFactor=[.083,.064,.042,1],metallicFactor=0,roughnessFactor=.91)))
    mesh('树干',mat+1,{'POSITION':(wood_p,'VEC3'),'NORMAL':(wood_n,'VEC3')},wood_i)
    return (len(indices)+len(wood_i))//3
