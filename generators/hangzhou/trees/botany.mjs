import {Part,V,add,sub,mul,norm,mix,cross,turn,offset,basis,TAU,rng} from './mesh.mjs';

const up=[0,1,0];
const dot=(a,b)=>a.reduce((sum,x,i)=>sum+x*b[i],0);
export class Tree {
  constructor(seed){
    this.r=rng(seed);this.parts={};
    for(const k of ['trunk','branch','blade','bud','petal','fruit','spray'])this.parts[k]=new Part();
    this.tips=[];this.faceTargets=[];
  }
  tube(points,radii,n=7,mat='branch',options={}){
    const p=this.parts[mat];const start=p.positions.length/3;
    let side,travel=0;
    for(let i=0;i<points.length;i++){
      const axis=norm(sub(points[Math.min(points.length-1,i+1)],points[Math.max(i-1,0)]));
      side=side?norm(sub(side,mul(axis,dot(axis,side)))):basis(axis)[0];
      const front=cross(axis,side);
      if(i)travel+=Math.hypot(...sub(points[i],points[i-1]));
      for(let j=0;j<=n;j++){
        const a=TAU*j/n,rad=add(mul(side,Math.cos(a)),mul(front,Math.sin(a)));
        const wave=1+(options.flute||0)*Math.cos(5*a+i*.18)+(options.flute||0)*.35*Math.cos(9*a-i*.16);
        const q=offset(points[i],rad,radii[i]*wave);
        const tint=(options.tint||.96)*(.96+.037*Math.cos(a*3+.2*i));
        p.vertex(q,rad,[j/n*(radii[0]>.12 ? Math.max(1,Math.round(TAU*radii[0]/.72)) : TAU*radii[0]/.72),travel/(options.tile||1.05)],tint);
      }
      if(i)for(let j=0;j<n;j++){
        const a=start+(i-1)*(n+1)+j; p.quad(a,a+1,a+n+2,a+n+1);
      }
    }
    for(const i of [0,points.length-1]){
      const top=i>0, direction=norm(sub(points[i],points[top?i-1:1]));
      const c=p.vertex(points[i],direction,[.5,.5],.8);
      for(let j=0;j<n;j++){
        const k=start+i*(n+1)+j;p.indices.push(c,top?k:k+1,top?k+1:k);
      }
    }
  }
  // A curved tapered axis. Returning its stations lets shoots grow on the actual parent.
  shoot(start,dir,length,radius,{bend=0,side=.12,segments=5,tip=.09,mat='branch',sides=6,flute=0,tile}={}){
    let d=norm(dir),q=start;const points=[q],radii=[radius];
    const drift=turn(this.r(0,TAU));
    for(let i=1;i<=segments;i++){
      const t=i/segments;
      d=norm(add(d,add(mul(up,bend/segments),mul(drift,side/segments))));
      q=offset(q,d,length/segments); points.push(q); radii.push(radius*(tip+(1-tip)*(1-t)**.87));
    }
    this.tube(points,radii,sides,mat,{flute,tile});
    return {points,radii};
  }
  sample(axis,t){
    const f=Math.max(0,Math.min(.999999,t))*(axis.points.length-1),i=Math.floor(f);
    return {p:mix(axis.points[i],axis.points[i+1],f-i),d:norm(sub(axis.points[i+1],axis.points[i])),r:axis.radii[i]+(axis.radii[i+1]-axis.radii[i])*(f-i)};
  }
  roots(radius,count,spread,mat='trunk'){
    const phase=this.r(0,TAU);
    for(let i=0;i<count;i++){
      const a=phase+TAU*i/count+this.r(-.14,.14),d=turn(a);
      const l=spread*this.r(.72,1.22);
      const winding=this.r(-.40,.40),arc=[];
      const widths=[.40,.39,.34,.26,.17,.095,.040];
      for(let k=0;k<widths.length;k++){
        const f=k/(widths.length-1);
        const reach=radius*.40+(l-radius*.40)*f;
        const head=a+winding*f+.085*Math.sin(f*4.2+i);
        arc.push(add(mul(turn(head),reach),V(0,radius*.79*(1-f)**2-.034*f,0)));
      }
      this.tube(arc,widths.map(w=>radius*w),12,mat,{flute:.085});
    }
  }
  bulb(c,rx,ry,rz,mat,tint=.94,sides=10){
    const p=this.parts[mat],rings=6, rows=[];
    for(let j=1;j<rings;j++){
      const a=Math.PI*j/rings,row=[];
      for(let i=0;i<sides;i++){
        const b=TAU*i/sides;const d=V(Math.sin(a)*Math.cos(b),-Math.cos(a),Math.sin(a)*Math.sin(b));
        row.push(p.vertex(add(c,V(d[0]*rx,d[1]*ry,d[2]*rz)),V(d[0]/rx,d[1]/ry,d[2]/rz),[i/sides,j/rings],tint));
      }
      rows.push(row);
    }
    const lo=p.vertex(add(c,V(0,-ry,0)),[0,-1,0],[.5,0],tint),hi=p.vertex(add(c,V(0,ry,0)),up,[.5,1],tint);
    for(let i=0;i<sides;i++){
      const k=(i+1)%sides;p.indices.push(lo,rows[0][i],rows[0][k],hi,rows.at(-1)[k],rows.at(-1)[i]);
      for(let j=1;j<rows.length;j++)p.quad(rows[j-1][i],rows[j][i],rows[j][k],rows[j-1][k]);
    }
  }
  // Tapered folded lamina with a raised midrib, serrated oval and lanceolate margins.
  leaf(root,direction,length,width,{form='oval',tilt=0,curve=-.11,mat='blade',tint}={}){
    const d=norm(direction),h=basis(d),side=norm(add(mul(h[0],Math.cos(tilt)),mul(h[1],Math.sin(tilt))));
    let n=norm(cross(side,d));
    const p=this.parts[mat], rows=form==='willow'?3:form==='needle'?2:form==='strap'?8:form==='petal'?4:form==='serrate'?16:7;
    const color=tint??this.r(.66,1),base=p.vertex(root,n,[.5,0],color);
    let prior=null;
    for(let j=1;j<rows;j++){
      const t=j/rows;
      let w=width*Math.sin(Math.PI*t)**(form==='petal'?.55:.8);
      if(form==='diamond')w=width*(1-Math.abs(t-.45)/(t>.45?.55:.45))**.93;
      if(form==='petal')w*=.56+t;else if((form==='lance'||form==='willow'))w*=1.14-.32*t;
      if(form==='serrate')w*=(j%2?.94:1.055)*(1.22-.48*t);
      const rib=add(offset(root,d,length*t),mul(n,curve*length*t*t));
      const value=(k)=>Array.isArray(color)
        ? color.map((c,a)=>c*(form==='petal'?(a===1?.65+.34*t:a===2?.80+.20*t:.96):1))
        : color*(.89+.09*t+.018*(1-Math.abs(k)));
      const row=[-1,0,1].map(k=>{
        const q=add(offset(rib,side,k*w),mul(n,k===0?w*.18:-w*.035));
        return p.vertex(q,add(n,mul(side,k*.18)),[(k+1)/2,t],value(k));
      });
      if(prior){p.quad(prior[0],prior[1],row[1],row[0]);p.quad(prior[1],prior[2],row[2],row[1]);}
      else p.indices.push(base,row[1],row[0],base,row[2],row[1]);
      prior=row;
    }
    const tip=p.vertex(add(offset(root,d,length),mul(n,length*curve)),n,[.5,1],color);
    p.indices.push(prior[0],prior[1],tip,prior[1],prior[2],tip);
  }
  // Continuous palmate blade. The inner ring creases along each lobe's principal vein.
  palmate(root,direction,len,form,tint){
    const d=norm(direction),horizontal=norm(cross(d,up)),vertical=norm(cross(horizontal,d));
    const roll=this.r(-1.05,1.05),side=add(mul(horizontal,Math.cos(roll)),mul(vertical,Math.sin(roll)));
    const n=norm(cross(side,d)),p=this.parts.blade,fold=this.r(.025,.07),curl=this.r(-.16,.15),twist=this.r(-.18,.18);
    const fan=form==='fan',count=fan?15:36,arc=fan?this.r(.94,1.16):2.13;
    const edge=[];
    for(let j=0;j<=count;j++){
      const a=(2*j/count-1)*arc;
      // Seven long principal maple lobes with a secondary tooth on their flanks.
      const lobe=form==='trilobe'?Math.max(0,Math.cos(a*Math.PI*2/1.14)):Math.abs(Math.cos(7*Math.PI*(j/count-.5)));
      const r=fan ? .93+.009*Math.sin(j*.82)-.145*Math.exp(-Math.abs(a)*10)
        : (.43+.64*lobe**1.45)*(1-.25*Math.abs(a)/arc)+.021*Math.sin(j*2.9)**2;
      const ring=[];
      for(const f of [.35,.73,1]){
        const across=r*f*Math.sin(a),along=r*f*Math.cos(a);
        const ridge=fan?Math.cos(j*Math.PI):lobe;
        const z=(fold*ridge*f*(1.08-.65*f)+.058*Math.abs(across)*f+curl*f*f+twist*across*f)*len;
        const q=add(offset(offset(root,d,along*len),side,across*len),mul(n,z));
        const uv=fan?[.5+.49*across,.94*along]:[.5+.43*across,.30+.61*along];
        const normal=norm(add(add(n,mul(side,-twist*f+(fan?.18:.13)*Math.sin(a*7))),mul(d,-1.9*curl*f)));
        ring.push(p.vertex(q,normal,uv,tint*(.87+.11*f+.025*ridge)));
      }
      edge.push(ring);
    }
    const c=p.vertex(root,n,[.5,fan?0:.30],tint*.77);
    this.faceTargets.push({p:offset(root,d,.60*len),n,size:len});
    for(let j=1;j<edge.length;j++){
      const a=edge[j-1],b=edge[j];p.indices.push(c,b[0],a[0]);
      for(let r=0;r<2;r++)p.quad(a[r],b[r],b[r+1],a[r+1]);
    }
  }
  remember(p){this.tips.push(p)}
}
