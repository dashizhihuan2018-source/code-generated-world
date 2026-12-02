import {mkdirSync,renameSync,rmSync} from 'node:fs';
import {dirname,resolve} from 'node:path';
import {Tree} from './botany.mjs';
import {Part,writeGLB} from './mesh.mjs';
import {barkMaps,bladeMaps,copperSpray,petalMaps} from './textures.mjs';
import {species} from './canopy.mjs';
const [id,filename]=process.argv.slice(2);
const prefix='trees-proc-hz-',key=id?.slice(prefix.length),s=species[key];
if(!id?.startsWith(prefix)||!Object.hasOwn(species,key)||!filename)throw Error('Unknown tree ID or missing output');
const seed=Array.from(id).reduce((a,c)=>(Math.imul(a,31)+c.charCodeAt(0))>>>0,42);
const tree=new Tree(seed);tree.flowers=[];tree.parts.pollen=new Part();
s.grow(tree);
const [bark,barkNormal]=barkMaps(s.bark||'furrow',s.wood);
const [twig,twigNormal]=barkMaps(key==='cherry'?'paper':'smooth',key==='willow'?[147,138,65]:key==='peach'?[142,81,65]:s.wood,384);
const maps={bark,barkNormal,twig,twigNormal};
if(tree.parts.blade.indices.length)[maps.blade,maps.leafNormal]=bladeMaps(s.kind||'oval',s.green);
if(tree.parts.spray.indices.length)maps.spray=copperSpray();
if(tree.parts.petal.indices.length)[maps.petal,maps.petalNormal]=petalMaps();
const materials={
 trunk:{diff:'bark',bump:'barkNormal',rough:.91},branch:{diff:'twig',bump:'twigNormal',rough:.75,strength:.4},
 blade:{diff:'blade',bump:'leafNormal',rough:['camphor','osmanthus'].includes(key)?.47:.68,double:true,transmission:.075,strength:.51},
 bud:{color:['cherry','plum','peach'].includes(key)?[.38,.075,.085,1]:[.25,.15,.08,1],rough:.8},
 petal:{diff:'petal',bump:'petalNormal',strength:.40,double:true,rough:.64,transmission:.12},pollen:{color:[1,.65,.16,1],rough:.7},
 fruit:{color:s.fruit||[.3,.17,.09,1],rough:key==='camphor'?.4:.77},spray:{diff:'spray',rough:.79,double:true,alpha:true}
};
const pts=tree.flowers.length?tree.flowers:tree.tips;
let ylo=Infinity,yhi=-Infinity;
for(const p of pts){ylo=Math.min(ylo,p[1]);yhi=Math.max(yhi,p[1]);}
const ymid=ylo+.47*(yhi-ylo);
const score=p=>.62*p[0]-.79*p[2]-.50*Math.abs(p[1]-ymid);
const focus=pts.reduce((a,b)=>score(a)>score(b)?a:b);
const out=resolve(filename),tmp=out+'.'+process.pid+'.tmp';mkdirSync(dirname(out),{recursive:true});
try{writeGLB(tmp,tree.parts,materials,maps,{id,seed,unit:'metre',focus,detailSpan:s.detail});renameSync(tmp,out);}finally{rmSync(tmp,{force:true});}
