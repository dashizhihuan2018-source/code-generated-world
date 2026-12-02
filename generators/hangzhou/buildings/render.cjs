// Offline GLB review using Three.js and Chromium. Light rigs and ground are render-only.
const fs=require('node:fs'), path=require('node:path'), http=require('node:http');
const {spawnSync}=require('node:child_process'),{chromium}=require('playwright');
const root=path.join(__dirname,'..'), three=path.resolve(path.dirname(require.resolve('three')),'..');
const args=process.argv.slice(2);
const py=spawnSync('python3',['-B','-c','import json,catalog;print(json.dumps(catalog.ITEMS))'],{cwd:__dirname,encoding:'utf8'});if(py.status)throw Error(py.stderr);
const catalog=JSON.parse(py.stdout),prefix='buildings-proc-hz-';
const server=http.createServer((req,res)=>{
 const u=new URL(req.url,'http://localhost').pathname;
 if(u==='/'){res.setHeader('Content-Type','text/html');res.end('<style>*{margin:0;display:block}</style><script type="importmap">{"imports":{"three":"/three/build/three.module.js","three/addons/":"/three/examples/jsm/"}}</script><canvas></canvas>');return;}
 let f=u.startsWith('/three/')?path.join(three,u.slice(7)):path.join(root,u);
 res.setHeader('Content-Type',f.endsWith('.js')?'text/javascript':'application/octet-stream');fs.createReadStream(f).on('error',()=>{res.statusCode=404;res.end()}).pipe(res);
});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'chrome',args:['--enable-unsafe-swiftshader','--disable-background-networking']});
try{const page=await browser.newPage();await page.goto('http://127.0.0.1:'+server.address().port);
await page.evaluate(async()=>{const T=await import('three'),{GLTFLoader}=await import('three/addons/loaders/GLTFLoader.js'),{RoomEnvironment}=await import('three/addons/environments/RoomEnvironment.js');const canvas=document.querySelector('canvas'),renderer=new T.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});renderer.setSize(1120,840);renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
const pmrem=new T.PMREMGenerator(renderer),studio=new RoomEnvironment(),environment=pmrem.fromScene(studio,.04).texture;const vector=a=>new T.Vector3(a[0],a[2],-a[1]);
window.renderModel=async(id,dir,detail)=>{
const scene=new T.Scene();scene.background=new T.Color(0xc9cbbe);scene.environment=environment;scene.environmentIntensity=.68;
const light=new T.DirectionalLight(0xffefd9,2.3);light.position.set(-8,14,9);light.castShadow=true;light.shadow.mapSize.set(3072,3072);Object.assign(light.shadow.camera,{left:-10,right:10,top:11,bottom:-9,near:1,far:42});light.shadow.normalBias=.008;light.shadow.bias=-.00015;scene.add(light,new T.HemisphereLight(0xf7f8ff,0xb5a48d,.85));
const ground=new T.Mesh(new T.PlaneGeometry(250,250),new T.MeshStandardMaterial({color:0xb3b2a4,roughness:.94}));ground.rotation.x=-Math.PI/2;ground.position.y=-.012;ground.receiveShadow=true;scene.add(ground);
const model=(await new GLTFLoader().loadAsync('/models/'+id+'.glb')).scene;scene.add(model);model.traverse(o=>{if(o.isMesh){o.castShadow=!o.material.transparent;o.receiveShadow=true;for(const slot of ['map','normalMap'])if(o.material[slot])o.material[slot].anisotropy=8}});
const box=new T.Box3().setFromObject(model,true),center=box.getCenter(new T.Vector3());let out=[];
for(let close of [false,true]){
 const d=vector(close?detail[1]:dir).normalize();let target=close?vector(detail[0]):center.clone();let cam;
 if(close){cam=new T.PerspectiveCamera(31,4/3,.05,130);cam.position.copy(target).addScaledVector(d,detail[2]/(2*Math.tan(31*Math.PI/360)));cam.lookAt(target);}
 else{cam=new T.OrthographicCamera(-1,1,1,-1,.05,100);cam.position.copy(target).addScaledVector(d,36);cam.lookAt(target);cam.updateMatrixWorld();const right=new T.Vector3(1,0,0).applyQuaternion(cam.quaternion),up=new T.Vector3(0,1,0).applyQuaternion(cam.quaternion);let minX=Infinity,maxX=-Infinity,minY=Infinity,maxY=-Infinity;
 model.traverse(o=>{if(!o.isMesh)return;const p=o.geometry.getAttribute('position');const v=new T.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);const x=v.dot(right),y=v.dot(up);minX=Math.min(minX,x);maxX=Math.max(maxX,x);minY=Math.min(minY,y);maxY=Math.max(maxY,y)}});
 const h=Math.max((maxX-minX)*.75,maxY-minY)*1.16;target.addScaledVector(right,(maxX+minX)*.5-target.dot(right));target.addScaledVector(up,(maxY+minY)*.5-target.dot(up));cam.position.copy(target).addScaledVector(d,36);cam.lookAt(target);Object.assign(cam,{left:-h*2/3,right:h*2/3,top:h/2,bottom:-h/2});}
 cam.updateProjectionMatrix();renderer.render(scene,cam);out.push(canvas.toDataURL('image/webp',.96).split(',')[1]);}
 const textures=new Set();scene.traverse(o=>{if(o.isMesh){o.geometry.dispose();for(const m of [].concat(o.material)){for(const v of Object.values(m))if(v&&v.isTexture)textures.add(v);m.dispose();}}});textures.forEach(t=>t.dispose());light.shadow.dispose();return out;
};});
for(const [slug,spec] of Object.entries(catalog)){const id=prefix+slug;if(args.length&&!args.includes(id))continue;
 const result=await page.evaluate(async([id,dir,detail])=>window.renderModel(id,dir,detail),[id,spec[4],spec[5]]);
 fs.mkdirSync(path.join(root,'previews'),{recursive:true});for(const [i,s] of ['','-detail'].entries()){fs.writeFileSync(path.join(root,'previews',id+s+'.webp'),Buffer.from(result[i],'base64'))}console.log('Rendered',id);
}
}finally{await browser.close();server.close()}})().catch(e=>{console.error(e);process.exit(1)});
