import * as THREE from 'three';

const vehicleIDs=['vehicles-hq-fiat-nuova','vehicles-hq-volvo-pv36','vehicles-hq-isuzu-fargo'];

/** Positions in metres; yaw in radians. Same seed always reproduces the placement. */
export function streetLayout(seed=42) {
  if(!Number.isSafeInteger(seed))throw new TypeError('请输入整数种子');
  let state=seed>>>0;
  const next=()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)/4294967296);
  return [
    {id:vehicleIDs[Math.abs(seed%vehicleIDs.length)],at:[next()*2-1,0,1.1],yaw:next()>.5?Math.PI/2:-Math.PI/2},
    {id:'props-hq-bus-stop-shelter',at:[-1.8,.145,-1.9],yaw:0},
    {id:'people-hq-stripe-walker',at:[1+next()*.5,.145,-.9],yaw:next()*.8-.4},
    {id:'props-hq-metal-trash-can',at:[3.1,.145,-1.6],yaw:.5+next()*.4},
  ];
}
async function pavement(id,w,d,at,y,h) {
  const url=new URL('./surfaces/'+id+'/',import.meta.url);
  const loader=new THREE.TextureLoader();
  const [map,normal]=await Promise.all(['Diffuse.jpg','nor_gl.jpg'].map(file=>loader.loadAsync(new URL(file,url).href)));
  const meters=id==='asphalt_02'?3:3.45;
  for (const texture of [map,normal]) {texture.wrapS=texture.wrapT=THREE.RepeatWrapping;texture.repeat.set(w/meters,d/meters);texture.anisotropy=8;}
  map.colorSpace=THREE.SRGBColorSpace;
  const group=new THREE.Group(), top=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshStandardMaterial({map,normalMap:normal,roughness:.91}));
  top.rotation.x=-Math.PI/2;top.position.set(0,y,at);group.add(top);
  const edge=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial({color:id==='asphalt_02'?0x433f39:0xa3a198,roughness:.89}));
  edge.position.set(0,y-h/2-.002,at);group.add(edge);return group;
}
export async function createStreet(seed, load) {
  const root=new THREE.Group();
  const recipe=streetLayout(seed);
  const [road,walk,...models]=await Promise.all([
    pavement('asphalt_02',13,3.5,1.75,0,.21),
    pavement('pavement_05',13,3.2,-1.6,.145,.355),
    ...recipe.map(item=>load(item.id)),
  ]);
  root.add(road,walk);
  models.forEach((model,i)=>{const {at,yaw}=recipe[i];model.position.set(...at);model.rotation.y=yaw;root.add(model);});
  root.userData={seed,placements:recipe};return root;
}
