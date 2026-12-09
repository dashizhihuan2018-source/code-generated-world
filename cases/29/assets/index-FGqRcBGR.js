const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./debug-DdCmt_pz.js","./music-DE5Zbq2A.js"])))=>i.map(i=>d[i]);
import{$ as e,$t as t,A as n,An as r,B as i,Bn as a,C as o,Cn as s,D as c,Dn as l,E as u,En as d,F as f,Fn as p,G as m,H as h,I as g,In as _,J as v,Jt as y,K as b,L as x,Ln as S,M as C,Mn as w,N as T,Nn as E,O as ee,On as te,P as ne,Pn as D,Q as re,Qt as O,R as ie,Rn as ae,S as oe,Sn as se,T as ce,Tn as le,V as k,W as ue,X as A,Xt as de,Y as fe,Yt as pe,Z as j,Zt as me,_ as he,_n as ge,_t as _e,a as ve,an as ye,at as be,b as xe,bn as Se,c as Ce,ct as we,d as Te,dn as Ee,et as De,f as Oe,fn as ke,ft as Ae,g as je,gt as Me,hn as Ne,in as Pe,it as Fe,j as Ie,jn as Le,k as Re,kn as ze,ln as Be,lt as Ve,m as He,mn as Ue,n as We,nt as Ge,on as Ke,ot as qe,p as M,pn as Je,q as Ye,qt as Xe,r as N,rt as Ze,s as P,sn as F,st as Qe,tt as $e,u as et,un as tt,ut as nt,v as rt,w as it,wn as I,x as at,xn as ot,y as st,yn as ct,z as lt,zn as ut}from"./music-DE5Zbq2A.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function dt(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ft(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var L={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},R={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new j},alphaMap:{value:null},alphaMapTransform:{value:new j},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new j}},envmap:{envMap:{value:null},envMapRotation:{value:new j},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new j}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new j}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new j},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new j},normalScale:{value:new s(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new j},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new j}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new j}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new j}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new j},alphaTest:{value:0},uvTransform:{value:new j}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new s(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new j},alphaMap:{value:null},alphaMapTransform:{value:new j},alphaTest:{value:0}}},pt={basic:{uniforms:S([R.common,R.specularmap,R.envmap,R.aomap,R.lightmap,R.fog]),vertexShader:L.meshbasic_vert,fragmentShader:L.meshbasic_frag},lambert:{uniforms:S([R.common,R.specularmap,R.envmap,R.aomap,R.lightmap,R.emissivemap,R.bumpmap,R.normalmap,R.displacementmap,R.fog,R.lights,{emissive:{value:new st(0)},envMapIntensity:{value:1}}]),vertexShader:L.meshlambert_vert,fragmentShader:L.meshlambert_frag},phong:{uniforms:S([R.common,R.specularmap,R.envmap,R.aomap,R.lightmap,R.emissivemap,R.bumpmap,R.normalmap,R.displacementmap,R.fog,R.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:L.meshphong_vert,fragmentShader:L.meshphong_frag},standard:{uniforms:S([R.common,R.envmap,R.aomap,R.lightmap,R.emissivemap,R.bumpmap,R.normalmap,R.displacementmap,R.roughnessmap,R.metalnessmap,R.fog,R.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:L.meshphysical_vert,fragmentShader:L.meshphysical_frag},toon:{uniforms:S([R.common,R.aomap,R.lightmap,R.emissivemap,R.bumpmap,R.normalmap,R.displacementmap,R.gradientmap,R.fog,R.lights,{emissive:{value:new st(0)}}]),vertexShader:L.meshtoon_vert,fragmentShader:L.meshtoon_frag},matcap:{uniforms:S([R.common,R.bumpmap,R.normalmap,R.displacementmap,R.fog,{matcap:{value:null}}]),vertexShader:L.meshmatcap_vert,fragmentShader:L.meshmatcap_frag},points:{uniforms:S([R.points,R.fog]),vertexShader:L.points_vert,fragmentShader:L.points_frag},dashed:{uniforms:S([R.common,R.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:L.linedashed_vert,fragmentShader:L.linedashed_frag},depth:{uniforms:S([R.common,R.displacementmap]),vertexShader:L.depth_vert,fragmentShader:L.depth_frag},normal:{uniforms:S([R.common,R.bumpmap,R.normalmap,R.displacementmap,{opacity:{value:1}}]),vertexShader:L.meshnormal_vert,fragmentShader:L.meshnormal_frag},sprite:{uniforms:S([R.sprite,R.fog]),vertexShader:L.sprite_vert,fragmentShader:L.sprite_frag},background:{uniforms:{uvTransform:{value:new j},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:L.background_vert,fragmentShader:L.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new j}},vertexShader:L.backgroundCube_vert,fragmentShader:L.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:L.cube_vert,fragmentShader:L.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:L.equirect_vert,fragmentShader:L.equirect_frag},distance:{uniforms:S([R.common,R.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:L.distance_vert,fragmentShader:L.distance_frag},shadow:{uniforms:S([R.lights,R.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:L.shadow_vert,fragmentShader:L.shadow_frag}};pt.physical={uniforms:S([pt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new j},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new j},clearcoatNormalScale:{value:new s(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new j},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new j},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new j},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new j},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new j},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new j},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new j},transmissionSamplerSize:{value:new s},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new j},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new j},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new j},anisotropyVector:{value:new s},anisotropyMap:{value:null},anisotropyMapTransform:{value:new j}}]),vertexShader:L.meshphysical_vert,fragmentShader:L.meshphysical_frag};var mt={r:0,b:0,g:0},ht=new re,gt=new j;gt.set(-1,0,0,0,1,0,0,0,1);function _t(t,n,r,i,a,o){let s=new st(0),c=a===!0?0:1,l,u,d=null,f=0,m=null;function h(e){let t=e.isScene===!0?e.background:null;if(t&&t.isTexture){let r=e.backgroundBlurriness>0;t=n.get(t,r)}return t}function g(e){let n=!1,i=h(e);i===null?v(s,c):i&&i.isColor&&(v(i,1),n=!0);let a=t.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(t.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function _(n,r){let a=h(r);a&&a.isCubeTexture?(u===void 0&&(u=new e(new Oe(1,1,1),new F({name:`BackgroundCubeMaterial`,uniforms:ze(pt.backgroundCube.uniforms),vertexShader:pt.backgroundCube.vertexShader,fragmentShader:pt.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=a,u.material.uniforms.backgroundBlurriness.value=r.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=r.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ht.makeRotationFromEuler(r.backgroundRotation)).transpose(),a.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(gt),u.material.toneMapped=xe.getTransfer(a.colorSpace)!==ye,(d!==a||f!==a.version||m!==t.toneMapping)&&(u.material.needsUpdate=!0,d=a,f=a.version,m=t.toneMapping),u.layers.enableAll(),n.unshift(u,u.geometry,u.material,0,0,null)):a&&a.isTexture&&(l===void 0&&(l=new e(new Ve(2,2),new F({name:`BackgroundMaterial`,uniforms:ze(pt.background.uniforms),vertexShader:pt.background.vertexShader,fragmentShader:pt.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=a,l.material.uniforms.backgroundIntensity.value=r.backgroundIntensity,l.material.toneMapped=xe.getTransfer(a.colorSpace)!==ye,a.matrixAutoUpdate===!0&&a.updateMatrix(),l.material.uniforms.uvTransform.value.copy(a.matrix),(d!==a||f!==a.version||m!==t.toneMapping)&&(l.material.needsUpdate=!0,d=a,f=a.version,m=t.toneMapping),l.layers.enableAll(),n.unshift(l,l.geometry,l.material,0,0,null))}function v(e,n){e.getRGB(mt,p(t)),r.buffers.color.setClear(mt.r,mt.g,mt.b,n,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,v(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,v(s,c)},render:g,addToRenderList:_,dispose:y}}function vt(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function yt(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function bt(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(ut(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&ut(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&ut(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function xt(e){let t=this,n=null,r=0,i=!1,a=!1,o=new we,s=new j,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var St=class extends l{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new o(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Oe(5,5,5),a=new F({name:`CubemapFromEquirect`,uniforms:ze(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=n;let o=new e(i,a),s=n.minFilter;return n.minFilter===1008&&(n.minFilter=m),new at(1,10,this).update(t,o),n.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Ct=256,wt=3,Tt=20,Et=256,Dt=16,Ot=3,kt=new I,At=new st,jt=class t{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new at(1,10,null),this._boxMesh=new e(new Oe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=kt}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(At));let h=new at(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rt(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lt(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ct,E(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Ct:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Mt(e,!1,!1),n=Math.log2(e)-wt;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Mt(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rt()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lt()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Pt(),this._integrationMaterial=Ft());let n=this._cubeSize,r=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Dt);for(let o=0;o<=r;o++){let s=t.lodToRoughness(o,r);if(o>r-Ot)a.roughness.value=s,this._renderCube(e,o,this._integrationMaterial);else{let t=s>0?Math.log2(n)+.5*Math.log2(6/(Et*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=t,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=It());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Mt(e,t,n){return new St(e,{minFilter:b,generateMipmaps:t,type:i,colorSpace:v,depthBuffer:n})}function Nt(e,t,n){return new F({name:e,uniforms:t,vertexShader:L.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Pt(){return Nt(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Et}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ft(){return Nt(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Dt}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function It(){return Nt(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Tt}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Lt(){return Nt(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Rt(){return Nt(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function zt(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new St(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new jt(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new jt(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Bt(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&a(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Vt(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Je:ke)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Ht(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Ut(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:w(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Wt(e,t,n){let r=new WeakMap,i=new le;function a(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u===void 0?0:u.length,p=r.get(o);if(p===void 0||p.count!==d){p!==void 0&&p.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,c=o.morphAttributes.position||[],l=o.morphAttributes.normal||[],u=o.morphAttributes.color||[],m=0;e===!0&&(m=1),n===!0&&(m=2),a===!0&&(m=3);let h=o.attributes.position.count*m,g=1;h>t.maxTextureSize&&(g=Math.ceil(h/t.maxTextureSize),h=t.maxTextureSize);let _=new Float32Array(h*g*4*d),v=new ce(_,h,g,d);v.type=f,v.needsUpdate=!0;let y=m*4;for(let t=0;t<d;t++){let r=c[t],o=l[t],s=u[t],d=h*g*4*t;for(let t=0;t<r.count;t++){let c=t*y;e===!0&&(i.fromBufferAttribute(r,t),_[d+c+0]=i.x,_[d+c+1]=i.y,_[d+c+2]=i.z,_[d+c+3]=0),n===!0&&(i.fromBufferAttribute(o,t),_[d+c+4]=i.x,_[d+c+5]=i.y,_[d+c+6]=i.z,_[d+c+7]=0),a===!0&&(i.fromBufferAttribute(s,t),_[d+c+8]=i.x,_[d+c+9]=i.y,_[d+c+10]=i.z,_[d+c+11]=s.itemSize===4?i.w:1)}}p={count:d,texture:v,size:new s(h,g)},r.set(o,p);function b(){v.dispose(),r.delete(o),o.removeEventListener(`dispose`,b)}o.addEventListener(`dispose`,b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<l.length;e++)t+=l[e];let n=o.morphTargetsRelative?1:1-t;c.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),c.getUniforms().setValue(e,`morphTargetInfluences`,l)}c.getUniforms().setValue(e,`morphTargetsTexture`,p.texture,n),c.getUniforms().setValue(e,`morphTargetsTextureSize`,p.size)}return{update:a}}function Gt(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Kt={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function qt(t,r,a,o,s,c){let u=new l(r,a,{type:t,depthBuffer:s,stencilBuffer:c,samples:o?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),d=null,f=null,p=null,m=new He;m.setAttribute(`position`,new ne([-1,3,0,-1,-1,0,3,-1,0],3)),m.setAttribute(`uv`,new ne([0,2,0,0,2,0],2));let h=new pe({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),g=new e(m,h),_=new qe(-1,1,1,-1,0,1),v=null,y=null,b=!1,x,S=null,C=[],w=!1;this.setSize=function(e,t){u.setSize(e,t),d!==null&&d.setSize(e,t),f!==null&&f.setSize(e,t);for(let n=0;n<C.length;n++){let r=C[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){C=e,w=C.length>0&&C[0].isRenderPass===!0;let t=u.width,r=u.height;C.length>0&&d===null&&(d=new l(t,r,{type:i,depthBuffer:!1,stencilBuffer:!1}),f=new l(t,r,{type:i,depthBuffer:!1,stencilBuffer:!1}));let a=s===!0&&C.some(e=>e.needsDepthTexture===!0);a!==(u.depthTexture!==null)&&(a===!0&&p===null&&(p=new n(t,r),c===!0&&(p.format=Re,p.type=ge)),u.dispose(),u.depthTexture=a?p:null,u.resolveDepthBuffer=a,u.storeMultisampledDepthBuffer=a);for(let e=0;e<C.length;e++){let n=C[e];n.setSize&&n.setSize(t,r),a&&n.needsDepthTexture===!0&&n.setDepthTexture&&n.setDepthTexture(p)}},this.begin=function(e,t){if(b||e.toneMapping===0&&C.length===0)return!1;if(S=t,t!==null){let e=t.width,n=t.height;(u.width!==e||u.height!==n)&&this.setSize(e,n)}return w===!1&&e.setRenderTarget(u),x=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return w},this.end=function(e,t){e.toneMapping=x,b=!0;let n=u,r=d;for(let i=0;i<C.length;i++){let a=C[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===d?f:d))}if(v!==e.outputColorSpace||y!==e.toneMapping){v=e.outputColorSpace,y=e.toneMapping,h.defines={},xe.getTransfer(v)===`srgb`&&(h.defines.SRGB_TRANSFER=``);let t=Kt[y];t&&(h.defines[t]=``),h.needsUpdate=!0}h.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(S),e.render(g,_),S=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){u.dispose(),d!==null&&d.dispose(),f!==null&&f.dispose(),m.dispose(),h.dispose()}}var Jt=new tt,Yt=new n(1,1),Xt=new oe(1),Zt=new ce,Qt=new it,$t=new o,en=[],tn=[],nn=new Float32Array(16),rn=new Float32Array(9),an=new Float32Array(4);function on(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=en[i];if(a===void 0&&(a=new Float32Array(i),en[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function sn(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function cn(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ln(e,t){let n=tn[t];n===void 0&&(n=new Int32Array(t),tn[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function un(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function dn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sn(n,t))return;e.uniform2fv(this.addr,t),cn(n,t)}}function fn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(sn(n,t))return;e.uniform3fv(this.addr,t),cn(n,t)}}function pn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sn(n,t))return;e.uniform4fv(this.addr,t),cn(n,t)}}function mn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(sn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),cn(n,t)}else{if(sn(n,r))return;an.set(r),e.uniformMatrix2fv(this.addr,!1,an),cn(n,r)}}function hn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(sn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),cn(n,t)}else{if(sn(n,r))return;rn.set(r),e.uniformMatrix3fv(this.addr,!1,rn),cn(n,r)}}function gn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(sn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),cn(n,t)}else{if(sn(n,r))return;nn.set(r),e.uniformMatrix4fv(this.addr,!1,nn),cn(n,r)}}function _n(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function vn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sn(n,t))return;e.uniform2iv(this.addr,t),cn(n,t)}}function yn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(sn(n,t))return;e.uniform3iv(this.addr,t),cn(n,t)}}function bn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sn(n,t))return;e.uniform4iv(this.addr,t),cn(n,t)}}function xn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Sn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sn(n,t))return;e.uniform2uiv(this.addr,t),cn(n,t)}}function Cn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(sn(n,t))return;e.uniform3uiv(this.addr,t),cn(n,t)}}function wn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sn(n,t))return;e.uniform4uiv(this.addr,t),cn(n,t)}}function Tn(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function En(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Tn(Yt):Jt,n.setTexture2D(t||a,i)}function Dn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Qt,i)}function On(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Tn(Xt):$t,n.setTextureCube(t||a,i)}function kn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Zt,i)}function An(e){switch(e){case 5126:return un;case 35664:return dn;case 35665:return fn;case 35666:return pn;case 35674:return mn;case 35675:return hn;case 35676:return gn;case 5124:case 35670:return _n;case 35667:case 35671:return vn;case 35668:case 35672:return yn;case 35669:case 35673:return bn;case 5125:return xn;case 36294:return Sn;case 36295:return Cn;case 36296:return wn;case 35678:case 36198:case 36298:case 36306:case 35682:return En;case 35679:case 36299:case 36307:return Dn;case 35680:case 36300:case 36308:case 36293:return On;case 36289:case 36303:case 36311:case 36292:return kn}}function jn(e,t){e.uniform1fv(this.addr,t)}function Mn(e,t){let n=on(t,this.size,2);e.uniform2fv(this.addr,n)}function Nn(e,t){let n=on(t,this.size,3);e.uniform3fv(this.addr,n)}function Pn(e,t){let n=on(t,this.size,4);e.uniform4fv(this.addr,n)}function Fn(e,t){let n=on(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function In(e,t){let n=on(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Ln(e,t){let n=on(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Rn(e,t){e.uniform1iv(this.addr,t)}function zn(e,t){e.uniform2iv(this.addr,t)}function Bn(e,t){e.uniform3iv(this.addr,t)}function Vn(e,t){e.uniform4iv(this.addr,t)}function Hn(e,t){e.uniform1uiv(this.addr,t)}function Un(e,t){e.uniform2uiv(this.addr,t)}function Wn(e,t){e.uniform3uiv(this.addr,t)}function Gn(e,t){e.uniform4uiv(this.addr,t)}function Kn(e,t,n){let r=this.cache,i=t.length,a=ln(n,i);sn(r,a)||(e.uniform1iv(this.addr,a),cn(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Tn(Yt):Jt;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function qn(e,t,n){let r=this.cache,i=t.length,a=ln(n,i);sn(r,a)||(e.uniform1iv(this.addr,a),cn(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Qt,a[e])}function Jn(e,t,n){let r=this.cache,i=t.length,a=ln(n,i);sn(r,a)||(e.uniform1iv(this.addr,a),cn(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Tn(Xt):$t;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Yn(e,t,n){let r=this.cache,i=t.length,a=ln(n,i);sn(r,a)||(e.uniform1iv(this.addr,a),cn(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Zt,a[e])}function Xn(e){switch(e){case 5126:return jn;case 35664:return Mn;case 35665:return Nn;case 35666:return Pn;case 35674:return Fn;case 35675:return In;case 35676:return Ln;case 5124:case 35670:return Rn;case 35667:case 35671:return zn;case 35668:case 35672:return Bn;case 35669:case 35673:return Vn;case 5125:return Hn;case 36294:return Un;case 36295:return Wn;case 36296:return Gn;case 35678:case 36198:case 36298:case 36306:case 35682:return Kn;case 35679:case 36299:case 36307:return qn;case 35680:case 36300:case 36308:case 36293:return Jn;case 36289:case 36303:case 36311:case 36292:return Yn}}var Zn=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=An(t.type)}},Qn=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xn(t.type)}},$n=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},er=/(\w+)(\])?(\[|\.)?/g;function tr(e,t){e.seq.push(t),e.map[t.id]=t}function nr(e,t,n){let r=e.name,i=r.length;for(er.lastIndex=0;;){let a=er.exec(r),o=er.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){tr(n,l===void 0?new Zn(s,e,t):new Qn(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new $n(s),tr(n,e)),n=e}}}var rr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);nr(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ir(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ar=37297,or=0;function sr(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var cr=new j;function lr(e){xe._getMatrix(cr,xe.workingColorSpace,e);let t=`mat3( ${cr.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(e)){case fe:return[t,`LinearTransferOETF`];case ye:return[t,`sRGBTransferOETF`];default:return ut(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function ur(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+sr(e.getShaderSource(t),r)}return i}function dr(e,t){let n=lr(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var fr={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function pr(e,t){let n=fr[t];return n===void 0?(ut(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var mr=new I;function hr(){return xe.getLuminanceCoefficients(mr),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${mr.x.toFixed(4)}, ${mr.y.toFixed(4)}, ${mr.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function gr(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(yr).join(`
`)}function _r(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function vr(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function yr(e){return e!==``}function br(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function xr(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Sr=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cr(e){return e.replace(Sr,wr)}function wr(e,t){let n=L[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Cr(n)}var Tr=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Er(e){return e.replace(Tr,Dr)}function Dr(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Or(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var kr={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Ar(e){return kr[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var jr={302:`ENVMAP_MODE_REFRACTION`};function Mr(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:jr[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Nr={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Pr(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Nr[e.combine]||`ENVMAP_BLENDING_NONE`}function Fr(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Ar(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Mr(n),d=Pr(n),f=gr(n),p=_r(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(yr).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(yr).join(`
`),g.length>0&&(g+=`
`)):(h=[Or(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(yr).join(`
`),g=[Or(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:L.tonemapping_pars_fragment,n.toneMapping===0?``:pr(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,L.colorspace_pars_fragment,dr(`linearToOutputTexel`,n.outputColorSpace),hr(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(yr).join(`
`)),o=Cr(o),o=br(o,n),o=xr(o,n),s=Cr(s),s=br(s,n),s=xr(s,n),o=Er(o),s=Er(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=ir(i,i.VERTEX_SHADER,v),x=ir(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=ur(i,b,`vertex`),n=ur(i,x,`fragment`);w(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):ut(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new rr(i,m),T=vr(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(m,ar)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=or++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Ir=0,Lr=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Rr(e),t.set(e,n)),n}},Rr=class{constructor(e){this.id=Ir++,this.code=e,this.usedTimes=0}};function zr(e){return e===1030||e===37490||e===36285}function Br(e,t,n,r,i,a){let o=new ue,s=new Lr,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&ut(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,ee,te,ne;if(x){let e=pt[x];E=e.vertexShader,ee=e.fragmentShader}else{E=i.vertexShader,ee=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),te=e.id,ne=t.id}let D=e.getRenderTarget(),re=e.state.buffers.depth.getReversed(),O=m.isInstancedMesh===!0,ie=m.isBatchedMesh===!0,ae=!!i.map,oe=!!i.matcap,se=!!b,ce=se&&b.isPMREMTexture===!0,le=!!i.aoMap,k=!!i.lightMap,ue=!!i.bumpMap&&i.wireframe===!1,A=!!i.normalMap,de=!!i.displacementMap,fe=!!i.emissiveMap,pe=!!i.metalnessMap,j=!!i.roughnessMap,me=i.anisotropy>0,he=i.clearcoat>0,ge=i.diffuseRoughness>0,_e=i.dispersion>0,ve=i.retroreflectivity>0,ye=i.iridescence>0,be=i.sheen>0,Se=i.transmission>0,Ce=me&&!!i.anisotropyMap,we=he&&!!i.clearcoatMap,Te=he&&!!i.clearcoatNormalMap,Ee=he&&!!i.clearcoatRoughnessMap,De=ge&&!!i.diffuseRoughnessMap,Oe=ye&&!!i.iridescenceMap,ke=ye&&!!i.iridescenceThicknessMap,Ae=be&&!!i.sheenColorMap,je=be&&!!i.sheenRoughnessMap,Me=!!i.specularMap,Ne=!!i.specularColorMap,Pe=!!i.specularIntensityMap,Fe=Se&&!!i.transmissionMap,Ie=Se&&!!i.thicknessMap,Le=!!i.gradientMap,Re=!!i.alphaMap,ze=i.alphaTest>0,Be=!!i.alphaHash,Ve=!!i.extensions,He=0;i.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(He=e.toneMapping);let Ue=ce?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,We={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:ee,defines:i.defines,customVertexShaderID:te,customFragmentShaderID:ne,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:ie,batchingColor:ie&&m._colorsTexture!==null,instancing:O,instancingColor:O&&m.instanceColor!==null,instancingMorph:O&&m.morphTexture!==null,outputColorSpace:D===null?e.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ae,matcap:oe,envMap:se,envMapMode:se&&b.mapping,envMapPMREM:ce,envMapMaxLod:ce?Ue.length-1:null,envMapSize:ce?Ue[0].width:null,aoMap:le,lightMap:k,bumpMap:ue,normalMap:A,displacementMap:de,emissiveMap:fe,normalMapObjectSpace:A&&i.normalMapType===1,normalMapTangentSpace:A&&i.normalMapType===0,packedNormalMap:A&&i.normalMapType===0&&zr(i.normalMap.format),metalnessMap:pe,roughnessMap:j,anisotropy:me,anisotropyMap:Ce,clearcoat:he,clearcoatMap:we,clearcoatNormalMap:Te,clearcoatRoughnessMap:Ee,diffuseRoughness:ge,diffuseRoughnessMap:De,dispersion:_e,retroreflection:ve,iridescence:ye,iridescenceMap:Oe,iridescenceThicknessMap:ke,sheen:be,sheenColorMap:Ae,sheenRoughnessMap:je,specularMap:Me,specularColorMap:Ne,specularIntensityMap:Pe,transmission:Se,transmissionMap:Fe,thicknessMap:Ie,gradientMap:Le,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Re,alphaTest:ze,alphaHash:Be,combine:i.combine,mapUv:ae&&p(i.map.channel),aoMapUv:le&&p(i.aoMap.channel),lightMapUv:k&&p(i.lightMap.channel),bumpMapUv:ue&&p(i.bumpMap.channel),normalMapUv:A&&p(i.normalMap.channel),displacementMapUv:de&&p(i.displacementMap.channel),emissiveMapUv:fe&&p(i.emissiveMap.channel),metalnessMapUv:pe&&p(i.metalnessMap.channel),roughnessMapUv:j&&p(i.roughnessMap.channel),anisotropyMapUv:Ce&&p(i.anisotropyMap.channel),clearcoatMapUv:we&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Te&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:De&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Oe&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:je&&p(i.sheenRoughnessMap.channel),specularMapUv:Me&&p(i.specularMap.channel),specularColorMapUv:Ne&&p(i.specularColorMap.channel),specularIntensityMapUv:Pe&&p(i.specularIntensityMap.channel),transmissionMapUv:Fe&&p(i.transmissionMap.channel),thicknessMapUv:Ie&&p(i.thicknessMap.channel),alphaMapUv:Re&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(A||me),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(ae||Re),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&A===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:re,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:He,decodeVideoTexture:ae&&i.map.isVideoTexture===!0&&xe.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:fe&&i.emissiveMap.isVideoTexture===!0&&xe.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ve&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ve&&i.extensions.multiDraw===!0||ie)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return We.vertexUv1s=c.has(1),We.vertexUv2s=c.has(2),We.vertexUv3s=c.has(3),c.clear(),We}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=pt[t];n=Ue.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Fr(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Vr(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Hr(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ur(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Wr(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Hr),r.length>1&&r.sort(t||Ur),i.length>1&&i.sort(t||Ur)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Gr(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Wr,e.set(t,[i])):n>=r.length?(i=new Wr,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Kr(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new I,color:new st};break;case`SpotLight`:n={position:new I,direction:new I,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new I,color:new st,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new I,skyColor:new st,groundColor:new st};break;case`RectAreaLight`:n={color:new st,position:new I,halfWidth:new I,halfHeight:new I}}return e[t.id]=n,n}}}function qr(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new s};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new s};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new s,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Jr=0;function Yr(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Xr(e){let t=new Kr,n=qr(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new I);let i=new I,a=new re,o=new re;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Yr);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=R.LTC_FLOAT_1,r.rectAreaLTC2=R.LTC_FLOAT_2):(r.rectAreaLTC1=R.LTC_HALF_1,r.rectAreaLTC2=R.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Jr++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Zr(e){let t=new Xr(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Qr(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Zr(e),t.set(n,[a])):r>=i.length?(a=new Zr(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var $r=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ei=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ti=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],ni=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],ri=new re,ii=new I,ai=new I;function oi(t,r,a){let o=new g,c=new s,u=new s,d=new le,p=new De,h=new $e,_={},v=a.maxTextureSize,y={0:1,1:0,2:2},b=new F({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new s},radius:{value:4}},vertexShader:$r,fragmentShader:ei}),x=b.clone();x.defines.HORIZONTAL_PASS=1;let S=new He;S.setAttribute(`position`,new M(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let C=new e(S,b),w=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let T=this.type;this.render=function(e,r,a){if(w.enabled===!1||w.autoUpdate===!1&&w.needsUpdate===!1||e.length===0)return;this.type===2&&(ut(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let s=t.getRenderTarget(),p=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),g=t.state;g.setBlending(0),g.buffers.depth.getReversed()===!0?g.buffers.color.setClear(0,0,0,0):g.buffers.color.setClear(1,1,1,1),g.buffers.depth.setTest(!0),g.setScissorTest(!1);let _=T!==this.type;_&&r.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let s=0,p=e.length;s<p;s++){let p=e[s],h=p.shadow;if(h===void 0){ut(`WebGLShadowMap:`,p,`has no shadow.`);continue}if(h.autoUpdate===!1&&h.needsUpdate===!1)continue;c.copy(h.mapSize);let y=h.getFrameExtents();c.multiply(y),u.copy(h.mapSize),(c.x>v||c.y>v)&&(c.x>v&&(u.x=Math.floor(v/y.x),c.x=u.x*y.x,h.mapSize.x=u.x),c.y>v&&(u.y=Math.floor(v/y.y),c.y=u.y*y.y,h.mapSize.y=u.y));let b=t.state.buffers.depth.getReversed();if(h.camera._reversedDepth=b,h.map===null||_===!0){if(h.map!==null&&(h.map.depthTexture!==null&&(h.map.depthTexture.dispose(),h.map.depthTexture=null),h.map.dispose()),this.type===3){if(p.isPointLight){ut(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}h.map=new l(c.x,c.y,{format:Xe,type:i,minFilter:m,magFilter:m,generateMipmaps:!1}),h.map.texture.name=p.name+`.shadowMap`,h.map.depthTexture=new n(c.x,c.y,f),h.map.depthTexture.name=p.name+`.shadowMapDepth`,h.map.depthTexture.format=ee,h.map.depthTexture.compareFunction=null,h.map.depthTexture.minFilter=Ze,h.map.depthTexture.magFilter=Ze}else p.isPointLight?(h.map=new St(c.x),h.map.depthTexture=new oe(c.x,ct)):(h.map=new l(c.x,c.y),h.map.depthTexture=new n(c.x,c.y,ct)),h.map.depthTexture.name=p.name+`.shadowMap`,h.map.depthTexture.format=ee,this.type===1?(h.map.depthTexture.compareFunction=b?518:515,h.map.depthTexture.minFilter=m,h.map.depthTexture.magFilter=m):(h.map.depthTexture.compareFunction=null,h.map.depthTexture.minFilter=Ze,h.map.depthTexture.magFilter=Ze);h.camera.updateProjectionMatrix()}h.map.isWebGLCubeRenderTarget!==!0&&(h.map.width!==c.x||h.map.height!==c.y)&&h.map.setSize(c.x,c.y);let x=h.map.isWebGLCubeRenderTarget?6:h.getViewportCount();p.isPointLight!==!0&&h.updateMatrices(p,a);let S=h.camera.layers.mask&4294967294?h.camera.layers:a.layers;for(let e=0;e<x;e++){let n=h.getCamera(e);if(p.isPointLight){let t=h.camera,n=h.matrix,r=p.distance||t.far;r!==t.far&&(t.far=r,t.updateProjectionMatrix()),ii.setFromMatrixPosition(p.matrixWorld),t.position.copy(ii),ai.copy(t.position),ai.add(ti[e]),t.up.copy(ni[e]),t.lookAt(ai),t.updateMatrixWorld(),n.makeTranslation(-ii.x,-ii.y,-ii.z),ri.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),h._frustum.setFromProjectionMatrix(ri,t.coordinateSystem,t.reversedDepth)}if(h.map.isWebGLCubeRenderTarget)t.setRenderTarget(h.map,e),t.clear();else{e===0&&(t.setRenderTarget(h.map),t.clear());let n=h.getViewport(e);d.set(u.x*n.x,u.y*n.y,u.x*n.z,u.y*n.w),g.viewport(d)}o=h.getFrustum(e),ne(r,a,n,p,S,this.type)}h.isPointLightShadow!==!0&&this.type===3&&E(h,a),h.needsUpdate=!1}T=this.type,w.needsUpdate=!1,t.setRenderTarget(s,p,h)};function E(e,n){let a=r.update(C);b.defines.VSM_SAMPLES!==e.blurSamples&&(b.defines.VSM_SAMPLES=e.blurSamples,x.defines.VSM_SAMPLES=e.blurSamples,b.needsUpdate=!0,x.needsUpdate=!0),e.mapPass===null?e.mapPass=new l(c.x,c.y,{format:Xe,type:i}):(e.mapPass.width!==e.map.width||e.mapPass.height!==e.map.height)&&e.mapPass.setSize(e.map.width,e.map.height),b.uniforms.shadow_pass.value=e.map.depthTexture,b.uniforms.resolution.value.set(e.map.width,e.map.height),b.uniforms.radius.value=e.radius,t.setRenderTarget(e.mapPass),t.clear(),t.renderBufferDirect(n,null,a,b,C,null),x.uniforms.shadow_pass.value=e.mapPass.texture,x.uniforms.resolution.value.set(e.map.width,e.map.height),x.uniforms.radius.value=e.radius,t.setRenderTarget(e.map),t.clear(),t.renderBufferDirect(n,null,a,x,C,null)}function te(e,n,r,i){let a=null,o=r.isPointLight===!0?e.customDistanceMaterial:e.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?h:p,t.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=_[e];r===void 0&&(r={},_[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?y[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let e=t.properties.get(a);e.light=r}return a}function ne(e,n,i,a,s,c){if(e.visible===!1)return;if(e.layers.test(s)&&(e.isMesh||e.isLine||e.isPoints)&&(e.castShadow||e.receiveShadow&&c===3)&&(!e.frustumCulled||e.intersectsFrustum(o))){e.modelViewMatrix.multiplyMatrices(i.matrixWorldInverse,e.matrixWorld);let o=r.update(e),s=e.material;if(Array.isArray(s)){let r=o.groups;for(let l=0,u=r.length;l<u;l++){let u=r[l],d=s[u.materialIndex];if(d&&d.visible){let r=te(e,d,a,c);e.onBeforeShadow(t,e,n,i,o,r,u),t.renderBufferDirect(i,null,o,r,e,u),e.onAfterShadow(t,e,n,i,o,r,u)}}}else if(s.visible){let r=te(e,s,a,c);e.onBeforeShadow(t,e,n,i,o,r,null),t.renderBufferDirect(i,null,o,r,e,null),e.onAfterShadow(t,e,n,i,o,r,null)}}let l=e.children;for(let e=0,t=l.length;e<t;e++)ne(l[e],n,i,a,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in _){let n=_[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function si(e,n){function r(){let t=!1,n=new le,r=null,i=new le(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function i(){let r=!1,i=!1,a=null,o=null,s=null;return{setReversed:function(e){if(i!==e){let t=n.get(`EXT_clip_control`);e?t.clipControlEXT(t.LOWER_LEFT_EXT,t.ZERO_TO_ONE_EXT):t.clipControlEXT(t.LOWER_LEFT_EXT,t.NEGATIVE_ONE_TO_ONE_EXT),i=e;let r=s;s=null,this.setClear(r)}},getReversed:function(){return i},setTest:function(t){t?he(e.DEPTH_TEST):ge(e.DEPTH_TEST)},setMask:function(t){a!==t&&!r&&(e.depthMask(t),a=t)},setFunc:function(n){if(i&&(n=t[n]),o!==n){switch(n){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}o=n}},setLocked:function(e){r=e},setClear:function(t){s!==t&&(s=t,i&&(t=1-t),e.clearDepth(t))},reset:function(){r=!1,a=null,o=null,s=null,i=!1}}}function a(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?he(e.STENCIL_TEST):ge(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let o=new r,s=new i,c=new a,l={},u=new WeakMap,d={},f={},p={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,T=null,E=new st(0,0,0),ee=0,te=!1,ne=null,D=null,re=null,O=null,ie=null,ae=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),oe=!1,se=0,ce=e.getParameter(e.VERSION);ce.indexOf(`WebGL`)===-1?ce.indexOf(`OpenGL ES`)!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(ce)[1]),oe=se>=2):(se=parseFloat(/^WebGL (\d)/.exec(ce)[1]),oe=se>=1);let k=null,ue={},A=e.getParameter(e.SCISSOR_BOX),de=e.getParameter(e.VIEWPORT),fe=new le().fromArray(A),pe=new le().fromArray(de);function j(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let me={};me[e.TEXTURE_2D]=j(e.TEXTURE_2D,e.TEXTURE_2D,1),me[e.TEXTURE_CUBE_MAP]=j(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[e.TEXTURE_2D_ARRAY]=j(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),me[e.TEXTURE_3D]=j(e.TEXTURE_3D,e.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),c.setClear(0),he(e.DEPTH_TEST),s.setFunc(3),we(!1),Te(1),he(e.CULL_FACE),Se(0);function he(t){d[t]!==!0&&(e.enable(t),d[t]=!0)}function ge(t){d[t]!==!1&&(e.disable(t),d[t]=!1)}function _e(t,n){return p[t]!==n&&(e.bindFramebuffer(t,n),p[t]=n,t===e.DRAW_FRAMEBUFFER&&(p[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(p[e.DRAW_FRAMEBUFFER]=n),!0)}function ve(t,n){let r=h,i=!1;if(t){r=m.get(n),r===void 0&&(r=[],m.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ye(t){return g!==t&&(e.useProgram(t),g=t,!0)}let be={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};be[103]=e.MIN,be[104]=e.MAX;let xe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function Se(t,n,r,i,a,o,s,c,l,u){if(t===0)_===!0&&(ge(e.BLEND),_=!1);else if(_===!1&&(he(e.BLEND),_=!0),t!==5){if(t!==v||u!==te){if((y!==100||S!==100)&&(e.blendEquation(e.FUNC_ADD),y=100,S=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:w(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:w(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:w(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:w(`WebGLState: Invalid blending: `,t)}b=null,x=null,C=null,T=null,E.set(0,0,0),ee=0,v=t,te=u}}else a||=n,o||=r,s||=i,(n!==y||a!==S)&&(e.blendEquationSeparate(be[n],be[a]),y=n,S=a),(r!==b||i!==x||o!==C||s!==T)&&(e.blendFuncSeparate(xe[r],xe[i],xe[o],xe[s]),b=r,x=i,C=o,T=s),(c.equals(E)===!1||l!==ee)&&(e.blendColor(c.r,c.g,c.b,l),E.copy(c),ee=l),v=t,te=!1}function Ce(t,n){t.side===2?ge(e.CULL_FACE):he(e.CULL_FACE);let r=t.side===1;n&&(r=!r),we(r),t.blending===1&&t.transparent===!1?Se(0):Se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),s.setFunc(t.depthFunc),s.setTest(t.depthTest),s.setMask(t.depthWrite),o.setMask(t.colorWrite);let i=t.stencilWrite;c.setTest(i),i&&(c.setMask(t.stencilWriteMask),c.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),c.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),De(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?he(e.SAMPLE_ALPHA_TO_COVERAGE):ge(e.SAMPLE_ALPHA_TO_COVERAGE)}function we(t){ne!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),ne=t)}function Te(t){t===0?ge(e.CULL_FACE):(he(e.CULL_FACE),t!==D&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),D=t}function Ee(t){t!==re&&(oe&&e.lineWidth(t),re=t)}function De(t,n,r){t?(he(e.POLYGON_OFFSET_FILL),(O!==n||ie!==r)&&(O=n,ie=r,s.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ge(e.POLYGON_OFFSET_FILL)}function Oe(t){t?he(e.SCISSOR_TEST):ge(e.SCISSOR_TEST)}function ke(t){t===void 0&&(t=e.TEXTURE0+ae-1),k!==t&&(e.activeTexture(t),k=t)}function Ae(t,n,r){r===void 0&&(r=k===null?e.TEXTURE0+ae-1:k);let i=ue[r];i===void 0&&(i={type:void 0,texture:void 0},ue[r]=i),(i.type!==t||i.texture!==n)&&(k!==r&&(e.activeTexture(r),k=r),e.bindTexture(t,n||me[t]),i.type=t,i.texture=n)}function je(){let t=ue[k];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Me(){try{e.compressedTexImage2D(...arguments)}catch(e){w(`WebGLState:`,e)}}function Ne(){try{e.compressedTexImage3D(...arguments)}catch(e){w(`WebGLState:`,e)}}function Pe(){try{e.texSubImage2D(...arguments)}catch(e){w(`WebGLState:`,e)}}function Fe(){try{e.texSubImage3D(...arguments)}catch(e){w(`WebGLState:`,e)}}function Ie(){try{e.compressedTexSubImage2D(...arguments)}catch(e){w(`WebGLState:`,e)}}function Le(){try{e.compressedTexSubImage3D(...arguments)}catch(e){w(`WebGLState:`,e)}}function Re(){try{e.texStorage2D(...arguments)}catch(e){w(`WebGLState:`,e)}}function ze(){try{e.texStorage3D(...arguments)}catch(e){w(`WebGLState:`,e)}}function Be(){try{e.texImage2D(...arguments)}catch(e){w(`WebGLState:`,e)}}function Ve(){try{e.texImage3D(...arguments)}catch(e){w(`WebGLState:`,e)}}function He(t){return f[t]===void 0?e.getParameter(t):f[t]}function Ue(t,n){f[t]!==n&&(e.pixelStorei(t,n),f[t]=n)}function We(t){fe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),fe.copy(t))}function Ge(t){pe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),pe.copy(t))}function Ke(t,n){let r=u.get(n);r===void 0&&(r=new WeakMap,u.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function qe(t,n,r){let i=u.get(n).get(t);l[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),l[i]=r)}function M(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),d={},f={},k=null,ue={},p={},l={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,T=null,E=new st(0,0,0),ee=0,te=!1,ne=null,D=null,re=null,O=null,ie=null,fe.set(0,0,e.canvas.width,e.canvas.height),pe.set(0,0,e.canvas.width,e.canvas.height),o.reset(),s.reset(),c.reset()}return{buffers:{color:o,depth:s,stencil:c},enable:he,disable:ge,bindFramebuffer:_e,drawBuffers:ve,useProgram:ye,setBlending:Se,setMaterial:Ce,setFlipSided:we,setCullFace:Te,setLineWidth:Ee,setPolygonOffset:De,setScissorTest:Oe,activeTexture:ke,bindTexture:Ae,unbindTexture:je,compressedTexImage2D:Me,compressedTexImage3D:Ne,texImage2D:Be,texImage3D:Ve,pixelStorei:Ue,getParameter:He,updateUBOMapping:Ke,uniformBlockBinding:qe,texStorage2D:Re,texStorage3D:ze,texSubImage2D:Pe,texSubImage3D:Fe,compressedTexSubImage2D:Ie,compressedTexSubImage3D:Le,scissor:We,viewport:Ge,reset:M}}function ci(e,t,n,r,i,a,o){let c=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,l=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),u=new s,d=new WeakMap,f=new Set,p,h=new WeakMap,g=new Set,_=new FinalizationRegistry(e=>g.delete(e)),v=!1;try{v=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function y(e,t){return v?new OffscreenCanvas(e,t):Le(`canvas`)}function x(e,t,n){let r=1,i=M(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);p===void 0&&(p=y(n,a));let o=t?y(n,a):p;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),ut(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&ut(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function S(e){return e.generateMipmaps}function C(t){e.generateMipmap(t)}function T(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function E(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];ut(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||ut(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?fe:xe.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,ut(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function te(e,t){return S(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=new WeakRef(e);r.get(e).__ref=t,g.add(t),_.register(e,t,t)}function re(e){let t=r.get(e).__ref;t!==void 0&&(g.delete(t),_.unregister(t))}function ie(e){oe(e.target)}function ae(e){se(e.target)}function oe(e){e.removeEventListener(`dispose`,ie),re(e),le(e),e.isVideoTexture&&d.delete(e),e.isHTMLTexture&&f.delete(e)}function se(e){e.removeEventListener(`dispose`,ae),re(e),ue(e)}function ce(){for(let e of g){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?se(t):oe(t))}g.clear(),f.clear()}function le(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=h.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&k(e),Object.keys(i).length===0&&h.delete(n)}r.remove(e)}function k(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=h.get(i);delete a[n.__cacheKey],o.memory.textures--}function ue(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&oe(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let A=0;function de(){A=0}function pe(){return A}function j(e){A=e}function me(){let e=A;return e>=i.maxTextures&&ut(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),A+=1,e}function he(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ge(t,i){let a=r.get(t);if(t.isVideoTexture&&Ke(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)ut(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)ut(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ke(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function _e(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ke(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))}function ve(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ke(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function ye(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?Ae(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let Se={[O]:e.REPEAT,[rt]:e.CLAMP_TO_EDGE,[Ge]:e.MIRRORED_REPEAT},Ce={[Ze]:e.NEAREST,[be]:e.NEAREST_MIPMAP_NEAREST,[Fe]:e.NEAREST_MIPMAP_LINEAR,[m]:e.LINEAR,[Ye]:e.LINEAR_MIPMAP_NEAREST,[b]:e.LINEAR_MIPMAP_LINEAR},we={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function Te(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&ut(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,Se[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,Se[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,Se[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,Ce[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,Ce[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,we[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function Ee(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ie),ne(n));let i=n.source,a=h.get(i);a===void 0&&(a={},h.set(i,a));let s=he(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&k(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function De(e,t,n){return Math.floor(Math.floor(e/n)/t)}function Oe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=De(n.start,r.width,4),c=De(t.start,r.width,4);n.start<=i+1&&a===c&&De(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ke(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=Ee(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=xe.getPrimaries(xe.workingColorSpace),r=o.colorSpace===``?null:xe.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=x(o.image,!1,i.maxTextureSize);t=qe(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=E(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);Te(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,v=d.__version===void 0||l===!0,y=u.dataReady,b=te(o,t);if(o.isDepthTexture)m=ee(o.format===Re,o.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,b,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,b,m,t.width,t.height),y&&Oe(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(y){if(o.layerUpdates.size>0){let t=D(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else ut(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,b,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?ut(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,m,t.width,t.height,t.depth),y){if(o.layerUpdates.size>0){let i=D(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,b,m,t.width,t.height,t.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,b,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<b;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),f.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of f)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=M(g[0]);n.texStorage2D(e.TEXTURE_2D,b,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(v){let r=M(t);n.texStorage2D(e.TEXTURE_2D,b,m,r.width,r.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);S(o)&&o.mipmapsAutoUpdate===!0&&C(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Ae(t,o,s){if(o.image.length!==6)return;let c=Ee(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=xe.getPrimaries(xe.workingColorSpace),r=o.colorSpace===``?null:xe.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=x(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=qe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=E(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,w=l.dataReady,T=te(o,h);Te(e.TEXTURE_CUBE_MAP,o);let ne;if(o.isDepthTexture){if(v=ee(o.format===Re,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,T,v,h.width,h.height);for(let t=0;t<6;t++){ne=m[t].mipmaps;for(let r=0;r<ne.length;r++){let i=ne[r];o.format===1023?y?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?ut(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?w&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(ne=o.mipmaps,y&&b){ne.length>0&&T++;let t=M(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,T,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<ne.length;r++){let i=ne[r].image[t].image;y?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<ne.length;r++){let i=ne[r];y?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}S(o)&&o.mipmapsAutoUpdate===!0&&C(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function je(t,i,o,s,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=E(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),We(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,l,h.__webglTexture,0,Ue(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Me(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;We(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ue(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ue(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],s=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=E(o.internalFormat,s,l,o.normalized,o.colorSpace);We(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ue(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ue(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ne(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ye(i.depthTexture,0):ge(i.depthTexture,0);let u=s.__webglTexture,d=Ue(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)We(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)We(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Pe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Ne(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Ne(i.__webglFramebuffer[0],t,0):Ne(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),Me(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),Me(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ie(t,n,i){let a=r.get(t);n!==void 0&&je(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Pe(t)}function ze(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ae),ne(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&We(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=E(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Ue(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),Me(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),Te(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)je(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else je(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);S(i)?C(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),Te(c,a),je(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),S(a)&&C(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),Te(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)je(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else je(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);S(i)?C(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Pe(t)}function Be(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(S(a)&&a.mipmapsAutoUpdate===!0){let t=T(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),C(t),n.unbindTexture()}}}let Ve=[];function He(t){if(t.samples>0){if(We(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),l===!0&&(Ve.length=0,Ve.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Ve.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ve))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&l){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function Ue(e){return Math.min(i.maxSamples,e.samples)}function We(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ke(e){let t=o.render.frame;d.get(e)!==t&&(d.set(e,t),e.update())}function qe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(xe.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&ut(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):w(`WebGLTextures: Unsupported texture color space:`,n)),t}function M(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(u.width=e.naturalWidth||e.width,u.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(u.width=e.displayWidth,u.height=e.displayHeight):(u.width=e.width,u.height=e.height),u}this.allocateTextureUnit=me,this.resetTextureUnits=de,this.getTextureUnits=pe,this.setTextureUnits=j,this.setTexture2D=ge,this.setTexture2DArray=_e,this.setTexture3D=ve,this.setTextureCube=ye,this.rebindTextures=Ie,this.setupRenderTarget=ze,this.updateRenderTargetMipmap=Be,this.updateMultisampleRenderTarget=He,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=je,this.useMultisampledRTT=We,this.dispose=ce}function li(e,t){function n(n,r=``){let i,a=xe.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var ui=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,di=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,fi=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new T(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,r=new F({vertexShader:ui,fragmentShader:di,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new e(new Ve(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pi=class extends C{constructor(e,t){super();let r=this,i=null,a=1,o=null,c=`local-floor`,u=1,d=null,f=null,p=null,m=null,h=null,g=null,_=typeof XRWebGLBinding<`u`,v=new fi,y={},b=t.getContextAttributes(),x=null,S=null,C=[],w=[],E=new s,ne=null,D=null,re=new Qe;re.viewport=new le;let O=new Qe;O.viewport=new le;let ie=[re,O],ae=new et,oe=null,se=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new te,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new te,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new te,C[e]=t),t.getHandSpace()};function ce(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,d||o),n.dispatchEvent({type:e.type,data:e.inputSource}))}function k(){i.removeEventListener(`select`,ce),i.removeEventListener(`selectstart`,ce),i.removeEventListener(`selectend`,ce),i.removeEventListener(`squeeze`,ce),i.removeEventListener(`squeezestart`,ce),i.removeEventListener(`squeezeend`,ce),i.removeEventListener(`end`,k),i.removeEventListener(`inputsourceschange`,ue);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}oe=null,se=null,v.reset();for(let e in y)delete y[e];if(e.setRenderTarget(x),h=null,m=null,p=null,i=null,S=null,j.stop(),r.isPresenting=!1,e.setPixelRatio(ne),e.setSize(E.width,E.height,!1),D!==null){let e=D.camera;e.fov=D.fov,e.zoom=D.zoom,e.updateProjectionMatrix(),D=null}r.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){a=e,r.isPresenting===!0&&ut(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){c=e,r.isPresenting===!0&&ut(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return d||o},this.setReferenceSpace=function(e){d=e},this.getBaseLayer=function(){return m===null?h:m},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(i,t)),p},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(s){if(i=s,i!==null){if(x=e.getRenderTarget(),i.addEventListener(`select`,ce),i.addEventListener(`selectstart`,ce),i.addEventListener(`selectend`,ce),i.addEventListener(`squeeze`,ce),i.addEventListener(`squeezestart`,ce),i.addEventListener(`squeezeend`,ce),i.addEventListener(`end`,k),i.addEventListener(`inputsourceschange`,ue),b.xrCompatible!==!0&&await t.makeXRCompatible(),ne=e.getPixelRatio(),e.getSize(E),_&&`createProjectionLayer`in XRWebGLBinding.prototype){let r=null,o=null,s=null;b.depth&&(s=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,r=b.stencil?Re:ee,o=b.stencil?ge:ct);let c={colorFormat:t.RGBA8,depthFormat:s,scaleFactor:a};p=this.getBinding(),m=p.createProjectionLayer(c),i.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),S=new l(m.textureWidth,m.textureHeight,{format:Me,type:Ne,depthTexture:new n(m.textureWidth,m.textureHeight,o,void 0,void 0,void 0,void 0,void 0,void 0,r),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:a};h=new XRWebGLLayer(i,t,n),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),S=new l(h.framebufferWidth,h.framebufferHeight,{format:Me,type:Ne,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(u),d=null,o=await i.requestReferenceSpace(c),j.setContext(i),j.start(),r.isPresenting=!0,r.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function ue(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function A(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(i===null)return;let t=e.near,n=e.far;v.texture!==null&&(v.depthNear>0&&(t=v.depthNear),v.depthFar>0&&(n=v.depthFar)),ae.near=O.near=re.near=t,ae.far=O.far=re.far=n,(oe!==ae.near||se!==ae.far)&&(i.updateRenderState({depthNear:ae.near,depthFar:ae.far}),oe=ae.near,se=ae.far),ae.layers.mask=e.layers.mask|6,re.layers.mask=ae.layers.mask&-5,O.layers.mask=ae.layers.mask&-3;let r=e.parent,a=ae.cameras;A(ae,r);for(let e=0;e<a.length;e++)A(a[e],r);ae.projectionMatrix.copy(re.projectionMatrix),ae.projectionMatrixInverse.copy(re.projectionMatrixInverse),D===null&&e.isPerspectiveCamera&&(D={camera:e,fov:e.fov,zoom:e.zoom}),de(e,ae,r)};function de(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Ae*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return ae},this.getFoveation=function(){if(m!==null||h!==null)return u},this.setFoveation=function(e){u=e,m!==null&&(m.fixedFoveation=e),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=e)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(ae)},this.getCameraTexture=function(e){return y[e]};let fe=null;function pe(t,n){if(f=n.getViewerPose(d||o),g=n,f!==null){let t=f.views;h!==null&&(e.setRenderTargetFramebuffer(S,h.framebuffer),e.setRenderTarget(S));let n=!1;t.length!==ae.cameras.length&&(ae.cameras.length=0,n=!0);for(let r=0;r<t.length;r++){let i=t[r],a=null;if(h!==null)a=h.getViewport(i);else{let t=p.getViewSubImage(m,i);a=t.viewport,r===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=ie[r];o===void 0&&(o=new Qe,o.layers.enable(r),o.viewport=new le,ie[r]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),r===0&&(ae.matrix.copy(o.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale)),n===!0&&ae.cameras.push(o)}let a=i.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&i.depthUsage==`gpu-optimized`&&_){p=r.getBinding();let e=p.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&v.init(e,i.renderState)}if(a&&a.includes(`camera-access`)&&_){e.state.unbindTexture(),p=r.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=y[n];e||(e=new T,y[n]=e);let t=p.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],r=C[e];t!==null&&r!==void 0&&r.update(t,n,d||o)}fe&&fe(t,n),n.detectedPlanes&&r.dispatchEvent({type:`planesdetected`,data:n}),g=null}let j=new dt;j.setAnimationLoop(pe),this.setAnimationLoop=function(e){fe=e},this.dispose=function(){}}},mi=new re,hi=new j;hi.set(-1,0,0,0,1,0,0,0,1);function gi(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,p(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&m(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),h(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),g(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(mi.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(hi),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function m(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function h(e,t){t.matcap&&(e.matcap.value=t.matcap)}function g(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function _i(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?ut(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):ut(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var vi=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;function bi(){return yi===null&&(yi=new u(vi,16,16,Xe,i),yi.name=`DFG_LUT`,yi.minFilter=m,yi.magFilter=m,yi.wrapS=rt,yi.wrapT=rt,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var xi=class{constructor(e={}){let{canvas:t=r(),context:n=null,depth:a=!0,stencil:o=!1,alpha:s=!1,antialias:c=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:f=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:h=!1,outputBufferType:v=Ne}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=s;let C=v,T=new Set([_e,y,me]),E=new Set([Ne,ct,se,ge,Se,ot]),ee=new Uint32Array(4),te=new Int32Array(4),ne={textures:[],min:[],max:[],resolution:[]},D=null,O=null,ie=[],oe=[],ce=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,ue=!1,A=null,de=null,fe=null,pe=null;this._outputColorSpace=Pe;let j=0,he=0,ve=null,ye=-1,be=null,Ce=new le,we=new le,Te=null,Ee=new st(0),De=0,Oe=t.width,ke=t.height,Ae=1,je=null,Me=null,Fe=new le(0,0,Oe,ke),Ie=new le(0,0,Oe,ke),Le=!1,Re=new g,ze=new x,Be=!1,Ve=!1,He=new re,Ue=new I,We=new le,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ke=!1;function qe(){return ve===null?Ae:1}let M=n;function Je(e,n){return t.getContext(e,n)}let Ye,Xe,N,Ze,P,F,Qe,$e,et,tt,nt,rt,it,at,lt,L,R,pt,mt,ht,gt,St,Ct;try{let e={alpha:!0,depth:a,stencil:o,antialias:c,premultipliedAlpha:u,preserveDrawingBuffer:f,powerPreference:p,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,Et,!1),t.addEventListener(`webglcontextrestored`,Dt,!1),t.addEventListener(`webglcontextcreationerror`,Ot,!1),M===null){let t=`webgl2`;if(M=Je(t,e),M===null)throw Je(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}wt()}catch(e){throw t.removeEventListener(`webglcontextlost`,Et,!1),t.removeEventListener(`webglcontextrestored`,Dt,!1),t.removeEventListener(`webglcontextcreationerror`,Ot,!1),w(`WebGLRenderer: `+e.message),e}function wt(){Ye=new Bt(M),Ye.init(),gt=new li(M,Ye),Xe=new bt(M,Ye,e,gt),N=new si(M,Ye),Xe.reversedDepthBuffer&&h&&N.buffers.depth.setReversed(!0),de=M.createFramebuffer(),fe=M.createFramebuffer(),pe=M.createFramebuffer(),Ze=new Ut(M),P=new Vr,F=new ci(M,Ye,N,P,Xe,gt,Ze),Qe=new zt(k),$e=new ft(M),St=new vt(M,$e),et=new Vt(M,$e,Ze,St),tt=new Gt(M,et,$e,St,Ze),pt=new Wt(M,Xe,F),lt=new xt(P),nt=new Br(k,Qe,Ye,Xe,St,lt),rt=new gi(k,P),it=new Gr,at=new Qr(Ye),R=new _t(k,Qe,N,tt,S,u),L=new oi(k,tt,Xe),Ct=new _i(M,Ze,Xe,N),mt=new yt(M,Ye,Ze),ht=new Ht(M,Ye,Ze),Ze.programs=nt.programs,k.capabilities=Xe,k.extensions=Ye,k.properties=P,k.renderLists=it,k.shadowMap=L,k.state=N,k.info=Ze}C!==1009&&(ce=new qt(C,t.width,t.height,c,a,o));let Tt=new pi(k,M);this.xr=Tt,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let e=Ye.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ye.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Ae},this.setPixelRatio=function(e){e!==void 0&&(Ae=e,this.setSize(Oe,ke,!1))},this.getSize=function(e){return e.set(Oe,ke)},this.setSize=function(e,n,r=!0){Tt.isPresenting?ut(`WebGLRenderer: Can't change size while VR device is presenting.`):(Oe=e,ke=n,t.width=Math.floor(e*Ae),t.height=Math.floor(n*Ae),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ce!==null&&ce.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(Oe*Ae,ke*Ae).floor()},this.setDrawingBufferSize=function(e,n,r){Oe=e,ke=n,Ae=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)w(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){ut(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ce.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(Ce)},this.getViewport=function(e){return e.copy(Fe)},this.setViewport=function(e,t,n,r){e.isVector4?Fe.set(e.x,e.y,e.z,e.w):Fe.set(e,t,n,r),N.viewport(Ce.copy(Fe).multiplyScalar(qe()).round())},this.getScissor=function(e){return e.copy(Ie)},this.setScissor=function(e,t,n,r){e.isVector4?Ie.set(e.x,e.y,e.z,e.w):Ie.set(e,t,n,r),N.scissor(we.copy(Ie).multiplyScalar(qe()).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(e){N.setScissorTest(Le=e)},this.setOpaqueSort=function(e){je=e},this.setTransparentSort=function(e){Me=e},this.getClearColor=function(e){return e.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ve!==null){let t=ve.texture.format;e=T.has(t)}if(e){let e=ve.texture.type,t=E.has(e),n=R.getClearColor(),r=R.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(ee[0]=i,ee[1]=a,ee[2]=o,ee[3]=r,M.clearBufferuiv(M.COLOR,0,ee)):(te[0]=i,te[1]=a,te[2]=o,te[3]=r,M.clearBufferiv(M.COLOR,0,te))}else r|=M.COLOR_BUFFER_BIT}t&&(r|=M.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&M.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),A=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Et,!1),t.removeEventListener(`webglcontextrestored`,Dt,!1),t.removeEventListener(`webglcontextcreationerror`,Ot,!1),R.dispose(),it.dispose(),at.dispose(),F.dispose(),P.dispose(),Qe.dispose(),tt.dispose(),et.dispose(),St.dispose(),Ct.dispose(),nt.dispose(),Tt.dispose(),Tt.removeEventListener(`sessionstart`,Ft),Tt.removeEventListener(`sessionend`,It),Lt.stop()};function Et(e){e.preventDefault(),_(`WebGLRenderer: Context Lost.`),ue=!0}function Dt(){_(`WebGLRenderer: Context Restored.`),ue=!1;let e=Ze.autoReset,t=L.enabled,n=L.autoUpdate,r=L.needsUpdate,i=L.type;wt(),Ze.autoReset=e,L.enabled=t,L.autoUpdate=n,L.needsUpdate=r,L.type=i}function Ot(e){w(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function kt(e){let t=e.target;t.removeEventListener(`dispose`,kt),At(t)}function At(e){jt(e),P.remove(e)}function jt(e){let t=P.get(e).programs;t!==void 0&&(t.forEach(function(e){nt.releaseProgram(e)}),e.isShaderMaterial&&nt.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ge);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=nn(e,t,n,r,i);N.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=et.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;St.setup(i,r,s,n,c);let h,g=mt;if(c!==null&&(h=$e.get(c),g=ht,g.setIndex(h)),i.isMesh)r.wireframe===!0?(N.setLineWidth(r.wireframeLinewidth*qe()),g.setMode(M.LINES)):g.setMode(M.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),N.setLineWidth(e*qe()),i.isLineSegments?g.setMode(M.LINES):i.isLineLoop?g.setMode(M.LINE_LOOP):g.setMode(M.LINE_STRIP)}else i.isPoints?g.setMode(M.POINTS):i.isSprite&&g.setMode(M.TRIANGLES);if(i.isBatchedMesh){if(Ye.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?$e.get(c).bytesPerElement:1,o=P.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(M,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Mt(e,t,n,r){A!==null&&e.isNodeMaterial&&A.setObject(r,e),Be===!0&&lt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Qt(e,t,r),e.side=0,e.needsUpdate=!0,Qt(e,t,r),e.side=2):Qt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),A!==null&&A.renderStart(e,t,n),O=at.get(n),O.init(t),oe.push(O),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(O.pushLight(e),e.castShadow&&O.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(O.pushLight(e),e.castShadow&&O.pushShadow(e))}),O.setupLights(),A!==null&&A.updateLights(O.state.lightsArray),Ve=this.localClippingEnabled,Be=lt.init(this.clippingPlanes,Ve),Be===!0&&lt.setGlobalState(this.clippingPlanes,t),A!==null&&L.render(O.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Mt(o,n,t,e),r.add(o)}else Mt(i,n,t,e),r.add(i)}}),O=oe.pop(),A!==null&&A.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=P.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ye.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Nt=null;function Pt(e){Nt&&Nt(e)}function Ft(){Lt.stop()}function It(){Lt.start()}let Lt=new dt;Lt.setAnimationLoop(Pt),typeof self<`u`&&Lt.setContext(self),this.setAnimationLoop=function(e){Nt=e,Tt.setAnimationLoop(e),e===null?Lt.stop():Lt.start()},Tt.addEventListener(`sessionstart`,Ft),Tt.addEventListener(`sessionend`,It),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){w(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ue===!0)return;A!==null&&A.renderStart(e,t);let n=Tt.enabled===!0&&Tt.isPresenting===!0,r=ce!==null&&(ve===null||n)&&ce.begin(k,ve);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(ce===null||ce.isCompositing()===!1)&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(t),t=Tt.getCamera()),e.isScene===!0&&e.onBeforeRender(k,e,t,ve),O=at.get(e,oe.length),O.init(t),O.state.textureUnits=F.getTextureUnits(),oe.push(O),He.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ze.setFromArrayCamera(t):Re.setFromProjectionMatrix(He,d,t.reversedDepth),Ve=this.localClippingEnabled,Be=lt.init(this.clippingPlanes,Ve),D=it.get(e,ie.length),D.init(),ie.push(D),this.info.render.frame++,Tt.enabled===!0&&Tt.isPresenting===!0){let e=k.xr.getDepthSensingMesh();e!==null&&Rt(e,t,-1/0,k.sortObjects)}Rt(e,t,0,k.sortObjects),D.finish(),A!==null&&A.updateLights(O.state.lightsArray),k.sortObjects===!0&&D.sort(je,Me),Ke=Tt.enabled===!1||Tt.isPresenting===!1||Tt.hasDepthSensing()===!1,Ke&&R.addToRenderList(D,e),this.info.autoReset===!0&&this.info.reset(),Be===!0&&lt.beginShadows();let i=O.state.shadowsArray;if(L.render(i,e,t),Be===!0&&lt.endShadows(),(r&&ce.hasRenderPass())===!1){let n=D.opaque,r=D.transmissive;if(O.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];Jt(n,r,e,a)}Ke&&R.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Kt(D,e,n,n.viewport)}}else r.length>0&&Jt(n,r,e,t),Ke&&R.render(e),Kt(D,e,t)}ve!==null&&he===0&&(F.updateMultisampleRenderTarget(ve),F.updateRenderTargetMipmap(ve)),r&&ce.end(k),e.isScene===!0&&e.onAfterRender(k,e,t),St.resetDefaultState(),ye=-1,be=null,oe.pop(),oe.length>0?(O=oe[oe.length-1],F.setTextureUnits(O.state.textureUnits),Be===!0&&lt.setGlobalState(k.clippingPlanes,O.state.camera)):O=null,ie.pop(),D=ie.length>0?ie[ie.length-1]:null,A!==null&&A.renderEnd()};function Rt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)O.pushLight(e),e.castShadow&&O.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ze:Re;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&We.setFromMatrixPosition(e.matrixWorld).applyMatrix4(He);let i=tt.update(e),a=e.material;a.visible&&D.push(e,i,a,n,We.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ze:Re;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=tt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),We.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),We.copy(e.boundingSphere.center)),We.applyMatrix4(e.matrixWorld).applyMatrix4(He)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&D.push(e,i,c,n,We.z,s,t)}}else a.visible&&D.push(e,i,a,n,We.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Rt(i[e],t,n,r)}function Kt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;O.setupLightsView(n),Be===!0&&lt.setGlobalState(k.clippingPlanes,n),r&&N.viewport(Ce.copy(r)),i.length>0&&Yt(i,t,n),a.length>0&&Yt(a,t,n),o.length>0&&Yt(o,t,n),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function Jt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[r.id]===void 0){let e=Ye.has(`EXT_color_buffer_half_float`)||Ye.has(`EXT_color_buffer_float`);O.state.transmissionRenderTarget[r.id]=new l(1,1,{generateMipmaps:!0,type:e?i:Ne,minFilter:b,samples:Math.max(4,Xe.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let a=O.state.transmissionRenderTarget[r.id],s=r.viewport||Ce;a.setSize(s.z*k.transmissionResolutionScale,s.w*k.transmissionResolutionScale);let c=k.getRenderTarget(),u=k.getActiveCubeFace(),d=k.getActiveMipmapLevel();k.setRenderTarget(a),k.getClearColor(Ee),De=k.getClearAlpha(),De<1&&k.setClearColor(16777215,.5),k.clear(),Ke&&R.render(n);let f=k.toneMapping;k.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),O.setupLightsView(r),Be===!0&&lt.setGlobalState(k.clippingPlanes,r),Yt(e,n,r),F.updateMultisampleRenderTarget(a),F.updateRenderTargetMipmap(a),Ye.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Xt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(F.updateMultisampleRenderTarget(a),F.updateRenderTargetMipmap(a))}k.setRenderTarget(c,u,d),k.setClearColor(Ee,De),p!==void 0&&(r.viewport=p),k.toneMapping=f}function Yt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Xt(o,t,n,s,l,c)}}function Xt(e,t,n,r,i,a){A!==null&&i.isNodeMaterial&&A.setObject(e,i),e.onBeforeRender(k,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(k,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,k.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,k.renderBufferDirect(n,t,r,i,e,a),i.side=2):k.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(k,t,n,r,i,a)}function Zt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Qt(e,t,n){t.isScene!==!0&&(t=Ge);let r=P.get(e),i=O.state.lights,a=O.state.shadowsArray,o=i.state.version,s=nt.getParameters(e,i.state,a,t,n,O.state.lightProbeGridArray),c=nt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Qe.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,kt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return tn(e,s),d}else s.uniforms=nt.getUniforms(e),A!==null&&e.isNodeMaterial&&A.build(e,n,s),e.onBeforeCompile(s,k),d=nt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=lt.uniform),tn(e,s),r.needsLights=an(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Zt(O.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function $t(e,t,n,r,i){let a=P.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Qt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function en(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=rr.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function tn(e,t){let n=P.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function nn(e,t,n,r,i){t.isScene!==!0&&(t=Ge),F.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ve===null?k.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:xe.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Qe.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(h=k.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=P.get(r),y=O.state.lights;if(Be===!0&&(Ve===!0||e!==be)){let t=e===be&&r.id===ye;lt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==lt.numPlanes||v.numIntersection!==lt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Zt(O.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?$t(r,t,i,s,h):Qt(r,t,i),A&&r.isNodeMaterial&&A.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),ee=v.uniforms;if(N.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==ye&&(ye=r.id,w=!0),C||be!==e){N.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(M,`projectionMatrix`,e.projectionMatrix),E.setValue(M,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(M,Ue.setFromMatrixPosition(e.matrixWorld)),Xe.logarithmicDepthBuffer&&E.setValue(M,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(M,`isOrthographic`,e.isOrthographicCamera===!0),be!==e&&(be=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(M,`sunShadowMap`,y.state.sunShadowMap,F),y.state.directionalShadowMap.length>0&&E.setValue(M,`directionalShadowMap`,y.state.directionalShadowMap,F),y.state.spotShadowMap.length>0&&E.setValue(M,`spotShadowMap`,y.state.spotShadowMap,F),y.state.pointShadowMap.length>0&&E.setValue(M,`pointShadowMap`,y.state.pointShadowMap,F)),i.isSkinnedMesh){E.setOptional(M,i,`bindMatrix`),E.setOptional(M,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(M,`boneTexture`,e.boneTexture,F))}i.isBatchedMesh&&(E.setOptional(M,i,`batchingTexture`),E.setValue(M,`batchingTexture`,i._matricesTexture,F),E.setOptional(M,i,`batchingIdTexture`),E.setValue(M,`batchingIdTexture`,i._indirectTexture,F),E.setOptional(M,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(M,`batchingColorTexture`,i._colorsTexture,F));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&pt.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(M,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(ee.envMapIntensity.value=t.environmentIntensity),ee.dfgLUT!==void 0&&(ee.dfgLUT.value=bi()),w){if(E.setValue(M,`toneMappingExposure`,k.toneMappingExposure),v.needsLights&&rn(ee,T),a&&r.fog===!0&&rt.refreshFogUniforms(ee,a),rt.refreshMaterialUniforms(ee,r,Ae,ke,O.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=ne,t=0;for(let n of O.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;ee.probesSH.value=e.textures,ee.probesMin.value=e.min,ee.probesMax.value=e.max,ee.probesResolution.value=e.resolution}rr.upload(M,en(v),ee,F)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(rr.upload(M,en(v),ee,F),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(M,`center`,i.center),E.setValue(M,`modelViewMatrix`,i.modelViewMatrix),E.setValue(M,`normalMatrix`,i.normalMatrix),E.setValue(M,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Ct.update(n,S),Ct.bind(n,S)}}return S}function rn(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function an(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return he},this.getRenderTarget=function(){return ve},this.setRenderTargetTextures=function(e,t,n){let r=P.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),P.get(e.texture).__webglTexture=t,P.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=P.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ve=e,j=t,he=n;let r=null,i=!1,a=!1;if(e){let o=P.get(e);if(o.__useDefaultFramebuffer!==void 0){N.bindFramebuffer(M.FRAMEBUFFER,o.__webglFramebuffer),Ce.copy(e.viewport),we.copy(e.scissor),Te=e.scissorTest,N.viewport(Ce),N.scissor(we),N.setScissorTest(Te),ye=-1;return}if(o.__webglFramebuffer===void 0)F.setupRenderTarget(e);else if(o.__hasExternalTextures)F.rebindTextures(e,P.get(e.texture).__webglTexture,P.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&P.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);F.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=P.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&F.useMultisampledRTT(e)===!1?P.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,Ce.copy(e.viewport),we.copy(e.scissor),Te=e.scissorTest}else Ce.copy(Fe).multiplyScalar(Ae).floor(),we.copy(Ie).multiplyScalar(Ae).floor(),Te=Le;if(n!==0&&(r=de),N.bindFramebuffer(M.FRAMEBUFFER,r)&&N.drawBuffers(e,r),N.viewport(Ce),N.scissor(we),N.setScissorTest(Te),i){let r=P.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=P.get(e.textures[t]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=P.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,t.__webglTexture,n)}ye=-1};function on(e){let t=P.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Xe.textureFormatReadable(e.format),t.__typeReadable=Xe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){w(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=P.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){N.bindFramebuffer(M.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s);let u=on(o);if(u.__formatReadable===!1){w(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){w(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&M.readPixels(t,n,r,i,gt.convert(c),gt.convert(l),a)}finally{let e=ve===null?null:P.get(ve).__webglFramebuffer;N.bindFramebuffer(M.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=P.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){N.bindFramebuffer(M.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s);let d=on(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,f),M.bufferData(M.PIXEL_PACK_BUFFER,a.byteLength,M.STREAM_READ),M.readPixels(t,n,r,i,gt.convert(l),gt.convert(u),0),M.bindBuffer(M.PIXEL_PACK_BUFFER,null);let p=ve===null?null:P.get(ve).__webglFramebuffer;N.bindFramebuffer(M.FRAMEBUFFER,p);let m=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await ae(M,m,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,f),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,a),M.bindBuffer(M.PIXEL_PACK_BUFFER,null),M.deleteBuffer(f),M.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;F.setTexture2D(e,0),M.copyTexSubImage2D(M.TEXTURE_2D,n,0,0,o,s,i,a),N.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=gt.convert(t.format),_=gt.convert(t.type),v;t.isData3DTexture?(F.setTexture3D(t,0),v=M.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(F.setTexture2DArray(t,0),v=M.TEXTURE_2D_ARRAY):(F.setTexture2D(t,0),v=M.TEXTURE_2D),N.activeTexture(M.TEXTURE0),N.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,t.flipY),N.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),N.pixelStorei(M.UNPACK_ALIGNMENT,t.unpackAlignment);let y=N.getParameter(M.UNPACK_ROW_LENGTH),b=N.getParameter(M.UNPACK_IMAGE_HEIGHT),x=N.getParameter(M.UNPACK_SKIP_PIXELS),S=N.getParameter(M.UNPACK_SKIP_ROWS),C=N.getParameter(M.UNPACK_SKIP_IMAGES);N.pixelStorei(M.UNPACK_ROW_LENGTH,h.width),N.pixelStorei(M.UNPACK_IMAGE_HEIGHT,h.height),N.pixelStorei(M.UNPACK_SKIP_PIXELS,l),N.pixelStorei(M.UNPACK_SKIP_ROWS,u),N.pixelStorei(M.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=P.get(e),r=P.get(t),h=P.get(n.__renderTarget),g=P.get(r.__renderTarget);N.bindFramebuffer(M.READ_FRAMEBUFFER,h.__webglFramebuffer),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,P.get(e).__webglTexture,i,d+n),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,P.get(t).__webglTexture,a,m+n)),M.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,M.DEPTH_BUFFER_BIT,M.NEAREST);N.bindFramebuffer(M.READ_FRAMEBUFFER,null),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||P.has(e)){let n=P.get(e),r=P.get(t);N.bindFramebuffer(M.READ_FRAMEBUFFER,fe),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,pe);for(let e=0;e<c;e++)w?M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,n.__webglTexture,i),T?M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,r.__webglTexture,a),i===0?T?M.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):M.copyTexSubImage2D(v,a,f,p,l,u,o,s):M.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,M.COLOR_BUFFER_BIT,M.NEAREST);N.bindFramebuffer(M.READ_FRAMEBUFFER,null),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?M.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h);N.pixelStorei(M.UNPACK_ROW_LENGTH,y),N.pixelStorei(M.UNPACK_IMAGE_HEIGHT,b),N.pixelStorei(M.UNPACK_SKIP_PIXELS,x),N.pixelStorei(M.UNPACK_SKIP_ROWS,S),N.pixelStorei(M.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&M.generateMipmap(v),N.unbindTexture()},this.initRenderTarget=function(e){P.get(e).__webglFramebuffer===void 0&&F.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?F.setTextureCube(e,0):e.isData3DTexture?F.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?F.setTexture2DArray(e,0):F.setTexture2D(e,0),N.unbindTexture()},this.resetState=function(){j=0,he=0,ve=null,N.reset(),St.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return d}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=xe._getUnpackColorSpace()}},Si={willow:{w:96,h:79,data:`VmZnZXV2SlFldXZLW1xhNmV1eWR0eHdJZHR4ZHd9a15kd31QY2lZalBjaXeFilRbUV5mSldfcD9KV19RXmaEOk1bXlBeYYI4UF5hVmJyk1NWYnI1PFKjTztHV1Zicr8ZW2VrO0dXlghncXdBT2CJV0FPYGdxd4yaWGZ3QU9gk3hibXNPXGSkXUxXXWJtc6dscX+CTFddqGVWZGdxf4KocVlic0VOXaCaRE1eWWJznZZaZnhETV6hYllld1xudKgpd4WKWmhtmDRaaG13hYqXdkNMW2lygZmOaXKBQ0xbnWZjcHhpcoGWQGJvd4+enX9dj56dYm93f2+Aj456cWaKTnpxZoCPjo4xcGdcmYF5a0mZgXl4YFhpmnhgWLK7umzFsru6eGBYbdGgqaiPooZxpI+ihqCpqIYyiZyAlGdYjhOUZ1iJnIBoCIZZSpFkUTgxkWRRoXRhRXShdGGfq6dPb5+rp5VfR19JmKSgn6unkTSPo6B1jIioVIOXlHeKe5tZd4p7g5eUkX95jH1edGePkV50Z3mMfYyRW3FkXGljinNcaWNbcWS8G2h1b11tZuhUYW9iWmtn8kdlc2ZcbWkNMHJ8ZWJwXw9rfohxaXdmCZeUl3x4f2EKep+ih36FZxE8j5iCaHFbYBFocVuPmIJ6MIGLbWhxW24MeoRma3Za9zWYlHprcFPwQ4WBZ2VfVdwvTUpThYFnsRtNSlNlX1UsMWJZWGlfWAVde3JxcGZf8mxqZWWuj3TjY6WgoGplZb9PqKF5mZZjn3CspX2LiVyebqani5SSZc5GlJV5lJJl8HOnpHOonlj2V7SxgHVyQbklpJ1zkI1cp0+mn3VtbkasTIuPbqafdbJMj5NyYm1LqVGJjWp3gmCgU4aKZ4mNapdTiotmdHVQj2V0dVCKi2aKjXNyRo2MYIiljYxgc3JGiZ13i1CNjGB+o4CUWbOxamOcs7Fqd45ZVZ+WlE2PmmRYno+aZJ2bSmSVhI9Zm6R5bHWbpHl7hFlqWHuEWZukeXRLS1tcZXV2Vi9UZGVdbW97SF1tb3eHiXl0d4eJXW1vb4J3hYplc3hmaGVzeFFcYm8wUVxiYGpupSxQW2FcZXi1MVhlcERNYLAYR1RfWGVwlDRFTGI1PFKYUTU8Uk5ZXZc6TlldNTxSjkZdaGxBS1eMfEFLV2dxfY2cZ3F9QUtXk3RWY2tYZnemVE9cZGVxcbJRWWdsTFdduDtRX2Rxf4KrQVFaaVZkZ6B3RU5danp7pndSZG1ETV62WWZ4gVZlbsI+XG50Tl1mq0FecHZ3hYqdeUxaXHKAgpqFcoCCTFpclmFYanJygIKJP11vd3uKh3NZe4qHXW93dHNtfHl7iod6ZHdvZ1NLQ3lVU0tDd29nbF5xWVNTS0Npk3JaVJKimW24kqKZclpUbsGZqaCSopl0kZusnmZ3aZBJZndpm6yekjeAW01md2mAKntWSJFkUVY6kFpCoXRhUHmVX0efq6dYfI6gjIRPP2NniJqGepGNekF6kY2YpKChT3WMiG2EdJVqbYR0dYyIj4Jof29Yb12OeFhvXWh/b4tgV25cXW1mgj9dbWZjbF0HBV1tZmh1b/M8WmtnZ2hm8ihcbWlcXVv2EmJwX3J8ZQk7aXdmfohxCFJ4f2GUl3wOLn6FZ4+YgkwLkJd5cnlbeihyeVuQl3l7MWl0WHJ5W3EOa3ZaeoRm+S1rcFOYlHr0OHR5XIWBZ+oZZV9VdHlcaA5YUkiGfVNAMmlfWHFiUxsrcGZfe3Jx8DK2l3x7cnHbP66PdGplZbtJrqt4paCgoWuZlmOCfE6ebouJXKylfcFElJJllJV561ionliTklPkHqWbVXVyQY1QdXJBpZtVj3aQjVxtbkaScm1uRpCNXJRohodfYm1LjmtibUuGh1+ObHeCYGJtS41rgoVfbG9Jh3hsb0mChV+CmXZ4SoSGWIKohIZYdnhKhZVuhVCEhlh9oXeOWZeVRHCpl5VEd45Zapedm0qKkV1tkYqRXZ2bSnSWe4JOipFddoGHk1d7gk5xYoaSVoeTV3BYUmBiWGZojzlYZmhfbW+SXF9tb2p4eoZwanh6h5CNenKHkI1qeHp4S3iBflFYZKMrYGpuc3qGuk5gam53gJG7S1xleFBbYbMfRE1gXGV4iSI/RWM1O1mXNTU7WVFma6Y3TFxgNTxSn0lNXWFHVFyVb0dUXFpnb5GJWmdvR1RclnJQWl5ncX2pV1hiZlZja8BCZXFxT1xk1yxeampDSla0GUhSXVFfZJxNUFplVV9orVZqentFTl3DUlNjZFxtac5LVmVuZniBw0FOXWZgbnCqUGh3cl5wdp1bZXRvV2lvlEpXaW9ldG+HM1JkamNtaHdVY21oeYN+dGt5g35jbWh0YHdtZmBWT3Jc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XVpPlJBS35NZVktwajrjdVdSTmxkU/BUUUxIdW9RBzBnV0R1b1EmRHtrWIV/USRtj4hRamBLH4ySi1RqSzshhZeNR4prWzBNophSmHdEXjublEqimFJwRJ+YToqKVnBLiopWn5hOc1iTk1+KilaDYJqQY4+FWJZsj4VYmpBjl2yDiVp7gVKGWnuBUpaaYnZdlppifIBIdWp8gEiWmmJxd3J6V3yASHRvaHBNcnpXgnJuflRocE2Jd2d3TXKDUIGBcoNQkqNwepmSo3Byg1B/n52kcomQXomkiZBep61/jK2nrX+DiVuLrIOJW6etf46hWGJmWGJmj51YYmZ6gIKQi3qAglVbXY99VVtdeoCCi3w6PVJWWW6LblZZbjo9UpNZdnqAXF9yp0ycoKaEkIi2VImSkWdza7VUX2hncXuEm0NQYGJfaGeMN1VlZ2R5cq0rUWRkeoeRrEBRZGRWZWCVYlZlYFFkZJV1VWRfZ3BxpHRfcG5PWFmtbmFycE1SWLBiTlJXV2hkqVdMUFVOUleWZUxNVFJTWpVrUlNaWV9fo0pcY11kamqpM2lwaldjW4QoV2NbdIB4bUV0gHhXY1txW4SXiFptXoJeWm1ehJeIlmppd2ZbaVScd2JwX2l3ZpV4XWpdjJmMiFGMmYxdal1wNXBqcIyZjGY+V1FXcGpwc1FoS0V2WVOXanZZU4Jya6ZRkZF9YkVBrSFqalZdTUYFBVZrck1SVwYgX3R7b3R57kpqcHJPS1DhU1RaXHR1cd5DaVVQSUhSAzBvW1aCcWEUMWRhXHqJePwjYl9ac4Jx9EBdW1N5bl78VmhmXn5zYwJQT1JDZWVSBD9jZldWV1P8IGlvV1hcUswKZGpSX2Jbhg9fYltXWlN1CVdaU09VURIJZ2xcWlhONwpdYlJta2F4IG1rYVdVS4UqV1VLenVSdyZ6dVJXVUtqOo6JZnp1Um1Ain9MjolmdyeEeUZ7cVCrM5uOW2NZOLVocWQxkIpExXhkXk2Zk03ch1tVRI6GTOOZVFFMiIBG45xMSUR3d1XklWVfQXJ8TOp4dW9RUUxIA1V0alVwekoedGpgS42LVSOWaks7kotUI6GKa1uXjUcoi5h3RHFgSDtcp4ZTjHNPYV9/gk2nhlNxZISHUoB5RXZWgHlFhIdSelSIgU2Ad0CEZ4B3QKSbZIyIpJtkgHdAip6DjFmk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XWSHTERLWFlgbYJZWWBtREtYgVtiZ29ZXmaBSVleZmJnb3Y2YlhbT1RaY1ZdU1ZgbmFiblZlYl1TVmdhXGtoVmVid1JWamNugnuJWG6Ce1ZqY5NiZmpealxbnWJjZ1txhGujS2dgWGNnW4ctaGFZYkxQYU9kTlBlcFROamBKTHppZC1DX0tOemlkFyRhTVBwWFRAB1VLVWVUT9wSUkhSd1VN31pkTlKKaGDZhGdRVYN1bM90bWRbQkRVwE1pYFdHREy0LGpPTFBNVasoaU5Ldn9Xtkt1a1NJR0y/Rn1zW2BTTdcPcm5XYVtPPClrZ1B0eGNALVlgXF1hTDQhUFdTYGRaFBlHRVI1PEboMT48SVZdWd5YOT1IVVxY32JITFc8P03lb1VaTHd3VfJwYWZYUE1VCmthXlt5eVcjek1KR3N0Wy6BVVVZXl9GLWpUVFhtaE4qaWBeVGZhRytiZWNZhnxYMUuCd05rZmY7TIJ3TmBfRDhgdW1LkX5YL2Z5cU9dcEQtSmR3Rn5xSCk9ZXhHho1MMlR+iEtqb1JEbIKMT2xoSUx5cXNQgJJaSXdmaEWCclBFbm5dRYZ2VFFbiXhgbl1FbWmDg1OJeGB4cHp6SoKFXHBlgoVcZmlAaXtmaUCChVxtmnBwPKGhbXK2oaFtcHA8dcJ9gVWhoW15uHp+UnuCWICRe4JYen5SiFd+hVtteVePMG15V36FW4EvdIBeholgelqGiWB0gF58c4SHXnN3VIaHc3dUiIxpipeIjGlzd1SFkaWZVYiMaXx5mY1JpZlVhlmChk2lmlicX42RWHh9PaNVWGNpaXR6aKppdHpYY2lmfW53dml0emVNbHV0TldgaCROV2BsdXR+LGZveE5XYHpnXmtzgI2VdH2AjZVea3N1h36Lg257c3t7bntzfouDiExwfHhRYGfIH2BsaFFgZ/pOcHxqXmpqAU53g3FXY2P7GV1obneDcZIgYWxyXmNpnS9pcm9vhImrPGRtalZfaKxTUFhfV2JlqltRWWBMVWCRTkxVYFxlcHxvXGVwTFVgd4lxZ2xlW2BzhWVbYHFnbHZgZVpcYFVXfj1gVVdYYlltQlhiWVxraGNjbXduWGJZaFldcm1ofXh+O2h9eGxeXZpDbF5daH14llBqXFtsd1uKRWx3W2pcW3cvZXBUZE5QXEFrWVtzhVdTaWRSVG9eW0RgcFhUYU1QN0VqUk5VS1VQKlJLVWpSTpgyT0hSgGJMtl93VU2SdF6/gIpoYGROUrV/g3VsZ1FVpXtuYFdbU0udeGhQTG5gV5l9aVFNZ3VWnnd2f1dpTkulRXqDW3R4Y4gVdHhja2dQVy1dYUxtclY+PVFbVmZrTydNR1FMUFdTEjY1PEZRWV3gOEdOWGJrVc5OVl1ZPjxJzjpVXFhmb1nlOnd3VVVaTPRVeXlXYWZYAmBzdFthXlsbYl5fRol4USlcYFRYhXRNHzxnW1+Fdk8hQ1hTU4x9Vixma2ZmgndOMniMeVNnXEwzeJF+WHVtSy+GhXhPlWZWKYp+cUioclcmcGhtUKVvVCVcam9SfohLNGFpe0OCjE9GcYCSWm1vUE93dX9PZmhFUXdrdUWSlkRRdWxgP6GlU1hqhXlYbGA/bWt/fVCFeVh5WoOBVIiKXHBLiIpccnRGZ2tydEaIilxnlGRlP4WGYGujhYZgZGU/cpmBh1t7gVV+jHuBVYCHX4SFgIdfa3JKhXJrckqAh1+GTGZxUnyHaH06fIdoZnFSdWB3fV18h2h4b3V7W2VnRIWJZWdEl5l2hJ6XmXZlZ0R8m7OrZpeZdnSLoppVs6tmfWqTmFh4fT2YeXh9PYKGTaCGUmBjaXR6Xo1TYWRud3ZUYWBqcElXXEIzWWNpQElcIBxTYWZYZmtnCFhma2hzdnNPaHN2WGZra3tueXx/joltiX+OiV1sZ3V7XWxnf46JhVZUY2pue3O9MVFgZ2BsaOlYXmpqcHxq61NXY2NwfGriMU9baXeDccoaVmJwWF1iziJeY2lVWl/SNltgZmlyb8w9Vl9oZG1qwTxUXWZKUGKWLkpQYlNZa3NfU1lrcmBgcIhyYGBTWWtvgHZkZG1nbXdQbWdtXVddkCZdV11hYmldH1doYm13blFlYXJsWWVlTlhyhnNYZGQsCWh8aWZUVsU3V1RRaHxpkSlxbmtXVFFnPm+BU2dVV1I0c4VXa1lbRDdvXltkUlRRZGRTUHRnYVN8YFJTalJOTlJjVVZWS01lOVZLTWNVVo1JYFVXdWBUpFaAYkxPSFK0apJ0XndVTbKBf3JuZlZWppRkV1ODdWyfoVtTS2dfV5mjZ19XW1NLmn9ndVZpUU2fQWd1VnZ/V5wZbXJWZmtPehJma09RW1YtLFtnXUdRTB9oSFRKXWtLEV1BSU1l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XFPrXXNlWnhzT/Flb2FWiYRgBHJoYVOLhmIWg25nWYuGYh2JZnBZYmFJGWxpc1yHjEsnKIiNT2lzXHdCkZZYbIBhgmlsgGGRlliGcGZ6W29vW3eDb29benpmcpt6emaCf058joJ/Tnp6ZoVqiodWpZRIdDSllEiCgU1GQKaVSYVvTDtOjH1WoptPM0eCc0yrmF87OHR2VYJzTHtRdXdWhI16j7KEjXpRWkeVw1FaR4SNepm3j3hbZ2pPnJ+MdViJeEakeIR0R5KBT7hfj39Sf4FEuD1/g0qMkFeTLYyQV3+DSn1XmJlagYJDe2GBgkOYmVp7UISGP6KkXXQ8oqRdhIY/eD6Ql1WmrWuBYqata5CXVYNxp658pq1rg2Kss4GPmV+DYI+ZX6yzgYZ7n6lvk4pHhoeTikefqW+Fgp+WU5OKR4h5X2ptU15hbHlTXmFsdGlzdmx0aVNeYXh/dX1ybHRpfYpvfXB1fXKFk299cGd2c4+AZ3ZzVF9jokRbamdrfXPWNmJwcklQZtpCVGJkYHNzxCdOV2JUYmRqQFRdaExWYmNqXmh0VF1oa11WYGxkcH5+VmRwfkBMWoxdQExaZHB+mFxba2RIVGKgTlhoYVJbXIxUUltcYmtshHdia2xSW1yLempyZ19nXJJiX2dcanJnhE9SYWBfZ1x5XlNiYVNfX4BeU19fXGhoi1dcaGhTX1+URFNhY0xcXp0xV2VnYGpuhCJgam5MVmFhOVFbX1tkZVBLUlhaWGFiP2VWXF5gam1Ba05SXVxlZlZdTlJdY1hIenxjWEh+c2OCmH5zY2NYSHeTY2RiU1RSaKVTVFJ3cWdgtldTWFhSSGCMXFhdZk5SiUBmTlJ2XmKOO3ZeYmdoT2Ird2xdcVtfTkd6b2BrhGBYTGiBXXpvYJU0dY5qhm1bs5CLinBqUT+ys25tU3eIYrOraExDl3dgwoV6XlWHc1LbaXpeVYdzUu05dlpRloJhC0CWYFh8aU8GaZpkXHxpT/l6fV1UrIFj7HZ8XFOsgWPjdnhzT5CZWuZ0iYRgb2FW/2CLhmJuZ1kjcHBrR4yWXCt/YmFJmKJoH25sa1OIjU8dS4WGT5GWWFQujI1WaIBkd1ZogGSMjVaIaGJ6XnRvXYdpdG9dYnpefnJ6dWOOjVmIiI6NWXp1Y42VgoFNnpdLiHWel0uCgU10QqKbT4x9Vlo0q5hfgnNMTjKWg0p0dlVgM3Z7VZaDSohteH1XgXxolrSBfGh1d1abvn55ZZeBT6C1kHdbUVpHppmIb1Obk061c4l4RpiQS8drkoFPhHRHzkB/gUSPf1K3BI6QU3+BRHxHoZ1ggX1Ag3KBfUChnWCEb4OER5CRVHxWkJFUmqNifVSao2KQkVSDeJOcW5qjYoSKmpxZnZ9chYCdn1yRl16MeJGXXp2japCFnaNqhYRFioiFhEWdo2qEgY6NToWERYJ4WWRnXWhrcYFdaGtkcWR1cGRxZHJ/cnZgcn9yZHFkfV1ufG9gbmGKbGBuYW58b5lsWWRob31ws0NUX2NndnPaQEtSaFtqZ+A+SVBmVGJk+xtMVmJUXWg8OVhibkpRaklRUVplQEdgW09tdoFRWmVvW2d2gExbZXpmTFtlZ3aAhmpgbGhMW2WPbWBsaF5pZ4ZyXmlnaHNxgHloc3FeaWeEbmpuYl9jV4VWX2NXV2tod1RXa2hfY1d5Z1FlYldraIdvUGBhU2NkkGdTY2RPX2OVW09fY1NjZJZRUWFlW2RlhDtbZGVRW19dK1hhYlJYWjouWGFiXmdkKUdcZWZOUl0wUFlfYU5SXU9KVFpcZ1lOeHxnWU6Acmd/nYByZ2dZTnOYd3FnWFJIZKpYUkiGgW1cvFVUW2NeSlqoWVhfZlBUZ0pmUFR2XmJfN3FbX2hQVEVUg2tRYEhMRm6GblRrVklTZWZ2VnmJaZgxeYlpbEk8uJGGbVt1jmq4vWpRP4uKcLW3fl5Hh4xjuXuXd2BoTEPBQodzUqmrZqMcloJhjpBLUhF8aU+cnFYTOnxpT5KSTARdcm5NoKhh91V3c1KJkUrqWZCZWnhzT+pqlJ1eiYRg/1SMllxwa0cvWJiiaGJhST1ofn1TkZRPMk17elCFhk8pPHBsS4yNVko1hYFgcGxLb0lwgWCFgWCOY2t8W2ljUpmHaWNSenRjj4N6dGOMi1eHioyLV3p0Y4WKgYBMk5FKiFaTkUqBgEyUIZ2bVIaEWogehoRanZtUdjN7eU+GhFp6RGt2V3t5T5VccXxdenBPoouMclt4fVemnJJ4YZ+YWKmgl4FPfnllr42jjVuQd1u7bZuTTohvU8RWmJBLiXhG0zKZklB/gUT3GoyFQ5mSUIYmjolThH9Ji2aEf0mOiVOMbomLSJCST35TkJJPmKJlblyYomWQkk91cpGbXpiiZX+AoJxhlJBVh4aUkFWjpWWOi6OlZZSQVYuMlZdXjIhCgIuMiEKVl1d4kZGNR4yIQn+WTldiXmdydIBeZ3JOV2J4Z21+cF5ncnhIY3RmbX5wfTJlcW1RXVmOM1FdWW58b59CS1RgXWdyszNRWmZZZGjJLEtSaGBpctghT1ZsVl9oJx9KUWpgaXI1S0BHYFdgbz1TRk1jbXaBUE5JUGZYYWplWlhhaklSW3FfSVJbWGFqfllQWl1td3qIWW13elBaXYJldoWEbXd6fnGBkI9zfnKCcHN+coGQj4JjZnFlc35yelpbbGhTZGB9WlNkYFtsaIdiWmVoS1ZZiGNLVllaZWiMZ05eX0tWWY5nUGBhXmdkglJeZ2RYYWJaHV5nZFhhYhIzYWFhWGFiFkBZWVldYF03Ok5QU2BjYF9RW11gTlBTenxiWlR6cmx/i3pybGJaVG6JhoFtWFJIX6VjXkppd2JZuFhVXXB+aVisU1BYYFxfWW1oUFRxW19PUWBITINrUUZra1ZJhm5UT3Z+aVxmVFRdcG5cR35pXIk5fGpVZlZLs3VsSTx5iWm1pIpnWoCNXK6gbnNKgY5dqG2HjGN+XkeiTo6QS6mrZpJOqatmjpBLgkGcnFZ8aU9EFJKSTHxpTxM4oKhhcm5NEy2JkUp3c1IDG5CRR5CZWuwsnJ1Th5BP8ySanViHkE9JJZGUT5enZVxRc3VWhpZUYEd0dld9hWJdMoR3WXxvUWgzfG9RdYNkh0N1g2RSX1Chc2FvUHCBYKaba2RWgX1jnYpxalyIglKMd4iCUnFqXIZthX9PqZ1PkTypnU95f1O2HKWZS4h+Wo4YiH5apZlLb0B4bkqIflpsUXh1VnhuSpsudHFSbXBHtmh6cE+Dhl2xfX91VJSaUq2Fn5hYknhhrHSblFSXgU+qVIySTqONW58/jZNPm4ZLkx+bhkuZklD8B5uGS4x/Sp4XjoNQm4ZLk0uLgE2RkFGPXJGQUYuATXlVjItMmKJlYnKSm1qMi0xleJSdXJiXWXRumJdZlJ1chHycm12aj1yImpqPXJybXYGvmo9coY8/eryhjz+vnU13xK+dTaGPP33ES1NkUlprd4hSWmtmcnJ9bWZyclJaa4NNWGRkZnJyii9daWdWYmCVHlZiYF1pZ5ohT1lkXWdylSddZ3JLVGCwIVZfaFFaZtceYGlyT1ZsFRBXYG9AR2A4J0tUY2VseEUuSFBhTVRgYTNMVGVZZGh2XFlkaExUZYJkUFtfWWRojE9WZWJwf3yJNnB/fFZlYndIgJKKcH98dmV5i4Npc2p8dmlzanmLg4J5aXNqXGxthWpcbG1pc2qIW1VlZmd4coReZ3hyTl9ZgW9OX1lneHKHfFVpZE5fWYiBVGhjYGVjfW1gZWNVbmxdL2BlY1diYBExXWBdYWFhEi1gY2BOUFNcO1FRU2NjZXB1Y2NlUVFTfoJiYVOCgXOBe4KBc2JhU295aXdiY15KYJVwfmlYVV1domBcX4iYeF6eWFRXc25qXYlkWGBgSExWYVhMVGtWSVhSZlRUWExUZl9tW1twU01raHBTTW1bW35OblFLblxHn1tmVkt8alWjh3RkWY2WY52ZgI1cimdanImBjl2IiUqafoiJSqeoaZGEp6hpiIlKiHigolGnqGl2M6mrWpefVjAhrrNdiZFKQyaUmUOus11nOZCZWIeQT4A7h5BPmqRnnEGXp2WHkE+aToaWVJenZYdefYVihpZUd1pxeVZ9hWJxQ2h/Z3F5Vn9Gb4ZuandokWJqd2h8b1Gge1JfUHWDZKuQcW1Tj4VjqYKBfWNxbVOabYyGVIF9Y5N1iYNRfYNXl2l9g1drdEudQHl/U4uEXIIqi4Rca3RLYk13cEiUj1pVbX5rUYWAS1FOfWpQbXBHhCBtcEeDhl2ZQIOGXW1wR5ZJlJpSg4ZdjjSMkkqUmlKJJpCTTpOWUYksk5ZRk4ZRfSaThlGNgEtsDY2AS5uGS8IIjH9Ko5FVpR+Qg06OklmRN46SWZCDTnlWhYlQdH9JZ3p0f0mQm2Vlf5CbZXR/SW5xnJZQkJtle3umoFqVilZ/oJWKVqagWn3Io5hktKJSeti0olKjmGR53LOhUbSiUnvZSFBjUVlseZBRWWxlb3iFaGVveE1XYJRUTVdgZnJynkJHTlhbYGamLk5VX11pZ6UmT1ZgXWRumCRdZG5PWWTAIGdreVJbZ9A0W19taHNzxytlbHhZZGTFEk1UYGVseH8MTlVhVFtnhEJUW2dpc3eHj2lzd0tVWY6dS1VZaXN3k4RfampLVVmNUlplZZGcjnFJkZyOWmVla150f3GRnI52bmpqbFxcXoKCXFxeampsi4ZXZWpcXF6MeFJgZWZzbYVyZnNtVGFbhIFUYVtmc22HkllycFRhW4eWVW5sWWRifn5ZZGJVbmxoO1diYGBlYxgWWV9bV2JgEQ5bYV1eW1ppU15bWlthXW+CYV5dZWlfd3ZlaV9xdWt8ZHF1a2VpX3FedoZmiJh4ZXCImHhgXF9jgnNuaomUdmORWlVRe35xX5pfV1hYTFRciWBYWWZRUGxiZlFQemVkd2d6ZWRmUVB3aG9ZVHplZHxhbVdSZVNLkGllU0txX1eblXFfV4yWZZ2ujZZjdGRZoqWDjFmlqU6jlomJRaurZ5iMq6tniYlFinmXn1arq2d5TJGZUK6zXV83mp5Og4tcX1Oank6UnE1qdpScTZykVXxunKRViJBUm2uapGeHkE+ifIeRVJqkZ5d5joxWh5FUilaPjVdyi3CIRHKLcI+NV4poaYJnZXFdjIdlcV1pgmeVf2FtWYN8VKNthXtZYW1Zm1qPhWOCf06OaIJ/TpOQX5GEk5Bfgn9Ok5V7hFtrdEuUgmt0S5SPWolWlI9aa3RLZUuFgEt+a1FMb3tmS4GEXUl9gGtQbXBHT2aIhVZsYzxST398TZSaUkxIhIlJhndQO0GIjU16d0gnKZ6dT4uKTgcTm5pMkI9T5A+Vi1CEekvVEpaMUYR6S+samIZKjH9K5ByjkVWMf0qdHp+YWJGKSoRekYpKfHVLeXx8dUuXkGZwdZeQZnx1S21slJRQl5BmcneamlaPg1N4lI+DU6CUZHrEoJRkwrBketnCsGSnlUl62aeVScKwZHvQR09iUVlseJZRWWxHT2KNU1FaZkZNWqlMRU5aZW94rlFNUlhNV2CuRVtgZkdOWLE1U11gTlVfviRXYWRLVF3KLFVeamFqc7VGUltndol6rkdoc3NbX22vIllkZGhzc4AUVF5kWGJogktYYmhnc3OKj2dzc1hiaI+tZnJyanJ3j6lqcndVXWKIg1VdYoeQeXJgh5B5VV1ialx9hm9iaGp6ZmJoan2Gb4iLV11faXhzipxpeHNXXV+GjFloY2l4c4OBXWhabHdpho9sd2ldaFqIoWB2bVhuZYajWG5lYHZtgYleamZYbmV5Q1xoZFdiYIAdV2JgXGhkfilUX11kY2JrZWRjYlRfXWZ6XVxbbW9maGltb2ZdXFttVnd5cG1vZmhIdYBiiJh4X1CJlHZzbmpgaHt+cVpVUWSFWl1QdoJuYaFXVFNpdWFfqWBdXHpkUWuLemRRYF1ccIeDbVp6ZFFyfnZmXYNtWntocGBXUFhLlGxQWEuCjHCflXiAc2VTS6GtjJZlcV9XqJ6GkF+zuGKqhqWpToaQX5lut7tgfoZXhGV+hle3u2B5WoOLXHp6SnFZenpKmJhoanSYmGh6ekpqiYKNS5qlY3hnmqVji4xSnWGIkFScpFWjfImRVZqkZ5yGkZpbh5FUnG6Wn2BqfWGcbHybfWaFZ5OPZoVnfJt9jqJudVdmhWePgnZ9X4N8VI9Ng3xUl5BoeE2XkGiDfFR5Y4eEU5eQaId3kY5dd4Nfjo93g1+Rjl2Qj215VYCDXIxhgINcbXlVZTaBhF17ZktBXoZ9Vp6YUkB+bGM8h4hgQIOOf1hvcEg6foZ3UHFmTDGCendIiI1NJnJ8eUqIjU0WVYuKTp6dTwFKkI9Tm5pM60COhFVsbErYOoR6S5WLUN8vlodIhXVG5CWcjU6ikWCoIZePUpyNTo9clo5RhXJMhnSFckyWg118X5aDXYVyTHNQhoxgdnxQdmR2fFCGjGB6gZZ8TXZ8UHqmnoRVvp5Teb2+nlOehFV6vLGRRr6eU32uSlFnSlFneqJKUWdLUl+IWEtSX1FZbKpARk1aUVpmq05XX2RFTlqqRU1VWk1SWLwuT1ZjW2Bm3i9RWGVQW1fNJ0tUXV9qZp9XYWpzS1RdmV12iXphanOKNG6Bck5ZVW82TllVboFyfFdZZGBKW02LgUpbTWt8boyna3xuSltNibRibHJrfG6Dn19pb1lkWHh6WWRYeoV5em56hXlTW2KHhlNbYnqFeY2jV19mcX9yhqBxf3JXX2Z7jV9tYHF/cnx6YGlWeYJviI95gm9gaVaJp2FybnmCb4enV2hkYXJug4dbZ2FXY11/QFdjXWFkYXkyYWRhXF9cckRcX1xrZ15qbGtnXlxfXGV1amZdbW9mY2hdZ2Jocm1oW2hybXmIY2dVeYhjaG5uYFV0g15oclldXHaCblpdUGNzaXVhV1RTY5lWUFRue2xisV9ZXXNmVWejc2ZVX1ldZ5t2aViKd2hnj4p3aHZpWHFse2hZindoj2JkblKIiWGcfIKMcFBYS56Fd49ieIBzn2mHn3KzuGKUWLO4YoefcoBmm6BKs7hid22wrl2SkD94Z5KQP7CuXX1qdHtUkpA/eIGCiWJ0e1RxkGyBWoKJYnx+cIVei4xSj3yLjFJwhV6XiJaXXYuMUpmPk6Jrc4NZoYODklt4e1SjgWp9YYOSW5uNboFld3hAk453eECXmGCNZZeYYHd4QHY/joZJl5BoZFGjm16OhklpXY6TX3+EUHlnf4RQjpNfg399hVh/hFCGf3+HWo+JQ4RJj4lDgYRdUCqemFKGfVY3XIeIYGxjPDh6b3BIq6hQN4NxZkyZlj4vjHZrUZeNXimXg3NIiH5PJniJeU50cVQRUY+JTG1yTPhkjohLcndR7GdyclCQj1PgWGxsSo6EVd5ChXVGfH9O2CyUhFV/cFOzKaKRYJSEVZZDno1cn4NfhE2fg1+Td1N6OpN3U5+DX4EvhHtSjYRbiViNhFuagUuHepqBS42EW4GCln1Hs4ZHe3+zhkeWfUd7dLCDRLOGR4FjT1ZtUFduhaRQV25OVWGJeE5VYVBXbopQUFdjVFpcik9UWlxaYGKSP1pgYlZaZaMfTlZbUlZh0RBZYWZSYFOkFFBbV19qZo9TX2pmUFtXil5qfHRfamZ0RWp8dE5ZVWJPT1tTanx0cFZLV09TXlqHYlNeWktXT4mGW2ZiU15ag51UXmpibHh/mGJseFRean+LXGhegIyChpeAjIJUXmqLp1ReaoCMgoypVV9rbXtugYlte25VX2tmWGt5bGBpVmApaHFag4x1jU6DjHVocVqMimFuZoOMdYmZWWZeYW5miGxXZmNbZVygHVJhXl9hYH0TX2FgUmFeZjpeYF9eX11rXl5fXWZnZW5nZmdlVVtbbmNVW1tobm5wZ2hublVbW3J7aHJZhI51cXmEjnVocllwZW57bISOdW9kbntsV1heaoFXWF5ue2xmnlVWXHNnU2Wcc2dTVVVVYJZ/c19tYlBdj5Z8Y3toWWNzhmxTlnxje1yDhFyGbFOGZIiJYW6MbohlboxuiIlhgWFwjnCpq2t3fKmra4SGRnOQhIZGqatrdIWlpmaBgkJ+cIGCQqWmZot0hoVYgYJCho6Ih1p7glh8o3uCWIiHWoCreYBWfYpZiax9ilmMmWiOoYyZaH2KWZaVgZFnZnBUoJBzg1mTomuhfnh7VIOSW5xie35Xe3dLk1J7d0uFgVWDQoWBVZGGRmc6kYZGbm5MVEOkmVl+dkdXR6OqaX6FRGhYfoVEo6ppd4B1fEqDiliAfYOKWHV8Sn9AkIpCfoJUTTqYkkqHiGA/a6uoUG9wSD98mZY+cWZMPHiXjV52a1Eweoh+T4NzSCt/cW5RiIdXMmF0cVSPiUwiKm1yTI+JTPRccndRjohL7ntmeEySjVXtcGp8UIiDS/BWfoFQhXVG8Tt8f06FdUbcIn9wU3x/TooOgHFUn4NfWiOZgmSFfFU8EI53WYdvQ8QffGw/po5ioEyYiFt8bD+Qa5V/SpiIW4lpk31IoX8+gUahfz6TfUhyJKOBQLufWjgaSlFnU1pwkXhTWnBKUWeRXE5VYVNacIlIUlllWF9bhE9YX1thaGSET2FoZFhfW4JFVlplYWhkgj9SVmFSYFOFQVJgU2JwY4ZeYnBjUmBTgl5ncm5icGNyQWVwbE9bU19CWWVdZXBsakdNWVFZZV2IU1JcX01ZUY1pUVteWmJ5g29aYnlRW158alNbcmJuan18Ym5qU1tygptmcm5YYm6Eo1hibmZyboacV2FtZHRremhkdGtdcnc0QWl5cHJ+eBc4dH5na3lsqhqEjndeZGCUal5kYISOd4yQXmRgWGJZi1xYYllfYlPDIltlXFdmY9kqVV5fW2VclgxZYmNfX1+OKV9fX2dnZ5A0Z2dnVGBagkZUYFpnZ2d5b11pY1RgWnqcYHRhbIBtfp9sgG1fbGKDiF9sYm98coV3b3xyYWFhfXZhYWFvfHJzhVVVVW1iUGyEbWJQf3NfYX2IfWtoXFBbfpeAY4ZsU2Fzm4Rng4dZcHGDh1mZnW92eJmdb4OHWX1zhZxybYRagXJthFqFnHJ6gJWZYG2EWnSSio5VlZlgeYmJikuXmFmJepeYWYmKS5OCipBUmqBki5SaoGR9iWCDp32JYJqgZIO4dIBXfYlghr1neFSAkW2LpYCRbWd4VJmaa3VZjJlooaRmcFSBkWedimZvVmx1XI5KbHVcgoJgaiyCgmBsd1VeNG5uTJGGRk07fnZHpJlZN0mYkGF1e00xUZ2hZn6FREFJgYVKi4pYYEp5fU+BhUp7RX6CVIeEQ38zh4RDdXBKW1GQjUyrqFBOg5iTRnqBT0yJnplMioY+S3OAf0+molo9WYiHV3FuUTVReYJadHFUSEVia0OEiFxfJHNwP358Q+8we3hHiIZN7l+SjVVmeEz2Z4iDS5ifRAZtfoVRg4dOEnN4f0t0eD8bW351TnR4PzBFhXxVc2hMM0F5ZVCZgmQPM3llUJh/W+g8h29DmoFLvyemjmKHb0ONN6yIUqaOYoZDqoZQu59adTe7n1qjgUBUNrebVqOBQDNRTlZlVFxrgghUXGtKUWfRHk1SWlxlYr0mTVJaWWRWlDZZZFZlcGKFWGVwYllkVoBtV2BfZXBig3pUXVxXYF+Ge1ViWltoYIZ1W2hgVWJahWFdZFxYX1eBRVhfV11kXHZCUl1bTVhWdlRNWFZcZGmEaFxkaU1YVoh1Vl5jUlpwhnZSWnBWXmN+aFFZb1tmYnaAW2ZibHdzeKBsd3NbZmJ8plNobWx3c36kXXJ3U2htd3ldaWNpeXA5NnJ+eFZlbBgdeoZybXprnjJ2gm5nZ1+Uf2dnX3aCboylWVlRZ2dfhnJnaltgYFanI19iU2NjW9dKVl9ca2tjzUFcZWJgd3HNQGJwclliY846V2VnX19frSRXbF9XZWeCWVluYWd3bIGRZ3dsWW5hh5xqem9ldGONlWV0Y2p6b4yLbHtqWlhZg4BaWFlse2p5h1VTVGhcUHaJaFxQfnJmdHl+cmZoXFB1d599Xn5yZnp9roxtiZFifoWJkWKujG2Af4mRYo+ha4dsj6FrdohSkE92iFKPoWuPNZOZX3aIUoBFhYtRk5lqhGKTmWptc0SPcm1zRJOZapJ5kpNZbXNEjYCam2FzhF6KhXOEXpqbYYqScIFbc4ReiJ9ufFxxf1+Ok3F/X251S5+iWWBFgJFtpLJ9hGlrdVmelHB7WX2EaYdObHdVgoJgWT10fVJubkxMRHeAVZSkYj9JdXtNmJBhMFt6gFKdoWYrYYuKWHJ7UihWg4JQqqhTHUx8d1GNdkwbOnVwSoeEQ1QmeoFPdXBKZ3B6gU+Yk0ZYkoqGPp6ZTFKQpqJadHdEUm98eUiIh1dLR4aDUnmCWkc1hIhcYmtDXDhtcUWEiFxvJn58Q5SOSOcSiIZNe3hH7ymWnUKSjVUKR5ifRIiDSxeCg4dOrq5CIJp0eD+mq0stjHNoTJOYODdye3BUeWVQNFKMc0+XfV4ZO5h/W3llUAI5rJNdh29DBx2agUusiFJbGKSJVpqBS3MppIlWu59aY0u6pmmKe1RUadjEh6qNTUJ5Vl1qcnd/XBJMU2BTXF3XHFNcWVpjZMEuXGViU1xZm0BdaFxcZWKJZF1oXFBaXoV1UFpeXWhchnZQWl5SX1WGblJfVVBaXodXVGFXWGRah01YZFpcaF6BVlxoXktVW3ppS1VbXGhecm5SXGJ1f4N5aHV/g1BaXoFwUFpedX+DhXpMVWRSW2qDdlJbalFcWHKNUVxYZ3JucqBncm5RXFh3nFJnbGdybnmcW3B1UmdscpBZaG9bcHVlT1ZlbHF+b4pAcX5vVmVslX5temtwcl6SsHByXmRmUozDZGZScHJehqFYWE5kZlKMV2BgVmJpYcRFY2NbX2JTyExra2NWX1zcRGB3cVZnZelCV25oUWJe3SJZa2FXbmiUN1hqYGN1bZFcY3VtWGpgl2xecGhufl6XeG5+Xl5waI16e4trX2Bef39fYF57i2t1lldYVm9gUXWgb2BRh3hpepiHeGlvYFF+nKh9YYd4aYSmrYJmi5FjiqCLkWOtgmaPgpiecIuRY5ldk5xRenlNujKao1h1cVLfRIqTXHVxUtMugIlSkZZWkjKRllaAiVKJVYeMTHGDbYhfcYNth4xMiltvgWtziGOTTXOIY2Z7VplQZntWeIholGh4iGhfb0+bgF9vT4KIT6WWbnVLjpRbp5uAh11ZYEWhfoWFU4CHXYdVhIRSlKRiaUqUpGJ3gFVYS36OTJCeTUhRc3xTnqxbPllye1KIi2I/RaqoU2JlPCcupqRPf39NDE+Ndkx8d1ESYX5nPXqBTz5EiIdVfmc9ZIt8e0mKhj5bmHR3RKaiWk+LgoVSfHlITGeEgkt/eERNQImHUISIXFsulJJbgX9IcTCBf0iUkluAFpSOSH58QwAMkYtFiH1JIxSpqT2Ngk4iSK6uQoOHTh6JpqtLdHg/JZeTmDhzaEwzg3hrTaOYQ0BydGdJjHNPQF+XfV58e0s0SYxyU6yTXSREl3ZPmoFLJUGRcEmkiVY+LI1+V5FwSXIqintUuqZpZE6qjU3YxIdQd8yvb6aPQ0KScnd/ZGlxhzRkaXFTXF2YLFNcXWRpcZs5WmNkaXBlkFtpcGVcY1iMc1xjWGlwZYxlVV5fXGNYjkFTXF1SXlaJIlJeVlBaXqIcVWFZUl9VnzFWY11VYVmFUlhlX0NLXHdsQ0tcWGVfa2BKUmNga25xRWBrbkpSY4RAUl1gYGtuk0hOWFxZY2eQRlljZ05YXG9jS1RlWWNnaXZTXG1LVGVqZlRpbl90eWxtX3R5U2VraYdTZWtfdHludVRmbIKRgI15gpGAVGZsl5xfbl2CkYCYsXR5aWNoWJa3Y2hYdHlpkqpXV09jaFiRi19fV2NuYqNcYmlhYGBWuEpeZV1ba2TfM1ZnZWB3cQA1VmdlV25oBx5RYl5XbmiyKVxtaVhuXrBTWGZXbYNzsFtmdGV8jmapUnOEXoCRa5FIgJFrb2hiemlvaGKAkWt1lGJbVW9oYnahdF9Tgm1hd6KCbWGthGp6qq2EaoJtYYCzn3ZcjZNnipyNk2efdlyWaH2DV4uRY649g4JWmJ5w3UN6eU2ao1jnaHVxUpqjWN07dXFSkI5VfCqQjlV1cVJ2YoqIT2h0Und+aHRSf4tpeXx/i2lodFJ9V2+AX3+LaYg9antaeIpklFF4imRme1aibWx+WI+XW6lvgohPX29Pq1uOlFtudUucQ4mJUo6UW4NYgoJLkJ5NeGCQnk1+jkxkUp6sW3N8U05ViIticntSSlRiZTyZqGlhOZaWZGJlPIsXf39NpqRP9CiEd09rb1APRnlsRIiHVUFFfYFTYWVGX4ODh1lwbUlZioF6RoKFUk5/f3hEhIJLTGeBgU2Jh1BWTYSEUIqEVHFEioRUf3lJhEl/eUmKhFSCJIh9SXVtSEAYjYJOqak9QyyTkE+urkIvS4mGRaarSyV7pJlEg4NJKH6jmEN4a003YH59TXRnSU1bfHtLl31eSnCIck2DgUg+cY54U391RDNvj3RNnJJhL2iPdE2fmGM8OYWDXI90TYUzgH5Xpo9DgUOmj0PMr29WS6OMQMyvb0B2YWl6YWl6klBhaXpUWlqJTFRaWmFpeoJUWV9fYWtigmZha2JWYFeGb1ZgV2FrYoxWXWRgVmBXkjBjamZXY12SGldjXVNfV7InVGBaW2dju0dSX1lYZGCdMFdkXkpSa3Q1SlJrV2RebitOVm9IUWKQG0hRYmZ1dK0wUFlqa3B1rENVXWJhZmufPVlhZlJcaHApUlxoYWZrSzlLVWFUaW5NPU9haV90eWFOXG52T2FpaWtWaW9cbnZtZVFkamZzbY1LZnNteIZzrGBXZF6CkYCxgH+FcE9RRqyXYWdSdHlppZxWVEpoZl6bjWZkWlZUSppxY25iX19XqlFfal5tcGnPI1trZG1waQ4SV2dgbXBpYRdWZWBXZ2CEK1ZlYGBwaaVFWG5eaXlysEhtg3NYZle/PnyOZmZ0ZcYxiZtze3Vnlyt7dWeJm3OBYmZgUnt1Z32Dc19We2deeJt7Z16ne1p2tKd7WntnXnq3oXVUgHtYgYCAe1ihdVSSMYWAXYqQbs4nc29OfYNX4E10cE+DglbdVHFwVYaLYqggdHNYjIZJdF2Mhkmgml1wjKCaXW58XG+nbnxcoJpdb6xvfV2Okldxjo6SV299XXhSgIRJjpJXiTt6glVqe1qcSYGJXJKaVZ1Lj5dbbH5YnDSLk1ebk0yKLZuTTIuTV4FRlY1GjZNPgGmNk0+XnVlqQpedWYiLYkdEmahpYmU8R0F8i0yZqGltO5KUZnZ4SoZKdnhKkpRmiyhrb1B/f09dGWFlRoeKYWE+cG1Jg4dZY2N9elaBekZZcol+SnN0TlWCjYJOfXFDW32HiE6Ngk5rdYqLUX52UXl7fnZRiotRfn51bUiFeUlzY4V5SY2CTl1VkIRUhHRHXEeMjFKJhkVNM4ODSaSZRDVMjYlLo5hDOVWNiUt+fU1IRIuJUHx7S1pRg4FInY9MTHZ/dUSajEk+jpySYY90TTqPn5hjh3BQOHiUjVifmWs+OYF/UpSNWIkpjYteoZA9jlChkD2Ni16FUKWUQaGQPXtCTVRyUFd1ilxQV3VbYl5+WVtiXlBXdXVcW2JeWmZgdFtaZmBbYl59WlllX2FrZoZPYWtmWWVfiT1jbWhYZFyMMFhkXGNqZqU5U19XXGtmtE1bZ2NmdXCsIlhkYEpSa10SSlJoWGRgexJRWW9dbGuaKl1sa1FZb5lIZnV0XWxrkl9rcHVhZmuMYWFma2twdYE2WWJrcHZ0UxtUXWZ4goVbLVdna19vc29MX29zV2dreGJZa3Ffb3N4YVpscmBuW4okYG5bUWRq1l94hnNgW1fPhmttYmJdWcKST1FGf4VwtI9XVU1hZ1KgfGhmXldVTZRzVGBWZmRaoU9ZZVtjbmLDIG1waVllW5oYX2JbbXBphk5eY2FfYluDbF1iYGBwaYliYHBpVmVgpzppeXJTX0/MWoCQb1djU9NwcYFgZVtWzFVvbGGJm3OoQmdkWX1hV4tffWFXZ2RZfYp7X1Wlg2F4s6WDYXtfVXi5ooBeipFfd3iKkV+epXOBIJ6lc2N1bc4nipBuZXdv00pqcE50eFfJQnN4T4aLYog+hotic3hPdHqFhj6srWVsmaytZYWGPmeqgY5frK1laK97iFmLlF1sk4uUXXuIWXI5gYpTeoJVJw58g1uBilNpDHuCWpKaVYA9kppVe4JagEWPl1KWjEZ6P5aMRo+XUnlLnZNNloxGgVaUkUyZllGBLJmWUZmoaVYWg39TmZ1PUSSRjWGDf1NvS5aWZn9/T3l1f39PlpZmd3OHimFjZj1zYGNmPYeKYXRYdndRY2Y9blZzdE6AgldeZX1xQ42CTlyHjoJUfXFDaZR/i1CKllt3ooqWW4F1UXeogXVRipZbcqx8cEyEdEdvnoR0R49/UnB8j39ShHRHe16MilSDgUuBTIOBS42JS2M9k4pHgHNBVE+akU6RgkVZT52PTIOBSGFUmoxJf3VEUGKKc1OckmFEhYdwUJ+YY0SQn5lrk4dPR3KLhVd4dVZRNoWCUYyJWHUgjIlYpZZFgECllkWMiViKYamaSaWWRZF0UFp1S1VwfYJLVXBWX2B6blZfYEtVcHJIWGFiVWBcbyFVYFxga2eCKmBrZ1VgXIZDX2liYmxlhk1ibGVYY1+IPFhjX2NtaKAtWmVhX2pqrDhca2ZTX1edHWZ1cEpSaFIRX3F6UVlvXRpcbndzh4d4P3OHh1xud35rfZGRY2lngIhjaWd9kZGDjHB2dGNpZ4VjeIKFWWNmhjVZY2Z4goWBOlJcZWZweYFZZnB5UlxlgXJlc3hYZmt+e1hma2VzeH5LW2ZiVFpa3E5XYl5gblvaiWBbV3iGc86IYl1Za21ivHRdWVBPUUadZGJeVVZdUo5oVl1SXGNYmjxcY1hjbWa/H15qZFllW5w7Xmpkcnpnj3ZyemdhaVaLiGFpVnJ6Z4xvZXFnXWJgsj5jb2VrdlLMd1NfT2l5cs2LV2NTgJBvxndlW1ZxgWCwXWheWX5kWZRpfmRZaF5Zho98Ylegf2KAs6B/YnxiV3y+mnlcfIlvepV8iW+aeVyDTWx5X4qRX6o0Y3VtnqVzvEVld2+KkG6wOnR4V2V3b4FNdnpZgINadHyAg1p5fFNpk3l8U4GOX2OdkJhfeXxTZpyLk1qDh1hthIOHWIuTWnAyfoJTjZNPJxFwclOgpmJYGnByU4eQUW9Mh5BRcHJTcGiIkVKGjFBraYaMUIiRUnBnhoxQk5dJg2KTl0mGjFCUT5mdT5iZYZc7mJlhf4BIhDp/gEiYmWF8aIySZH+ASH2HgIZYjJJke4SDh1lvc0V2aW9zRYOHWXVVgIJXb3NFcFFxc0iAh1NiXXdwRYR9UmR7hH1Sd3BFdJWHj1WEfVJ7poqSWIh8W3OoiHxbe29Oa617b06IfFtwj4hzSJJ9Uotgkn1ShHRHnkSNgE6Ac0GNJYBzQZOKR2MmkYJFmpFOYTaVhkmBcURiS5uSU5WGSWVbkolKinNTYlmckFiHcFBca5OHT5+Za1h7eHVWpKBaWWuIhWaGe1FdRpqSVYp/VVg3joZJp6BgaDanoGCOhkmNSKWeXqegYJlqWmV7UVxyfJ1RXHJXYGF6f1dgYVFccnJFUVpbVmFhawlWYWFdb12cFF5paVZhYYs0WWJxYGl4ikNgaXhdZmWMJl1mZVJbZ8MPV2BfV2BvuCVfampWX26jKFtmZldpcowSV2lyXG53XR9YanNvg4RoW2+DhFhqc3CKgJSVZGxweJxkbHCAlJWAnmdvc255f4eIbnl/WWRqjmVZZGpueX+PWlNca2Nse4lkY2x7U1xrf3plc3hTYWZ7iFNhZmVzeHh/WF5eU2FmgDBUWlpbZmLaOldeWl5dWMc0VVxYbF1anEBuWlNVXFiJYWxYUWBgVodaYGBWampgkCpqamBWXVKuHWNtZnB4bZ5VZW9oX2lgloxfaWBlb2iSjmFrYmVpVZRhZWlVYXNhuDZobFh1fmvFZ2t2UmNvZcCDc35aU19PtYN5bWNhWlCiiGxgVnltY5WlfGRcbGBWkbZ9ZV2WdWaJvJZ1Zn1lXYHEiGdYe4Vvfrd7hW9YYkyDiVhiTHuFb5JlbIFnWGJMl11ofWNvcVCGZW9xUIOFZHl0g4Vkb3FQdH15f11udFJthG50Un2KWG2EfYpYbnRSdYmGk2F9ilh4io2TT6CmYnZUoKZijZNPfCqKk2pxelF9QHF6UYqTanVjhotLlZpaa3qVmlqGi0tmfX2LWpWaWnJ/doRTlpFEhIeWkUR2hFOOc5qVSJ2lXo9gnaVehY1GiWGFjUahpWqHe6GlaoWNRoaNiIxRoaVqgYmUlFyCgkp7aoKCSpSUXHdMgIdTgoJKb0V+hVF2b0dmU3ZvR4iBWWxviIFZdm9HeImSm1mEjUt7kISNS5KbWXOMjYVgenJNboZ6ck2NhWB9bot3R5aCUpprloJSi3dHmD+Kg0+AeUVkOoB5RYuTWl5SgXFEi3tOblGLe06lk0tyX6WTS4t7Tm1moI5GnZlTcG2dmVOgjkZyhKSgWoZ7UW+LhntRpKBaaXGKf1WaklVYUJ+RTo6GSUBQnY9MinxCLz+RjFSWlFvZEKOeZpaUW6xKU19xV2N1eJVXY3Vfal51dF9qXldjdXA9X2peX3FfewRfcV9RWlunFF1vXVBebZE1UF5tXW9dmDtXZXRTX22zH1dgbGBpeNUmUltnXWZlv0BXYG9QWWWqUFZfbkhUZppISFRmVl9uhTtPW21YanBuXFhqcIOVm2uJg5WbWGpwdJNfamqDlZuAkmdycl9qaoqSYGpzVV9ojoFVX2hganONZ0xYZlxodohiXGh2TFhmfHlrdnxaZWt5ilpla2t2fHiPXFxgWmVreH9XV1tcXGB7QFpZVF5dWH9FXl1YbF1afWtsXVpeXVh+fWpbWGlmV4RxaWZXcW5fiUxxbl9pZleROGZuY3B4bZtkcHhtXGZhmYpcZmFweG2UelljXlpsWpVGWmxaYWtioilhc2FlaVWiQnV+a2hsWKNiYGlWa3ZSoYNya2FhWlCbr2FaUIxyZZjRjHJlYVpQltSDaVyWemiPyZZ6aINpXITHiGxagodtf8WCh22IbFqBqnZ7YYKHbYiRaoJkdnthhZpthWdka059rmRrTnyDZneifINmZGtOcYx2g1p+i2J0hH6LYoydbX+QjJ1tfY5eg6R9jl6YoVR/p5ihVH2OXnuEpq9ij5xthGuPnG1wfU6GdnB9To+cbXtzgYZQcH1ObGeFilSEjmBrYISOYHN9T3x9c31Pm5dPg6ebl09zfU+DkI6KQoydWIF4jJ1YjopChXqGl1KPk2SLho+TZH+DVIuIf4NUk5dehn6Tl15/g1SAY4WJUJOXXnxIfX9ShYlQdD95e059bEVsTH1sRY18VWxkjXxVfWxFbGmGj1qNfFVuYIGKVYiCVHNgiIJUfnhKdGN+eEqUh0mAYZSHSX54SodJnpFTioNPYCiLk1qAeUVJUYCIT4FxRFBkhoRNgIhPZWWJh1Cljz50faWPPomHUHN3tZ9OlotLdXuWi0uonV13maidXY6ES3edjoRLqJ1dcnWbkViYlUpcSYp8QqShVjRPlohOqJdLGWqYll2jpGcEYpaUW5ydYOM1V2R5U2B1eYxTYHVlcWd3b2VxZ1NgdXk1Y29lTF1ZvgxYbWBbbGisFVhtYFVjaJU4VWNoXW9doEdSYGVaY3KvQlNfbWBpeLlKVWFvXGNvtmlZYm5MU1+reFBZZT9HXpp7P0deUFhvj3BQWG8/R16CV1xpcWt4gG5sa3iAXGlxc31oc3lga3GBf2BrcWhzeYqHXWhrYGtxiIFeaWxRW2aFcFFbZl5pbIxqUlxnWWlthnBZaW1icnZ+fmJydl1eZHyIXV5kYnJ2fYFaW2FlVE98VmVUT1pbYXxVallUbW1leHZtbWVfX1d8jV9fV3RxYoSVdHFiX19XhoZsaVp0cWKFamFnYWtxa45pa3FrXGJekXZcYl5rcWuIX1xiXlFcWI5DUVxYW2ZimVFbZmJwdGiQXHB0aFtmYolna29jYmZcjXxiZlxrb2OWuVtfVZJ/c5jWkn9zW19VmNRxXlKegGySxZ6AbHFeUoi4imxYnoBsf613fmOKbFh7mmxzWHd+Y36PY3tje5N7gK17k3teaUN9wV5pQ4mUbne1iZRuXmlDb52AiFiJlG5zjICIWKKxfICgorF8fItWg7d8i1aisXyCuo6XTKavZIGipq9kjpdMhpKFkmCmr2SFi3SBT4WSYHhuiIhQdIFPblmEhEx9flh2VX1+WHR1T4F8dHVPj5RWf6uPlFZ0dU97rHyBQ4+UVnqlfpJXfIFDgKWCllt7hVSIpnuFVIKWW46Pe4VUiI1Xj22IjVd8gUuNVnyBS4iNV4hIdXhRfIFLfERwc0yFb0lxUYVvSXBzTGlghW9Jho9aVlmIe1KBilVHUoR3Tpl8SVpBgW1PinZYcVaKdliplFV0YKmUVY1+YWRFnYhJmHMxPkyHh0/Am1k1aqSkbIaETTtoiINLpZNNUlyNiFCgjk5tfaCOTo2IUHN7mYdHoI5Od3CQgEellVx2haWVXJCAR3iDmJVKpKFWe2WkoVaYlUpyP7CfU5aITjMkqJdLlohOD1yjpGeTlFUHaZydYJaUWwcqWGR+UFx2iJFQXHZXYWqGcVdhakhSW5A/SFJbZXFnrBpMXVlbbGiYGltsaExdWZRHVV9oZmp3nGpcZm9PWGGhdFpjclJgZadrYGl4VltjrHNcY29WW2Omg0xTX1xjb5mRREtiTFNfkItHTmVPVmONYk9WY1dea3daV15rT1Zjd3BbZHBXXmuCd1pjb2VubYWBZW5tW2RjgIdbZGNlbm2BjU5VYlxjcISRXGNwTlVigo9ZbWpsgH1/kmyAfWJfXICXYl9cbIB9gpNaV1RiY2GAdmJjYVpXVH5oXl9dYmljeGxiaWNeX117iV1kXn99a3+of31rXWRefqZubFp/fWt8jl1kXmduaIB+Z25oXWRehHtmcGlaZF2BZVpkXWZwaZNfUF1TbHxzm3dwfXNQXVOVcXV5ZG1xXIhxbXFcX1xPhYRfXE9yb2KQs3JvYl9cT5bGfXFnbGBWl8JsYFahiGyVrqGIbGxgVoySgWhMoYhsfXx9gGRrblJud2tuUn2AZHJ9bIBhe49wfqR7j3Bnd1l9u2d3WXuPcHmydYVnkJdWc5uQl1Z1hWd2ho+WVZyqeYCcnKp5e4lYgrl7iVicqnmEvYSRUJShYIamlKFggJBUhpCAkFSUoWCAgYeXW4uKS3dqi4pLh5dbdWOSkVJ7e1l7bnt7WZKRUn99cXFPfYVJfYp9hUmKklZ5n4qSVn2FSXiseY1cipJWfLF7j157iVSFt3uJVHuPXpGbfYtWj5dbm2yPl1t7hVSfV4OLT4+XW5VHeoBSg4tPe0J1e02MglNvVIyCU3V7TW1hhHpLiHtSWliZfEmEd05DaY5xPpGSUklfg3RXjY5OY1KNfmGYczFrTZhzMZiBYUtGwJtZh4dPMHCunFakpGwpiaWTTYiDSyt+k4dMwrNYPF+bj1SunFZfbJSFSJuPVGttmotOlIVIcE2ekE2jlVJySqOVUqOjUXlMo6NRnp5MgUqenkyroVKCQquhUpqQQYgampBBqJdL/xuTlFWjpGcYHqChYpOUVWQqUFlsUltujatSW25SXGeNi1JcZ0hSXY9uSFJdUlxnjEpHUFtMVWCIOkxVYFRYZZJgVFhlZmp3mY9mandVX2idlk9YYVxmb556WmNsV1xknGtWW2NaY2yZelZbY0BHXZOQQEddVltjjo9FTGJVWGaNbFVYZkVMYn5gWFtpT1VneXRPVWdYW2l7eFRabF9kaXt8X2RpVFpsfIJcYWZTWVF8oFNZUYKIgHqzgoiAU1lReLRleHiCiIB5tWl8fGVkYX24ZWRhaXx8g7ZdXFlpa2KFm2lrYl1cWYJ9YGJZaWtie2xaY2BgYll1gVpjYIGEaXaggYRpWmNgeJx1eF1fZlt7iV9mW292a35/b3ZrX2ZbgHRnbWtUWliEWVRaWGdta5ViVWVcbHxzmntsfHNVZVyVcGpwW2x8c4prYGZRanBbhIBgXkx0cmCJo3RyYGBeTJGneWVRj3tnlJ2Pe2d5ZVGShZWEXI97Z4hrkH9Xc3JXdmdzcleQf1dscXJxVmyAYXd/bIBhcnFWgKZzh2h1glB/u3WCUImWZH2xiZZkdYJQfJp9jFWJlmR9hoOSW4eXaoCRh5dqdYVYgq91hViVoVmFt5WhWXWFWIinkp5WboJPhplugk+SnlaCm4CUYW6CT3+XlpJUgJRhfJmKhkh/e1p8nH97WoqGSIB9dXFQfoNDg19+g0Oan197dpqfX36DQ3eKf5Ngmp9fepN5jVpygEmDn3KASYyaY5GMjJpje4lUn2WeqGODhEWpWIaQS3eATaBAfIVOhpBLby+AiVJ3gE1jSYl+S4CJUnFhin9MkZJSbGeRklKOcT5XZY2OToN0V1BjfmdHqKZfXEqYgWGYczFdK6eWVMCbWS5Cn45Ms6xVJ4Spmj+lk00nlsKzWJOHTCuDrpxWm49UPWKqmFKUhUhaYJOKSaqYUmVSlYxLp5FKXSuPjk+pk0xKHpaVVoeSUmkmh5JSf4pKeTV/ikqSj0x+PZKPTH+KSoo7lJFOiotMiTiKi0yen2BySJ6fYIqLTG1gTFVkXmd2ibNeZ3ZMVWSJl1hma0ZUWYmGRlRZWGZrh3VGT1s+R1OGXj5HU1dhZY51V2FlPkdTlqBRW19aYmaapFpiZlFbX5eGV19jWmJmjXRXXGRTWGCJfFNYYEVIXYmARUhdU1hgh3VKTWJTU2GIaFNTYWRkcoRsZGRyU1NhfWhaXWpNUF13YU1QXVpdandnWlpcTVBde29eXmBXXVl3oVddWXl/e3LCeX97V11ZcsZvgHxmd3N2w2Z3c1xdWX7FXF1ZZndzhsdgYV1ydWaJqXJ1ZmBhXYiFaWxdcnVmgnhhbGhTXlp0hVNeWnN5Y3CPc3ljU15ad3l1e2VlbWKCcGVtYnV7ZYduanJnXmdmhldeZ2ZWX16NNlZfXmqCZp5DXHJibYVpnmVvhXVccmKUY2ZyYG+FdYNnXmpYZnJgfXViYVFealiAhmZlVXxmUoV+fGZSjXdjhXSNd2OnpGOAbqekY413Y3dwoZ5dfINRcHl8g1Ghnl1xeYGIVmd3VoGKZ3dWeopphqx6imlnd1aDvHaDUpildIK1mKV0doNShKaCkVSYpXSDl4aVWIKRVH6Oh5VceohPfaB6iE+bp1WCpJunVXqIT4SWkZ1Lf4hTgpZ/iFORnUuCqoKLVpaUW4K4lpRbhoRLf72GhEuWlFt9rnh8UIWJXYF3hYldeHxQiVKDhlF8f0qCWnx/SoeWXXtnh5ZdfH9KenZ+jVRzgkaBiHOCRo6dYYx6jp1hcoBJnleXmFmMmmOnT4OERZeYWZMvd4BNj5RWUD17hFGJfktNU4OHTHuEUW1cg4dMi4lCdHiLiUKopl9oZaimX35nR1pXnoQ8hY5ZWUi1m1OZhkNQNrOsVZ+OTDdOpJ1GqZo/MXaWkU3Cs1gxfJyXU6ahSjVjua9SqphSR0qupEeTiklcQqeRSreuVWEtqZNMj45POhSOkU6npEwnI5aZVqSsWUkinpxTlZNKajGVk0qenFN6PJGOSZWTSoo6j4xHgodJi0SCh0mTmFp5TZOYWoKHSWpTTFlkVWJth6JVYm1MWWSIiFRjbEVUXYttRVRdVGNsjGFFU1hFVF2IZERSV05ZX4p9TllfRFJXkqNVYGZgam2VqmBqbVNdYJGVU11gYGptiIFXW2ZPU16DeE9TXldbZn9iSU5lT1NeekdITWRVVFyHVVVUXGNiapByY2JqVVRckGxdWmVjYmqOa1hVYGJWWolzYlZaWFVghXVgVFhUV2J2jlRXYmNmcW+1Y2ZxVFdicbhreXxaaGt3slpoa2t5fIG1WV9XWmhribtiaGBsdGWLmmx0ZV5mV4x3XmZXbHRliHRkbmVXYVh5gVdhWGRuZXKEX2dcaHBlfmhocGVkYVKPc2RhUnZzZJN9dnNkZGFSlGRteGpmcWOZO2ZxY2yFaqoraoJmVl9ep0FthWlqc2CWUmpzYG2FaYVxYmtYanNggXxpYlRia1iBf2ZfUXVjTnt6dWNOjHpldIOMemV1Y05wiKObX4x6ZW2CqqJme4dbanx7h1uqomZubnaCVnuHW4V3en5QhYlbjpWFiVt6flCJnXmJXIKSZYSigpJlfYpHiKh9ikeWo2CHp5ajYH2KR36niZNYlqNgea+Aik+Jk1h5on2QU4CKT3eRf5JVf4xgeZN/jGB3hFh9pHeEWJeTWICwl5NYd4RYgbGLh0x3elF/mnd6UYuHTH1zfoFYho9YgmKGj1h0fUaHaHR9RoaPWIZpgo1XdH1GhHF7hlCCjVeEf3WPVn6YX4pxfphfc4JGnFeKj1GOnWGeU4+UVoaLVX85hotVlZhTVFB3fEadlFFOZ3h6TI6FQmNid3lLgYpVcHaBilV3eUtqYYWOWZ6EPGFNmYZDtZtTY0qkkU6OgUFeVqKaS6OWVlFroZlKg3o3SnimoUqcl1NAZaijTJGFSio+qqFIkYVKOB23rlWMhUFgIKWiSreuVWUYp6RMgoQ9OwSkrFmOkU4bD5efTJ6cUz0TnZxQl59MZiCenVGUlFCDLJSUUHt/RKMrg4M/kY5JsCt8hEuPjEecJX6GTXyES4U3W2RzVV5tiJxVXm1IUluIikhSW1VebYhtRlBZSFJbiG1HUlhBTFKGikFMUlBXUYeZUFdRQUxSjqhYX1lbZWmUqltlaU9ZXZaZT1ldW2VpkYFYXGdLT1qLaEtPWlhcZ4JEQ0hgS09aeDVITWVTVmSFXlNWZEhNZY2TWFtpbm1qiqBubWpbWleIpVtaV25taoapX1RWW1pXhKFeU1VWWWp+eFZZal5TVXeMU1ZnYmx4eJRibHhTVmd9l1JcaGJseISeYWhbUlxoiaFfZllocV6FiWhxXl9mWYKBaXJfanJlgYtqcmVaYlV7l1piVWpyZXmVX2tjWmJVh3hfa2NiYE6Xl2JgToiGdJmpiIZ0YmBOmZV7iHBseWGZZmx5YXuIcJssbIVqbHlhkx9pgmdudFyLSW50XGmCZ4mGcnhgb2Zbh5ZvZltyeGCGlWhfVG9mW4CGbFtNgG9hd4mAb2FsW01vgJyHXoBvYWhypZBnkG5ZY3CHk292glZjaWVxTYeTb3pbfYZdZXFNkGx5gll9hl2LdXuJV4SPTH+NiZdle4lXg6KEj0yJl2WGr4+aV4SPTIG7kZtWiZNOfL6Jk06BlV53roGVXniMVXKneIxVbHxbcKZsfFt5iWhyn3mJaJGMVHiZkYxUeYlof5SNiFB2gll/gnaCWY2IUHpyc39WgpFce3SCkVxzf1aEfHiHUoKRXI6CcoZTeo5bkYJ6jltyhlOOdX2SW3qOW5Zaf5Rdta1aq2iVmFN+mF+mbZWYU52UUZFRnZRRjoVCcE2OhUJ4ekxjXoV7SpKITGJfgXdGkIVRXWl9hUyFjllZaIWNVJmGQ1xYjoFBo5ZWblqjllaDejdtbYN6N6GZSmJ7o5pXhYJBW32RhUqoo0xRVpGFSqijTBIvjIVBqqFI/hydllKChD1wC4KEPaOlXnsVo6VegoQ9jBWXmlWMj0qaEIyPSqGgSOcFmpJLoaBIHQuakkuMiUTcB4iMUZ6bVtQge39ElJRQ1S9+hEuTlFS8K4KIT36ES5VXX2h7UFlshpRQWWxfaHuHhFJcYEVPU4R2RU9TUlxggolPWVxBS06CpkFLTk9ZXIKkT1VVXGJih5xcYmJPVVWSmk1VZFxiYpiUTlZlVVZfmIJVVl9aW2SWZVpbZElPY5FISU9jWltkhkhLUWVQVGGEcVBUYV1hboaxXWFueHV0hMZ4dXRYVVSCylhVVHh1dIHLW1JTWFVUgbpdVFVZXWKDd1ldYl1UVX6LXmJnZm51e5lmbnVWXmV6mVZeZWZudX+SYWdfVl5lhYthZ19sflqAjGx+WnmLZ3uneYtnbH5ae7B3fWdeZE55tF5kTnd9Z3qrZ3NtXmROiI1daWNya1WZs3JrVYeAaprIh4BqcmtVmLp1gGKHgGqWiXWAYm19ZYlAbX1ldYBiczZtfWVkbFt3VGRsW3F5aH+LcXloZGxbgaJsZV1xeWiDomZfV3plWYSNemVZZl9XhYd9aFyQbll6bZBuWaSCbWxipIJtkG5ZZmajpGyLjFRna4uMVKOkbG9vgo9eeodWfWZ6h1ZsflN/a2x+U32PZHWPfY9kbH5TeKeIk1N9j2R/uYSPT46ZVoHKjplWhZBNgMaFkE2OoW56tI6hbnKFUnK5coVSjqFub7poeF1yhVJroG19YoOLXG2Gg4tcbX1ieH13f1CDi1yAd3CAYGJyUn90YnJScIBge314f1ViclKAgn6FW3OEVI2Bc4RUfoVblnx5ilqBkFGTYYGQUZChWaRKhpVWop1StWu1rVp/lF2tdp+XRLWtWptvmY9Tn5dEiW6SiEyZj1OAZJCFUYyBTXE8jIFNfYVMTVR/ekSZi1NQfIJ9R5KLVFd9mpJNgn1Ham2MhD+akk13cIWCQZSRUHRulJFQhYJBb2mWi02QhUdnQ5CFR56KRwQkkIM7no478y6ilU2MhUHgCKOaRKKVTZcOpp1HgoQ9qBWioUmjpV7HFqGgSIyPSuwanJxKk5lDAxeamkigplD+C4yJRKWhUNUOnptWgIdTwxWRklJ7f0SdH5OUVJGSUolVYGl4UFlog2pQWWhgaXiEYVVfY0hSVoFjSFJWVV9jgH5SW1xDTE2CkUNMTVZcXn5+VlxeQ0xNe4lbYWNfamqCmF9qalBbW4mZUFtbX2pqi4xcW2JVVFuPdFVUW0xPYpNpTE9iVVRbjGxKTWBWVVyFhFZVXGRjaoG+ZGNqf3d2gdR/d3ZXT06B1VdPTn93doHUXVRTV09OgrddVFNTV12CalNXXV1hZ3OVXWFnU1ddb69gbGhZZWFvqVllYWBsaHSQZmZcWWVhh3ZkZFpjeF2DjWN4XW+EaXi5b4RpY3hdd799h2hfaUp4vF9pSn2HaHusXWRgX2lKh5dgZ2OMhWyVuYyFbGBnY5fQdG1UjIVslsVyf2d0bVSPlX2KcnJ/Z35qf4pua3ZadmZrdlp/im5vdGdvYGt2Wm+Pa3NkcWhbdZtxaFtrc2R6lmtiVXZZUIOIdllQa2JVjpV9YFe6jHSIcrqMdH1gV3dPuYtzrqdwbU2up3Cel2BvZZ6XYH+HWnGKf4danpdgc4x7g1ZidEZ2fGJ0RoeZa3CUh5lrYnRGb7N8hU6HmWt3wIKLVIqVVX7KipVVgItLgcKAi0uFk2J+soWTYnB+TXa4cH5NhZNicblug15wfk1sm3CFYHmFXGd6eYVccHxTa2dwfFN5hVx5a2h4WnB8U4F+YnJUcXlWgYZxeVZiclSDeXZ+W4GVYY1YgZVhdn5bmDx1iVWBlWGVOX+QSHmKWqdIkKFZgZBRuGKinVKGlVaxaJmUSbWtWp1zqZZTnYpHkYmdikepllOOdZGDS5mLU4QzmYtTf3pEUT2Si1SCfUdXcXx1PpCXVlqNkolGeoFAYXqXjkuTizp6ZpOLOqaeTYhupp5Nk4s6h2SdiUamnk2DNZ6KR6ucTfIXno47rKJD7SysnEm2rE3qELSoRJ6TO7cOr6M/g4NByhmgnUSDg0HyI6CdRJSUUgcvk5lDnJxKECegplCMiUQnG6SgT56bVkcWpaFQgIdTcRqAh1OloVCALoOKVoCHU4ZOY2x1XWZvgEBdZm9mcnKDRmZyckdTU4JPR1NTZnJyhl5FUlpHU1OOXEZTW0xVUoRNTFVSZW5rdoRlbmtMVVJ4rWl2Z15rXHywXmtcaXZngJpXV1lea1yGfVxcXl9jcI18X2NwTlJfi4NOUl9fY3CDjFVVV2VlZ3yxZWVnVVVXfsJ2bWxWTUyBxVZNTHZtbIHDW11eVk1MgaRTVVZbXV5+a1RYXlNVVm6aVlpgcHdxarRwd3FWWmBprGNqZHB3cW6MaGRbY2pkjmJuamFfdmCKgl92YG5qYXevYnljgIttdbSAi21ga014qmBrTYCLbX2cVV9aZ3FshZlncWxVX1qRtoZ+bmlhUZbKaWFRhn5ulLp7hmppYVGJl3WAZH2NbHyPfY1scoJhdpBygmF9jWxtl3x+aGxuWGiabG5YfH5obYxzdmVnall0fmdqWXN2ZYCAdV5QhW5gj5yFbmDAh3CQesCHcIVuYIY82J+Ino1mdjaejWbYn4h1aKCPaIWTXHKchZNcoI9ocZ+CkFlsfFF2eGx8UYKQWXR/eopfbHxRbayIklV6il9xvYONUIyYUHm5jJhQg41QgK+OmlJ7jl2DqHuOXY6aUnqkc4ZVe45db55wfFCJlWlokImVaWl6UmF4cH9YeIlhXWlxgFloeFpocGh4WnGAWXqGZ3dZd4Ndg4t3g11nd1mEZ3N/WYWZYokuhZlidn5byAZ4jFWOmF2tE4aSV3WJVaVQgY1So55TrmyXkEyQoVmvaJiRTaKdUpx5nYJBsJVUkZ2wlVSdgkGOkJ2bSrCVVIhPoqBPkotUYi6Ql1Z8dT5dVHqBQJiaTVx6h3lBl45LYX+XiVGHeUF7dZ+PNrqqUYqFuqpRn482i2yfkEG6qlGRPaucTZ2JRrghrKJDnopH2SS2rE2knkL9EKyhSZ6TO4kEnpM7tKhEsguDg0GgnUQQF5SUUqCdRBZEmZdElI5GF1qfnUqUjkYiUp2VTqWhUDQ9rKRdgIdTXh+PlVx/hUyPN3+FTI+VXJthUltqVF1shD5UXWxZZ2mIPVlnaUZUVpI7RlRWZnJypENNV1BdWlWvSGRuZ01XUJg2UVtWZ3FsenVncWxRW1Z4r256ZmZyXnu0ZnJeWlpcf5daWlxmcl6GcF9fYVZeb4lnVl5vSVFihm1JUWJWXm94aFZWWGJiZG95YmJkVlZYeIVqZ2ZPTEuBjU9MS2pnZoWHWWJfT0xLhWdXYF1cYWN7VFxhY1RZW2qHVFlbYGVjZ6hgZWNUWVtnnWJnZV1kYGx5XWRgY2pmkVNjamZfdmSQcV92ZGV8an6PZXxqX3ZkepRte2hbaVZ8i1tpVm17aIF9YGhdW2lWhXtja2Bxal6OlnFqXmtkWJWta2RYd4Bpkql3gGlrZFiHpHR9ZoWRbX+whZFtc39bebVzf1uFkW1vsn6IaWdxUmqjZ3FSgIVrbI6AhWtncVJwgW5zWYCFa3uIeGRPj3tmh52Pe2Z4ZE+Mf65/aY97Zo9BonNdrn9phzyWfGCic11/bpZ8YIaXZ3iYhpdnlnxgdIl2h1eGl2d9Wn2GT4SNVoBkhI1WfYZPcpWHkFl8hU5tsHyFToeQWXOlfItMjZxdfJiNnF18i0yBmX+NVI2cXXaUgI5VaXpSZIlpelKlqF1ae3iJYXB/WFlmjJdfcYBZXmh1gEiMl19phGyAYXWASHmWbYFif5Bgg5B/kGBtgWKDZYGSYoebYIMxh5tgfZFWjQV9kVaFmWLFD46YXXiMVaRGgoxRk5RVpnSjnlOBjVKmdZeSR6OeU5eNm41IrJ5ZjrCsnlmZjkOLqpmOQ6yeWYtpnZJHmJpNbRqYmk16gUBWOI6QQ6ScPFlgjX1GjpBDZHSOfkeelk94e56WT45+R4Jzp59YnpZPiFWfm0q6qlGdO52ZSKCNQ708qqRIoY5E3T2knkK2rE3/LbGhTZ6TOzMVnY05g4NBXhmTiketmE1KHpaNSpmXRCJElI5GqaZXG2yWkEipplcjaZ+VUaykXTNIo5lVhYpUfw6FilSnqGusSIuQWqeoa6psVWB4TFdvkHZMV29ZW1qaS1lbWmVsYbA/WFpZWWdpv1NaV1JhZF3ASl1aVWBmXrklVFZXWVtciztZW1xrcmqCh2tyallbXIKjXmVdVFJTho9UUlNeZV2MaVxaW05WZYxKTlZlXFpbeztJUWBRYFtRQVJXXWJiZEhTVlthamdmWUNdXGNMS1J/QkxLUl1cY5VQUFtbTEtSmEJPWlpXXV2CM1ddXU9aWmhXVlxcVVtbaH9VW1tdY2Nucl1jY1VbW31dW2JeYmllm15iaWVjdl2ccl5yX2l9ao+FaX1qXnJfiIxmcmJpfWqIhWRwYGNqX4tqY2pfXmVai15eZVpjal+NcmJlVHR3ZpGOdHdmYmVUjaGCjHByfGCFsXJ8YIKMcIC/eolkcnxge8V5iGN/hmh2vn+GaGlwUnCvaXBSf4ZobaR2eWhpcFJumW1wX35mUHWbfmZQoYlzfKShiXN+ZlCCibaQbaGJc4tiuJJvnYpwj2KdinCIdVuMgIh1W52KcIeMkKBciHVbgnGUpGCMklaHWYySVpSkYINvipBUfIpVd5F8ilWKkFRwpHmHUnyKVXKefYhShI9ZeZSEj1mSlUp+mpKVSqWoXXOcpahdaXpSYo15h1afoV5Wd3uJWK+1Wl5fg5Ffe4lYbXd+jFpuf15znG5/Xn6MWn6hd4hnkJ9ihpqQn2J3iGeFgZGgY4eWWYJeh5ZZkaBjgjJ+jVCHm2CbE4qPWX2RVqkdiI1Xjphdqz+TlFWChk6lVIuMTaKaS5J6oppLi4xNiqSspFWflEeKp5+UR6ykVYpnm5BDmJpNWyuknDyOkENPTrGpSY19RlZhjHxDnZpLYWqQgEeQkFZpZpCQVqurcW5Oq6txkJBWgTKXmFCTgUG1OJmaUqqLNdJjoI1DqqRI5HWhjkS6m0X0WqaRRquoTxoprZhNk4pHSi6ThEeem0JXPZ6PUpiHRUQ6qaZXmYhGK0egnU6blU8zSaebVZSOSE06p5tVj5BTlyqPkFOwp16tUqeoa4WKVKlfXGaBQkxnl6BCTGdaZFujbFhfVExXb7hPZWxhWVtaxVNbXldYWlnFO2FkXVpXUtcmYGZeWVpYxy1ZX1dodHScV251b1deWI6GV15YbnVvjIZiaV5XXliPbWVsYVFgW5FNUWBbZWxhhCpKWVRTY1w9KEhPZlFhWi5NQ0phWGJrMkBMVGVDSmGYIEhQYWN4catRZHR1TEtSrT9VZWZkdHWXIlBWVFVlZncxV11bUFZUillUWlZiaGSZamJoZFRaVplrX2liaXZnnmhgamNbYl6hdGN2XXGEa5iCcYRrY3ZdkYhpcV5xhGuPgmdvXIGFbpNngYVuZGhRk2ZkaFGBhW6OgWt7YmRoUYygaXlgjph5h7OOmHltd1iBvm13WI6YeX3Ae4thbXdYe7t8jGKJkWJ7tomRYnqCU3W4eoJTaXFicLdpcWJ6glNvqGx0ZXRjSXObdGNJl4ZsdZiXhmx0Y0l6gqSNZZeGbIZuqZJqgYJdjnSBgl2pkmqQiIuMZ5GgY42UkaBji4xnh4uPnmGcoWCCgpyhYI+eYX2Ml5xbfIpbeJ98iluXnFt3qnKAUXyKW3ite4JQgolXeaGCiVeLjUp8lYuNSp+hXnWSn6Fei41KZomvtVp7iVhde56kSX+OWWl4f45ZnqRJdZt/jllrfVJ5r2t9UoGTaICmgZNoa31Shaecp1yBk2iEppKdUpujZ4GRm6NngopOf1mCik6bo2eDIICKWYmTYn0QiZNigIpZkB+IjFSJk2KXO4KGTqOeUYpho55RgoZOhoWmoVSgm0OIi6CbQ62oUINhrahQpJw8XleVkkOyrVNWc52aS4x8Q1xukH5AnJZCY1+cikyNd0VbWI+LTaurcVdGlJBSoY9PgR2hj0+rq3HCTZOBQcm4RNV5qos1ybhE5IK6m0WhjkTsZKuoT6aRRvoinptCk4RHUiGYh0WupkhjTJmIRpuVT2him5VPmYZNYUuUjkinm1VWNp6STqebVWMqsqZip5tVmzy3rmWEf0ejWrCnXoR/R55gW2NyXGaBoZRKUmFcZoGqgVpkW0JMZ7VdVF5VWl1WxDxcXVllbGHRH11eWlNZWd8mZGVjYWRdzEFZWlhsfnawWGh0dFlaWJlrWGRkaHR0jXJVYlxea2WPaF5rZVNjXJhSU2NcXmtlljNRYVpYYmuIIFhia1FhWm8SUFpjWGJraRNPV2ZDSmGnN1JaaVNiX7hQY3hxSFBhvj5me3RSXliwJk5XWGZ7dJU2U1xdTldYll1YYltoemidVmhya1RaVp1TXmtcZnNknkxpdmdfaWKeTGVzYGl2Z5dUZHJfZmpVkl9malV1eWSQY3V5ZGZqVZlnb3dkYmpXmoBiald2hm2TnXaGbWJqV4q0anphm6F1gsKboXVqemF+yYOJXZuhdXu9fIhig4lde6R+imSLlWV6nouVZX+JWXWsf4lZaWpeca9pal5/iVlxm2doXG9fSnOGb19KiXlkbnmJeWRvX0pwapR6Y4lvWHpdiW9YlHpjgVx2eFWGiGWDb4aIZXZ4VYKYjJ1rhohlf6+DlGKMnWt7rY+OWoOUYnmgkZBcf5Fjep9/kWNqfE57qmp8Tn+RY3ixcHdQgYhhc6GBiGFwd1B1gIaHSpaXWnV1lpdarK9Ya3Wsr1iWl1pleqSnUHeLWm6Jd4tapKdQdqN+kmFuf014q25/TY6fbXumjp9tbn9NgLOxs2aOn22Cvp+hVLGzZoCvpq1jn6FUe36epVuDjVxzSYONXJ6lW2pAiJJhnaBXc06doFeIkmGDV5WYT52gV4RnnZ9OpadWgnWlp1agm0GEd6CbQbKtU4Bnsq1ToJtBamuzrVmclkJofJyWQrOtWXR0jXdFnJZCf1mQekiPi01hLZeJT5d/VU4zjH5Enn8xliWefzGln0+7WbydT6GPT89pybhEk4FB3mi+rTmmnE3VTa6mSLqbRaxIrqZImYZNlliZhk2upkiCZpmGTaSTUXaFpJNRmYZNb3Okk1Gekk5iOZqPTbmubHMIua5snpJOqDyxrHSTj1SgXoR/R7GsdJhnXWFpW2NyqXpjZ29fYVivfV5mW0pSYbNeW2NYUlNPwyVaXVZSU0/4GlRXUFRfX9seU1lZXWhovUBgZmZgbGisVGx+dldpYZlRV2lhbH52iE5aY1JncF+QQGdwX1ViXKYsZGVZZ3BfjiFkZVlWYmKGMFZiYmRlWZI0XGhoU2htnDlPX2Bid3yqPVRkZU9XZr87U2JfUlppwjVbamdjeHG0OFJeWGZ7dKlOW2dhTldYpEljdWNTXF2qJmh6aFhiW7knZHFiaHJrvSRmc2Rea1ybFWR0a1pqYXkuWmphZHRreUlrbl13eml+WHd6aWtuXZRscHdqaHBhm5Vjal13hGqWq3eEamNqXYuzc4Bmm59zgb6bn3NzgGZ8yoWJXZufc3u6fIZohYldeZZ9h2mQmWRzjpCZZH2HaXCfho9af3dkcaV/d2RvZ1R0nW9nVH93ZHaSbmNRdWpYcYF1aliceWBvcpx5YHVqWHBioH1kdXFUalh1cVSgfWRqbIuHanVxVHKbn59oi4tUdriLi1Sfn2h1uI2LYYWDWXimhYNZiZxufqCJnG5ugVN9om6BU4mcbnShaW9XeH5maZx4fmacnVVoe5ydVXh+ZmxmoKFZlZ1UbWeVnVSgoVltcJaeVYCUYHJ9gJRglp5Vd4uBlWF3hVN3k3eFU4uZZ3egi5lnuLRhfLi4tGGLmWd+xaunVLi0YXy+qqVanJdMd6Scl0x7hFxugXuEXJyXTGZ7hI1lnaFPbYKdoU+EjWV9eqOnVZ2hT4V2pKdco6dVgmyipVqopkh/aaimSLKwUn1ksrBSvr1ldWe+vWWZmEB8dZmYQL69ZYqDi3NJmZhAmnSXf1WFbj+3N5qET5B6SMQSjnhDfIZJnjGYkkKNl1qqRqWfT55/Mb49tKhIn51IzzutoUHJuESwYKacTY1/PKGZppxNiIlSnKKSjVimnE2QipGMV6KOUXyAoo5RkYxXcnGijlGpn2RlQKmfZKKOUYkQoZdczMaApT+ppWqTj1SZYJOPVKmlao1ybW9yWF5gp2heYGNbUE6sZV9hWFhNS65MVVdOXmZbtCJSU09bY1i+D1NUUFhkYJsmVF9fXmpmnEFdaGhTWVmbS2BsaFpmYpU+WmZiX2NXhRtfY1dZZWEIBmVpXVhkYPEQXWlVZXFdhhxlcV1daVWNMmNtaFhdX581YmxnSFdeqzhTaG1banGmLWJ3fE9fYKEpWGdmXGdrnTdNXFtWVVSeTGVsaF1cW6ddXGNfUl5YsERjcWReYVzVImZ0Z15hXOg3X2thT1xW5ztjb2VcaWPmFGRyZXB+cW0ocH5xZWhZcVtlaFlwfnF4cnJ1ZmVoWYp4aHBhcnVmlZNocGF2f2aUoHZ/ZmhwYY+ecXphk5JmhaiTkmZxemF+wY2MYIOPa3y6g49rjYxgeJaCjmqbomxyj5uibIKOanKhkJdhgXhddKmBeF1uZUp3qG5lSoF4XXmoa2NScWlYdahxaViogGl0oKiAaXFpWHSMr4dwk4hqbnWTiGqvh3BpgYh9X5aUXmynlpReiYdRb7+Jh1GWlF5xwpKQY4mHUXmzh4VYkKNwf6qQo3B4i1h8nXiLWJCjcHCSZ3RceItYZZpndFycnVVki4iGTWd0XGZ1l5VciIZNamaSl1eNklJvXY2SUnmRWXRceZFZhZ1lemWFnWV5kVl7cYqYX4WdZXiNjJphvLZWebK8tlaMmmF5w723V7+vVHnBv69UtaVKebK1pUqKl2h0loqXaLWlSmuMeIVWo6VYbpCjpVh4hVZ9g52fUpWYVY93lZhVo6Zjj12jpmOVmFWHVKytU6OmY4NbqapQrrRsgl2utGyDiUGJaoOJQa60bJSBlXJOcmREp3yZdlJuYTjCaIVuP5d/Vc5JkntMhXc8tSJ8hkmNl1qJMo2XWnyGSYU4nJpFjZdakzCfnUi0qEigeLGjYJWDO56hjX88saNgm5eIiVKNfzyUbJSVXoiJUoFBlpFPlJVedUOcl1WWjU5uN5aNTqSbXIYupJtczMaAllnMxoCkm1yRf6agWszGgIuZYWdpVlxcpHRYXmBtb3KlY1tQTl5gY6JOWE1LUFBQm0FQUFBYWFiVVFhYWFBQUJFiWGRgWFhYj09eamZYZGCaPFlqZGKAeKwwX3BqYoB45h1ZZWFngncBLVhkYGaBdv0bZXxkWGRgmyNxiHBRUE2hQlpfYWVxXbBHWF1fY21ouDVIV15banGGJltqcUhXXoFOVWBkW2pxiVxcZ2tWVVSQZ1ZVVFxna5hyXVxbZWxon15eYVxfY1evKV5hXGNxZN4mT1xWZnRn0jNcaWNleWK9JFplV3mEdoMveYR2WmVXemhmbmF5hHZ8jHN7bmZuYYKRc3dgZ2tUiJJna1RyfF6LkXJ8XoCKbI2NgIpscnxeiZmXlmqAimyCs4uKXpeWan+2hZJpi4pefp6LmG+Yomd8mpiiZ4uYb3ewm6Vqi4JjdrmLgmNtZEV3tW1kRYuCY3m0cGNSbWRFdrlxZFOic111wKJzXXFkU3izuot1onNdeKCdl3d6dFR0o3p0VJ2Xd3G3l41UenRUcMGVi1KSjmJyvJKOYoWBVXmwhYFVk51gfqmTnWCFgVV7l4yWWW2AZ3OIbYBnjJZZbo1oe2J6gFRskHqAVGh7YmmCf4VZeoBUam6CjVd/hVlwWoOOWHyQV3lYfJBXip5lgleKnmV8kFeCToqZXY+eYntnj55itq5SdZ62rlKPnmJ2uMvDZ7apQ3u3tqlDy8Nng6O7rkiur2eIgq6vZ4iJQX1viIlBrq9ndX2Zn1mIiUGBeYuRS5mfWZZujZNXraljm1GSmFyts1uVS62zW5KYXJFnoqhQiZNWjXWJk1aiqFCLcH+JTIN1VY5sg3VVg4lBp1VyZESVck7JX25hOJl2UthWgXRLkntM8BmFdzyNl1pXP6CSV5J0Ll9OpJhGoJJXaiulmUelkT6dQ6iWTpWDO5tklYM7qJZOmUmUhUivkEGxFpiJTK+QQe4jnZVOlJVerg6imlOqnEiLJ6qcSL2vW41Iva9bxsF9j3PGwX2dmFSNlZ2YVMbBfYusVVtbYWdpoYhWXFxhZ2mgZldTTGFdVpZJYV1WV1NMiFNSUlRhXVaGb1tbXVJSVIZ0Vl1XYWhiiE5haGJed3WmH158dF5qZtAxYoB4X3Bq5EpngndZZWHpUGaBdlhkYOQ5ZXdhVV1SuCtbbVdaU0msUFFQTXGIcLdSY2JfSltnxyZNYmdjYl9sMFZrcFFcWHpuUVxYZXBshXhlcGxSVVCLflJVUGVwbI6NXF9aUlVQkIJfY1dcX1qOVV9jV1toW408W2hbbXlnnExea151h3OdRWV5YnCEbYdMcIRta29bfX1rb1t7f2t8oHt/a2tvW3yfeXdibWtWfpZta1Z9iWCCl32JYG1rVoObjZlwfYlghKCSkWeKiV+Ep4qJX5KRZ4WqjY5ohYZgiamFhmCgqG6JsKCoboWGYH6/rrZ8dXBfeMt1cF+utnx3yWBbSnVwX3jAcWlYYFtKdbFvZ1abblt1uJtuW7SHdHmwtId0m25be6qjmn2Ee157sYR7XqOafXm6l4tQhHtedrOckFWNjGJ0nI2MYoGAVnmSgYBWj5ZXgZmPlleBgFaElZKZWnKDZYSQcoNlkplagZNvgGJ6glV9jXqCVW+AYnl2fYVYeoJVdnF9ill9hVh6cHyJWH2QU4RwfZBTjJ9ij16Mn2J9kFOORIiYVpCgXn1PkKBepaRLcYylpEu2tVxyqra1XK+dPX+ir509trVclZbBr0+1pV6jjq6hWcGvT5tooZRMjZddg2SNl12hlEyIcICKUI2XXZZjko5IraljkEetqWOSjkiPTbWzYJiWQ5R4mJZDtbNgjpWNlFOYlkOCkoSLSn9ySniAf3JKhItKeTp6bUWDdVXYLIJ1Qm5hOOpMhHdEeWpCFzCSdC6gkldGbKuNR5FyQEl0t6RKjG07QkWnlDqegj8+C6WRPq2dRKcNq5dElYM7CyG0lUaUhUj8Va+QQZiJTPFXpJJImIlM3SOikEaupFOYKa6kU6KQRo5as6lYqaprjoGpqmuCg0SNloKDRKmqa4mjZXB0T1pelmxPWl5lcHSPQV9YUHBpYXI1cGlhX1hQbFFbWVpwaWFyZmNhYltZWnhqW2BiY2hqfUxjaGphaGIVB153dV9fX/c/ZX58Xl5e515lcmpNTEnfbFxpYWeCd+BVXWVaZoF20ixVXVJld2G0OlpTSVttV8E3ZV5UVlhN+iNKW2dWWE1KJlJjb0pbZ3pbUmFcUmNvh39RYFtMUVGKhkxRUVFgW4yBUVZWUl1PjG9SXU9eaVuEXF5pW1JdT39kXmpYbXlniG5teWdealiOY3WHc215Z4VneIp2Z29cfINnb1x4inZ1jG93ZGdvXHB6cXJkYGFTd3ZgYVOPlF5+mI+UXmBhU32qm6BqeX9dfqJ5f12boGqFl4+Vc3l/XY6jgINdj5VzlLaHimSkrHOTuqSsc8LKkYe9wsqRdXJjf8l1cmPCypF9zV1aS3VyY3vEdGxZXVpLc6dvZ1SZa1Z1o5lrVsSWgXiaxJaBmWtWepypp4OQjmp9qJCOaqmng3+ysJ1akI5qfKSlkk95gWB1fnmBYKWST3hxfoZlkphch4ySmFx+hmWNpZGXW3+Qaoywf5BqkZdbiLB2h2F/kGqGnHyAVHaHYYt1gYVZeIhdhHJ4iF2BhVmAf3aGW46cU4d8jpxTdoZbk22aqF+OnFORXZCbWZqoX4FhjplXh4pFdImHikWmqWR0n6apZIeKRYKWtptSpqlkmZKnjEOZj1Oli7WlXqeMQ5hlqZlSkJBOf2iQkE6pmVKBbpCQTpGRT4hckZFPm5tZhFGbm1mwq1yLVbCrXJOOP5Z4k44/sKtcjpWXnVeHjUd+nYeNR5edV3CdjIZUfnhGZXl+eEaYhElKI3hpQYJ1QgU6eWpCknQuJD+RckCrjUdFeIxtO7ekSkd9noI/hm9AQFKjh0SXeDsyK6aWPaqQPw4zrZ1EqY8+BmiwnUOkkkL9fK2aQKaURPNVopJHnY5P9RepmU6sq11+JqyrXamZTollp6ZYra5vj5Ktrm+LjE2OnIuMTa2ub4idZnBzT1peWShMVlllampJKF1aV3BpYUg9f3x5VlFPUE5eYmdvamhcTmtvdF5iZ25MYGFna290fkdhYmhfX1+ADF9fX153df49Xl5eZX585VdbWldlfnzYZk1MSWVyathJS09UXGlh0iJOUlddZVq9IVdZTlhkWtwmVlhNZV5UBUJSYmZNV1saNE5eYlVhW4QiVWFbTl5ikGxXY11MUlSPcExSVFdjXZVGT1VXVVRRmjRVVFFfXluFRl9eW1VUUXxwYmhTanZmf3pyeGNiaFOJaWp2ZnSAcI5fdIBwanZmgV9wfGp0gHBvY3SAbnBzZGZdcHNkZWhZcWBlaFmHgk15joeCTaSfanWhpJ9qh4JNd4uCjFueqHeIiJ6od3F7XJSvcXtcnqh3mMGSnH1xe1yZsquzg8LKmo+gwsqae3ZliKp7dmXCypqGt25pWHt2ZYC8cWZXdGlac6x0aVqKblx1oYpuXKWJd3WOpYl3im5cd4qln3GliXd+lqWfcbqjYYGquqNhpZ9xgKetllSXmmV8hZeaZYeKVXxuh4pVl5pli4iMkFWipmuPsKKma4yQVYy+fI5qoqZriL9rfVl8jmqIqX2EUoiPXY53iI9dfYRShV19i1qIj114bIGPXqWlUXx3paVRgY9ehnOlpVGRn2aHeJGfZnqIT4KAeohPkZ9mfJF3djijomR8naOiZHd2OIGdoo5Po6Jkio6ZhUaijk+Pd5mPU6KYXIJuophch4BMeYCHgEyimFx6g5GKVoeATH9rmpNTkYpWhlmblFSakVCTXpqRUJeOTZl6l45NsKZgj5GwpmCPhT98mo+FP7CmYG2jmIRJq6BIZJiQfEF4aUFZXn5vR5yQTC4veGlBkoBSMjmFbj+GdEZPXoZvQJ6CP1dZl3g7o4dEVi+ef0Kmlj0gE6qQP5Z6QQRMqY8+mHxDA36kkkKYgT8BgKaURKCJR/xTnY5PopJHDhqjlFWelUhsIp6VSLivYoRauK9inpVIjoyztXWQklKPlpCSUrO1dYyRZWpqTFZZL0tOU1N8fnUnPVZRT398eSM8b2poZVtWHTZgZGxYT04JHFpeZlBUYbUUYGBsWl5mmC5iYm5hXlmNIWFeWWJibo0FYF1YVlZazi1ZX1dUVFjWWVBWTltpWttGVV1SbHpr2yFcZFlLT1TQE0xYTlx0au0fWGRaVlhNAkVNV1tib2UGPVZgZFJiZrkbWWhlS1ZanVRXZmNQXU6ZVFBdTldjXaUwWWZXTFJUoypYXlZZZleMTlpgWFheVoJ6WmFUX2ZZgoRfZllpcGiNbWlwaIiPh5tXiI+HaXBoiz90fWqIj4dtSYqTgHZxYGlTdnFgipOAc2JrZlWNc0R2iY1zRLedbm2It51ujXNEb1y3uWykplmOd6SmWXJ9Xpazcn1eq7aXmb2rtpdxe1ydna+8kp+sgpt0n6yCdXNgk3Z1c2CfrIKNjGdlUnVzYIWia2JVdm1gdqZ2bWBrYlV1mn1rV417Z3SOjXtnfWtXeIiQgVqik2yBmaKTbJCBWoOwqKViopNshLOopWKZileEnJmKV6ilYoV8lYZTjpNSkICOk1KnrGuRpqesa46TUo6zg5VqanxRjLdqfFGDlWqNqYqOVWp8UY1+kZVceodVfl96h1WRlVxycn+MWqamUHSFpqZQf4xaeoepqVOgq2uAjaCra4GMTIOXgYxMoKtrgp5xe0Cdp2yBpJ2nbHF7QHyvpJ5igXs/ea2Bez+knmJ3moB+UZ6cb3mGnpxvgXtNfYaBe02Tjk6AjoiCVJOOToB7k45OiIJUiGWWkVGIej+Uc4h6P6eZXpeLp5leiHo/kJmxpk6nmV5/maugSJKGQnGakoZCq6BIaJGckEx+b0decJKAUnhpQVA3hnRGhW4/Sx+HakCRdEpqM5F0SodqQHk3lG88hm9AqBqhfEmFaz3eNpZ6QaqQP/JdmHxDqY8++oCYgT+kkkL5gqCJR5h+Rfpel5FLkoNEDCacllCSg0RKGaajVrCtYHQwsK1gpqNWiVakrHCwrWCSapujZ6SscJRofH51TlNTKzx2eG9OU1MNIGVbVm91Ue81WE5Jhoxo6E9YT05+fmDaUGVcW25wccY+UFRhZVxblClaXmtQVGFuWmJiZlpaXmx6WlpeYmJmc11WVlpgXVjXN1RUWFBWTuRJW2lad39w1BhsemtbaVqIJVx0amx6a38rWXFnTVdbLQVib2VNV1vuB2RxZ1diZpU1V2JmSU5UnVBLVlpZaGWhS1FUUVdmY50/VllWUVRRllJOV1RTXFmTa1NcWU5XVIuIWltVYGFbiJ1gYVtrgXaKj2uBdmBhW4xwdYuAeYJsgVV5gmx1i4BwUnR9Z3mCbHBWfHpoZmRSdmdmZFKbcEVyhJtwRWZkUmlssodcm3BFcCu0r22TjkyZZJOOTLe5bJuejppupKZZnqOwvJByfV6lgqCsiH2NdaxdlaF9r7ySoVqCfl2VoX2TcGxoR4J+XYaPbGRcbGhHephwaGBxbFN2lHFsU314X3WefXhfpYZpf6Klhml9eF+Fr6CBZJyiXoS5nKJeoIFkhbafpWGYi1aIppiLVp+lYYqMjoFMh5Jajn2Hklqst3+TkKy3f4eSWpaYg49rrLd/lZ1pdVGDj2uSmY6QU2l1UYuElZdag5JbfnaDklt7ilN3hXuKU5yeUXiWnJ5Re4pTeZ2Ymk2WnGJ/mZacYoGHTYWdgYdNlpxihKSDjkuZpGGBrZmkYYOOS3m+sq5wfno8ccJ+ejyyrnBur5KKXX56PHOInJRndnlThXx2eVOclGeIkX+CXJePU4aHl49Tf4JchXaLg0eXj1ONfod+PaOaWZOPo5pZh349j56wnUOjmlmGpLmmTKCUQoCboJRCuaZMeH2glEKJeEdpXYl4R6CUQmY8gG8+iXhHexmKckiAbz6QGIpySHlpPKIUi20/kXRK1DGMbkCEckTcUoVrPZZ6QehXj3VHgG5A9GyYfkWAd0P0fph+RX51QfVlkoNEl5FLCDChklOSfEo2L6esWJF7SUQ/p6xYjo9PTTGepm2cnV1jFp+nbp6mbWoLbGVXdG1feyV0bV+Nk2WlO291Ubi+kLhGhoxovLqnvkSWlnhYTkmzQH5+YFhPTqQ+bnBxfn5gez9ucHF4cnZodXhydl5YXGqBXlhceHJ2dFFSTE5aWl7ZRlxWWFRUWOpSZGxdjYx8nxB3f3BkbF2BWF10bHd/cH5wUmlhXnJte1Vecm1SaWFzUV9zbk5TWXhxTlNZX3Nuf2lJTlROU1mHTEpQTFddWY1FV11ZSlBMk1tSVFVXXVmZaFdZWlJUVY6JVFpUY2ljiKljaWNUWlSGoWF2a3aLgIaBdouAYXZrg2tzgWx2i4B+YXeFcIiKdn5biIp2dXdjeV51d2ORZkducpFmR3V3Y2hfmW5Plphqgx6WmGqyh1ykUXh6TLSvbaN2kJ98k45MpXmAj2yPoXWubnSEbLC8kLVkfY11oKyIpmSioXdtbEKReW1sQqKhd4WSZWRfbWxCe5VXVlF0cFZ2nXRwVldWUXaxenZcpot5gLSmi3l6dlyFuopvXaaLeYO6n6Bhim9dga+RklN+fFCDnn58UJGSU4SOgX9ThpNihX6Gk2KBf1OPdIuYZ3WCWZhvdYJZi5hnl3Z5hl2BkFGRh4GQUZqpaouUmqlqgZBRhJOImmJ5i1N9lHmLU5OdWHikk51YeYtTd7GQmlWLl1x7oouXXJCaVYObipZbio9PhKSKj0+Wm1uBrZabW7WzbHm2tbNshoQ9bq6GhD21s2xom4aDVI+MXW12j4xdf35MiWt/fkyVlGKNkJWUYn9+TIiToptbkYpKhI2Rikqim1uIjKGVRZGKSo6JqJxMoZVFiZOxnUionEyCqrGdSKSaP4WopJo/sZ1Ii32qoEWfjUWDRZ+NRaqgRXdCmohAj39SiDWPf1KAbz6eIox8T3htQ84TeWk8inJI2zKAcEOQhEzXRIRyRH5yOt40gG5Aj3VH8kCAd0OYfkX0Z351QZh+RfRhknxKh39QAS+Re0mnrFhANI6PT6esWE1anJ1diHdPU1SQpGmZiGBbMoqeY5+nbkAPbGVdZF1Vh4ZkXVWNk2WScI2TZbi+kJlYuL6QjZNllVO8uqdta1iRXW1rWLy6p45eaWpobWtYeU5mZ2WFgYRmZIWBhFRQU21XVFBThYGEmiVRUVN7jH7Wa1dXWXuMfuRcZWRUb3troA6NjHxlZFR/Vmd5b42MfH9uWGpgZ3lvf2Rdcm1YamB3blxxbFZUV3WHVlRXXHFsdIRXVVhMTk9xZExOT1ZYWXM6VlhZTE5PfzNRUVNZWVuCPVlZW1FRU4JzUVFTZmZog5JmZmhRUVOGjltoYGh1bY1waHVtW2hglF9vfGJ7iG6WY3uIbm98YpBudHpke4huhmt1e2WFZ0d3aIVnR3V7ZW5flHZWhWdHgCmSlluZbk+rNpqeY5COYrFKlKKCeHpMr1p8imq2u3qvbI+hdcXKia9un7GFdIRsnHGepHZlaz2Ii2VrPZ6kdn6XbWZYZWs9eYtqY1V9eWB3kn15YGpjVXmmd3Nal4B1gayXgHV6Y1iFtnpjWJeAdYC5kJBgemNYe6ySkmKBhF17l4GEXXR3UHyFdHdQgYRdfHR7iFl0d1B+XYCNXnGDW4RVcYNbgI1eh2dwglp6jFSNjXqMVJSmbpColKZueoxUjp90kGuUpm6BlGeDXouZYnWxi5liZ4Necr6GlF2LmWJ1pYiTX4OOWn+Zg45akY1ShJ6RjVKDjlqFnpiUWbayUX+XtrJRmJRZcn6jnz6PlVxqbo+VXKOfPnJqfoRLj5VcgXyJh1CioGmGk6KgaYmHUIeWn5tejopNh5mOik2pokuInKmiS46KTYiVo5xFqaJLfZirmkajnEV5q6ybR5yUQ4CgnJRDrJtHk3mclEOkmj+lUaGJQZyUQ4g/po5Gi4BNhEiLgE2mjkaJKIV6R4x8T/ANeG1Dg3pF6SN9ckichkHZIpCETIBwQ9oQfnI6oIpFBRl9ckiPhE4HOn90SoF2QAE4h39QfHlK5xJ9dUaHf1BuKIh3T5mIYGZQmYhgiHdPaVmNnGeZiGB0TomYY42cZ4cxdnBmeXNpfaZ5c2mVlm5/YZWWbry9lYQyvL2VlZZujz3MxLxmXlaVWmZeVszEvJZnWVNXZl5WjkdZU1dNTVFxKE1NUVVVWZkaVVVZjJqLykh2h3lUUFPTdXuMflFRU91df4t7V1dZzB5ve2t/i3uHN2V7bm97a4JLYnhrV3JrgkNXcmtphH16V2mEfVZTTnl0VlNOaYR9eHJYVVBNUVl2U01RWVhVUHApSk5WWVJbXTRQVVdZWVtaRV1iZFhTUWxJWFNRZ2Jge0tnYmBYU1GCY2V0X4mYg41ZiZiDW2hgoFCGgmhodW2nXn15X3uFbppwe4VuZG5Xjnpkbld7hW6Eb3xlR2RuV3ZhiHFTfGVHcjKJgliXmW7AFJGKYKmpVc45kI5iw8NvuleZl2u2t32rera7enyKap+FxcqJnp9oi5aen2hwcTp/qXBxOp6faHubXVtIcHE6enxvbVpdW0h7d492Y29tWn2Li3Jfj3Zjg52PdGOJbl2Dr4luXZKRYX+tkpFhiW5dgZWPjl6GhVmFgIaFWY+OXoRxgoFVho1beWaGjVuCgVVxX4yTYX6QbH1ufpBsb4Fdh4xvgV1+kGyPo4GVYm+BXZSkhZlmeJVtkox4lW1kgVmCjGSBWXiVbXe1hJJhZIFZdbmSoG99j2N3nn2PY5Kgb4CQeoxgnJ5fiYGcnl96jGCOe5aYWamoT4l6qahPlphZfl+dnEOpqE95W56gYH1/P3yHfX8/nqBge6eTiU59fz96pJ+VWpOJTn+Op6JgmJNRiI+Yk1GnomCKm6ypUZiVPYKYmJU9rKlRdqONhjylnlR1qqWeVI2GPIGRpZZFmIhBnXuaizqclEOvcZ+HQ5qLOpFGpIxIhn1Ge1aGfUakjEh8M4R7RIuATd8Jg3pFeG1D7x6If0p9ckjwFJyGQZCETA4NoIpFfXJILhmPhE5/dEo/L4F2QJyQTFklfHlKgXZAlDF8eUqPflaQP49+Vnx5SnxFkYBYipdleE+Kl2WRgFiBVZCda4qXZY1TfHpyamhgeLJqaGCHg2ptVYeDary9lS0YkY10bWRb1hmSgndQRz61RllJPszEvK9nSkhLZl5WsF5XVVhyc2/ANmhvaVlTV8o+foV/TU1RzVOMmotVVVnQZ258bWdqZdVmfpOIe4x+yEF2i4CAinOcQXJ2YnaLgItRcnZia3Nog0trc2hlbWJ6VWVtYnRgV31kdGBXZ1NKhllnU0p0YFeSOVlSW2dTSpUcVU5XSklRbiFKSVFaWWF2C1pZYVBVV9oWZ19ZWFNR6Q1pYVtuclFxOm5yUZaaeX1Flpp5ZXRfojWjn355fmK1SoN/XnJ3W6VdipN6Y2xTlG5jbFOKk3qLZ2ReUG9pW31db2lbkJJndkGQkme9yIacEpeZbtG/YdU4qalVkYpgxV/Dw2+QjmKpf7a3fc3OlJCkzc6UsKlbg8WwqVuEfS+AwIR9L7CpW4GfYmJPhH0vgXZpaVZ6ZFCBZHpkUJaAbIN+loBsemRQg5uOcmCWgGyBqYtvXZGPaoSPkY9qi29dj3+DgVyRj2qShZCRVIOBXIuFhIVIkJFUgXuBg1WLjV9/couNX3iIZ4qQeIhni41fj6xygmF7lF+RqnuUX3KCYYyIg5xnjKd+g3iMp35mgViCkWaBWIynfoKveo1cjJ9uf6mMn255ilp9mnmKWoyfboOIiptreYpakGCbnV2Km2uaUZOVVaypRItYrKlEk5VVelOyr0qoqmd5ZKiqZ3p8OX2Yenw5qKpnebaRikijnFp1r6OcWpGKSHeSoZhLo5xagoikm063rVCDjretUKacP3qOppw/fXhAc519eECmnD91n5GMVH14QIJ7koI7pZ5UoWKYiEGllkWpUpuFPqCKQ35LoIpDhIJMcWuEgkygikN5Tnx6RISCTJgkgoBJhHtExByCgEmQd0HeGZ2FSZB3QeoUm4NHnJBMchCckEyPgz9tQ4+DP5yQTHlafHc/kItTjGKQi1N8dz+TXZecXJCLU4lPl5xcg5FchVCDkVyQnmmKWpCeaYORXJBbfnVqb2ZberZvZlt+dWpxaWhcUpGNdCEddWlfh4Nq4jptZFuRjXTIYVBHPpKCd8F9VlJVWUk+vG5UUFNhYF2yMHJzb1dVWK4ff4B8ZGpiuTR4hX+DiYHGZmt4cpioncx7Z2pljJyRwlyJjId9iGqjUYCKc4uVfo9di5V+h3tvhF6He29wZFh9aXBkWId7b39ubltZaVZUk1FpVlR0YFezNlxSV2dTSrg0WlBVWWBcr1hcV1eHjoq4b1xXV2x9d8BpWGJmUmNdyT9MVlpXYEprHldgSnqDbW09eoNtV2BKkSFxdlqWmnm2MXl+YqOffq5HcndbfXRKm1lwdVlxZFOSZHFkU3B1WYV2cmVUnKdlgn2cp2VyZVSKYL3IhpCSZ6NA0b9hl5luvFTFs1Wsn1+ea6ihatTNloSw1M2WqKFXgNGooVfUzZaEyomCOF5iTomwXmJOiYI4i4ZiZlJxXUmGa3FdSZF9aYF/kX1pcV1Jf5WZeWKPb1h9k49vWIWBYIVuhYFgj29YjnOIhGOmnlmNkKaeWYiEY4qek4tGpp5ZiJuIh1qTi0aMnJGQY3mBYJK2eYFgkZBjlMOBiWiJnWKQpomdYnqOU3yCeo5Th6F6c4SHoXpogluBjGiCW4eheomYfY9kaIJbh4+KnHF0hluBjXSGW4qccYSDeoxhhIRMj0+EhEx6jGGaK4+PV6umTn4tq6ZOlYZRZDippEyop3NrSainc3NyPnl7c3I+qKdzd6p9ejmtqmlzrq2qaX16OXeXpplZk4ZGgI2Thkaxokd/h7GiR5OGRnl9tKVKfnlEe39+eUS0pUp9i4WAS4l5MoFriXkyoZFKkzOhkUqJeTKAJZV9OaGRSmxYnYVBhYVRcX6FhVF2dkJ7cHZ2QpCETIdQkIRMdnZClSyNgUmdikm+GpB3QZuIR8Ann4ZQkHdBlDyakU6NhEGEY42EQZqRTohsh4JCmZRUkG6ZlFSHgkKSY5qkXZmUVI1Sn6likZZkjFKRlmSfqWKRYpGWZJGWZJBxe3FqbmRdf7JuZF1dT059mV1PTm5kXYFFX1FQe3RotEN4ZmBRSj66a3RiXFZLSb16T0tOXVJQuVpNSUxhYF2NIGFgXU1JTHwiamlmeYV/n0RkamKjr6mwdoOJgZyomLWFmKida3hyrnKMnJFnamWhYX2IaoyckZZVhZByiHVojFaIdWhwXVCEb3BdUIh1aIJ+aVRRcF1QjE5nUk9uW1nBI2FSWVlIUK1RXE1UgY2FrIxZYFxuenKxnIeOilxXV7OTbH13XFdXs2tSY11sfXeVLlhkWlFdU3dBUV1Tam1SgkVqbVJRXVOPSHZ5XoCBXJ9BiH9Vb3BLnkl9dEpjXVOVaWNdU310So2PamRal550iKKXnnTHzqSJjMfOpJeedJFlzLt3p5RcnVGzol7Mu3eNZqyfX87BgX2jzsGBlZRYfr6VlFjOwYGFv3t6PpWUWIy6W19Le3o+j6JkaFSAbFqIgoBsWo56aH58jnpogGxaeoKXelyOemh9gJR3WZuie4hmm6J7lHdZjGuAh2CbonuKhp+KTYCHYImanYhLnZJfi6adkl+diEuStZeMWXqHVpXIeodWkp9ulsmSn256h1aOo4uja3KKUniKcopSi6NrdItwiW1hel6AfmF6XpShd4RxlKF3YXpef2SCj2WUoXd9bHuLYYeXbYF4h5dtkoNOhFuSg06Hl22EKZWGUZqLSnYZmotKqaRMUh6ej06op3NQKpySWYZ8Q29BhnxDnJJZdImAdzaso2JzoKyjYoB3NnyNo5BYinc/iIqKdz+gnVCHgaCdUIp3P4Vym5hLgnxAjHCCfECbmEuJe4uFSZV7N4JllXs3i4VJeSybgT2Ndz9aJZp/Pop0PGFLlHk4koRKc3WShEqFdz1+f4V3PZyJSIFqnIlIhXc9fESWg0KdikmTFJ2KSY2BSbEsm4hHoZlUlUihmVSNhUCNao2FQKGZVJNzlI9CpqFUlW6moVSUj0KTV5+qX5ahVo0+lqFWn6pfiUCanmaWoVaOVpebY5qeZop5fnJqcWVdhKZxZV1ZUVKEq1lRUnFlXYSDV09Qe3RomF57dGhXSEOpbVFKPnhmYLFyVktJdGJcq0NdUlBTVVhqGVNVWF1SUHghUlRXeYV/mFp5hX/O0cyffaOvqWRqYp+AnKiYgY19mICBjX2cqJiWfJScd4GBa51fjJRvfWpeokiBc2xsXleTWGxeV4FzbIhublBSYkRGiD5iREZpVFGmEFtKUmJERppYWUhQc4l8pICBjYVcTVSrjW56cllgXK2Nb25ph46KqnVhYFtsfXecS1ZcVGFnX4tSYWdfcn5YiWxyflhhZ1+Na3F9V2ptUpxKgIFccXJMqT5vcEuIf1WgVG1mWm9wS5R8bmdbpbB8hoOlsHxuZ1t/Xb7JlaWwfH4twK11p5RclSqnlFzArXWNV7CWWcCmaX9+wKZpk5NZfpWTk1lzczmEpXNzOZOTWYi0Xl9Pc3M5iLtiY1N+bVOIqX5tU2JjU4WEhXRanYRlgXadhGWFdFqDgY92V56ZdZB3npl1j3ZXlnKGgV2emXWPfK2TT4aBXYiQm4E9nZVmi6adlWaGfk+TuYZ+T52VZpbCjJdfhn5Pk7qOmWFzjFmKoXOMWY6ZYYKXeJFea4RghJNrhGB4kV6GfGqDX3mLZ3hUeYtnaoNfZEd1h2N5i2drQXmGXX6LYnxXfotilXdJf2SVd0l+i2KNS5V3SaKMVZY+ooxVj3lChiSPeUKckllXFpJ1S6J/SVURiWxCeG41dk14bjWakFd5c5qQV3huNYhxjHxPmpBXlHqMfE+Tj1SQeJOPVHl1Oox2eXU6k49UknSCfUV5dTqPboWASI13P4dWjXc/hYBIfzKKdDySfkNnKpJ+Q4p0PGdEj3tAhnhNem2GeE18bkODg3xuQ4yCPoB4jII+mpBMdmSakEyMgj54PZ6RSZmMRJM5mYxEppxNi0umnE2XjT6JZZeNPqacTZB2mZdQl40+kXWWlE2LklOSWYuSU5OaW45Gk5pbi5JThE2TmGKTmluGXJOYYpOYYoV5eGxia19ViJprX1VUTEuHqlRMS2tfVYWNWlJRVExLiWVdTklXSEOYYldIQ3t0aKFdW0tEalpTlyJqWlNbR0JBFVpYWWpaU5QhWFZXiJWPnFuBhH/O0cyWX87RzIGEf4xYhYh5ztHMiWqPkoOFhW+QgYWFb4qTfZt6gYFrlJx3plN9al6MlG+gQnBdUX1qXoxOdE1McF1RijZyS0phTlSKM2FOVHJLSohZYU5Uc4l8lVtziXxZSFCkXGZ8b4GNhatcYmZcbnpyq1BmamBWZ1elQmFpWlhpWadVZW1eeYJXo19ea1F4gVahWWd0Wn6CYbREfH1XbHBPy0JxckyAgVzFQXBpU2ZhSKNGd3BagpFVdUaCkVW+yZVWOJuqbnNySDgouZhkm6pugAOwj1u5mGSUS7eXXrCQV4tpsJBXmZRehn6ZlF5ybTeFoXJtN5mUXoW/YWBUcm03htFZWEyKdVyJyYp1XFlYTIufjHdepZFyin2lkXKMeFmJhIx4WaWRcpWJk4lnhX1am4WBd1WTiWeTgZyLV4p5RYqNinlFi5Bni6SLkGeKeUWSsnuAV5qbYZSpmpthe4BXjZuUlVt9jl6GmX2OXpSVW4qjeIlZfY5ekaiBiVmTm2uRipOba3KEYHtOcoRglpphWUtxg19/j2JTPX6BWH6LYmEyiItikm9JeUKSb0mIi2KUW5p3UaJ/SZdkon9JmndRj0uif0mIbUaJI4htRpd1SboJiW5HfWxFihd9bEWDckuPOINyS5KAUptTkoBSg3JLmmCNe02Oh1KQXo6HUnx1QIxZfHVAjodSkUyCc0CHeEWTRYd4RY1rPZg/jWs9h3hFlDqGZDaAdUuFSYB1S4ZkNn9jfnNJeHBNhHt4cE1rY0CIimtjQHt5QoCFe3lCa2NAdoSIhk97eUJ2bpKMRoiGT39dmpROkoxGfm6glkealE59iqOZSqWaWHuVpZpYlIlHeZGUiUdyekp9e3J6SoWNXYRthY1dcnpKhnKTnmiFjV2IeIiTXZOeaIt7b2pmZWBckmplYFxRSUqQUVFJSmVgXIQlXVVWUVJOYhtZS0pdVVZpJVRGRVlLSnMrW0dCalpTUxhkUEtaWFkvElhVXW1udKI8Wldfb3tzn0yIlY9aV1+GJrXCvG97c10rsbyuj5qMdTePmoyxvK6TYXuEbqapjp58ipN9iXRZol6DblWBgWuePnplTINuVZBGe1JSemVMkUV4T09rTlKKUWtOUnhPT31RZklNalxfeDpqXF9mSU2QGmVXWnOJfL8iXWhcZnxvwzFbZlpca1K2OVZnV4GQd7hYWGlZl5Bmt155gldtZjy0WXiBVnRgQr1XfoJhb1s9z1ZscE9gVUXYU2plTF9URMcqZmFIc3JIZDZzckibqm5ZO5CPZXJvSmEZooRIm6puoSq0llqihEiYW7ecZ6WKVYp2pYpVt5xnio2UkWJtajuKqm1qO5SRYofHbmhXXFZFh9hcVkWgg2iJzKCDaFxWRY6mknVaoINokYadhWONdVOQgY11U6aee5mLpp57jHhZnIaFfVqmnnuVe4iEY4V9Wo19jYlolpVpj42WlWmMi1+UloyLX5aVaZWElJpgoKZsjHKgpmyJkFyIeomQXKCmbIyQg4pWlZlgkZqVmWCDilaPh5aaYX+PYoJpf49ilpphblJ1hVh+gVhZOHx9VYiLYj8qgYJakm9JYxyUd0G1mGKSULWYYpR3QZRmq4NSl28+kEyXbz6rg1KOG5NxRZd7TRsGl3VJeWxEdhN5bESJbkecMoR3T31sRaZOinhOg3JLm1WOfFKAdUyRVIB1TI58UpFBeG1EhnhJlCKGeEl8dUChHXlrPJCCVa02hGxAd2k8pEKBaT13ck6TX3dyToFpPY2Ac25Kd3JOjY91bUtqYkCKlGpiQHVtS36Pc3I+i4pWdpCLilZzcj53eZCNTJyZWHZinJlYkotLdn+Si0uhmlp2qaGaWpKLS3S9qp9djYJAb8GNgkCqn11xtIqQYo2CQHubmqByipBihY6TnWyKlGONi4qUY5OdbJiAbGtofXtxqUJdXFmQin7TIVFSTpCKfhE5aGllkIp+IFJTSEZnYVUrUko/PVtHQjhEVEZHZFBLQxpVR0hQUVeBFVBRV21udI8+bW50UFFXhilve3O1wrw7JnuHf7G8ri9KnqOTbmJYOydtcmKxvK6eLZyfhIuHbalipqmOgGtcrl+JdFmKk32vRXhjSGhHRKBCe09LeGNIlkt5TUlxUE+JSHFQT2tKSXIxa0pJalxfVChnUVVrSkmGC2ZQVHJzV7s2b2lXZVdaxEVxa1lhc1+/O1xrUmByXr9BgZB3VmdXwEeXkGZsWT27T21mPHmCV7ledGBCeIFWwltvWz1+gmHTR2BVRWxwT8MQX1REcm9KcEJyb0pfVER8TX98V5eLU5hQl4tTuK9iqGulmWGXi1Oaa7SYVaWZYYSJq49MmZlijKOZmWJqajOSuGpqM5mZYo7Lb2lYXlhHidZeWEeejXGKwp6NcV5YR4+bgG9Tno1xk4ORgVSAb1OVfIl5TJWYcph9lZhyiXlMmXWanXeVmHKWZJiUeo2Jb5NTjYlvmJR6mlSHjlqAimuiXoeOWnV9WKdOiJBXeoJdsCyjq3KFhFCoJIyWW6Orco8+gYtQpK50gm2krnSBi1B8e4KMUqSudH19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`},arches:{w:96,h:101,data:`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P0Vwu6SqpISKhHTgWFVQPEBFqW1DQDtcWVSmWzc3O0lGQbA1PDxAOTc6/SQ8RFM5NzoiOTxEUywzQFktTFRnPERTdVE/R1pMVGd0YklBUlZOX3BlVk5fSUFSdlhNSFxXUmaPRFdSZjo+RK1FS05ZODxCqV1BRE9LTlmYaUg8QlhMUolfWExSSDxCjUBeS1FYV2GjLWxZX1FOV7kiclxgU1BZzDFtV1thRUbOTGZVUnRkc85JallWem1pwjBiWVZrXlqpPGlgXVpQSbVga15aZFpTvHpoW1eOZ2S8c3tkY4VeW8JMdV5dhV5b7lFoWWKNf371c2laY5eJiPFzb2t8ioCF6VphXW6KgIXMNG5caWJZWqcnd2VyblxpmyJtY21iXWiiJm1jbYdkYsIkkHJyYVtp4U+SdHR3aG3iTI9wdX1uc7gFfF1in3x8YkKQeHJ8XWKFM5iAeoZYXbZmkWxsnG5zvn+DXl7BoqLJUpFoaMiWlP4sm3JyyJaULzCmenvUu6lFMpxwccy9uDseuYaNzL248iKyf4bJk5nuPcGLj4BydQJAtH6C1K+rDi6PcXG0foKVAHtdXXhiZpsogWtmdF5it0SIcm1wXmLAV39tcZ6KhcVNcV9jh2lr7keDVl19a3j+WIpdZHtpdvM0d2Rqe19e3y1xXmRwbXjoN31XWXtjafJBh2Fjdl5k+jKEZmJlXF/1MndZVXh5deM3bnNxYFda1Td4fXteX13EPmttboGCgL9aYWNkin52xmdtc29cYWHbb3qAfGlkYuiNioeCdWFk8m2Oi4Z4ZGcPK3Zua3hpZjopdGxphmFdJx95aW2AYGX5CHlpbYZoYtIgYlRVgGJc311xY2RsU1Hje25aVVhTUd5CZ1NOUTtBpiplRkZSPEKeRlQ1NX9rbp5XZEJDUj5BplluTE1fPELGPXRKTnBAROU9a0FFcVJS90lzT1F9V1sGT31ZW2lJThE/eVBaaUlOTgZ7Ulx/bnSGQn9udHtSXHtvdmVreYN+cJd5g36apJ9wwJqkn3mDfnXgQERJWFVQp3k8QEVYVVClW0NBRCwrMrhBOTc6LCsy5D4sM0A8RFMKQD9GUysvPCEbP0VXQ0lbiRVDSVtKUGKRKUpQYkNJW4czSE5gTElUe0BMSVRITmCEM01KVTg2O7Y4Oj5EV1JmumM4PEJLTlmhXEw9RGFSWYFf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Oi9XVFY5MFc/QWRFVjkwbkEyaT5uQTJWOTBoQHBDNHc8MHk2dzwwh0xAjjmHTEBoYE2bPWhgTYl6YZ01bWVShFtLijiEW0tuRTWCYW5FNYRbS4J6b0Q9ZTozgWdlOjNvRD1+UVtDO2U6M4VDY0tDW0M7jzxbQz1jS0OTO11FP3VKQIs8dUpAXUU/hkV0ST9qX1CHMGpfUIFqTdUkX1RFb0U71U9TRD90XkrKY1hJRH9VQ71dc0g8W1NLoECFWk5zSDyMW41nUoVaTphTj2lUg1NDykOFZFd9TT3dY4RjVnx5at9fek1Mh4R13lKEV1Z9ZlrjS4VYV3lVTulDhFdWdVFK6CVtUUiEYFbfE2pORXRUSQlJZ1dQhFRMDohnV1CFVU0QfW5USX5TTA5BfGJXZFBH3BWDYFGEZ13xIoFeT4FQRgpWgldSdmVVEkl8UUyEUlA7J4ZfVH9NSzxDhl9Ue1ZILl6RX0t1UEIoW45cSHNWSikxiGNLclVJXiKJZExvRz9tPm9HP4lkTHdGcUlBYT46hkxhPjpxSUGIV2VCPm9YTYRqb1hNZUI+iXFgST5vWE2MXV1BOFc7MoY0VzsyeUQ2WDBaQzV1VkVHaGNMPodeRDxmflU+ZD8zMD+AV0CGXUYcLGw+M3xcRx0uc0U6bD8uRjR6V0poRThla2hFOHpXSnOiUkJCaEU4eLZKOjpDMC55rUMwLko6OnqISzg2WjExh35aMTFNJCSKjk0kJGU2KISSZTYoTSQkgKxxQjRiVj+Ds2JWP3FCNIWtXFA5aC8ghbBoLyBcUDmEwnU8LWgvIIbGfDkrdTwth8N6NyljLCmHwWMsKXo3KYq+YCkmcUVGkqdxRUasgIGXk6yAgWcpMp9+Yk0yb1o/jGlvWj9iTTKWTWtkS1hROJdMWFE4b2xdh19vbF1YUTh0hF5bTG9sXXCfZGBZXltMdKpeWlN0VlZ5t3RWVkwuLnrETC4udFZWdbk5MTBXT05qm1dPTjg6OVmCYURIOjw7T3hUNztWOTBSblw/Nlg+Q2BaYEM6bD0vc0tsPS9gQzp0Q3RFN3c8MGNFdj4xh0xAWVh/RzpoYE1cTXprUn9HOmg+iXphdV9OdUh1X06JemF7cGNNPHVfTnuFZUtBWD40b2VYPjRlS0FqWmVBOXRQSH1XdFBIWUVAjmJZRUB0UEiPa1lFQG5YRYllblhFWUVAh2RvWUZ+Z0qIQ35nSmpRNcUbgWpNeUY31zhvRTtfVEXORXJIPolXQr1Af1VDckg+mS2AVkSQYkeNSZBiR4BWRJlJilxBjWdSvzKDU0OPaVTbRn1NPYVkV9ZQdk5JhGNW01V8VE93RULgUnlVTndFQvJLdVFKhFdW/Sl3U0yIUkr0CHVRSoRORgQphFRMZ1dQA2WFVU1nV1ACZ35TTIdYRvI4flNMik9DxzSIV018YlfITIFQRoNgUdpNhFJQh1hI/hJ/TUuGX1RbQY9gToZfVF5liFlHjF8+XmeFVkaMXU1lW4xdTXxcR29UfFxHh2dSdVOHZ1JzSTx/SnNJPIdnUotEfFJFaEQ8jT9oRDx8UkWBS2ZCOnNSQ35mc1JDZkI6fmd3Vkd5RDZ3W3lENndWR3ZLfUg6bEc7gkJsRztkPzNyU2Q/M3paRWpbelpFZD8zeUt8XEdsPy6HRWw/LnxcR4FDfE8+bD8ueneBYUpiQit7rmJCK4FhSn3Fa0A8YkIrfbZjODRVLyl5hVUvKWM4NHdwWjQuVS8phXVZLSxNISCJlU0hIGk0KISxaTQoTSEggrxyPTFpNCiGrmRGMnI9MYmkZEYybD0og6ZsPShkRjJ5tW4/Knc2J3u5dzYnbj8qg79zMiNnLSaKxmctJnMyI4nGZSskd0xHhbF3TEevhH+Hoa+Ef3dMR4mJXEcsZE80hytkTzRrWS+jJmJVLGRPNJo0YFMqY2BRg1NjYFFgUyp2flhVRmNgUXKVXlJKa19XcZ9rX1deUkp1qWtSUEYtK3u4Ri0ra1JQfLE4OjlGLStzjzo8O2FESF97TjQ5NjQ1VnBYPkNMNzZaWmM/NVg+Q2VDakY8Yz81czR0RDRqRjx2MHpKOnY+MVNIdVA4f0c6RpFwSzN6a1JGmHBhSIl6YU55iHlgZVI6X2FsZU+IeWBzbWNcRmxlT3V0clhBWD40WWNqUDllQTlXam1CO2pQOXFfcEU+YUZBiWdhRkFwRT6KamRJRHxcSYJ3fFxJZElEgYV4WEV8Y0eEbHxjR25TOp5AalE1jmhXtUl5RjeBak24UINQQW9FO7A/iVdCg1BBhyeNW0aDXD+NM4NcP31VOJ00elM2kGJHuhSOVkRxSj30I4JKOG1GOeM0cks+fkVA30ZrRDd8VE/pT3dFQnlVTvVNfUtIhUFCAzCIUkqFQUIsCYRORohSSn4NiVFEhlZM5heKUkV3Rz3wMIdYRpNbSd8siVpIflNMxkSKT0N+U0zJX4hNQYhXTdVZh1hIhFJQ5CaJWkqMWT5eI4xfPolaSmtcjF8+kVJFcnuRUkWMXz55hYxNQIBLPX53gEs9jE1Agl2CTT9/RDiRS39EOIdnUqVCik9Dc0k8rTGDQz6KT0OWJn8/Om5KQn4/bkpCfz86cmFxTUWKUkNufYpSQ31FNnN+fUU2ilJDgnRnQzl9RTaHemA8MnRJPXtvdEk9YDwyfFp3TEB6VjaGTnpWNndMQINfeFQ0hWBHf62FYEdiPSSB1WI9JIVgR4PYZjcxYj0kiKdlNjBmMS2LVGYxLWItKXxgYi0pZjEtgHtdLitSIyCKrVIjIGk4LYnQaTgtUiMgh9NqOS5hQy+IumFDL2o5LoqmZkg0cE43f59wTjdhPyhuq2E/KHBON2q2czQnYT8odK9vMCNoLCaFr2gsJm8wI4G4Ziokczk0db1zOTSpb2pyt6lvanM5NG+uV0kpYlQ0lTpiVDSFYEecNGtZL2JUNI87ZVMpUF9MgVVQX0xlUyl7eEdWQ15SSHaNXlJIR1ZDbpVgVEpdTkttm11OS0c4NXmfRzg1XU5LgJ1APj82NDV6iTY0NUA+P2h9TDc2WD5DYm5aRUR0VUdtTXRVR1pFRHY5bU5AgE08ciuATTxtTkBoK3xJOHJOPFJRZUgsck48RKFvUjZwYUhBvGVSOoh5YEWdcl9HY1EvUnB4cVlyX0doV2tkTHRVO3BLdFU7bmBKTVh0VTttQjtPbHBFOHRVO2VZbEE0ZU9GfUtlT0ZsQTSCSmVPRnlMO31heUw7ZU9GenV6TTxyVz59ZHJXPnpNPJBRblM6lmdVnE+OaFdqUTWfQ35YR45oV5Exg1Q+kGFLaECQYUuDVD5tN4FZPJBhS3IXfVU4jlZEJxxxSj2OVkQSOG1GOYJKOPM/eD86hk865E5+RUCLVD/nSYZCQ31POfE7hUFCfU85/C95SD2IUkr2G4FQRYhSSpwmhlZMfks+n0B3Rz2YXkqtNYtTQYpSRbI8k1tJkmVUtFyPUkKNYE+5X4tOPpFnRcBLjFk+kGZExiyQXUKYalLDEIlbPY9hQ40tj2FDkFVJhGuQVUmGSz+Fi4ZLP5BVSY2Aj1M7hks/lm+UWECASz2cXIBRQ4JNP6tFi1xOf0Q4tj5ySkKNVUqyOHBIQG1QSpAybVBKZEdBcWlkR0F9U0NwlX1TQ2tBMXeba0ExfVNDgo1dOzRrQTGOiV07NGVJOIN3ZUk4clZFeGhyVkVlSTh8W3VbPGlPMIBwaU8whVc8gbuFVzxpOyCD3Gk7IIVXPInQXz82aTsgmJdqSkFeNzSlamVAPlEsKpFgUSwqZUA+iXtYLC1MICGPwUwgIWpANpDgakA2TCAhjt9hNy1qQDaMx1g9KGdMN42rZ0w3WD0ogZR6W0BoSS5um2hJLnpbQGixay0kaEkubq1tLyZrLSR/lGouJ2YqI3yaZiojdjMubrd2My6hXllqtqFeWXYzLmezW08rcGE5nm9uYj5bTyuaX4VgR2dCKZFbZ0IphWBHiWRLWklnQimCfUJRQFhIPXiIWEg9QlFAaYhYSD1dTktkkVhLR1FEQG6MUURAQDs7d35AOztRREB2dDs2Nkw0MGt7TDQwXUVBaXJdRUFMNDBwRXJMRYJcVXAdglxVWUM+Qg1yTjxrVVBRF3JOPGVILF1UdVBBb1I2TpFnQjOAUkdCsWNRL3JfR0SbcV89XkorUmV5a1VxXz1vQm5gSnRSPXk+dFI9ZVJFXFBtSzZ3XEpVc2hJOGxBNF5haks6aVRIbEJpVEhcRzt2J1xHO2lUSHcjZ0s5dFhGazF0WEZnSzlmM31ROHRYRno9hFg/lmdVfUaWZ1WEWD96QYxdS3hPP3FFeE8/jF1LZ2J/VkZ/XjlkZX9eOYFYSFpEfVw3cUo9NTVuTjt9UDUYQmtLOIVYPfpChk86eD865U+LVD9+RUDqPH1POY1cQPorfU85hUFC8jl/Uj+NVjvnSYBTQJZgRsosgU5BiVM5qS5+Sz6SW0OxKZheSndHPbkvjVM/gVdDtEqSZVSCWESzUY1gT49SQrNIkWdFi04+rieQZkSLXzr+DphqUpBdQtcdjmBIfFQ9mD58VD2OYEiLdHtTPKVyVpN4pXJWg087nXmOWz+DSz6fcHxPQJRYQKJJflFCiktGsjh/RzyLXE6zP41VSn9HPJdAgV5Rck9Ce2hyT0KBXlF3lmJRRFhHOnumWEc6YlFEh5haNTFYRzqVjmA7N1tGOYyGW0Y5bVhLgI1tWEtbRjmBhXVbP2tRNYaEa1E1g1U3hbWDVTdtPyGG1m0/IYNVN4/CXD85aTsgo5ZvUkxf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`},house:{w:96,h:84,data:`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`}},z={eye:[0,1.5,10],pitch:-10.5,fov:27.4,aspect:1920/1548},Ci={trees:1,banks:2,water:3,bridge:4,willow:5,way:6,arches:7,beds:10,house:13,sky:14,flowers:15,pads:17},wi=100,Ti=e=>e>=100?N.bushes:{1:N.leafWall,2:N.banks,3:N.water,4:N.bridge,5:N.willow,6:N.way,7:N.arches,10:N.beds,13:N.house,14:N.sky,15:N.flowers,17:N.pads}[e]??N.way,Ei=2,Di=3;function Oi(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ki(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function Ai(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r;i=i*i*(3-2*i),a=a*a*(3-2*a);let o=ki(n,r),s=ki(n+1,r),c=ki(n,r+1),l=ki(n+1,r+1);return o+(s-o)*i+(c-o)*a+(o-s-c+l)*i*a}var B=(e,t)=>Ai(e,t)*.6+Ai(e*2.3+5,t*2.3+9)*.4,V=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],ji=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],Mi=(e,t,n)=>{let r=Math.min(1,Math.max(0,(e-t)/(n-t)));return r*r*(3-2*r)},Ni=21.2*Math.PI/180,Pi=-Math.cos(Ni),Fi=-Math.sin(Ni),Ii=[83.1,1.4],H={x:-4.2,z:0,fence:7.6,rails:[9.8,11.2],road:[13.2,17],wall:17.3,allee:[20.3,76.9],house:89,front:[-14.3,25.8]},Li=(e,t)=>(e-H.x)*Pi+(t-H.z)*Fi,Ri=(e,t)=>-(e-H.x)*Fi+(t-H.z)*Pi,U=(e,t,n=0)=>[H.x+e*Pi-t*Fi,n,H.z+e*Fi+t*Pi],zi=e=>(e-1899)/23,Bi=e=>zi(1909)*(1-Mi(e,-2,6.5)),Vi=[[0,1908],[4.4,1918.5],[17.3,1920],[76.9,1921.8],[89,1922]];function Hi(e){if(e<=0)return zi(Vi[0][1]);for(let t=1;t<Vi.length;t++){let[n,r]=Vi[t-1],[i,a]=Vi[t];if(e<i)return zi(r+(a-r)*(e-n)/(i-n))}return 1}function Ui(e,t){let n=Li(e,t),r=Math.abs(Ri(e,t)),i=n>6?1:Mi(n,.5,5)*(1-Mi(r,2,5)),a=Bi(t)+(Hi(n)-Bi(t))*i;return a+(Pa-a)*uo(e,t)}function Wi(e,t){let n=Li(e,t),r=Math.abs(Ri(e,t));return Mi(n,3,17)*(n>6?1:1-Mi(r,2,5))}function Gi(e,t){if(qi(e,t))return zi(1905.5+13*Mi(-e,-na.half*.8,na.half*.6));let n=Li(e,t),r=Math.abs(Ri(e,t));if((n>6?1:Mi(n,.5,5)*(1-Mi(r,2,5)))<.4&&!(n>-.5&&r<3))return null;let[i,a]=H.allee;return n<a-3?zi(1918.5+2.5*Mi(n,6,i+2)):zi(1921+Mi(n,a-3,78.6))}var Ki=e=>.38+Math.min(.75,Math.max(0,Math.abs(e)-(na.half-.6)))*1.1,qi=(e,t)=>Math.abs(e)<na.half+.15&&Math.abs(t)<Ki(e);function Ji(e,t){let n=Math.abs(e)<na.half+.15&&Math.abs(e)>na.half-.6&&Math.abs(t)<1.4,r=Math.abs(e)<na.half+.15&&Math.abs(t)<1.4&&qi(e,Math.sign(t)*Math.min(Math.abs(t),Ki(e)));return n||r?Math.sign(t)*Math.min(Math.abs(t),Ki(e)-.001):t}function Yi(e,t){return qi(e,t)?Math.max(0,ra(Math.max(-na.half,Math.min(na.half,e)))):0}function Xi(e,t){if(qi(e,t))return!0;if(Math.abs(t)<.7&&Math.abs(e)<na.half+.15||Ka(e,t))return!1;let n=Li(e,t),r=Ri(e,t);if(n<H.fence+.3){let[n,i,a,o]=oo;return(Math.abs(r)<74||Ha(e,t)<1.5)&&e>n+3&&e<i-3&&t>a+3&&t<o-3}if(n>106||r<-74||r>67||n>H.house-1.6&&r>H.front[0]-.5&&r<H.front[1]+.5)return!1;for(let e of Ya.houses)if(Xa(n,r,e,.4))return!1;for(let e of Ya.glass)if(Xa(n,r,e,.4))return!1;return Math.hypot(n-Ii[0],r-Ii[1])>.7}function Zi(e,t){if(qi(e,t))return!0;if(Math.abs(t)<.7&&Math.abs(e)<na.half+.15)return!1;if(e>-9.8&&e<7&&t>-1.5&&t<9.6)return t<-.7?Li(e,t)>-.5&&Math.abs(Ri(e,t))<1.6:!(e>ca(1,t)+.4&&t<oa.z1+.3);if(Ua(e,t)<1.1||po(e,t))return!0;if(t<-1.5||uo(e,t)>0){if(Ha(e,t)<1.1&&!Ka(e,t)&&Math.hypot(e,t-4)>10.5)return!0;if(uo(e,t)>.5)return!1}let n=Li(e,t),r=Ri(e,t);return n>H.wall+.5&&io(n,r)?!0:n<-.5||n>H.house-1.6?!1:Math.abs(n-H.fence)<.6||Math.abs(n-H.wall)<.6?Math.abs(r)<1.1:n<H.fence?Math.abs(r)<1.6:n<H.wall?Math.abs(r)<12:n<H.allee[1]?Math.abs(r)<5.4:Math.hypot(n-Ii[0],r-Ii[1])<.7?!1:r>-12&&r<13}var W={umber:[.34,.25,.16],maroon:[.38,.22,.17],darkViolet:[.25,.21,.31],deepGreen:[.16,.24,.14],bridge:[.41,.6,.54],bridgeLight:[.57,.73,.68],bridgeShade:[.25,.44,.44],bridgeLilac:[.52,.56,.7],bridgeUnder:[.38,.2,.18],leafDark:[.2,.26,.13],leafMid:[.33,.4,.19],leafLight:[.49,.54,.27],sap:[.43,.5,.21],emerald:[.29,.48,.3],yellowGreen:[.56,.61,.29],teal:[.3,.57,.5],blueGrey:[.36,.45,.6],lemon:[.88,.83,.3],russet:[.42,.28,.15],olive:[.41,.41,.2],grassBright:[.59,.66,.34],grassMid:[.4,.5,.24],grassDark:[.21,.3,.15],straw:[.62,.6,.34],waterDark:[.22,.31,.18],waterMid:[.34,.45,.25],waterLight:[.5,.58,.33],waterTeal:[.32,.47,.4],waterBrown:[.36,.24,.16],waterYellow:[.7,.68,.3],waterBlue:[.38,.45,.58],violet:[.53,.47,.64],mint:[.68,.78,.7],padPale:[.67,.74,.64],padLilac:[.75,.7,.81],padTeal:[.53,.67,.64],padGreen:[.42,.57,.4],padWhite:[.83,.85,.8],white:[.98,.96,.92],cream:[.97,.92,.8],pink:[.93,.68,.72],rose:[.8,.34,.42],crimson:[.7,.13,.25],magenta:[.58,.22,.45],yellow:[.95,.9,.5],iris:[.93,.78,.2],sky:[.72,.8,.86],cloud:[.9,.9,.86]};function G(e,...t){for(let[n,r]of t)if(e<r)return n;return t[t.length-1][0]}var Qi=e=>G(e,[W.deepGreen,.35],[W.umber,.6],[W.maroon,.8],[W.darkViolet,1]),$i=class{n=0;cap=1<<19;pos=new Float32Array(this.cap*3);tan=new Float32Array(this.cap*3);col=new Float32Array(this.cap*3);col2=new Float32Array(this.cap*3);size=new Float32Array(this.cap*3);params=new Float32Array(this.cap*4);bend=new Float32Array(this.cap*3);grp=new Float32Array(this.cap);knd=new Float32Array(this.cap);groupKind=new Uint8Array(4096);taken=new Uint8Array(4096);splits=new Map;nextSplit=2047;group=0;kind=-1;curl=null;curlTo=null;vary=1;gain=1;fromCanvas=null;dabbing=null;year=e=>Bi(e[2]);hole=null;rand;constructor(e){this.rand=Oi(e)}grow(){this.cap*=2;let e=(e,t)=>{let n=new Float32Array(this.cap*t);return n.set(e),n};this.pos=e(this.pos,3),this.tan=e(this.tan,3),this.col=e(this.col,3),this.col2=e(this.col2,3),this.size=e(this.size,3),this.params=e(this.params,4),this.bend=e(this.bend,3),this.grp=e(this.grp,1),this.knd=e(this.knd,1)}groupOf(e){let t=this.group;if(t<=0||t>=4096)return t;if(this.taken[t]&&this.groupKind[t]!==e){let n=t*64+e;this.splits.has(n)||this.splits.set(n,this.nextSplit--),t=this.splits.get(n)}return this.taken[t]=1,this.groupKind[t]=e,t}dab(e,t,n,r,i,a,o,s=0,c=0){let l=o!==0&&this.fromCanvas?this.fromCanvas(e):null;if(l){let e=this.rand(),a=V(l.col,l.col2,e*e*.6);n=V(n,a,l.k),r=V(r,V(l.col2,l.col,e*.4),l.k);let o=Math.hypot(t[0],t[1],t[2])||1,s=(t[0]*l.dir[0]+t[1]*l.dir[1]+t[2]*l.dir[2])/o<0?-1:1,c=.9*l.coh*l.k;t=[t[0]/o*(1-c)+l.dir[0]*s*c,t[1]/o*(1-c)+l.dir[1]*s*c,t[2]/o*(1-c)+l.dir[2]*s*c],i*=1+(.7+.9*l.coh-1)*l.k}this.n===this.cap&&this.grow();let u=this.n++,d=u*3;this.pos[d]=e[0],this.pos[d+1]=e[1],this.pos[d+2]=e[2],this.tan[d]=t[0],this.tan[d+1]=t[1],this.tan[d+2]=t[2],this.col[d]=n[0],this.col[d+1]=n[1],this.col[d+2]=n[2],this.col2[d]=r[0],this.col2[d+1]=r[1],this.col2[d+2]=r[2];let f=this.rand(),p=this.rand(),m=o===0?.3:this.vary,h=this.dabbing!==null&&o!==0&&this.rand()<this.dabbing(e);if(h){let e=(i+a*2)*.5;i=e,a=e*.8}this.size[u*3]=this.gain*i*(1+m*(.6+2.3*f*f*f-1)),this.size[u*3+1]=this.gain*a*(1+m*(.65+1.7*(.5*f+.5*p)**2.5-1)),this.size[u*3+2]=this.year(e);let g=u*4;this.params[g]=this.rand(),this.params[g+1]=o,this.params[g+2]=s,this.params[g+3]=h?-(Math.abs(c)+1e-4):c;let _=[0,0,0];if(h)_=[0,0,0];else if(this.curlTo)_=this.curlTo;else if(this.curl&&o!==0){let n=this.curl(e);if(n>0){let e=Math.hypot(t[0],t[1],t[2])||1,r=[t[0]/e,t[1]/e,t[2]/e],i=[this.rand()-.5,this.rand()-.5,this.rand()-.5],a=i[0]*r[0]+i[1]*r[1]+i[2]*r[2],o=[i[0]-a*r[0],i[1]-a*r[1],i[2]-a*r[2]],s=Math.hypot(o[0],o[1],o[2]);s>.001&&(_=[o[0]/s*n,o[1]/s*n,o[2]/s*n])}}this.curlTo=null,this.bend[d]=_[0],this.bend[d+1]=_[1],this.bend[d+2]=_[2];let v=this.kind>=0?this.kind:Ti(this.group),y=this.groupOf(v);this.grp[u]=y,this.knd[u]=v,this.hole?.(e)&&this.n--}done(){let e=this.n;return{count:e,pos:this.pos.subarray(0,e*3),tan:this.tan.subarray(0,e*3),col:this.col.subarray(0,e*3),col2:this.col2.subarray(0,e*3),size:this.size.subarray(0,e*3),params:this.params.subarray(0,e*4),bend:this.bend.subarray(0,e*3),group:this.grp.subarray(0,e),kind:this.knd.subarray(0,e),groupKind:this.groupKind}}},ea=e=>{let t=e[0]-z.eye[0],n=e[1]-z.eye[1],r=e[2]-z.eye[2];return Math.sqrt(t*t+n*n+r*r)},ta=e=>Math.min(3,Math.max(.25,ea(e)/10)),na={half:4.2,apexTop:.88,deck:.1,drop:.41/9,width:1,rails:[.92,.8,.45],posts:[-3.95,-2.5,-1.07,.38,1.82,3.27]},ra=e=>na.apexTop-na.drop*e*e,ia=e=>-2*na.drop*e;function aa(e){let t=e.rand;e.vary=.18;let n=e=>{let t=ia(e),n=Math.hypot(1,t);return[1/n,t/n,0]};for(let r of[-1,1]){let i=r*na.width/2,a=r<0?.84:1,o=e=>ji(e,a);na.rails.forEach((r,a)=>{let s=a===0?.04:.032;for(let a=-na.half;a<na.half;a+=.03){let c=a+(t()-.5)*.04,l=ra(c)+r,u=n(c);t()<.25&&e.dab([c,l,i],u,o(W.bridgeShade),o(W.bridgeShade),.3,s*.8,0),e.dab([c,l+(t()-.5)*s*.4,i],u,o(V(W.bridge,W.bridgeShade,t()*.5)),o(t()<.14?W.bridgeLilac:W.bridgeLight),.22+t()*.2,s*.7,1),t()<.45&&e.dab([c,l+s*.36,i],u,o(t()<.15?W.bridgeLilac:W.bridgeLight),o(W.bridgeLight),.16+t()*.14,s*.3,2),t()<.35&&e.dab([c,l-s*.4,i],u,o(W.bridgeShade),o(W.darkViolet),.18,s*.3,2)}});for(let n of na.posts){let r=ra(n)-.05,a=ra(n)+na.rails[0]+.07;for(let s=r;s<a;s+=.014){let r=(t()-.5)*.07,a=r<-.012?W.bridgeLight:r>.012?V(W.bridge,W.bridgeLilac,.3):W.bridge;e.dab([n+r,s,i],[.04*(t()-.5),1,0],o(a),o(t()<.12?W.bridgeLilac:W.bridgeLight),.16+t()*.1,.04,1),t()<.2&&e.dab([n,s,i],[0,1,0],o(W.bridgeShade),o(W.bridge),.2,.09,0),t()<.06&&e.dab([n-.03,s,i],[0,1,0],o(W.padWhite),o(W.bridgeLight),.1,.022,3)}}for(let r=-na.half;r<na.half;r+=.018){let a=r+(t()-.5)*.03,s=ra(a),c=n(a);t()<.3&&e.dab([a,s-na.deck*.5,i],c,o(W.bridgeShade),o(W.darkViolet),.34,na.deck*.9,0),e.dab([a,s-na.deck*(.15+t()*.7),i],c,o(V(W.bridgeShade,W.bridge,t())),o(t()<.15?W.bridgeLilac:W.bridge),.24+t()*.2,.045,1),t()<.4&&e.dab([a,s-.012,i],c,o(W.bridgeLight),o(W.bridgeLilac),.2,.026,2),t()<.45&&e.dab([a,s-na.deck-.01,i],c,t()<.5?W.bridgeUnder:W.maroon,W.darkViolet,.22,.03,1)}}for(let n=-na.half;n<na.half;n+=.032){let r=n+(t()-.5)*.02,i=ra(r)-.065;t()<.35&&e.dab([r,i-.004,(t()-.5)*.8],[.05*(t()-.5),0,1],V(W.bridgeShade,W.umber,.4),W.bridgeShade,.4,.1,0,1);for(let n=-.45;n<.45;n+=.085){let a=n+(t()-.5)*.04,o=(1-Mi(Math.abs(a),.08,.38))*t(),s=V(V(W.bridgeShade,W.bridge,t()*.6),V(W.umber,W.straw,.25),o*.7);e.dab([r,i,a],[.06*(t()-.5),0,1],s,t()<.15?W.bridgeLilac:V(W.bridge,W.bridgeLight,.4),.15+t()*.1,.034,1,1)}t()<.25&&e.dab([r+.016,i+.001,(t()-.5)*.7],[0,0,1],W.darkViolet,W.bridgeUnder,.3,.01,2,1)}for(let n=0;n<2600;n++){let n=(t()*2-1)*na.half,r=(t()-.5)*na.width;e.dab([n,ra(n)-na.deck+.01,r],[1,ia(n),0],V(W.bridgeUnder,W.leafDark,t()),W.darkViolet,.3,.06,0,0)}}var oa={x0:-9,x1:9,z0:-1.1,z1:7.2},sa=e=>.302*(10-e),ca=(e,t)=>e*(sa(t)*(e<0?.93:.9)+(e<0?Math.max(0,t-4.8)*1.6:Math.max(0,t-4.2)*3.2)),la=z.pitch*Math.PI/180,ua=Math.tan(z.fov*Math.PI/360),da=ua*z.aspect;function fa(e,t){let n=(2*e-1)*da,r=(1-2*t)*ua,i=Math.sin(la)+r*Math.cos(la),a=-Math.cos(la)+r*Math.sin(la);if(i>-.001)return null;let o=-z.eye[1]/i,s=[z.eye[0]+n*o,0,z.eye[2]+a*o];return s[0]<oa.x0||s[0]>oa.x1||s[2]<oa.z0||s[2]>oa.z1||s[2]<oa.z1&&(s[0]<ca(-1,s[2])-.1||s[0]>ca(1,s[2])+.1)?null:s}var pa=null;function ma(e){pa=e}var ha=1.2;function ga(e,t){if(!pa)return null;let{w:n,h:r,px:i}=pa,a=Math.max(0,-e,e-1,-t,t-1),o=Math.min(n-1,Math.max(0,Math.round(Math.min(.985,Math.max(.015,e))*(n-1)))),s=(Math.min(r-1,Math.max(0,Math.round(Math.min(.975,Math.max(.02,t))*(r-1))))*n+o)*4,c=[i[s]/255,i[s+1]/255,i[s+2]/255],l=.299*c[0]+.587*c[1]+.114*c[2];return[c.map(e=>Math.min(1,Math.max(0,l+(e-l)*ha))),Math.max(.3,1-a*1.5)*(a>0?.75:1)]}var _a=[[.43,.022],[.525,.03],[.665,.045],[.8,.05],[.975,.05]];function va(e,t){let n=0;for(let[e,r]of _a)n=Math.max(n,Math.exp(-(((t-e)/r)**2)));let r=.55+t*.9,i=B(e*9/r+1.7,t*40/r+4.1)*.7+Ai(e*26/r,t*95/r+9)*.3,a=Math.exp(-(((e-.47)/.16)**2)-((t-.9)/.045)**2);return(i-.5)*1.3+n*.52-.28-a*.5}var ya={U0:-2.2,U1:2.6,V0:.37,V1:1.3};function ba(e,t){let n=e-z.eye[0],r=-z.eye[1],i=t-z.eye[2],a=r*Math.sin(la)-i*Math.cos(la),o=n/a,s=(r*Math.cos(la)+i*Math.sin(la))/a;return[(o/da+1)/2,(1-s/ua)/2]}function xa(e){let t=e.rand;e.vary=1;let{U0:n,U1:r,V0:i,V1:a}=ya,o=(r-n)*(a-i);for(let s=0;s<o*62e3;s++){let o=n+t()*(r-n),s=i+t()*(a-i),c=fa(o,s);if(!c)continue;let l=[z.eye[0]-c[0],0,z.eye[2]-c[2]],u=ea(c)/z.eye[1],d=.7+(s-.4)*1.1,f=B(o*21+3,s*2.2)*.7+B(o*5,s*7+11)*.3,p=t();if(p<.14){e.dab(c,l,G(B(o*6+50,s*6),[W.deepGreen,.4],[W.waterDark,.7],[W.umber,.88],[W.darkViolet,1]),W.waterDark,.22*u,.15,0,Di,.01);continue}let m=f<.42?V(W.waterDark,W.waterMid,f/.42):V(W.waterMid,W.waterLight,Math.min(1,(f-.42)/.45)),h=ga(o,s),g=1-(h?h[1]:0);h&&(m=V(m,V(h[0],m,Math.min(.15,Math.max(0,.06+(f-.5)*.15))),h[1])),m=V(m,W.deepGreen,.55*g*Math.exp(-(((s-.4)/.05)**2))),m=V(m,W.waterYellow,.22*g*Math.exp(-(((s-.62)/.12)**2)));let _=Math.exp(-(((s-(.985-.13*o))/.022)**2))*+(o>.22),v=Math.exp(-(((o-.5)/.1)**2)-((s-.985)/.02)**2);if(p<.84){let n=t(),r=.25+.75*g;n<.12?m=V(m,W.waterTeal,.6*r):n<.2?m=V(m,W.waterBrown,.6*r):n<.26&&(m=V(m,W.violet,.5*r)),t()<_&&(m=V(W.russet,W.umber,t())),t()<v&&(m=V(W.waterBlue,W.violet,t()*.6)),e.dab(c,l,m,t()<.5?V(m,W.waterYellow,.06+.24*g):V(m,W.waterTeal,.06+.29*g),(.05+t()*.05)*d*u,.05,1,Di,.012)}else{if(f<.5&&t()<.85)continue;let n=G(t(),[W.yellowGreen,.4],[W.waterYellow,.6],[W.mint,.75],[W.waterBlue,.86],[W.emerald,1]);e.dab(c,l,V(n,W.waterLight,.4),W.waterLight,(.035+t()*.05)*d*u,.016,2,Di,.014)}}let s=(n,r,i,a,o,s,c,l=.01)=>{let u=fa(n,r);if(!u)return;let d=ea(u)/z.eye[1];u[1]=l,e.dab(u,[1,0,(t()-.5)*.08],i,a,o,s*d,c,Ei,.006)};e.group=Ci.pads;for(let e=0;e<o*34e3;e++){let e=n+t()*(r-n),o=i+t()*(a-i),c=va(e,o);if(c<-.16||t()>(c<0?.035+(c+.16)*.5:.22+c*3))continue;let l=.6+(o-.4)*1.5,u=G(B(e*3+20,o*5+3)+(t()-.5)*.35+(o-.62)*.5,[W.padLilac,.34],[W.mint,.48],[W.padPale,.6],[W.padTeal,.72],[W.padGreen,1]),d=ga(e,o);d&&(u=V(u,d[0],d[1]));let f=(.09+t()*.1)*l,p=d?.4:.6;t()<p&&s(e+(t()-.5)*.004,o+.0055*l,V(t()<.65?W.violet:W.darkViolet,u,d?.35:0),W.waterDark,f*.9,.016*l,1,.006);let m=2+ +(t()<.4);for(let n=0;n<m;n++){let r=V(u,t()<.3?W.padWhite:W.padGreen,t()*(d?.12:.55)),i=d?d[1]:0;s(e+(t()-.5)*.006*l,o-(n/m-.35)*.007*l,n===m-1?V(r,W.padWhite,.5-.38*i):r,V(u,t()<.5?W.padLilac:W.mint,.5-.35*i),f*(.7+t()*.5),.02*l,2)}}e.vary=.5,e.group=Ci.flowers;for(let s=0;s<o*420;s++){let o=n+t()*(r-n),s=i+t()*(a-i);if(va(o,s)<.04)continue;let c=fa(o,s);if(!c)continue;let l=ta(c),u=ea(c)/z.eye[1],d=(.6+(s-.4)*1.9)*(.8+t()*.5),f=Math.exp(-(((o-.12)/.14)**2)-((s-.66)/.07)**2),p=t()<f?.9:t()*(s<.56?1:.8)+(s<.56?.25:0),m=G(p,[W.white,.4],[W.cream,.55],[W.pink,.86],[W.yellow,.95],[W.rose,1.3]),h=.03*l*d;t()<.8&&e.dab([c[0]+(t()-.5)*h,.02,c[2]+.01],[1,(t()-.5)*.3,0],p<.86?t()<.5?W.crimson:W.magenta:W.iris,W.rose,.05*d,.016*d,2);for(let n=0;n<6;n++){let r=t()*6.283,i=Math.sqrt(t())*h;e.dab([c[0]+Math.cos(r)*i,.035+h*.5+Math.sin(r)*i*.6,c[2]],[Math.cos(r+1.57),Math.sin(r+1.57),0],V(m,W.white,n===0?.6:0),V(m,W.pink,.25),.03*d,.026*d,3)}t()<.6&&e.dab([c[0],.004,c[2]+.014*l*u*d],[1,0,0],V(m,W.padLilac,.6),W.padLilac,.07*d,.012*d*u,2,Ei)}}function Sa(e,t,n,r,i,a,o,s=.3){let c=e.rand,l=ta(t);for(let u=0;u<i;u++){let i=c(),u=c()*6.283,d=(.1+i*.9)*r,f=Math.cos(u)*d,p=Math.sin(u)*d*.5,m=n*(.5+.5*(1-i*i))*(.85+c()*.3),h=[t[0]+(c()-.5)*r*.5,t[1],t[2]+(c()-.5)*r*.4],g=Math.max(3,Math.round(m/(.075*l))),_=c(),v=_<s*.4?W.straw:_<s?W.yellowGreen:o;for(let t=0;t<g;t++){let n=(t+c()*.5)/g,r=[h[0]+f*n*n,h[1]+m*n,h[2]+p*n*n],i=[2*f*n,m,2*p*n],o=V(a,v,Math.min(1,n*1.1+(c()-.5)*.3));e.dab(r,i,o,c()<.3?W.emerald:V(o,W.straw,.35),.11+c()*.05,.02+c()*.012,n>.55?2:1,0,.012*n)}}for(let a=0;a<i*.4;a++)e.dab([t[0]+(c()-.5)*r,t[1]+c()*n*.3,t[2]+(c()-.5)*r*.4],[(c()-.5)*.4,1,0],V(W.deepGreen,c()<.25?W.umber:W.leafDark,c()),W.leafDark,.16,.07,0)}function Ca(e){let t=e.rand;e.vary=1;for(let n=0;n<7e4;n++){let n=(t()*2-1)*11,r=-1.1-t()*2.4,i=[n,Math.min(.45,(-1.1-r)*.25)+Ai(n*.8,r)*.12,r],a=ta(i);if(t()>.55/(a*a))continue;let o=B(n*.7,r*.9+20),s=t();if(s<.15)e.dab(i,[(t()-.5)*.5,1,0],Qi(B(n*1.3+9,r*2)),W.leafDark,.3,.16,0,0,.006);else if(s<.7){let n=o<.6?V(W.grassDark,W.grassMid,o/.6):V(W.grassMid,W.grassBright,(o-.6)/.4);e.dab(i,[(t()-.5)*.7,1,0],n,t()<.3?W.emerald:W.leafLight,.1+t()*.05,.03,1,0,.006)}else o>.45&&e.dab(i,[(t()-.5)*.9,1,0],G(t(),[W.yellowGreen,.5],[W.grassBright,.8],[W.straw,.93],[W.teal,1]),W.grassBright,.07+t()*.05,.018,2,0,.008)}for(let n=-9;n<9;n+=.02)t()<.6&&e.dab([n,.02,-1.1+(t()-.5)*.15],[1,(t()-.5)*.2,0],Qi(t()),W.waterDark,.14,.03,1);for(let n=-9;n<9;){let r=n>.2&&n<2||n>2.9&&n<4.4,i=r?1:Ai(n*.9+4,2),a=.35+t()*.4,o=i>.75?W.grassMid:i>.4?W.grassDark:W.deepGreen,s=i>.75?W.grassBright:i>.4?W.grassMid:W.leafMid;Sa(e,[n,0,-1.15-t()*.7],(r?.72:.5)+t()*.25,a,Math.round(170*a*2),o,s,r?.45:.15),Sa(e,[n+a*.9,0,-1.6-t()*.5],.35+t()*.2,.3,40,W.deepGreen,W.grassDark,.05),n+=a*(1.1+t()*.8)}let n=(n,r,i)=>{for(let a=0;a<70;a++){let a=[n+(t()-.5)*.9,.003,r+t()*t()*.8],o=ea(a)/z.eye[1];e.dab(a,[z.eye[0]-a[0],0,z.eye[2]-a[2]],V(i,W.waterDark,t()*.6),W.waterMid,(.05+t()*.06)*o,.045,1,Ei,.012)}};for(let r of[-1,1]){for(let i=-1;i<7.2;i+=.3){let a=ca(r,i);if(Math.abs(a)>9)break;let o=r<0?i>3.4&&i<5:i>2.5&&i<4.2,s=r<0?.6+t()*.15:.5+t()*.2,c=r>0&&t()<.5,l=c?W.russet:W.deepGreen,u=c?W.olive:G(t(),[W.leafMid,.45],[W.emerald,.7],[W.grassMid,1]);n(a-r*.25,i,c?W.umber:W.deepGreen);let d=i<(r<0?3.4:2.5);Sa(e,[a+r*t()*.3,0,i+(t()-.5)*.2],o?s:d?s*.5:s*(.8+t()*.5),.45,o?210:120,l,u,c?.3:.12)}for(let n=0;n<26e3;n++){let n=-1.1+t()*8.3,i=Math.abs(ca(r,n));if(i>9.5)continue;let a=t(),o=r*(i+.2+a*(9.5-i)),s=[o,.1+a*.5+Ai(o,n)*.15,n],c=ta(s);if(t()>.2/(c*c))continue;let l=B(o*.8+3,n*.8);if(Math.abs(o)<na.half+.3&&n>-.8&&n<1.5&&s[1]+.2>ra(Math.min(na.half,Math.abs(o)))-na.deck)continue;let u=t()<.25;u&&r<0?e.dab([s[0],s[1]-.05,s[2]],[t()-.5,0,t()-.5],V(Qi(l),W.grassDark,.6),W.olive,.3,.16,0,1):e.dab(s,[(t()-.5)*.6,1,(t()-.5)*.3],u?Qi(l):V(W.grassDark,W.grassMid,l),W.olive,u?.3:.16,u?.16:.035,+!u,0,.005)}for(let n=0;n<46;n++){let n=-.8+t()*7.5,i=Math.abs(ca(r,n));if(i>8.5)continue;let a=r*(i+.6+t()*(8.8-i));Math.abs(a)<na.half+.8&&n>-1.2&&n<2||Sa(e,[a,.2,n],.6+t()*.9,.5+t()*.3,90,W.deepGreen,t()<.3?W.olive:W.leafMid,.12)}}e.vary=.4;for(let n=0;n<110;n++){let n=t()<.75?[2.2+t()*3.4,.5+t()*.7,-1.4-t()*1.6]:[-.5+t()*3,.5+t()*.5,-1.3-t()*.8];e.dab(n,[t()-.5,t()-.5,0],W.iris,W.lemon,.045,.034,3)}e.vary=1;for(let n=0;n<6e4;n++){let n=(t()*2-1)*11,r=7.2+t()*7,i=[n,.12+Ai(n,r)*.1,r],a=ta(i);if(t()>.12/(a*a))continue;let o=B(n*.9+9,r*.9),s=t()<.25;e.dab(i,[(t()-.5)*.6,1,(t()-.5)*.3],s?Qi(o):V(W.grassDark,W.grassBright,o),W.straw,.2,s?.12:.03,+!s,0,.004)}for(let n=-9;n<9;n+=.5)Math.abs(n)>2.6&&Sa(e,[n+(t()-.5)*.4,0,7.1+t()*.5],.4+t()*.5,.4,18,W.grassDark,W.grassMid);for(let n=0;n<3e4;n++){let n,r,i;if(t()<.55){i=-.7+t()*7.9;let e=Math.abs(ca(-1,i));if(e>9.3)continue;let a=t();n=-(e+.15+a*(9.5-e)),r=.1+a*.5+Ai(n,i)*.15-.04}else n=(t()*2-1)*9,i=7.2+t()*3,r=.12+Ai(n,i)*.1-.03;let a=B(n*.8+3,i*.8);e.dab([n,r,i],[t()-.5,0,t()-.5],V(V(W.grassDark,W.grassMid,a),W.olive,t()*.4),W.grassDark,.45,.25,0,1)}}function wa(e){let t=e.rand;e.vary=1;let n=(e,t)=>{let n=e*2,r=7.6+Ai(e*6,t*.4)*1.8+t*.22;return[Math.sin(n)*r,t,4-Math.cos(n)*r]},r=e=>11+7*B(e*4.5+11,2.3)+1.6*Math.sin(e*23+1.3)*B(e*9,7),i=4096,a=Float32Array.from({length:4097},(e,t)=>r(t/i*2-1)),o=e=>{let t=(e+1)*.5*i,n=Math.min(4095,Math.floor(t));return a[n]+(a[n+1]-a[n])*(t-n)};for(let r=0;r<13e5;r++){let r=t()*2-1,i=t()*t()*o(r),a=n(r,i),s=ta(a);if(t()>.5/(s*s))continue;let c=B(r*9+2,i*.7),l=B(r*3.5+30,i*.35+4),u=B(r*5+70,i*.9+3),d=Ai(r*16,i*1.1)*6.283,f=Math.cos(r*2),p=Math.sin(r*2),m=e=>[Math.cos(e)*f,Math.sin(e),Math.cos(e)*p],h=t();if(h<.1)e.dab(a,m(1.57+(t()-.5)),Qi(l+(t()-.5)*.3),W.leafDark,.38,.22,0,0,.01);else if(h<.62){let n=c<.6?V(W.leafDark,W.leafMid,c/.6):V(W.leafMid,W.leafLight,(c-.6)/.4*.6);l>.6&&(n=V(n,t()<.5?W.russet:W.umber,Math.min(1,(l-.6)*4))),l<.32&&(n=V(n,t()<.5?W.teal:W.blueGrey,.45)),e.dab(a,m(1.57+Math.sin(d)*.5+(t()-.5)*.5),n,t()<.3?W.sap:W.olive,.1+t()*.06,.04,1,0,.01)}else{if(u<.6&&t()<.94)continue;let n=G(t(),[W.yellowGreen,.14],[W.sap,.42],[W.emerald,.68],[W.leafLight,.88],[W.teal,.95],[W.blueGrey,1]);e.dab(a,m(1.57+Math.sin(d)*.9+(t()-.5)*.9),n,W.leafLight,.055+t()*.045,.026,2,0,.012),t()<.006&&e.dab(a,m(t()*6.283),W.lemon,W.yellowGreen,.035,.028,3)}}for(let r=0;r<16e4;r++){let r=t()*2-1,i=o(r),a=t()<.75?-t()*1.4:t()*t()*.9,s=i+a,c=n(r,s),l=ta(c);if(t()>.5/(l*l))continue;let u=(o(r+.01)-o(r-.01))/.02/15.2,d=Math.cos(r*2),f=Math.sin(r*2),p=[d,u+(t()-.5)*.8,f],m=G(B(r*9+2,s*.7)+(t()-.5)*.3,[W.leafMid,.35],[W.olive,.55],[W.leafLight,.8],[W.sap,1]);a>0&&(m=V(m,W.sky,.25+a/.9*.5)),e.dab(c,p,m,V(m,W.yellowGreen,.3),.07+t()*.05,.03,a>0?2:1,0,.012)}for(let n=0;n<46e3;n++){let n=t()<.5?-1:1,r=1+t()*.5708,i=t()*t()*11,a=n*r*2,o=7.6+3.4*Math.min(1,(r-1)/.25)+Ai(n*r*6,i*.4)*1.8+i*.22,s=[Math.sin(a)*o,i,4-Math.cos(a)*o],c=B(n*r*9+2,i*.7),l=B(n*r*3.5+30,i*.35+4),u=Ai(n*r*16,i*1.1)*6.283,d=Math.cos(a),f=Math.sin(a),p=e=>[Math.cos(e)*d,Math.sin(e),Math.cos(e)*f];if(t()<.16){e.dab(s,p(1.57+(t()-.5)),Qi(l+(t()-.5)*.3),W.leafDark,1.5,.9,0,0,.01);continue}let m=c<.6?V(W.leafDark,W.leafMid,c/.6):V(W.leafMid,W.leafLight,(c-.6)/.4*.6);l>.6&&(m=V(m,t()<.5?W.russet:W.umber,Math.min(1,(l-.6)*4))),l<.32&&(m=V(m,t()<.5?W.teal:W.blueGrey,.45)),e.dab(s,p(1.57+Math.sin(u)*.5+(t()-.5)*.5),m,t()<.3?W.sap:W.olive,.5+t()*.3,.2,1,0,.01)}e.year=()=>Ta,e.kind=N.sky;let s=e.hole;e.hole=()=>!0;for(let n=0;n<2200;n++){let n=t()*6.283,r=.42+t()*1.14,i=[Math.cos(n)*Math.cos(r)*60,Math.sin(r)*60,4+Math.sin(n)*Math.cos(r)*60],a=B(n*3,r*6);e.dab(i,[-Math.sin(n),.15*(t()-.5),Math.cos(n)],V(W.sky,W.cloud,a),W.cloud,10.3,4.5,0)}e.hole=s,e.kind=-1,e.year=e=>Bi(e[2])}var Ta=.3,K={trunk:[.5,.2,.18],trunkDark:[.3,.13,.2],trunkPink:[.82,.52,.46],lit:[.56,.6,.2],lemon:[.8,.76,.25],green:[.33,.45,.2],olive:[.44,.45,.17],deep:[.22,.33,.17],shade:[.2,.36,.33],blue:[.16,.19,.38],violet:[.3,.25,.42],ground:[.33,.13,.14],light:[.85,.8,.3],pale:[.75,.85,.85]},q={crimson:[.5,.15,.2],red:[.62,.2,.17],maroon:[.35,.13,.19],violet:[.36,.26,.4],blue:[.19,.21,.38],band:[.55,.62,.52],green:[.28,.4,.28],teal:[.33,.48,.44],salmon:[.86,.6,.5],path:[.82,.55,.2],ochre:[.74,.6,.26],light:[.96,.9,.62],mauve:[.47,.37,.44],rust:[.76,.36,.14],grey:[.42,.45,.47],ballast:[.45,.4,.48],stone:[.76,.72,.6]},J={sky:[.96,.76,.3],cream:[.97,.9,.62],roof:[.8,.3,.15],red:[.82,.2,.12],orange:[.9,.45,.12],crimson:[.6,.12,.2],green:[.3,.55,.25],teal:[.38,.66,.56],violet:[.4,.2,.4],dark:[.25,.1,.15]},Ea=[Pi,0,Fi],Da=[-Fi,0,Pi];function Oa(e){if(e[1]>25)return!1;let t=Math.atan2(e[0],4-e[2]),n=t<0?Mi(t,-.85,-.55):1-Mi(t,.55,.85);return n>=1?!1:Math.abs(Math.sin(e[0]*127.1+e[1]*311.7+e[2]*74.7)*43758.5453)%1>n||e[1]>6+12*n}var ka=[{x:-.3,z:-13,rad:6,high:17},{x:3.5,z:-27.5,rad:5,high:15}],Aa=[-3.7,1.5,-14.5],ja={x:Aa[0],z:Aa[2],yaw:Math.atan2(-(ka[0].x-Aa[0]),-(ka[0].z-Aa[2])),pitch:Math.atan2(1.5,Math.hypot(ka[0].x-Aa[0],ka[0].z-Aa[2]))};function Ma(e){let t=Li(e[0],e[2]),n=Math.abs(Ri(e[0],e[2]));return e[1]<2&&Math.hypot(e[0]+4.5,e[2]+1)<1.35||e[1]<4.8&&t>-.3&&t<9&&n<(t<2?1:1.9)}function Na(e){let t=e.rand;e.vary=1,e.gain=1.3,e.year=e=>-Hi(Li(e[0],e[2])),e.dabbing=e=>.75*Mi(Li(e[0],e[2]),73,83),e.fromCanvas=e=>{let t=Li(e[0],e[2]);return t>H.wall&&Math.abs(Ri(e[0],e[2]))>18?null:t<13?So(`willow`,e,.8*(1-Mi(t,7,13))):t<76?So(`arches`,e,.8*Mi(t,17,22)):So(`house`,e,.8*Mi(t,73,80))},e.curl=t=>{let n=Li(t[0],t[2]);return n<9?.45*(.5+e.rand()):n<76?.7*(.5+e.rand()):1.25*(.6+.8*e.rand())};let n=(t,n,r,i)=>{let a=Math.min(1.6,ta(t)),o=Li(t[0],t[2]),s=Hi(o),c=e=>(1+1.7*Mi(e,0,1))*(1+1.3*Mi(e,0,1))*(1-.55*Mi(e,.45,1)),l=Math.min(c(o<9?.2:o<20?.45:s-.22),c(s));return i/(n*r*1.4*e.gain*e.gain*a*a*l)},r=(e,r,i,a,o,s,c)=>{for(let l=e;l<r;l+=2){let e=Math.min(r,l+2),u=(e-l)*i*n(U((l+e)/2,0,1),a,o,s);for(let n=0;n<u;n++)c(l+t()*(e-l))}},i=(e,n=.3)=>[e[0]+(t()-.5)*n,(t()-.5)*n*.4,e[2]+(t()-.5)*n],a=()=>[(t()-.5)*.6,1,(t()-.5)*.3],o=e=>t()<1-Mi(e,6,13)?0:t()<Mi(e,73,82)?2:1,s=(e,n,r)=>{let i=t();switch(o(e)){case 0:return n>.5?[G(i,[K.green,.3],[K.olive,.52],[K.lit,.84],[K.lemon,1]),K.lit]:[G(i,[K.shade,.4],[K.blue,.62],[K.green,.85],[K.violet,1]),K.shade];case 2:return[G(i,[J.red,.3],[J.orange,.48],[J.crimson,.6],[J.green,.82],[J.teal,.92],[J.violet,1]),J.orange];default:return r<0?[G(i,[q.blue,.3],[q.violet,.5],[q.maroon,.7],[q.green,.88],[q.crimson,1]),q.violet]:[G(i,[q.crimson,.3],[q.red,.5],[q.maroon,.7],[q.green,.86],[q.teal,.94],[q.violet,1]),q.red]}},c=e=>{let n=t();switch(o(e)){case 0:return G(n,[[.15,.2,.15],.45],[[.22,.11,.13],.7],[[.13,.15,.27],1]);case 2:return G(n,[[.42,.13,.1],.5],[J.dark,.8],[[.3,.18,.1],1]);default:return G(n,[[.27,.09,.14],.5],[[.21,.12,.26],.78],[[.13,.15,.3],1])}},l=n=>{let r=Li(n[0],n[2]),i=B(n[0]*.5+3,n[2]*.5),s=o(r),c=s===0?i>.58?G(t(),[K.light,.5],[K.lit,1]):G(t(),[K.green,.5],[K.shade,.8],[K.ground,1]):s===2?G(t(),[J.green,.5],[J.teal,.7],[J.orange,.85],[J.red,1]):G(t(),[q.green,.5],[q.teal,.72],[q.maroon,.88],[q.ochre,1]);e.dab(n,a(),c,s===0?K.olive:s===2?J.green:q.teal,.16,.035,1)},u=(n,r,a=0)=>{let s=Li(n[0],n[2]),c=B(n[0]*.6+7,n[2]*.6+2);n=[n[0],.1,n[2]];let l=o(s),u=l===0?c>.55?G(t(),[K.light,.6],[K.lemon,1]):G(t(),[K.ground,.5],[K.green,.8],[K.violet,1]):l===2?G(t(),[J.orange,.45],[J.sky,.7],[J.red,.9],[J.crimson,1]):G(t(),[q.path,.42],[q.ochre,.66],[q.rust,.8],[q.green,.9],[q.light,1]);u=V(u,q.light,a*t()),e.dab([n[0],.11,n[2]],i(r),u,V(u,q.light,.4),.14,.04,1,1)};r(2,H.fence,7,.16,.035,3,e=>l(U(e,(t()<.5?-1:1)*(.85+t()*3.6),.12+t()*.1))),r(H.fence,H.wall,56,.14,.03,2.2,n=>{let r=(t()*2-1)*28,a=U(n,r,.1);n>H.road[0]&&n<H.road[1]?u(a,Da,.6):Math.abs(r)<.9?u(a,Ea,.3):n>8.7&&n<12.3?e.dab(a,i(Da),V(q.ballast,t()<.3?q.violet:q.stone,t()*.5),q.stone,.2,.09,1,1):t()<.35&&l(a)});for(let r of H.rails){let a=144*n(U(r,0,.2),.3,.03,2);for(let n=0;n<a;n++)e.dab(U(r+(t()-.5)*.05,(t()*2-1)*72,.2),i(Da,.05),V(q.blue,q.maroon,t()),q.violet,.3,.03,1,1)}let[d,f]=H.allee,p=3.8,m=d+1.9,h=e=>Math.abs((e-m+p*100.5)%p-p/2);r(H.wall,f,17.8,.14,.03,2.2,n=>{let r=-7.4+t()*17.8,a=U(n,r,.1);Math.abs(r)<1.7?n>d&&h(n)<.5&&t()<.35?e.dab([a[0],.11,a[2]],i(Da),G(t(),[q.maroon,.5],[q.violet,.8],[q.crimson,1]),q.maroon,.2,.09,1,1):u(a,n>d?Da:Ea):Math.abs(r)<5.2&&n>d?e.dab(a,i(Ea),c(n),q.maroon,.3,.14,0):l(a)}),r(f,H.house,H.front[1]- -15,.14,.03,2.2,e=>u(U(e,-15+t()*(H.front[1]- -15)),Da));let g=(n,r,i,a,o,l=0)=>{let u=Li(n[0],n[2]),d=B(i*.5+30,a*.3+4)+(a>5?.12:0),f=Ai(i*2,a*1.1)*6.283,p=e=>[Math.cos(e)*r[0],Math.sin(e),Math.cos(e)*r[2]],m=t();if(m<.12)return e.dab(n,p(1.57+(t()-.5)),V(c(u),q.ballast,l*.5),c(u),.38,.22,0,0,.01);let[h,g]=s(u,d,o);m<.75?e.dab(n,p(1.57+Math.sin(f)*.5+(t()-.5)*.5),V(h,q.ballast,l*.45),g,.1,.025,1,0,.01):e.dab(n,p(1.57+Math.sin(f)*.9+(t()-.5)*.9),V(h,g,.5),g,.06,.02,2,0,.012)},_=(e,r,i,a,o,s,c=0)=>{for(let l=0;l<e;l+=2){let u=Math.min(e,l+2),d=(u-l)*r*n(i((l+u)/2,r*.3),.1,.025,1.8);for(let e=0;e<d;e++){let e=l+t()*(u-l),n=r*t()**1.4,d=i(e,n),f=Ai(e*.35+o,n*.4)*1.6+n*.18;g([d[0]+a[2]*f,d[1],d[2]-a[0]*f],a,e+o*7,n,s,c)}}};for(let e of[-1,1])_(25.8,4.5,(t,n)=>U(H.wall+1.6,e*(2.2+t),n),[Da[0]*e,0,Da[2]*e],30+e,e);let v=e.curl;e.curl=null;for(let[r,o,s,l]of[[H.fence,1.5,K.shade,K.blue],[H.wall,1.1,q.stone,q.light]]){let u=r===H.wall?72:28,d=(u-1.2)*2*o*n(U(r,0,1),.2,.06,3);for(let n=0;n<d;n++){let n=t()<.5?-1:1,a=U(r+(t()-.5)*.3,n*(1.2+t()*(u-1.2)),t()*o);t()<.2?e.dab(a,i(Da),c(r),l,.3,.16,0):e.dab(a,i(Da),V(s,l,t()),s,.2,.06,1)}for(let i of[-1,1]){let o=.72*n(U(r,0,1),.2,.06,4);for(let n=0;n<o;n++)e.dab(U(r,i*1.25+(t()-.5)*.2,t()*2.4),a(),r===H.wall?q.stone:K.green,r===H.wall?q.light:K.shade,.2,.06,1)}if(r===H.wall){let i=53.2*n(U(r,0,1),.16,.025,1.6);for(let n=0;n<i;n++)e.dab(U(r,(t()<.5?-1:1)*(1.4+t()*26.6),1.1+t()*.9),[0,1,0],V(q.green,q.blue,t()),q.teal,.16,.025,1)}}e.curl=v;let y=(r,i,o,s)=>{let c=i*.42,l=()=>G(t(),[K.trunk,.45],[K.trunkDark,.68],[K.trunkPink,.86],[K.violet,1]);for(let i=0,a=c*.95*n(r,.22,.07,6);i<a;i++){let n=t(),i=.46*(1-.45*n);e.dab([r[0]+Math.sin(n*5)*.2*n+(t()-.5)*i,r[1]+n*c,r[2]+Math.cos(n*4)*.16*n+(t()-.5)*i],[Math.sin(n*9+t())*.4,1,0],l(),K.trunk,.22,.07,t()<.2?0:1)}for(let a=0;a<5;a++){let s=a*1.26+t(),u=o*(.45+.4*t()),d=i*.95-c;for(let i=0,a=(d+u)*.22*n(r,.22,.05,5);i<a;i++){let n=t(),i=u*n**1.5,a=d*Math.sin(n*1.57),o=d*1.57*Math.cos(n*1.57),f=u*1.5*Math.sqrt(n);e.dab([r[0]+Math.cos(s)*i+(t()-.5)*.1,r[1]+c+a,r[2]+Math.sin(s)*i+(t()-.5)*.1],[Math.cos(s)*f,o,Math.sin(s)*f],l(),K.trunk,.22,.05,1)}}let u=3.1*o*o*1.6*n(r,.14,.022,.3);for(let n=0;n<u;n++){let n=t()*6.283;if(B(n*2.2+r[2],r[0])<.42&&t()<.8)continue;let a=t()<.65?.62+.38*Math.sqrt(t()):Math.sqrt(t()),c=o*a,l=Math.sqrt(Math.max(0,1-a*a)),u=(B(n*2.6+r[2],1.7)-.5)*.18,d=r[1]+i*(.74+.28*l+u*(.4+a)),f=a<.6?d-1.2-t()*2.6*(.4+a):r[1]+.35+t()*1.8*(1-a*.6),p=.5+.3*Math.cos(n-s)*a+(B(n*1.3+r[0],a*3)-.5)*1.1+(t()-.5)*.25,m=t(),h=t()*6.283,g=.1+t()*.12,_=p>.5?G(m,[K.deep,.22],[K.green,.48],[K.olive,.66],[K.lit,.92],[K.lemon,1]):G(m,[K.shade,.38],[K.blue,.62],[K.deep,.84],[K.violet,1]),v=Math.max(3,Math.round((d-f)/(.3*ta(r))));for(let i=0;i<v;i++){let a=(i+t())/v,o=1+.12*Math.sin(a*3.14),s=Math.sin(a*7+h)*g*a,l=[r[0]+Math.cos(n)*c*o+Math.sin(n)*s,d+(f-d)*a,r[2]+Math.sin(n)*c*o-Math.cos(n)*s];if(l[1]<2.7&&Ha(l[0],l[2])<1.3)break;e.dab(l,[Math.sin(n)*Math.cos(a*7+h)*.6,-1,-Math.cos(n)*Math.cos(a*7+h)*.6],_,p>.5?t()<.25?K.lemon:K.green:K.shade,.14,.022,a>.6&&t()<.3?2:1,0,.02*a)}}for(let n=0;n<60;n++)e.dab([r[0]+(t()-.5)*3,r[1]+t()*.6,r[2]+(t()-.5)*3],a(),K.pale,K.shade,.07,.05,2)},b=Math.atan2(-Fi-Pi*.6,-Pi+Fi*.6);e.group=Ci.willow;for(let e of ka)y([e.x,.12,e.z],e.high,e.rad,b);e.group=Ci.way;let x=(r,i,o,l,u=null,d=wi++,f=2)=>{let p=Li(r[0],r[2]),m=e.group;e.group=d;let h=9*i*o*n(r,.1,.022,f);for(let n=0;n<h;n++){let n=t()*6.283,d=t()*2-1,f=Math.sqrt(1-d*d),m=.75+t()*.25,h=[r[0]+Math.cos(n)*f*i*m,r[1]+d*o*m,r[2]+Math.sin(n)*f*i*m];if(t()<.14){e.dab([r[0]+(h[0]-r[0])*.5,r[1]+(h[1]-r[1])*.5,r[2]+(h[2]-r[2])*.5],a(),c(p),c(p),.3,.18,0);continue}let[g,_]=u?[u(),u()]:s(p,.5+.5*d,l);e.dab(h,[-Math.sin(n)+(t()-.5)*.6,(t()-.5)*.8,Math.cos(n)+(t()-.5)*.6],g,_,.1,.022,1,0,.008)}e.group=m},S=(r,i,a)=>{let o=Li(r[0],r[2]),s=i*a*2*n(r,.25,.08,4);for(let n=0;n<s;n++)e.dab([r[0]+(t()-.5)*a,r[1]+t()*i,r[2]+(t()-.5)*a],[0,1,0],c(o),q.maroon,.25,.08,1)},C=(e,n,r,i,a=0,o=null,c=2)=>{if(Wa(e[0],e[2])<1.4||Zi(e[0],e[2])&&Math.abs(Ri(e[0],e[2]))<2)return;let l=wi++,u=Li(e[0],e[2]),d=n*(.32+.12*t()),f=n-d;S(e,d+f*.35,.18+r*.05);let p=a?()=>V(o?o():s(u,.5+t()*.5,i)[0],q.ballast,a*.45):o,m=4+Math.floor(t()*3);for(let n=0;n<m;n++){let a=t()*6.283,o=n===0?0:r*(.3+.35*t()),s=r*(n===0?.7:.4+.22*t()),u=n===0?f*.48:Math.min(s*(.8+.3*t()),f*.4),m=n===0?d+f*.5:d+u*.7+t()*Math.max(0,f-u*1.7);x([e[0]+Math.cos(a)*o,m,e[2]+Math.sin(a)*o],s,u,i,p,l,c)}},w=(r,i,a,o)=>{if(Wa(r[0],r[2])<a+.6)return;let c=Li(r[0],r[2]),l=e.group;e.group=wi++;let u=Math.round(a*a*14);for(let l=0;l<u;l++){let l=t()*6.283,u=a*Math.sqrt(t()),d=i*(.65+.35*t()),f=[Math.cos(l)*(.08+u*.06),1,Math.sin(l)*(.08+u*.06)],p=[r[0]+Math.cos(l)*u,r[1],r[2]+Math.sin(l)*u],m=e=>[p[0]+f[0]*e,p[1]+e,p[2]+f[2]*e],h=Math.max(3,Math.round(d/(.35*ta(p)))),[g]=s(c,.7,o);for(let n=0;n<h;n++)e.dab(m((n+t())/h*d),f,V(g,K.olive,.4),K.lit,.16,.025,1);let _=d*3.2*n(p,.1,.02,1);for(let n=0;n<_;n++){let n=d*(.35+.65*Math.sqrt(t())),r=t()*6.283,a=.2+t()*.6,l=m(n),[u,f]=s(c,.35+n/i*.5+(t()-.5)*.3,o);e.dab([l[0]+Math.cos(r)*a,l[1]-a*.3,l[2]+Math.sin(r)*a],[Math.cos(r),-.35,Math.sin(r)],u,f,.09,.02,t()<.3?2:1,0,.012)}}e.group=l};for(let e of[-1,1]){C(U(4.4+t(),e*(5.2+t()*1.2),.1),10+t()*2.5,3.6,e),w(U(6.6,e*(3.1+t()*.4),.1),5.5+t(),.8,e);for(let n=8.5+t()*2;n<72;n+=4.5+t()*3.5)t()<.3?w(U(6.4-t()*.6,e*n,.1),5+t()*2,.7+t()*.5,e):C(U(5.5-t()*2.5,e*n,.1),8+t()*6,2.6+t()*1.6,e);for(let n=7+t()*2;n<H.wall-.4;n+=3.5+t()*2)C(U(n,e*(75-t()*1.5),.1),8+t()*3,2.6+t(),e,1,null,1.2)}e.kind=N.borders,r(d,f,9.6,.075,.024,2,n=>{let r=t()<.5?-1:1,o=1.7+t()*3.5,l=(.5+1.6*B(n*.5+r*9,o*.6))*(.55+.45*(o-1.7)/3.5),u=U(n,r*o,.1+l*(.25+.75*t())),[d,f]=s(n,B(n*.33+r*20,o*.5),r);t()<.1?e.dab(U(n,r*5.2,.1+l*.4*t()),i(Ea),c(n),c(n),.3,.16,0):e.dab(u,a(),d,f,.075,.024,t()<.3?2:1,0,.01)}),e.kind=N.nasturtiums,r(d,f,1.6,.06,.03,1.6,n=>{let r=U(n,(t()<.5?-1:1)*(1+t()*.8),.12+t()*.15);t()<.62?e.dab(r,i(Ea,.6),V(q.green,q.teal,t()*.5),q.green,.06,.03,1):e.dab(r,i(Ea,.6),G(t(),[q.path,.4],[q.red,.8],[q.ochre,1]),q.path,.05,.03,2)}),e.kind=-1;let T=2.2,E=1.6,ee=(e,n)=>{let r=t();return n>2.6?[G(r,[q.mauve,.24],[q.maroon,.42],[q.violet,.6],[e<0?q.blue:q.crimson,.72],[q.grey,.82],[q.teal,.92],[q.green,1]),q.mauve]:e<0?[G(r,[q.blue,.3],[q.violet,.48],[q.maroon,.64],[q.green,.78],[q.grey,.88],[q.teal,.95],[q.crimson,1]),q.violet]:[G(r,[q.red,.26],[q.crimson,.46],[q.maroon,.62],[q.rust,.7],[q.green,.82],[q.mauve,.92],[q.teal,1]),q.maroon]};e.group=Ci.arches;for(let r=m;r<f;r+=p){let i=e=>{if(e<.25)return[-2.2,e/.25*2,0,1,0];if(e>.75)return[T,(1-e)/.25*2,0,-1,0];let t=(e-.25)/.5*Math.PI,n=T*Math.sin(t),r=E*Math.cos(t),i=Math.hypot(n,r),a=T*E/i**3;return[-2.2*Math.cos(t),2+E*Math.sin(t),n/i,r/i,a]},a=(n,r,a=0)=>{let[o,s,c,l,u]=i(n),d=-l,f=c,p=d*-o+f*(2.48-s)>0?1:-1,m=r*3.9*e.gain*u/.76+a*(t()-.5);return e.curlTo=[Da[0]*d*p*m,f*p*m,Da[2]*d*p*m],[o,s,c,l]},o=U(r,0,2),s=e=>i(e)[1];for(let i=0,s=12*n(o,.26,.012,1);i<s;i++){let[n,i,o,s]=a(.1+t()*.8,.26,.6);e.dab(U(r+(t()-.5)*1.4,n*(1+(t()-.5)*.12),i+(t()-.5)*.3),[Da[0]*o,s,Da[2]*o],G(t(),[q.band,.55],[q.teal,.75],[q.grey,.88],[q.salmon,1]),q.band,.26,.012,1)}for(let l=0,u=32*n(o,.13,.015,2.2);l<u;l++){let n=t(),o=e=>.3+.3*Math.min(1,e/2)+(e<1.6?.2:0);if(t()<.12){let[t,a]=i(n);e.dab(U(r,t,a),[0,1,0],c(r),c(r),.22,.12,0);continue}let[l,u,d,f]=a(n,.13,s(n)<2?1.1:.5),m=o(u),h=u>2?p*.55:1.1,g=u>2.8?t()*.7:0,_=U(r+(t()-.5)*2*h,l+(t()-.5)*2*m,u+(t()-.5)*2*m+g),v=u<2?(t()-.5)*1.6:0,y=[Da[0]*d+Ea[0]*v,f,Da[2]*d+Ea[2]*v],[b,x]=ee(l,u);t()<.9?e.dab(_,y,b,x,.13,.015,1,0,.012):(e.curlTo=null,e.dab(_,y,u>2.6?q.salmon:G(t(),[q.salmon,.4],[q.red,.8],[q.light,1]),q.salmon,.05,.03,2,0,.012))}}r(d,f,6.4,.13,.015,5,n=>{let r=(t()-.5)*6.4,i=3.7+t()*.9-(Math.abs(r)/3.2)**2*.8,a=[Da[0]+(t()-.5)*.6,(t()-.5)*.4,Da[2]+(t()-.5)*.6];if(t()<.25)return e.dab(U(n,r,i+.15),a,V(q.green,c(n),t()*.6),q.teal,.13,.03,1,0,.012);let[o,s]=ee(r,i);e.dab(U(n,r,i),a,o,s,.13,.015,1,0,.012)});for(let e=d+2;e<f-3;e+=5.5)for(let n of[-1,1]){let r=U(e+(t()-.5)*3,n*(6.2+t()*3),.1),i=4.6+t()*1.8;S(r,i-1.8,.3),x([r[0],i,r[2]],2.6+t()*.9,2.3+t()*.6,n)}for(let e of[-1,1])S(U(f-1.5,e*3.4,.1),4.6,.35),x(U(f-1.5,e*1.7,7.4),3.3,2.3,e);e.group=Ci.way;for(let e of[-1,1]){let n=U(f+1.4,e*5.6,.1);S(n,1.5,.5),x([n[0],4.6,n[2]],2.3,4.2,e,()=>G(t(),[J.dark,.3],[J.crimson,.55],[[.16,.3,.16],.8],[J.green,.92],[J.teal,1]))}let te=()=>G(t(),[J.red,.34],[J.orange,.56],[J.crimson,.7],[J.green,.86],[J.teal,.94],[J.cream,1]);for(let[e,t,n]of[[82,-8,2.2],[86,13,2],[85.5,-11.5,1.8],[79,12.5,1.6]]){let r=U(e,t,.1);S(r,1.2,.3),x([r[0],.9+n,r[2]],n,n*.95,Math.sign(t),te)}e.gain=.85;let ne=()=>G(t(),[J.red,.32],[J.crimson,.52],[J.orange,.7],[[.55,.2,.3],.8],[J.green,.92],[J.teal,1]);for(let e=f+1.5;e<H.house-1.6;e+=1.3)for(let n=-12;n<13;n+=1.4){if(Math.abs(n)<2||Math.hypot(e-78.6,n-.3)<2.6)continue;let r=.45+t()*.35;x(U(e+(t()-.5)*.6,n+(t()-.5)*.6,.15+r),r,r*.8,Math.sign(n),ne,Ci.beds)}{let e=U(84.7,6.2,4.9);S(U(84.7,6.2,.1),3,.4),x(e,1.7,2.4,1,()=>G(t(),[J.red,.26],[[.62,.26,.14],.44],[J.crimson,.58],[J.orange,.7],[[.45,.22,.16],.8],[J.green,.9],[J.teal,1])),x(U(Ii[0],Ii[1],2.9),.55,2.6,-1,()=>G(t(),[J.crimson,.3],[[.16,.3,.16],.5],[J.red,.68],[J.green,.84],[J.teal,.92],[J.dark,1]))}e.group=Ci.house;let[D,re]=H.front,O=H.house,ie=6.6,ae=2.6;for(let r=0,a=(re-D)*ie*n(U(O,5,3),.25,.08,3);r<a;r++){let n=D+t()*(re-D),r=t()*ie,a=U(O,n,r),o=((n-D)/3.3%1+1)%1,s=r>.9&&r<2.9?1:r>3.9&&r<5.6?2:0;s&&o>.3&&o<.7&&t()<.5?e.dab(a,i(Da,.6),V(J.orange,J.red,t()*.5),J.orange,.22,.08,1):s&&o>.2&&o<.8&&t()<.15?e.dab(a,i(Da,.6),V(J.green,J.teal,t()),J.teal,.2,.06,1):t()<.2?e.dab(a,i(Da,.1),V(J.orange,J.sky,t()),J.orange,.38,.2,0):e.dab(a,i(Da,.1),V(J.cream,J.sky,t()*.8),J.cream,.25,.08,1)}for(let r=0,a=(re-D)*3.4*n(U(O,5,8),.25,.08,3);r<a;r++){let n=t(),r=D+t()*(re-D),a=Math.abs(r-ae)<2.6;e.dab(U(O+.2+n*2.6,r,ie+n*2.6),i(Da,.08),a?G(t(),[J.roof,.55],[J.red,.8],[J.crimson,1]):V(J.sky,J.orange,t()*.6),a?J.orange:J.cream,.25,.08,t()<.2?0:1)}for(let r of[D+5,ae,re-5])for(let i=0,a=1.6*n(U(O,r,10),.2,.07,5);i<a;i++)e.dab(U(O+2.4,r+(t()-.5)*.8,9+t()*2),[0,1,0],t()<.6?J.roof:J.crimson,J.red,.2,.07,1);r(D,re,5.5,.1,.05,2.5,n=>{let r=B(n*.4+5,2)>.25?t()*(3.8+1.2*B(n*.7,4)):0,i=U(O-1.3+ +!!r+(t()-.5)*.3,n,.3+t()*1+r);if(Math.abs(n-1)<1.3&&!r)return;let a=t()*6.283;e.dab(i,[Math.cos(a),Math.sin(a),(t()-.5)*.4],ne(),J.orange,.12,.05,t()<.4?2:1)});for(let r=0,i=2100*n(U(O+10,5,20),1.2,.6,3.6);r<i;r++){let n=-30+t()*70,r=4+30*t()**1.3,i=B(n*.1,r*.15);if(Mi(Math.abs(n-5),22,35)>B(n*.35+11,r*.3+7)*.8+t()*.35)continue;let a=Math.abs(n-5)>30&&t()<.5?J.violet:r>14?V(J.sky,J.orange,i*.7):V(J.sky,J.cream,i);e.dab(U(O+10+r*.08,n,r),[t()-.5,t()-.5,(t()-.5)*.3],a,r>14?J.orange:J.cream,.9,.75,0)}e.gain=1.3,e.dabbing=null;let oe=()=>G(t(),[W.leafDark,.22],[W.leafMid,.45],[W.emerald,.6],[W.leafLight,.75],[W.yellowGreen,.86],[W.teal,.93],[W.blueGrey,1]),se=()=>G(t(),[W.white,.28],[W.pink,.52],[W.cream,.62],[W.leafMid,.84],[W.leafLight,1]),ce=[[W.crimson,W.rose],[J.orange,W.yellow],[W.pink,W.white],[W.violet,W.blueGrey],[W.magenta,W.pink],[W.yellow,W.white],[q.red,J.orange],[W.iris,W.violet],[W.white,W.pink],[W.rose,W.violet],[q.salmon,W.cream]];e.group=Ci.beds,e.kind=N.beds;for(let[r,i,o,s]of Ya.beds){let[c,l]=ce[Math.floor(t()*ce.length)],u=.35+t()*t()*1.1,d=U((o+s)/2,(r+i)/2,.5),f=(i-r)*(s-o)*n(d,.08,.03,2.4);for(let n=0;n<f;n++){let n=t(),d=t(),f=o+n*(s-o),p=r+d*(i-r),m=Math.min(Math.min(n,1-n)*(s-o),Math.min(d,1-d)*(i-r)),h=u*(.45+.55*Math.min(1,m/.7));if(t()<.5){e.dab(U(f,p,.05+t()*h*.85),a(),oe(),W.leafDark,.08,.025,1,0,.008);continue}let g=t()<.7?c:l;e.dab(U(f,p,h*(.7+.3*t())),[t()-.5,(t()-.5)*.6,t()-.5],V(g,W.white,t()*.15),V(g,W.leafDark,.3),.06,.04,2,0,.01)}}e.kind=-1,e.group=Ci.way;for(let[r,i,o,s]of Ya.lawns){let c=(i-r)*(s-o)*n(U((o+s)/2,(r+i)/2,.1),.16,.035,.35);for(let n=0;n<c;n++){let n=t();e.dab(U(o+t()*(s-o),r+t()*(i-r),.06+t()*.12),a(),n>.6?W.grassBright:n>.25?W.grassMid:W.grassDark,W.leafLight,.16,.035,1,0,.008)}}for(let e=23+t()*2;e<71;e+=6.5+t()*2)for(let n of[-27,-19.5,-12])C(U(e+(t()-.5)*2,n+(t()-.5)*2.4,.1),4.8+t()*2.6,2+t()*.9,-1,0,t()<.45?se:oe,1.6);for(let[e,n]of[[44,29.5],[44.5,43],[30,44],[28.5,28.5]])C(U(e,n,.1),6+t()*3,2.6+t(),1,0,oe,1.6);for(let[e,n]of[[23,52],[30,60],[38,54],[45,62],[50,51.5]])C(U(e,n,.1),8+t()*4,3+t(),1,0,oe,1.6);for(let e=0;e<6.283;e+=.55){let n=.5+t()*.25;x(U(31+Math.cos(e)*2.3,36.4+Math.sin(e)*2.3,.15+n),n,n*.85,1,()=>G(t(),[W.rose,.35],[W.crimson,.55],[W.pink,.7],[W.leafMid,.9],[W.leafDark,1]),Ci.beds,1.6)}for(let e=H.wall+2+t()*2;e<99;e+=6+t()*3)C(U(e,-75.5+t()*2,.1),9+t()*5,3+t()*1.4,-1,0,oe,1.2),C(U(e+2,68.5+t()*2,.1),9+t()*5,3+t()*1.4,1,0,oe,1.2);for(let e=-73+t()*3;e<67;e+=6.5+t()*3)e>-34&&e<44||C(U(99.5+t()*2,e,.1),9+t()*5,3+t()*1.4,Math.sign(e),0,oe,1.2);let le=e.curl;e.curl=null;let k=([r,i,a,o,s,c],l,u,d)=>{let f=e.group;e.group=wi++,e.kind=N.house;let p=o-a>=i-r,m=p?o-a:i-r,h=p?i-r:o-a,g=h/2,_=(e,t,n)=>p?U(a+e,(r+i)/2+t,n):U((a+o)/2+t,r+e,n),v=p?Ea:Da,y=p?Da:Ea,b=c-s,x=Math.hypot(g,b),S=m*s*2,C=h*s*2+h*b,w=m*x*2,T=S+C+w,E=T*n(_(m/2,0,s),.2,.06,2.6),ee=(e,n)=>[e[0]+(t()-.5)*n,(t()-.5)*n*.5,e[2]+(t()-.5)*n];for(let n=0;n<E;n++){let n=t()*T;if(n<S){let n=t()*m,r=t()*s,[i,a]=l(n,r);e.dab(_(n,t()<.5?-g:g,r),ee(v,.15),i,a,.3,.12,1)}else if(n<S+C){let n=(t()-.5)*h,r=t()*(s+b*(1-Math.abs(n)/g)),[i,a]=l(n+m,r);e.dab(_(t()<.5?0:m,n,r),ee(y,.15),i,a,.3,.12,1)}else{let n=t(),r=t()<.5?-1:1,[i,a]=u();e.dab(_(t()*m,r*g*(1-n),s+b*n),ee(v,.1),i,a,.32,.13,t()<.15?0:1)}}if(d){for(let t=0;t<=m+.01;t+=d)for(let n of[-1,1]){for(let r=.5;r<s;r+=.25)e.dab(_(t,n*(g+.02),r),[0,1,0],W.white,W.cream,.18,.05,2);for(let r=0;r<1;r+=.25/x)e.dab(_(t,n*(g*(1-r)+.02),s+b*r+.03),[y[0]*-n*g,b,y[2]*-n*g],W.white,W.cream,.18,.05,2)}for(let t=0;t<m;t+=.25)e.dab(_(t,0,c+.03),v,W.white,W.cream,.18,.06,2)}e.group=f,e.kind=-1},ue=()=>[G(t(),[W.sky,.32],[W.white,.5],[W.mint,.66],[W.blueGrey,.82],[W.padLilac,.92],[W.leafLight,1]),W.cloud],A=e=>{let n=B(Math.floor(e/1.1)*3.7,2);return t()<.55?[V(G(t(),[W.leafMid,.4],[W.emerald,.7],[W.teal,1]),W.sky,.25+.4*n),W.leafMid]:ue()},de=()=>[G(t(),[W.sky,.3],[W.blueGrey,.55],[W.white,.75],[W.waterBlue,1]),W.sky];for(let e of Ya.glass)k(e,(e,n)=>n<.5?[G(t(),[q.rust,.5],[q.maroon,.8],[q.stone,1]),q.rust]:A(e),de,1.1);let fe=()=>G(t(),[[.86,.62,.56],.4],[[.9,.74,.64],.7],[[.78,.53,.5],.9],[W.cream,1]),pe=(e,n)=>{let r=(e/3.2%1+1)%1;return(n>1&&n<2.4||n>3.3&&n<4.6)&&r>.3&&r<.7?t()<.6?[V(W.emerald,W.teal,t()),W.leafDark]:[V(W.darkViolet,W.blueGrey,t()),W.darkViolet]:[fe(),W.cream]},j=()=>[G(t(),[[.42,.44,.5],.45],[[.52,.52,.56],.75],[[.34,.35,.42],1]),[.5,.5,.55]];k(Ya.houses[0],pe,j,0),k(Ya.houses[1],(e,t)=>t>4.2?ue():[V(fe(),W.cream,.5),W.cream],()=>t()<.45?ue():j(),0),k(Ya.houses[2],pe,()=>[G(t(),[[.62,.3,.22],.5],[[.5,.24,.2],.8],[[.72,.42,.3],1]),[.62,.3,.22]],0),e.curl=le,e.group=Ci.way,e.gain=1.3,e.group=Ci.sky,e.hole=()=>!0,e.dabbing=null,e.fromCanvas=null,e.year=()=>Ta;let me=[22,0,45];for(let n=.02;n<1.5;n+=.045){let r=Math.max(6,Math.ceil(6.283*130*Math.cos(n)/7.5));for(let i=0;i<r;i++){let a=(i+t())/r*6.283,o=n+(t()-.5)*.03,s=[me[0]+Math.cos(a)*Math.cos(o)*130,Math.sin(o)*130,me[2]+Math.sin(a)*Math.cos(o)*130],c=B(a*3+9,o*6);e.dab(s,[-Math.sin(a),.15*(t()-.5),Math.cos(a)],V(V(W.sky,W.cloud,c),W.cream,Math.max(0,.5-o*2)),W.cloud,10.3/e.gain,4.5/e.gain,0)}}e.gain=1,e.hole=null}var Pa=zi(1905.5),Fa=e=>e.map(([e,t])=>[-e,-t]),Ia=Fa([[-36.8,77.1],[-29.1,74.9],[-26.8,73.9],[-24.8,71.5],[-24.1,67.9],[-22.1,61.3],[-18.7,56.9],[-15.9,54.2],[-14,52.3],[-12.2,50.1],[-11,46.9],[-10.2,41.8],[-7.5,35.3],[-1.7,17.6],[1,7.2],[.6,6.4],[-1.5,5.9],[-4,6.2],[-6,4.6],[-7.4,4],[-7.6,6.2],[-6.2,8.7],[-9.2,11],[-12.5,11.9],[-16.5,12.6],[-20.7,14.6],[-23.5,17.2],[-27,20.8],[-30.1,27.2],[-32.8,32.6],[-33.9,37.7],[-34.4,40.2],[-38.5,46.5],[-41.8,53.2],[-44.1,59],[-45.5,63.7],[-46.1,67.8],[-43.9,74],[-42,76.1],[-40.2,77]]),La=Fa([[4.2,0],[6.5,.9],[7,3.6],[5.9,7.4],[4.4,10.6],[3.7,14.5],[1.2,17],[-1.3,22.9],[-3.5,32.4],[-6.8,39.7],[-8.9,46.8],[-9.4,49.4],[-11.8,52.3],[-14.5,55],[-17.6,57.9],[-19.7,61.9],[-20.6,67.1],[-24,73.7],[-29.1,77.2],[-35.3,79.3],[-43.6,78.1],[-46.4,73.4],[-46.8,68.4],[-47,61.9],[-44.4,55.3],[-42.1,49.4],[-40.1,45.6],[-38.1,39.2],[-36.2,35.5],[-33.4,31.7],[-30.4,22.5],[-28.1,19.2],[-25.7,16.3],[-23.1,14.4],[-19.4,11.6],[-15.6,10.3],[-12.8,9.4],[-10.7,7.7],[-9.6,6.1],[-9,3.4],[-9.1,0]]),Ra=Fa([[-43.6,78.1],[-35.3,79.3]]),za=[[-6.5,-.9],[-10.6,2.5],[-11.4,7.5],[-9.4,12],[-4.5,13.8],[1,14.2],[6,13.8],[11.5,12.6],[13.2,7.5],[12.6,2.8],[10.8,-.8],[9.6,-6.1]],Ba=(e,t,n)=>{let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let[o,s]=e[i],[c,l]=e[a];s>n!=l>n&&t<(c-o)*(n-s)/(l-s)+o&&(r=!r)}return r},Va=(e,t,n,r)=>{let i=1/0;for(let a=0,o=e.length-+!r;a<o;a++){let[r,o]=e[a],[s,c]=e[(a+1)%e.length],l=s-r,u=c-o,d=Math.max(0,Math.min(1,((t-r)*l+(n-o)*u)/(l*l+u*u))),f=t-r-l*d,p=n-o-u*d;i=Math.min(i,f*f+p*p)}return Math.sqrt(i)},Ha=(e,t)=>Va(La,e,t,!1),Ua=(e,t)=>Va(za,e,t,!1),Wa=(e,t)=>Math.min(Ha(e,t),Ua(e,t)),Ga=(e,t)=>Va(Ia,e,t,!0),Ka=(e,t)=>Ba(Ia,e,t),qa=(e,t)=>{let n=Li(e,t);if(Ka(e,t)||fo(e,t)&&n<0)return 0;let r=(e,t)=>Math.max(0,Math.min(1,1-(e-t)/1)),i=n>-.6&&n<H.fence?r(Math.abs(Ri(e,t)),.85):0;return Math.max(i,n<=6.5?r(Wa(e,t),1):0)},Ja=(()=>{let e=[...La,...za].map(e=>e[0]),t=[...La,...za].map(e=>e[1]),[n,r]=[H.x+Pi*H.fence,H.z+Fi*H.fence];return[Math.min(...e,n,H.x)-2,Math.max(...e,n,H.x)+2,Math.min(...t,r,H.z)-2,Math.max(...t,r,H.z)+2]})(),Ya={all:[-73,66,H.wall,99],paths:[[-72,65,17.6,19.2],[-50,48,73.8,75.4],[-50.6,-49,19.2,96],[-32.2,-30.6,19.2,73.8],[24.8,26.4,19.2,73.8],[46.4,48,19.2,96],[7,46.4,47.4,48.8],[7,46.4,61,62.4],[-72,-50.6,51.8,53.4],[-49,-15,88.6,90.2],[26,46.4,88.6,90.2],[27,46.4,79.4,96]],lawns:[[-30.6,-7.6,19.2,73.8],[26.4,46.4,27,47.4],[-72,-50.6,74,76.5],[48,66,19.2,52]],glass:[[-69.5,-65.5,54.5,72,2.2,3.4],[-63,-57.5,54.5,72,2.4,3.8],[53.5,63.5,76.5,92.5,2.8,4.6]],houses:[[-70,-53,77.5,93,5.5,9],[51,63.5,55,65,5.2,7.6],[37,46,90.6,96.5,4.5,7]],beds:[]};{let e=Ya.beds,t=(t,n,r,i,a,o)=>{for(let s=t;s+a<=n+.01;s+=a+o)e.push([s,s+a,r,i])},n=(t,n,r,i,a,o)=>{for(let s=r;s+a<=i+.01;s+=a+o)e.push([t,n,s,s+a])};t(-71,-51.2,19.8,51.2,1.4,.8),n(-48.6,-40.9,19.8,73.2,3.4,.9),n(-40.1,-32.6,19.8,73.2,3.4,.9);for(let[e,n]of[[19.8,46.8],[49.4,60.4],[63,73.2]])t(10.6,24.4,e,n,1.5,.8),n<47?t(26.8,46,e,26.4,1.5,.8):t(26.8,46,e,n,1.5,.8);n(-48.6,-15.4,76,88,2.2,.9),n(14,26,76,88,2.2,.9),t(-72,-50.8,94,97,1.6,.9)}var Xa=(e,t,[n,r,i,a],o=0)=>t>n-o&&t<r+o&&e>i-o&&e<a+o,Za=(e,t,[n,r,i,a])=>{let o=Math.max(0,n-t,t-r),s=Math.max(0,i-e,e-a);return Math.sqrt(o*o+s*s)},Qa=(e,t)=>Math.max(0,Math.min(1,1-e/t)),$a=(e,t,n)=>{let r=1/0;for(let i of n)r=Math.min(r,Za(e,t,i));return r},eo=(e,t)=>+!!Xa(Li(e,t),Ri(e,t),[-76,69,H.fence+.3,108]),to=(e,t)=>{let n=Li(e,t),r=Ri(e,t);return Xa(n,r,Ya.all,2)?Qa($a(n,r,Ya.lawns),.5):0},no=(e,t)=>{let n=Li(e,t),r=Ri(e,t);return Xa(n,r,Ya.all,2)?Qa($a(n,r,Ya.beds)-.15,.4):0},ro=(e,t)=>{let n=Li(e,t),r=Ri(e,t);return n>H.road[0]-.3&&n<H.road[1]+.3&&r>-76&&r<69?n<H.road[0]||n>H.road[1]?.6:1:Xa(n,r,Ya.all,2)?Qa($a(n,r,Ya.paths),.8):0},io=(e,t)=>Xa(e,t,Ya.all)&&(Ya.paths.some(n=>Xa(e,t,n,.3))||Ya.lawns.some(n=>Xa(e,t,n,-.5))),ao=(e,t)=>{let n=Li(e,t),r=Ri(e,t);return n>H.fence+.3||Math.abs(r)>76||e>-20&&e<16&&t>-1.6&&t<24&&n<0?0:+!Ka(e,t)},oo=(()=>{let e=Ia.map(e=>e[0]),t=Ia.map(e=>e[1]),n=[U(H.fence,-77),U(H.fence,77),U(-10,-77),U(-10,77)];return[Math.min(...e,...n.map(e=>e[0]))-12,Math.max(...e,...n.map(e=>e[0]))+12,Math.min(...t,...n.map(e=>e[2]))-12,Math.max(...t,...n.map(e=>e[2]))+12]})(),so=(()=>{let e=[U(H.fence,-77),U(H.fence,70),U(109,-77),U(109,70)];return[Math.min(...e.map(e=>e[0])),Math.max(...e.map(e=>e[0])),Math.min(...e.map(e=>e[2])),Math.max(...e.map(e=>e[2]))]})(),co=[Math.min(...Ia.map(e=>e[0]))-1,Math.max(...Ia.map(e=>e[0]))+1,Math.min(...Ia.map(e=>e[1]))-1,Math.max(...Ia.map(e=>e[1]))+1],lo=(e,t,n)=>Ka(e,t)||Ka(e+n,t)||Ka(e-n,t)||Ka(e,t+n)||Ka(e,t-n),uo=(e,t)=>Mi(-t,7,11)*(1-Mi(Li(e,t),5.5,7)),fo=(e,t)=>Math.hypot(e,t-4)<9.6&&t<8.4,po=(e,t)=>(t>=8.4&&e<14||e<=-9.8&&e>-18)&&t>-6&&t<24&&Li(e,t)<5.5,mo=(e,t)=>{let n=Li(e,t);return n>-1&&n<20&&Math.abs(Ri(e,t))<7};function ho(e){let t=e.rand;e.vary=1,e.gain=1.2,e.year=()=>Pa,e.dabbing=null,e.fromCanvas=null,e.curl=null,e.hole=null;let n=(1+1.7*Mi(Pa,0,1))*(1+1.3*Mi(Pa,0,1)),r=.7,i=e=>Math.max(1,r/ta(e)),a=(t,i,a,o)=>{let s=Math.min(1.6,Math.max(r,ta(t)));return o/(i*a*1.4*e.gain*e.gain*s*s*n)},o=()=>[(t()-.5)*.6,1,(t()-.5)*.3],s=e=>[z.eye[0]-e[0],0,z.eye[2]-e[2]],c={},l=e.n,u=t=>{c[t]=(c[t]??0)+e.n-l,l=e.n},d=(e,t,n=0)=>B(e*.21+40,t*.21+n*.3);e.year=e=>Bi(e[2]),e.group=Ci.water,e.kind=N.water;for(let n=0;n<9e4;n++){let n=3.5+t()*(oa.z1+.15-3.5),r=ca(-1,n),i=ca(1,n),a=r+t()*(i-r),[o,c]=ba(a,n);if(o>ya.U0&&o<ya.U1&&c>ya.V0&&c<ya.V1)continue;let l=[a,0,n],u=ea(l)/z.eye[1],d=ga(Math.min(1,Math.max(0,o)),Math.min(1,Math.max(0,c))),f=B(a*.9+3,n*.3)*.7+B(a*.3,n*.8+11)*.3,p=f<.42?V(W.waterDark,W.waterMid,f/.42):V(W.waterMid,W.waterLight,Math.min(1,(f-.42)/.45));d&&(p=V(p,d[0],.55));let m=Math.exp(-Math.min(i-a,a-r,oa.z1+.15-n)/.6);p=V(p,W.deepGreen,.6*m),t()<.14?e.dab(l,s(l),G(t(),[W.deepGreen,.45],[W.waterDark,.75],[W.darkViolet,1]),W.waterDark,.22*u,.15,0,Di,.01):e.dab(l,s(l),p,t()<.5?V(p,W.waterYellow,.2):V(p,W.waterTeal,.3),(.06+t()*.05)*u,.05,1,Di,.012)}e.year=()=>Pa;for(let n=-22;n<56;n+=2)for(let r=-90;r<30;r+=2){let c=[n+1,0,r+1],l=Wa(c[0],c[2]),f=[[0,0],[1,0],[0,1],[1,1],[.5,.5]].some(([e,t])=>Ka(n+e*2,r+t*2));if(!(l>20&&!f)&&!(!f&&(fo(c[0],c[2])||Li(c[0],c[2])>6.5))){e.group=Ci.water,e.kind=N.eastWater,u(`ground`);for(let i=0,o=4*a(c,.08,.05,1.4);i<o;i++){let i=n+t()*2,a=r+t()*2;if(!Ka(i,a))continue;let o=[i,0,a],c=Ga(i,a),l=B(i*.9+3,a*.12)*.7+B(i*.3,a*.5+11)*.3,u=Math.exp(-c/3.5),d=ea(o)/z.eye[1];if(t()<.14+.2*u){e.dab(o,s(o),G(t(),[W.deepGreen,.45],[W.waterDark,.75],[W.darkViolet,1]),W.waterDark,.22*d,.15,0,Di,.01);continue}let f=l<.45?V(W.waterDark,W.waterMid,l/.45):V(W.waterMid,W.waterLight,Math.min(1,(l-.45)/.4));f=V(f,W.deepGreen,.6*u),t()<.25*(1-u)&&(f=V(W.waterBlue,W.cloud,t()*.7)),e.dab(o,s(o),f,t()<.5?V(f,W.waterYellow,.2):V(f,W.waterTeal,.3),(.06+t()*.05)*d,.05,1,Di,.012)}u(`water`),e.group=Ci.pads,e.kind=N.eastPads;for(let i=0,o=4*a(c,.12,.02,1.4);i<o;i++){let i=n+t()*2,a=r+t()*2;if(!Ka(i,a))continue;let o=Ga(i,a),s=B(i*.32+7,a*.2+3)*.7+Ai(i*1.1,a*.8+5)*.3-.47+.2*Math.exp(-(((o-3)/2.5)**2));if(s<0||t()>s*6)continue;let c=G(B(i*.15+20,a*.15)+(t()-.5)*.3,[W.padGreen,.4],[W.emerald,.55],[W.padTeal,.75],[W.yellowGreen,.88],[W.mint,1]),l=(.22+t()*.18)*10/Math.max(10,ea([i,0,a]));t()<.5&&e.dab([i,.015,a+.03],[1,0,(t()-.5)*.1],V(W.deepGreen,W.darkViolet,t()),W.waterDark,l,l*.22,1,0,.004);for(let n=0;n<2;n++){let r=V(c,t()<.25?W.mint:W.leafLight,t()*.4);e.dab([i+(t()-.5)*.08,.03+n*.012,a-n*.02],[1,0,(t()-.5)*.1],n?V(r,W.yellowGreen,.3):r,V(c,W.teal,.4),l*(.7+t()*.5),l*.2,2,0,.004)}if(s>.12&&t()<.008){let n=G(t(),[W.white,.45],[W.pink,.85],[W.rose,1]),r=10/Math.max(10,ea([i,0,a]));for(let o=0;o<5;o++){let s=t()*6.283;e.dab([i+Math.cos(s)*.05,.05+Math.sin(s)*.03,a],[Math.cos(s+1.57),Math.sin(s+1.57),0],V(n,W.white,o?0:.6),W.pink,.05*r,.035*r,3)}}}u(`pads`),e.group=Ci.banks,e.kind=N.eastLawn;for(let s=0,l=4*a(c,.2,.05,1.8);s<l;s++){let a=n+t()*2,s=r+t()*2;if(Ka(a,s)||fo(a,s)||Li(a,s)>6.5)continue;let c=po(a,s)?Math.min(Wa(a,s),6):Wa(a,s);if(c>20)continue;if(c>12){t()<.12&&e.dab([a,.06,s],[t()-.5,0,t()-.5],G(t(),[W.deepGreen,.4],[W.leafDark,.7],[W.darkViolet,.85],[W.umber,1]),W.leafDark,.45,.3,0,1);continue}let l=d(a,s);if(c<1)continue;let u=[a,.1+t()*.12,s],f=i(u);if(t()<.1){e.dab([a,.08,s],o(),G(t(),[W.deepGreen,.55],[W.grassDark,.8],[W.umber,1]),W.leafDark,.3*f,.16*f,0,0,.006);continue}let p=B(a*.7,s*.9+20),m=l>.6?V(W.grassMid,W.grassBright,p):p<.6?V(W.grassDark,W.grassMid,p/.6):V(W.grassMid,W.yellowGreen,(p-.6)/.4);e.dab(u,o(),m,t()<.3?W.emerald:W.leafLight,(.16+t()*.06)*f,.045*f,1,0,.008)}}}u(`ground`),e.group=Ci.banks,e.kind=N.eastReeds;for(let n=0;n<Ia.length;n++){let[r,i]=Ia[n],[a,s]=Ia[(n+1)%Ia.length],c=Math.hypot(a-r,s-i);for(let n=0;n<c;n+=1.6+t()*2.4){let l=n/c,u=r+(a-r)*l,d=i+(s-i)*l;if(Math.hypot(u,d-4)<10.5||t()<.35)continue;let f=.5+t()*.9;if(Sa(e,[u,.05,d],f,.6+t()*.5,Math.round(10+14*f),W.grassDark,t()<.5?W.grassBright:W.teal,.25),t()<.25)for(let n=0;n<6;n++)e.dab([u+(t()-.5)*.4,f*.8+t()*.2,d+(t()-.5)*.4],o(),G(t(),[W.violet,.5],[W.darkViolet,.75],[W.iris,1]),W.violet,.05,.035,3)}}u(`reeds`),e.group=Ci.bridge,e.kind=N.eastBridge;{let[[n,r],[i,a]]=Ra,o=Math.hypot(i-n,a-r),s=(i-n)/o,c=(a-r)/o,l=-c,u=s;for(let i=0,a=o*900;i<a;i++){let i=t()*o,a=(t()-.5)*1.6,d=t(),f=n+s*i+l*a,p=r+c*i+u*a;if(d<.5)e.dab([f,.32,p],[l,0,u],V(W.bridge,W.bridgeUnder,t()*.5),W.bridgeShade,.12,.04,1,0,.002);else{let a=t()<.5?-.8:.8,o=.35+(t()<.5?.85:.45)+(t()-.5)*.04,d=t()<.2;e.dab([n+s*i+l*a,d?.35+t()*.9:o,r+c*i+u*a],d?[0,1,0]:[s,0,c],G(t(),[W.bridge,.5],[W.bridgeLight,.8],[W.bridgeShade,1]),W.bridgeLilac,.12,.025,2,0,.002)}}}u(`bridge`),e.kind=N.eastTrees;let f=(n,r,i,s,c=0,l=1)=>{let u=e.group;e.group=wi++;let f=9*Math.max(r,s)*i*a(n,.1*l,.022*l,1);for(let a=0;a<f;a++){let a=t()*6.283,u=t()*2-1,f=Math.sqrt(1-u*u),p=.75+t()*.25,m=[n[0]+Math.cos(a)*f*r*p,n[1]+u*i*p,n[2]+Math.sin(a)*f*s*p];if(m[1]<.1)continue;if(t()<.14){e.dab([n[0]+(m[0]-n[0])*.5,n[1]+(m[1]-n[1])*.5,n[2]+(m[2]-n[2])*.5],o(),Qi(t()),W.leafDark,.3,.18,0,0,.006);continue}let h=.5+.5*u-.25*Math.sin(a)+(d(m[0],m[2],m[1])-.5),g=h>.75?G(t(),[W.leafLight,.4],[W.yellowGreen,.7],[W.sap,.9],[W.lemon,1]):h>.4?G(t(),[W.leafMid,.45],[W.emerald,.7],[W.sap,.85],[W.teal,1]):G(t(),[W.leafDark,.45],[W.deepGreen,.7],[W.blueGrey,.85],[W.darkViolet,1]),_=c>0&&t()<c?[(t()-.5)*.2,-1,(t()-.5)*.2]:[-Math.sin(a)+(t()-.5)*.6,(t()-.5)*.8,Math.cos(a)+(t()-.5)*.6];e.dab(m,_,g,V(g,W.leafDark,.3),(c>0?.16:.1)*l,.022*l,t()<.3?2:1,0,.01)}e.group=u},p=(n,r,i)=>{for(let o=0,s=i*.4*a([n,1,r],.25,.06,3);o<s;o++)e.dab([n+(t()-.5)*.35,t()*i,r+(t()-.5)*.35],[0,1,0],G(t(),[W.umber,.5],[W.maroon,.8],[W.darkViolet,1]),W.russet,.25,.06,1)};for(let e=0;e<La.length;e++){let[n,r]=La[e],[i,a]=La[(e+1)%La.length],o=Math.hypot(i-n,a-r),s=(i-n)/o,c=(a-r)/o;for(let e=0;e<o;e+=5+t()*4){let l=e/o,u=n+(i-n)*l,d=r+(a-r)*l;for(let e of[-1,1])for(let n of[0,1]){let r=n?9+t()*5:3.5+t()*3.5,i=u-c*e*r,a=d+s*e*r;if(Ba(La,i,a)||Ha(i,a)<2.8||Li(i,a)>H.fence-1.5||po(i,a)||fo(i,a)||mo(i,a)||Ua(i,a)<2.8||lo(i,a,1.5))continue;let o=n?3.6+t()*2.4:2.2+t()*1.8,l=n?6+t()*6:3.5+t()*3.5;(!n||t()<.3)&&p(i,a,l*.6),f([i,l,a],o,o*(.8+t()*.5),o,0,n?2:1.5),n&&f([i+(t()-.5)*3,o*.5+.4,a+(t()-.5)*3],o*.9,o*.6,o*.9,0,2)}}}for(let e=0;e<za.length-1;e++){let[n,r]=za[e],[i,a]=za[e+1],o=Math.hypot(i-n,a-r),s=(i-n)/o,c=(a-r)/o;for(let e=0;e<o;e+=5+t()*4){let l=e/o,u=n+(i-n)*l,d=r+(a-r)*l,m=-c*u+s*(d-4)>0?1:-1;for(let e of[0,1]){let n=e?9+t()*5:3.5+t()*3.5,r=u-c*m*n,i=d+s*m*n;if(Wa(r,i)<2.8||Math.hypot(r,i-4)<12||mo(r,i)||lo(r,i,1.5)||Li(r,i)>H.fence-1.5)continue;let a=e?3.6+t()*2.4:2.2+t()*1.8,o=e?6+t()*6:3.5+t()*3.5;(!e||t()<.3)&&p(r,i,o*.6),f([r,o,i],a,a*(.8+t()*.5),a,0,e?2:1.5),e&&f([r+(t()-.5)*3,a*.5+.4,i+(t()-.5)*3],a*.9,a*.6,a*.9,0,2)}}}for(let e=0;e<La.length;e++){let[n,r]=La[e];if(!(t()<.45))for(let e=0;e<6;e++){let e=n+(t()-.5)*8,i=r+(t()-.5)*8;if(!(!Ba(La,e,i)||fo(e,i)||mo(e,i)||lo(e,i,.5)||Ha(e,i)<2.2)){if(t()<.45){let n=5+t()*3;p(e,i,n),f([e,n-1,i],3,3.2,3,.7)}else f([e,.9,i],1.2+t(),.9,1.2+t());break}}}for(let e=-.95;e<=.05;e+=.16+t()*.06){let n=12.5+t()*2.5,r=Math.sin(e)*n,i=4-Math.cos(e)*n;if(Ha(r,i)<3.5||mo(r,i)||lo(r,i,1))continue;let a=9+t()*5,o=3.5+t()*1.5;f([r,a,i],o,o*1.1,o,0,2.5),f([r+(t()-.5)*2,a*.45,i+(t()-.5)*2],o*.9,o*.7,o*.9,0,2.5)}u(`trees`),e.year=e=>Bi(e[2]),e.gain=1,e.kind=-1}function go(e=1899){let t=new $i(e),n={};for(let[e,r]of Object.entries({foliage:wa,banks:Ca,water:xa,bridge:aa,east:ho,axis:Na})){let i=t.n;t.hole=e===`foliage`?e=>Ma(e)||Oa(e):e===`banks`?Ma:null,t.group={foliage:Ci.trees,banks:Ci.banks,water:Ci.water,bridge:Ci.bridge,axis:Ci.way}[e]??0,r(t),n[e]=t.n-i}return t.done()}var _o={};for(let[e,t]of Object.entries(Si)){let n=atob(t.data),r=new Uint8Array(n.length);for(let e=0;e<n.length;e++)r[e]=n.charCodeAt(e);_o[e]={w:t.w,h:t.h,px:r}}function vo(e,t,n,r,i){let a=[-Math.sin(t)*Math.cos(n),Math.sin(n),-Math.cos(t)*Math.cos(n)],o=[Math.cos(t),0,-Math.sin(t)],s=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]],c=Math.tan(r*Math.PI/360);return{pos:e,fwd:a,right:o,up:s,tanV:c,tanH:c*i}}var yo=(e,t,n,r)=>{let i=[t[0]-e[0],t[1]-e[1],t[2]-e[2]];return vo(e,Math.atan2(-i[0],-i[2]),Math.atan2(i[1],Math.hypot(i[0],i[2])),n,r)},bo=Math.PI/2-Ni,xo={willow:yo(Aa,[ka[0].x,3,ka[0].z],50,3600/2991),arches:vo(U(30,0,1.5),bo,.05,50,2839/2998),house:vo(U(78.6,.3,1.5),bo-.48,.3,50,3365/2955)};function So(e,t,n){let r=xo[e],i=_o[e],a=[t[0]-r.pos[0],t[1]-r.pos[1],t[2]-r.pos[2]],o=a[0]*r.fwd[0]+a[1]*r.fwd[1]+a[2]*r.fwd[2];if(o<.3)return null;let s=.5+(a[0]*r.right[0]+a[1]*r.right[1]+a[2]*r.right[2])/o/r.tanH/2,c=.5-(a[0]*r.up[0]+a[1]*r.up[1]+a[2]*r.up[2])/o/r.tanV/2;if(s<.02||s>.98||c<.02||c>.98)return null;n*=Mi(Math.min(s,1-s,c,1-c),.02,.14);let l=Math.min(i.w-1,Math.floor(s*i.w)),u=(Math.min(i.h-1,Math.floor(c*i.h))*i.w+l)*8,d=i.px,f=d[u+6]/255*Math.PI,p=Math.cos(f),m=-Math.sin(f),h=[r.right[0]*p+r.up[0]*m,r.right[1]*p+r.up[1]*m,r.right[2]*p+r.up[2]*m];return{col:[d[u]/255,d[u+1]/255,d[u+2]/255],col2:[d[u+3]/255,d[u+4]/255,d[u+5]/255],dir:h,coh:d[u+7]/255,k:n}}function Co(e,t){if(qi(e,t))return{name:`The Japanese bridge`,canvas:null,at:`bridge`};let n=Li(e,t),r=Math.abs(Ri(e,t)),i=n>6?1:Mi(n,.5,5)*(1-Mi(r,2,5));return uo(e,t)>.5?{name:`The water-lily pond`,canvas:`Water Lilies, 1903–08`,at:`water`}:i<.4?t>6.5?{name:`His bank`,canvas:`The Japanese Footbridge, 1899`,at:`bank`}:Bi(t)<zi(1902.5)?{name:`The water-lily pond`,canvas:`The Japanese Footbridge, 1899`,at:`bank`}:{name:`The water-lily pond`,canvas:`Water Lilies, 1903–08`,at:`water`}:n<H.fence?{name:`Under the willows`,canvas:`Weeping Willow, 1918–19`,at:`willow`}:n<H.wall?{name:`The railway and the road`,canvas:null,at:`road`}:n<H.allee[0]?{name:`The Clos Normand`,canvas:null,at:`gate`}:n<H.allee[1]?{name:`The Grande Allée`,canvas:`Path under the Rose Arches, 1920–22`,at:`allee`}:{name:`The house`,canvas:`The Artist's House Seen from the Rose Garden, 1922–24`,at:`house`}}var wo=(e,t=0)=>{let n=U(e,t);return[n[0],n[2]]},To=new URL(`japanese-footbridge-1899-nga-CLhuEArF.jpg`,import.meta.url).href,Eo=new URL(`japanese-footbridge-1899-nga-CIpdBFNY.jpg`,import.meta.url).href,Do=`// One instanced quad per brush stroke. A stroke is a particle stuck to a surface of the garden
// (Meier 1996): it keeps its place, its colour and its seed, so nothing swims when the camera moves.
// What the year does to it happens here: it grows, loses its direction, drifts off its form, or is
// never laid at all.

uniform float uTime;
uniform float uYear;      // added to the year of the place, 0 = 1899, 1 = 1922
uniform float uIn;        // how far in you are: 0 in the room and at the frame, where all of it is 1899
uniform float uAhead;     // the latest year to be seen from where you stand
uniform float uStir;      // the wind in the green, 0 … 1 and more: always some, more as you step in (main.ts)
uniform float uStirAmount; // ?debug: how far, as a part of a stroke's length
uniform float uStirSpeed;  // ?debug: how fast
uniform float uStirWave;   // ?debug: 0 each stroke at its own pace, 1 a wave through the garden
uniform float uStirCount;  // ?debug: how many of the strokes stir, 0 … 1
uniform float uScramble;  // stepping in, the wind's wave through everything, as a part of a stroke's length (main.ts): 0 the rest of the time
uniform vec3 uVantage;    // where Monet stood: strokes are sized for the canvas seen from there
uniform float uNear;      // the longest a stroke may be, as a part of its distance from the eye
uniform float uSize;      // ?debug: every stroke this much larger
uniform float uSway;      // ?debug: how much they sway
uniform float uSmudge;    // wet into wet: strokes fade into each other, so they are laid a little larger
uniform mat4 uCanvas;     // his view: the canvas, projected into the garden from where he stood
// each kind of thing tuned on its own (kinds.ts): its marks' length, width, curl, wetness; the wind's take
// on it, how fast, the sway, how much across; on the water, only its green in the wind, its lumps
uniform vec4 uKA[KINDS];
uniform vec4 uKB[KINDS];
uniform vec4 uKC[KINDS];
uniform vec4 uKD[KINDS];  // ?debug, each kind's colour: hue turned (in turns), saturation ×, value ×; hidden (1)
// each kind's mix (kinds.ts, MixLayer): a row a kind, three texels a layer: colour and amount; share,
// gradient, height, angle; length ×, width ×
uniform sampler2D uMix;
uniform vec4 uKS[KINDS];  // the smudge pass's (smudge.ts); its w here: how much a mark on the water reflects
// the frame before (smudge.ts, keep), for the water to reflect: its colour, its things and distances, where the
// camera was; uReflect 0 when there is none of the garden to take (the room, his easel)
uniform float uReflect;
uniform sampler2D uLastColor;
uniform sampler2D uLastGroup;
uniform mat4 uLastView;
uniform mat4 uLastProjection;
uniform sampler2D uKindOf;  // the kind of each group, in its red (kinds.ts)

in vec3 iPos;
in vec3 iTan;             // the stroke's direction along the form
in vec3 iCol;
in vec3 iCol2;            // the second colour on the brush
in vec3 iSize;            // length, width, in metres on a surface 10 m from the vantage point; the year of the place
                          // (negative: the stroke is in the colours of its own canvas, not to be put through \`late\`)
in vec4 iParams;          // seed, layer (0 ground, 1 colour, 2 detail, 3 highlight), flat (1, or 2: laid for his eye), sway
in vec3 iBend;            // the way the ends of the stroke turn, its length how far (garden.ts, Brush.dab)
in float iGroup;          // the thing it belongs to (garden.ts, GROUP), and its kind: group + 8192 × kind (strokes.ts)

out vec2 vUv;
out vec3 vCol;
out vec3 vCol2;
out float vSeed;
out float vYear;
out float vLayer;
out vec2 vCanvas;         // where on his canvas this bit of paint is, −1…1
out float vBent;          // 1 for a stroke laid along a curve
out float vTip;           // 1 for a dab
out float vWater;         // 1 for a mark of the water itself (not a pad, not a flower): laid flat
out vec3 vWorld;          // where the paint is in the garden: for the lumps that lie on top of it all
flat out float vGroup;
flat out vec3 vKind;       // its kind, how wet, how lumpy (kinds.ts)
out float vDepth;         // metres from the eye, along the view

float hash(float n) { return fract(sin(n) * 43758.5453123); }

// The year of a stroke: that of its place (garden.ts: the further in, the later).
// From the room it is 1899 everywhere, because that is the canvas on the wall: the years come as you go in.
// And no place is seen more than five years ahead of where you stand: what is far off is later, a little.
float yearAt(float place) { return clamp(uYear + min(uIn * place, uAhead), 0.0, 1.0); }

// What he painted, late: picked by the label on the tube and by its place on the palette, not by eye.
// He still knows what he is painting, so each thing keeps its own few tubes and the picture keeps its
// masses: the bridge goes to the reds, the leaves to dull green, ochre and orange. Light things stay
// lighter than dark ones. What goes is the match between a colour and the thing.
// Not before 1912: until then the strokes only grow and loosen. In 1914 he writes that his reds look muddy.
vec3 late(vec3 c, float t, float seed) {
  if (t <= 0.5) return c;
  const vec3 viridian = vec3(0.10, 0.27, 0.15), madder = vec3(0.44, 0.10, 0.10), vermilion = vec3(0.72, 0.22, 0.10);
  const vec3 orange = vec3(0.84, 0.46, 0.13), ochre = vec3(0.60, 0.52, 0.16), cobalt = vec3(0.16, 0.26, 0.44);
  float l = dot(c, vec3(0.30, 0.59, 0.11));
  float k = hash(seed * 7.13 + 1.7);
  float green = smoothstep(0.0, 0.08, c.g - max(c.r, c.b));
  float blue = smoothstep(0.0, 0.10, c.b - c.r) * (1.0 - green);
  vec3 leaf = k < 0.48 ? viridian : k < 0.74 ? ochre : k < 0.92 ? orange : madder;
  vec3 cool = k < 0.50 ? madder : k < 0.86 ? vermilion : cobalt;        // the bridge, the lilac of the pads
  vec3 rest = k < 0.40 ? orange : k < 0.72 ? vermilion : k < 0.90 ? ochre : madder;
  vec3 tube = mix(mix(rest, leaf, green), cool, blue);
  tube *= 0.38 + 1.0 * l;
  // what is light and warm (gravel, a rendered wall, the sky) is laid with white in it: yellow, not red
  const vec3 naples = vec3(0.93, 0.80, 0.50), flesh = vec3(0.92, 0.66, 0.52);
  vec3 pale = (k < 0.6 ? naples : k < 0.85 ? flesh : orange) * (0.45 + 0.7 * l);
  tube = mix(tube, pale, smoothstep(0.5, 0.7, l) * (1.0 - green) * (1.0 - blue));
  return mix(c, tube, smoothstep(0.5, 0.97, t));
}

/** How much of a mark on the water holds the leaves rather than the sky: the green in it. */
float leafInWater(float seed, float t) {
  return smoothstep(0.0, 0.06, iCol.g - max(iCol.r, iCol.b));
}

// What the water holds at p: the eye's ray turned up off the water, followed out until it is behind what the
// frame before shows there (not the water itself), and that is what it sees. Where it leaves the frame it finds
// nothing: the mark keeps its own colour (found 0). A trick of the screen, not a mirror: what is not in the
// frame is not in the water.
#define REFLECT_BLUR 2.0 // (in halvings of the frame kept, itself half the screen)
vec3 reflection(vec3 p, out float found) {
  vec3 d = p - cameraPosition;
  d.y = -d.y;
  d = normalize(d);
  float t = 0.4;
  found = 0.0;
  vec2 seen = vec2(-1.0); // the last place in the frame the ray was over
  for (int i = 0; i < 10; i++) { // (out to some 20 m, a bigger step each time)
    vec3 q = p + d * t;
    vec4 v = uLastView * vec4(q, 1.0);
    vec4 c = uLastProjection * v;
    if (c.w <= 0.0) break;
    vec2 uv = c.xy / c.w * 0.5 + 0.5;
    if (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) break;
    seen = uv;
    vec4 g = textureLod(uLastGroup, uv, 0.0);
    float behind = -v.z - g.y; // how far the ray is behind what the frame shows there
    // the sky behind it all (no paint there), out past the near things; or a thing the ray has gone behind
    bool sky = g.x < 0.5 && t > 3.0;
    bool thing = g.x > 0.5 && behind > 0.0 && behind < 0.3 + 0.3 * t;
    if (thing) {
      int k = int(texelFetch(uKindOf, ivec2(min(int(g.x + 0.5), 4095), 0), 0).r * 255.0 + 0.5);
      thing = uKC[k].x < 0.5; // (not the water, nor what lies on it)
    }
    if (sky || thing) { found = 1.0; return textureLod(uLastColor, uv, REFLECT_BLUR).rgb; }
    t *= 1.55;
  }
  // out of the frame before it found anything: what it was over last, so that a mark does not jump from
  // what it holds to its own colour as the ray crosses the edge
  if (seen.x >= 0.0) { found = 1.0; return textureLod(uLastColor, seen, REFLECT_BLUR).rgb; }
  return vec3(0.0);
}

// a colour turned round the hue circle by k.x (in turns), its saturation × k.y, its value × k.z
vec3 shade(vec3 c, vec3 k) {
  vec4 K = vec4(0.0, -1.0 / 3.0, 2.0 / 3.0, -1.0);
  vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g));
  vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r));
  float d = q.x - min(q.w, q.y);
  vec3 hsv = vec3(abs(q.z + (q.w - q.y) / (6.0 * d + 1e-10)), d / (q.x + 1e-10), q.x);
  hsv = vec3(fract(hsv.x + k.x), clamp(hsv.y * k.y, 0.0, 1.0), hsv.z * k.z);
  vec3 r = clamp(abs(mod(hsv.x * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
  return hsv.z * mix(vec3(1.0), r, hsv.y);
}

void main() {
  float kindF = floor(iGroup / 8192.0), group = iGroup - kindF * 8192.0;
  int kind = int(kindF);
  vec4 kA = uKA[kind], kB = uKB[kind], kC = uKC[kind], kD = uKD[kind];
  if (kD.w > 0.5) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; } // ?debug: the kind hidden, off the screen
  float seed = iParams.x;
  float layer = iParams.y;
  float flatK = iParams.z;
  float sway = abs(iParams.w);
  float tip = step(iParams.w, -1e-6);                  // a dab, put on with the tip (garden.ts, Brush.dabbing)
  float h1 = hash(seed * 91.7 + 0.3);
  float h2 = hash(seed * 17.3 + 3.1);
  float h3 = hash(seed * 53.9 + 7.7);
  float h4 = hash(seed * 29.1 + 5.3);

  float t = yearAt(abs(iSize.z));

  // Meier's "skip": the highlights are the first he stops laying, then the detail, then half the colour
  float keep = layer > 2.5 ? 1.0 - smoothstep(0.10, 0.50, t)
             : layer > 1.5 ? 1.0 - 0.85 * smoothstep(0.25, 0.80, t)
             : layer > 0.5 ? 1.0 - 0.55 * smoothstep(0.45, 1.00, t)
             : 1.0;

  vec3 p = iPos;
  vec3 T = normalize(iTan);
  // The kind's mix: which of its layers this mark is in, if any. Each layer takes its share of the marks in
  // turn, fewer where its gradient (low or high up) or its angle (lying or standing) leaves it out.
  float draw = hash(seed * 3.1 + 7.7), taken = 0.0;
  int layerIx = -1;
  for (int j = 0; j < 3; j++) {
    vec4 m = texelFetch(uMix, ivec2(j * 3 + 1, kind), 0);
    if (m.x <= 0.0) continue;
    float high = smoothstep(0.0, max(m.z, 1e-3), p.y), upright = abs(T.y);
    float where = m.y < 0.0 ? mix(1.0, 1.0 - high, -m.y) : mix(1.0, high, m.y);
    float way = m.w < 0.0 ? mix(1.0, 1.0 - upright, -m.w) : mix(1.0, upright, m.w);
    taken += m.x * where * way;
    if (layerIx < 0 && draw < taken) layerIx = j;
  }
  vec3 V = normalize(cameraPosition - p);
  vec3 N = flatK > 0.5 ? vec3(0.0, 1.0, 0.0) : V;   // a flat stroke lies on the water, the others face the eye
  vec3 A = cross(N, T);
  A = length(A) < 1e-3 ? vec3(1.0, 0.0, 0.0) : normalize(A);
  if (flatK < 0.5) T = normalize(cross(A, N));       // keep the quad square to the eye

  // direction: about ±15° off the form at first (Meier: −10…+20), any way at all at the end.
  // A stroke lying on the water is seen edge on: a small turn there is a big one on the canvas.
  // (most of it in the last years: the willows of 1918 still hang, the arches of 1922 are any way up)
  float t3 = t * t * t;
  float bent = step(1e-4, dot(iBend, iBend));
  // a stroke that follows a curve keeps closer to its form: the turn is in the curve
  float ang = (h1 - 0.5) * mix(0.52, 1.6, t3 * t3) * mix(1.0, 0.25 + 0.75 * t, min(flatK, 1.0)) * (1.0 - 0.6 * bent);
  if (iSize.z < 0.0) ang *= 0.35; // a mark of a late canvas already runs the way his do there (garden.ts, fromCanvas)
  vec3 T2 = cos(ang) * T + sin(ang) * A;
  vec3 A2 = -sin(ang) * T + cos(ang) * A;

  // size: sized for the canvas, so it grows with the distance from where he stood, and with the year
  // (up to 16 m: beyond that nothing is on his canvas, and the way to the house is not sized by it)
  float canvas = clamp(distance(p, uVantage) / 10.0, 0.25, 1.6);
  vec2 grow = mix(vec2(1.0), vec2(2.7, 2.3), smoothstep(0.0, 1.0, t));
  // (how wet is set by eye at the house; early it is less than half that: the pond's marks keep their edges)
  float wetness = uSmudge * mix(0.4, 1.0, t) * kA.w;
  vec2 size = iSize.xy * kA.xy * canvas * (0.75 + 0.5 * h2) * grow * (1.0 + (layer > 0.5 ? 0.32 : 0.0) * wetness) * uSize;
  if (layerIx >= 0) size *= texelFetch(uMix, ivec2(layerIx * 3 + 2, kind), 0).xy;
  if (tip > 0.5) size = vec2(1.0, 0.85) * 0.5 * (size.x + size.y); // a dab is about as long as it is wide
  // Close to, a stroke is no longer than a third of the way to it: up against a canvas the picture comes
  // apart into its marks, with the ground between them. (Not what lies flat, not the ground itself.)
  if (flatK < 0.5) size *= min(1.0, uNear * distance(cameraPosition, p) / max(size.x, 1e-4));

  // the form goes: strokes drift off the thing they describe
  vec3 drift = vec3(h2 - 0.5, (h4 - 0.5) * 0.6, h3 - 0.5) * t * t * t * t * 0.5 * canvas;
  if (flatK > 0.5) drift.y = 0.0;
  if (layer < 0.5) drift = vec3(0.0);                // the ground is a stain: it stays under what was laid on it
  p += drift;
  // (on the water the sky in it lies nearly still: only what holds the leaves sways)
  // (the water and the east water: kinds 2 and 13, kinds.ts)
  float still = abs(kindF - 2.0) < 0.5 || abs(kindF - 13.0) < 0.5 ? mix(0.08, 1.0, leafInWater(seed, t)) : 1.0;
  p += T * sin(uTime * 0.7 + seed * 6.2831) * sway * uSway * kB.z * still;
  // The wind in the green, a wave going through it (?debug: Step in, set by eye). Each thing its own way: the
  // leaves of the trees along their strokes, the grass and the reeds over with the wind, the willow's ropes
  // swinging across, more than the rest; of the bushes and heads only the green; the rose arches and the green
  // of the borders and beds round them gently; the water and the pads on it
  // only over its face, never up and down. The bridge, the house, the flowers, the roses, the sky: still.
  // Stepping in it blows a little harder.
  float onWater = kC.x; // the water, the pads
  float greenish = smoothstep(-0.02, 0.06, iCol.g - max(iCol.r, iCol.b));
  // (the water: what holds the leaves, not the sky; a kind that is green and else: only its green)
  float leaf = kB.x * mix(1.0, greenish, kC.y) * still;
  if (uStir > 0.0 && leaf > 0.0 && hash(seed * 71.1 + 3.3) < uStirCount) {
    float across = kB.w; // how much with the wind, not along itself (the arches: along their arcs)
    vec3 wind = normalize(vec3(1.0, 0.0, 0.4));
    float ph = mix(seed * 37.0, dot(p.xz, vec2(0.9, 0.6)) * 1.5, uStirWave), ph2 = mix(seed * 53.0, dot(p.xz, vec2(-0.5, 0.8)) * 1.5, uStirWave);
    vec3 way = normalize(mix(T, wind, across));
    way = normalize(mix(way, vec3(way.x, 0.0, way.z) + wind * 1e-3, onWater)); // (on the water: over its face only)
    float speed = uStirSpeed * kB.y;
    p += (way * sin(uTime * 2.6 * speed + ph) + vec3(0.0, 0.5 * (1.0 - across) * (1.0 - onWater), 0.0) * sin(uTime * 2.1 * speed + ph2)) * size.x * uStirAmount * uStir * leaf;
  }

  // Stepping in, the same wave as the wind goes through everything, not only the green: from nothing to strong
  // while the eye moves from his to yours, and back to nothing as it settles (main.ts, wind.scramble).
  if (uScramble > 0.0) {
    vec3 gust = normalize(vec3(1.0, 0.0, 0.4));
    float ph = mix(seed * 37.0, dot(p.xz, vec2(0.9, 0.6)) * 1.5, uStirWave), ph2 = mix(seed * 53.0, dot(p.xz, vec2(-0.5, 0.8)) * 1.5, uStirWave);
    vec3 way = normalize(mix(T, gust, 0.3));
    way = normalize(mix(way, vec3(way.x, 0.0, way.z) + gust * 1e-3, onWater)); // (the water still only over its face)
    p += (way * sin(uTime * 2.6 * uStirSpeed + ph) + vec3(0.0, 0.5 * (1.0 - onWater), 0.0) * sin(uTime * 2.1 * uStirSpeed + ph2)) * size.x * uScramble;
  }

  // the mark fades out short of its quad (see the fragment shader: wet, softEnd, softSide): do not send
  // the part of it where there is no paint. Late the stroke bends, and needs its whole width.
  // (a ground stroke does not fade, and a blob is cut to its circle in the fragment shader)
  float wet = layer > 0.5 && layer < 2.5 ? wetness * (1.0 - 0.75 * t) : 0.0;
  vec2 lo = -vec2(1.0 - 0.125 * wet, t > 0.0 ? 1.0 : 0.98 - 0.075 * wet);
  vec2 hi = vec2(1.0 - 0.2 * wet, -lo.y);
  vec2 uv = mix(lo, hi, position.xy * 0.5 + 0.5);

  // Along a curve. The stroke is a curve in space, in the plane of its run and its bend; drawn facing the
  // eye, it shows as much of the bend as lies across it (none edge on). Some bow, some are an S.
  float h5 = hash(seed * 71.3 + 2.9);
  float sk = (h5 - 0.5) * 1.6 * bent;                // −0.8…0.8: how much of an S
  float seen = dot(A2, iBend) * kA.z;
  float x = uv.x;
  // and on top of it the wrist: a wobble, under one wave to a wave and a half along the stroke
  float h6 = hash(seed * 43.7 + 8.1);
  float wf = 3.14159 * (0.75 + 0.75 * h6), wp = 6.2831 * h2;
  float wob = 0.09 * length(iBend) * kA.z;
  float bow = seen * (0.38 * (1.0 - abs(sk)) * x * x + 0.3 * sk * sin(3.14159 * x)) + wob * sin(wf * x + wp) * sign(seen + 1e-4) * min(1.0, abs(seen) * 4.0);
  float slope = seen * (0.76 * (1.0 - abs(sk)) * x + 0.3 * sk * 3.14159 * cos(3.14159 * x)) + wob * wf * cos(wf * x + wp) * sign(seen + 1e-4) * min(1.0, abs(seen) * 4.0);
  vec3 across = normalize(A2 - T2 * slope);
  vec3 world = p + (T2 * x + A2 * bow) * size.x * 0.5 + across * uv.y * size.y * 0.5;
  // Laid on the water for his eye: drawn out along his line of sight as far as the water is foreshortened
  // from where he stood, so that on his canvas it is a short upright dab. Seen from anywhere else it is laid
  // again for yours: drawn in along his line of sight and out along yours, turned with it. From where he
  // stood nothing changes; from the bank the water no longer streaks toward a point that is not you.
  // And the nearer you are than he was, the smaller (not the ground under it: that would open holes).
  if (flatK > 1.5) {
    vec2 o = world.xz - p.xz;
    vec2 dv = uVantage.xz - p.xz, dc = cameraPosition.xz - p.xz;
    float lv = max(length(dv), 1e-3), lc = max(length(dc), 1e-3);
    dv /= lv;
    dc /= lc;
    // how foreshortened the water is, for him and for you: the way to it over the height (from above, 1: seen
    // as it lies; the way along the ground over the height went to nothing there, and the marks with it)
    float hv = max(uVantage.y - p.y, 0.2), hc = max(cameraPosition.y - p.y, 0.2);
    float fv = length(vec2(lv, hv)) / hv, fc = length(vec2(lc, hc)) / hc;
    float a = dot(o, dv);
    vec2 side = o - a * dv;
    float cs = dot(dv, dc), sn = dv.x * dc.y - dv.y * dc.x;
    side = vec2(cs * side.x - sn * side.y, sn * side.x + cs * side.y);
    // (only on his pond: the east of it, 30 m and more from him, is nothing of his canvas, and would be all slivers)
    float lod = layer > 0.5 ? mix(clamp(lc / lv, 0.4, 1.0), 1.0, smoothstep(12.0, 18.0, lv)) : 1.0;
    // (as much of it as the kind takes: kinds.ts, relay)
    world.xz = mix(world.xz, p.xz + (dc * a * clamp(fc / fv, 0.08, 4.0) + side) * lod, kC.w);
    // and never thinner than a few pixels: his marks on the water are a few centimetres, and from high up they
    // were less than a pixel, their soft edges all there was of them, and his pond went bare. (Not from where he
    // stood, nor near it: there they are as he laid them.)
    float need = 0.0045 * distance(cameraPosition, p) * smoothstep(0.5, 3.0, distance(cameraPosition, uVantage));
    world.xz = p.xz + (world.xz - p.xz) * max(1.0, need / max(size.y, 1e-4));
  }
  vec4 viewPos = viewMatrix * vec4(world, 1.0);
  vWorld = world;
  vDepth = -viewPos.z;
  vGroup = group;
  vKind = vec3(kindF, kA.w, kC.z);
  vec4 clip = projectionMatrix * viewPos;
  clip.z -= layer * 0.0004 * clip.w;                 // later layers go on top of earlier ones
  // Strokes lying on the water are all at one height: which is on top was left to rounding, and as they
  // sway, or you move, it changed from frame to frame (the water flickered). Each now has a place of its
  // own in the order, by its seed, inside its layer.
  if (flatK > 0.5) clip.z -= hash(seed * 13.7 + 2.3) * 0.0003 * clip.w;
  if (h3 > keep) clip = vec4(2.0, 2.0, 2.0, 1.0);    // never laid

  // no two loads of the brush are the same: a little lighter or darker, a little off in hue
  float value = 1.0 + (h4 - 0.5) * 0.16 / (1.0 + 0.5 * wetness);
  vec3 hue = (vec3(h1, h2, h3) - 0.5) * 0.07 / (1.0 + wetness);     // worked together, the loads even out
  // (a stroke with its year given negative is already in the colours of its own late canvas)
  vCol = iSize.z < 0.0 ? iCol * value + hue : late(iCol * value + hue, t, seed);
  vCol2 = iSize.z < 0.0 ? iCol2 * value - hue : late(iCol2 * value - hue, t, seed + 0.37);
  // ?debug: the kind's colour turned, washed out or deepened, lighter or darker
  if (kD.x != 0.0 || kD.y != 1.0 || kD.z != 1.0) {
    vCol = shade(vCol, kD.xyz);
    vCol2 = shade(vCol2, kD.xyz);
  }
  // a mark of a layer of the mix: in its colour, with the load of the brush as it came (lighter, darker, off)
  if (layerIx >= 0) {
    vec4 m = texelFetch(uMix, ivec2(layerIx * 3, kind), 0);
    vCol = mix(vCol, m.rgb * value + hue, m.w);
    vCol2 = mix(vCol2, m.rgb * value * 0.85 - hue, m.w);
  }
  // a mark of the water: what it reflects, a little darker (the water takes some of the light). Over its mix:
  // the water is what it holds, its own colours only under it
  float reflects = uKS[kind].w * uReflect;
  if (reflects > 0.0 && flatK > 2.5) {
    float found;
    vec3 r = reflection(p, found);
    vCol = mix(vCol, r * 0.85 * value + hue, reflects * found);
    vCol2 = mix(vCol2, r * 0.72 * value - hue, reflects * found);
  }
  vec4 cv = uCanvas * vec4(world, 1.0);
  vCanvas = cv.xy / max(abs(cv.w), 1e-3);
  vLayer = layer;
  vUv = uv;
  vSeed = seed;
  vYear = t;
  vBent = bent;
  vTip = tip;
  vWater = step(2.5, flatK);
  gl_Position = clip;
}
`,Oo=`// The mark of a loaded flat brush on a woven canvas.
//
// Read off the 1899 canvas up close: no stroke has an outline. Paint is thick where the brush lands and
// thins toward where it lifts and toward its sides, and where it is thin it only catches the tops of the
// threads, so every edge breaks up into the weave. The bristles leave tracks along the stroke, each with
// its own share of the two or three colours that were on the brush. Where the paint is thick it stands
// up, with a ridge pushed out along its sides, and the light of the room catches it from the upper left.
//
// The weave is not on the screen and not on the stroke: it is his canvas, projected into the garden from
// where he stood. From there it is a canvas. Walk in and it stays on the things.
//
// Oil covers: no blending. The edge is cut with alpha to coverage and the depth is written.

uniform sampler2D uNoise;   // 64 px of white noise, bilinear, repeating: all the randomness in a stroke
uniform float uThreads;     // threads across the canvas
uniform float uSmudge;      // how wet the paint under a stroke still was: 0 every mark apart, 1 all of it worked together
uniform float uLumpAmount; // ?debug: how much of the paint has lumps on it, 0 none … 1 all of it
uniform float uTrace;       // ?debug: 0 the paint, 1 each mark in a flat colour of its own, 2 only the line the brush ran, 3 a colour per thing, 4 a colour per kind, 5 the kind as a number (the eyedropper)
uniform float uSolo;        // ?debug: the kind being tuned (−1 none): the rest of the garden grey
uniform vec3 uKindColour[KINDS];

in vec2 vUv;       // −1…1, x along the stroke
in vec3 vCol;
in vec3 vCol2;
in float vSeed;
in float vYear;
in float vLayer;
in vec2 vCanvas;
in float vBent;    // laid along a curve already (stroke.vert.glsl): no more bend here
in float vTip;     // a dab, put on with the tip: round and thick, as a flower or a light
in float vWater;   // a mark of the water: thin and flat, it stands up hardly at all
in vec3 vWorld;
flat in float vGroup;
flat in vec3 vKind;
in float vDepth;

layout(location = 0) out vec4 outColor;
// the thing this paint belongs to, and how far off: for the smudge pass (smudge.ts). Where the frame has no
// second target, it goes nowhere.
layout(location = 1) out vec4 outGroup;

vec3 own(float n) { return 0.3 + 0.7 * fract(sin(vec3(n * 12.9898, n * 78.233, n * 37.719)) * 43758.5453); }

void main() {
  // late, the wrist is all that steers: the stroke bends
  float bend = (fract(vSeed * 57.3) - 0.5) * 1.3 * vYear * (1.0 - vBent);
  float along = vUv.x;
  float across = (vUv.y + bend * (along * along - 0.45)) * (1.0 + abs(bend) * 0.9);
  vec2 s = vec2(vSeed * 37.0, vSeed * 91.0);
  float ground = step(vLayer, 0.5), impasto = max(step(2.5, vLayer), vTip);

  // most of what is shaded is painted over: get out of the corners of the quad before anything is fetched
  if (abs(across) > 1.0 || (impasto > 0.5 && along * along + across * across > 1.0)) discard;

  // the tracks of the bristles run the length of the stroke: stretched noise, a fat octave and a fine one.
  // In a dab they are not straight: the tip is twisted as it is put down, so they turn round the middle,
  // this way or that, more toward the edge.
  float twist = impasto * (1.4 + fract(vSeed * 9.1) * 1.6) * (fract(vSeed * 4.3) < 0.5 ? -1.0 : 1.0) * length(vec2(along, across));
  vec2 tq = mat2(cos(twist), sin(twist), -sin(twist), cos(twist)) * vec2(along, across);
  vec4 fat = texture(uNoise, vec2(tq.y * 0.045 + s.x, tq.x * 0.006 + s.y));
  vec4 fine = texture(uNoise, vec2(tq.y * 0.17 + s.y, tq.x * 0.014 + s.x));
  float bristle = fat.r * 0.6 + fine.r * 0.4;

  // the outline of the mark: full where the brush lands, lifting off bristle by bristle
  float endA = 0.82 + 0.18 * fine.b;
  float endB = 0.74 + 0.26 * fine.a;
  float dEnd = along > 0.0 ? along - endB : -along - endA;
  float dSide = abs(across) - (0.86 + 0.12 * fat.b);
  // a flower or a light is put on with the tip: a blob, not a drag
  float dBlob = length(vec2(along, across)) - (0.70 + 0.30 * fat.a) - 0.1 * sin(atan(across, along) * (3.0 + floor(fract(vSeed * 6.7) * 3.0)) + vSeed * 17.0);
  dEnd = mix(dEnd, dBlob, impasto);
  dSide = mix(dSide, dBlob, impasto);

  // wet into wet: a stroke has no edge, the paint it was laid into comes up through its sides and
  // where it lifts. Nothing is blended (oil covers, and nothing is sorted): the fade is spread over
  // the samples of each pixel, and a little grain hides the steps.
  // late he no longer works the paint together: it is laid on thick and left
  // (how wet is set by eye at the house; early it is less than half that, the pond's marks keep their edges)
  float wet = uSmudge * vKind.y * mix(0.4, 1.0, vYear) * (1.0 - ground) * (1.0 - 0.7 * impasto) * (1.0 - 0.75 * vYear);
  // it fades most where the brush lifts, less where it lands, least across: a thin smear stays a smear
  float softEnd = max(fwidth(dEnd) + 1e-4, wet * (along > 0.0 ? 0.8 : 0.5));
  float softSide = max(fwidth(dSide) + 1e-4, wet * 0.3);
  float body = (1.0 - smoothstep(-softEnd, 0.0, dEnd + softEnd * 0.25)) * (1.0 - smoothstep(-softSide, 0.0, dSide + softSide * 0.25));
  if (body < 0.03) discard;                              // outside the mark: out, before the paint is worked out

  // how much paint is here: a full load that runs out along the stroke and thins to the sides
  float load = 1.0 - 0.5 * smoothstep(-0.2, 0.9, along) * (1.0 - 0.6 * impasto);
  float side = 1.0 - smoothstep(0.45, 1.0, abs(across));
  float paint = (0.30 + 0.70 * bristle) * load * (0.25 + 0.75 * side);
  paint = mix(paint, 0.9, ground * 0.8);                 // the ground is a stain, rubbed in
  paint *= 1.0 + 0.8 * impasto + 0.5 * vYear;            // flowers and lights are laid thick, and so is everything late

  // the weave: a bump where a thread goes over; it fades out where
  // the threads are finer than a pixel
  vec2 w = vCanvas * vec2(uThreads * 0.5, uThreads * 0.5 * 0.806);
  vec2 tw = 0.5 - 0.5 * cos(w * 6.2831853);
  float weave = tw.x * tw.y * 0.8 + 0.12 * tw.y;
  float seen = 1.0 - smoothstep(0.30, 0.80, max(fwidth(w.x), fwidth(w.y)));
  seen *= 1.0 - 0.85 * vYear;                              // late, the paint is too thick for the canvas to show
  weave = mix(0.42, weave, seen);

  // thin paint only catches the tops of the threads; wet paint fills them
  float dry = ((1.0 - weave) * 0.36 * max(0.15, 1.0 - 0.5 * wet) - paint) * 1.2;
  float aa = fwidth(dry) + 1e-4;
  float alpha = body * (1.0 - smoothstep(-aa, aa, dry));
  float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  alpha = clamp(alpha + (grain - 0.5) * 0.3 * step(0.02, alpha) * step(alpha, 0.98), 0.0, 1.0);
  if (alpha < 0.03) discard;

  // the colours on the brush, not mixed: each track of bristles carries its own
  vec3 col = mix(vCol, vCol2, smoothstep(0.50 - 0.2 * wet, 0.66 + 0.2 * wet, mix(fat.g, fat.a * 0.8, impasto)));
  col *= 1.0 + (fine.g - 0.5) * 0.32 * max(0.25, 1.0 - 0.5 * wet);              // lighter and darker tracks
  col = mix(col, col * vec3(0.78, 0.76, 0.98), smoothstep(0.42, 0.12, bristle) * 0.5);   // the troughs go cool and dark

  // relief: the paint itself, the ridge it leaves along its sides, and the threads under it
  float ridge = smoothstep(0.55, 0.85, abs(across)) * (1.0 - smoothstep(0.85, 1.0, abs(across)));
  float height = paint + 0.35 * ridge * load + 0.10 * weave * seen;
  // A dab is not smooth: the paint is pushed up in lumps, pulled into peaks where the tip lifted off, and
  // turned round the middle by the twist of the brush. (Flowers, lights and the dabs round the house.)
  vec2 q = vec2(along, across);
  float lump = texture(uNoise, q * 0.07 + s * 1.3).r * 0.65 + texture(uNoise, q * 0.19 + s.yx).g * 0.35;
  float swirl = sin(atan(across, along) * (2.0 + floor(fract(vSeed * 13.1) * 3.0)) + length(q) * 5.0 + vSeed * 40.0);
  float peak = smoothstep(0.35, 0.0, length(q - vec2(fract(vSeed * 7.7) - 0.5, fract(vSeed * 3.3) - 0.5) * 0.9));
  height += impasto * ((lump - 0.5) * 0.9 + 0.22 * swirl * length(q) + 0.35 * peak);
  // and for the smudge pass, which lights it again after the paint is worked together (smudge.ts): the
  // same relief, with the grooves the bristles leave along the stroke cut deeper
  float relief = height + 0.45 * (bristle - 0.5) * (1.0 - ground) + 0.2 * (fine.r - 0.5);
  // the marks stand up more early, where they are small and many, than late, where the lumps take over:
  // the smudge pass's bump is for the house (0.4), this makes it 1.4 round the pond (both set by eye)
  relief *= mix(3.5, 1.0, smoothstep(0.5, 0.95, vYear));
  relief *= 1.0 - 0.75 * vWater; // (the water is laid thin and flat: its marks were the most bumped of all)
  vec2 slope = vec2(dFdx(height), dFdy(height));
  // (from the upper left: the normal leans against the slope, so a rise toward the light is in shade)
  float lit = clamp(-dot(slope, vec2(-0.55, 0.83)) * mix(4.0, 9.0, impasto), -1.0, 1.0) * (1.0 - 0.65 * vWater);
  col *= 0.90 + 0.16 * paint;                                          // thin paint is darker, the ground shows through
  col += lit * mix(0.07, 0.16, max(impasto, vYear));
  col *= 1.0 + (weave - 0.42) * 0.16 * seen;

  // ?debug, the traces of the brush: what is a mark, where it ran, what it belongs to
  if (uTrace > 0.5) {
    if (uTrace < 1.5) col = own(vSeed) * (0.55 + 0.45 * body);
    else if (uTrace < 2.5) {
      if (abs(across) > 0.16) discard;
      col = own(vSeed);
      alpha = 1.0;
    } else if (uTrace < 3.5) col = own(vGroup + 0.5) * (0.8 + 0.2 * body);
    else if (uTrace < 4.5) col = uKindColour[int(vKind.x)] * (0.75 + 0.25 * body);
    else { outColor = vec4((vKind.x + 1.0) / 255.0, 51.0 / 255.0, 204.0 / 255.0, 1.0); outGroup = vec4(0.0); return; } // the kind, read back under the pointer (debug.ts)
  }
  // the kind being tuned in its paint (or its colour), the rest grey and faint
  if (uSolo > -0.5 && abs(vKind.x - uSolo) > 0.5) col = vec3(dot(col, vec3(0.3, 0.59, 0.11))) * 0.45 + 0.25;
  outColor = vec4(col, alpha);
  // The lumps on top of it all: late the paint stands up in lumps that are not the marks, lying over them
  // where they fall, a few centimetres to a hand across, anchored to the garden so they stay put as you move.
  // Written for the smudge pass, which lights them over the worked paint (smudge.ts).
  // (none round the pond and the willow: they come with the arches, and are all there at the house. So
  // before that the five fetches are not made at all)
  float lumps = 0.0;
  float early = clamp(vKind.z - 1.0, 0.0, 1.0); // (a kind given more than 1: lumps before the late years too)
  if (vYear > 0.6 || early > 0.0) {
    vec3 lw = vWorld * 0.16;
    float ln = (texture(uNoise, lw.xy).r + texture(uNoise, lw.zy + 0.37).g + texture(uNoise, lw.xz + 0.71).b) / 3.0;
    float ln2 = (texture(uNoise, lw.xy * 2.7 + 0.13).a + texture(uNoise, lw.zy * 2.7 + 0.59).r) * 0.5;
    // (how many: where the field rises past a level, lower the more; their height is the smudge pass's)
    float level = mix(0.86, 0.3, clamp(uLumpAmount * vKind.z, 0.0, 1.0));
    lumps = (smoothstep(level, level + 0.28, ln) * 0.8 + (ln2 - 0.5) * 0.35 * min(1.0, uLumpAmount * 2.0)) * max(smoothstep(0.6, 0.95, vYear), early);
  }
  outGroup = vec4(vGroup, vDepth, relief, lumps);
}
`;function ko(){let e=new Uint8Array(16384),t=1899;for(let n=0;n<e.length;n++)t=Math.imul(t,1664525)+1013904223|0,e[n]=t>>>24&255;let n=new u(e,64,64,Me);return n.wrapS=n.wrapT=O,n.magFilter=n.minFilter=m,n.needsUpdate=!0,n}var Ao=3,jo=8,Mo=60,No=55,Po=[8,24],Fo=Math.fround(Pa),Io=(e,t)=>e.size[t*3+2]===Fo;function Lo(){this.array=null}function Ro(t,n){let r=new Qe(z.fov,z.aspect,.1,200);r.rotation.order=`YXZ`,r.position.copy(n),r.rotation.set(A.degToRad(z.pitch),0,0),r.updateMatrixWorld();let i=new re().multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),a=new F({glslVersion:ie,vertexShader:Do,fragmentShader:Oo,uniforms:{uTime:{value:0},uYear:{value:0},uIn:{value:0},uAhead:{value:1},uStir:{value:1},uStirAmount:{value:.09},uStirSpeed:{value:.7},uStirWave:{value:1},uStirCount:{value:1},uScramble:{value:0},uVantage:{value:n},uNoise:{value:ko()},uCanvas:{value:i},uThreads:{value:560},uSmudge:{value:2},uNear:{value:.08},uSize:{value:1.16},uSway:{value:1.43},uTrace:{value:0},uLumpAmount:{value:.52},...Ce(),uReflect:{value:0},uLastColor:{value:null},uLastGroup:{value:null},uLastView:{value:new re},uLastProjection:{value:new re},uKindOf:{value:null}},defines:{KINDS:ve},depthFunc:2,side:2,alphaToCoverage:!0}),o=t.count,s=new Int32Array(o),c=new Map;for(let e=0;e<o;e++){let n=t.pos[e*3],r=t.pos[e*3+1],i=t.pos[e*3+2],a=r>16?2:Math.hypot(n,i-4)<22&&!Io(t,e)?0:1,o=[Ao,jo,Mo][a],l=+(t.params[e*4+1]===0),u=t.bend[e*3]||t.bend[e*3+1]||t.bend[e*3+2]?1:0,d=((((l*2+u)*3+a)*1024+Math.floor(n/o)+512)*1024+Math.floor(r/o)+512)*1024+Math.floor(i/o)+512,f=c.get(d);f===void 0&&c.set(d,f=c.size),s[e]=f}let l=new Float32Array(o);for(let e=0;e<o;e++){let r=t.pos[e*3]-n.x,i=t.pos[e*3+1]-n.y,a=t.pos[e*3+2]-n.z,o=Math.max(.05,Math.sqrt(r*r+i*i+a*a));l[e]=-.1/o-4e-4*t.params[e*4+1]}let u=c.size,d=new Int32Array(u+1);for(let e=0;e<o;e++)d[s[e]+1]++;for(let e=0;e<u;e++)d[e+1]+=d[e];let f=new Uint32Array(o),p=d.slice(0,u);for(let e=0;e<o;e++)f[p[s[e]]++]=e;for(let e=0;e<u;e++)f.subarray(d[e],d[e+1]).sort((e,t)=>l[e]-l[t]);let m=new Float32Array(o);for(let e=0;e<o;e++)m[e]=t.group[e]+8192*t.kind[e];let g=(e,t)=>{let n=new Float32Array(o*t);for(let r=0;r<o;r++)for(let i=0;i<t;i++)n[r*t+i]=e[f[r]*t+i];return n},_={iPos:g(t.pos,3),iTan:g(t.tan,3),iCol:g(t.col,3),iCol2:g(t.col2,3),iSize:g(t.size,3),iParams:g(t.params,4),iBend:g(t.bend,3),iGroup:g(m,1)},v={iPos:3,iTan:3,iCol:3,iCol2:3,iSize:3,iParams:4,iBend:3,iGroup:1},y=new Ve(2,2),b=[new Ve(2,2,12,1),new Ve(2,2,4,1),new Ve(2,2,2,1)],x=[],S=[],C=new lt;for(let n=0;n<o;){let r=s[f[n]],i=n;for(;i<o&&s[f[i]]===r;)i++;let c=[];for(let e of Object.keys(_)){let t=v[e];c.push([e,new k(_[e].subarray(n*t,i*t),t).onUpload(Lo)])}let l=new Te,u=new I;for(let e=n;e<i;e++)l.expandByPoint(u.fromArray(_.iPos,e*3));let d=l.getBoundingSphere(new Be);u.fromArray(_.iPos,n*3);let p=f[n],m=Io(t,p);d.radius+=u.y>16?12:Math.hypot(u.x,u.z-4)<22&&!m?1:3;let g=t.bend[p*3]||t.bend[p*3+1]||t.bend[p*3+2],w=_.iParams[n*4+1]===0,T=!w&&!m&&u.y<=16&&Math.hypot(u.x,u.z-4)<22,E=(g?b:[y]).map(t=>{let r=new h;r.index=t.index,r.setAttribute(`position`,t.getAttribute(`position`));for(let[e,t]of c)r.setAttribute(e,t);r.instanceCount=i-n,r.boundingSphere=d;let o=new e(r,a);return o.renderOrder=+!!w,C.add(o),o});g?S.push({meshes:E,at:d.center,radius:d.radius,small:T}):T&&x.push({mesh:E[0],at:d.center}),n=i}return{group:C,uniforms:a.uniforms,regions:c.size,count:o,cull:e=>{for(let t of x)t.mesh.visible=t.at.distanceToSquared(e)<3025;for(let t of S){let n=t.at.distanceTo(e),r=t.small&&n>No?-1:n-t.radius<Po[0]?0:n-t.radius<Po[1]?1:2;for(let e=0;e<3;e++)t.meshes[e].visible=e===r}}}}var zo=`
out vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,Bo=`
uniform sampler2D uSrc;
uniform vec2 uTexel;
in vec2 vUv;
out vec4 outColor;
vec3 get(vec2 uv) { vec3 c = texture(uSrc, uv).rgb; return c * c; }`,Vo=`${Bo}
void main() {
  vec2 o = uTexel;
  vec3 c = get(vUv) * 4.0 + get(vUv + o) + get(vUv - o) + get(vUv + vec2(o.x, -o.y)) + get(vUv - vec2(o.x, -o.y));
  outColor = vec4(sqrt(c / 8.0), 1.0);
}`,Ho=`${Bo}
void main() {
  vec2 o = uTexel * 0.5;
  vec3 c = get(vUv + vec2(-2.0 * o.x, 0.0)) + get(vUv + vec2(2.0 * o.x, 0.0)) + get(vUv + vec2(0.0, 2.0 * o.y)) + get(vUv + vec2(0.0, -2.0 * o.y))
         + 2.0 * (get(vUv + vec2(-o.x, o.y)) + get(vUv + o) + get(vUv + vec2(o.x, -o.y)) + get(vUv - o));
  outColor = vec4(sqrt(c / 12.0), 1.0);
}`,Uo=`
uniform sampler2D uSrc;
uniform sampler2D uNear;   // the narrow blur
uniform sampler2D uWide;   // the wide one
uniform float uSoft;       // how much of the narrow blur
uniform float uVeil;       // how much of the wide
uniform float uGrey;       // colour lost to the scatter
uniform vec3 uTint;        // what the lens lets through
in vec2 vUv;
out vec4 outColor;
vec3 get(sampler2D t) { vec3 c = texture(t, vUv).rgb; return c * c; }
void main() {
  vec3 c = mix(get(uSrc), get(uNear), uSoft);
  c = mix(c, get(uWide), uVeil);
  c = mix(c, vec3(dot(c, vec3(0.3, 0.6, 0.1))), uGrey);
  c *= uTint;
  float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  outColor = vec4(sqrt(c) + (grain - 0.5) / 255.0, 1.0);
}`;function Wo(t){let n=new l(4,4,{depthBuffer:!1}),r=new l(4,4,{samples:4});for(let e of[n,r])e.texture.generateMipmaps=!1;let i=n,a=()=>{let e=new l(2,2,{depthBuffer:!1});return e.texture.generateMipmaps=!1,e},o=a(),c=a(),u=a(),d=a(),f=a(),p=a(),m=a(),h=a(),g=a(),_=new e(new Ve(2,2));_.frustumCulled=!1;let v=new Ke;v.add(_);let y=new je,b=(e,t={})=>new F({glslVersion:ie,vertexShader:zo,fragmentShader:e,depthTest:!1,depthWrite:!1,uniforms:{uSrc:{value:null},uTexel:{value:new s},...t}}),x=b(Vo),S=b(Ho),C=b(Uo,{uNear:{value:p.texture},uWide:{value:g.texture},uSoft:{value:0},uVeil:{value:0},uGrey:{value:0},uTint:{value:new I(1,1,1)}}),w=1,T=(e,n,r)=>{e.uniforms.uSrc.value=n.texture,e.uniforms.uTexel.value.set(w/n.width,w/n.height),_.material=e,t.setRenderTarget(r),t.render(v,y)};return{frame(e){return i=e?r:n,i},setSize(e,t){n.setSize(e,t),r.setSize(e,t),[o,p].forEach(n=>n.setSize(Math.ceil(e/2),Math.ceil(t/2))),[c,g].forEach(n=>n.setSize(Math.ceil(e/4),Math.ceil(t/4))),[u,h].forEach(n=>n.setSize(Math.ceil(e/8),Math.ceil(t/8))),[d,m].forEach(n=>n.setSize(Math.ceil(e/16),Math.ceil(t/16))),f.setSize(Math.ceil(e/32),Math.ceil(t/32))},see(e,t){let n=A.smoothstep;w=A.clamp(t/1.5,.6,1.4),T(x,i,o),T(x,o,c),T(S,c,p),T(x,c,u),T(x,u,d),T(x,d,f),T(S,f,m),T(S,m,h),T(S,h,g);let r=C.uniforms;r.uSoft.value=n(e,.05,.5),r.uVeil.value=.25*n(e,0,.4)+.5*n(e,.35,1),r.uGrey.value=.3*e;let a=e**.8;r.uTint.value.set(1-.16*a,1-.47*a,1-.84*a).multiplyScalar(1-.2*e),w=1,T(C,i,null)}}}var Go=`// The room is built in the garden's own coordinates and never moves: a vertex is where it is.

in vec2 aProf;   // the frame: how far round its moulding (0 sight edge … 1 the wall), metres along its side
in vec3 aTan;    // the frame: the direction of its side

out vec3 vWorld;
out vec3 vNormal;
out vec2 vUv;
out vec2 vProf;
out vec3 vTan;

void main() {
  vWorld = position;
  vNormal = normal;
  vUv = uv;
  vProf = aProf;
  vTan = aTan;
  gl_Position = projectionMatrix * (viewMatrix * vec4(position, 1.0));
}
`,Ko=`// A gallery, lit the way galleries are: one big laylight in the ceiling and nothing else.
//
// Nothing is baked and there are no lamps. The room is a box, so its light can be written down: the
// laylight, the ceiling round it and the floor are rectangles, and what a rectangle sends to a point is a
// closed formula (Lambert 1760; the horizon handled as for a sphere of the same size, Heitz 2016). The
// walls take what is left of the hemisphere. Each surface gives back its average, found once on the CPU.
// Gloss looks the room up the same way: a ray against the box.

uniform int uKind;          // 0 the shell, 1 skirting, 2 the frame, 3 the canvas, 4 the label, 5 the bench
uniform vec3 uRoomMin;
uniform vec3 uRoomMax;
uniform vec3 uSkyC;         // the laylight, in the ceiling
uniform vec2 uSkyHalf;
uniform vec3 uSkyL;         // what it sends, and what the surfaces send back on average
uniform vec3 uCeilL;
uniform vec3 uFloorL;
uniform vec3 uWallL;
uniform vec3 uWallAlbedo;
uniform vec3 uCanvasC;      // the canvas, on the wall at the low z end, facing the room
uniform vec2 uCanvasHalf;
uniform vec2 uFrameHalf;    // the outside of its frame
uniform vec4 uBench;        // where the bench stands: its centre and half size on the floor
uniform sampler2D uPhoto;   // the canvas as the museum photographed it
uniform sampler2D uGarden;  // the garden painted from where he stood, as it is this frame
uniform sampler2D uLabel;
uniform sampler2D uNoise;
uniform sampler2D uBaked;   // light() on the six faces of the room, worked out once: 64 × 64 each, stacked
uniform float uFade;        // 0 the photograph, 1 the strokes
uniform float uOpen;        // 0 a painting in the light of the room, 1 a window: the garden's own daylight
uniform float uThrough;      // 1 when the room is looked into from the garden: only what shows through the canvas is drawn
uniform vec3 uEye;

in vec3 vWorld;
in vec3 vNormal;
in vec2 vUv;
in vec2 vProf;
in vec3 vTan;

layout(location = 0) out vec4 outColor;
layout(location = 1) out vec4 outGroup; // nothing of the garden: the smudge pass leaves it alone (smudge.ts)

const float PI = 3.14159265;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

// ---- light

vec3 edgeF(vec3 a, vec3 b) {
  float c = clamp(dot(a, b), -0.9999, 0.9999);
  return cross(a, b) * (acos(c) / sqrt(1.0 - c * c));
}

// what a sphere that fills sin²σ = s2 of the view sends to a surface it stands at cosT to, cut by the horizon
float sphereFF(float cosT, float s2) {
  s2 = clamp(s2, 1e-6, 0.9999);
  if (cosT * cosT > s2) return s2 * max(cosT, 0.0);
  float sinT = sqrt(max(1e-6, 1.0 - cosT * cosT));
  float x = sqrt(1.0 / s2 - 1.0);
  float y = clamp(-x * cosT / sinT, -1.0, 1.0);
  float sy = sinT * sqrt(1.0 - y * y);
  return ((cosT * acos(y) - x * sy) * s2 + atan(sy / x)) / PI;
}

// the share of the hemisphere over (p, n) that a rectangle takes, weighted by the cosine: its form factor
float rectFF(vec3 p, vec3 n, vec3 c, vec3 ex, vec3 ey) {
  vec3 v0 = normalize(c - ex - ey - p), v1 = normalize(c + ex - ey - p);
  vec3 v2 = normalize(c + ex + ey - p), v3 = normalize(c - ex + ey - p);
  vec3 F = (edgeF(v0, v1) + edgeF(v1, v2) + edgeF(v2, v3) + edgeF(v3, v0)) / (2.0 * PI);
  float len = length(F);
  if (len < 1e-5) return 0.0;
  if (dot(F, c - p) < 0.0) F = -F;
  return sphereFF(dot(n, F) / len, len);
}

// everything that arrives at p: the laylight, the rest of the ceiling, the floor, and the walls for the rest
vec3 light(vec3 p, vec3 n) {
  vec3 mid = 0.5 * (uRoomMin + uRoomMax), half3 = 0.5 * (uRoomMax - uRoomMin);
  float sky = 0.0, ceil_ = 0.0, flo = 0.0;
  if (p.y < uRoomMax.y - 0.02) {
    sky = rectFF(p, n, uSkyC, vec3(uSkyHalf.x, 0.0, 0.0), vec3(0.0, 0.0, uSkyHalf.y));
    ceil_ = max(sky, rectFF(p, n, vec3(mid.x, uRoomMax.y, mid.z), vec3(half3.x, 0.0, 0.0), vec3(0.0, 0.0, half3.z)));
  }
  if (p.y > uRoomMin.y + 0.02) flo = rectFF(p, n, vec3(mid.x, uRoomMin.y, mid.z), vec3(half3.x, 0.0, 0.0), vec3(0.0, 0.0, half3.z));
  float walls = max(0.0, 1.0 - ceil_ - flo);
  return uSkyL * sky + uCeilL * (ceil_ - sky) + uFloorL * flo + uWallL * walls;
}

// The same, for a point on the floor, the ceiling or a wall, read from the table. The formula above is a
// dozen arc cosines a rectangle; over a whole screen of wall and floor that was 10 ms a frame.
vec3 lightOn(vec3 p, vec3 n) {
  vec3 q = clamp((p - uRoomMin) / (uRoomMax - uRoomMin), 0.0, 1.0);
  float face = abs(n.y) > 0.5 ? (n.y > 0.0 ? 0.0 : 1.0) : abs(n.z) > 0.5 ? (n.z > 0.0 ? 2.0 : 3.0) : (n.x > 0.0 ? 4.0 : 5.0);
  vec2 uv = abs(n.y) > 0.5 ? q.xz : abs(n.z) > 0.5 ? q.xy : q.zy;
  uv = (uv * 63.0 + 0.5) / 64.0;
  return texture(uBaked, vec2(uv.x, (face + uv.y) / 6.0)).rgb;
}

// the panes of the laylight: frosted glass in a grid of bars
vec3 laylight(vec2 xz) {
  vec2 g = (xz - uSkyC.xz + uSkyHalf) / (2.0 * uSkyHalf) * vec2(4.0, 6.0);
  vec2 f = abs(fract(g) - 0.5);
  float bar = smoothstep(0.478, 0.488, max(f.x, f.y));
  float pane = 0.9 + 0.1 * hash(floor(g));
  vec2 c = (xz - uSkyC.xz) / uSkyHalf;
  return mix(uSkyL * pane * (1.0 - 0.12 * dot(c, c)), uWallL * 0.5, bar);
}

vec3 painting(vec2 uv) {
  return mix(texture(uPhoto, uv).rgb, pow(texture(uGarden, uv).rgb, vec3(2.2)), uFade);
}

// what the room looks like along a ray: for gloss. blur widens with the roughness of what reflects.
vec3 env(vec3 ro, vec3 rd, float blur) {
  rd += vec3(1e-5);
  vec3 tm = max((uRoomMin - ro) / rd, (uRoomMax - ro) / rd);
  float t = min(tm.x, min(tm.y, tm.z));
  vec3 h = ro + rd * t;
  if (tm.y <= t) {
    if (rd.y < 0.0) return uFloorL;
    vec2 q = abs(h.xz - uSkyC.xz) - uSkyHalf;
    float w = 0.02 + blur * t;
    return mix(uCeilL, laylight(h.xz), 1.0 - smoothstep(-w, w, max(q.x, q.y)));
  }
  vec3 n = tm.x <= t ? vec3(-sign(rd.x), 0.0, 0.0) : vec3(0.0, 0.0, -sign(rd.z));
  vec3 E = lightOn(h, n);
  vec3 col = uWallAlbedo * E;
  if (n.z > 0.5) {
    // the picture and its frame, as far out of focus as the gloss is rough
    vec2 q = h.xy - uCanvasC.xy;
    float w = 0.01 + blur * t * 1.6;
    vec2 a = abs(q) - uFrameHalf;
    float on = 1.0 - smoothstep(-w, w, max(a.x, a.y));
    if (on > 0.0) {
      vec2 b = abs(q) - uCanvasHalf;
      vec3 picture = textureLod(uPhoto, clamp(q / uCanvasHalf * 0.5 + 0.5, 0.0, 1.0), log2(1.0 + w * 900.0)).rgb * mix(E, vec3(1.0), uOpen);
      col = mix(col, mix(vec3(0.50, 0.35, 0.14) * E * 1.6, picture, 1.0 - smoothstep(-w, w, max(b.x, b.y))), on);
    }
  }
  return col;
}

// ---- things

// Oak, laid in herringbone. p in plank widths; five widths to a length.
// along 0…5, across 0…1, an id, and which way the plank runs
void plank(vec2 p, out vec2 lw, out vec2 id, out float upright) {
  const float L = 5.0;
  float r = floor(p.y), c = floor(p.x);
  float u = mod(p.x - r, 2.0 * L);
  if (u < L) {
    lw = vec2(u, fract(p.y));
    id = vec2(r, floor((p.x - r) / (2.0 * L)));
    upright = 0.0;
  } else {
    float k = c - r;
    lw = vec2(mod(k, 2.0 * L) - L + 1.0 - fract(p.y), fract(p.x));
    id = vec2(c + 71.0, floor(k / (2.0 * L)));
    upright = 1.0;
  }
}

vec3 shadeFloor(vec3 p, vec3 V) {
  const float W = 0.07;
  vec2 q = vec2(p.x + p.z, p.z - p.x) * 0.70711 / W;
  vec2 lw, id;
  float upright;
  plank(q, lw, id, upright);
  // far off the planks are finer than a pixel: let them go to their average
  float px = fwidth(q.x) + fwidth(q.y);
  float fine = 1.0 - smoothstep(0.12, 0.5, px);   // grain and joints
  float tone = 1.0 - smoothstep(0.5, 1.5, px);    // one plank against the next: seen from further off
  float h1 = hash(id), h2 = hash(id + 17.0);
  vec2 g = vec2(lw.y * 0.21 + h1 * 9.0, lw.x * 0.017 + h2 * 5.0);
  float grain = texture(uNoise, g).r * 0.6 + texture(uNoise, g * vec2(3.1, 2.3)).g * 0.4;
  // old oak under oil: no two planks the same brown, and the odd one from nearer the heart of the tree
  vec3 oak = mix(vec3(0.150, 0.082, 0.040), vec3(0.290, 0.175, 0.088), h1 * h1 * 0.6 + h2 * 0.4);
  oak = mix(vec3(0.205, 0.118, 0.058), oak, tone);
  oak *= mix(1.0, 0.62 + 0.76 * grain, fine);
  oak = mix(oak, oak * vec3(1.10, 0.92, 0.80), hash(id + 9.0) * tone);
  float jw = max(0.022, px);
  float joint = smoothstep(0.0, jw, lw.y) * smoothstep(0.0, jw, 1.0 - lw.y) * smoothstep(0.0, jw, lw.x) * smoothstep(0.0, jw, 5.0 - lw.x);
  joint = mix(1.0, joint, fine);
  oak *= 0.45 + 0.55 * joint;

  // no plank lies quite flat, and the varnish has run with the grain: that is what breaks the reflection
  vec2 tilt = (vec2(hash(id + 3.0), hash(id + 5.0)) - 0.5) * 0.012 * tone;
  vec2 wave = (texture(uNoise, p.xz * 0.11).rg - 0.5) * 0.010;
  vec2 rip = vec2(grain - 0.5, 0.0) * 0.02 * fine;
  rip = upright > 0.5 ? rip.yx : rip;
  vec2 tl = tilt + rip;
  vec3 N = normalize(vec3((tl.x - tl.y) * 0.70711 + wave.x, 1.0, (tl.x + tl.y) * 0.70711 + wave.y));

  // where the wall and its skirting stand on it, less of the room is seen
  vec2 edge = min(p.xz - uRoomMin.xz, uRoomMax.xz - p.xz);
  float ao = 1.0 - 0.45 * exp(-min(edge.x, edge.y) / 0.09);
  // and under the bench, and round its foot
  vec2 bq = abs(p.xz - uBench.xy) - uBench.zw;
  ao *= 1.0 - 0.7 * exp(-max(length(max(bq, 0.0)) + min(max(bq.x, bq.y), 0.0), 0.0) / 0.10);

  vec3 diffuse = oak * lightOn(p, vec3(0.0, 1.0, 0.0)) * ao;
  // a clear coat over it: it mirrors the room, faintly from above, nearly all of it along the floor
  float cosV = max(dot(N, V), 0.0);
  float F = 0.05 + 0.95 * pow(1.0 - cosV, 5.0);
  vec3 R = reflect(-V, N);
  R.y = abs(R.y);
  vec3 gloss = env(p + vec3(0.0, 0.002, 0.0), R, 0.03 + 0.05 * grain);
  return mix(diffuse, gloss, F * (0.25 + 0.75 * joint));
}

// the wall he hangs on: what the frame keeps off it
float frameShade(vec3 p) {
  vec2 q = p.xy - uCanvasC.xy;
  vec2 a = abs(q) - uFrameHalf;
  float out_ = length(max(a, 0.0));
  float under = -q.y - uFrameHalf.y;
  float inX = 1.0 - smoothstep(-0.03, 0.05, a.x);
  float thrown = 0.5 * inX * exp(-max(under, 0.0) / 0.10) * smoothstep(-0.004, 0.004, under);
  return (1.0 - thrown) * (1.0 - 0.35 * exp(-out_ / 0.018));
}

vec3 shadeWall(vec3 p, vec3 n) {
  float mottle = texture(uNoise, vec2(p.x + p.z, p.y) * 0.035).r - 0.5;
  float stipple = texture(uNoise, vec2(p.x + p.z, p.y) * 2.7).g - 0.5;
  vec3 albedo = uWallAlbedo * (1.0 + mottle * 0.05 + stipple * 0.035);
  // the corners, where two walls shade each other, and the foot of the wall behind the skirting
  vec2 corner = min(p.xz - uRoomMin.xz, uRoomMax.xz - p.xz);
  float along = abs(n.x) > 0.5 ? corner.y : corner.x;
  float ao = (1.0 - 0.22 * exp(-along / 0.35)) * (1.0 - 0.18 * exp(-(uRoomMax.y - p.y) / 0.3));
  if (n.z > 0.5) ao *= frameShade(p);
  return albedo * lightOn(p, n) * ao;
}

vec3 shadeCeiling(vec3 p) {
  vec2 q = abs(p.xz - uSkyC.xz) - uSkyHalf;
  float d = max(q.x, q.y);
  if (d < 0.0) return laylight(p.xz);
  // the reveal of the laylight glows a little onto the plaster round it
  vec3 white = vec3(0.80, 0.79, 0.76);
  vec3 up = lightOn(p, vec3(0.0, -1.0, 0.0));
  up = mix(up, vec3(dot(up, vec3(0.3, 0.6, 0.1))), 0.65);
  vec2 corner = min(p.xz - uRoomMin.xz, uRoomMax.xz - p.xz);
  float ao = 1.0 - 0.3 * exp(-min(corner.x, corner.y) / 0.4);
  return white * (up * ao + uSkyL * 0.045 * exp(-d / 0.3));
}

vec3 shadeFrame(vec3 p, vec3 V) {
  vec3 n = normalize(vNormal), T = normalize(vTan), B = normalize(cross(n, T));
  float a = vProf.x, s = vProf.y;
  // carved: beads along the sight edge, gadroons in the hollow, a twisted rope on the crest
  float bead = smoothstep(0.07, 0.10, a) * (1.0 - smoothstep(0.17, 0.20, a));
  float hollow = smoothstep(0.27, 0.36, a) * (1.0 - smoothstep(0.56, 0.66, a));
  float crest = smoothstep(0.70, 0.73, a) * (1.0 - smoothstep(0.80, 0.83, a));
  float kb = 520.0, kh = 250.0, kc = 380.0;
  float pb = s * kb, ph = s * kh, pc = s * kc + a * 160.0;
  float relief = bead * (0.5 + 0.5 * cos(pb)) + hollow * pow(0.5 + 0.5 * cos(ph), 0.6) * 0.8 + crest * (0.5 + 0.5 * cos(pc)) * 0.6;
  // its slope along the side leans the normal
  float slope = bead * sin(pb) * 0.55 + hollow * sin(ph) * 0.28 + crest * sin(pc) * 0.4;
  vec3 N = normalize(n + T * slope + B * (texture(uNoise, vec2(s * 1.7, a * 2.0)).g - 0.5) * 0.12);
  float worn = texture(uNoise, vec2(s * 5.0, a * 1.1)).r * 0.6 + texture(uNoise, vec2(s * 19.0, a * 4.0)).b * 0.4;
  // gold is a mirror with a colour: what it shows is the room, yellow. Leaf laid on a carved thing is a
  // rough mirror, so it is looked at along three rays, not one. Most of what it sees here is a dark wall:
  // a gilt frame is brown, with the laylight caught on whatever leans up toward it.
  vec3 R = reflect(-V, N);
  vec3 seen = env(p + n * 0.03, R, 0.35) * 0.5
            + env(p + n * 0.03, normalize(R + T * 0.35 + B * 0.2), 0.5) * 0.25
            + env(p + n * 0.03, normalize(R - T * 0.35 - B * 0.2), 0.5) * 0.25;
  // matt in the hollows, where it was left as laid; burnished on the high points
  float matt = 1.0 - 0.6 * smoothstep(0.2, 0.8, relief);
  vec3 body = vec3(0.40, 0.235, 0.060) * (0.75 + 0.5 * worn) * light(p, N);
  vec3 col = body * (0.45 + 0.4 * matt) + vec3(1.0, 0.76, 0.36) * seen * (1.0 - 0.45 * matt);
  // gilding is leaf over red clay, and the clay shows on the high points where a century of dusting has gone through
  col = mix(col, vec3(0.30, 0.09, 0.05) * light(p, N), smoothstep(0.72, 0.95, worn * 0.55 + relief * 0.5) * 0.5);
  // and the dirt of the same century lies in the low ones
  float cavity = mix(0.45, 1.0, smoothstep(0.0, 0.6, relief + (1.0 - bead - hollow - crest)));
  float lip = 1.0 - 0.6 * exp(-a / 0.025);                    // the step down to the canvas
  return col * cavity * lip;
}

vec3 aces(vec3 x) { return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
vec3 display(vec3 linear) { return pow(aces(linear), vec3(1.0 / 2.2)); }

void main() {
  vec3 p = vWorld, n = normalize(vNormal);
  vec3 V = normalize(cameraPosition - p);
  vec3 col;
  if (uThrough > 0.5) {
    // where the line from the eye to here crosses the plane of the canvas
    vec2 q = uEye.xy + (p.xy - uEye.xy) * (uCanvasC.z - uEye.z) / (p.z - uEye.z) - uCanvasC.xy;
    if (p.z < uCanvasC.z || abs(q.x) > uCanvasHalf.x || abs(q.y) > uCanvasHalf.y) discard;
  }

  if (uKind == 0) {
    if (n.z > 0.5) {
      // behind the canvas the wall is open: the frame hides the edge of the hole
      vec2 a = abs(p.xy - uCanvasC.xy) - (uFrameHalf - 0.03);
      if (max(a.x, a.y) < 0.0) discard;
    }
    col = n.y > 0.5 ? shadeFloor(p, V) : n.y < -0.5 ? shadeCeiling(p) : shadeWall(p, n);
    col = display(col);
  } else if (uKind == 1) {
    // skirting: gloss white, a little dust where it meets the floor
    float foot = 1.0 - 0.5 * exp(-(p.y - uRoomMin.y) / 0.02);
    float F = 0.04 + 0.5 * pow(1.0 - max(dot(n, V), 0.0), 5.0);
    col = mix(vec3(0.72, 0.71, 0.68) * light(p, n) * foot, env(p + n * 0.01, reflect(-V, n), 0.08), F);
    col = display(col);
  } else if (uKind == 2) {
    col = display(shadeFrame(p, V));
  } else if (uKind == 3) {
    // the canvas. In the room it is a thing: paint, in the room's light, a little shiny where it is thick.
    vec3 paint = painting(vUv);
    vec2 edge = uCanvasHalf * (1.0 - abs(vUv * 2.0 - 1.0));
    float shade = (1.0 - 0.5 * exp(-(edge.y + (vUv.y > 0.5 ? 0.0 : 1.0)) / 0.02)) * (1.0 - 0.3 * exp(-edge.x / 0.012));
    float l = dot(paint, vec3(0.3, 0.6, 0.1));
    vec3 N = normalize(n + vec3(dFdx(l), dFdy(l), 0.0) * 6.0);
    float F = 0.04 + 0.96 * pow(1.0 - max(dot(N, V), 0.0), 5.0);
    vec3 room = paint * light(p, n) * shade * 1.25 + env(p + n * 0.01, reflect(-V, N), 0.12) * F * 0.5;
    // walk up to it and it stops being a thing: it is the garden, in its own daylight
    vec3 window = mix(pow(texture(uPhoto, vUv).rgb, vec3(1.0 / 2.2)), texture(uGarden, vUv).rgb, uFade);
    col = mix(display(room), window, uOpen);
  } else if (uKind == 4) {
    col = display(texture(uLabel, vUv).rgb * light(p, n));
  } else {
    // the bench: a block in dark leather, worn lighter along its edges
    vec2 top = uBench.zw - abs(p.xz - uBench.xy);
    float edge = exp(-min(min(top.x, top.y), uRoomMin.y + 0.46 - p.y + (n.y > 0.5 ? 1.0 : 0.0)) / 0.02);
    float hide = texture(uNoise, p.xz * 3.1 + p.y * 2.0).r;
    vec3 leather = vec3(0.020, 0.014, 0.012) * (0.8 + 0.5 * hide) + vec3(0.03, 0.02, 0.014) * edge;
    float foot = 1.0 - 0.6 * exp(-(p.y - uRoomMin.y) / 0.05);
    vec3 N = normalize(n + (texture(uNoise, p.xz * 9.0 + p.y * 7.0).rgb - 0.5) * 0.25);
    float F = 0.045 + 0.955 * pow(1.0 - max(dot(N, V), 0.0), 5.0);
    col = display(mix(leather * light(p, n) * foot, env(p + n * 0.01, reflect(-V, N), 0.25), F * 0.6));
  }

  // the gradients of a plain wall band in eight bits: break them up
  float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  outColor = vec4(col + (grain - 0.5) / 255.0, 1.0);
  outGroup = vec4(0.0);
}
`,qo=A.degToRad,Jo=.813,Yo=Jo*z.aspect,Xo=Jo/2/Math.tan(qo(z.fov/2)),Zo=new I(z.eye[0],z.eye[1]+Math.sin(qo(z.pitch))*Xo,z.eye[2]-Math.cos(qo(z.pitch))*Xo),Qo=new I(Zo.x,new URLSearchParams(location.search).has(`vantage`)?Zo.y:z.eye[1],Zo.z),$o=-.2,es=4.6,ts=11,ns=Qo.z-.03,rs={min:new I(-4.6,$o,ns),max:new I(es,4.6,ns+ts)},is=.128,as=class{pos=[];nor=[];uv=[];prof=[];tan=[];idx=[];vertex(e,t,n=0,r=0,i=[0,0],a){return this.pos.push(e.x,e.y,e.z),this.nor.push(t.x,t.y,t.z),this.uv.push(n,r),this.prof.push(...i),this.tan.push(a?.x??1,a?.y??0,a?.z??0),this.pos.length/3-1}quad(e,t,n,r){let i=new I().subVectors(t,e).cross(new I().subVectors(r,e)).normalize(),a=this.vertex(e,i,0,0);this.vertex(t,i,1,0),this.vertex(n,i,1,1),this.vertex(r,i,0,1),this.idx.push(a,a+1,a+2,a,a+2,a+3)}geometry(){let e=new He;return e.setAttribute(`position`,new ne(this.pos,3)),e.setAttribute(`normal`,new ne(this.nor,3)),e.setAttribute(`uv`,new ne(this.uv,2)),e.setAttribute(`aProf`,new ne(this.prof,2)),e.setAttribute(`aTan`,new ne(this.tan,3)),e.setIndex(this.idx),e}},Y=(e,t,n)=>new I(e,t,n);function os(){let e=new as,t=rs.min,n=rs.max;return e.quad(Y(t.x,t.y,n.z),Y(n.x,t.y,n.z),Y(n.x,t.y,t.z),Y(t.x,t.y,t.z)),e.quad(Y(t.x,n.y,t.z),Y(n.x,n.y,t.z),Y(n.x,n.y,n.z),Y(t.x,n.y,n.z)),e.quad(Y(t.x,t.y,t.z),Y(n.x,t.y,t.z),Y(n.x,n.y,t.z),Y(t.x,n.y,t.z)),e.quad(Y(n.x,t.y,n.z),Y(t.x,t.y,n.z),Y(t.x,n.y,n.z),Y(n.x,n.y,n.z)),e.quad(Y(t.x,t.y,n.z),Y(t.x,t.y,t.z),Y(t.x,n.y,t.z),Y(t.x,n.y,n.z)),e.quad(Y(n.x,t.y,t.z),Y(n.x,t.y,n.z),Y(n.x,n.y,n.z),Y(n.x,n.y,t.z)),e.geometry()}function ss(){let e=new as,t=rs.min,n=rs.max,r=(t,n,r)=>{let i=r.clone().multiplyScalar(.018),a=Y(0,.14,0);e.quad(t.clone().add(i),n.clone().add(i),n.clone().add(i).add(a),t.clone().add(i).add(a)),e.quad(t.clone().add(i).add(a),n.clone().add(i).add(a),n.clone().add(a),t.clone().add(a))};return r(Y(t.x,t.y,t.z),Y(n.x,t.y,t.z),Y(0,0,1)),r(Y(n.x,t.y,n.z),Y(t.x,t.y,n.z),Y(0,0,-1)),r(Y(t.x,t.y,n.z),Y(t.x,t.y,t.z),Y(1,0,0)),r(Y(n.x,t.y,t.z),Y(n.x,t.y,n.z),Y(-1,0,0)),e.geometry()}var cs=[[-.01,0],[-.01,.007],[-.006,.014],[.002,.019],[.01,.019],[.017,.015],[.026,.016],[.036,.021],[.048,.03],[.06,.042],[.072,.055],[.083,.066],[.093,.073],[.102,.076],[.111,.074],[.119,.067],[.125,.056],[is,.042],[is,-.03]];function ls(){let e=new as,t=Yo/2,n=Jo/2,r=Y(0,0,1),i=[Y(-t,-.4065,0),Y(t,-.4065,0),Y(t,n,0),Y(-t,n,0)],a=[0];for(let e=1;e<cs.length;e++)a.push(a[e-1]+Math.hypot(cs[e][0]-cs[e-1][0],cs[e][1]-cs[e-1][1]));let o=cs.slice(1).map((e,t)=>{let n=e[0]-cs[t][0],r=e[1]-cs[t][1],i=Math.hypot(n,r);return[-r/i,n/i]});for(let t=0;t<4;t++){let n=i[t],s=i[(t+1)%4],c=new I().subVectors(s,n).normalize(),l=Y(c.y,-c.x,0),u=n.distanceTo(s),d=(e,t)=>(e?s:n).clone().addScaledVector(l,t[0]).addScaledVector(c,e?t[0]:-t[0]).addScaledVector(r,t[1]).add(Qo);for(let t=0;t<o.length;t++){let n=e=>{let n=o[t],i=o[e<0||e>=o.length?t:e],a=n[0]*i[0]+n[1]*i[1]>.55,s=a?n[0]+i[0]:n[0],c=a?n[1]+i[1]:n[1];return l.clone().multiplyScalar(s).addScaledVector(r,c).normalize()},i=n(t-1),s=n(t+1),f=cs[t],p=cs[t+1],m=a[t]/a[a.length-1],h=a[t+1]/a[a.length-1],g=e.vertex(d(0,f),i,0,0,[m,-f[0]],c);e.vertex(d(0,p),s,0,0,[h,-p[0]],c),e.vertex(d(1,p),s,0,0,[h,u+p[0]],c),e.vertex(d(1,f),i,0,0,[m,u+f[0]],c),e.idx.push(g,g+1,g+2,g,g+2,g+3)}}return e.geometry()}function us(){let e=new as,t=Yo/2,n=Jo/2,r=Qo;return e.quad(Y(r.x-t,r.y-n,r.z),Y(r.x+t,r.y-n,r.z),Y(r.x+t,r.y+n,r.z),Y(r.x-t,r.y+n,r.z)),e.geometry()}var ds={x:0,z:ns+6.7,hx:.9,hz:.26,h:.46};function fs(){let e=new as,{x:t,z:n,hx:r,hz:i,h:a}=ds,o=$o,s=$o+a;return e.quad(Y(t-r,s,n+i),Y(t+r,s,n+i),Y(t+r,s,n-i),Y(t-r,s,n-i)),e.quad(Y(t-r,o,n+i),Y(t+r,o,n+i),Y(t+r,s,n+i),Y(t-r,s,n+i)),e.quad(Y(t+r,o,n-i),Y(t-r,o,n-i),Y(t-r,s,n-i),Y(t+r,s,n-i)),e.quad(Y(t-r,o,n-i),Y(t-r,o,n+i),Y(t-r,s,n+i),Y(t-r,s,n-i)),e.quad(Y(t+r,o,n+i),Y(t+r,o,n-i),Y(t+r,s,n-i),Y(t+r,s,n+i)),e.geometry()}var ps={w:.2,h:.13};function ms(){let e=new as,t=Qo.x+Yo/2+is+.3,n=Qo.y-.12,r=ns+.004;return e.quad(Y(t,n,r),Y(t+ps.w,n,r),Y(t+ps.w,n+ps.h,r),Y(t,n+ps.h,r)),e.geometry()}function hs(){let e=document.createElement(`canvas`);e.width=800,e.height=520;let t=e.getContext(`2d`);t.fillStyle=`#e9e6de`,t.fillRect(0,0,e.width,e.height),t.fillStyle=`#1c1c1c`,t.font=`600 46px Inter, "Helvetica Neue", Helvetica, Arial, sans-serif`,t.fillText(`Claude Monet`,60,110),t.font=`400 30px Inter, "Helvetica Neue", Helvetica, Arial, sans-serif`,t.fillText(`French, 1840–1926`,60,158),t.font=`italic 600 40px Inter, "Helvetica Neue", Helvetica, Arial, sans-serif`,t.fillText(`The Japanese Footbridge`,60,260),t.font=`400 30px Inter, "Helvetica Neue", Helvetica, Arial, sans-serif`,t.fillText(`1899`,60,308),t.fillText(`oil on canvas`,60,350),t.fillStyle=`#6a6a66`,t.font=`400 24px Inter, "Helvetica Neue", Helvetica, Arial, sans-serif`,t.fillText(`National Gallery of Art, Washington`,60,440),t.fillText(`Gift of Victoria Nebeker Coberly`,60,474);let n=new he(e);return n.colorSpace=Pe,n.anisotropy=8,n}var gs=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],_s=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],vs=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],ys=e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function bs(e,t){if(t=Math.min(Math.max(t,1e-6),.9999),e*e>t)return t*Math.max(e,0);let n=Math.sqrt(Math.max(1e-6,1-e*e)),r=Math.sqrt(1/t-1),i=Math.min(1,Math.max(-1,-r*e/n)),a=n*Math.sqrt(1-i*i);return((e*Math.acos(i)-r*a)*t+Math.atan(a/r))/Math.PI}function xs(e,t,n,r,i){let a=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([t,a])=>ys(gs([n[0]+t*r,n[1],n[2]+a*i],e))),o=[0,0,0];for(let e=0;e<4;e++){let t=a[e],n=a[(e+1)%4],r=Math.min(.9999,Math.max(-.9999,_s(t,n))),i=Math.acos(r)/Math.sqrt(1-r*r),s=vs(t,n);o=[o[0]+s[0]*i,o[1]+s[1]*i,o[2]+s[2]*i]}o=[o[0]/(2*Math.PI),o[1]/(2*Math.PI),o[2]/(2*Math.PI)];let s=Math.hypot(o[0],o[1],o[2]);return s<1e-5?0:(_s(o,gs(n,e))<0&&(o=[-o[0],-o[1],-o[2]]),bs(_s(t,o)/s,s))}function Ss(e,t,n){let r=rs.min,a=rs.max,o=[(r.x+a.x)/2,0,(r.z+a.z)/2],s=(a.x-r.x)/2,l=(a.z-r.z)/2,d=(i,c)=>{let u=0,d=0,f=0;i[1]<a.y-.02&&(u=xs(i,c,[t.x,t.y,t.z],n.x,n.y),d=Math.max(u,xs(i,c,[o[0],a.y,o[2]],s,l))),i[1]>r.y+.02&&(f=xs(i,c,[o[0],r.y,o[2]],s,l));let p=Math.max(0,1-d-f);return[0,1,2].map(t=>e.sky.getComponent(t)*u+e.ceil.getComponent(t)*(d-u)+e.floor.getComponent(t)*f+e.wall.getComponent(t)*p)},f=(e,t,n)=>t+Math.min(Math.max(e,.004),.996)*(n-t),p=[[(e,t)=>[f(e,r.x,a.x),r.y,f(t,r.z,a.z)],[0,1,0]],[(e,t)=>[f(e,r.x,a.x),a.y,f(t,r.z,a.z)],[0,-1,0]],[(e,t)=>[f(e,r.x,a.x),f(t,r.y,a.y),r.z],[0,0,1]],[(e,t)=>[f(e,r.x,a.x),f(t,r.y,a.y),a.z],[0,0,-1]],[(e,t)=>[r.x,f(t,r.y,a.y),f(e,r.z,a.z)],[1,0,0]],[(e,t)=>[a.x,f(t,r.y,a.y),f(e,r.z,a.z)],[-1,0,0]]],h=new Uint16Array(98304);p.forEach(([e,t],n)=>{for(let r=0;r<64;r++)for(let i=0;i<64;i++){let a=d(e(i/63,r/63),t),o=((n*64+r)*64+i)*4;for(let e=0;e<3;e++)h[o+e]=c.toHalfFloat(a[e]);h[o+3]=c.toHalfFloat(1)}});let g=new u(h,64,384,Me,i);return g.minFilter=g.magFilter=m,g.needsUpdate=!0,g}function Cs(t,n){let r=new I(5.2,5.05,4.8),i=new I(.15,.142,.158),a=new I(.205,.118,.058),o=r.clone().multiply(a).multiplyScalar(.4),c=r.clone().multiply(i).multiplyScalar(.13).add(o.clone().multiply(i).multiplyScalar(.3)),l=o.clone().multiplyScalar(.4).add(c.clone().multiplyScalar(.6)).multiplyScalar(.8),u=new I(0,rs.max.y,(rs.min.z+rs.max.z)/2),d=new s(2.3,3.6),f={uRoomMin:{value:rs.min},uRoomMax:{value:rs.max},uSkyC:{value:u},uSkyHalf:{value:d},uBaked:{value:Ss({sky:r,ceil:l,floor:o,wall:c},u,d)},uSkyL:{value:r},uCeilL:{value:l},uFloorL:{value:o},uWallL:{value:c},uWallAlbedo:{value:i},uCanvasC:{value:Qo},uCanvasHalf:{value:new s(Yo/2,Jo/2)},uFrameHalf:{value:new s(Yo/2+is,.5345)},uBench:{value:new le(ds.x,ds.z,ds.hx,ds.hz)},uPhoto:{value:t},uGarden:{value:t},uLabel:{value:hs()},uNoise:{value:n},uThrough:{value:0},uEye:{value:new I},uFade:{value:0},uOpen:{value:0}},p=e=>new F({glslVersion:ie,vertexShader:Go,fragmentShader:Ko,uniforms:{...f,uKind:{value:e}}}),m=new lt,h=(t,n)=>{let r=new e(t,p(n));return r.frustumCulled=!1,m.add(r),r};h(os(),0),h(ss(),1),h(ls(),2);let g=h(us(),3);return h(ms(),4),h(fs(),5),{group:m,canvas:g,uniforms:f}}function ws(t,n){let r=Yo/2,i=Jo/2,a=.065,o=.045,s=new lt,c=e=>new F({glslVersion:ie,uniforms:{uNoise:{value:t},uPhoto:{value:n}},vertexShader:`
      out vec3 vWorld;
      out vec3 vNormal;
      out vec2 vUv;
      void main() {
        vUv = uv;
        vNormal = normalize(mat3(modelMatrix) * normal);
        vWorld = (modelMatrix * vec4(position, 1.0)).xyz;
        gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
      }`,fragmentShader:`
      uniform sampler2D uNoise, uPhoto;
      in vec3 vWorld;
      in vec3 vNormal;
      in vec2 vUv;
      layout(location = 0) out vec4 outColor;
      layout(location = 1) out vec4 outGroup;
      void main() {
        vec3 c;
        if (${e} == 1) {
          // the picture, as it is in the photograph
          c = pow(texture(uPhoto, vUv).rgb, vec3(1.0 / 2.2));
        } else {
          // the gilding, worn: gold, the bole showing red-brown where it is rubbed, darker in the hollows,
          // the light from above on the top of each bar
          vec2 w = vWorld.xy + vWorld.zz;
          float wear = texture(uNoise, w * 0.9).r * 0.7 + texture(uNoise, w * 2.3 + 0.3).g * 0.3;
          c = mix(vec3(0.74, 0.58, 0.3), vec3(0.55, 0.4, 0.2), smoothstep(0.3, 0.7, wear));
          c = mix(c, vec3(0.45, 0.24, 0.15), 0.6 * smoothstep(0.74, 0.86, wear));
          c *= 0.82 + 0.28 * max(vNormal.y, 0.0) + 0.06 * (texture(uNoise, w * 9.0).b - 0.5);
          // the inner edge, toward the canvas, in shadow
          float inner = max(abs(vWorld.x - ${Qo.x.toFixed(3)}) - ${r.toFixed(3)}, abs(vWorld.y - ${Qo.y.toFixed(3)}) - ${i.toFixed(3)});
          c *= 0.7 + 0.3 * smoothstep(0.0, 0.03, inner);
        }
        outColor = vec4(c, 1.0);
        outGroup = vec4(0.0);
      }`}),l=c(0);for(let[t,n,c,u]of[[0,.43899999999999995,2*(r+a),a],[0,-.4065-a/2,2*(r+a),a],[r+a/2,0,a,2*i],[-r-a/2,0,a,2*i]]){let r=new e(new Oe(c,u,o),l);r.position.set(Qo.x+t,Qo.y+n,Qo.z+o/2-.02),s.add(r)}let u=new e(new Ve(Yo,Jo),c(1));return u.position.set(Qo.x,Qo.y,Qo.z+.005),s.add(u),s}var Ts=(e,t,n)=>e+(t-e)*n,Es=(e,t,n)=>{let r=Math.min(1,Math.max(0,(e-t)/(n-t)));return r*r*(3-2*r)};function Ds(){let e=0,t=0,n=0,r=0,i=0,a=0,o=0,s=0,c={forward:0,right:0,up:0,sway:0,nod:0,roll:0},l=2.3;function u(u,d,f,p,m,h=1,g=!1){s+=((g&&d>0?1:0)-s)*Math.min(1,u*4);let _=l*h*(1+s),v=Es(p,.5,1),y=m;Math.abs(m)>.001&&!d&&(d=Math.sign(m)*Math.min(1,Math.abs(m)*3));let b=n%Math.PI,x=1+Ts(.1,.04,v)*Math.cos(2*b),S=d<0?.45:1,C=d*_*S*x,w=f*_*.55,T=1-Math.exp(-u/.22);e+=(C-e)*T,t+=(w-t)*T,Math.abs(e)<1e-4&&!d&&(e=0),Math.abs(t)<1e-4&&!f&&(t=0);let E=e*u;Math.abs(m)>.001&&(E=Math.sign(m)*Math.min(Math.abs(m),Math.abs(E)),y=m-E,Math.abs(y)<.01&&(y=0));let ee=t*u,te=Math.hypot(E,ee),ne=Ts(1,.85,p)*(1+.4*s);n+=te/ne*Math.PI;let D=te/Math.max(u,1e-4);a+=(Math.min(1,D/(.35*_))-a)*Math.min(1,u*5);let re=Math.floor(n/Math.PI);re!==o&&(i-=Ts(.16,.08,p)*a,o=re),i+=(-r*170-i*19)*u,r+=i*u;let O=n%Math.PI,ie=Math.sin(O)**2-.5;return c.up=ie*Ts(.03,.012,p)*(1+Ts(1.3,.5,p)*s)*a+r*.012*(1+s),c.sway=Math.sin(n)*Ts(.011,.028,p)*a,c.roll=Math.sin(n)*Ts(.003,.011,p)*a,c.nod=Ts(0,.075,v)*a+Math.sin(2*O)*.004*a,c.forward=E,c.right=ee,{stride:c,wheel:y}}return{step:u,topSpeed:l,get walking(){return a}}}var Os=[{year:1899,label:`1899`,title:`The Japanese Footbridge`},{year:1905.5,label:`1903–08`,title:`Water Lilies`},{year:1918.5,label:`1918–19`,title:`Weeping Willow`},{year:1921,label:`1920–22`,title:`Path under the Rose Arches`},{year:1922,label:`1922`,title:`The Artist's House`}],ks=1899;function As(e){let t=ks+e*23;for(let e=1;e<Os.length;e++){let n=Os[e-1].year,r=Os[e].year;if(t<r)return t>n?e-1+(t-n)/(r-n):e-1}return Os.length-1}function js(e){let t=document.createElement(`nav`);t.className=`tube`,t.setAttribute(`aria-label`,`Timeline`);let n=document.createElement(`div`);n.className=`track`;let r=document.createElement(`ol`);Os.forEach((t,n)=>{let i=document.createElement(`li`),a=document.createElement(`button`);a.type=`button`,a.innerHTML=`<i></i><b></b><span class="title"></span>`,a.querySelector(`.title`).textContent=t.title,a.querySelector(`b`).textContent=t.label,a.setAttribute(`aria-label`,`Go to ${t.title}, ${t.label}`),a.addEventListener(`click`,t=>{t.stopPropagation(),a.blur(),e(n)}),i.append(a),r.append(i)});let i=document.createElement(`div`);i.className=`you`,r.append(i),n.append(r),t.append(n);let a=[...r.querySelectorAll(`li`)],o=-1e9;n.addEventListener(`scroll`,()=>{s||(o=performance.now())},{passive:!0});let s=!1,c=``,l=0,u=!0;function d(e,n){l=As(e),u=n,f();let r=n?`room`:l.toFixed(3);if(r===c)return;c=r,t.classList.toggle(`before`,n),i.style.setProperty(`--at`,String(l));let o=Math.round(l);a.forEach((e,t)=>{e.classList.toggle(`past`,!n&&t<=l+.001),e.classList.toggle(`here`,!n&&t===o)})}function f(){if(n.scrollWidth<=n.clientWidth+1||performance.now()-o<2500)return;let e=r.clientWidth/Os.length,t=r.offsetLeft+(u?0:l+.5)*e-n.clientWidth/2,i=n.scrollLeft+(t-n.scrollLeft)*.12;Math.abs(i-n.scrollLeft)<.5||(s=!0,n.scrollLeft=i,requestAnimationFrame(()=>s=!1))}return{el:t,update:d}}var Ms=new URL(`water-lilies-1906-aic-CHMuZF9W.jpg`,import.meta.url).href,Ns={bank:{src:To,title:`The Japanese Footbridge`,when:`1899`,where:`National Gallery of Art, Washington`},water:{src:Ms,title:`Water Lilies`,when:`1906`,where:`One of the forty-eight shown in 1909 · Art Institute of Chicago`},willow:{src:null,title:`Weeping Willow`,when:`1918–19`,where:`One of several`},allee:{src:null,title:`Path under the Rose Arches`,when:`1920–22`,where:`Musée Marmottan Monet`},house:{src:null,title:`The Artist's House Seen from the Rose Garden`,when:`1922–24`,where:`Musée Marmottan Monet`}};function Ps(){let e=document.createElement(`figure`);e.className=`preview`,e.innerHTML=`<img alt="" /><figcaption><i></i><b></b><span></span></figcaption>`;let t=e.querySelector(`img`),[n,r,i]=[e.querySelector(`i`),e.querySelector(`b`),e.querySelector(`span`)],a=``;function o(o){if(o===a)return;a=o;let s=Ns[o];e.classList.toggle(`none`,!s),s&&(e.classList.toggle(`noimage`,!s.src),s.src&&(t.src=s.src),t.alt=s.title,n.textContent=s.title,r.textContent=s.when,i.textContent=s.where)}return{el:e,update:o}}var Fs=`
out vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,Is=`
uniform sampler2D uColor;
uniform sampler2D uGroup;   // x the thing (0: none), y metres from the eye
uniform vec2 uTexel;
uniform float uFocal;       // pixels for a metre seen a metre off
uniform float uRadius;      // metres, in the garden
uniform float uAmount;
uniform float uFill;        // the ground between strokes filled from the paint round it (0 or 1)
uniform float uTol;         // how far off a neighbour may be and still count, as a part of the distance
uniform float uBump;        // how much the relief of the paint catches the light, after it is worked together
uniform float uLumps;       // how much the lumps on top of it all catch it (stroke.frag.glsl), late: apart from the bump
uniform sampler2D uKindOf;  // the kind of each group (kinds.ts), in its red
uniform vec4 uKS[KINDS];    // each kind's own: how far it is worked, how much, how much its relief catches the light
in vec2 vUv;
out vec4 outColor;
// eight taps in a disc, turned a different way at every pixel
const vec2 DISC[8] = vec2[](
  vec2(-0.326, -0.406), vec2(-0.840, -0.074), vec2(-0.696, 0.457), vec2(-0.203, 0.621),
  vec2(0.962, -0.195), vec2(0.473, -0.480), vec2(0.519, 0.767), vec2(0.185, -0.893));
void main() {
  vec3 c0 = texture(uColor, vUv).rgb;
  vec4 g0 = texture(uGroup, vUv);
  float a = 6.2831 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  mat2 turn = mat2(cos(a), sin(a), -sin(a), cos(a));
  if (uAmount <= 0.0) { outColor = vec4(c0, 1.0); return; }
  if (g0.x < 0.5) {
    if (uFill < 0.5) { outColor = vec4(c0, 1.0); return; }
    // the ground between strokes: where most round it is paint, the paint is worked over it too
    vec3 sum = vec3(0.0);
    float n = 0.0;
    for (int i = 0; i < 8; i++) {
      vec2 uv = vUv + turn * DISC[i] * 2.5 * uTexel;
      float paint = step(0.5, texture(uGroup, uv).x);
      sum += texture(uColor, uv).rgb * paint;
      n += paint;
    }
    outColor = vec4(n >= 5.0 ? mix(c0, sum / n, uAmount) : c0, 1.0);
    return;
  }
  vec4 ks = uKS[int(texelFetch(uKindOf, ivec2(min(int(g0.x + 0.5), 4095), 0), 0).r * 255.0 + 0.5)];
  float r = min(uRadius * ks.x * uFocal / max(g0.y, 0.05), 24.0);
  vec3 sum = c0;
  float weight = 1.0;
  for (int i = 0; i < 8; i++) {
    if (r < 0.75) break; // far off the disc is under a pixel: nothing to work together, the relief still lit
    vec2 uv = vUv + turn * DISC[i] * r * uTexel;
    vec4 g = texture(uGroup, uv);
    float same = (1.0 - step(0.5, abs(g.x - g0.x))) * (1.0 - smoothstep(0.4 * uTol * g0.y, uTol * g0.y + 0.1, abs(g.y - g0.y)));
    sum += texture(uColor, uv).rgb * same;
    weight += same;
  }
  vec3 c = mix(c0, sum / weight, clamp(uAmount * ks.y, 0.0, 1.0));
  // The relief of the paint (stroke.frag.glsl writes its height), lit again after the smudge has worked the
  // colour together: so the paint is soft and the marks still stand up. Neighbours of another thing are
  // taken as level (an edge between two things is not a ridge). The light from the upper left.
  vec2 t = uTexel;
  vec4 gx0 = texture(uGroup, vUv - vec2(t.x, 0.0)), gx1 = texture(uGroup, vUv + vec2(t.x, 0.0));
  vec4 gy0 = texture(uGroup, vUv - vec2(0.0, t.y)), gy1 = texture(uGroup, vUv + vec2(0.0, t.y));
  // the relief of each thing's marks (neighbours of another thing taken as level), with its own strength
  float hx0 = abs(gx0.x - g0.x) < 0.5 ? gx0.z : g0.z, hx1 = abs(gx1.x - g0.x) < 0.5 ? gx1.z : g0.z;
  float hy0 = abs(gy0.x - g0.x) < 0.5 ? gy0.z : g0.z, hy1 = abs(gy1.x - g0.x) < 0.5 ? gy1.z : g0.z;
  vec2 marks = vec2(hx1 - hx0, hy1 - hy0) * 0.5;
  // and the lumps on top of it all, with theirs: they go over the edges between things, as the paint was
  // laid over them, so they count everywhere
  // (a neighbour with no paint, the ground between strokes, is level: its channels hold the clear colour)
  float lx0 = gx0.x > 0.5 ? gx0.w : g0.w, lx1 = gx1.x > 0.5 ? gx1.w : g0.w;
  float ly0 = gy0.x > 0.5 ? gy0.w : g0.w, ly1 = gy1.x > 0.5 ? gy1.w : g0.w;
  vec2 lumps = vec2(lx1 - lx0, ly1 - ly0) * 0.5;
  // the light from the upper left: a slope facing it is one rising away from it, so the sign is turned
  // (the normal of a height field leans against its slope)
  const vec2 LIGHT = vec2(-0.55, 0.83);
  float lit = clamp(-(dot(marks, LIGHT) * uBump * ks.z + dot(lumps, LIGHT) * uLumps), -0.45, 0.45);
  c *= 1.0 + lit;
  c += max(lit, 0.0) * 0.12;                                // a little sheen on the tops
  outColor = vec4(c, 1.0);
}`;function Ls(t,n){let r=new l(4,4,{count:2,samples:4,type:i});for(let e of r.textures)e.generateMipmaps=!1;r.textures[0].type=Ne;let a={uColor:{value:r.textures[0]},uGroup:{value:r.textures[1]},uTexel:{value:new s},uFocal:{value:1},uRadius:{value:.05},uAmount:{value:1},uFill:{value:1},uTol:{value:.5},uBump:{value:.4},uLumps:{value:10},uKindOf:{value:n.kindOf},uKS:n.uKS},o=new F({glslVersion:ie,vertexShader:Fs,fragmentShader:Is,uniforms:a,defines:{KINDS:ve},depthTest:!1,depthWrite:!1}),c=new e(new Ve(2,2),o);c.frustumCulled=!1;let u=new Ke;u.add(c);let d=new je,f=()=>{let e=new l(4,4,{count:2,type:i});for(let t of e.textures)t.generateMipmaps=!1,t.minFilter=t.magFilter=Ze;return e.textures[0].type=Ne,e.textures[0].generateMipmaps=!0,e.textures[0].minFilter=b,e.textures[0].magFilter=m,e},p=[f(),f()],h=0,g={uColor:a.uColor,uGroup:a.uGroup,uPrev:{value:p[1].textures[0]},uEase:{value:1}},_=new e(new Ve(2,2),new F({glslVersion:ie,uniforms:g,vertexShader:Fs,fragmentShader:`
      uniform sampler2D uColor;
      uniform sampler2D uGroup;
      uniform sampler2D uPrev;
      uniform float uEase;
      in vec2 vUv;
      layout(location = 0) out vec4 outColor;
      layout(location = 1) out vec4 outGroup;
      void main() {
        outColor = mix(textureLod(uPrev, vUv, 0.0), texture(uColor, vUv), uEase);
        outGroup = texture(uGroup, vUv);
      }`,depthTest:!1,depthWrite:!1}));_.frustumCulled=!1;let v=new Ke().add(_),y=new re,x=new re,S={color:p[0].textures[0],group:p[0].textures[1],view:y,projection:x},C=!0;return{target:r,uniforms:a,last:S,setSize(e,t,n=Math.round(e/2),i=Math.round(t/2)){if(r.setSize(e,t),a.uTexel.value.set(1/e,1/t),n=Math.max(1,n),i=Math.max(1,i),p[0].width!==n||p[0].height!==i){for(let e of p)e.setSize(n,i);C=!0}},keep(e,n=.35){let r=p[h],i=p[1-h];g.uPrev.value=i.textures[0],g.uEase.value=C?1:n,t.setRenderTarget(r),t.render(v,d),S.color=r.textures[0],S.group=r.textures[1],h=1-h,C=!1,y.copy(e.matrixWorldInverse),x.copy(e.projectionMatrix)},forget(){C=!0},run(e,n,i,o){a.uRadius.value=n,a.uAmount.value=i,a.uFocal.value=r.height/(2*Math.tan(A.degToRad(o/2))),t.setRenderTarget(e),t.render(u,d)}}}var Rs=`
out vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
  gl_Position = p.xyww; // at the far end of the depth, whatever the camera's far plane
}`,zs=`
uniform sampler2D uNoise;
in vec3 vDir;
layout(location = 0) out vec4 outColor;
// the noise of the sky worked out here, not read from the noise texture: overhead the sky is read so slowly
// that its 64 texels showed, as squares and then as rings round the zenith. Gradient noise, 0…1; a channel
// is the same noise somewhere else.
vec2 grad(vec2 i) {
  float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5453) * 6.2831853;
  return vec2(cos(a), sin(a));
}
float gnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p), u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float n = mix(mix(dot(grad(i), f), dot(grad(i + vec2(1, 0)), f - vec2(1, 0)), u.x),
                mix(dot(grad(i + vec2(0, 1)), f - vec2(0, 1)), dot(grad(i + vec2(1, 1)), f - vec2(1, 1)), u.x), u.y);
  return 0.5 + n * 0.85;
}
// (at the scale the texture had, 64 texels to 1; only the channels read are worked out)
float texR(vec2 p) { return gnoise(p * 64.0); }
float texG(vec2 p) { return gnoise(p * 64.0 + vec2(31.7, 17.3)); }
layout(location = 1) out vec4 outGroup;
void main() {
  vec3 d = normalize(vDir);
  float h = d.y;
  // the dark under the grass, as the clear colour was (0x4b5236)
  vec3 ground = vec3(0.294, 0.322, 0.212);
  outGroup = vec4(0.0);
  // (below the line between trees only the ground: none of the sky's noise worked out for it)
  if (h <= -0.03) { outColor = vec4(ground, 1.0); return; }
  // the sky: no marks, smudged. A pale turquoise worked wet into cream, the cream in long smears dragged one
  // way, a deeper blue where it is thin, whiter and warmer down toward the trees (the skies of the late
  // canvases, laid in flat and rubbed)
  vec2 q = d.xz / (h + 0.3);
  // dragged: the noise drawn out along one way, and pushed about by a slower noise, as a rag would
  vec2 warp = vec2(texR(q * 0.021 + 0.7), texG(q * 0.021 + 0.7)) - 0.5;
  // (dragged across the low sky; overhead, where the drag would close into rings round the zenith, every way)
  vec2 s = vec2(q.x * mix(0.32, 1.0, smoothstep(0.45, 0.85, h)), q.y) + warp * 0.9;
  // (each finer layer turned against the last, so nothing lines up with the texture's grid)
  mat2 turn = mat2(0.8, 0.6, -0.6, 0.8);
  float smear = texR(s * 0.05) * 0.55 + texG(turn * s * 0.13 + 0.4) * 0.3 + texR(turn * turn * s * 0.31 + 0.1) * 0.15;
  float thin = texG(s * 0.034 + 0.25);
  vec3 cream = vec3(0.94, 0.91, 0.79), aqua = vec3(0.71, 0.85, 0.85), blue = vec3(0.55, 0.76, 0.84);
  vec3 sky = mix(aqua, blue, smoothstep(0.45, 0.75, thin) * smoothstep(0.1, 0.6, h));
  sky = mix(sky, cream, smoothstep(0.38, 0.8, smear) * 0.75);
  sky = mix(sky, cream, (1.0 - smoothstep(0.0, 0.4, h)) * 0.55);
  // and rubbed: a fine mottle in it, lighter and darker, as the canvas's weave catches the paint
  float rub = texR(s * 0.9 + 0.33) * 0.6 + texG(q * 2.3) * 0.4;
  sky *= 0.95 + 0.1 * rub;
  // below the eye's level the dark of the ground, the sky down to the line between trees
  vec3 col = mix(ground, sky, smoothstep(-0.03, 0.05, h));
  outColor = vec4(col, 1.0);
}`;function Bs(t){let n=new F({glslVersion:ie,vertexShader:Rs,fragmentShader:zs,uniforms:{uNoise:{value:t}},side:1,depthTest:!0,depthFunc:3,depthWrite:!1}),r=new e(new Oe(2,2,2),n);return r.frustumCulled=!1,r.renderOrder=-1e3,r}function Vs(e,t,n,r){return Ws(e,t,(e,t)=>+!!n(e,t),r,-.02,`
        float k = texture(uNoise, w * 0.031).r * 0.6 + texture(uNoise, w * 0.09 + 0.4).g * 0.4;
        vec3 deep = vec3(0.13, 0.19, 0.12), green = vec3(0.24, 0.34, 0.22), teal = vec3(0.18, 0.3, 0.27);
        vec3 c = mix(deep, mix(green, teal, smoothstep(0.4, 0.7, texture(uNoise, w * 0.05 + 0.7).b)), smoothstep(0.3, 0.75, k));`)}var Hs=`
        // rubbed in, as with a rag: broad and soft, pushed about a little by a slower noise
        vec2 s = w + (texture(uNoise, w * 0.03 + 0.2).rg - 0.5) * 1.2;
        float k = texture(uNoise, s * 0.07).r * 0.65 + texture(uNoise, s * 0.19 + 0.4).g * 0.35;
        float sun = smoothstep(0.4, 0.7, texture(uNoise, w * 0.045 + 0.55).b);
        vec3 shade = vec3(0.55, 0.5, 0.4), sand = vec3(0.74, 0.67, 0.52), light = vec3(0.86, 0.8, 0.65), warm = vec3(0.72, 0.58, 0.42);
        vec3 c = mix(shade, sand, smoothstep(0.2, 0.75, k));
        c = mix(c, light, sun * 0.7);
        c = mix(c, warm, smoothstep(0.45, 0.8, texture(uNoise, s * 0.11 + 0.8).g) * 0.35);
        // the gravel in it: a fine grain, a little lighter and darker
        c *= 1.0 + (texture(uNoise, w * 2.3).r - 0.5) * 0.1;
        // out to its edges it goes into the earth and the grass, which is laid over it
        vec3 earth = vec3(0.36, 0.38, 0.24);
        c = mix(earth, c, smoothstep(0.5, 0.8, edge));`;function Us(e,t,n,r){return Ws(e,t,n,r,.005,Hs,.5)}function Ws(t,[n,r,i,a],o,s,c,l,d=0,f=-1){let p=.25,h=Math.ceil((r-n)/p),g=Math.ceil((a-i)/p),_=new Uint8Array(h*g);for(let e=0;e<g;e++)for(let t=0;t<h;t++)_[e*h+t]=Math.round(255*Math.min(1,Math.max(0,o(n+(t+.5)*p,i+(e+.5)*p))));let v=new u(_,h,g,de,Ne);v.magFilter=v.minFilter=m,v.unpackAlignment=1,v.needsUpdate=!0;let y=new Ve(h*p,g*p);y.rotateX(-Math.PI/2),y.translate(n+h*p/2,c,i+g*p/2);let b=new F({glslVersion:ie,uniforms:{uNoise:{value:t},uMask:{value:v},uBox:{value:new le(n,i,h*p,g*p)},uGroup:{value:s},uFray:{value:d}},side:2,depthWrite:!1,vertexShader:`
      out vec3 vWorld;
      out float vDepth;
      void main() {
        vWorld = (modelMatrix * vec4(position, 1.0)).xyz;
        vec4 v = viewMatrix * vec4(vWorld, 1.0);
        vDepth = -v.z;
        gl_Position = projectionMatrix * v;
      }`,fragmentShader:`
      uniform sampler2D uNoise, uMask;
      uniform vec4 uBox;
      uniform float uGroup, uFray;
      in vec3 vWorld;
      in float vDepth;
      layout(location = 0) out vec4 outColor;
      layout(location = 1) out vec4 outGroup;
      void main() {
        // (where he stood is land, and his own water is painted from his canvas: none of it there)
        float edge = texture(uMask, (vWorld.xz - uBox.xy) / uBox.zw).r;
        vec2 w = vWorld.xz;
        // (a ragged edge: it frays where the mask runs out)
        if (edge < 0.5 - uFray * (texture(uNoise, w * 0.8).g - 0.5)) discard;
`+l+`
        outColor = vec4(c, 1.0);
        outGroup = vec4(uGroup, vDepth, 0.0, 0.0); // (of the water or the banks, at its distance: not the sky)
      }`}),x=new e(y,b);return x.renderOrder=f,x}var Gs=`
        vec2 s = w + (texture(uNoise, w * 0.03 + 0.2).rg - 0.5) * 1.5;
        float k = texture(uNoise, s * 0.06).r * 0.6 + texture(uNoise, s * 0.17 + 0.4).g * 0.4;
        vec3 c = mix(vec3(0.24, 0.28, 0.16), vec3(0.4, 0.44, 0.24), smoothstep(0.25, 0.75, k));
        c = mix(c, vec3(0.38, 0.3, 0.2), smoothstep(0.55, 0.85, texture(uNoise, s * 0.09 + 0.7).b) * 0.5);
        c *= 1.0 + (texture(uNoise, w * 2.1).r - 0.5) * 0.1;`;function Ks(e,t,n,r){return Ws(e,t,n,r,.003,Gs,.3,-5)}function qs(e,t,n,r){let i=new lt;return i.add(Ws(e,t,n.ground,r,.004,Gs,.3,-4)),i.add(Ws(e,t,n.lawn,r,.004,`
        vec2 s = w + (texture(uNoise, w * 0.035 + 0.6).rg - 0.5) * 1.2;
        float k = texture(uNoise, s * 0.08).r * 0.6 + texture(uNoise, s * 0.21 + 0.4).g * 0.4;
        float sun = smoothstep(0.4, 0.7, texture(uNoise, w * 0.04 + 0.15).b);
        vec3 c = mix(vec3(0.27, 0.37, 0.18), vec3(0.45, 0.55, 0.26), smoothstep(0.2, 0.8, k));
        c = mix(c, vec3(0.6, 0.65, 0.33), sun * 0.55);
        c *= 1.0 + (texture(uNoise, w * 2.7).g - 0.5) * 0.12;`,.4,-3)),i.add(Ws(e,t,n.earth,r,.004,`
        vec2 s = w + (texture(uNoise, w * 0.05 + 0.3).rg - 0.5) * 0.8;
        float k = texture(uNoise, s * 0.15).r * 0.6 + texture(uNoise, s * 0.4 + 0.4).g * 0.4;
        vec3 c = mix(vec3(0.2, 0.15, 0.13), vec3(0.36, 0.27, 0.2), smoothstep(0.2, 0.8, k));
        c = mix(c, vec3(0.26, 0.3, 0.17), smoothstep(0.6, 0.85, texture(uNoise, s * 0.11 + 0.8).g) * 0.6);
        c *= 1.0 + (texture(uNoise, w * 2.5).b - 0.5) * 0.12;`,.4,-2)),i.add(Ws(e,t,n.path,r,.004,Hs,.5,-1)),i}function Js(e){let t=document.createElement(`div`);t.className=`juxtapose`,t.innerHTML=`<img alt="The Japanese Footbridge, 1899: the museum's photograph" /><b></b><i></i><span class="l">1899 · the canvas</span><span class="r">painted here</span>`;let n=t.querySelector(`img`);n.src=Eo;let r=t.querySelector(`i`),i=t.querySelector(`b`),a=.5,o=!1;function s(){let t=innerWidth,n=innerHeight,r=Math.min(t,n*e),i=r/e;return{x:(t-r)/2,y:(n-i)/2,w:r,h:i}}function c(){let e=s();Object.assign(n.style,{left:`${e.x}px`,top:`${e.y}px`,width:`${e.w}px`,height:`${e.h}px`,clipPath:`inset(0 ${(1-a)*100}% 0 0)`}),Object.assign(i.style,{left:`${e.x}px`,top:`${e.y}px`,width:`${e.w}px`,height:`${e.h}px`}),Object.assign(r.style,{left:`${e.x+e.w*a}px`,top:`${e.y}px`,height:`${e.h}px`})}function l(e){if(!o)return;let t=s();a=Math.min(1,Math.max(0,(e.clientX-t.x)/t.w)),c()}return window.addEventListener(`pointermove`,l),window.addEventListener(`pointerdown`,l),window.addEventListener(`resize`,()=>o&&c()),document.body.append(t),{get on(){return o},toggle(e=!o){o=e,document.body.classList.toggle(`juxtaposed`,o),o&&c()}}}var Ys=`modulepreload`,Xs=function(e,t){return new URL(e,t).href},Zs={},Qs=function(e){return e.pathname.endsWith(`.css`)},$s=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},ec=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Xs(t,n);let r=s(t),i=Qs(r);return $s(Zs,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:Ys,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{t.addEventListener(`load`,e),t.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${r}`)))})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},tc=new URLSearchParams(location.search);tc.has(`clean`)&&document.body.classList.add(`clean`);var nc=tc.has(`garden`)||tc.has(`ref`),rc=document.querySelector(`#c`);function ic(){try{let e=document.createElement(`canvas`).getContext(`webgl2`);if(!e)return!1;let t=!!(e.getExtension(`EXT_color_buffer_float`)||e.getExtension(`EXT_color_buffer_half_float`));return e.getExtension(`WEBGL_lose_context`)?.loseContext(),t}catch{return!1}}var ac=tc.has(`dry`)||!ic(),X=new xi({canvas:rc,antialias:nc||ac,powerPreference:`high-performance`});X.autoClear=!1,X.info.autoReset=!1;var oc=new st(4936246),sc=new st().setHex(4936246,v),cc=e=>e?sc:oc,Z=new Qe(z.fov,1,.05,200);Z.rotation.order=`YXZ`;var lc=new I(...z.eye);async function uc(e){let t=new Image;t.src=e,await t.decode();let n=document.createElement(`canvas`);n.width=t.naturalWidth,n.height=t.naturalHeight;let r=n.getContext(`2d`,{willReadFrequently:!0});return r.drawImage(t,0,0),{w:n.width,h:n.height,px:r.getImageData(0,0,n.width,n.height).data}}ma(await uc(To));var{strokes:dc,kindOf:fc,mapDots:pc}=(()=>{let e=go(),t=null;if(tc.has(`debug`)){let n=Math.floor(e.count/8);t=new Float32Array(n*3);for(let r=0;r<n;r++){let n=r*8;t[r*3]=e.pos[n*3],t[r*3+1]=e.pos[n*3+2],t[r*3+2]=e.kind[n]}}return{strokes:Ro(e,lc),kindOf:P(e.groupKind),mapDots:t}})(),mc=new Ke;mc.add(dc.group),mc.add(Bs(dc.uniforms.uNoise.value)),mc.add(Vs(dc.uniforms.uNoise.value,co,Ka,Ci.water)),mc.add(Ks(dc.uniforms.uNoise.value,oo,ao,Ci.banks)),mc.add(Us(dc.uniforms.uNoise.value,Ja,qa,Ci.banks)),mc.add(qs(dc.uniforms.uNoise.value,so,{ground:eo,lawn:to,earth:no,path:ro},Ci.banks));var hc=dc.uniforms,gc=new Ee().load(Eo);gc.colorSpace=Pe,gc.anisotropy=X.capabilities.getMaxAnisotropy();var _c=Cs(gc,hc.uNoise.value),vc=ws(hc.uNoise.value,gc);nc||mc.add(vc);var yc=new Ke;yc.add(_c.group);var bc=nc?58:50,xc=nc?{x:lc.x,z:lc.z,yaw:0,pitch:A.degToRad(z.pitch)}:{x:.7,z:Qo.z+5.4,yaw:.13,pitch:-.04},Q={...xc},Sc=`29-debug-place`,Cc=null;if(tc.has(`debug`)&&!nc)try{Cc=JSON.parse(localStorage.getItem(Sc)??`null`)}catch{}var wc=tc.has(`at`)?tc.get(`at`).split(`,`).map(Number):Array.isArray(Cc)&&Cc.length===5&&Cc.every(Number.isFinite)?Cc:null;if(wc){let[e,t,n=0,r=0]=wc;Object.assign(Q,{x:e,z:t,yaw:n,pitch:r})}var Tc=new Set,Ec=Ds(),Dc={forward:0,right:0,up:0,sway:0,nod:0,roll:0},Oc=0,kc=tc.has(`debug`),Ac=kc?wc?.[4]??0:0;if(kc&&!nc){let e=()=>{try{localStorage.setItem(Sc,JSON.stringify([Q.x,Q.z,Q.yaw,Q.pitch,Ac].map(e=>+e.toFixed(3))))}catch{}};if(setInterval(e,500),addEventListener(`pagehide`,e),tc.has(`at`)){let e=new URL(location.href);e.searchParams.delete(`at`),history.replaceState(history.state,``,e.toString().replace(`debug=&`,`debug&`).replace(/debug=$/,`debug`))}}var jc=Number(tc.get(`year`)??0),Mc=Number(tc.get(`smudge`)??2),Nc=tc.has(`sweep`),Pc=tc.has(`wade`),Fc=nc?null:Js(z.aspect),Ic={...xc};function Lc(){Fc&&(Fc.on?Object.assign(Q,Ic):(Ic={...Q},Rc()),Jc.on=!1,Zl=0,Fc.toggle())}function Rc(){Q.x=lc.x,Q.z=lc.z,Q.yaw=0,Q.pitch=A.degToRad(z.pitch)}var zc=Yo/2-.14,Bc={room:Qo.z+.35,garden:Qo.z-.25},Vc=!nc&&!wc&&!kc,Hc=e=>Vc||Math.abs(e.x)<8&&e.z<Qo.z?Qo.z-e.z:1/0;function Uc(e){if(nc||kc)return;let t=Math.abs(Q.x-Qo.x);if(!Vc&&e.z<=Bc.garden&&Q.z>Bc.garden&&t<Yo/2+.2?t<zc?Vc=!0:Q.z=Bc.garden:!Vc&&t<Yo/2+.2&&e.z>=Qo.z+.1&&Q.z<Qo.z+.1&&(Q.z=Qo.z+.1),Vc&&Q.z<=Bc.garden&&e.z<=Bc.garden&&(Vc=!1),!Vc){if(Math.abs(Q.x)<Math.abs(e.x)&&(Yi(e.x,e.z)>0||Math.abs(e.x)>3.6)&&(Q.z=Ji(Q.x,Q.z)),!Xi(e.x,e.z)||Xi(Q.x,Q.z))return;Xi(Q.x,e.z)?Q.z=e.z:Xi(e.x,Q.z)?Q.x=e.x:Object.assign(Q,e);return}let n=Math.abs(Q.x)<zc;if(e.z>=Bc.room&&!n&&(Q.z=Math.max(Q.z,Bc.room)),e.z<=Bc.garden&&!n&&(Q.z=Math.min(Q.z,Bc.garden)),Q.z>Bc.garden&&Q.z<Bc.room&&(Q.x=A.clamp(Q.x,-zc,zc)),Q.z>=Bc.room){Q.x=A.clamp(Q.x,rs.min.x+.4,rs.max.x-.4),Q.z=Math.min(Q.z,rs.max.z-.4);let e=ds.hx+.3-Math.abs(Q.x-ds.x),t=ds.hz+.3-Math.abs(Q.z-ds.z);e>0&&t>0&&(e<t?Q.x+=Math.sign(Q.x-ds.x||1)*e:Q.z+=Math.sign(Q.z-ds.z||1)*t)}}function Wc(){let e=rc.clientWidth/rc.clientHeight;if(Fc?.on){let t=Math.tan(A.degToRad(z.fov/2));Z.fov=A.radToDeg(2*Math.atan(e>=z.aspect?t:t*z.aspect/e)),Z.aspect=e,Z.position.copy(lc),Z.rotation.set(A.degToRad(z.pitch),0,0),Z.updateProjectionMatrix(),Z.updateMatrixWorld();return}if(nc){let t=Math.tan(A.degToRad(z.fov/2)),n=A.radToDeg(2*Math.atan(e>=z.aspect?t:t*z.aspect/e)),r=A.smoothstep(Math.hypot(Q.x-lc.x,Q.z-lc.z),0,2.5);Z.fov=A.lerp(n,bc,r)}else Z.fov=bc;Z.aspect=e;let t=Dc;if(Z.position.set(Q.x+Math.cos(Q.yaw)*t.sway,lc.y+Oc+Ac+t.up,Q.z-Math.sin(Q.yaw)*t.sway),Z.rotation.set(A.clamp(Q.pitch-t.nod,-1.25,1.25),Q.yaw,-t.roll),$.active){let e=A.smootherstep($.step,0,1),t=Math.tan(A.degToRad(z.fov/2))*($.near*Math.tan(A.degToRad(bc/2)))/(Jo/2);Z.fov=A.lerp(A.radToDeg(2*Math.atan(t)),Z.fov,e),ol.copy(Z.quaternion),Z.quaternion.slerpQuaternions(al,ol,e),Z.position.lerpVectors(lc,Z.position,e)}Z.updateProjectionMatrix(),Z.updateMatrixWorld()}var Gc=.8,Kc=.12,qc=3,$={fade:0,open:0,timed:0,hold:1,enterAt:.7,step:0,active:!1,near:.7,daylight:0,out:!0,lastZ:0},Jc={on:!1,t:0,x0:0,z0:0,x1:0,z1:0,back:!1};function Yc(e){let t=Z.position,n=t.z-Qo.z,r=t.distanceTo(Qo),i=Math.tan(A.degToRad((nc?Z.fov:bc)/2)),a=Jo/(2*i),o=Yo/(2*i*Z.aspect),s=Math.min(a,o),c=Math.max(a,o),l=s/Gc<=c?s/Gc:Math.sqrt(a*o/Gc),u=Math.max(2.7,l+.2);$.fade=1-A.smoothstep(r,u,u+1.6);let d=Vc&&n>0,f=d&&r<s;if($.timed=A.clamp($.timed+(f?e:-e)/qc,0,1),$.enterAt=Math.max(.32,s*.95),!tl){$.fade=+!nl;let t=Q.z-Qo.z,r=Math.cos(Q.yaw)>.3&&Vc&&Math.abs(Q.x)<zc+.3,i=(Q.z-$.lastZ)/Math.max(e,.001);$.lastZ=Q.z,(!d||t>$.enterAt+.1)&&($.out=t>0),!Jc.on&&$.out&&r&&t<$.enterAt&&t>0&&i<-.05&&($.out=!1,Object.assign(Jc,{on:!0,t:0,x0:Q.x,z0:Q.z,x1:A.clamp(Q.x,-zc*.8,zc*.8),z1:Qo.z-rl,back:!1}),Zl=0);let a=Math.cos(Q.yaw)>.3&&Math.abs(Q.x)<zc+.3;if(!Jc.on&&!$.out&&a&&t<0&&t>-rl-.6&&i>.05){let e=Qo.z+$.enterAt+.05;Object.assign(Jc,{on:!0,t:0,x0:Q.x,z0:Q.z,x1:A.clamp(Q.x,-zc*.8,zc*.8),z1:e,back:!0}),$.near=Math.max(e-Qo.z,$.enterAt*.7),Zl=0}$.step=Jc.on?Jc.back?1-Jc.t:Jc.t:A.clamp(($.enterAt-t)/($.enterAt+rl),0,1),$.active=Jc.on||r&&$.step>0&&$.step<1,Jc.on||($.near=Math.max(t,$.enterAt*.7)),$.open=n>0?0:1,$.daylight=1-A.smoothstep(n,$.enterAt,$.enterAt+1),$.hold=1;return}let p=1-A.smoothstep(n,Kc,Pc?.32:$.enterAt);$.open=n>0?Math.max(A.smoothstep($.timed,0,1),p):1;let m=(1-$.timed)*qc,h=Math.max(0,n-Kc)/Math.max(m,.001);$.hold=Pc&&f&&m>0?A.clamp(h/Ec.topSpeed,.06,1):1}var Xc=Yo/2,Zc=Jo/2,Qc=new Qe;Qc.matrixAutoUpdate=!1;var $c=new l(512,Math.round(512/z.aspect),{samples:4});$c.texture.generateMipmaps=!1,_c.uniforms.uGarden.value=$c.texture;var el={r:new I(1,0,0),u:new I,n:new I,eye:new I,to:new I},tl=tc.has(`vantage`),nl=tc.has(`photo`),rl=.9,il=5,al=new nt().setFromEuler(new Ie(A.degToRad(z.pitch),0,0,`YXZ`)),ol=new nt;function sl(e,t){let n=(1-t)*A.degToRad(-z.pitch);el.n.set(0,Math.sin(n),Math.cos(n)),el.u.set(0,Math.cos(n),-Math.sin(n)),el.eye.lerpVectors(lc,e,t),el.to.lerpVectors(Zo,Qo,t).sub(el.eye);let r=-el.to.dot(el.n),i=Math.max(.05,r*.97),a=i/r,o=el.to.dot(el.r),s=el.to.dot(el.u);Qc.projectionMatrix.makePerspective((o-Xc)*a,(o+Xc)*a,(s+Zc)*a,(s-Zc)*a,i,200),Qc.projectionMatrixInverse.copy(Qc.projectionMatrix).invert(),Qc.matrix.makeBasis(el.r,el.u,el.n).setPosition(el.eye),Qc.matrixWorldNeedsUpdate=!0}var cl=new He;cl.setAttribute(`position`,new M(new Float32Array(12),3)),cl.setIndex([0,1,2,0,2,3]);var ll=new e(cl,new F({vertexShader:`void main() { gl_Position = projectionMatrix * (viewMatrix * vec4(position, 1.0)); }`,fragmentShader:`void main() { gl_FragColor = vec4(0.0); }`,colorWrite:!1,depthFunc:1,side:2}));ll.frustumCulled=!1;var ul=new Ke;ul.add(ll);var dl=new le,fl=new re,pl=new s;function ml(e,t){let n=Math.max(0,.12-Math.abs(t)),r=n>0?(Math.abs(t)+n)/Math.max(Math.abs(t),.001):1,i=cl.getAttribute(`position`);fl.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),X.getSize(pl);let a=1,o=-1,s=1,c=-1,l=!1;if([[-Xc,-Zc],[Xc,-Zc],[Xc,Zc],[-Xc,Zc]].forEach(([t,n],u)=>{i.setXYZ(u,e.x+(Qo.x+t-e.x)*r,e.y+(Qo.y+n-e.y)*r,e.z+(Qo.z-e.z)*r),dl.set(i.getX(u),i.getY(u),i.getZ(u),1).applyMatrix4(fl),dl.w<Z.near&&(l=!0),a=Math.min(a,dl.x/dl.w),o=Math.max(o,dl.x/dl.w),s=Math.min(s,dl.y/dl.w),c=Math.max(c,dl.y/dl.w)}),i.needsUpdate=!0,l)return null;let u=(e,t)=>A.clamp((e*.5+.5)*t,0,t),d=Math.floor(u(a,pl.x))-2,f=Math.floor(u(s,pl.y))-2;return{x:d,y:f,w:Math.ceil(u(o,pl.x))+2-d,h:Math.ceil(u(c,pl.y))+2-f}}var hl=Wo(X),gl=0;function _l(){let e=nc?0:A.smoothstep(Hc(Q),0,3),t=Ui(Q.x,Q.z)*e;hc.uIn.value=e,hc.uAhead.value=t+5/23,gl=A.clamp(jc+t,0,1);let n=Hc(Q)<=0,r=Gi(Q.x,Q.z),i=r===null?gl:A.clamp(jc+r,0,1);Tl?.update(i,n);let a=[`bank`,`water`,`willow`,`allee`,`house`][Math.round(As(i))];au?.years(gl),El?.update(n?`none`:r===null?Co(Q.x,Q.z).at:a)}var vl=tc.has(`lens`)?Number(tc.get(`lens`)):null,yl=.27,bl=.55,xl=2.5,Sl=()=>$.active?Math.sin(Math.PI*$.step)**2:0,Cl=()=>Math.max(vl??yl*Math.max(0,(gl-.3)/.7)**3,bl*Sl()),wl=[{at:[0,7.8],yaw:0,pitch:-.12},{at:[-3,2.3],yaw:Math.atan2(-4.8,.6),pitch:-.36},{at:[ja.x,ja.z],yaw:ja.yaw,pitch:ja.pitch},{at:wo(30),yaw:bo,pitch:0},{at:wo(78.6,.3),yaw:bo-.48,pitch:.3}],Tl=nc?null:js(e=>{let t=wl[e];[Q.x,Q.z]=t.at,Vc=!1,Q.yaw=t.yaw,Q.pitch=t.pitch,Zl=0}),El=nc?null:Ps();if(Tl&&El){document.body.append(Tl.el,El.el);let e=e=>{try{localStorage.setItem(`29-timeline`,e?`off`:`on`)}catch{}};try{localStorage.getItem(`29-timeline`)===`off`&&document.body.classList.add(`notimeline`)}catch{}window.addEventListener(`keydown`,t=>{t.code!==`KeyM`||t.repeat||e(document.body.classList.toggle(`notimeline`))})}var Dl=new s,Ol=Ls(X,{kindOf:fc,uKS:dc.uniforms.uKS}),kl=Ls(X,{kindOf:fc,uKS:dc.uniforms.uKS});hc.uLastView.value=Ol.last.view,hc.uLastProjection.value=Ol.last.projection,hc.uKindOf.value=fc;var Al=!1,jl=!1,Ml={on:!ac,from:.012,to:.064,amount:.67},Nl=new e(new Ve(2,2),new F({glslVersion:ie,uniforms:{uPhoto:{value:gc},uScale:{value:new s(1,1)},uAlpha:{value:0}},vertexShader:`out vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
      uniform sampler2D uPhoto; uniform vec2 uScale; uniform float uAlpha;
      in vec2 vUv;
      out vec4 outColor;
      void main() {
        vec2 uv = 0.5 + (vUv - 0.5) * uScale;
        outColor = vec4(pow(texture(uPhoto, clamp(uv, 0.0, 1.0)).rgb, vec3(1.0 / 2.2)), uAlpha);
      }`,transparent:!0,depthTest:!1,depthWrite:!1}));Nl.frustumCulled=!1;var Pl=new Ke().add(Nl),Fl=new je,Il={always:1,stepIn:1,scramble:.6};function Ll(){let e=$.step,t=Nl.material;hc.uStir.value=Il.always+($.active?Il.stepIn*Math.sin(Math.PI*e)**2:0),hc.uScramble.value=$.active?Il.scramble*A.smoothstep(e,0,.4)*(1-A.smoothstep(e,.4,1)):0;let n=Math.tan(A.degToRad(bc/2));t.uniforms.uScale.value.set($.near*n*Z.aspect/(Yo/2),$.near*n/(Jo/2)),t.uniforms.uAlpha.value=nl?1-A.smoothstep(e,0,.3):0}function Rl(e){X.setRenderTarget(e),X.render(Pl,Fl)}function zl(){Ll(),X.info.reset();let e=Cl(),t=!nc&&Ml.on&&Mc>0,n=e>.004?hl.frame(!t):null;if(hc.uReflect.value=+!!Al,t){Bl(Ol.target),jl&&(Al||Ol.forget(),Ol.keep(Z),hc.uLastColor.value=Ol.last.color,hc.uLastGroup.value=Ol.last.group);let e=1+xl*Sl();Ol.run(n,A.lerp(Ml.from,Ml.to,gl)*(Mc/1.2)*e,Math.min(1,Ml.amount*Math.min(1,Mc/1.2)*e),Z.fov)}else Bl(n);Al=t&&jl,$.active&&Rl(n),e>.004&&hl.see(e,Gl)}function Bl(e){if(dc.cull(Z.position),X.setRenderTarget(e),X.setScissorTest(!1),vc.visible=!Vc&&!$.active&&!Fc?.on,jl=!1,nc||Fc?.on){X.setClearColor(cc(e)),X.clear(),X.render(mc,Z);return}let t=Z.position,n=t.z-Qo.z;if($.active||!Vc&&n>-.5){X.setClearColor(cc(e)),X.clear(),X.render(mc,Z),jl=!$.active;return}let r=t.distanceTo(Qo),{fade:i,open:a}=$;if(_c.uniforms.uFade.value=i,_c.uniforms.uOpen.value=tl?a:$.daylight,_c.uniforms.uThrough.value=0,a<1){if(i>0){X.getDrawingBufferSize(Dl);let n=Dl.y*Jo/(2*r*Math.tan(A.degToRad(Z.fov/2))),i=Math.min(Dl.y,192*2**Math.ceil(Math.log2(Math.max(1,n/192))));i!==$c.height&&($c.setSize(Math.round(i*z.aspect),i),kl.setSize(Math.round(i*z.aspect),i)),sl(t,a);let o=Ml.on&&Mc>0;X.setRenderTarget(o?kl.target:$c),X.setClearColor(sc),X.clear();let s=hc.uReflect.value;hc.uReflect.value=0,X.render(mc,Qc),hc.uReflect.value=s,o&&kl.run($c,A.lerp(Ml.from,Ml.to,gl)*(Mc/1.2),Ml.amount*Math.min(1,Mc/1.2),z.fov),X.setRenderTarget(e)}_c.canvas.visible=!0,X.setClearColor(0),X.clear(),X.render(yc,Z);return}_c.canvas.visible=!1;let o=ml(t,n);X.setClearColor(cc(e)),n>0?(o&&!e&&((o.w<=0||o.h<=0)&&(o.w=o.h=0),X.setScissor(o.x,o.y,o.w,o.h),X.setScissorTest(!0)),X.clear(),(!o||e||o.w>0)&&X.render(mc,Z),X.setScissorTest(!1),X.clearDepth(),X.render(yc,Z)):(X.clear(),_c.uniforms.uThrough.value=1,_c.uniforms.uEye.value.copy(t),X.render(yc,Z),X.render(ul,Z),X.render(mc,Z),jl=!0)}var Vl=Math.min(window.devicePixelRatio,2),Hl=.5,Ul=tc.get(`ratio`),Wl=Ul===`auto`?null:Ul?Math.min(2,Number(Ul)):1,Gl=Wl??Math.min(Vl,1.5),Kl=Vl+.25,ql={ms:0,frames:0,calm:0};function Jl(e){if(Wl!==null||document.hidden||Xl<2||(ql.ms+=e*1e3,++ql.frames<40))return;let t=ql.ms/ql.frames;ql.ms=ql.frames=0,t>21&&Gl>Hl?(Kl=Gl,Gl=Math.max(Hl,Gl-.25),ql.calm=0,Yl()):t<17.5&&++ql.calm>6&&Gl+.25<Kl?(Gl+=.25,ql.calm=0,Yl()):ql.calm>60&&(Kl=Vl+.25)}function Yl(){X.setPixelRatio(Gl),X.setSize(rc.clientWidth,rc.clientHeight,!1),X.getDrawingBufferSize(Dl),hl.setSize(Dl.x,Dl.y),Ol.setSize(Dl.x,Dl.y,Math.round(rc.clientWidth*.75),Math.round(rc.clientHeight*.75)),Wc()}var Xl=0,Zl=0,Ql=0,$l=0;function eu(e){if(!Jc.on)return;Jc.t=Math.min(1,Jc.t+e/il);let t=Jc.t,n=A.smootherstep(t,0,1);Q.z=A.lerp(Jc.z0,Jc.z1,n),Q.x=A.lerp(Jc.x0,Jc.x1,n),$.lastZ=Q.z,!Jc.back&&Q.z<=Bc.garden&&(Vc=!1),Jc.back&&Q.z>Bc.garden&&(Vc=!0),t>=1&&(Jc.on=!1,Jc.back&&($.out=!0))}function tu(e){Xl+=e;let t=Fc?.on||Jc.on?0:1,n=t*((Tc.has(`KeyW`)||Tc.has(`ArrowUp`)?1:0)-(Tc.has(`KeyS`)||Tc.has(`ArrowDown`)?1:0)+$l),r=t*((Tc.has(`ArrowRight`)||!kc&&Tc.has(`KeyD`)?1:0)-(Tc.has(`ArrowLeft`)||!kc&&Tc.has(`KeyA`)?1:0)),i=kc?t*(+!!Tc.has(`KeyD`)-!!Tc.has(`KeyA`)):0,a=-r*A.lerp(1.5,1.05,gl);Ql+=(a-Ql)*Math.min(1,e*(a?7:10)),Math.abs(Ql)<.001&&!a&&(Ql=0),Q.yaw+=Ql*e;let o=Tc.has(`ShiftLeft`)||Tc.has(`ShiftRight`),s=Ec.step(e,A.clamp(n,-1,1),i,nc?0:gl,Zl,$.hold,o);if(Zl=s.wheel,Dc=kc?{...s.stride,up:0,sway:0,nod:0,roll:0}:s.stride,kc){let t=(Tc.has(`KeyE`)||Tc.has(`Space`)?1:0)-(Tc.has(`KeyQ`)||Tc.has(`KeyC`)?1:0);Ac=Math.max(.3-lc.y,Ac+t*e*4*(o?8:2.5));let n=4*(o?3+Ac/4:1),r=A.clamp(Q.pitch,-1.25,1.25),i=Dc.forward*n;Ac=Math.max(.3-lc.y,Ac+i*Math.sin(r)),Dc={...Dc,forward:i*Math.cos(r),right:Dc.right*n*1.8}}if(Dc.forward||Dc.right){let e={x:Q.x,z:Q.z};Q.x+=-Math.sin(Q.yaw)*Dc.forward+Math.cos(Q.yaw)*Dc.right,Q.z+=-Math.cos(Q.yaw)*Dc.forward-Math.sin(Q.yaw)*Dc.right,Uc(e)}Oc+=((nc?0:Yi(Q.x,Q.z))-Oc)*Math.min(1,e*9),Nc&&(jc=.5-.5*Math.cos(Xl*Math.PI*2/12)),hc.uTime.value=Xl,hc.uYear.value=jc,hc.uSmudge.value=Mc,nc||eu(e),Wc(),nc||(Yc(e),Wc()),au?.near(A.smoothstep(Hc(Q),-1.5,1.2)),au?.away(Wi(Q.x,Q.z)),_l(),zl()}var nu=performance.now(),ru=16;function iu(e){ru+=(e-nu-ru)*.05,Jl((e-nu)/1e3),tu(Math.min(.05,(e-nu)/1e3)),nu=e,requestAnimationFrame(iu)}window.addEventListener(`resize`,Yl),window.addEventListener(`keydown`,e=>{Tc.add(e.code),e.code===`KeyV`&&Rc(),e.code===`KeyJ`&&Lc(),e.code===`KeyC`&&!kc&&(nl=!nl),e.code===`Equal`&&(Gl=Wl=Wl===2?1:2,Yl()),e.code===`KeyP`&&au&&uu(su),e.code===`BracketRight`&&(jc=Math.min(1,jc+.05)),e.code===`BracketLeft`&&(jc=Math.max(0,jc-.05)),e.code===`Period`&&(Mc=Math.min(2,Mc+.1)),e.code===`Comma`&&(Mc=Math.max(0,Mc-.1)),(e.code.startsWith(`Arrow`)||e.code===`Space`)&&e.preventDefault()}),window.addEventListener(`keyup`,e=>Tc.delete(e.code));var au=nc?null:We(),ou=document.querySelector(`.snd`),su=tc.has(`quiet`);if(!su)try{su=localStorage.getItem(`portal-sound`)===`off`}catch{}var cu=`<path d="M2.5 6.2h2.3L8 3.4v9.2L4.8 9.8H2.5z" />`;function lu(){ou.classList.toggle(`off`,su),ou.setAttribute(`aria-pressed`,String(!su)),ou.innerHTML=`<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${cu}${su?`<path d="M10.6 6 14 9.4M14 6l-3.4 3.4" />`:`<path d="M10.4 5.6a3.4 3.4 0 0 1 0 4.8M12.3 3.8a6 6 0 0 1 0 8.4" />`}</svg>`}function uu(e){su=!e,au&&(e&&!au.on?au.play():!e&&au.on&&au.stop());try{localStorage.setItem(`portal-sound`,e?`on`:`off`)}catch{}lu()}au?(lu(),ou.addEventListener(`click`,()=>{ou.blur(),uu(su)})):document.body.classList.add(`nosound`);var du=e=>{if(e instanceof KeyboardEvent&&e.code===`KeyP`||e.target.closest?.(`.snd`))return fu();au&&!su&&!au.on&&au.play(),fu()};function fu(){window.removeEventListener(`keydown`,du),window.removeEventListener(`pointerdown`,du)}window.addEventListener(`keydown`,du),window.addEventListener(`pointerdown`,du),window.addEventListener(`blur`,()=>{Tc.clear(),$l=0}),rc.addEventListener(`wheel`,e=>{e.preventDefault(),Zl=A.clamp(Zl-e.deltaY*.004,-1.5,1.5)},{passive:!1}),matchMedia(`(pointer: coarse)`).matches&&document.body.classList.add(`touch`);var pu=null,mu=0,hu=()=>document.body.classList.add(`walked`);rc.addEventListener(`pointerdown`,e=>{if(!pu){pu={x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,id:e.pointerId,moved:!1};try{rc.setPointerCapture(e.pointerId)}catch{}clearTimeout(mu),e.pointerType!==`mouse`&&(mu=window.setTimeout(()=>{pu&&!pu.moved&&($l=pu.y0>innerHeight*.8?-1:1,hu())},260))}}),rc.addEventListener(`pointermove`,e=>{if(!pu||e.pointerId!==pu.id)return;!pu.moved&&Math.hypot(e.clientX-pu.x0,e.clientY-pu.y0)>8&&(pu.moved=!0);let t=A.degToRad(Z.fov)/rc.clientHeight;Q.yaw+=(e.clientX-pu.x)*t,Q.pitch=A.clamp(Q.pitch+(e.clientY-pu.y)*t,-1.2,1.2),pu.x=e.clientX,pu.y=e.clientY});var gu=e=>{pu&&e.pointerId!==pu.id||(clearTimeout(mu),pu=null,$l=0)};if(rc.addEventListener(`pointerup`,gu),rc.addEventListener(`pointercancel`,gu),window.addEventListener(`keydown`,e=>{/^(Key[WASD]|Arrow)/.test(e.code)&&hu()}),rc.addEventListener(`wheel`,hu,{passive:!0}),Yl(),requestAnimationFrame(iu),tc.has(`debug`)){let e=new l(1,1),t=new Uint8Array(4);ec(async()=>{let{debugPanel:e}=await import(`./debug-DdCmt_pz.js`);return{debugPanel:e}},__vite__mapDeps([0,1]),import.meta.url).then(({debugPanel:n})=>n({music:au,wet:Ml,smudge:Ol.uniforms,paint:{uSize:hc.uSize,uNear:hc.uNear,uSway:hc.uSway,uTrace:hc.uTrace,uLumpAmount:hc.uLumpAmount},stir:{uStirAmount:hc.uStirAmount,uStirSpeed:hc.uStirSpeed,uStirWave:hc.uStirWave,uStirCount:hc.uStirCount},wind:Il,get wetness(){return Mc},set wetness(e){Mc=e},get year(){return jc},set year(e){jc=e},get lens(){return vl},set lens(e){vl=e},info:()=>({ms:ru,ratio:Gl,strokes:dc.count}),kinds:hc,kindAt:(n,r)=>{let i=rc.getBoundingClientRect(),a=hc.uTrace.value,o=hc.uSolo.value;return hc.uTrace.value=5,hc.uSolo.value=-1,Z.setViewOffset(i.width,i.height,n-i.left,r-i.top,1,1),X.setRenderTarget(e),X.setClearColor(0,1),X.clear(),X.render(mc,Z),X.readRenderTargetPixels(e,0,0,1,1,t),Z.clearViewOffset(),X.setRenderTarget(null),hc.uTrace.value=a,hc.uSolo.value=o,t[1]===51&&t[2]===204?t[0]-1:-1},layout:()=>Yl(),map:{dots:pc,pose:()=>({x:Q.x,z:Q.z,yaw:Q.yaw,pitch:Q.pitch,rise:Ac}),go:(e,t)=>{Object.assign(Q,{x:e,z:t}),Vc=!1,Jc.on=!1,Zl=0}}}))}