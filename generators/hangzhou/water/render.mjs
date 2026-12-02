// Serve and render only the exported GLBs. The lighting panorama is synthesized offline.
import {createServer} from 'node:http';
import {dirname,resolve,sep} from 'node:path';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
const require=createRequire(import.meta.url);
const {chromium}=require(process.env.WATER_PLAYWRIGHT || 'playwright-core');
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const three=resolve(dirname(require.resolve('three')),'..');
const data=JSON.parse(execFileSync(process.env.PYTHON || 'python3',['-B','-c','import json; from catalogue import ASSETS;print(json.dumps(ASSETS))'],{cwd:resolve(root,'source'),encoding:'utf8'}));
const server=createServer(async(req,res)=>{
  try{
    if(req.url==='/'){res.setHeader('Content-Type','text/html');return res.end('<script type="importmap">{"imports":{"three":"/lib/build/three.module.js"}}</script>');}
    const lib=req.url.startsWith('/lib/');
    const folder=lib?three:root;
    const path=resolve(folder,'.'+(lib?req.url.slice(4):req.url));
    if(!path.startsWith(folder+sep))throw Error();
    res.setHeader('Content-Type',path.endsWith('.js')?'text/javascript':'application/octet-stream');res.end(await readFile(path));
  }catch{res.statusCode=404;res.end();}
});
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
let browser;
try{
  browser=await chromium.launch({executablePath:process.env.WATER_CHROME || chromium.executablePath(),headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  const page=await browser.newPage();page.on('pageerror',console.error);
  await page.goto('http://127.0.0.1:'+server.address().port);
  await page.evaluate(async()=>{
    const T=await import('three');const {GLTFLoader}=await import('/lib/examples/jsm/loaders/GLTFLoader.js');
    const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(1200,900);
    r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.04;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
    const W=512,H=256,skyPixels=new Float32Array(W*H*4);const sun=new T.Vector3(-3.3,4.1,1.3).normalize();
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){
      const a=(x+.5)/W*Math.PI*2-Math.PI,b=((y+.5)/H-.5)*Math.PI;
      const h=Math.sin(b),dx=Math.cos(b)*Math.cos(a),dz=Math.cos(b)*Math.sin(a),spot=Math.max(0,dx*sun.x+h*sun.y+dz*sun.z);
      const cloud=.59+.33*Math.sin(4*a+1.8*b)*Math.cos(6*b-2*a)+.09*Math.cos(14*a+17*b);
      const band=.13+.10*Math.sin(3*a+.74)+.066*Math.cos(7*a)+.042*Math.sin(21*a+.6)+.016*Math.cos(53*a)+.011*Math.sin(98*a);
      const treeline=1/(1+Math.exp((h-band)*140));const diffuse=1.2*Math.exp(-2.0*Math.max(0,h))+.22;
      const col=[diffuse+.25*cloud,diffuse+.36*cloud,diffuse+.60*cloud];
      for(let i=0;i<3;i++){
        const ground=[.102,.128,.091][i]*(.76+.24*Math.sin(a*6+1))+Math.max(0,-h)*.12;
        skyPixels[(y*W+x)*4+i]=col[i]*(1-treeline)+ground*treeline+(28*spot**1000+1.6*spot**34)*[1,.87,.64][i];
      }
      skyPixels[(y*W+x)*4+3]=1;
    }
    const sky=new T.DataTexture(skyPixels,W,H,T.RGBAFormat,T.FloatType);sky.mapping=T.EquirectangularReflectionMapping;sky.needsUpdate=true;
    const pm=new T.PMREMGenerator(r),env=pm.fromEquirectangular(sky);
    window.shoot=async(id,eye,look,fov)=>{
      const gl=await new GLTFLoader().loadAsync('/models/'+id+'.glb');const scene=new T.Scene();scene.add(gl.scene);scene.environment=env.texture;scene.environmentIntensity=.93;
      const meshes=[],water=[];gl.scene.traverse(o=>{if(!o.isMesh)return;meshes.push(o);o.castShadow=!o.material.transparent;o.receiveShadow=true;if(o.material.name.startsWith('water-'))water.push(o);});
      if(!water.length)throw Error('No water in '+id);
      const box=new T.Box3().setFromObject(gl.scene),c=box.getCenter(new T.Vector3()),size=box.getSize(new T.Vector3()),span=Math.max(...size.toArray());
      const lamp=new T.DirectionalLight(0xffedce,2.25);lamp.position.copy(sun).multiplyScalar(6);lamp.castShadow=true;lamp.shadow.mapSize.set(2048,2048);Object.assign(lamp.shadow.camera,{left:-2.6,right:2.6,top:2.6,bottom:-2.6,near:.05,far:15});lamp.shadow.normalBias=.0021;lamp.shadow.bias=-.00016;scene.add(lamp);
      const groundMat=new T.MeshStandardMaterial({color:0x526363,roughness:.99});
      // An adjoining open ground surface seats shallow terrain at its actual
      // perimeter elevation while leaving every deep pool and pothole unobstructed.
      const rim=meshes.find(o=>o.name.includes('薄边收口'));
      let ground;
      if(rim){
        const positions=rim.geometry.attributes.position,edges=new Map();
        for(let i=0;i<positions.count;i++){
          const p=new T.Vector3().fromBufferAttribute(positions,i).applyMatrix4(rim.matrixWorld);
          const key=[p.x.toFixed(5),p.z.toFixed(5)].join(',');
          if(!edges.has(key)||edges.get(key).y<p.y)edges.set(key,p);
        }
        const ring=[...edges.values()].sort((p,q)=>Math.atan2(p.z,p.x)-Math.atan2(q.z,q.x));
        const vertices=[],triangles=[];
        for(const point of ring){
          vertices.push(point.x*.999,point.y-.0021,point.z*.999);
          const radius=Math.hypot(point.x,point.z);
          vertices.push(point.x*40/radius,point.y-.003,point.z*40/radius);
        }
        for(let i=0;i<ring.length;i++){
          const j=(i+1)%ring.length;
          triangles.push(2*i,2*j,2*i+1,2*j,2*j+1,2*i+1);
        }
        const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geo.setIndex(triangles);geo.computeVertexNormals();
        ground=new T.Mesh(geo,groundMat);
      }else{
        ground=new T.Mesh(new T.PlaneGeometry(50,50),groundMat);ground.rotation.x=-Math.PI/2;ground.position.y=box.min.y-.007;
      }
      ground.receiveShadow=true;scene.add(ground);
      scene.background=sky;
      const tg=new T.WebGLCubeRenderTarget(256,{type:T.HalfFloatType});const camProbe=new T.CubeCamera(.018,30,tg);
      let main=water.find(o=>o.name.includes('水面')) || water[0];let wb=new T.Box3().setFromObject(main);camProbe.position.copy(wb.getCenter(new T.Vector3()));camProbe.position.y=wb.max.y+.051;
      scene.add(camProbe);water.forEach(o=>o.visible=false);camProbe.update(r,scene);water.forEach(o=>o.visible=true);const local=pm.fromCubemap(tg.texture);
      water.forEach(o=>{o.material.envMap=local.texture;o.material.envMapIntensity=1.38;});
      scene.background=new T.Color(0x637777);
      const aspect=4/3,ortho=new T.OrthographicCamera(-1,1,1,-1,.025,100);
      ortho.position.copy(c).add(new T.Vector3(1.25,1.29,1.62).normalize().multiplyScalar(span*2));ortho.lookAt(c);ortho.updateMatrixWorld();
      let l=Infinity,h=-Infinity,t=-Infinity,b=Infinity;
      const v=new T.Vector3();
      for(const o of meshes){const p=o.geometry.attributes.position;for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld).applyMatrix4(ortho.matrixWorldInverse);l=Math.min(l,v.x);h=Math.max(h,v.x);b=Math.min(b,v.y);t=Math.max(t,v.y);}}
      const hh=.56*Math.max(t-b,(h-l)/aspect),cx=(l+h)/2,cy=(b+t)/2;
      Object.assign(ortho,{left:cx-hh*aspect,right:cx+hh*aspect,bottom:cy-hh,top:cy+hh});ortho.updateProjectionMatrix();
      const camera=new T.PerspectiveCamera(fov,aspect,.012,100);camera.position.fromArray(eye);camera.lookAt(...look);
      const result=[];for(const cam of [ortho,camera]){r.render(scene,cam);result.push(r.domElement.toDataURL('image/webp',.95).split(',')[1]);}
      const materials=new Set(),geos=new Set(),tex=new Set();for(const o of meshes){geos.add(o.geometry);materials.add(o.material);for(const v of Object.values(o.material))if(v?.isTexture&&v!==local.texture)tex.add(v);}
      geos.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());tex.forEach(v=>{v.dispose();v.source?.data?.close?.();});local.dispose();tg.dispose();ground.geometry.dispose();ground.material.dispose();lamp.shadow.dispose();
      return result;
    };
  });
  await mkdir(resolve(root,'previews'),{recursive:true});
  for(const [key,[,,,,eye,look,fov]] of Object.entries(data)){
    if(process.argv.length>2&&!process.argv.slice(2).includes(key))continue;
    const id='water-proc-hz-'+key;
    const pair=await page.evaluate(args=>window.shoot(...args),[id,eye,look,fov]);
    for(const [i,img] of pair.entries())await writeFile(resolve(root,'previews',id+(i?'-detail':'')+'.webp'),Buffer.from(img,'base64'));
    console.log(id,'two renders');
  }
}finally{await browser?.close();server.close();}
