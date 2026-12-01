import {mkdir, copyFile} from 'node:fs/promises';
import {build} from 'esbuild';
await mkdir('site/vendor', {recursive:true});
for (const file of ['three.core.min.js', 'three.module.min.js']) {
  await copyFile('node_modules/three/build/' + file, 'site/vendor/' + file);
}
await copyFile('node_modules/three/LICENSE','site/vendor/THREE-LICENSE.txt');
await build({stdin:{contents:`
export { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
export { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
export { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
export { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
export { OrbitControls } from 'three/addons/controls/OrbitControls.js';
`,resolveDir:process.cwd()},bundle:true,minify:true,plugins:[{name:'shared-three',setup(ctx){ctx.onResolve({filter:/^three$/},()=>({path:'three',external:true}));}}],format:'esm',outfile:'site/vendor/viewer-tools.js'});
await mkdir('site/vendor/utils',{recursive:true});
await copyFile('node_modules/three/examples/jsm/utils/BufferGeometryUtils.js','site/vendor/utils/BufferGeometryUtils.js');
