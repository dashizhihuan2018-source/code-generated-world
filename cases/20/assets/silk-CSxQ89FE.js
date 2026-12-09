import{_ as e,a as t,c as n,d as r,f as i,g as a,h as o,i as s,l as c,m as l,n as u,o as d,p as f,r as p,s as m,t as h,u as g,v as _}from"./index-B_aioaKV.js";var v=new URLSearchParams(location.search);v.has(`clean`)&&document.body.classList.add(`clean`);var y=42e4,b=new e(.56,1,.56),x=70,S=36,C=2520;function ee(e){return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var w=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function te(){let t=ee(20),n=new Float32Array(y*3),r=0,i=(e,t,i)=>{n[r*3]=e,n[r*3+1]=t,n[r*3+2]=i,r++},a=()=>{let e=t()*2-1,n=t()*Math.PI*2,r=Math.sqrt(1-e*e);return[r*Math.cos(n),e,r*Math.sin(n)]},o=[];for(let e=0;e<9;e++){let e=a();e[1]=e[1]*.6+.25;let n=Math.hypot(e[0],e[1],e[2]),r=(6+t()*3)/n;o.push([e[0]*r,e[1]*r,e[2]*r])}let s=o[0],c=0;for(let e=0;e<S;e++){let n;if(e%2){let e=c;for(;e===c;)e=Math.floor(t()*o.length);c=e,n=o[e]}else{let e=a(),r=1.2+t()*.5;n=[e[0]*b.x*r,e[1]*b.y*r,e[2]*b.z*r]}let r=.03*Math.hypot(n[0]-s[0],n[1]-s[1],n[2]-s[2]);for(let e=1;e<=x;e++){let t=e/x;i(s[0]+(n[0]-s[0])*t,s[1]+(n[1]-s[1])*t-4*t*(1-t)*r,s[2]+(n[2]-s[2])*t)}s=n}let l=new e(s[0]/b.x,s[1]/b.y,s[2]/b.z).normalize(),u=new e(...a()),d=new e,f=new e,p=0,m=r;for(;r<y;){let e=(r-m)/(y-m),t=1-w(0,.09,e),n=.3+.7*t,o=.0013+.004*t,s=.02+.08*t,c=a();u.x+=c[0]*s,u.y+=c[1]*s,u.z+=c[2]*s,u.addScaledVector(l,-u.dot(l)).normalize(),l.addScaledVector(u,o).normalize(),u.addScaledVector(l,-u.dot(l)).normalize(),p+=Math.PI*2/(56+12*Math.sin(r*7e-4)),d.crossVectors(l,u),f.copy(l).addScaledVector(d,Math.sin(p)*n).addScaledVector(u,Math.sin(p)*Math.cos(p)*n).normalize();let h=Math.sin(r*.013+1.3)*Math.sin(r*.0041+.2),g=Math.sin(r*.21)*Math.sin(r*.037+2),_=1.09-.19*e+t*(.2+.2*h)+.02*g;i(f.x*b.x*_,f.y*b.y*_,f.z*b.z*_)}return n}var T=document.querySelector(`#c`),E=new h({canvas:T,antialias:!1,alpha:!1,powerPreference:`high-performance`});E.autoClear=!1;var D=new p;D.setAttribute(`position`,new u(te(),3));var O=new o({uniforms:{uHead:{value:0},uAxes:{value:b},uLight:{value:new e(-.5,.6,.62).normalize()}},vertexShader:`
    uniform float uHead;
    uniform vec3 uAxes;
    uniform vec3 uLight;
    varying vec3 vAcc;
    void main() {
      vec4 mv = modelViewMatrix * vec4(position, 1.0);
      vec3 n = normalize(normalMatrix * (position / (uAxes * uAxes)));
      float facing = dot(n, normalize(-mv.xyz));
      float lit = clamp(dot(n, uLight) * 0.5 + 0.5, 0.0, 1.0);
      float w = facing > 0.0 ? 1.0 : 0.45; // the far wall counts for less
      float head = exp(-(uHead - float(gl_VertexID)) / 240.0); // the newest stretch, still wet
      vAcc = vec3(w, w * lit, head);
      gl_Position = projectionMatrix * mv;
    }`,fragmentShader:`
    varying vec3 vAcc;
    void main() { gl_FragColor = vec4(vAcc, 1.0); }`,blending:5,blendEquation:100,blendSrc:201,blendDst:201,depthTest:!1,depthWrite:!1,transparent:!0}),k=new m(D,O);k.frustumCulled=!1;var A=new t;A.rotation.z=.32,A.add(k);var j=new t;j.add(A);var M=new l;M.add(j);var N=new r(32,1,.1,100),P=new _(2,2,{type:d,format:f,minFilter:n,magFilter:n,depthBuffer:!1,samples:4}),F=new o({uniforms:{tAcc:{value:P.texture},uCentre:{value:new a(.5,.5)},uAxis:{value:new a(0,1)},uUnit:{value:.2},uAspect:{value:1},uTime:{value:0},uK:{value:.3}},vertexShader:`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
    uniform sampler2D tAcc;
    uniform vec2 uCentre, uAxis;
    uniform float uUnit, uAspect, uTime, uK;
    varying vec2 vUv;
    float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main() {
      vec3 a = texture2D(tAcc, vUv).rgb;
      float lit = a.g / max(a.r, 1e-4);
      float through = exp(-a.r * uK);

      vec2 p = (vUv - uCentre) * vec2(uAspect, 1.0) / uUnit;
      vec3 bg = vec3(0.043, 0.047, 0.059) + vec3(0.045, 0.036, 0.028) * exp(-dot(p, p) * 0.1);

      // what is inside: a warm body, breathing
      float len = max(length(uAxis), 0.56);
      vec2 dir = uAxis / max(length(uAxis), 1e-4);
      float along = dot(p, dir) / (0.8 * len);
      float across = dot(p, vec2(-dir.y, dir.x)) / 0.46;
      float breath = 0.86 + 0.14 * sin(uTime * 0.9);
      float g = exp(-(along * along + across * across) * 1.7) * breath;
      vec3 amber = vec3(1.0, 0.6, 0.24);

      vec3 silk = vec3(0.97, 0.91, 0.79) * mix(0.16, 1.0, lit) + amber * g * 0.5;
      vec3 col = (bg + amber * g * 0.85) * through + silk * (1.0 - through);
      col += vec3(1.0, 0.94, 0.78) * (1.0 - exp(-a.b * 1.4));
      col += (hash(gl_FragCoord.xy + uTime) - 0.5) / 255.0;
      gl_FragColor = vec4(col, 1.0);
    }`,depthTest:!1,depthWrite:!1}),I=new g(new i(2,2),F);I.frustumCulled=!1;var L=new l;L.add(I);var R=new s,z=1;function B(){z=Math.min(window.devicePixelRatio,2);let e=window.innerWidth,t=window.innerHeight;E.setPixelRatio(z),E.setSize(e,t,!1),P.setSize(Math.round(e*z),Math.round(t*z)),N.aspect=e/t;let n=Math.max(4,2.6/N.aspect);N.position.set(0,0,n/(2*Math.tan(c.degToRad(N.fov/2)))),N.updateProjectionMatrix(),F.uniforms.uAspect.value=N.aspect,F.uniforms.uUnit.value=1/n,F.uniforms.uK.value=.16*z}window.addEventListener(`resize`,B),B();var V=.4,H=.12,U=0,W=0,G=!1,K=0,q=0;T.addEventListener(`pointerdown`,e=>{G=!0,K=e.clientX,q=e.clientY,T.setPointerCapture(e.pointerId)}),T.addEventListener(`pointermove`,e=>{G&&(U=(e.clientX-K)*.006,W=(e.clientY-q)*.006,V+=U,H=Math.min(1.1,Math.max(-1.1,H+W)),K=e.clientX,q=e.clientY)});var J=()=>G=!1;T.addEventListener(`pointerup`,J),T.addEventListener(`pointercancel`,J);var Y=Math.min(1,Math.max(0,Number(v.get(`p`))||0))*y,ne=e=>150+2500*w(C,26520,e),X=new e,Z=new e,Q=performance.now();function $(e){let t=Math.min(.05,(e-Q)/1e3);Q=e,Y=Math.min(y,Y+ne(Y)*t),D.setDrawRange(0,Math.max(2,Math.floor(Y))),O.uniforms.uHead.value=Y,G||(V+=U+.05*t,H=Math.min(1.1,Math.max(-1.1,H+W)),U*=.94,W*=.94),j.rotation.set(H,V,0),j.updateMatrixWorld(!0),X.set(0,0,0).project(N),Z.set(0,1,0).applyMatrix4(k.matrixWorld).project(N);let n=F.uniforms;n.uCentre.value.set(X.x*.5+.5,X.y*.5+.5),n.uAxis.value.set((Z.x-X.x)*.5*N.aspect/n.uUnit.value,(Z.y-X.y)*.5/n.uUnit.value),n.uTime.value=e/1e3,E.setRenderTarget(P),E.setClearColor(0,0),E.clear(),E.render(M,N),E.setRenderTarget(null),E.render(L,R),requestAnimationFrame($)}requestAnimationFrame($);