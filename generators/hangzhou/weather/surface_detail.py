"""Build a seamless tangent-space grain map and embed it in the GLB."""
import numpy as np
import bpy


def lattice(rng,n,scale):
    cell=rng.uniform(-1,1,(scale,scale)).astype('f')
    positions=np.arange(n,dtype='f')*scale/n
    base=positions.astype('i')
    weights=positions-base
    weights=weights*weights*(3-2*weights)
    result=0.
    for j in (0,1):
        for i in (0,1):
            result=result+cell[(base[:,None]+j)%scale,(base[None,:]+i)%scale]*(
                weights[:,None] if j else 1-weights[:,None])*(weights[None,:] if i else 1-weights[None,:])
    return result


def grain(obj, seed, tile_metres, strength, name):
    mesh=obj.data
    n=1024
    rng=np.random.default_rng(seed)
    broad=lattice(rng,n,24)
    middle=lattice(rng,n,91)
    fine=lattice(rng,n,228)
    # Clusters, chipped grain faces and narrow intergranular pores.
    profile=.54*broad+.36*middle+.34*fine+.07*rng.uniform(-1,1,(n,n))
    profile-=.28*np.maximum(0,.29-np.abs(middle))
    nx=(np.roll(profile,1,axis=1)-np.roll(profile,-1,axis=1))*2.7
    ny=(np.roll(profile,1,axis=0)-np.roll(profile,-1,axis=0))*2.7
    inv=1/np.sqrt(nx*nx+ny*ny+1)
    rgba=np.ones((n,n,4),dtype='f')
    rgba[:,:,0]=.5+.5*nx*inv; rgba[:,:,1]=.5+.5*ny*inv; rgba[:,:,2]=.5+.5*inv
    image=bpy.data.images.new(name,width=n,height=n,alpha=False)
    image.colorspace_settings.name='Non-Color'
    image.pixels.foreach_set(rgba.reshape(-1))
    image.file_format='PNG';image.pack()
    coords=np.empty(len(mesh.vertices)*3,dtype='f');mesh.vertices.foreach_get('co',coords)
    coords=coords.reshape(-1,3)
    normals=np.empty(len(mesh.polygons)*3,dtype='f');mesh.polygons.foreach_get('normal',normals)
    major=np.abs(normals.reshape(-1,3)).argmax(axis=1)
    lengths=np.empty(len(mesh.polygons),dtype='i');mesh.polygons.foreach_get('loop_total',lengths)
    faces=np.repeat(major,lengths)
    indices=np.empty(len(mesh.loops),dtype='i');mesh.loops.foreach_get('vertex_index',indices)
    pts=coords[indices]; uv=np.empty((len(indices),2),dtype='f')
    for axis,(u,v) in enumerate(((1,2),(0,2),(0,1))):
        mask=faces==axis
        uv[mask,0]=pts[mask,u]/tile_metres;uv[mask,1]=pts[mask,v]/tile_metres
    layer=mesh.uv_layers.new(name='Grain coordinates')
    layer.data.foreach_set('uv',uv.reshape(-1))
    mat=mesh.materials[0]
    nodes=mat.node_tree.nodes
    tex=nodes.new('ShaderNodeTexImage');tex.image=image
    normal=nodes.new('ShaderNodeNormalMap');normal.inputs['Strength'].default_value=strength
    mat.node_tree.links.new(tex.outputs['Color'],normal.inputs['Color'])
    mat.node_tree.links.new(normal.outputs['Normal'],nodes.get('Principled BSDF').inputs['Normal'])
