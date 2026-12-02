// Optional publication renderer. The mesh generator itself uses no npm dependencies.
const fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {execFileSync}=require('node:child_process');
const crypto=require('node:crypto'),{chromium}=require('playwright'),validator=require('gltf-validator');
const here=__dirname,root=path.dirname(here),three=path.dirname(path.dirname(require.resolve('three')));
const info=JSON.parse(execFileSync('python3',['-B',path.join(here,'catalog.py')],{encoding:'utf8'}));
fs.mkdirSync(path.join(root,'previews'),{recursive:true});
const ids=process.argv.slice(2).length?process.argv.slice(2):Object.keys(info);
const html=fs.readFileSync(path.join(here,'preview.html'));
const server=http.createServer((req,res)=>{
  let p;
  if(req.url==='/')return res.setHeader('Content-Type','text/html'),res.end(html);
  if(req.url.startsWith('/models/'))p=path.join(root,'models',path.basename(req.url));
  else if(req.url.startsWith('/three/'))p=path.resolve(three,req.url.slice(7));else return res.writeHead(404).end();
  if(!(p.startsWith(three+path.sep)||p.startsWith(root+path.sep)))return res.writeHead(403).end();
  res.setHeader('Content-Type',p.endsWith('.js')?'text/javascript':'model/gltf-binary');fs.createReadStream(p).on('error',()=>res.writeHead(404).end()).pipe(res);
});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));let browser;
 try{
  browser=await chromium.launch({channel:process.env.CHROME_CHANNEL||'chrome',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
  const page=await browser.newPage();page.on('pageerror',e=>console.error(e));
  const manifestPath=path.join(root,'manifest.json');
  const rows=new Map((fs.existsSync(manifestPath)?JSON.parse(fs.readFileSync(manifestPath)):[]).map(r=>[r.id,r]));
  for(const [i,id] of ids.entries()){
   const spec=info[id];if(!spec)throw Error(id);
   const f='models/'+id+'.glb',blob=fs.readFileSync(path.join(root,f));
   const validation=await validator.validateBytes(blob);
   if(validation.issues.numErrors||validation.issues.numWarnings)throw Error(id+' '+JSON.stringify(validation.issues.messages.filter(m=>m.severity<2).slice(0,12)));
   if(i%3===0){await page.goto('http://127.0.0.1:'+server.address().port);await page.waitForFunction(()=>!!window.renderModel);}
   const result=await page.evaluate(({id,spec})=>window.renderModel(id,spec),{id,spec});
   const preview='previews/'+id+'.webp',detail='previews/'+id+'-detail.webp';
   for(const [file,pixels] of [[preview,result[0]],[detail,result[1]]])fs.writeFileSync(path.join(root,file),Buffer.from(pixels,'base64'));
   rows.set(id,{id,scene:spec[9],season:spec[10],localSource:spec[11],localNote:spec[12],name:spec[1],description:spec[2],structure:spec[3],file:f,preview,detail,hash:crypto.createHash('sha256').update(blob).digest('hex'),command:'python3 build_one.py '+id+' "$(pwd)/../models/'+id+'.glb"'});
   const tmp=manifestPath+'.tmp';fs.writeFileSync(tmp,JSON.stringify(Object.keys(info).filter(k=>rows.has(k)).map(k=>rows.get(k)),null,2)+'\n');fs.renameSync(tmp,manifestPath);
   console.log(id,blob.length,result[2],'triangles');
  }
 }finally{if(browser)await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
