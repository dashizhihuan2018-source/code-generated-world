"""Local mesh primitives for tapered tubes, crystalline blades and irregular surfaces."""
import math
import bpy
from mathutils import Vector

TAU=math.tau


def material(name,color,roughness,transmission=0,ior=1.31,paint=False):
    mat=bpy.data.materials.new(name)
    mat.use_nodes=True
    shader=mat.node_tree.nodes.get('Principled BSDF')
    shader.inputs['Base Color'].default_value=(*color,1)
    shader.inputs['Roughness'].default_value=roughness
    shader.inputs['IOR'].default_value=ior
    shader.inputs['Transmission Weight'].default_value=transmission
    if paint:
        layer=mat.node_tree.nodes.new('ShaderNodeVertexColor')
        layer.layer_name='Tint'
        mat.node_tree.links.new(layer.outputs['Color'],shader.inputs['Base Color'])
    return mat


class Batch:
    def __init__(self):
        self.v=[]
        self.f=[]
        self.colors=[]

    def vert(self,co,color=None):
        self.v.append(tuple(co))
        if color is not None:
            self.colors.append((*color,1.0))
        return len(self.v)-1

    def strip(self,row,nextrow,loop=True):
        for i in range(len(row) if loop else len(row)-1):
            j=(i+1)%len(row)
            self.f.append((row[i],row[j],nextrow[j],nextrow[i]))

    def object(self,name,mat,smooth=False):
        mesh=bpy.data.meshes.new(name)
        mesh.from_pydata(self.v,[],self.f)
        mesh.update()
        mesh.materials.append(mat)
        if self.colors:
            assert len(self.colors)==len(self.v)
            c=mesh.color_attributes.new(name='Tint',type='FLOAT_COLOR',domain='POINT')
            c.data.foreach_set('color',[v for rgba in self.colors for v in rgba])
            mesh.color_attributes.active_color=c
        if smooth:
            for p in mesh.polygons: p.use_smooth=True
        obj=bpy.data.objects.new(name,mesh)
        bpy.context.collection.objects.link(obj)
        return obj

    def tube(self,points,radii,sides=12,profile=None):
        pts=[Vector(p) for p in points]
        tang=(pts[-1]-pts[0]).normalized()
        ref=Vector((0,0,1)) if abs(tang.z)<0.85 else Vector((0,1,0))
        rows=[]
        for i,p in enumerate(pts):
            t=(pts[min(len(pts)-1,i+1)]-pts[max(0,i-1)]).normalized()
            u=t.cross(ref).normalized()
            v=t.cross(u).normalized()
            row=[]
            for j in range(sides):
                a=TAU*j/sides
                r=radii[i]*(profile(i,a) if profile else 1)
                row.append(self.vert(p+r*(math.cos(a)*u+math.sin(a)*v)))
            if rows: self.strip(rows[-1],row)
            rows.append(row)
        self.f.extend((tuple(reversed(rows[0])),tuple(rows[-1])))

    def ellipsoid(self,center,radii,segments=16,rings=9):
        center=Vector(center)
        top=self.vert(center+Vector((0,0,radii[2])))
        prev=None
        for j in range(1,rings):
            phi=math.pi*j/rings
            row=[]
            for i in range(segments):
                a=TAU*i/segments
                row.append(self.vert(center+Vector((radii[0]*math.sin(phi)*math.cos(a),
                        radii[1]*math.sin(phi)*math.sin(a),radii[2]*math.cos(phi)))))
            if prev:
                self.strip(row,prev)
            else:
                self.f.extend((top,row[i],row[(i+1)%segments]) for i in range(segments))
            prev=row
        bottom=self.vert(center-Vector((0,0,radii[2])))
        self.f.extend((bottom,prev[(i+1)%segments],prev[i]) for i in range(segments))

    def blade(self,base,tip,width,thickness,tilt=0,small=False):
        base,tip=Vector(base),Vector(tip)
        axis=(tip-base).normalized()
        u=axis.cross(Vector((0,0,1)))
        if u.length<0.01: u=axis.cross(Vector((0,1,0)))
        u.normalize()
        u=u*math.cos(tilt)+axis.cross(u)*math.sin(tilt)
        v=axis.cross(u)
        rows=[]
        profile=[(0,.14),(.15,.65),(.40,1),(.80,.52),(.96,.13)]
        facets=[(1,0),(.46,.68),(0,1),(-.54,.55),(-1,0),(-.4,-.5),(0,-.7),(.5,-.4)]
        if small:
            # Preserve both ridged faces and the tapered tip on sub-millimetre
            # branchlets while avoiding unused facet rows deep inside a cluster.
            profile=[(0,.13),(.30,1),(.78,.48)]
            facets=[(1,0),(.35,.70),(0,1),(-1,0),(-.33,-.51),(0,-.67)]
        for t,w in profile:
            center=base.lerp(tip,t)+v*(.7*thickness*math.sin(math.pi*t))
            row=[self.vert(center+u*width*w*a+v*thickness*w*b) for a,b in facets]
            if rows: self.strip(rows[-1],row)
            rows.append(row)
        self.f.append(tuple(reversed(rows[0])))
        apex=self.vert(tip)
        self.f.extend((rows[-1][i],rows[-1][(i+1)%len(facets)],apex) for i in range(len(facets)))


def mound(batch,rx,ry,height,rings,segments,face,center=(0,0),tint=None,base_z=None):
    """Rounded irregular patch, closed underneath. face(x,y,r,a) gives upper surface."""
    prev=None
    cx,cy=center
    def point(x,y,r,a):
        z=face(x,y,r,a)
        return batch.vert((x+cx,y+cy,z),tint(x,y,r,a) if tint else None)
    top=point(0,0,0,0)
    for j in range(1,rings+1):
        r=j/rings
        row=[]
        for i in range(segments):
            a=TAU*i/segments
            edge=1+.034*math.sin(3*a+.3)+.04*math.cos(5*a)+.017*math.sin(9*a)
            x,y=rx*r*edge*math.cos(a),ry*r*edge*math.sin(a)
            row.append(point(x,y,r,a))
        if prev: batch.strip(row,prev)
        else: batch.f.extend((top,row[i],row[(i+1)%segments]) for i in range(segments))
        prev=row
    lower=[]
    for idx in prev:
        x,y,z=batch.v[idx]
        lower.append(batch.vert((x,y,(min(-height*.12,z-height*.035) if base_z is None else base_z)),tint(0,0,1,0) if tint else None))
    batch.strip(lower,prev)
    foot=batch.vert((cx,cy,(-height*.14 if base_z is None else base_z)),tint(0,0,1,0) if tint else None)
    batch.f.extend((foot,lower[(i+1)%segments],lower[i]) for i in range(segments))
