import {renderMotors} from './motors.js?v=2';
import {mountExhibit} from './exhibit.js?v=20261209-gallery';

// 32° perspective views from the component review of these exact GLBs.
const componentViews = {
  "c50220f01a1edd05e17f53d3047e2eef4f850daa1078328062154f3c67f3f294": {"label": "车顶集电装置", "focus": [0.1, 0.705, 0.042, 0.53], "direction": [1, 0.6, -1.1]},
  "1c642d31b346354b9acdcd7bc91f4d47ffdaead466753696b00d463ba1699a5d": {"label": "BMX 脚踏柱", "focus": [-0.04, 0.33, -0.23, 1.18], "direction": [-1.5, 0.46, -0.95]},
  "4a28dc9d0818a3b992fded02396bb00ca8e775dd2ea3e16b3b16a63fa54e72d7": {"label": "后悬挂", "focus": [0.02, 0.49, 0.11, 0.89], "direction": [1.5, 0.39, 0.72]},
};
const $ = selector => document.querySelector(selector);
const labels = {trees:'树木',vehicles:'车辆',people:'人物',props:'街道配景',weather:'天气',water:'水体',animals:'动物',buildings:'建筑',roads:'道路与地形'};
const repository = 'https://github.com/dashizhihuan2018-source/code-generated-world';
const sourceNames = {generated:'原创生成',collected:'作者原作',derived:'数据重建'};
function sourceLabel(asset) {
  if (asset.authorization) return asset.origin==='derived'?'原创改编 · 需授权':'原创 · 需授权';
  if (asset.sourcePlatform==='Sketchfab') return 'Sketchfab';
  return asset.origin==='derived' && asset.modifier ? '授权模型改编' : sourceNames[asset.origin];
}
let catalog = [], category = '', selected, studio, object, frame, generation = 0;
let modelProfiles, treeEditor, treeRequest;
const codeTree = asset => asset?.category==='trees' && /^SM00(59|6[0-3])$/.test(asset.number);

const campusPreview = asset => ['JZ0191','JZ0192','SM0059'].includes(asset.number);

async function loadVerifiedModel(asset,loader,signal,part=false) {
  const number=asset.number, campus=campusPreview(asset);
  if(part)asset=asset.partView;
  const url=$('#tree-lod')?.value || asset.file;
  const hash=asset.streetLOD?.levels.find(level=>level.file===url)?.hash || asset.hash;
  const mirror=url.replace(/^https:\/\/raw\.githubusercontent\.com\/([^/]+\/[^/]+)\/([0-9a-f]{40})\//,'https://cdn.jsdelivr.net/gh/$1@$2/');
  const paths=[url,mirror];
  // Only request the campus mirror for a matching revision of the tree.
  if(campus && url===asset.file && (number!=='SM0059' || hash.startsWith('cbf690ac3bc2'))) {
    const file=number+(part?'-south':'')+'.glb';
    paths.unshift('https://dashizhihuan2018-source.github.io/seu-digital-twin/scene-kit/models/'+file+'?v='+hash.slice(0,12));
  }
  for (const path of new Set(paths)) {
    const request=new AbortController();
    const stop=()=>request.abort();
    const timer=setTimeout(stop,(campus || project==='linjian') && asset.bytes>18000000 ? 90000 : (path===mirror ? 45000 : 12000));
    signal.addEventListener('abort',stop);
    try {
      if(signal.aborted)throw new Error('已取消读取');
      const response=await fetch(path,{signal:request.signal,referrerPolicy:'no-referrer'});
      if(!response.ok)throw new Error(String(response.status));
      const data=await response.arrayBuffer();
      const digest=await crypto.subtle.digest('SHA-256',data);
      const hex=Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('');
      if(hex!==hash)throw new Error('模型校验失败');
      return await loader.parseAsync(data,'');
    }catch(e){
      if(signal.aborted||path===mirror)throw e;
      $('#status').textContent='正在从备用地址读取同版模型…';
    }finally{clearTimeout(timer);signal.removeEventListener('abort',stop)}
  }
}
let project = '';
let collections = {};
const scope = new Map(), sceneTags = new Map();
const notes = {
  rocketbox: '40 名成人、71 名职业角色、4 名儿童。可按 RW 编号或微软原名搜索，打开 3D 预览可切换行走与站立。',
  linjian: '从办公区入口到宿舍院落，可按用途选取房屋、设施、植被和人物。车辆栏另列四款车的多角度实渲和小米 SU7 外部演示。尺寸供布置参考。',
  housing: '住宅更新从拆前现状、施工临设到回迁入住。尺寸供方案选型，使用前按项目复核。人物等共享素材请逐件查看署名与许可。',
  tuisi: '同里退思园的屋宇、门窗、山石、花木与铺地。形制与尺寸为选型推拟，可用 TS01 等原编号查找。',
  seu: '东南大学四牌楼与九龙湖的建筑、植物、行人、通勤自行车与人文楼家具。选择树木后点“编辑植被”，可调整树形、枝叶和新枝。搜索“人文楼”查看 49 件室内素材，输入 JZ0191 查看新文科大楼外观。局部为估绘，供组景与外观比对。',
  hangzhou: '杭州街巷、园林与水岸模型。可按地点筛选，查看每件模型的适用场景和依据。'
};
function buildCollections(data) {
  collections=data;
  const byNumber=new Map(catalog.map(a=>[a.number,a]));
  scope.set('',catalog);
  const jump=$('#sceneJump');
  for(const [key,{label,numbers,topics}] of Object.entries(collections)){
    scope.set(key,numbers.map(number=>{
      const tags=sceneTags.get(number) || [];
      tags.push(label,topics?.[number] || '',key==='housing'?'住宅更新 小区':key==='tuisi'?'苏园':key==='linjian'?'临建 临设 临时建筑 营地':'');
      sceneTags.set(number,tags);
      return byNumber.get(number);
    }).filter(Boolean));
  }
  for(const [key,models] of scope) {
    const label=key ? collections[key].label : '总库';
    const button=el('button',label);
    button.dataset.project=key;
    button.onclick=()=>setProject(key);
    $('#projects').append(button);
    jump.add(new Option(label+' · '+models.length,key));
  }
  jump.disabled=false;
  jump.onchange=()=>{const key=jump.value;jump.selectedIndex=0;setProject(key);};
  for(const link of document.querySelectorAll('a[href="#library"]')){
    link.onclick=event=>{event.preventDefault();setProject('');};
  }
}
function showSets(project) {
  const housing=project==='housing', linjian=project==='linjian';
  $('#housingPanel').hidden=!housing&&!linjian;
  $('#housingTools').hidden=!housing;
  $('#housingTools').open=false;
  $('#fleetLink').hidden=!linjian;
  if(!housing&&!linjian)return;
  const menu=$('#housingSet'),label=linjian?'临建':'住宅';
  menu.setAttribute('aria-label',label+'组合');
  menu.replaceChildren(new Option('全部'+label+'模型 · 按组合筛选',''));
  for(const [name,ids] of Object.entries(collections[project].sets || {})){
    menu.add(new Option(name+' · '+ids.length,name));
  }
}
function setProject(value, update = true) {
  project=value;
  if(update) {
    const url=new URL(location.href);
    for (const key of ['category','asset','preview','collection','source']) url.searchParams.delete(key);
    if(project) url.searchParams.set('collection',project);
    url.hash='library';
    if(location.href!==url.href) history.pushState(null,'',url);
    category='';
    $('input[type=search]').value='';
    for(const id of ['source','landform','place','vehicle-use','animal-use']) $('#'+id).value='';
  }
  $('#rebuildOnly').checked=$('#closeOnly').checked=false;
  $('#housingSet').value='';
  const models=scope.get(project);
  for(const button of $('#projects').children){
    const active=button.dataset.project===project;
    button.classList.toggle('active',active);
    button.setAttribute('aria-pressed',active);
  }
  for(const b of $('#categories').children){
    const key=b.dataset.value, total=key?models.filter(a=>a.category===key).length:models.length;
    b.replaceChildren(document.createTextNode(labels[key] || '全部'),el('span',String(total),'tally'));
    b.disabled=!total;
  }
  const housing=project==='housing',linjian=project==='linjian';
  showSets(project);
  $('#projectNote').hidden=!notes[project];
  $('#projectNote').textContent=notes[project] || '';
  $('#cyclingPack')?.remove();
  $('#sceneKit')?.remove();
  if(linjian){
    const kit=el('a','临建编号清单 ↓','ref');
    kit.id='sceneKit';
    kit.href='./downloads/linjian.json';
    kit.download='linjian.json';
    $('#projectLinks').append(kit);
  } else if(project==='seu'||housing){
    const kit=el('a',project==='seu'?'新文科大楼与配景 ↗':'住宅配景调用清单 ↓','ref');
    kit.id='sceneKit';
    kit.href=project==='seu'?'https://dashizhihuan2018-source.github.io/seu-digital-twin/scene-kit/':'./downloads/sketchfab-housing.json';
    $('#projectLinks').append(kit);
  }
  $('#projectLinks').hidden=!['housing','linjian','tuisi','seu'].includes(project);
  $('#textures').hidden=false;
  $('#bundle').toggleAttribute('download',project==='rocketbox');
  if(project==='rocketbox'){
    $('#projectLinks').hidden=false;
    $('#bundle').href='./downloads/rocketbox.json';
    $('#bundle').textContent='按编号调用 · JSON ↓';
    $('#textures').href='https://github.com/dashizhihuan2018-source/code-generated-world-people/blob/main/catalogs/rocketbox-115.json';
    $('#textures').textContent='原始素材与动作清单';
  } else if(!$('#projectLinks').hidden) {
    const title='模型授权申请 · '+collections[project].label;
    $('#bundle').href=repository+'/issues/new?title='+encodeURIComponent(title)+'&body='+encodeURIComponent('模型编号、用途和范围（请勿填写隐私信息）');
    $('#bundle').textContent='原创模型申请授权 ↗';
    $('#textures').hidden=housing||linjian;
    $('#textures').href='./downloads/'+project+'-textures-v1.zip';
    $('#textures').textContent='下载 2K 材质包';
    if(!housing&&!linjian) $('#projectNote').textContent+=' 配套材质来自 Poly Haven，供试配，未烘入模型。';
  }
  if(update) {
    render();
    $('#library').scrollIntoView({behavior:'instant'});
  }
}
window.addEventListener('popstate',()=>{
  if(!scope.size) return;
  const params=new URLSearchParams(location.search);
  const key=params.get('collection');
  $('input[type=search]').value='';
  for(const id of ['source','landform','place','vehicle-use','animal-use']) $('#'+id).value='';
  restoreSource(params);
  if(key==='hangzhou-rebuildable') $('#source').value=key;
  category=Object.hasOwn(labels,params.get('category'))?params.get('category'):'';
  setProject(scope.has(key)?key:'',false);
  render();
});
$('#housingSet').onchange=()=>{
  const name=$('#housingSet').value;
  setProject(project,false);
  $('#housingSet').value=name;
  category='';
  $('#source').value=$('input[type=search]').value='';
  for(const id of ['landform','place','vehicle-use','animal-use']) $('#'+id).value='';
  render();
};
$('#housingTools').ontoggle=async event=>{
  const panel=event.target;
  if(!panel.open || panel.dataset.loaded) return;
  const target=$('#housingLinks');
  target.textContent='正在读取来源…';
  try {
    const {zn,materials}=await readJSON('./downloads/housing/links.json?v=4062');
    const groups=new Map();
    for(const row of [...materials,...zn]) {
      const label=row.cat || row.topic;
      if(!groups.has(label)) {
        const section=el('section');
        section.append(el('h3',label));
        groups.set(label,section);
      }
      const link=el('a',row.name);
      link.href=row.url || 'https://su.znzmo.com/sumoxing/'+row.id+'.html';
      link.target='_blank';link.rel='noopener noreferrer';
      link.append(el('small',row.id || row.author));
      groups.get(label).append(link);
    }
    target.replaceChildren(...groups.values());
    panel.dataset.loaded='true';
  } catch {
    target.textContent='未能读取来源，折叠后再打开即可重试。';
  }
};
let orbit = false;
function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}
for (const [value,label] of Object.entries({'':'全部', ...labels})) {
  const button = el('button',label);
  button.onclick = () => {category=value;render();};
  button.dataset.value = value;
  $('#categories').append(button);
}
function matchesAnimalUse(asset, filter) {
  if (!filter) return true;
  const use=asset.animalUse;
  if (!use) return false;
  if (filter==='documented') return Boolean(use.localEvidenceUrl);
  if (filter==='observed') return use.directFieldRecord===true;
  if (filter==='common') return use.commonInSurvey===true;
  return use.useDetail===filter;
}
function hangzhouSelection(asset) {
  return asset.city==='杭州' && asset.review==='推荐近景' && Boolean(asset.hasRecipe || asset.generator) &&
    asset.structureReview?.countsIndependently!==false;
}
function render() {
  const query = $('input[type=search]').value.trim().toLowerCase();
  const source = $('#source').value;$('#landform').hidden=category!=='roads';
  const shortlist=source==='hangzhou-rebuildable';
  const inHangzhou=shortlist || source==='hangzhou';
  const placesEnabled=inHangzhou || project==='hangzhou';
  const places = [...new Set(catalog.filter(a=>a.city==='杭州' && (!shortlist || hangzhouSelection(a)) && a.scene && (!category || a.category===category)).map(a=>a.scene))].sort((a,b)=>a.localeCompare(b,'zh-CN'));
  const menu=$('#place'), previous=menu.value;
  menu.replaceChildren(new Option('全部地点',''),...places.map(p=>new Option(p,p)));
  menu.value=places.includes(previous) ? previous : '';
  $('#placeFilter').hidden=!placesEnabled;
  const vehicleMenu=$('#vehicle-use');
  vehicleMenu.hidden=category!=='vehicles'||project==='linjian';
  const vehicleFilter=vehicleMenu.hidden ? '' : vehicleMenu.value;
  const animalMenu=$('#animal-use');
  animalMenu.hidden=category!=='animals';
  const numbered=/^[a-z]{2}[0-9]{4}$/i.test(query);
  const closeOnly = $('#closeOnly').checked;
  const models=scope.get(project);
  const subset=collections[project]?.sets?.[$('#housingSet').value];
  const items = numbered ? models.filter(a=>a.number===query.toUpperCase()) : models.filter(a =>
    (!subset || subset.includes(a.number)) && (!placesEnabled || !menu.value || a.scene===menu.value) && (!vehicleFilter || (vehicleFilter==='field' ? a.vehicleUse?.fieldUse : a.vehicleUse?.kind===vehicleFilter)) && (animalMenu.hidden || matchesAnimalUse(a,animalMenu.value)) && (!$('#rebuildOnly').checked || a.generator || a.hasRecipe) && (!closeOnly || a.review==='推荐近景') && (!category || a.category===category) && (category!=='roads' || !$('#landform').value || a.subtype===$('#landform').value) && (!source || (inHangzhou ? (!shortlist || hangzhouSelection(a)) && a.city==='杭州' && (!menu.value || a.scene===menu.value) : source==='sketchfab-02' ? a.selection==='seu-housing-02' : source==='sketchfab-selection' ? ['seu-housing-01','seu-housing-02'].includes(a.selection) : source==='sketchfab' ? /^(https?:\/\/)(www\.)?sketchfab\.com\//i.test(a.url) : a.origin===source)) &&
    [a.id,a.name,codeTree(a)?'可编辑代码树 编辑植被 参数化树木':'',a.sourcePlatform,a.projectCode,...(sceneTags.get(a.number) || []),a.category==='people'?'居民 行人':'',a.description,a.scene,a.season,a.localNote,labels[a.category],a.author].join(' ').toLowerCase().includes(query));
  if(subset) items.sort((a,b)=>subset.indexOf(a.number)-subset.indexOf(b.number));
  const label=project?collections[project].label:'总库';
  const scopeText=label+' '+models.length+' 件'+(project?' · 总库 '+catalog.length+' 件':'');
  $('#count').textContent=numbered
    ? (items.length?'找到编号 '+items[0].number+' · '+items[0].name:label+'内没有这个编号')
    : (items.length===models.length?'':items.length?'当前 '+items.length+' 件 · ':'没有匹配项 · ')+scopeText;
  $('#categories').querySelectorAll('button').forEach(b => {
    const active=b.dataset.value===category;b.classList.toggle('active',active);b.setAttribute('aria-pressed',active);
  });
  const fleet=project==='linjian' && (!subset || subset.some(n=>n.startsWith('CL')));
  const extras=(!project||fleet) && (category==='vehicles'||(!category&&(query||subset))) &&
    !source && !vehicleFilter && !closeOnly && !$('#rebuildOnly').checked;
  const motorCount=renderMotors(extras,query,fleet?collections.linjian.motors:null);
  const demo=fleet && extras && ['小米su7','xiaomi','车辆','汽车','alphardex'].some(term=>term.includes(query.replace(/\s+/g,'')));
  $('#externalCar').hidden=!demo;
  if(!project && motorCount)$('#count').textContent='实渲 '+motorCount+' 组 · 编号模型 '+items.length+' 件';
  else if(motorCount||demo)$('#count').textContent=['编号模型 '+items.length+' 件',motorCount?'实渲 '+motorCount+' 组':'',demo?'外部演示 1 项':''].filter(Boolean).join(' · ');
  const showMedusa = !project && (category === 'people' || (!category && query && '美杜莎 彩鳞 medusa'.includes(query))) &&
    (!query || '美杜莎 彩鳞 medusa 人物 动作'.includes(query)) && !source && !$('#rebuildOnly').checked;
  const cards = items.map((a,i) => {
    const card = el('button',null,'card');
    const art = el('span',null,'art'), img = el('img');
    img.src = a.preview; img.alt = ''; img.loading = i<4?'eager':'lazy';
    art.append(img,el('span',sourceLabel(a),'type'));
    if(codeTree(a))art.append(el('span','可编辑代码树','tree-badge'));
    const head = el('span',null,'cardhead');
    head.append(el('strong',a.name),el('small',(a.number ? a.number+' · ' : '')+labels[a.category]+' / '+a.format));
    card.append(art,head,el('span',a.description,'summary'));
    card.onclick = () => inspect(a);
    return card;
  });
  $('#showcase').hidden=!showMedusa;
  if (showMedusa) {
    const card = el('a', null, 'card');
    card.href = './casting/#medusa';
    card.style.textDecoration = 'none';
    const art = el('span', null, 'art');
    const img = el('img');
    img.src = './casting/medusa/portrait.webp';
    img.alt = '';
    art.append(img, el('span', '动作展示', 'type'));
    const head = el('span', null, 'cardhead');
    head.append(el('strong', '美杜莎'), el('small', '人物 / 动作'));
    card.append(art, head, el('span', '查看全身造型，播放抬手致意。', 'summary'));
    $('#showcase').replaceChildren(card);
  }
  $('#grid').replaceChildren(...cards);
}
function inspect(asset, updateURL=true) {
  selected = asset;
  $('#edit-tree').hidden=!codeTree(asset);
  $('#edit-tree').disabled=false;
  setOrbit(false);
  $('#orbit-motion').hidden = true;
  $('#gait').hidden=true;
  $('#gait').onclick=null;
  $('#focus3d').hidden=true;
  $('#focus3d').textContent='查看三维局部';
  if (updateURL) {
    const url=new URL(location.href);
    url.searchParams.set('asset',asset.number || asset.id);
    history.replaceState(null,'',url);
  }
  $('#kind').textContent=labels[asset.category]+' / '+sourceLabel(asset);
  $('#name').textContent=asset.name;$('#desc').textContent=asset.description;
  $('#detailpic').hidden=!asset.detail;$('#detailpic').textContent='查看局部';
  $('#poster').src=asset.preview;$('#poster').alt=asset.name+'模型渲染';
  const specs = [['素材 ID',asset.id],['格式',asset.format+' · '+(asset.bytes/1048576).toFixed(1)+' MiB']];

  if(asset.number)specs.unshift(['素材编号',asset.number]);
  $('#copy-number').hidden=!asset.number;
  if(asset.projectCode)specs.push(['选材原编号',asset.projectCode]);
  if(asset.scene)specs.push(['适用场景',asset.scene]);
  if(project==='linjian' && asset.project!==project && collections.linjian.topics[asset.number]){
    specs.push(['临建设计选用',collections.linjian.topics[asset.number]]);
  }
  if(asset.season)specs.push(['适用时节',asset.season]);
  const vehicle=asset.vehicleUse;
  if(vehicle)specs.push(['车辆用途',vehicle.kind],['证据范围',vehicle.scope]);
  const wildlife=asset.animalUse;
  if(wildlife) {
    specs.push(['杭州用途',wildlife.useDetail],['模型个体来源',wildlife.individualOrigin]);
    if(wildlife.localEvidenceUrl) {
      specs.push(['物种记录地点',wildlife.speciesEvidenceArea],['记录方式',wildlife.localEvidenceType]);
      if(wildlife.siteAbundance!=='未评级')specs.push(['调查丰度',wildlife.siteAbundance]);
      specs.push(['调查说明',wildlife.sourceNote]);
    }
  }
  if(asset.localNote && !wildlife && !vehicle)specs.push(['在地依据',asset.localNote]);
  if(asset.structure)specs.push(['构造特征',asset.structure]);
  if(asset.structureReview){
    const group = asset.structureReview;
    const primary = catalog.find(entry=>entry.id===group.primary);
    specs.push(['同型复核', group.countsIndependently ? '本组代表模型' : '与「'+(primary?.name || group.primary)+'」合计一种结构']);
    specs.push(['复核依据',group.reason]);
  }
  if(asset.use)specs.push(['适用镜头',asset.use]);
  if(asset.review)specs.push(['实渲复核',asset.review]);
  if(asset.viewNote)specs.push(['观察',asset.viewNote]);
  if(asset.detailNote)specs.push(['局部图',asset.detailNote]);
  specs.push(['作者',asset.author],['许可',asset.license]);
  if(asset.upstreamLicense)specs.push(['上游许可',asset.upstreamLicense]);
  if(asset.origin==='derived' && asset.modifier)specs.push(['改编方',asset.modifier],['署名',asset.attribution]);
  $('#spec').replaceChildren(...specs.flatMap(([key,value]) => [el('dt',key),el('dd',String(value))]));
  if(asset.format==='GLB') showModelProfile(asset);
  const restricted=Boolean(asset.authorization);
  const action=$('#download');
  action.href=asset.authorization || asset.file;
  action.textContent=restricted?'向南空申请授权 ↗':'下载 '+asset.format;
  action.toggleAttribute('download',!restricted);
  action.target=restricted?'_blank':'_self';
  action.rel='noopener';
  $('#command').hidden=$('#copy').hidden=restricted;
  $('#rebuild').hidden=restricted || !asset.generator;
  $('#extras').replaceChildren();
  const roomAsset=collections.seu?.furniture?.[asset.number];
  if (roomAsset && project==='seu') {
    const link=el('a','人文楼 '+roomAsset.code+' · 查看项目版 GLB ↗','ref');
    link.href='https://dashizhihuan2018-source.github.io/seu-digital-twin/furniture/#'+roomAsset.code;
    link.target='_blank';link.rel='noopener';$('#extras').append(link);
  }
  const gallery=asset.inspectionGallery || asset.interiorGallery;
  if(gallery?.modelSHA256===asset.hash){
    const details=el('details');
    details.append(el('summary',(gallery.label || '查看洞内实渲')+'（'+gallery.views.length+' 张）'));
    for(const view of gallery.views){
      const figure=el('figure'),title=el('strong',view.title),image=el('img'),link=el('a');
      image.alt=view.alt;image.loading='lazy';image.width=view.width;image.height=view.height;
      image.style.cssText='width:100%;height:auto;display:block';image.src=view.file;
      link.href=view.file;link.target='_blank';link.rel='noopener';link.append(image);
      figure.style.margin='1em 0';figure.append(title,link,el('figcaption',view.caption));details.append(figure);
    }
    $('#extras').append(details);
  }
  if(asset.streetLOD){
    const menu=el('select');
    menu.id='tree-lod';menu.setAttribute('aria-label','树木模型精度');
    for(const [i,label] of [[1,'街景'],[2,'远景'],[0,'特写母本']]){
      const level=asset.streetLOD.levels.find(entry=>entry.lod===i);
      if(!level)continue;
      const option=new Option(label+' · '+level.drawnTriangles.toLocaleString()+' 面',level.file);
      option.dataset.lod=['detail','street','far'][level.lod];
      option.dataset.label=label;
      menu.add(option);
    }
    const updateDownload=()=>{
      if(restricted) return;
      $('#download').href=menu.value;
      $('#download').textContent='下载'+menu.selectedOptions[0].dataset.label+' GLB';
    };
    updateDownload();
    menu.onchange=()=>{updateDownload();preview();};
    $('#extras').append(menu);
    if(asset.streetLOD.demo){
      const demo=el('a','查看成排街景 ↗','ref');demo.href=asset.streetLOD.demo;demo.target='_blank';demo.rel='noopener';
      $('#extras').append(demo);
    }
  }
  if(vehicle?.url){
    const link=el('a',(vehicle.fieldUse?'杭州现场资料':'布景参考资料')+' ↗','ref');
    link.href=vehicle.url;link.target='_blank';link.rel='noopener';$('#extras').append(link);
  }
  if(wildlife?.localEvidenceUrl){
    for(const [i,url] of [wildlife.localEvidenceUrl,...wildlife.additionalEvidenceUrls].entries()){
      const link=el('a',(i?'补充资料 '+i:'杭州物种记录')+' ↗','ref');
      link.href=url;link.target='_blank';link.rel='noopener';$('#extras').append(link);
    }
  }
  for (const [url,label] of [[(wildlife || vehicle) ? null : asset.localSource,asset.city ? asset.city+'地点与尺度依据' : '地点与尺度依据'],[asset.sourceArchive,'下载重建源包'],[asset.legacy?.file,'下载原版 · '+(asset.legacy?.name || '')],[asset.editor,'作者编辑源件']]) {
    if(!url || (restricted && /下载|源件/.test(label)))continue;
    const link=el('a',label+' ↗','ref');link.href=url;link.target='_blank';link.rel='noopener';$('#extras').append(link);
  }
  $('#ref').href=asset.url;$('#ref').target='_blank';$('#ref').rel='noopener';
  $('#license').href='https://github.com/dashizhihuan2018-source/code-generated-world/blob/main/credits/'+asset.id+'.md';
  $('#ref').textContent=restricted?'授权说明 ↗':'原始资料 ↗';
  if(restricted)$('#ref').href=asset.licenseUrl;
  if(asset.project==='housing' && asset.generator){
    $('#ref').href=asset.generator.archive;
    $('#ref').textContent='下载生成器 ↗';
  }
  $('#poster').hidden=false;$('#canvas').hidden=true;$('#view').hidden=false;$('#status').textContent='';
  $('#detail').showModal();
}
function setOrbit(active) {
  orbit = active;
  studio?.setOrbit(active);
  $('#orbit-motion').textContent = active ? '暂停环绕' : '开始环绕';
}
$('#orbit-motion').onclick = () => setOrbit(!orbit);
$('#edit-tree').onclick=()=>{if(treeEditor)treeEditor.open();else preview(false,true)};
async function preview(autoOrbit = false, edit = false, part = false) {
  treeRequest?.abort();
  const editable=codeTree(selected);
  treeRequest=(editable || campusPreview(selected) || selected.project==='linjian' || (project==='linjian' && collections.linjian.numbers.includes(selected.number)))?new AbortController():null;
  const request=treeRequest;
  if(request){$('#edit-tree').disabled=true;$('#view').disabled=true}
  const revision = ++generation;
  try {
    const asset=selected;
    $('#status').textContent='正在读取 '+asset.format+' 模型…';
    const [{studio:makeStudio,disposeObject}, {GLTFLoader,MeshoptDecoder}] = await Promise.all([import('./studio.js?v=4066trees1'),import('./vendor/viewer-tools.js')]);
    const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
    const model = request ? await loadVerifiedModel(asset,loader,request.signal,part) : asset.volume
      ? {scene:await (await import('./volume.js')).loadVolume(asset.volume)}
      : await loader.loadAsync(part ? asset.partView.file : ($('#tree-lod')?.value || asset.file));
    const next = model.scene;
    let mixer;
    const walk = model.animations?.find(clip=>clip.name==='Walk');
    const idle = model.animations?.find(clip=>clip.name==='Idle');
    if (asset.previewClips?.length) {
      const {AnimationMixer} = await import('three');
      if (revision!==generation) {disposeObject(next);return;}
      const labels={Idle:'站立',Walk:'步行',Run:'慢跑',Sprint:'冲刺',Ride:'骑行'};
      const clips=asset.previewClips.map(name=>model.animations.find(c=>c.name===name)).filter(Boolean);
      const gait=$('#gait');
      const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
      mixer=new AnimationMixer(next);
      function selectClip(i) {
        mixer.stopAllAction();
        mixer.clipAction(clips[i]).play();
        mixer.update(0);
        next.updateMatrixWorld(true);
        const after=(i+1)%clips.length;
        gait.textContent=clips.length===1 ? (mixer.timeScale?'暂停传动':'播放传动') :
          (labels[clips[i].name]+' → '+labels[clips[after].name]);
        gait.onclick=()=>{
          mixer.timeScale=clips.length===1 && mixer.timeScale ? 0 : 1;
          if (clips.length===1) gait.textContent=mixer.timeScale?'暂停传动':'播放传动';
          else selectClip(after);
        };
      }
      mixer.timeScale=reduced ? 0 : 1;
      selectClip(0);
    } else if (asset.walkCycle && walk && idle) {
      const {AnimationMixer} = await import('three');
      if (revision!==generation) {disposeObject(next);return;}
      mixer = new AnimationMixer(next);
      const gait = $('#gait');
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      function pose(moving) {
        mixer.stopAllAction();
        mixer.clipAction(moving ? walk : idle).play();
        mixer.update(0);
        next.updateMatrixWorld(true);
        gait.textContent = moving ? '切换为站立' : '切换为行走';
        gait.onclick = () => { mixer.timeScale=1; pose(!moving); };
      }
      pose(!reduced);
      if(reduced) mixer.timeScale=0;
    }
    if (revision!==generation) {disposeObject(next);return;}
    studio ??= makeStudio($('#canvas'),{interactive:true});
    let panel;
    try{
      [panel]=await Promise.all([editable?import('./tree-panel.js?v=2'):null,studio.environmentReady]);
    }catch(error){disposeObject(next);throw error}
    if(revision!==generation){disposeObject(next);return}
    cancelAnimationFrame(frame);
    treeEditor?.dispose();treeEditor=null;
    if(object)disposeObject(object);
    object=next;
    $('#poster').hidden=true;$('#canvas').hidden=false;$('#view').hidden=true;$('#detailpic').hidden=true;
    const reviewedView=asset.componentView;
    const componentView=reviewedView?.modelSHA256===asset.hash ? reviewedView : componentViews[asset.hash];
    const fit=target=>studio.show(target,{componentView,background:asset.volume?'#63819d':'#d6d7cf',shadows:!asset.volume,direction:asset.direction});
    if(panel)treeEditor=panel.mountTree(asset,object,{fit,stopOrbit:()=>setOrbit(false)});
    fit(treeEditor?.base || object);
    $('#gait').hidden=!mixer;
    $('#orbit-motion').hidden = asset.format !== 'GLB';
    setOrbit(autoOrbit && !matchMedia('(prefers-reduced-motion: reduce)').matches);
    const focusButton=$('#focus3d');
    focusButton.dataset.label=componentView ? '查看'+componentView.label : '查看三维局部';
    focusButton.textContent=focusButton.dataset.label;
    focusButton.hidden=!studio.hasDetail && !asset.partView;
    if(asset.partView){
      focusButton.dataset.part=part?'1':'0';
      $('#name').textContent=part?asset.name+' · '+asset.partView.label:asset.name;
      $('#desc').textContent=part?'南入口 R2a 局部 · 3.3 MiB。下方参数为整楼数据。':asset.description;
      focusButton.textContent=part?'返回整楼':'查看'+asset.partView.label;
    }
    $('#status').textContent=treeEditor?'拖动旋转，双指缩放。右键也可编辑植被。':'拖动旋转，滚轮或双指缩放。';
    if(edit)treeEditor?.open();
    
    cancelAnimationFrame(frame);
    let previousTime;
    function draw(t) {
      const stage=$('.stage'), ratio=Math.min(2,window.devicePixelRatio || 1);
      const w=Math.max(1,Math.round(stage.clientWidth*ratio)),h=Math.max(1,Math.round(stage.clientHeight*ratio));
      const resized=$('#canvas').width!==w || $('#canvas').height!==h;
      if(resized)studio.resize(w,h);
      const dt = previousTime === undefined ? 0 : Math.min((t - previousTime) / 1000, 0.05);
      mixer?.update(dt);
      const changed=treeEditor?.draw(t);
      studio.draw(dt,!treeEditor || changed || resized);
      previousTime = t;
      frame=requestAnimationFrame(draw);
    }
    frame=requestAnimationFrame(draw);
  } catch (e) {if(revision===generation)$('#status').textContent='预览未能打开。'+e.message;}
  finally{if(revision===generation)$('#edit-tree').disabled=$('#view').disabled=false}
}
$('#detail').addEventListener('close',async () => {
  const url=new URL(location.href);
  url.searchParams.delete('asset');
  url.searchParams.delete('preview');
  history.replaceState(null,'',url);
  ++generation;cancelAnimationFrame(frame);
  treeRequest?.abort();treeRequest=null;treeEditor?.dispose();treeEditor=null;
  $('#view').disabled=false;
  $('#gait').onclick=null;
  setOrbit(false);
  const previous=object;object=null;
  if(previous)(await import('./studio.js?v=4066trees1')).disposeObject(previous);
});
$('#detail').addEventListener('click',e=>{if(e.target===$('#detail'))$('#detail').close();});
$('#detailpic').onclick=()=>{const zoom=$('#detailpic').textContent==='查看局部';$('#poster').src=zoom?selected.detail:selected.preview;$('#detailpic').textContent=zoom?'查看全貌':'查看局部';};
$('#focus3d').onclick=()=>{
  if(selected.partView)return preview(false,false,$('#focus3d').dataset.part!=='1');
  setOrbit(false);
  $('#focus3d').textContent=studio.toggleDetail()?'返回原视角':$('#focus3d').dataset.label;
};
$('#close').onclick=()=>$('#detail').close();$('#view').onclick=()=>preview();
async function copy(text) {
  try {await navigator.clipboard.writeText(text);$('#status').textContent='已复制。安装和使用说明见「接入新项目」。';}
  catch {$('#status').textContent=text;}
}
$('#copy-number').onclick=()=>copy(selected.number);
$('#copy').onclick=()=>{
  if(selected?.authorization)return;
  const lod=$('#tree-lod')?.selectedOptions[0]?.dataset.lod;
  const options=lod ? ", { lod: '"+lod+"' }" : '';
  return copy(selected.format==='VDB'
  ? "from world import add_to_blender\nadd_to_blender('"+(selected.number || selected.id)+"')"
  : "import { loadAsset } from 'code-generated-world';\nconst { scene: model } = await loadAsset('"+(selected.number || selected.id)+"'"+options+");\nscene.add(model);");
};
async function showModelProfile(asset) {
  try {
    modelProfiles ||= fetch('./downloads/model-facts.json?v=4068-a003').then(response => {
      if (!response.ok) throw Error(response.status);
      return response.json();
    });
    const data=await modelProfiles;
    const facts=data.profiles[asset.id];
    if(selected!==asset || facts?.sha256!==asset.hash) return;
    const fields=[['三角面（全部网格）',facts.trianglesAllMeshes.toLocaleString()],['内嵌贴图',facts.embeddedImages+' 张']];
    if(Number.isInteger(facts.sceneTriangles) && facts.sceneTriangles!==facts.trianglesAllMeshes) {
      fields.push(['默认场景三角面（含实例）',facts.sceneTriangles.toLocaleString()]);
    }
    if(facts.maxTextureEdge)fields.push(['最大已知贴图边长',facts.maxTextureEdge+' px']);
    if(facts.skins)fields.push(['蒙皮',facts.skins+' 套']);
    if(facts.animations)fields.push(['动画',facts.animations+' 段']);
    if (!$('#spec [data-profile]')) {
      const nodes=fields.flatMap(([key,value])=>[el('dt',key),el('dd',value)]);
      nodes[0].dataset.profile='';
      $('#spec').append(...nodes);
    }
  }catch{
    modelProfiles=undefined;
  }
}
$('#rebuild').onclick=()=>{
  if(selected?.authorization)return;
  const lod=$('#tree-lod')?.selectedOptions[0]?.dataset.lod;
  const option=lod ? ' --lod '+lod : '';
  return copy("curl -fLsS 'https://dashizhihuan2018-source.github.io/code-generated-world/world.py' -o world.py && python3 world.py --rebuild '"+(selected.number || selected.id)+"'"+option+" --out ./world-assets");
};
$('#command').onclick=()=>{
  if(selected?.authorization)return;
  const level=$('#tree-lod')?.selectedOptions[0]?.dataset.lod;
  const suffix=level && level!=='detail' ? '-'+level : '';
  return copy("curl -fL '"+new URL($('#tree-lod')?.value || selected.file,document.baseURI).href+"' -o '"+selected.id+suffix+"."+selected.format.toLowerCase()+"' && curl -fL 'https://dashizhihuan2018-source.github.io/code-generated-world/credits/"+selected.id+".md' -o '"+selected.id+"-CREDITS.md'");
};
$('#vehicle-use').onchange=render;$('#animal-use').onchange=render;$('#rebuildOnly').onchange=render;$('#place').onchange=render;$('#closeOnly').onchange=render;$('#landform').onchange=render;$('#source').onchange=()=>{
  const url=new URL(location.href);
  if ($('#source').value.startsWith('sketchfab')) url.searchParams.set('source',$('#source').value);
  else url.searchParams.delete('source');
  history.replaceState(null,'',url);
  if(project && project!=='hangzhou' && $('#source').value.startsWith('hangzhou')) {
    const source=$('#source').value;
    setProject('');
    $('#source').value=source;
  }
  render();
};$('input[type=search]').oninput=event=>{
  if (/^(?:临建|临设|营地|住宅|老旧|原拆原建|单元门|加装电梯|外挂电梯|宅间|小区|邻里|退思园|苏园|东大|东南大学|东大数字孪生|(?:ts|[gsvp])\d{2})/i.test(event.target.value.trim())) $('#closeOnly').checked=false;
  render();
};
function restoreSource(params) {
  const src=params.get('source');
  if (src==='sketchfab-02' || src==='sketchfab' || src==='sketchfab-selection') $('#source').value=src;
}
async function readJSON(path) {
  const response=await fetch(path);
  if(!response.ok) throw new Error(response.status);
  return response.json();
}
try {
  const [models,scenes]=await Promise.all([
    readJSON('./catalog.json?v=4068-a003'),
    readJSON('./downloads/scene-collections.json?v=4068').catch(()=>({}))
  ]);
  catalog=models;
  buildCollections(scenes);
  const params = new URLSearchParams(location.search);
  restoreSource(params);
  const requestedCategory = params.get('category');
  if (Object.hasOwn(labels, requestedCategory)) category = requestedCategory;
  mountExhibit(catalog, labels, (asset, live) => {
    inspect(asset);
    if (live) preview(asset.format === 'GLB');
  });
  setProject(Object.hasOwn(collections,params.get('collection')) ? params.get('collection') : '',false);
  if (params.get('collection')==='hangzhou-rebuildable') {
    $('#source').value='hangzhou-rebuildable';
  }
  render();
  if(location.hash==='#library') $('#library').scrollIntoView({behavior:'instant'});
  const shared=params.get('asset');
  const linked=catalog.find(asset=>asset.id===shared || (shared && asset.number===shared.toUpperCase()));
  if (linked) {
    inspect(linked, false);
    if (params.get('preview') === 'edit' && codeTree(linked))preview(false,true);
    else if (params.get('preview') === '1' && (linked.format === 'GLB' || linked.volume)) {
      preview(linked.format === 'GLB');
    }
  }
}catch(e){$('#count').textContent='素材目录加载失败，请刷新页面。';}
