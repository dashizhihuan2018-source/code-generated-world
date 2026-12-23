import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';

const publicCatalog = 'https://dashizhihuan2018-source.github.io/code-generated-world/catalog.json';
const catalogs = new Map();
export async function getCatalog(url = publicCatalog) {
  if (!catalogs.has(url)) {
    const request = fetch(url).then(response => {
      if (!response.ok) throw new Error('目录读取失败 ' + response.status);
      return response.json();
    }).catch(error => {catalogs.delete(url);throw error;});
    catalogs.set(url,request);
  }
  return catalogs.get(url);
}
export async function findAsset(id, catalogURL = publicCatalog) {
  if (typeof id === 'number' || (typeof id === 'string' && /^[0-9]+$/.test(id))) {
    throw new RangeError('素材编号需要类别前缀，例如 JZ0001');
  }
  const number = typeof id === 'string' && /^[a-z]{2}[0-9]{4}$/i.test(id) ? id.toUpperCase() : null;
  const entry = (await getCatalog(catalogURL)).find(asset => number ? asset.number === number : asset.id === id);
  if (!entry) throw new RangeError('未找到素材 ' + id);
  return entry;
}
/** Returns the loaded glTF, including scene and any embedded animation clips. */
export async function loadAsset(id, {catalogURL=publicCatalog,loader,lod='detail'} = {}) {
  const asset = await findAsset(id,catalogURL);
  if (asset.authorization) throw new Error('原创模型使用须联系南空授权 '+asset.authorization);
  if (asset.format!=='GLB') throw new TypeError(asset.format+' 素材请从 '+asset.file+' 下载后在体积编辑器中打开。');
  let file = asset.file;
  if (lod !== 'detail') {
    const index = ['detail','street','far'].indexOf(lod);
    const level = asset.streetLOD?.levels?.find(entry => entry.lod === index);
    if (index < 1 || !level?.file) throw new RangeError(id+' 没有此精度的模型 '+lod);
    file = level.file;
  }
  const modelLoader = loader || new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  return modelLoader.loadAsync(new URL(file,catalogURL).href);
}

/** Build seeded groups of library assets on an XZ plot, sharing each source geometry. */
export async function populate({ids,count,width,depth,spacing=1,seed=42,groundAt=()=>0,excluded=[],load=loadAsset,lod='detail'}) {
  if(!Array.isArray(ids)||!ids.length||!Number.isInteger(count)||count<0 ||
     ![width,depth,spacing].every(n=>Number.isFinite(n)&&n>0) ||!Number.isSafeInteger(seed)) {
    throw new RangeError('请输入素材 ID、有效的矩形地块和非负整数数量');
  }
  if (!['detail','street','far'].includes(lod)) throw new RangeError('未知模型精度 '+lod);
  const {Group}=await import('three');
  const {clone}=await import('three/addons/utils/SkeletonUtils.js');
  const group=new Group();
  const locations=[];
  let state=seed>>>0;
  const random=()=>((state=(Math.imul(state,1664525,state)+1013904223)>>>0)/4294967296);
  for(let attempt=0;locations.length<count && attempt<Math.max(count*60,100);attempt++){
    const x=(random()-.5)*width,z=(random()-.5)*depth;
    if(excluded.some(([x0,z0,x1,z1])=>x>=x0 && x<=x1 && z>=z0 && z<=z1))continue;
    if(locations.some(p=>(p.x-x)**2+(p.z-z)**2<spacing**2))continue;
    const y=groundAt(x,z);
    if(!Number.isFinite(y))continue;
    locations.push({id:ids[Math.floor(random()*ids.length)],x,y,z,yaw:random()*Math.PI*2});
  }
  const selected=[...new Set(locations.map(p=>p.id))];
  const models=new Map(await Promise.all(selected.map(async id=>[id,(await (lod === 'detail' ? load(id) : load(id,{lod}))).scene])));
  for(const p of locations){
    const slot=new Group(),instance=clone(models.get(p.id));
    slot.add(instance);slot.position.set(p.x,p.y,p.z);slot.rotation.y=p.yaw;group.add(slot);
  }
  group.userData={seed,requested:count,placed:locations.length,placements:locations};
  return group;
}
