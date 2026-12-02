import { deflateSync } from 'node:zlib';

// Encodes RGB scanlines directly, so generation also works on a headless machine.
const crcTable = Uint32Array.from({ length: 256 }, (_, k) => {
  let n = k;
  for (let i = 0; i < 8; i++) n = (n & 1) ? (0xedb88320 ^ (n >>> 1)) : n >>> 1;
  return n >>> 0;
});
function chunk(tag, data) {
  const bytes = Buffer.from(tag), part = Buffer.alloc(data.length + 12);
  part.writeUInt32BE(data.length); bytes.copy(part, 4); data.copy(part, 8);
  let crc = 0xffffffff;
  for (const n of part.subarray(4, -4)) crc = crcTable[(crc ^ n) & 255] ^ (crc >>> 8);
  part.writeUInt32BE((crc ^ 0xffffffff) >>> 0, part.length - 4);
  return part;
}
function png(w, h, data,channels=3) {
  const rows = Buffer.alloc((w * channels + 1) * h);
  for (let y = 0; y < h; y++) data.copy(rows, y * (w * channels + 1) + 1, y*w*channels, (y+1)*w*channels);
  const hdr = Buffer.alloc(13);
  hdr.writeUInt32BE(w); hdr.writeUInt32BE(h, 4); hdr[8]=8; hdr[9]=channels===4?6:2;
  return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',hdr),
    chunk('IDAT',deflateSync(rows,{ level: 7 })),chunk('IEND',Buffer.alloc(0))]);
}
const clamp = x => Math.max(0,Math.min(255,Math.round(x)));
const fract = x => x-Math.floor(x);
function hash(x,y) {
  let n=Math.imul(x+1389,374761393)^Math.imul(y+7951,668265263);
  n=Math.imul(n^(n>>>13),1274126177);
  return ((n^(n>>>16))>>>0)/4294967296;
}
function noise(u,v,nx,ny) {
  const a=u*nx,b=v*ny,x=Math.floor(a),y=Math.floor(b);
  let s=fract(a),t=fract(b);s=s*s*(3-2*s);t=t*t*(3-2*t);
  const pick=(i,j)=>hash(((i%nx)+nx)%nx,((j%ny)+ny)%ny);
  return (1-t)*((1-s)*pick(x,y)+s*pick(x+1,y))+t*((1-s)*pick(x,y+1)+s*pick(x+1,y+1));
}
function surface(width,height, sample, strength) {
  const field=new Float32Array(width*height), rgb=Buffer.alloc(width*height*3), normals=Buffer.alloc(rgb.length);
  for(let y=0;y<height;y++)for(let x=0;x<width;x++){
    const i=y*width+x,[r,g,b,h]=sample(x/width,y/height);field[i]=h;
    rgb[i*3]=clamp(r);rgb[i*3+1]=clamp(g);rgb[i*3+2]=clamp(b);
  }
  for(let y=0;y<height;y++)for(let x=0;x<width;x++){
    const dx=(field[y*width+(x+1)%width]-field[y*width+(x+width-1)%width])*strength;
    const dy=(field[((y+1)%height)*width+x]-field[((y+height-1)%height)*width+x])*strength;
    const l=Math.hypot(dx,dy,1), i=(y*width+x)*3;
    normals[i]=clamp(127.5*(1-dx/l));normals[i+1]=clamp(127.5*(1+dy/l));normals[i+2]=clamp(127.5*(1+1/l));
  }
  return [png(width,height,rgb),png(width,height,normals)];
}

export function barkMaps(kind,base,size=1024){
  return surface(size,size,(u,v)=>{
    const wobble=noise(u,v,7,3), line=noise(u+wobble*0.032,v,77,9);
    const grain=noise(u,v,270,70),patch=noise(u,v,12,9);
    let tone=0.8+0.37*patch+0.13*grain, relief=line*.22;
    if(kind==='paper'){
      const mark=noise(u+0.011*Math.sin(v*31.416),v,21,167);
      const lenticel=Math.min(1,Math.max(0,(mark-.68)*7.6));
      const peel=Math.max(0,noise(u,v,7,32)-.65);
      tone=(.91+.12*patch+.065*grain)*(1-.66*lenticel)-peel*.7;relief=.12*patch-.28*lenticel+.16*peel;
    }else if(kind==='palm'){
      const y=v*17, alternate=Math.floor(y)%2===0?.25:.75;
      const groove=Math.exp(-22*Math.abs(fract(y+0.26*Math.cos(2*Math.PI*(u*8+alternate)))-.45));
      tone=.78+.26*line+.26*patch-.40*groove;relief=.27*line-.45*groove;
    }else if(kind==='smooth'){
      const scar=Math.max(0,(noise(u,v,20,42)-.70)*3);
      tone=.76+.38*patch+.17*grain-.24*scar;relief=.21*line+.17*patch-.15*scar;
    }else{
      const ridge=noise(u+.035*wobble+.012*noise(u,v,23,5),v,48,5);
      const crack=Math.min(1, Math.max(0,(ridge-.56)*3.6));
      tone=.78+.32*line+.30*patch-.45*crack;
      relief=.28*line+.38*ridge-.70*crack+.08*grain;
    }
    return [base[0]*tone,base[1]*tone+(patch-.5)*6,base[2]*tone,relief];
  },3.6);
}

export function bladeMaps(kind,base){
  if(kind==='fan'||kind==='palmate'){
    const fan=kind==='fan';
    return surface(512,512,(u,v)=>{
      // UVs are a planar projection of each lamina. Angular ridges actually
      // radiate from its petiole as the physical margin folds out of plane.
      const x=(u-.5)/(fan?.49:.43),y=(v-(fan?0:.30))/(fan?.94:.61);
      const a=Math.atan2(x,y),r=Math.hypot(x,y),m=noise(u,v,13,14),fine=noise(u,v,85,64);
      const dist=(n)=>Math.abs(n-Math.round(n));
      const strong=fan?Math.exp(-23*dist(a*6.8)*Math.max(.21,r)):
        Math.exp(-92*Math.abs(a-Math.round(a/1.14)*1.14)*Math.max(.22,r));
      let side;
      if(fan){
        const forks=(a+.016*Math.sin(11*r+3*a))*14.3;
        side=Math.exp(-18*dist(forks)*Math.max(.3,r));
      }else{
        const lobe=Math.round(a/1.14)*1.14;
        const lat=Math.abs(x*Math.cos(lobe)-y*Math.sin(lobe));
        const height=x*Math.sin(lobe)+y*Math.cos(lobe);
        side=Math.exp(-20*dist(height*15-lat*11+.05*Math.sin(lat*40)));
      }
      const pigment=.76+.21*m+.06*fine+.09*Math.min(1,r),vein=strong*.82+side*.31;
      return [base[0]*pigment+vein*(fan?20:45),base[1]*pigment+vein*(fan?21:26),base[2]*pigment+vein*(fan?7:17),.26*strong+.100*side+.044*m];
    },3.2);
  }
  return surface(256,512,(u,v)=>{
    const across=Math.abs(2*u-1), mid=Math.exp(-57*across), mottling=noise(u,v,13,16);
    const sideLine=v*(kind==='lance'?22:12)-across*.66+across*across*.16;
    const sideVein=Math.exp(-18*Math.abs(fract(sideLine)-.5))*(1-across*.76);
    const fan=Math.exp(-17*Math.abs(fract(13*(2*u-1)+1.42*Math.sin(v*2.1)*(2*u-1))-.5));
    const long=Math.exp(-14*Math.abs(fract(u*11)-.5));
    const basal=kind==='camphor'?Math.exp(-20*Math.abs(across-.68*Math.sin(Math.PI*v)**.75)):0;
    const veins=kind==='needle'?long:sideVein+basal*1.8;
    const margin=across**7;
    const value=.88+.17*mottling+.09*v+.08*margin;
    const pale=24*mid+15*veins;
    return [base[0]*value+pale+5*margin,base[1]*value+pale*.85,base[2]*value+pale*.54,.18*mid+.095*veins+.055*mottling];
  },2.4);
}


// A complete opposite-leaved short shoot, with separate slender leaflets,
// enamelled midribs and transparent gaps. Alpha is sampled only on bent sprays.
export function copperSpray(){
  const w=256,h=512,pixels=Buffer.alloc(w*h*4);
  const paint=(x,y,r,color)=>{
    const lo=Math.max(0,Math.floor(x-r-1)),hi=Math.min(w-1,Math.ceil(x+r+1));
    for(let j=Math.max(0,Math.floor(y-r-1));j<=Math.min(h-1,Math.ceil(y+r+1));j++){
      for(let i=lo;i<=hi;i++){
        const a=Math.max(0,Math.min(1,r+.7-Math.hypot(x-i,y-j))),n=(j*w+i)*4;
        if(a*255>pixels[n+3]){for(let k=0;k<3;k++)pixels[n+k]=color[k];pixels[n+3]=a*255;}
      }
    }
  };
  const center=t=>128+6*Math.sin(t*4.5);
  for(let y=5;y<510;y++)paint(center(y/512),y,.9+1.2*(1-y/512),[155,109,58]);
  for(let k=0;k<21;k++)for(const side of [-1,1]){
    const start=(k+.5)/22,baseX=center(start),baseY=10+start*485;
    const spread=(37+73*Math.sin(start*Math.PI)**.64)*(1-.28*start);
    for(let j=0;j<=150;j++){
      const t=j/150, x=baseX+side*t*spread,y=baseY+(13+17*start)*t+8*Math.sin(t*Math.PI);
      const variation=Math.sin(k*4+side)*13;
      const color=[185+variation+17*t,126+variation+20*t,61+12*t];
      paint(x,y,.72+3.2*Math.sin(t*Math.PI)**.73,color);
    }
  }
  return png(w,h,pixels,4);
}
export function petalMaps(){
  return surface(384,384,(u,v)=>{
    const m=noise(u,v,18,15),fine=noise(u,v,83,67);
    const x=2*u-1,thread=Math.exp(-18*Math.abs(fract(x*(6-2*v)+.2*Math.sin(v*7+x))-.5));
    const throat=Math.exp(-5*v)*(.6+.4*thread),k=.90+.06*m+.04*fine+.035*thread;
    return [250*k,248*k-43*throat-10*thread,249*k-33*throat-5*thread,.08*thread+.023*fine];
  },2.4);
}
