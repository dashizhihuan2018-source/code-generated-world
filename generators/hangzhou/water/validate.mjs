import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
import {dirname,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {readFile,writeFile} from 'node:fs/promises';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const validator=createRequire(import.meta.url)(process.env.WATER_VALIDATOR||'gltf-validator');
const manifest=JSON.parse(await readFile(resolve(root,'manifest.json')));
assert.equal(new Set(manifest.map(x=>x.id)).size,10);
const digest=bytes=>createHash('sha256').update(bytes).digest('hex');
const results=[];
for(const m of manifest){
  const bytes=await readFile(resolve(root,m.file));assert.equal(digest(bytes),m.hash);
  assert(bytes.length<95*1024**2);
  const doc=JSON.parse(bytes.subarray(20,20+bytes.readUInt32LE(12)));
  assert(doc.images.every(i=>!i.uri&&i.bufferView!==undefined));
  assert(doc.materials.some(m=>m.name.startsWith('water-')&&m.alphaMode==='BLEND'));
  const v=await validator.validateBytes(new Uint8Array(bytes),{maxIssues:64});
  if(v.issues.numErrors||v.issues.numWarnings)throw Error(m.id+JSON.stringify(v.issues.messages.slice(0,10)));
  const previews=[];
  for(const file of [m.preview,m.detail]){
    const img=await readFile(resolve(root,file));assert.equal(img.toString('ascii',8,12),'WEBP');previews.push(digest(img));
  }
  assert.notEqual(...previews);
  const tris=doc.meshes.flatMap(m=>m.primitives).reduce((n,p)=>n+doc.accessors[p.indices].count/3,0);
  results.push({id:m.id,bytes:bytes.length,sha256:m.hash,triangles:tris,meshes:doc.meshes.length,embeddedImages:doc.images.length,previewHashes:previews,errors:v.issues.numErrors,warnings:v.issues.numWarnings});
}
await writeFile(resolve(root,'validation.json'),JSON.stringify({validator:validator.version(),results},null,2)+'\n');
console.log(results.length+' GLBs validated');
