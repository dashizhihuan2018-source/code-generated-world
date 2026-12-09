import{A as e,B as t,C as n,G as r,I as i,K as a,N as o,R as s,W as c,Y as l,Z as u,_ as d,k as f,l as p,m,n as h,o as g,q as _,s as v,t as y,w as b,z as x}from"./index-H9JMWCxM.js";var S=360,C=`#f5f4f0`,w=`#eae8e0`,T=`#f5f4f0`,E=new l(5.8,21,3.6).normalize(),D=new l(10.5,19,8.2).normalize(),O=new l(11,14,9.5).normalize(),k=class{renderer;sharedEnvTexture;sharedWashiTextures;scene=null;camera=null;hemi=null;sun=null;fill=null;flatMatPlane=null;materials=null;hdrTarget=null;readbackTarget=null;blitScene=null;blitCamera=null;blitMesh=null;blitUniforms=null;pixelBuf=null;scratchCanvas=null;scratchCtx=null;scratchImageData=null;savedClearColor=new m;tmpBackdropColor=new m;cache=new Map;constructor(e){this.renderer=e.renderer,this.sharedEnvTexture=e.envTexture,this.sharedWashiTextures=e.sharedWashiTextures}ensureInit(){if(this.scene)return;let e=new c;e.background=null,this.sharedEnvTexture&&(e.environment=this.sharedEnvTexture,e.environmentIntensity=.08);let p=new x(28,1,.3,650),m=new b(`#fffef9`,`#dfd9ce`,1.78);e.add(m);let g=new d(`#fffdf6`,2.05);g.castShadow=!0,g.shadow.mapSize.set(1024,1024),g.shadow.bias=-22e-5,g.shadow.normalBias=.018,g.shadow.radius=2.4,e.add(g);let v=new d(`#f5f4f0`,.28);v.position.set(-14,9,-10),e.add(v);let y=new t(400,400);y.rotateX(-Math.PI*.5);let S=new a({opacity:.14}),C=new o(y,S);C.position.y=-.18,C.receiveShadow=!0,C.visible=!1,e.add(C);let w=h(this.renderer.capabilities.getMaxAnisotropy(),{enableProjection:!1,sharedTextures:this.sharedWashiTextures}),T=new u(240,240,{type:n,samples:4,depthBuffer:!0,stencilBuffer:!1,minFilter:f,magFilter:f}),E=new u(240,240,{type:_,samples:0,depthBuffer:!1,stencilBuffer:!1,minFilter:i,magFilter:i}),D={uSrc:{value:T.texture},uExposure:{value:1.08},uBackdropSrgb:{value:new l(.960784,.956863,.941176)}},O=new r({uniforms:D,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:`
        varying vec2 vUv;
        void main() {
          // Flip Y on GPU so readRenderTargetPixels returns upright top-to-bottom rows directly!
          vUv = vec2(uv.x, 1.0 - uv.y);
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,fragmentShader:`
        uniform sampler2D uSrc;
        uniform float uExposure;
        uniform vec3 uBackdropSrgb;
        varying vec2 vUv;

        // Exact Three.js NeutralToneMapping operator (modelviewer.dev)
        vec3 neutralToneMap(vec3 color, float exposure) {
          const float StartCompression = 0.76;
          const float Desaturation = 0.15;
          color *= exposure;
          float x = min(color.r, min(color.g, color.b));
          float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
          color -= offset;
          float peak = max(color.r, max(color.g, color.b));
          if (peak < StartCompression) return color;
          float d = 1.0 - StartCompression;
          float newPeak = 1.0 - d * d / (peak + d - StartCompression);
          color *= newPeak / peak;
          float g = 1.0 - 1.0 / (Desaturation * (peak - newPeak) + 1.0);
          return mix(color, vec3(newPeak), g);
        }

        vec3 linearToSrgb(vec3 lin) {
          vec3 c = max(lin, vec3(0.0));
          return mix(
            pow(c, vec3(0.41666)) * 1.055 - vec3(0.055),
            c * 12.92,
            vec3(lessThanEqual(c, vec3(0.0031308)))
          );
        }

        void main() {
          vec4 raw = texture2D(uSrc, vUv);
          float a = clamp(raw.a, 0.0, 1.0);
          // Un-premultiply MSAA / shadow coverage, tone-map foreground ONLY, then composite onto exact CSS card backdrop!
          vec3 fgLin = a > 0.0005 ? (raw.rgb / a) : vec3(0.0);
          vec3 fgSrgb = linearToSrgb(neutralToneMap(fgLin, uExposure));
          vec3 outRgb = mix(uBackdropSrgb, clamp(fgSrgb, 0.0, 1.0), a);
          gl_FragColor = vec4(outRgb, 1.0);
        }
      `}),k=new c,A=new s(-1,1,1,-1,0,1),j=new o(new t(2,2),O);j.frustumCulled=!1,k.add(j);let M=document.createElement(`canvas`);M.width=240,M.height=240;let N=M.getContext(`2d`),P=N.createImageData(240,240);this.scene=e,this.camera=p,this.hemi=m,this.sun=g,this.fill=v,this.flatMatPlane=C,this.materials=w,this.hdrTarget=T,this.readbackTarget=E,this.blitScene=k,this.blitCamera=A,this.blitMesh=j,this.blitUniforms=D,this.pixelBuf=new Uint8Array(230400),this.scratchCanvas=M,this.scratchCtx=N,this.scratchImageData=P}setBackdropHex(e){let t=this.blitUniforms,n=parseInt(e.slice(1),16);t.uBackdropSrgb.value.set((n>>16&255)/255,(n>>8&255)/255,(n&255)/255)}configureLighting(e,t,n,r){let i=this.hemi,a=this.sun,o=this.fill,s=this.materials,c=this.blitUniforms;this.flatMatPlane&&(this.flatMatPlane.visible=n===`flat`),s.foldLine.opacity=n===`flat`?.34:.14,s.foldLineMountain.opacity=n===`flat`?.48:.22;let l=n===`flat`?O:t?E:D;t?(this.setBackdropHex(n===`flat`?T:C),s.setColorSchemes(p(e.outsideColor,e.topology===`village`),Math.max(4.5,(e.H+22)*g)),s.inside.color.set(n===`flat`?e.outsideColor:`#fbfaf7`),s.edge.color.set(`#fbfaf7`),i.color.set(`#fffdf8`),i.groundColor.set(`#e0ddd6`),i.intensity=1.5,a.color.set(`#fffdf9`),a.intensity=1.18,o.color.set(`#f8f7f2`),o.intensity=.24,c.uExposure.value=1.02):(this.setBackdropHex(n===`flat`?w:C),s.setOutsideColor(n===`flat`?`#fdfcf8`:`#f5f4f0`),s.inside.color.set(n===`flat`?`#fdfcf8`:`#fbfaf7`),s.edge.color.set(`#f8f7f3`),i.color.set(`#fffef9`),i.groundColor.set(`#dfd9ce`),i.intensity=n===`flat`?1.65:1.78,a.color.set(`#fffdf6`),a.intensity=n===`flat`?1.85:2.05,o.color.set(`#f5f4f0`),o.intensity=.28,c.uExposure.value=1.08);let u=Math.max(12,r),d=Math.max(26,u*1.75);a.position.copy(l).multiplyScalar(d),a.shadow.camera.left=-u,a.shadow.camera.right=u,a.shadow.camera.top=u,a.shadow.camera.bottom=-u,a.shadow.camera.near=Math.max(2,d-u*2.2),a.shadow.camera.far=d+u*2.6,a.shadow.normalBias=u/14*.016,a.shadow.camera.updateProjectionMatrix()}frameCamera(t,n){let r=this.camera,i=Math.tan(e.degToRad(r.fov*.5));if(n===`flat`){let{minX:e,maxX:n,minY:a,maxY:o}=t.flatBounds,s=(e+n)*.5*g,c=-(a+o)*.5*g,l=Math.max(n-e,o-a)*.5*g,u=.22,d=1.18,f=Math.max(18,l/(.68*i)*1.16);return r.position.set(s+f*Math.cos(d)*Math.sin(u),f*Math.sin(d),c+f*Math.cos(d)*Math.cos(u)),r.lookAt(s,0,c),Math.max(14,l*1.45)}let a=t.foldedHeightMm*g,o=t.foldedRadiusMm*g,s=t.spec.topology===`village`,c=t.spec.topology===`setback`||t.spec.topology===`oct`||t.spec.roofType===`spire`,l=s?.58:.52,u=s?.64:c?.44:.5,d=a/(1.28*i),f=o/((s?.74:.62)*i),p=Math.max(18,d,f)*1.02,m=s?a*.24:a*.42;return r.position.set(p*Math.cos(u)*Math.sin(l),m+p*Math.sin(u),p*Math.cos(u)*Math.cos(l)),r.lookAt(0,m,0),Math.max(14,o+a*.95)}getCached(e){let t=this.cache.get(e);return t?(this.cache.delete(e),this.cache.set(e,t),t):null}renderToCanvas(e,t,n,r,i,a=`random`,o=.35){let s=this.getCached(e);if(s){this.blit(s,n);return}this.ensureInit();let c=this.renderer,l=this.scene,u=this.camera,d=this.materials,f=this.hdrTarget,p=this.readbackTarget,m=this.pixelBuf,h=this.scratchCanvas,g=this.scratchCtx,_=this.scratchImageData,b=v(t),x=y(b,d,!1);x.setWindowOpen(a,o);let C=+(i===`3d`);for(let e of x.panelIds)x.updatePanelVisual(e,C,0,!1);x.setFoldLinesVisible(i===`flat`),x.setPaperRelief(1,i===`flat`),d.setProjection(null);let w=this.frameCamera(b,i);this.configureLighting(t,r,i,w);let T=c.getRenderTarget(),E=c.toneMapping,D=c.autoClear;c.getClearColor(this.savedClearColor);let O=c.getClearAlpha();l.add(x.root),c.autoClear=!0,c.toneMapping=0,c.setClearColor(this.tmpBackdropColor.setHex(0),0),c.setRenderTarget(f),c.render(l,u),c.setRenderTarget(p),c.render(this.blitScene,this.blitCamera),c.readRenderTargetPixels(p,0,0,240,240,m),c.setRenderTarget(T),c.toneMapping=E,c.autoClear=D,c.setClearColor(this.savedClearColor,O),l.remove(x.root),x.dispose(),_.data.set(m),g.putImageData(_,0,0);let k=document.createElement(`canvas`);k.width=240,k.height=240;let A=k.getContext(`2d`);if(A){if(A.drawImage(h,0,0,240,240),this.cache.size>=S){let e=this.cache.keys().next().value;e!==void 0&&this.cache.delete(e)}this.cache.set(e,k)}this.blit(h,n)}blit(e,t){(t.width!==240||t.height!==240)&&(t.width=240,t.height=240);let n=t.getContext(`2d`);n&&(n.clearRect(0,0,t.width,t.height),n.drawImage(e,0,0,t.width,t.height))}dispose(){this.cache.clear(),this.flatMatPlane&&=(this.flatMatPlane.geometry.dispose(),this.flatMatPlane.material.dispose(),null),this.blitMesh&&=(this.blitMesh.geometry.dispose(),this.blitMesh.material.dispose(),null),this.hdrTarget?.dispose(),this.hdrTarget=null,this.readbackTarget?.dispose(),this.readbackTarget=null,this.materials?.dispose(),this.materials=null,this.scene=null,this.camera=null,this.blitScene=null,this.blitCamera=null,this.pixelBuf=null,this.scratchCanvas=null,this.scratchCtx=null,this.scratchImageData=null}};export{k as CatalogThumbRenderer};