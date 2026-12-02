"""Object-local construction in metres. X runs across the street-facing elevation, front is -Y."""
import math
import zlib
import bpy
from mathutils import Vector
from surface import material
from math import pi,sin,cos

def mesh(name,verts,faces,mat,smooth=False,bevel=0):
    data=bpy.data.meshes.new(name);data.from_pydata(verts,[],faces);data.update()
    ob=bpy.data.objects.new(name,data);bpy.context.collection.objects.link(ob)
    data.materials.append(material(mat))
    uv=data.uv_layers.new(name='Shop UV')
    for poly in data.polygons:
        poly.use_smooth=smooth
        axis=max(range(3),key=lambda k:abs(poly.normal[k]))
        for li in poly.loop_indices:
            a,b,c=data.vertices[data.loops[li].vertex_index].co
            u,v=((b,c) if axis==0 else ((a,c) if axis==1 else (a,b)))
            uv.data[li].uv=(u/.46+.37,v/.46+.17)
    if bevel:
        m=ob.modifiers.new('Machined arris','BEVEL');m.width=bevel;m.segments=3;m.limit_method='ANGLE'
        m=ob.modifiers.new('Face normals','WEIGHTED_NORMAL');m.keep_sharp=True
    return ob

def box(name,mat,loc,dims,bevel=.004,rot=None):
    a,b,c=[d/2 for d in dims]
    v=[(-a,-b,-c),(a,-b,-c),(a,b,-c),(-a,b,-c),(-a,-b,c),(a,-b,c),(a,b,c),(-a,b,c)]
    ob=mesh(name,v,[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],mat,bevel=min(bevel,min(dims)*.44))
    ob.location=loc
    if mat in ('teak','pine'):
        long_axis=max(range(3),key=lambda i:dims[i])
        ob.data.materials.append(material(mat+'_end'))
        seed=zlib.crc32(ob.name.encode())
        offset=((seed%1009)/1009,((seed//1009)%1013)/1013)
        uv=ob.data.uv_layers.active
        for poly in ob.data.polygons:
            end=abs(poly.normal[long_axis])>.99
            if end:poly.material_index=1
            for li in poly.loop_indices:
                co=ob.data.vertices[ob.data.loops[li].vertex_index].co
                if end:
                    axis=[i for i in range(3) if i!=long_axis]
                    xy=(co[axis[0]]/.46+.20+offset[0]*.4,co[axis[1]]/.46+.21+offset[1]*.38)
                else:
                    cross=next(i for i in range(3) if i!=long_axis and abs(poly.normal[i])<.5)
                    xy=(co[long_axis]/.46+offset[0],co[cross]/.46+offset[1])
                uv.data[li].uv=xy
    if rot:ob.rotation_euler=rot
    return ob

def lathe(name,mat,loc,profile,segments=64,orient=None):
    # Profile follows the cross-section from bottom center, over the outside, to the top center.
    verts=[];rings=[];faces=[]
    for radius,z in profile:
        ring=[]
        for i in range(segments if radius>1e-7 else 1):
            a=2*pi*i/segments;ring.append(len(verts));verts.append((radius*cos(a),radius*sin(a),z))
        rings.append(ring)
    for j,(low,high) in enumerate(zip(rings,rings[1:])):
        for i in range(segments):
            k=(i+1)%segments
            if len(low)==1:faces.append((low[0],high[k],high[i]))
            elif len(high)==1:faces.append((low[i],low[k],high[0]))
            else:faces.append((low[i],low[k],high[k],high[i]))
    ob=mesh(name,verts,faces,mat,True);ob.location=loc
    # A continuously revolved UV strip follows the tool marks around the actual turned part.
    uv=ob.data.uv_layers.active
    length=0;circumference=2*pi*max(r for r,z in profile)
    for j,((r0,z0),(r1,z1)) in enumerate(zip(profile,profile[1:])):
        step=math.hypot(r1-r0,z1-z0)
        for i in range(segments):
            face=ob.data.polygons[j*segments+i]
            u0=i/segments*circumference/.46;u1=(i+1)/segments*circumference/.46
            v0=length/.46;v1=(length+step)/.46
            coords=[(u0,v0),(u1,v0),(u1,v1),(u0,v1)]
            if r0<1e-7:coords=[((u0+u1)/2,v0),(u1,v1),(u0,v1)]
            elif r1<1e-7:coords=[(u0,v0),(u1,v0),((u0+u1)/2,v1)]
            for li,xy in zip(face.loop_indices,coords):uv.data[li].uv=xy
        length+=step
    if orient:ob.rotation_euler=Vector(orient).to_track_quat('Z','Y').to_euler()
    return ob

def rod(name,mat,a,b,r,r2=None,segments=24):
    d=Vector(b)-Vector(a);h=d.length; r2=r if r2 is None else r2
    lip=min(r,r2,h)*.1
    return lathe(name,mat,a,[(0,0),(r-lip,0),(r,lip),(r2,h-lip),(r2-lip,h),(0,h)],segments,d)

def rail(name,mat,a,b,width,depth):
    d=Vector(b)-Vector(a);ob=box(name,mat,(Vector(a)+Vector(b))/2,(width,depth,d.length))
    ob.rotation_euler=d.to_track_quat('Z','Y').to_euler();return ob

def tube(name,mat,points,r,closed=False,sides=12):
    # Sweep in a parallel-transport frame to avoid flips on near-vertical curves.
    pts=[Vector(p) for p in points];N=len(pts);verts=[];faces=[];last=None
    for i,p in enumerate(pts):
        before=pts[(i-1)%N] if closed or i else p
        after=pts[(i+1)%N] if closed or i+1<N else p
        t=(after-before).normalized()
        if last is None:last=t.cross(Vector((1,0,0)) if abs(t.x)<.8 else Vector((0,1,0))).normalized()
        u=(last-t*t.dot(last)).normalized();v=t.cross(u);last=u
        for j in range(sides):
            phi=j*2*pi/sides;verts.append(p+r*(cos(phi)*u+sin(phi)*v))
    for i in range(N if closed else N-1):
        for j in range(sides):
            a=i*sides+j;b=i*sides+(j+1)%sides;c=((i+1)%N)*sides+(j+1)%sides;d=((i+1)%N)*sides+j
            faces.append((a,b,c,d))
    if not closed:faces.extend([tuple(reversed(range(sides))),tuple((N-1)*sides+j for j in range(sides))])
    return mesh(name,verts,faces,mat,True)

def bend(name,mat,points,r):
    # Round a bent centreline by trimming adjoining segments and sweeping quadratic corners.
    p=[Vector(a) for a in points];out=[p[0]]
    for i in range(1,len(p)-1):
        a,b,c=p[i-1:i+2];trim=min((a-b).length*.26,(c-b).length*.26,r*4)
        s=b+(a-b).normalized()*trim;e=b+(c-b).normalized()*trim
        for j in range(8):
            t=j/7;out.append((1-t)**2*s+2*t*(1-t)*b+t*t*e)
    out.append(p[-1]);return tube(name,mat,out,r)

def torus(name,mat,center,major,minor,axis='Z',segments=64):
    def point(a):
        u=major*cos(a);v=major*sin(a)
        d={'Z':(u,v,0),'Y':(u,0,v),'X':(0,u,v)}[axis]
        return tuple(a+b for a,b in zip(center,d))
    return tube(name,mat,[point(2*pi*i/segments) for i in range(segments)],minor,True)

def bolt(loc,r=.011,axis=(0,0,1),name='Hex fastener'):
    p=Vector(loc);d=Vector(axis).normalized()
    rod(name+' | washer','steel',p,p+d*r*.22,r*1.28,segments=24)
    rod(name+' | nut','brass',p+d*r*.22,p+d*r*.83,r,segments=6)

def label(text,loc,size,mat='ivory',align='CENTER',axis='front'):
    data=bpy.data.curves.new(text,'FONT');data.body=text;data.size=size;data.align_x=align;data.align_y='CENTER';data.extrude=size*.013;data.bevel_depth=size*.002;data.resolution_u=5
    ob=bpy.data.objects.new(text,data);bpy.context.collection.objects.link(ob);ob.location=loc
    if axis=='front':ob.rotation_euler=(pi/2,0,0)
    data.materials.append(material(mat))
    bpy.context.view_layer.objects.active=ob;ob.select_set(True);bpy.ops.object.convert(target='MESH');ob.select_set(False)
    return ob

def plate(name,mat,outline,y,depth,bevel=.002):
    # X,Z outline counter-clockwise as seen from the street.
    n=len(outline);v=[(x,yy,z) for yy in [y-depth/2,y+depth/2] for x,z in outline]
    f=[tuple(range(n)),tuple(reversed(range(n,2*n)))]
    f.extend(((i+1)%n,i,i+n,(i+1)%n+n) for i in range(n))
    return mesh(name,v,f,mat,bevel=bevel)

def arc_ring(name,mat,inner,outer,z,h,start,end,seg):
    bevel=min(.002,h*.15,(outer-inner)*.2)
    profile=[(inner+bevel,z),(outer-bevel,z),(outer,z+bevel),
             (outer,z+h-bevel),(outer-bevel,z+h),(inner+bevel,z+h),
             (inner,z+h-bevel),(inner,z+bevel)]
    verts=[];faces=[];width=len(profile)
    for i in range(seg+1):
        a=start+(end-start)*i/seg
        for r,zz in profile:verts.append((r*cos(a),r*sin(a),zz))
    for i in range(seg):
        for j in range(width):
            nxt=(j+1)%width
            faces.append((width*i+j,width*(i+1)+j,width*(i+1)+nxt,width*i+nxt))
    faces.extend([tuple(range(width)),tuple(reversed(range(width*seg,width*(seg+1))))])
    return mesh(name,verts,faces,mat)
