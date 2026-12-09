import * as THREE from 'three';

export async function loadVolume({file, shape, extent}) {
  const response = await fetch(file);
  if (!response.ok) throw new Error('体积预览下载失败 '+response.status);
  const stream=response.body.pipeThrough(new DecompressionStream('gzip'));
  const bytes=new Uint8Array(await new Response(stream).arrayBuffer());
  if(bytes.length!==shape[0]*shape[1]*shape[2])throw new Error('体积预览长度异常');
  const density=new THREE.Data3DTexture(bytes,...shape);
  density.format=THREE.RedFormat;density.type=THREE.UnsignedByteType;
  density.minFilter=density.magFilter=THREE.LinearFilter;density.unpackAlignment=1;density.needsUpdate=true;
  const scale=extent.map(n=>n/Math.max(...extent));
  const material=new THREE.ShaderMaterial({
    glslVersion:THREE.GLSL3, transparent:true,depthWrite:false,side:THREE.FrontSide,
    uniforms:{density:{value:density},ray:{value:new THREE.Vector3()}},
    vertexShader:`out vec3 point;void main(){point=position+.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`precision highp sampler3D;
      uniform sampler3D density;uniform vec3 ray;in vec3 point;out vec4 cloudColor;
      float sampleField(vec3 p){float d=texture(density,clamp(p,0.,1.)).r;return d*d;}
      void main(){vec3 d=normalize(ray);vec3 p=point+d*.001;
        float transmission=1.;vec3 sum=vec3(0.);
        for(int i=0;i<168;i++){if(any(lessThan(p,vec3(0.)))||any(greaterThan(p,vec3(1.)))||transmission<.015)break;
          float rho=sampleField(p);if(rho>.002){vec3 sun=vec3(-.36,.74,.32);
            float shade=exp(-2.6*(sampleField(p+sun*.04)+sampleField(p+sun*.12)+sampleField(p+sun*.22)));
            vec3 lit=mix(vec3(.47,.56,.66),vec3(1.,.98,.91),shade);
            float a=1.-exp(-rho*.18);sum+=transmission*a*lit;transmission*=1.-a;}
          p+=d*.011;}
        float opacity=1.-transmission;if(opacity<.008)discard;
        cloudColor=vec4(sum/max(opacity,.001),opacity);
      }`
  });
  const model=new THREE.Mesh(new THREE.BoxGeometry(),material);
  model.scale.fromArray(scale);model.castShadow=false;
  model.onBeforeRender=(_r,_s,c)=>{c.getWorldDirection(material.uniforms.ray.value).divide(model.scale).normalize();};
  material.addEventListener('dispose',()=>density.dispose());
  return model;
}
