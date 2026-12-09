// A street view loads the lightest mesh first. The detail GLB is fetched only
// if a caller explicitly enables close-ups and a camera comes within range.
import {Group,Vector3} from 'three';

export function streetTreeLibrary(loader, manifest, baseURL) {
  const pending=new Map(), resources=new Set(), world=new Vector3(), eye=new Vector3(), scale=new Vector3();
  let closed=false;
  function obtain(url) {
    const key=new URL(url,baseURL).href;
    if(!pending.has(key)) {
      const task=loader.loadAsync(key).then(g=>{
        g.scene.traverse(o=>{if(!o.isMesh)return;resources.add(o.geometry);
          for(const m of (Array.isArray(o.material)?o.material:[o.material])){
            if(m.alphaTest>0)m.alphaToCoverage=true;
            resources.add(m);for(const v of Object.values(m))if(v?.isTexture)resources.add(v);
          }});
        if(closed){for(const resource of resources)resource.dispose();resources.clear();throw Error('Library disposed');}
        return g.scene;
      }).catch(error=>{pending.delete(key);throw error;});
      pending.set(key,task);
    }return pending.get(key);
  }
  function create(id,{closeups=false}={}) {
    if(closed)throw Error('Library disposed');
    const record=manifest.find(r=>r.id===id);
    if(!record)throw Error('Unknown tree '+id);
    const root=new Group();let wanted=2,shown=-1,promise,version=0;
    function select(next) {
      if(closed)return Promise.reject(Error('Library disposed'));
      if(promise && next===wanted)return promise;
      wanted=next;const tag=++version;
      promise=obtain(record.levels[next].file).then(template=>{
        if(version===tag && !closed && shown!==next){
          root.clear();root.add(template.clone(true));shown=next;
        }
        return shown;
      }).catch(error=>{if(version===tag)promise=null;throw error;});
      return promise;
    }
    const ready=select(2);
    function update(camera) {
      camera.getWorldPosition(eye);root.getWorldPosition(world);root.getWorldScale(scale);
      const distance=eye.distanceTo(world)/Math.max(scale.x,scale.y,scale.z,1e-6);
      const near=record.distancesMetres[0]*(wanted===0?1.12:1);
      const middle=record.distancesMetres[1]*(wanted===1?1.12:1);
      return select(closeups && distance<near?0:distance<middle?1:2);
    }
    return {root,ready,update,get level(){return shown;}};
  }
  return {create,dispose(){closed=true;for(const r of resources)r.dispose();resources.clear();pending.clear();}};
}
