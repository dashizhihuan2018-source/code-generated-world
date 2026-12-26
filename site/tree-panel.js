// Copyright © 2026 Nankong. 保留所有权利
import {specimen, sections, clean} from './tree-runtime.min.js?v=2';

const $=id=>document.getElementById(id);
const panel=$('tree-panel'), detail=$('detail'), stage=detail.querySelector('.stage');
const tabs=$('tree-tabs'), fields=$('tree-fields'), message=$('tree-message');
const flowers={density:'花朵疏密',green:'花瓣颜色',size:'花朵大小',blade:'花朵宽度',pitch:'花朵仰角',yaw:'花朵旋转',hue:'花色变化',light:'花朵明度'};
const bark=new Set(['wash','lime','grain','relief']);
const cleanValues=raw=>clean(Object.fromEntries(sections.flatMap(([,list])=>list).map(([k,,base,min,,step])=>{
  const value=raw?.[k];
  return [k,typeof base==='string'||!Number.isFinite(value)?value:Number((min+Math.round((value-min)/step)*step).toFixed(4))];
})));

export function mountTree(asset,source,{fit,stopOrbit}){
  const tree=specimen(source),key='cgw.tree.v1.'+asset.number;
  const flower=['SM0062','SM0063'].includes(asset.number), plane=asset.number==='SM0059';
  const swatches={
    SM0062:{green:'#ebdad5',wood:'#53493f',twig:'#534839'},
    SM0063:{green:'#e4aebc',wood:'#42372e',twig:'#454937'}
  }[asset.number];
  let saved={},values={},active=false,wind=false,changed=true,queued=false,tab=0;
  try{saved=cleanValues(JSON.parse(localStorage.getItem(key)))}catch{}
  values={...saved};
  tree.apply(values);
  function note(s){message.textContent=s}
  function request(){changed=true;queued=true}
  function showWind(on){
    wind=on;
    $('tree-wind').setAttribute('aria-pressed',String(on));
    $('tree-wind').textContent=on?'暂停风动':'开启风动';
    changed=true;
  }
  function showFields(i){
    tab=i;
    Array.from(tabs.children).forEach((btn,j)=>btn.setAttribute('aria-pressed',String(j===i)));
    fields.replaceChildren();fields.scrollTop=0;
    if(i===4){
      const tip=document.createElement('p');
      tip.textContent='先增加一级枝，再调整新枝的分叉和叶片。';
      fields.append(tip);
    }
    for(const [id,name,base,min,max,step,unit] of sections[i][1]){
      if(!plane&&bark.has(id))continue;
      const label=document.createElement('label'),caption=document.createElement('span');
      const input=document.createElement('input'),out=document.createElement('output');
      const color=typeof base==='string',title=(flower&&flowers[id])||name;
      caption.textContent=title;
      input.type=color?'color':'range';
      input.name=id;input.setAttribute('aria-label',title);
      if(!color)Object.assign(input,{min,max,step});
      const original=swatches?.[id]??base;
      input.value=values[id]??original;
      function display(){
        out.textContent=color?(values[id]||'原色'):Number(input.value)+unit;
        if(color)label.querySelector('button').hidden=!(id in values);
        if(!color){
          input.style.setProperty('--fill',(input.valueAsNumber-min)*100/(max-min)+'%');
          input.setAttribute('aria-valuetext',out.textContent);
        }
      }
      input.oninput=()=>{
        values=clean({...values,[id]:color?input.value:input.valueAsNumber});
        if(id==='wind')showWind(input.valueAsNumber>0);
        display();request();note('正在预览，尚未保存');
      };
      if(color){
        const reset=document.createElement('button');
        reset.type='button';reset.textContent='还原';reset.title='恢复'+title;
        reset.setAttribute('aria-label','恢复'+title);
        reset.onclick=e=>{e.preventDefault();delete values[id];input.value=original;display();request();note('正在预览，尚未保存')};
        const wrap=document.createElement('span');wrap.className='tree-color';
        wrap.append(input,reset);label.append(caption,wrap,out);
      }else label.append(caption,input,out);
      display();fields.append(label);
    }
  }
  function open(){
    active=true;stopOrbit();detail.classList.add('tree-open');
    panel.hidden=false;$('edit-tree').hidden=true;$('tree-controls').hidden=false;
    $('tree-title').textContent=asset.name;
    $('tree-meta').textContent=asset.number+(plane?'  /  中央大道 003':'')+'  /  原高约 '+tree.H.toFixed(2)+' m';
    tabs.replaceChildren();
    sections.forEach(([name],i)=>{
      const btn=document.createElement('button');
      btn.textContent=i===2&&flower?'花叶':name;
      btn.onclick=()=>showFields(i);tabs.append(btn);
    });
    values={...saved};showFields(0);
    note(Object.keys(saved).length?'已读取此浏览器保存的参数':'仅保存在此浏览器，不改动原树');
    detail.scrollTop=0;tabs.firstChild.focus({preventScroll:true});
    changed=true;
  }
  function leave(commit){
    if(!active)return;
    if(commit){
      try{
        if(Object.keys(values).length)localStorage.setItem(key,JSON.stringify(values));
        else localStorage.removeItem(key);
      }catch{note('浏览器无法保存，修改仍在预览中');return}
      saved={...values};
    }else{values={...saved};request()}
    if(queued){tree.apply(values);queued=false}
    fit(tree.base);
    active=false;panel.hidden=true;$('tree-controls').hidden=true;
    detail.classList.remove('tree-open');$('edit-tree').hidden=false;
    showWind(false);
    $('status').textContent=commit?(Object.keys(saved).length?'已保存本株，重开时自动读取。':'已恢复原貌并清除本株参数。'):'已取消本次修改。';
    $('edit-tree').focus({preventScroll:true});
  }
  function cancel(e){if(active){e.preventDefault();leave(false)}}
  function rightClick(e){if(e.target===$('canvas')){e.preventDefault();if(!active)open()}}
  stage.addEventListener('contextmenu',rightClick);
  detail.addEventListener('cancel',cancel);
  $('tree-reset').onclick=()=>{values={};showFields(tab);request();note('已预览原貌，保存后生效')};
  $('tree-save').onclick=()=>leave(true);
  $('tree-cancel').onclick=()=>leave(false);
  $('tree-wind').onclick=()=>showWind(!wind);
  $('tree-fit').onclick=()=>{stopOrbit();fit(tree.base);changed=true};
  return {base:tree.base,open,draw(t){
    if(queued){tree.apply(values);queued=false}
    tree.time.value=wind?t*.001:-1;
    const update=wind||changed;changed=false;return update;
  },dispose(){
    stage.removeEventListener('contextmenu',rightClick);
    detail.removeEventListener('cancel',cancel);
    panel.hidden=true;detail.classList.remove('tree-open');$('tree-controls').hidden=true;
    showWind(false);fields.replaceChildren();tabs.replaceChildren();
    for(const id of ['tree-save','tree-cancel','tree-reset','tree-fit','tree-wind'])$(id).onclick=null;
    tree.dispose();
  }};
}
