import { writeFileSync } from 'node:fs';

export const V=(x=0,y=0,z=0)=>[x,y,z];
export const add=(a,b)=>a.map((n,i)=>n+b[i]);
export const sub=(a,b)=>a.map((n,i)=>n-b[i]);
export const mul=(a,n)=>a.map(x=>x*n);
export const norm=a=>mul(a,1/(Math.hypot(...a)||1));
export const mix=(a,b,t)=>a.map((n,i)=>n+(b[i]-n)*t);
export const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
export const turn=(angle,up=0)=>norm([Math.cos(angle),up,Math.sin(angle)]);
export const offset=(p,dir,dist)=>add(p,mul(dir,dist));
export const TAU=2*Math.PI;
export function basis(axis){
  const u=norm(cross(Math.abs(axis[1])>.92?[0,0,1]:[0,1,0],axis));return [u,cross(axis,u)];
}
export function rng(seed){
  let n=seed;
  return (low=0,high=1)=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return low+(high-low)*n/4294967296};
}
export class Part{
  positions=[]; normals=[]; colors=[]; uvs=[]; indices=[];
  vertex(p,n,uv,tint=1){
    const i=this.positions.length/3;this.positions.push(...p);this.normals.push(...norm(n));
    this.uvs.push(...uv);const c=Array.isArray(tint)?tint:[tint,tint,tint];
    this.colors.push(...c.map(x=>Math.round(255*Math.max(0,Math.min(1,x)))),255);
    return i;
  }
  quad(a,b,c,d){this.indices.push(a,b,c,a,c,d)}
}
// Source triangles are emitted a shoot at a time. Consecutive index windows
// preserve their exact order, UVs and normals while allowing 16-bit GLB indices.
function indexWindows(part){
  const windows=[];
  let start=0,low=Infinity,high=-Infinity;
  function emit(end){
    const last=high+1;
    windows.push({
      positions:part.positions.slice(low*3,last*3),normals:part.normals.slice(low*3,last*3),
      colors:part.colors.slice(low*4,last*4),uvs:part.uvs.slice(low*2,last*2),
      indices:part.indices.slice(start,end).map(index=>index-low),
    });
    start=end;low=Infinity;high=-Infinity;
  }
  for(let i=0;i<part.indices.length;i+=3){
    const a=part.indices[i],b=part.indices[i+1],c=part.indices[i+2];
    const lo=Math.min(a,b,c),hi=Math.max(a,b,c);
    if(high>=low&&Math.max(high,hi)-Math.min(low,lo)>=65535)emit(i);
    low=Math.min(low,lo);high=Math.max(high,hi);
  }
  if(start<part.indices.length)emit(part.indices.length);
  return windows;
}
export function writeGLB(dest, parts, materials, maps, extras){
  const d={asset:{version:'2.0',generator:'Original Lab / botanical geometry'},scene:0,scenes:[{nodes:[0]}],nodes:[{name:extras.id,mesh:0,extras}],meshes:[{primitives:[]}],materials:[],images:[],textures:[],samplers:[{magFilter:9729,minFilter:9987,wrapS:10497,wrapT:10497}],accessors:[],bufferViews:[],buffers:[]};
  const buffers=[];let total=0;
  function view(src,target){
    const buffer=Buffer.isBuffer(src)?src:Buffer.from(src.buffer,src.byteOffset,src.byteLength);
    const idx=d.bufferViews.length; d.bufferViews.push({buffer:0,byteOffset:total,byteLength:buffer.length,...(target?{target}:{})});
    buffers.push(buffer);total+=buffer.length;const pad=(-total)&3;if(pad){buffers.push(Buffer.alloc(pad));total+=pad}return idx;
  }
  function attr(data,type,componentType,count,target,other={}){
    const index=d.accessors.length;d.accessors.push({bufferView:view(data,target),componentType,count,type,...other});return index;
  }
  const textureIndices=new Map();
  for(const [key,map] of Object.entries(maps)){
    const i=d.images.length;d.images.push({name:key,mimeType:'image/png',bufferView:view(map)});
    d.textures.push({source:i,sampler:0});textureIndices.set(key,i);
  }
  let projectedBytes=total;
  for(const [key,part] of Object.entries(parts)){
    const vertices=part.positions.length/3;
    const uvBytes=materials[key].diff?(key==='blade'||key==='spray'?4:8):0;
    projectedBytes+=vertices*(28+uvBytes)+part.indices.length*(vertices<=65535?2:4);
  }
  for(const [key,whole] of Object.entries(parts)){
    if(!whole.indices.length)continue;
    const mat=materials[key],material=d.materials.length;
    const pbr={baseColorFactor:mat.color||[1,1,1,1],metallicFactor:0,roughnessFactor:mat.rough??.78};
    if(mat.diff)pbr.baseColorTexture={index:textureIndices.get(mat.diff)};
    const m={name:key,pbrMetallicRoughness:pbr,doubleSided:!!mat.double};
    if(mat.transmission){
      d.extensionsUsed=['KHR_materials_transmission','KHR_materials_ior'];
      m.extensions={KHR_materials_transmission:{transmissionFactor:mat.transmission},KHR_materials_ior:{ior:1.37}};
    }
    if(mat.alpha){m.alphaMode='MASK';m.alphaCutoff=.32;}
    if(mat.bump)m.normalTexture={index:textureIndices.get(mat.bump),scale:mat.strength??.65};d.materials.push(m);
    const windows=projectedBytes>30000000&&whole.positions.length/3>65535?indexWindows(whole):[whole];
    for(const p of windows){
      let min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];
      for(let i=0;i<p.positions.length;i++){const n=p.positions[i],j=i%3;min[j]=Math.min(min[j],n);max[j]=Math.max(max[j],n);}
      const count=p.positions.length/3;
      const attributes={POSITION:attr(new Float32Array(p.positions),'VEC3',5126,count,34962,{min:min.map(Math.fround),max:max.map(Math.fround)}),NORMAL:attr(new Float32Array(p.normals),'VEC3',5126,count,34962),COLOR_0:attr(new Uint8Array(p.colors),'VEC4',5121,count,34962,{normalized:true})};
      if(mat.diff){
        if(key==='blade'||key==='spray'){
          const uv=Uint16Array.from(p.uvs,n=>Math.round(65535*Math.min(1,Math.max(0,n))));
          attributes.TEXCOORD_0=attr(uv,'VEC2',5123,count,34962,{normalized:true});
        }else attributes.TEXCOORD_0=attr(new Float32Array(p.uvs),'VEC2',5126,count,34962);
      }
      const small=count<=65535;
      const indices=attr(small?new Uint16Array(p.indices):new Uint32Array(p.indices),'SCALAR',small?5123:5125,p.indices.length,34963);
      d.meshes[0].primitives.push({attributes,indices,material});
    }
  }
  d.buffers=[{byteLength:total}];
  const s=Buffer.from(JSON.stringify(d)),json=Buffer.alloc((s.length+3)&~3,32);s.copy(json);
  const header=Buffer.alloc(20),bh=Buffer.alloc(8);header.write('glTF');header.writeUInt32LE(2,4);header.writeUInt32LE(28+json.length+total,8);
  header.writeUInt32LE(json.length,12);header.write('JSON',16);bh.writeUInt32LE(total);bh.write('BIN\0',4);
  writeFileSync(dest,Buffer.concat([header,json,bh,...buffers]));
}
