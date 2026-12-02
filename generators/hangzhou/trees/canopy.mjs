import {add,sub,mul,mix,norm,turn,offset,cross,basis,TAU} from './mesh.mjs';
const origin=[0,0,0],up=[0,1,0],gold=2.399963;
const angular=d=>Math.atan2(d[2],d[0]);
const end=axis=>axis.points.at(-1);
function axis(t,points,radii,mat='trunk',sides=15){
  t.tube(points,radii,sides,mat,{flute:.075});
  return {points,radii};
}
function stem(t,height,radius,sway){
  const points=Array.from({length:9},(_,i)=>{
    const f=i/8;
    return [sway*f*(1+.28*Math.sin(f*6)),height*f,.16*Math.sin(f*4.2)*f];
  });
  return axis(t,points,points.map((_,i)=>radius*(.025+.975*(1-i/8)**.86)*(i===0?1.28:1)), 'trunk',18);
}
// Every daughter attaches by sampling an actual station of its parent. Length,
// direction and curvature are independent at each branching order.
function ramify(t,parent,level,length,bearing,habit,terminal){
  const count=habit.count[level];
  for(let i=0;i<count;i++){
    const f=.19+.79*(i+t.r(.05,.95))/count, joint=t.sample(parent,f);
    const side=(i%2?1:-1),a=bearing+side*t.r(.40,1.62)+t.r(-.32,.32);
    const angle=habit.slope[level]+t.r(-.46,.49);
    const dir=norm(mix(turn(a,angle),joint.d,level===0?.23:.13));
    const size=length*t.r(.64,1.25)*(1.12-.24*f);
    const limb=t.shoot(joint.p,dir,size,Math.min(joint.r*.88,Math.max(.0028,size*(level===0?.037:level===1?.022:.012))),{
      bend:habit.bend[level]+t.r(-.26,.34),side:t.r(.13,.73),sides:level===0?8:5,segments:level===0?6:4,tip:.14
    });
    if(level===habit.count.length-1)terminal(t,limb,a);
    else ramify(t,limb,level+1,length*habit.decay[level],a,habit,terminal);
  }
}
function leaf(t,p,d,len,width,form='oval',tint,roll){
  t.leaf(p,d,len,width,{form,tint,tilt:roll??t.r(-1.4,1.4),curve:t.r(-.30,.19)});
}
// Chinese tallow: broad, rounded basal shoulders and a long acuminate tip.
// Five transverse stations capture cupping; the two halves twist independently.
function tallowBlade(t,root,d,len,halfWidth,color){
  const [u,v]=basis(d),roll=t.r(-1.25,1.25),side=add(mul(u,Math.cos(roll)),mul(v,Math.sin(roll)));
  const normal=norm(cross(side,d)),m=t.parts.blade,sway=t.r(-.28,.28),curl=t.r(-.45,.31);
  const twist=t.r(-.72,.75),cup=t.r(.22,.56),skew=t.r(-.14,.15);
  const profile=[0,.53,.80,.97,1,.96,.82,.67,.49,.32,.17,.075,.027,0];
  const rows=[];
  for(let j=0;j<profile.length;j++){
    const f=j/(profile.length-1),w=profile[j]*halfWidth;
    const acc=curl*f*f+.045*Math.sin(f*Math.PI*2);
    const mid=add(offset(offset(root,d,len*f),side,len*sway*f*f),mul(normal,len*acc));
    const crossDir=add(mul(side,Math.cos(twist*f)),mul(normal,Math.sin(twist*f)));
    const n=norm(cross(crossDir,d)),nLong=norm(sub(n,mul(d,2*curl*f+.23*Math.cos(f*2*Math.PI))));
    rows.push([-1,-.45,0,.45,1].map(x=>{
      const px=offset(mid,crossDir,x*w*(1+skew*x));
      const camber=w*(cup*x*x+.11*Math.exp(-Math.abs(x)*12));
      const q=offset(px,n,camber);
      return m.vertex(q,norm(sub(nLong,mul(crossDir,2*cup*x))),[(x+1)/2,f],color.map(k=>k*(.89+.1*f+.04*(1-Math.abs(x)))));
    }));
    if(j){const before=rows[j-1],now=rows[j];for(let k=0;k<4;k++){
      if(j===1)m.indices.push(before[k],now[k+1],now[k]);
      else if(j===profile.length-1)m.indices.push(before[k],before[k+1],now[k]);
      else m.quad(before[k],before[k+1],now[k+1],now[k]);
    }}
  }
}
function thread(t,p,q,r=.0016,mat='branch'){
  t.tube([p,q],[r,r*.72],4,mat);
}
function pigment(t,palette){
  return palette[Math.floor(t.r(0,palette.length))].map(x=>x*t.r(.86,1));
}
function foliage(t,twig,bearing,s){
  const n=s.nodes;
  const phase=t.r(0,TAU),warm=t.r();
  for(let i=0;i<n;i++){
    const {p}=t.sample(twig,.10+.88*(i+.5)/n);
    for(let j=0;j<(s.paired?2:1);j++){
      const a=bearing+phase+i*(s.paired?1.53:gold)+Math.PI*j+t.r(-.31,.31);
      const d=turn(a,t.r(-.78,.69)),len=s.len*t.r(.65,1.28);
      const base=offset(p,d,s.stalk*len);
      thread(t,p,base,Math.max(.0006,len*.012));
      const tint=pigment(t,warm<.32&&s.shade?s.shade:s.palette);
      if(s.form==='trilobe'){
        t.palmate(base,d,len,'trilobe',1);
        // Tint the just-emitted lamina while preserving its local creases.
        const colors=t.parts.blade.colors;
        for(let k=colors.length-(37*3+1)*4;k<colors.length;k+=4)
          for(let c=0;c<3;c++)colors[k+c]=Math.round(colors[k+c]*tint[c]);
      }else if(s.form==='diamond')tallowBlade(t,base,d,len,s.width*len,tint);
      else leaf(t,base,d,len,s.width*len,s.form,tint);
      if(s.flower&&j===0&&i%2===0)s.flower(t,p,a);
    }
  }
  t.remember(end(twig));
}
function crown(t,{height,radius,sway,leaders,base=0.28,reach,habit,terminal,shape,slope=.55,roots=1,skew=0}){
  const trunk=stem(t,height,radius,sway);
  t.roots(radius,7,roots);
  const offsetAngle=t.r(0,TAU);
  for(let i=0;i<leaders;i++){
    const u=(i+t.r(.02,.85))/leaders,f=base+(1-base)*u*.96;
    const joint=t.sample(trunk,f),a=gold*i+offsetAngle+t.r(-.48,.48);
    const width=reach*shape(u)*t.r(.83,1.19);
    const dir=norm(add(turn(a,slope+t.r(-.20,.45)),[skew,0,0]));
    const arm=t.shoot(joint.p,dir,width,Math.min(joint.r*.9,width*.085),{
      sides:12,segments:8,flute:.06,tip:.14,bend:.24+t.r(-.33,.4),side:t.r(.08,.56),mat:'trunk'
    });
    ramify(t,arm,0,width*habit.first,a,habit,terminal);
  }
}
function flower(t,base,heading,size,style,shade){
  const d=norm(heading),[u,v]=basis(d);
  const isGui=style==='gui',double=style==='peach',num=isGui?4:5;
  const phase=t.r(0,TAU);
  for(let layer=0;layer<(double?2:1);layer++){
    for(let i=0;i<num;i++){
      const a=phase+i*TAU/num+.62*layer+t.r(-.12,.12);
      const radial=add(mul(u,Math.cos(a)),mul(v,Math.sin(a)));
      const side=norm(cross(d,radial)),p=t.parts.petal;
      const length=size*(layer?.74:1)*t.r(.89,1.11);
      const cup=layer?.62:style==='cherry'?.45:.29;
      const flare=t.r(.83,1.12),w=length*(isGui?.46:.57)*flare;
      const center=(r,h)=>offset(offset(base,radial,r*length),d,h*length);
      const vertex=(q,n,k)=>p.vertex(q,n,[.5+.50*sub(q,base).reduce((v,x,i)=>v+x*side[i],0)/w,k],shade.map((s,c)=>s*(c===0?.91+.09*k:.53+.47*k)));
      const lo=vertex(base,d,0),left=vertex(offset(center(.56,cup*.45),side,-w*.75),norm(add(d,mul(side,-.24))),.55);
      const ridge=vertex(center(.58,cup*.43-.065),d,.58),right=vertex(offset(center(.56,cup*.51),side,w*.75),norm(add(d,mul(side,.24))),.55);
      const rim=[[-.85,.85],[-.38,.99],[0,style==='cherry'?.85:1.01],[.38,1.0],[.81,.86]].map(([x,r])=>
        vertex(offset(center(r,cup+.13*x*x),side,x*w),norm(add(d,mul(radial,-.36))),1));
      p.indices.push(lo,left,ridge,lo,ridge,right,left,rim[0],ridge,right,ridge,rim[4]);
      for(let k=1;k<rim.length;k++)p.indices.push(ridge,rim[k-1],rim[k]);
    }
  }
  const heart=offset(base,d,size*.15);
  if(!isGui){
    for(let i=0;i<7;i++){
      const a=phase+i*TAU/7,q=add(offset(heart,d,size*t.r(.27,.46)),mul(add(mul(u,Math.cos(a)),mul(v,Math.sin(a))),size*.24));
      const m=t.parts.pollen, e=mul(u,size*.027);
      const baseL=m.vertex(sub(heart,e),v,[0,0]),baseR=m.vertex(add(heart,e),v,[1,0]),top=m.vertex(q,v,[.5,1]);
      m.indices.push(baseL,baseR,top);
      t.parts.pollen.indices.push(...anther(t,q,size*.064));
    }
  }else t.parts.pollen.indices.push(...anther(t,heart,size*.19));
}
function anther(t,p,r){
  const m=t.parts.pollen,ids=[[0,r,0],[r,-r*.45,0],[-r*.5,-r*.45,.86*r],[-r*.5,-r*.45,-.86*r]].map(q=>m.vertex(add(p,q),norm(q),[.5,.5]));
  const [a,b,c,d]=ids;return [a,c,b,a,d,c,a,b,d,b,c,d];
}
function blossomTwig(style){
  return (t,twig,a)=>{
    const count=style==='peach'?6:style==='cherry'?3:5,angle=t.r(0,TAU);
    for(let i=0;i<count;i++){
      const {p}=t.sample(twig,.13+.84*(i+t.r(.15,.85))/count),b=a+gold*i+angle;
      const rosiness=t.r(.48,1);
      const shade=style==='peach'?[1,rosiness*.42,.43+rosiness*.25]:style==='cherry'?[.96,.19+rosiness*.19,.34+rosiness*.23]:[1,.66+rosiness*.30,.71+rosiness*.23];
      for(let j=0;j<(style==='cherry'?3:1);j++){
        const d=turn(b+j*2.10,t.r(style==='cherry'?-.85:-.45,.92));
        const len=style==='cherry'?t.r(.023,.042):t.r(.003,.008);
        const q=offset(p,d,len);thread(t,p,q,.0012);
        const size=t.r(.013,.021)*(style==='plum'?.89:1);
        t.bulb(q,size*.29,size*.32,size*.29,'bud',.83,5);
        if(t.r()<.83){
          flower(t,offset(q,d,size*.21),d,size,style,shade);
          t.flowers.push(q);
        }
      }
      if(style==='peach'&&i%4===0)leaf(t,p,turn(b+.63,.65),.061,.009,'lance',[.69,.94,.52]);
    }
    t.remember(end(twig));
  };
}
const round={count:[5,5,4],slope:[.52,.46,.55],bend:[.23,.38,.12],decay:[.60,.54],first:.66};
const fine={...round,count:[5,4,4],decay:[.60,.66]};
const foliageShapes={
 tallow:{nodes:7,len:.083,width:.37,form:'diamond',stalk:.43,palette:[[.98,.45,.15],[.92,.18,.16],[1,.64,.16]],shade:[[.47,.79,.25],[.74,.62,.18]]},
 camphor:{nodes:9,len:.093,width:.25,form:'oval',stalk:.18,palette:[[.49,.78,.43],[.67,.87,.44],[.58,.86,.62]]},
 osmanthus:{nodes:4,len:.090,width:.26,form:'oval',paired:true,stalk:.11,palette:[[.79,.95,.61],[.58,.82,.55],[.72,.82,.42]]},
 sweetgum:{nodes:4,len:.098,width:.61,stalk:.60,form:'trilobe',palette:[[.92,.32,.11],[.86,.17,.12],[.96,.48,.15]],shade:[[.92,.65,.22],[.59,.70,.32]]}
};
function fruits(t,w,a,key){
  const {p}=t.sample(w,.78);
  if(key==='sweetgum'){
    const q=offset(p,turn(a,-1.65),.065);thread(t,p,q,.0016);
    t.bulb(q,.014,.014,.014,'fruit',.85,8);
    for(let k=0;k<35;k++){
      const x=1-2*(k+.5)/35,r=Math.sqrt(1-x*x),dir=[r*Math.cos(k*gold),x,r*Math.sin(k*gold)];
      t.tube([offset(q,dir,.012),offset(q,dir,.020)],[.0017,.00025],3,'fruit');
    }
    t.flowers.push(q);
  }else{
    const rachis=t.shoot(p,turn(a,.29),.069,.0028,{segments:3,sides:5});
    for(let k=0;k<4;k++){
      const b=t.sample(rachis,.16+k*.24).p,dir=turn(a+k*gold,-.29),q=offset(b,dir,.018);
      thread(t,b,q,.0014);
      if(key==='tallow'){
        t.bulb(q,.007,.006,.007,'bud',.88,6);
        for(let l=0;l<3;l++)t.bulb(offset(q,turn(l*TAU/3,.5),.0038),.0035,.0041,.0035,'fruit',.96,6);
      }else t.bulb(q,.0045,.0047,.0045,'fruit',.93,7);
      t.flowers.push(q);
    }
  }
}
function growBroad(t,key){
  const canopy={
    tallow:{height:4.5,radius:.19,leaders:9,base:.19,reach:2.0,shape:u=>1-.59*u,sway:.54},
    camphor:{height:5.6,radius:.32,leaders:14,base:.26,reach:2.75,shape:u=>.91+.21*Math.sin(Math.PI*u)-.61*u,sway:.25},
    sweetgum:{height:6.3,radius:.19,leaders:13,base:.26,reach:2.05,shape:u=>1-.66*u,sway:.12},
    osmanthus:{height:2.75,radius:.13,leaders:9,base:.08,reach:1.45,shape:u=>1-.53*u,sway:-.24,slope:.85}
  }[key];
  const spec=foliageShapes[key];
  crown(t,{...canopy,habit:key==='sweetgum'?fine:round,terminal:(t,w,a)=>{
    foliage(t,w,a,spec);
    if(key==='osmanthus'){
      const f=t.r(.25,.8),p=t.sample(w,f).p;
      for(let k=0;k<6;k++){
        const d=turn(a+k*gold,t.r(-.7,.72)),q=offset(p,d,t.r(.006,.014));
        thread(t,p,q,.00065);flower(t,q,d,.0033,'gui',[1,.67,.12]);t.flowers.push(q);
      }
    }else if(t.r()<(key==='sweetgum'?.11:.25))fruits(t,w,a,key);
  }});
}
function vase(t,key){
  const peach=key==='peach',plum=key==='plum';
  const trunkShape=plum?[[0,0,0],[-.09,.29,.04],[-.36,.66,.11],[-.27,.96,.03],[-.57,1.26,.16],[-.68,1.47,.12]]:
    peach?[[0,0,0],[.07,.35,0],[.13,.62,-.06],[.09,.90,-.11],[.18,1.05,-.07]]:
    [[0,0,0],[-.10,.68,.10],[-.14,1.02,.10],[-.04,1.44,.06],[.17,1.82,0],[.31,2.11,-.11]];
  const r=plum?.20:peach?.15:.245;
  const trunk=axis(t,trunkShape,trunkShape.map((_,i)=>r*(1.25-.79*i/(trunkShape.length-1))));
  t.roots(r,6,1.1);
  const n=plum?5:peach?6:8;
  for(let i=0;i<n;i++){
    const f=.41+.57*(i+.4)/n,j=t.sample(trunk,f),a=gold*i+.7+t.r(-.32,.32);
    const len=(plum?1.55:peach?1.74:2.15)*t.r(.77,1.19);
    const arm=t.shoot(j.p,turn(a,(plum?.55:peach?.65:.28)+t.r(-.32,.51)),len,Math.min(j.r*.83,len*.085),{
      mat:'trunk',sides:12,segments:7,bend:plum?.65:peach?.25:.39,side:plum?1.1:.44,tip:.18,flute:.06
    });
    const habit=plum?{count:[5,4,4],first:.67,decay:[.63,.71],slope:[.47,.76,1.35],bend:[-.3,.38,.40]}:
      peach?{count:[6,4,4],first:.64,decay:[.63,.77],slope:[.43,.58,1.10],bend:[.28,.38,.13]}:
      {count:[5,4,4],first:.64,decay:[.62,.67],slope:[.26,.35,.20],bend:[.15,.17,-.17]};
    ramify(t,arm,0,len*habit.first,a,habit,blossomTwig(key));
  }
}
function willow(t){
  const habit={count:[6,5,4],first:.70,decay:[.67,.64],slope:[.20,-.13,-.67],bend:[-.28,-.83,-1.1]};
  crown(t,{height:4.25,radius:.24,sway:.79,leaders:9,base:.28,reach:2.23,shape:u=>1-.46*u,habit,skew:.26,
    terminal:(t,w,a)=>{
      for(let j=0;j<3;j++){
        const p=t.sample(w,.41+.28*j).p,len=t.r(.63,1.87);
        const vine=t.shoot(p,turn(a+t.r(-.70,.70),-1.8),Math.min(len,Math.max(.15,p[1]-.12)),.0055,{
          bend:-2.8,side:.31,segments:7,sides:5,tip:.13});
        for(let k=0;k<18;k++){
          const node=t.sample(vine,(k+.5)/18),d=turn(a+k*gold,t.r(-1.6,-.13));
          const size=t.r(.039,.079);leaf(t,node.p,d,size,size*.082,'willow',pigment(t,[[.68,.90,.31],[.90,.94,.41],[.53,.88,.38]]));
        }
        t.remember(t.sample(vine,.56).p);
      }
    }});
}
function ginkgo(t){
  const habit={count:[5,4,3],first:.67,decay:[.63,.65],slope:[.84,.90,.57],bend:[.43,.26,.24]};
  crown(t,{height:5.55,radius:.19,sway:.18,base:.28,leaders:11,reach:2.0,shape:u=>1-.56*u,slope:1.04,habit,terminal:(t,w,a)=>{
    for(let j=0;j<4;j++){
      const p=t.sample(w,.14+.26*j).p,ray=turn(a+j*gold,t.r(.06,.81)),q=offset(p,ray,.022);
      t.tube([p,q],[.0058,.0042],6,'bud');
      for(let i=0;i<4;i++){
        const d=turn(a+i*TAU/4+j+t.r(-.40,.40),t.r(-1,.63)),base=offset(q,d,t.r(.025,.049));
        thread(t,q,base,.0011);
        t.palmate(base,d,t.r(.041,.069),'fan',t.r(.61,1));
      }
      t.remember(q);
    }
  }});
}
function redwood(t){
  const h=6.7,trunk=stem(t,h,.22,.055);
  t.roots(.24,9,.96);
  // Folded, curved sprays fill the fine intermediate crown structure while
  // individual paired leaves remain present at each untextured geometric tip.
  function feather(base,bearing,len,upward){
    const d=turn(bearing,upward),side=norm(cross(up,d)),n=norm(cross(d,side));
    const m=t.parts.spray,rows=[],col=t.r(.75,1);
    for(let j=0;j<=4;j++){
      const f=j/4,mid=add(offset(base,d,len*f),mul(up,len*.12*f*f));
      rows.push([-1,0,1].map(k=>{
        const point=add(offset(mid,side,k*len*.22),mul(n,Math.abs(k)*len*.031));
        return m.vertex(point,n,[(1+k)/2,f],col);
      }));
      if(j){const a=rows[j-1],b=rows[j];m.quad(a[0],b[0],b[1],a[1]);m.quad(a[1],b[1],b[2],a[2]);}
    }
  }
  for(let k=0;k<22;k++){
    const f=.13+.85*(k+.3)/22, j=t.sample(trunk,f);
    for(let side=0;side<2;side++){
      const a=k*1.57+side*Math.PI+t.r(-.24,.24),len=2.05*(1-f)**.71*t.r(.78,1.16);
      const arm=t.shoot(j.p,turn(a,t.r(-.27,.03)+f*.45),len,.039*(1-f)+.003,{
        bend:.47,side:.27,sides:11,segments:9,tip:.030});
      for(let m=1;m<17;m++)for(const sign of [-1,1]){
        const pos=t.sample(arm,m/17).p,b=a+sign*t.r(.53,1.23),l=len*(.16+.32*Math.sin(m/17*Math.PI));
        const branch=t.shoot(pos,turn(b,t.r(-.48,.29)),l,.0025,{bend:.18,side:.25,segments:6,tip:.035,sides:8});
        for(let q=1;q<=11;q++)for(const edge of [-1,1]){
          feather(t.sample(branch,q/12).p,b+edge*t.r(.60,1.22),t.r(.13,.23)*(1-q/33)*(.42+.95*(1-f)**.58),t.r(-.45,.32));
        }
      }
      for(let m=1;m<9;m++)for(const sign of [-1,1]){
        const pos=t.sample(arm,m/9).p,b=a+sign*t.r(.57,1.03),l=len*(.13+.27*Math.sin(m/9*Math.PI))*t.r(.82,1.2);
        const pinna=t.shoot(pos,turn(b,t.r(-.22,.26)),l,.0031,{bend:.31,side:.24,segments:6,tip:.030,sides:8});
        for(let k=1;k<=5;k++)for(const sign of [-1,1]){
          const n=t.sample(pinna,k/6).p,angle=b+sign*t.r(.66,1.11),d=turn(angle,t.r(-.32,.33));
          const length=.085*t.r(.72,1.5)*(1-k/14);
          const p1=offset(n,d,length),mid=mix(n,p1,.52);
          t.tube([n,mid,p1],[.00065,.00040,.00007],7,'branch');
          const across=norm(cross(up,d)),tint=pigment(t,[[.97,.68,.32],[.91,.49,.18],[.76,.76,.39]]);
          for(let l=1;l<10;l++){
            const attach=mix(n,p1,l/10),size=.0135*(.36+Math.sin(Math.PI*l/10)**.6)*t.r(.84,1.20);
            for(const edge of [-1,1]){
              const vec=norm(add(mul(across,edge),mul(d,.37+l*.031)));
              leaf(t,attach,vec,size,.00125,'needle',tint,0);
            }
          }
          if(k===4)t.remember(mix(n,p1,.6));
        }
      }
    }
  }
}
export const species={
 tallow:{grow:t=>growBroad(t,'tallow'),wood:[103,97,85],green:[200,172,105],detail:.28,fruit:[.90,.87,.77,1]},
 camphor:{grow:t=>growBroad(t,'camphor'),wood:[112,103,86],green:[103,149,86],kind:'camphor',detail:.32,fruit:[.037,.025,.048,1]},
 peach:{grow:t=>vase(t,'peach'),wood:[119,87,74],green:[136,165,79],detail:.19,bark:'smooth'},
 cherry:{grow:t=>vase(t,'cherry'),wood:[120,80,68],green:[110,141,81],detail:.22,bark:'paper'},
 willow:{grow:willow,wood:[118,106,87],green:[165,180,92],kind:'lance',detail:.36},
 osmanthus:{grow:t=>growBroad(t,'osmanthus'),wood:[129,122,108],green:[87,133,73],detail:.16,bark:'smooth'},
 plum:{grow:t=>vase(t,'plum'),wood:[90,82,73],green:[115,130,77],detail:.19},
 ginkgo:{grow:ginkgo,wood:[119,111,95],green:[232,191,65],kind:'fan',detail:.29},
 redwood:{grow:redwood,wood:[130,91,70],green:[196,149,84],kind:'needle',detail:.22},
 sweetgum:{grow:t=>growBroad(t,'sweetgum'),wood:[112,100,87],green:[221,179,114],kind:'palmate',detail:.32,fruit:[.23,.12,.06,1]},
};
