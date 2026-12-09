(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`attached`,t=1e3,n=1001,r=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,O=1028,k=1029,A=1030,ee=1031,te=1033,j=33776,M=33777,N=33778,P=33779,ne=35840,re=35841,ie=35842,ae=35843,oe=36196,se=37492,ce=37496,F=37488,le=37489,ue=37490,de=37491,fe=37808,pe=37809,me=37810,he=37811,ge=37812,_e=37813,ve=37814,ye=37815,be=37816,xe=37817,Se=37818,Ce=37819,we=37820,Te=37821,Ee=36492,De=36494,Oe=36495,ke=36283,Ae=36284,je=36285,Me=36286,Ne=2300,I=2301,Pe=2302,Fe=2303,Ie=2400,L=2401,Le=2402,R=2500,z=3200,Re=`srgb`,ze=`srgb-linear`,Be=`linear`,Ve=`srgb`,He=7680,Ue=35044,We=2e3;function Ge(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ke(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function qe(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Je(){let e=qe(`canvas`);return e.style.display=`block`,e}var Ye={};function Xe(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ze(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=Ze(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=Ze(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Qe(...e){let t=e.join(` `);t in Ye||(Ye[t]=!0,B(...e))}function $e(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var et={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},tt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},nt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),rt=1234567,it=Math.PI/180,at=180/Math.PI;function ot(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(nt[e&255]+nt[e>>8&255]+nt[e>>16&255]+nt[e>>24&255]+`-`+nt[t&255]+nt[t>>8&255]+`-`+nt[t>>16&15|64]+nt[t>>24&255]+`-`+nt[n&63|128]+nt[n>>8&255]+`-`+nt[n>>16&255]+nt[n>>24&255]+nt[r&255]+nt[r>>8&255]+nt[r>>16&255]+nt[r>>24&255]).toLowerCase()}function H(e,t,n){return Math.max(t,Math.min(n,e))}function st(e,t){return(e%t+t)%t}function ct(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function lt(e,t,n){return e===t?0:(n-e)/(t-e)}function ut(e,t,n){return(1-n)*e+n*t}function dt(e,t,n,r){return ut(e,t,1-Math.exp(-n*r))}function ft(e,t=1){return t-Math.abs(st(e,t*2)-t)}function pt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function mt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function ht(e,t){return e+Math.floor(Math.random()*(t-e+1))}function gt(e,t){return e+Math.random()*(t-e)}function _t(e){return e*(.5-Math.random())}function vt(e){e!==void 0&&(rt=e);let t=rt+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function yt(e){return e*it}function bt(e){return e*at}function xt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function St(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Ct(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function wt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:B(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Tt(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Et(e,t){if(t.constructor===Float32Array)return e;let n=Tt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Dt(e,t){if(t.constructor===Float32Array)return e;let n=Tt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Ot={DEG2RAD:it,RAD2DEG:at,generateUUID:ot,clamp:H,euclideanModulo:st,mapLinear:ct,inverseLerp:lt,lerp:ut,damp:dt,pingpong:ft,smoothstep:pt,smootherstep:mt,randInt:ht,randFloat:gt,randFloatSpread:_t,seededRandom:vt,degToRad:yt,radToDeg:bt,isPowerOfTwo:xt,ceilPowerOfTwo:St,floorPowerOfTwo:Ct,setQuaternionFromProperEuler:wt,normalize:Dt,denormalize:Et},U=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(H(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return At.copy(this).projectOnVector(e),this.sub(At)}reflect(e){return this.sub(At.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},At=new W,jt=new kt,G=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Qe(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Mt.makeScale(e,t)),this}rotate(e){return Qe(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Mt.makeRotation(-e)),this}translate(e,t){return Qe(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Mt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Mt=new G,Nt=new G().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pt=new G().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ft(){let e={enabled:!0,workingColorSpace:ze,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Lt(e.r),e.g=Lt(e.g),e.b=Lt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Rt(e.r),e.g=Rt(e.g),e.b=Rt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Be:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ze]:{primaries:t,whitePoint:r,transfer:Be,toXYZ:Nt,fromXYZ:Pt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:t,whitePoint:r,transfer:Ve,toXYZ:Nt,fromXYZ:Pt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),e}var It=Ft();function Lt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Rt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var zt,Bt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{zt===void 0&&(zt=qe(`canvas`)),zt.width=e.width,zt.height=e.height;let t=zt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=zt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=qe(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Lt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Lt(t[e]/255)*255):t[e]=Lt(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Vt=0,Ht=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vt++}),this.uuid=ot(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Ut(r[t].image)):e.push(Ut(r[t]))}else e=Ut(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Ut(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Bt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var Wt=0,Gt=new W,Kt=class e extends tt{constructor(t=e.DEFAULT_IMAGE,r=e.DEFAULT_MAPPING,i=n,a=n,o=s,c=l,d=T,f=u,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wt++}),this.uuid=ot(),this.name=``,this.source=new Ht(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=c,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new G,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gt).x}get height(){return this.source.getSize(Gt).y}get depth(){return this.source.getSize(Gt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case t:e.x-=Math.floor(e.x);break;case n:e.x=e.x<0?0:1;break;case r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case t:e.y-=Math.floor(e.y);break;case n:e.y=e.y<0?0:1;break;case r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null,Kt.DEFAULT_MAPPING=300,Kt.DEFAULT_ANISOTROPY=1;var qt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this.w=H(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this.w=H(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jt=class extends tt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new qt(0,0,e,t),this.scissorTest=!1,this.viewport=new qt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Kt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Ht(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Yt=class extends Jt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Xt=class extends Kt{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Zt=class extends Kt{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},K=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Qt.setFromMatrixColumn(e,0).length(),i=1/Qt.setFromMatrixColumn(e,1).length(),a=1/Qt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(en,e,tn)}lookAt(e,t,n){let r=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),nn.crossVectors(n,an),nn.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),nn.crossVectors(n,an)),nn.normalize(),rn.crossVectors(an,nn),r[0]=nn.x,r[4]=rn.x,r[8]=an.x,r[1]=nn.y,r[5]=rn.y,r[9]=an.y,r[2]=nn.z,r[6]=rn.z,r[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],te=r[14],j=r[3],M=r[7],N=r[11],P=r[15];return i[0]=a*x+o*T+s*k+c*j,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*ee+c*N,i[12]=a*w+o*O+s*te+c*P,i[1]=l*x+u*T+d*k+f*j,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*ee+f*N,i[13]=l*w+u*O+d*te+f*P,i[2]=p*x+m*T+h*k+g*j,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*ee+g*N,i[14]=p*w+m*O+h*te+g*P,i[3]=_*x+v*T+y*k+b*j,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*ee+b*N,i[15]=_*w+v*O+y*te+b*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Qt.set(r[0],r[1],r[2]).length(),o=Qt.set(r[4],r[5],r[6]).length(),s=Qt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),$t.copy(this);let c=1/a,l=1/o,u=1/s;return $t.elements[0]*=c,$t.elements[1]*=c,$t.elements[2]*=c,$t.elements[4]*=l,$t.elements[5]*=l,$t.elements[6]*=l,$t.elements[8]*=u,$t.elements[9]*=u,$t.elements[10]*=u,t.setFromRotationMatrix($t),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=We,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=We,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Qt=new W,$t=new K,en=new W(0,0,0),tn=new W(1,1,1),nn=new W,rn=new W,an=new W,on=new K,sn=new kt,cn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(H(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-H(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(H(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-H(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(H(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-H(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return on.makeRotationFromQuaternion(e),this.setFromRotationMatrix(on,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sn.setFromEuler(this),this.setFromQuaternion(sn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER=`XYZ`;var ln=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},un=0,dn=new W,fn=new kt,pn=new K,mn=new W,hn=new W,gn=new W,_n=new kt,vn=new W(1,0,0),yn=new W(0,1,0),bn=new W(0,0,1),xn={type:`added`},Sn={type:`removed`},Cn={type:`childadded`,child:null},wn={type:`childremoved`,child:null},Tn=class e extends tt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:un++}),this.uuid=ot(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new cn,r=new kt,i=new W(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new K},normalMatrix:{value:new G}}),this.matrix=new K,this.matrixWorld=new K,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ln,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fn.setFromAxisAngle(e,t),this.quaternion.multiply(fn),this}rotateOnWorldAxis(e,t){return fn.setFromAxisAngle(e,t),this.quaternion.premultiply(fn),this}rotateX(e){return this.rotateOnAxis(vn,e)}rotateY(e){return this.rotateOnAxis(yn,e)}rotateZ(e){return this.rotateOnAxis(bn,e)}translateOnAxis(e,t){return dn.copy(e).applyQuaternion(this.quaternion),this.position.add(dn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vn,e)}translateY(e){return this.translateOnAxis(yn,e)}translateZ(e){return this.translateOnAxis(bn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mn.copy(e):mn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),hn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pn.lookAt(hn,mn,this.up):pn.lookAt(mn,hn,this.up),this.quaternion.setFromRotationMatrix(pn),r&&(pn.extractRotation(r.matrixWorld),fn.setFromRotationMatrix(pn),this.quaternion.premultiply(fn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(V(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xn),Cn.child=e,this.dispatchEvent(Cn),Cn.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sn),wn.child=e,this.dispatchEvent(wn),wn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pn.multiply(e.parent.matrixWorld)),e.applyMatrix4(pn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xn),Cn.child=e,this.dispatchEvent(Cn),Cn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hn,e,gn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hn,_n,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Tn.DEFAULT_UP=new W(0,1,0),Tn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var En=class extends Tn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Dn={type:`move`},On=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new En,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new En,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new En,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Dn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new En;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},kn={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},An={h:0,s:0,l:0},jn={h:0,s:0,l:0};function Mn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Re){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,It.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=It.workingColorSpace){return this.r=e,this.g=t,this.b=n,It.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=It.workingColorSpace){if(e=st(e,1),t=H(t,0,1),n=H(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Mn(i,r,e+1/3),this.g=Mn(i,r,e),this.b=Mn(i,r,e-1/3)}return It.colorSpaceToWorking(this,r),this}setStyle(e,t=Re){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Re){let n=kn[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Lt(e.r),this.g=Lt(e.g),this.b=Lt(e.b),this}copyLinearToSRGB(e){return this.r=Rt(e.r),this.g=Rt(e.g),this.b=Rt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Re){return It.workingToColorSpace(Nn.copy(this),e),Math.round(H(Nn.r*255,0,255))*65536+Math.round(H(Nn.g*255,0,255))*256+Math.round(H(Nn.b*255,0,255))}getHexString(e=Re){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=It.workingColorSpace){It.workingToColorSpace(Nn.copy(this),t);let n=Nn.r,r=Nn.g,i=Nn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=It.workingColorSpace){return It.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=Re){It.workingToColorSpace(Nn.copy(this),e);let t=Nn.r,n=Nn.g,r=Nn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(An),this.setHSL(An.h+e,An.s+t,An.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(An),e.getHSL(jn);let n=ut(An.h,jn.h,t),r=ut(An.s,jn.s,t),i=ut(An.l,jn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new q;q.NAMES=kn;var Pn=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new q(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},Fn=class extends Tn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},In=new W,Ln=new W,Rn=new W,zn=new W,Bn=new W,Vn=new W,Hn=new W,Un=new W,Wn=new W,Gn=new W,Kn=new qt,qn=new qt,Jn=new qt,Yn=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),In.subVectors(e,t),r.cross(In);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){In.subVectors(r,t),Ln.subVectors(n,t),Rn.subVectors(e,t);let a=In.dot(In),o=In.dot(Ln),s=In.dot(Rn),c=Ln.dot(Ln),l=Ln.dot(Rn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,zn)!==null&&zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,zn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,zn.x),s.addScaledVector(a,zn.y),s.addScaledVector(o,zn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Kn.setScalar(0),qn.setScalar(0),Jn.setScalar(0),Kn.fromBufferAttribute(e,t),qn.fromBufferAttribute(e,n),Jn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Kn,i.x),a.addScaledVector(qn,i.y),a.addScaledVector(Jn,i.z),a}static isFrontFacing(e,t,n,r){return In.subVectors(n,t),Ln.subVectors(e,t),In.cross(Ln).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return In.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),In.cross(Ln).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Bn.subVectors(r,n),Vn.subVectors(i,n),Un.subVectors(e,n);let s=Bn.dot(Un),c=Vn.dot(Un);if(s<=0&&c<=0)return t.copy(n);Wn.subVectors(e,r);let l=Bn.dot(Wn),u=Vn.dot(Wn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Bn,a);Gn.subVectors(e,i);let f=Bn.dot(Gn),p=Vn.dot(Gn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Vn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Hn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Hn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Bn,a).addScaledVector(Vn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xn=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Qn):Qn.fromBufferAttribute(r,t),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),$n.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),$n.copy(e.boundingBox)),$n.applyMatrix4(e.matrixWorld),this.union($n)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(or),sr.subVectors(this.max,or),er.subVectors(e.a,or),tr.subVectors(e.b,or),nr.subVectors(e.c,or),rr.subVectors(tr,er),ir.subVectors(nr,tr),ar.subVectors(er,nr);let t=[0,-rr.z,rr.y,0,-ir.z,ir.y,0,-ar.z,ar.y,rr.z,0,-rr.x,ir.z,0,-ir.x,ar.z,0,-ar.x,-rr.y,rr.x,0,-ir.y,ir.x,0,-ar.y,ar.x,0];return!ur(t,er,tr,nr,sr)||(t=[1,0,0,0,1,0,0,0,1],!ur(t,er,tr,nr,sr))?!1:(cr.crossVectors(rr,ir),t=[cr.x,cr.y,cr.z],ur(t,er,tr,nr,sr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zn=[new W,new W,new W,new W,new W,new W,new W,new W],Qn=new W,$n=new Xn,er=new W,tr=new W,nr=new W,rr=new W,ir=new W,ar=new W,or=new W,sr=new W,cr=new W,lr=new W;function ur(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){lr.fromArray(e,a);let o=i.x*Math.abs(lr.x)+i.y*Math.abs(lr.y)+i.z*Math.abs(lr.z),s=t.dot(lr),c=n.dot(lr),l=r.dot(lr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var dr=new W,fr=new U,pr=0,mr=class extends tt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ue,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:Tt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fr.fromBufferAttribute(this,t),fr.applyMatrix3(e),this.setXY(t,fr.x,fr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)dr.fromBufferAttribute(this,t),dr.applyMatrix3(e),this.setXYZ(t,dr.x,dr.y,dr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)dr.fromBufferAttribute(this,t),dr.applyMatrix4(e),this.setXYZ(t,dr.x,dr.y,dr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dr.fromBufferAttribute(this,t),dr.applyNormalMatrix(e),this.setXYZ(t,dr.x,dr.y,dr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dr.fromBufferAttribute(this,t),dr.transformDirection(e),this.setXYZ(t,dr.x,dr.y,dr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Et(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Dt(e,this.array):Math.round(e*t)}},hr=class extends mr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},gr=class extends mr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},_r=class extends mr{constructor(e,t,n){super(new Float32Array(e),t,n)}},vr=new Xn,yr=new W,br=new W,xr=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?vr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yr.subVectors(e,this.center);let t=yr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(yr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(br.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yr.copy(e.center).add(br)),this.expandByPoint(yr.copy(e.center).sub(br))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Sr=0,Cr=new K,wr=new Tn,Tr=new W,Er=new Xn,Dr=new Xn,Or=new W,kr=class e extends tt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sr++}),this.uuid=ot(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ge(e)?gr:hr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new G().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Cr.makeRotationFromQuaternion(e),this.applyMatrix4(Cr),this}rotateX(e){return Cr.makeRotationX(e),this.applyMatrix4(Cr),this}rotateY(e){return Cr.makeRotationY(e),this.applyMatrix4(Cr),this}rotateZ(e){return Cr.makeRotationZ(e),this.applyMatrix4(Cr),this}translate(e,t,n){return Cr.makeTranslation(e,t,n),this.applyMatrix4(Cr),this}scale(e,t,n){return Cr.makeScale(e,t,n),this.applyMatrix4(Cr),this}lookAt(e){return wr.lookAt(e),wr.updateMatrix(),this.applyMatrix4(wr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new _r(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Er.setFromBufferAttribute(n),this.morphTargetsRelative?(Or.addVectors(this.boundingBox.min,Er.min),this.boundingBox.expandByPoint(Or),Or.addVectors(this.boundingBox.max,Er.max),this.boundingBox.expandByPoint(Or)):(this.boundingBox.expandByPoint(Er.min),this.boundingBox.expandByPoint(Er.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(Er.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Dr.setFromBufferAttribute(n),this.morphTargetsRelative?(Or.addVectors(Er.min,Dr.min),Er.expandByPoint(Or),Or.addVectors(Er.max,Dr.max),Er.expandByPoint(Or)):(Er.expandByPoint(Dr.min),Er.expandByPoint(Dr.max))}Er.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Or.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Or));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Or.fromBufferAttribute(a,t),o&&(Tr.fromBufferAttribute(e,t),Or.add(Tr)),r=Math.max(r,n.distanceToSquared(Or))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new mr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let l=new W,u=new W,d=new W,f=new U,p=new U,m=new U,h=new W,g=new W;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new W,b=new W,x=new W,S=new W;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new mr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Or.fromBufferAttribute(e,t),Or.normalize(),e.setXYZ(t,Or.x,Or.y,Or.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new mr(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ar=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Ue,this.updateRanges=[],this.version=0,this.uuid=ot()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=jr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=jr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function jr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=ot()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Mr=new W,Nr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Tt(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Mr.fromBufferAttribute(this,t),Mr.applyMatrix4(e),this.setXYZ(t,Mr.x,Mr.y,Mr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mr.fromBufferAttribute(this,t),Mr.applyNormalMatrix(e),this.setXYZ(t,Mr.x,Mr.y,Mr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mr.fromBufferAttribute(this,t),Mr.transformDirection(e),this.setXYZ(t,Mr.x,Mr.y,Mr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Xe(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new mr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Xe(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Et(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Dt(e,this.data.array):Math.round(e*t)}},Pr=new W,Fr=new W,Ir=new G,Lr=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Pr.subVectors(n,t).cross(Fr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Pr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ir.getNormalMatrix(e),r=this.coplanarPoint(Pr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Rr=0,zr=class extends tt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rr++}),this.uuid=ot(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=He,this.stencilZFail=He,this.stencilZPass=He,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Lr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Br=new W,Vr=new W,Hr=new W,Ur=new W,Wr=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Br)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Br.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Br.copy(this.origin).addScaledVector(this.direction,t),Br.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Vr.copy(e).add(t).multiplyScalar(.5),Hr.copy(t).sub(e).normalize(),Ur.copy(this.origin).sub(Vr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Hr),o=Ur.dot(this.direction),s=-Ur.dot(Hr),c=Ur.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Vr).addScaledVector(Hr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Br.subVectors(e.center,this.origin);let n=Br.dot(this.direction),r=Br.dot(Br)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Br)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,te,j;if(y>=b&&y>=x?(w=s,D=u,A=p,j=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,te=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,te=_)):b>=x?(w=c,D=d,A=m,j=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,te=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,te=v)):(w=l,D=f,A=h,j=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,te=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,te=g)),w===0)return null;let M=S/w,N=C/w,P=1/w,ne=T-M*D,re=E-N*D,ie=O-M*A,ae=k-N*A,oe=ee-M*j,se=te-N*j,ce=oe*ae-se*ie,F=ne*se-re*oe,le=ie*re-ae*ne;if(r){if(ce<0||F<0||le<0)return null}else if((ce<0||F<0||le<0)&&(ce>0||F>0||le>0))return null;let ue=ce+F+le;if(ue===0)return null;let de=P*(ce*D+F*A+le*j);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gr=class extends zr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Kr=new K,qr=new Wr,Jr=new xr,Yr=new W,Xr=new W,Zr=new W,Qr=new W,$r=new W,ei=new W,ti=new W,ni=new W,J=class extends Tn{constructor(e=new kr,t=new Gr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ei.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&($r.fromBufferAttribute(s,e),a?ei.addScaledVector($r,r):ei.addScaledVector($r.sub(t),r))}t.add(ei)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere),Jr.applyMatrix4(i),qr.copy(e.ray).recast(e.near),Jr.containsPoint(qr.origin)===!1&&(qr.intersectSphere(Jr,Yr)===null||qr.origin.distanceToSquared(Yr)>(e.far-e.near)**2)||(Kr.copy(i).invert(),qr.copy(e.ray).applyMatrix4(Kr),(n.boundingBox===null||qr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,qr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=ii(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=ii(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=ii(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=ii(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ri(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;ni.copy(s),ni.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ni);return l<n.near||l>n.far?null:{distance:l,point:ni.clone(),object:e}}function ii(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Xr),e.getVertexPosition(c,Zr),e.getVertexPosition(l,Qr);let u=ri(e,t,n,r,Xr,Zr,Qr,ti);if(u){let e=new W;Yn.getBarycoord(ti,Xr,Zr,Qr,e),i&&(u.uv=Yn.getInterpolatedAttribute(i,s,c,l,e,new U)),a&&(u.uv1=Yn.getInterpolatedAttribute(a,s,c,l,e,new U)),o&&(u.normal=Yn.getInterpolatedAttribute(o,s,c,l,e,new W),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new W,materialIndex:0};Yn.getNormal(Xr,Zr,Qr,t.normal),u.face=t,u.barycoord=e}return u}var ai=new qt,oi=new qt,si=new qt,ci=new qt,li=new K,ui=new W,di=new xr,fi=new K,pi=new Wr,mi=class extends J{constructor(t,n){super(t,n),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=e,this.bindMatrix=new K,this.bindMatrixInverse=new K,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Xn),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ui),this.boundingBox.expandByPoint(ui)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new xr),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ui),this.boundingSphere.expandByPoint(ui)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),di.copy(this.boundingSphere),di.applyMatrix4(r),e.ray.intersectsSphere(di)!==!1&&(fi.copy(r).invert(),pi.copy(e.ray).applyMatrix4(fi),(this.boundingBox===null||pi.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,pi)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new qt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():B(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;oi.fromBufferAttribute(r.attributes.skinIndex,e),si.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(ai.copy(t),t.set(0,0,0,0)):(ai.set(t.x,t.y,t.z,1),t.set(0,0,0)),ai.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=si.getComponent(e);if(r!==0){let i=oi.getComponent(e);li.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(ci.copy(ai).applyMatrix4(li),r)}}return t.isVector4&&(t.w=ai.w),t.applyMatrix4(this.bindMatrixInverse)}},hi=class extends Tn{constructor(){super(),this.isBone=!0,this.type=`Bone`}},gi=class extends Kt{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_i=new K,vi=new K,yi=class e{constructor(e=[],t=[]){this.uuid=ot(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){B(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new K)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new K;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:vi;_i.multiplyMatrices(i,t[r]),_i.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new gi(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(B(`Skeleton: No bone found with UUID:`,r),i=new hi),this.bones.push(i),this.boneInverses.push(new K().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},bi=class extends mr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xi=new K,Si=new K,Ci=[],wi=new Xn,Ti=new K,Ei=new J,Di=new xr,Oi=class extends J{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Ti)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xi),wi.copy(e.boundingBox).applyMatrix4(xi),this.boundingBox.union(wi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xi),Di.copy(e.boundingSphere).applyMatrix4(xi),this.boundingSphere.union(Di)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ei.geometry=this.geometry,Ei.material=this.material,Ei.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Di.copy(this.boundingSphere),Di.applyMatrix4(n),e.ray.intersectsSphere(Di)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,xi),Si.multiplyMatrices(n,xi),Ei.matrixWorld=Si,Ei.raycast(e,Ci);for(let e=0,n=Ci.length;e<n;e++){let n=Ci[e];n.instanceId=i,n.object=this,t.push(n)}Ci.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new bi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new gi(new Float32Array(r*this.count),r,this.count,O,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ki=new xr,Ai=new U(.5,.5),ji=new W,Mi=class{constructor(e=new Lr,t=new Lr,n=new Lr,r=new Lr,i=new Lr,a=new Lr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=We,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(e){return ki.center.set(0,0,0),ki.radius=.7071067811865476+Ai.distanceTo(e.center),ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ji.x=r.normal.x>0?e.max.x:e.min.x,ji.y=r.normal.y>0?e.max.y:e.min.y,ji.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ji)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ni=new K,Pi=class e{constructor(){this.coordinateSystem=We,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Ni.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Mi),n[e].setFromProjectionMatrix(Ni,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Mi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Fi=class extends zr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new q(16777215),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ii=new W,Li=new W,Ri=new K,zi=new Wr,Bi=new xr,Vi=new W,Hi=new W,Ui=class extends Tn{constructor(e=new kr,t=new Fi){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Ii.fromBufferAttribute(t,e-1),Li.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Ii.distanceTo(Li);e.setAttribute(`lineDistance`,new _r(n,1))}else B(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bi.copy(n.boundingSphere),Bi.applyMatrix4(r),Bi.radius+=i,e.ray.intersectsSphere(Bi)===!1)return;Ri.copy(r).invert(),zi.copy(e.ray).applyMatrix4(Ri);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Wi(this,e,zi,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Wi(this,e,zi,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Wi(this,e,zi,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Wi(this,e,zi,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Wi(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Ii.fromBufferAttribute(s,i),Li.fromBufferAttribute(s,a),n.distanceSqToSegment(Ii,Li,Vi,Hi)>r)return;Vi.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Vi);if(!(c<t.near||c>t.far))return{distance:c,point:Hi.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Gi=new W,Ki=new W,qi=class extends Ui{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Gi.fromBufferAttribute(t,e),Ki.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Gi.distanceTo(Ki);e.setAttribute(`lineDistance`,new _r(n,1))}else B(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Ji=class extends Ui{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},Yi=class extends zr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new q(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xi=new K,Zi=new Wr,Qi=new xr,$i=new W,ea=class extends Tn{constructor(e=new kr,t=new Yi){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qi.copy(n.boundingSphere),Qi.applyMatrix4(r),Qi.radius+=i,e.ray.intersectsSphere(Qi)===!1)return;Xi.copy(r).invert(),Zi.copy(e.ray).applyMatrix4(Xi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);$i.fromBufferAttribute(l,n),ta($i,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)$i.fromBufferAttribute(l,a),ta($i,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ta(e,t,n,r,i,a,o){let s=Zi.distanceSqToPoint(e);if(s<n){let n=new W;Zi.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var na=class extends Kt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ra=class extends Kt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ia=class extends Kt{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ht(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},aa=class extends ia{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},oa=class extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Y=class e extends kr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new _r(c,3)),this.setAttribute(`normal`,new _r(l,3)),this.setAttribute(`uv`,new _r(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},sa=class e extends kr{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new W,g=new W;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new _r(o,3)),this.setAttribute(`normal`,new _r(s,3)),this.setAttribute(`uv`,new _r(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ca=class e extends kr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new W,l=new U;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new _r(a,3)),this.setAttribute(`normal`,new _r(o,3)),this.setAttribute(`uv`,new _r(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},la=class e extends kr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new _r(u,3)),this.setAttribute(`normal`,new _r(d,3)),this.setAttribute(`uv`,new _r(f,2));function _(){let a=new W,_=new W,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new U,m=new W,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ua=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){B(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new U:new W);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,r=[],i=[],a=[],o=new W,s=new K;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new W)}i[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(H(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(H(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},da=class extends ua{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new U){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fa=class extends da{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function pa(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ma=new W,ha=new W,ga=new pa,_a=new pa,va=new pa,ya=class extends ua{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new W){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(ha.subVectors(r[0],r[1]).add(r[0]),c=ha);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(ma.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=ma),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ga.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),_a.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),va.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(ga.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),_a.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),va.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(ga.calc(s),_a.calc(s),va.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ba(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function xa(e,t){let n=1-e;return n*n*t}function Sa(e,t){return 2*(1-e)*e*t}function Ca(e,t){return e*e*t}function wa(e,t,n,r){return xa(e,t)+Sa(e,n)+Ca(e,r)}function Ta(e,t){let n=1-e;return n*n*n*t}function Ea(e,t){let n=1-e;return 3*n*n*e*t}function Da(e,t){return 3*(1-e)*e*e*t}function Oa(e,t){return e*e*e*t}function ka(e,t,n,r,i){return Ta(e,t)+Ea(e,n)+Da(e,r)+Oa(e,i)}var Aa=class extends ua{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ka(e,r.x,i.x,a.x,o.x),ka(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ja=class extends ua{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ka(e,r.x,i.x,a.x,o.x),ka(e,r.y,i.y,a.y,o.y),ka(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ma=class extends ua{constructor(e=new U,t=new U){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Na=class extends ua{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends ua{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(wa(e,r.x,i.x,a.x),wa(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fa=class extends ua{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(wa(e,r.x,i.x,a.x),wa(e,r.y,i.y,a.y),wa(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ia=class extends ua{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new U){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(ba(o,s.x,c.x,l.x,u.x),ba(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this}},La=Object.freeze({__proto__:null,ArcCurve:fa,CatmullRomCurve3:ya,CubicBezierCurve:Aa,CubicBezierCurve3:ja,EllipseCurve:da,LineCurve:Ma,LineCurve3:Na,QuadraticBezierCurve:Pa,QuadraticBezierCurve3:Fa,SplineCurve:Ia}),Ra=class extends ua{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new La[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new La[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},za=class extends Ra{constructor(e){super(),this.type=`Path`,this.currentPoint=new U,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ma(this.currentPoint.clone(),new U(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Pa(this.currentPoint.clone(),new U(e,t),new U(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Aa(this.currentPoint.clone(),new U(e,t),new U(n,r),new U(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Ia([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new da(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ba=class extends za{constructor(e){super(e),this.uuid=ot(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new za().fromJSON(n))}return this}};function Va(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Ha(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Ya(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Wa(a,o,n,s,c,l,0),o}function Ha(e,t,n,r,i){let a;if(i===bo(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=_o(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=_o(i/r|0,e[i],e[i+1],a);return a&&co(a,a.next)&&(vo(a),a=a.next),a}function Ua(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(co(n,n.next)||so(n.prev,n,n.next)===0)){if(vo(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Wa(e,t,n,r,i,a,o){if(!e)return;!o&&a&&eo(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Ka(e,r,i,a):Ga(e))t.push(c.i,e.i,l.i),vo(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=qa(Ua(e),t),Wa(e,t,n,r,i,a,2)):o===2&&Ja(e,t,n,r,i,a):Wa(Ua(e),t,n,r,i,a,1);break}}}function Ga(e){let t=e.prev,n=e,r=e.next;if(so(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&ao(i,s,a,c,o,l,m.x,m.y)&&so(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ka(e,t,n,r){let i=e.prev,a=e,o=e.next;if(so(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=no(p,m,t,n,r),v=no(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&ao(s,u,c,d,l,f,y.x,y.y)&&so(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&ao(s,u,c,d,l,f,b.x,b.y)&&so(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&ao(s,u,c,d,l,f,y.x,y.y)&&so(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&ao(s,u,c,d,l,f,b.x,b.y)&&so(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function qa(e,t){let n=e;do{let r=n.prev,i=n.next.next;!co(r,i)&&lo(r,n,n.next,i)&&mo(r,i)&&mo(i,r)&&(t.push(r.i,n.i,i.i),vo(n),vo(n.next),n=e=i),n=n.next}while(n!==e);return Ua(n)}function Ja(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&oo(o,e)){let s=go(o,e);o=Ua(o,o.next),s=Ua(s,s.next),Wa(o,t,n,r,i,a,0),Wa(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Ya(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Ha(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(ro(o))}i.sort(Xa);for(let e=0;e<i.length;e++)n=Za(i[e],n);return n}function Xa(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Za(e,t){let n=Qa(e,t);if(!n)return t;let r=go(n,e);return Ua(r,r.next),Ua(n,n.next)}function Qa(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(co(e,n))return n;do{if(co(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&io(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);mo(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&$a(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function $a(e,t){return so(e.prev,e,t.prev)<0&&so(t.next,e,e.next)<0}function eo(e,t,n,r){let i=e;do i.z===0&&(i.z=no(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,to(i)}function to(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function no(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function ro(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function io(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function ao(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&io(e,t,n,r,i,a,o,s)}function oo(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!po(e,t)&&(mo(e,t)&&mo(t,e)&&ho(e,t)&&(so(e.prev,e,t.prev)||so(e,t.prev,t))||co(e,t)&&so(e.prev,e,e.next)>0&&so(t.prev,t,t.next)>0)}function so(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function co(e,t){return e.x===t.x&&e.y===t.y}function lo(e,t,n,r){let i=fo(so(e,t,n)),a=fo(so(e,t,r)),o=fo(so(n,r,e)),s=fo(so(n,r,t));return!!(i!==a&&o!==s||i===0&&uo(e,n,t)||a===0&&uo(e,r,t)||o===0&&uo(n,e,r)||s===0&&uo(n,t,r))}function uo(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function fo(e){return e>0?1:e<0?-1:0}function po(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&lo(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function mo(e,t){return so(e.prev,e,e.next)<0?so(e,t,e.next)>=0&&so(e,e.prev,t)>=0:so(e,t,e.prev)<0||so(e,e.next,t)<0}function ho(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function go(e,t){let n=yo(e.i,e.x,e.y),r=yo(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function _o(e,t,n,r){let i=yo(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function vo(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function yo(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bo(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var xo=class{static triangulate(e,t,n=2){return Va(e,t,n)}},So=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Co(e),wo(n,e);let a=e.length;t.forEach(Co);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,wo(n,t[e]);let o=xo.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Co(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function wo(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var To=class e extends kr{constructor(e=new Ba([new U(.5,.5),new U(-.5,.5),new U(-.5,-.5),new U(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++){let n=e[t];a(n)}this.setAttribute(`position`,new _r(r,3)),this.setAttribute(`uv`,new _r(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?Eo:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new W,b=new W,x=new W}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!So.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];So.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||V(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new U(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new U(r/a,i/a)}let ee=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ee[e]=A(D[e],D[n],D[r]);let te=[],j,M=ee.concat();for(let e=0,t=E;e<t;e++){let t=w[e];j=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),j[e]=A(t[e],t[r],t[i]);te.push(j),M=M.concat(j)}let N;if(p===0)N=So.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],ee[t],a);oe(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];j=te[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],j[e],a);oe(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}N=So.triangulateShape(e,t)}let P=N.length,ne=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],M[e],ne):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),oe(x.x,x.y,x.z)):oe(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],M[t],ne):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),oe(x.x,x.y,x.z)):oe(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],ee[e],r);oe(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];j=te[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],j[e],r);_?oe(i.x,i.y+g[s-1].y,g[s-1].x+n):oe(i.x,i.y,c+n)}}}re(),ie();function re(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<P;e++){let n=N[e];se(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<P;e++){let n=N[e];se(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<P;e++){let t=N[e];se(t[2],t[1],t[0])}for(let e=0;e<P;e++){let t=N[e];se(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function ie(){let e=r.length/3,t=0;ae(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ae(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function ae(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ce(t+r+n,t+i+n,t+i+a,t+r+a)}}}function oe(e,t,n){a.push(e),a.push(t),a.push(n)}function se(e,t,i){F(e),F(t),F(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);le(o[0]),le(o[1]),le(o[2])}function ce(e,t,i,a){F(e),F(t),F(a),F(t),F(i),F(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);le(s[0]),le(s[1]),le(s[3]),le(s[1]),le(s[2]),le(s[3])}function F(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function le(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Do(t,n,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new La[i.type]().fromJSON(i)),new e(r,t.options)}},Eo={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new U(a,o),new U(s,c),new U(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new U(o,1-c),new U(l,1-d),new U(f,1-m),new U(h,1-_)]:[new U(s,1-c),new U(u,1-d),new U(p,1-m),new U(g,1-_)]}};function Do(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var Oo=class e extends kr{constructor(e=[new U(0,-.5),new U(.5,0),new U(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=H(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new W,d=new U,f=new W,p=new W,m=new W,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new _r(a,3)),this.setAttribute(`uv`,new _r(o,2)),this.setAttribute(`normal`,new _r(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},ko=class e extends kr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new _r(p,3)),this.setAttribute(`normal`,new _r(m,3)),this.setAttribute(`uv`,new _r(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Ao=class e extends kr{constructor(e=new Ba([new U(0,.5),new U(-.5,-.5),new U(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new _r(r,3)),this.setAttribute(`normal`,new _r(i,3)),this.setAttribute(`uv`,new _r(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;So.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];So.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=So.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return jo(t,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function jo(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var Mo=class e extends kr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new W,d=new W,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new _r(p,3)),this.setAttribute(`normal`,new _r(m,3)),this.setAttribute(`uv`,new _r(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},No=class e extends kr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new W,f=new W,p=new W;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new _r(c,3)),this.setAttribute(`normal`,new _r(l,3)),this.setAttribute(`uv`,new _r(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Po=class e extends kr{constructor(e=new Fa(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new W,s=new W,c=new U,l=new W,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new _r(u,3)),this.setAttribute(`normal`,new _r(d,3)),this.setAttribute(`uv`,new _r(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new La[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Fo(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Lo(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Lo(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Io(e){let t={};for(let n=0;n<e.length;n++){let r=Fo(e[n]);for(let e in r)t[e]=r[e]}return t}function Lo(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ro(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function zo(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:It.workingColorSpace}var Bo={clone:Fo,merge:Io},Vo=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ho=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Uo=class extends zr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vo,this.fragmentShader=Ho,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fo(e.uniforms),this.uniformsGroups=Ro(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new qt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new K().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Wo=class extends Uo{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},X=class extends zr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new q(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Go=class extends X{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new U(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return H(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new q(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new q(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new q(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Qe(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Qe(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Ko=class extends zr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=z,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},qo=class extends zr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Jo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Yo(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function Xo(e){function t(t,n){return e[t]-e[n]}let n=e.length,r=Array(n);for(let e=0;e!==n;++e)r[e]=e;return r.sort(t),r}function Zo(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function Qo(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do o=a[r],o!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do o=a[r],o!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do o=a[r],o!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var $o=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},es=class extends $o{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ie,endingEnd:Ie}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case L:i=e,o=2*t-n;break;case Le:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case L:a=e,s=2*n-t;break;case Le:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ts=class extends $o{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ns=class extends $o{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},rs=class extends $o{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=os(n,t,g,y,r);i[p]=is(x,o,_,b,m)}return i}};function is(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function as(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function os(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=is(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=as(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ss=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Jo(t,this.TimeBufferType),this.values=Jo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Jo(e.times,Array),values:Jo(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Yo(e.settings)&&(n.settings={inTangents:Jo(e.settings.inTangents,Array),outTangents:Jo(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ns(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ts(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new es(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new rs(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ne:t=this.InterpolantFactoryMethodDiscrete;break;case I:t=this.InterpolantFactoryMethodLinear;break;case Pe:t=this.InterpolantFactoryMethodSmooth;break;case Fe:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ne;case this.InterpolantFactoryMethodLinear:return I;case this.InterpolantFactoryMethodSmooth:return Pe;case this.InterpolantFactoryMethodBezier:return Fe}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Yo(this.settings)&&(cs(this.settings.inTangents,e),cs(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Yo(this.settings)&&(ls(this.settings.inTangents,e),ls(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ke(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Pe,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Yo(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function cs(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ls(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ss.prototype.ValueTypeName=``,ss.prototype.TimeBufferType=Float32Array,ss.prototype.ValueBufferType=Float32Array,ss.prototype.DefaultInterpolation=I;var us=class extends ss{constructor(e,t,n){super(e,t,n)}};us.prototype.ValueTypeName=`bool`,us.prototype.ValueBufferType=Array,us.prototype.DefaultInterpolation=Ne,us.prototype.InterpolantFactoryMethodLinear=void 0,us.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends ss{constructor(e,t,n,r){super(e,t,n,r)}};ds.prototype.ValueTypeName=`color`;var fs=class extends ss{constructor(e,t,n,r){super(e,t,n,r)}};fs.prototype.ValueTypeName=`number`;var ps=class extends $o{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)kt.slerpFlat(i,0,a,c-o,a,c,s);return i}},ms=class extends ss{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ps(this.times,this.values,this.getValueSize(),e)}};ms.prototype.ValueTypeName=`quaternion`,ms.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends ss{constructor(e,t,n){super(e,t,n)}};hs.prototype.ValueTypeName=`string`,hs.prototype.ValueBufferType=Array,hs.prototype.DefaultInterpolation=Ne,hs.prototype.InterpolantFactoryMethodLinear=void 0,hs.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends ss{constructor(e,t,n,r){super(e,t,n,r)}};gs.prototype.ValueTypeName=`vector`;var _s=class{constructor(e=``,t=-1,n=[],r=R){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=ot(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(ys(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(ss.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=Xo(o);o=Zo(o,1,c),s=Zo(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new fs(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function vs(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return fs;case`vector`:case`vector2`:case`vector3`:case`vector4`:return gs;case`color`:return ds;case`quaternion`:return ms;case`bool`:case`boolean`:return us;case`string`:return hs}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function ys(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=vs(e.type);if(e.times===void 0){let t=[],n=[];Qo(e.keys,t,n,`value`),e.times=t,e.values=n}let n;return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),Yo(e.settings)&&(n.settings={inTangents:Jo(e.settings.inTangents,Float32Array),outTangents:Jo(e.settings.outTangents,Float32Array)}),n}var bs={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(xs(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!xs(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function xs(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var Ss=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},Cs=class{constructor(e){this.manager=e===void 0?Ss:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Cs.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var ws={},Ts=class extends Error{constructor(e,t){super(e),this.response=t}},Es=class extends Cs{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=bs.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(ws[e]!==void 0){ws[e].push({onLoad:t,onProgress:n,onError:r});return}ws[e]=[],ws[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&B(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=ws[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new Ts(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{bs.add(`file:${e}`,t);let n=ws[e];delete ws[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=ws[e];if(n===void 0)throw this.manager.itemError(e),t;delete ws[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Ds=new WeakMap,Os=class extends Cs{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=bs.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Ds.get(a);e===void 0&&(e=[],Ds.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=qe(`img`);function s(){l(),t&&t(this);let n=Ds.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Ds.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),bs.remove(`image:${e}`);let n=Ds.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Ds.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),bs.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},ks=class extends Cs{constructor(e){super(e)}load(e,t,n,r){let i=new Kt,a=new Os(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},As=class extends Tn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},js=class extends As{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ms=new K,Ns=new W,Ps=new W,Fs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new K,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mi,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ns.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ns),Ps.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ps),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Ms.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ms,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ms)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Is=new W,Ls=new kt,Rs=new W,zs=class extends Tn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new K,this.projectionMatrix=new K,this.projectionMatrixInverse=new K,this.coordinateSystem=We,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Is,Ls,Rs),Rs.x===1&&Rs.y===1&&Rs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Is,Ls,Rs.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Is,Ls,Rs),Rs.x===1&&Rs.y===1&&Rs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Is,Ls,Rs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Bs=new W,Vs=new U,Hs=new U,Us=class extends zs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=at*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(it*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return at*2*Math.atan(Math.tan(it*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z),Bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z)}getViewSize(e,t){return this.getViewBounds(e,Vs,Hs),t.subVectors(Hs,Vs)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(it*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ws=class extends Fs{constructor(){super(new Us(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=at*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Gs=class extends As{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.target=new Tn,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new Ws}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Ks=class extends Fs{constructor(){super(new Us(90,1,.5,500)),this.isPointLightShadow=!0}},qs=class extends As{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Ks}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Js=class extends zs{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ys=class extends Fs{constructor(){super(new Js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xs=class extends As{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.target=new Tn,this.shadow=new Ys}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Zs=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Qs=new WeakMap,$s=class extends Cs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&B(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&B(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=bs.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{Qs.has(a)===!0?(r&&r(Qs.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return bs.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),Qs.set(s,t),bs.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});bs.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ec=-90,tc=1,nc=class extends Tn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Us(ec,tc,e,t);r.layers=this.layers,this.add(r);let i=new Us(ec,tc,e,t);i.layers=this.layers,this.add(i);let a=new Us(ec,tc,e,t);a.layers=this.layers,this.add(a);let o=new Us(ec,tc,e,t);o.layers=this.layers,this.add(o);let s=new Us(ec,tc,e,t);s.layers=this.layers,this.add(s);let c=new Us(ec,tc,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},rc=class extends Us{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ic=`\\[\\]\\.:\\/`,ac=RegExp(`[\\[\\]\\.:\\/]`,`g`),oc=`[^\\[\\]\\.:\\/]`,sc=`[^`+ic.replace(`\\.`,``)+`]`,cc=`((?:WC+[\\/:])*)`.replace(`WC`,oc),lc=`(WCOD+)?`.replace(`WCOD`,sc),uc=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,oc),dc=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,oc),fc=RegExp(`^`+cc+lc+uc+dc+`$`),pc=[`material`,`materials`,`bones`,`map`],mc=class{constructor(e,t,n){let r=n||hc.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},hc=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ac,``)}static parseTrackName(e){let t=fc.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);pc.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;V(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};hc.Composite=mc,hc.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},hc.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},hc.prototype.GetterByBindingType=[hc.prototype._getValue_direct,hc.prototype._getValue_array,hc.prototype._getValue_arrayElement,hc.prototype._getValue_toArray],hc.prototype.SetterByBindingTypeAndVersioning=[[hc.prototype._setValue_direct,hc.prototype._setValue_direct_setNeedsUpdate,hc.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[hc.prototype._setValue_array,hc.prototype._setValue_array_setNeedsUpdate,hc.prototype._setValue_array_setMatrixWorldNeedsUpdate],[hc.prototype._setValue_arrayElement,hc.prototype._setValue_arrayElement_setNeedsUpdate,hc.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[hc.prototype._setValue_fromArray,hc.prototype._setValue_fromArray_setNeedsUpdate,hc.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gc=new K,_c=class{constructor(e,t,n=0,r=1/0){this.ray=new Wr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ln,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):V(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return gc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gc),this}intersectObject(e,t=!0,n=[]){return yc(e,this,n,t),n.sort(vc),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)yc(e[r],this,n,t);return n.sort(vc),n}};function vc(e,t){return e.distance-t.distance}function yc(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)yc(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function bc(e,t,n,r){let i=xc(r);switch(n){case C:return e*t;case O:return e*t/i.components*i.byteLength;case k:return e*t/i.components*i.byteLength;case A:return e*t*2/i.components*i.byteLength;case ee:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:return e*t*4/i.components*i.byteLength;case te:return e*t*4/i.components*i.byteLength;case j:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case N:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case re:case ae:return Math.max(e,16)*Math.max(t,8)/4;case ne:case ie:return Math.max(e,8)*Math.max(t,8)/2;case oe:case se:case F:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ee:case De:case Oe:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ke:case Ae:return Math.ceil(e/4)*Math.ceil(t/4)*8;case je:case Me:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function xc(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Sc(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Cc(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var wc={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Z={common:{diffuse:{value:new q(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new G}},envmap:{envMap:{value:null},envMapRotation:{value:new G},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new G}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new G}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new G},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new G},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new G},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new G}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new G}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new G}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new q(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0},uvTransform:{value:new G}},sprite:{diffuse:{value:new q(16777215)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}}},Tc={basic:{uniforms:Io([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:wc.meshbasic_vert,fragmentShader:wc.meshbasic_frag},lambert:{uniforms:Io([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:wc.meshlambert_vert,fragmentShader:wc.meshlambert_frag},phong:{uniforms:Io([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:wc.meshphong_vert,fragmentShader:wc.meshphong_frag},standard:{uniforms:Io([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wc.meshphysical_vert,fragmentShader:wc.meshphysical_frag},toon:{uniforms:Io([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new q(0)}}]),vertexShader:wc.meshtoon_vert,fragmentShader:wc.meshtoon_frag},matcap:{uniforms:Io([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:wc.meshmatcap_vert,fragmentShader:wc.meshmatcap_frag},points:{uniforms:Io([Z.points,Z.fog]),vertexShader:wc.points_vert,fragmentShader:wc.points_frag},dashed:{uniforms:Io([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wc.linedashed_vert,fragmentShader:wc.linedashed_frag},depth:{uniforms:Io([Z.common,Z.displacementmap]),vertexShader:wc.depth_vert,fragmentShader:wc.depth_frag},normal:{uniforms:Io([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:wc.meshnormal_vert,fragmentShader:wc.meshnormal_frag},sprite:{uniforms:Io([Z.sprite,Z.fog]),vertexShader:wc.sprite_vert,fragmentShader:wc.sprite_frag},background:{uniforms:{uvTransform:{value:new G},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wc.background_vert,fragmentShader:wc.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new G}},vertexShader:wc.backgroundCube_vert,fragmentShader:wc.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wc.cube_vert,fragmentShader:wc.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wc.equirect_vert,fragmentShader:wc.equirect_frag},distance:{uniforms:Io([Z.common,Z.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wc.distance_vert,fragmentShader:wc.distance_frag},shadow:{uniforms:Io([Z.lights,Z.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:wc.shadow_vert,fragmentShader:wc.shadow_frag}};Tc.physical={uniforms:Io([Tc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new G},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new G},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new G},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new G},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new G},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new G},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new G},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new G},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new G},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new G},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new G},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new G},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new G}}]),vertexShader:wc.meshphysical_vert,fragmentShader:wc.meshphysical_frag};var Ec={r:0,b:0,g:0},Dc=new K,Oc=new G;Oc.set(-1,0,0,0,1,0,0,0,1);function kc(e,t,n,r,i,a){let o=new q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new J(new Y(1,1,1),new Uo({name:`BackgroundCubeMaterial`,uniforms:Fo(Tc.backgroundCube.uniforms),vertexShader:Tc.backgroundCube.vertexShader,fragmentShader:Tc.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Dc.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Oc),l.material.toneMapped=It.getTransfer(i.colorSpace)!==Ve,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new J(new ko(2,2),new Uo({name:`BackgroundMaterial`,uniforms:Fo(Tc.background.uniforms),vertexShader:Tc.background.vertexShader,fragmentShader:Tc.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=It.getTransfer(i.colorSpace)!==Ve,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Ec,zo(e)),n.buffers.color.setClear(Ec.r,Ec.g,Ec.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Ac(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function jc(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Mc(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(B(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Nc(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Lr,s=new G,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Pc=class extends Yt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new na(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Y(5,5,5),i=new Uo({name:`CubemapFromEquirect`,uniforms:Fo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new J(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new nc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Fc=256,Ic=3,Lc=20,Rc=256,zc=16,Bc=3,Vc=new W,Hc=new q,Uc=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new nc(1,10,null),this._boxMesh=new J(new Y(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Vc}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Hc));let h=new nc(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Fc,Ct(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Fc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Wc(e,!1,!1),n=Math.log2(e)-Ic;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Wc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Kc(),this._integrationMaterial=qc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/zc);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Bc)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Rc*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Jc());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Wc(e,t,n){return new Pc(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:ze,depthBuffer:n})}function Gc(e,t,n){return new Uo({name:e,uniforms:t,vertexShader:wc.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Kc(){return Gc(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Rc}u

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
	`)}function qc(){return Gc(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zc}},`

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
	`)}function Jc(){return Gc(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Lc}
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
	`)}function Yc(){return Gc(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Xc(){return Gc(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Zc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new Pc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Uc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Uc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Qc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Qe(`WebGLRenderer: `+e+` extension not supported.`),t}}}function $c(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?gr:hr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function el(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function tl(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function nl(e,t,n){let r=new WeakMap,i=new qt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new Xt(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new U(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function rl(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var il={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function al(e,t,n,r,i,a){let o=new Yt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new kr;u.setAttribute(`position`,new _r([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new _r([0,2,0,0,2,0],2));let d=new Wo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new J(u,d),p=new Js(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new Yt(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new Yt(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ia(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,g=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},It.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=il[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var ol=new Kt,sl=new ia(1,1),cl=new aa(1),ll=new Xt,ul=new Zt,dl=new na,fl=[],pl=[],ml=new Float32Array(16),hl=new Float32Array(9),gl=new Float32Array(4);function _l(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=fl[i];if(a===void 0&&(a=new Float32Array(i),fl[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function vl(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function yl(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function bl(e,t){let n=pl[t];n===void 0&&(n=new Int32Array(t),pl[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function xl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Sl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vl(n,t))return;e.uniform2fv(this.addr,t),yl(n,t)}}function Cl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(vl(n,t))return;e.uniform3fv(this.addr,t),yl(n,t)}}function wl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vl(n,t))return;e.uniform4fv(this.addr,t),yl(n,t)}}function Tl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(vl(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),yl(n,t)}else{if(vl(n,r))return;gl.set(r),e.uniformMatrix2fv(this.addr,!1,gl),yl(n,r)}}function El(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(vl(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),yl(n,t)}else{if(vl(n,r))return;hl.set(r),e.uniformMatrix3fv(this.addr,!1,hl),yl(n,r)}}function Dl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(vl(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),yl(n,t)}else{if(vl(n,r))return;ml.set(r),e.uniformMatrix4fv(this.addr,!1,ml),yl(n,r)}}function Ol(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function kl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vl(n,t))return;e.uniform2iv(this.addr,t),yl(n,t)}}function Al(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(vl(n,t))return;e.uniform3iv(this.addr,t),yl(n,t)}}function jl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vl(n,t))return;e.uniform4iv(this.addr,t),yl(n,t)}}function Ml(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Nl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vl(n,t))return;e.uniform2uiv(this.addr,t),yl(n,t)}}function Pl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(vl(n,t))return;e.uniform3uiv(this.addr,t),yl(n,t)}}function Fl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vl(n,t))return;e.uniform4uiv(this.addr,t),yl(n,t)}}function Il(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Ll(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Il(sl):ol,n.setTexture2D(t||a,i)}function Rl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ul,i)}function zl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Il(cl):dl,n.setTextureCube(t||a,i)}function Bl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ll,i)}function Vl(e){switch(e){case 5126:return xl;case 35664:return Sl;case 35665:return Cl;case 35666:return wl;case 35674:return Tl;case 35675:return El;case 35676:return Dl;case 5124:case 35670:return Ol;case 35667:case 35671:return kl;case 35668:case 35672:return Al;case 35669:case 35673:return jl;case 5125:return Ml;case 36294:return Nl;case 36295:return Pl;case 36296:return Fl;case 35678:case 36198:case 36298:case 36306:case 35682:return Ll;case 35679:case 36299:case 36307:return Rl;case 35680:case 36300:case 36308:case 36293:return zl;case 36289:case 36303:case 36311:case 36292:return Bl}}function Hl(e,t){e.uniform1fv(this.addr,t)}function Ul(e,t){let n=_l(t,this.size,2);e.uniform2fv(this.addr,n)}function Wl(e,t){let n=_l(t,this.size,3);e.uniform3fv(this.addr,n)}function Gl(e,t){let n=_l(t,this.size,4);e.uniform4fv(this.addr,n)}function Kl(e,t){let n=_l(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ql(e,t){let n=_l(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Jl(e,t){let n=_l(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Yl(e,t){e.uniform1iv(this.addr,t)}function Xl(e,t){e.uniform2iv(this.addr,t)}function Zl(e,t){e.uniform3iv(this.addr,t)}function Ql(e,t){e.uniform4iv(this.addr,t)}function $l(e,t){e.uniform1uiv(this.addr,t)}function eu(e,t){e.uniform2uiv(this.addr,t)}function tu(e,t){e.uniform3uiv(this.addr,t)}function nu(e,t){e.uniform4uiv(this.addr,t)}function ru(e,t,n){let r=this.cache,i=t.length,a=bl(n,i);vl(r,a)||(e.uniform1iv(this.addr,a),yl(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Il(sl):ol;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function iu(e,t,n){let r=this.cache,i=t.length,a=bl(n,i);vl(r,a)||(e.uniform1iv(this.addr,a),yl(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ul,a[e])}function au(e,t,n){let r=this.cache,i=t.length,a=bl(n,i);vl(r,a)||(e.uniform1iv(this.addr,a),yl(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Il(cl):dl;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ou(e,t,n){let r=this.cache,i=t.length,a=bl(n,i);vl(r,a)||(e.uniform1iv(this.addr,a),yl(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ll,a[e])}function su(e){switch(e){case 5126:return Hl;case 35664:return Ul;case 35665:return Wl;case 35666:return Gl;case 35674:return Kl;case 35675:return ql;case 35676:return Jl;case 5124:case 35670:return Yl;case 35667:case 35671:return Xl;case 35668:case 35672:return Zl;case 35669:case 35673:return Ql;case 5125:return $l;case 36294:return eu;case 36295:return tu;case 36296:return nu;case 35678:case 36198:case 36298:case 36306:case 35682:return ru;case 35679:case 36299:case 36307:return iu;case 35680:case 36300:case 36308:case 36293:return au;case 36289:case 36303:case 36311:case 36292:return ou}}var cu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Vl(t.type)}},lu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=su(t.type)}},uu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},du=/(\w+)(\])?(\[|\.)?/g;function fu(e,t){e.seq.push(t),e.map[t.id]=t}function pu(e,t,n){let r=e.name,i=r.length;for(du.lastIndex=0;;){let a=du.exec(r),o=du.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){fu(n,l===void 0?new cu(s,e,t):new lu(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new uu(s),fu(n,e)),n=e}}}var mu=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);pu(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function hu(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var gu=37297,_u=0;function vu(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var yu=new G;function bu(e){It._getMatrix(yu,It.workingColorSpace,e);let t=`mat3( ${yu.elements.map(e=>e.toFixed(4))} )`;switch(It.getTransfer(e)){case Be:return[t,`LinearTransferOETF`];case Ve:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function xu(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+vu(e.getShaderSource(t),r)}return i}function Su(e,t){let n=bu(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Cu={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function wu(e,t){let n=Cu[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Tu=new W;function Eu(){return It.getLuminanceCoefficients(Tu),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Tu.x.toFixed(4)}, ${Tu.y.toFixed(4)}, ${Tu.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Du(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Au).join(`
`)}function Ou(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function ku(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Au(e){return e!==``}function ju(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Mu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Nu=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pu(e){return e.replace(Nu,Fu)}function Fu(e,t){let n=wc[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Pu(n)}var Iu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lu(e){return e.replace(Iu,Ru)}function Ru(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function zu(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Bu={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Vu(e){return Bu[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Hu={302:`ENVMAP_MODE_REFRACTION`};function Uu(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Hu[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Wu={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Gu(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Wu[e.combine]||`ENVMAP_BLENDING_NONE`}function Ku(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Vu(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Uu(n),d=Gu(n),f=Du(n),p=Ou(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Au).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Au).join(`
`),g.length>0&&(g+=`
`)):(h=[zu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Au).join(`
`),g=[zu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:wc.tonemapping_pars_fragment,n.toneMapping===0?``:wu(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,wc.colorspace_pars_fragment,Su(`linearToOutputTexel`,n.outputColorSpace),Eu(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Au).join(`
`)),o=Pu(o),o=ju(o,n),o=Mu(o,n),s=Pu(s),s=ju(s,n),s=Mu(s,n),o=Lu(o),s=Lu(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=hu(i,i.VERTEX_SHADER,v),x=hu(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=xu(i,b,`vertex`),n=xu(i,x,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new mu(i,m),w=ku(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,gu)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=_u++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var qu=0,Ju=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Yu(e),t.set(e,n)),n}},Yu=class{constructor(e){this.id=qu++,this.code=e,this.usedTimes=0}};function Xu(e){return e===1030||e===37490||e===36285}function Zu(e,t,n,r,i,a){let o=new ln,s=new Ju,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Tc[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),te=m.isInstancedMesh===!0,j=m.isBatchedMesh===!0,M=!!i.map,N=!!i.matcap,P=!!b,ne=P&&b.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,F=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,Se=fe&&!!i.diffuseRoughnessMap,Ce=he&&!!i.iridescenceMap,we=he&&!!i.iridescenceThicknessMap,Te=ge&&!!i.sheenColorMap,Ee=ge&&!!i.sheenRoughnessMap,De=!!i.specularMap,Oe=!!i.specularColorMap,ke=!!i.specularIntensityMap,Ae=_e&&!!i.transmissionMap,je=_e&&!!i.thicknessMap,Me=!!i.gradientMap,Ne=!!i.alphaMap,I=i.alphaTest>0,Pe=!!i.alphaHash,Fe=!!i.extensions,Ie=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ie=e.toneMapping);let L=ne?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Le={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:j,batchingColor:j&&m._colorsTexture!==null,instancing:te,instancingColor:te&&m.instanceColor!==null,instancingMorph:te&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:It.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:N,envMap:P,envMapMode:P&&b.mapping,envMapPMREM:ne,envMapMaxLod:ne?L.length-1:null,envMapSize:ne?L[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&Xu(i.normalMap.format),metalnessMap:F,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:Se,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:ge,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:De,specularColorMap:Oe,specularIntensityMap:ke,transmission:_e,transmissionMap:Ae,thicknessMap:je,gradientMap:Me,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ne,alphaTest:I,alphaHash:Pe,combine:i.combine,mapUv:M&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:F&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:De&&p(i.specularMap.channel),specularColorMapUv:Oe&&p(i.specularColorMap.channel),specularIntensityMapUv:ke&&p(i.specularIntensityMap.channel),transmissionMapUv:Ae&&p(i.transmissionMap.channel),thicknessMapUv:je&&p(i.thicknessMap.channel),alphaMapUv:Ne&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(oe||ue),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(M||Ne),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ie,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&It.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&It.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Fe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Fe&&i.extensions.multiDraw===!0||j)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Tc[t];n=Bo.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Ku(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Qu(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function $u(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ed(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function td(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||$u),r.length>1&&r.sort(t||ed),i.length>1&&i.sort(t||ed)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function nd(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new td,e.set(t,[i])):n>=r.length?(i=new td,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function rd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new q};break;case`SpotLight`:n={position:new W,direction:new W,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}function id(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var ad=0;function od(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function sd(e){let t=new rd,n=id(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new W);let i=new W,a=new K,o=new K;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(od);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=ad++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function cd(e){let t=new sd(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function ld(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new cd(e),t.set(n,[a])):r>=i.length?(a=new cd(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var ud=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dd=`uniform sampler2D shadow_pass;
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
}`,fd=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],pd=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],md=new K,hd=new W,gd=new W;function _d(e,t,n){let r=new Mi,a=new U,o=new U,c=new qt,l=new Ko,u=new qo,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new Uo({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:ud,fragmentShader:dd}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new kr;y.setAttribute(`position`,new mr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new J(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){B(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Yt(a.x,a.y,{format:A,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new ia(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new Pc(a.x),p.map.depthTexture=new aa(a.x,h)):(p.map=new Yt(a.x,a.y),p.map.depthTexture=new ia(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&4294967294?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),hd.setFromMatrixPosition(d.matrixWorld),e.position.copy(hd),gd.copy(e.position),gd.add(fd[t]),e.up.copy(pd[t]),e.lookAt(gd),e.updateMatrixWorld(),n.makeTranslation(-hd.x,-hd.y,-hd.z),md.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(md,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new Yt(a.x,a.y,{format:A,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function vd(e,t){function n(){let t=!1,n=new qt,r=null,i=new qt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?F(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=et[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?F(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new q(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,M=0,N=e.getParameter(e.VERSION);N.indexOf(`WebGL`)===-1?N.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),j=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(N)[1]),j=M>=1);let P=null,ne={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new qt().fromArray(re),oe=new qt().fromArray(ie);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),F(e.DEPTH_TEST),o.setFunc(3),_e(!1),ve(1),F(e.CULL_FACE),he(0);function F(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function le(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ue(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function de(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function fe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let pe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};pe[103]=e.MIN,pe[104]=e.MAX;let me={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function he(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(le(e.BLEND),g=!1);else if(g===!1&&(F(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(pe[n],pe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(me[r],me[i],me[o],me[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ge(t,n){t.side===2?le(e.CULL_FACE):F(e.CULL_FACE);let r=t.side===1;n&&(r=!r),_e(r),t.blending===1&&t.transparent===!1?he(0):he(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),be(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)}function _e(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ve(t){t===0?le(e.CULL_FACE):(F(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ye(t){t!==k&&(j&&e.lineWidth(t),k=t)}function be(t,n,r){t?(F(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):le(e.POLYGON_OFFSET_FILL)}function xe(t){t?F(e.SCISSOR_TEST):le(e.SCISSOR_TEST)}function Se(t){t===void 0&&(t=e.TEXTURE0+te-1),P!==t&&(e.activeTexture(t),P=t)}function Ce(t,n,r){r===void 0&&(r=P===null?e.TEXTURE0+te-1:P);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(P!==r&&(e.activeTexture(r),P=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)}function we(){let t=ne[P];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Te(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Ee(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function De(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Oe(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function ke(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function je(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Me(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Ne(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function I(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Pe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Fe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ie(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))}function L(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))}function Le(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function R(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function z(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},P=null,ne={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new q(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:F,disable:le,bindFramebuffer:ue,drawBuffers:de,useProgram:fe,setBlending:he,setMaterial:ge,setFlipSided:_e,setCullFace:ve,setLineWidth:ye,setPolygonOffset:be,setScissorTest:xe,activeTexture:Se,bindTexture:Ce,unbindTexture:we,compressedTexImage2D:Te,compressedTexImage3D:Ee,texImage2D:Ne,texImage3D:I,pixelStorei:Fe,getParameter:Pe,updateUBOMapping:Le,uniformBlockBinding:R,texStorage2D:je,texStorage3D:Me,texSubImage2D:De,texSubImage3D:Oe,compressedTexSubImage2D:ke,compressedTexSubImage3D:Ae,scissor:Ie,viewport:L,reset:z}}function yd(e,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new U,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):qe(`canvas`)}function O(e,t,n){let r=1,i=z(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function te(t,n,r,i,a,o=!1){if(t!==null){if(e[t]!==void 0)return e[t];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let s;i&&(s=u.get(`EXT_texture_norm16`),s||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let c=n;if(n===e.RED&&(r===e.FLOAT&&(c=e.R32F),r===e.HALF_FLOAT&&(c=e.R16F),r===e.UNSIGNED_BYTE&&(c=e.R8),r===e.UNSIGNED_SHORT&&s&&(c=s.R16_EXT),r===e.SHORT&&s&&(c=s.R16_SNORM_EXT)),n===e.RED_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.R8UI),r===e.UNSIGNED_SHORT&&(c=e.R16UI),r===e.UNSIGNED_INT&&(c=e.R32UI),r===e.BYTE&&(c=e.R8I),r===e.SHORT&&(c=e.R16I),r===e.INT&&(c=e.R32I)),n===e.RG&&(r===e.FLOAT&&(c=e.RG32F),r===e.HALF_FLOAT&&(c=e.RG16F),r===e.UNSIGNED_BYTE&&(c=e.RG8),r===e.UNSIGNED_SHORT&&s&&(c=s.RG16_EXT),r===e.SHORT&&s&&(c=s.RG16_SNORM_EXT)),n===e.RG_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RG8UI),r===e.UNSIGNED_SHORT&&(c=e.RG16UI),r===e.UNSIGNED_INT&&(c=e.RG32UI),r===e.BYTE&&(c=e.RG8I),r===e.SHORT&&(c=e.RG16I),r===e.INT&&(c=e.RG32I)),n===e.RGB_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGB8UI),r===e.UNSIGNED_SHORT&&(c=e.RGB16UI),r===e.UNSIGNED_INT&&(c=e.RGB32UI),r===e.BYTE&&(c=e.RGB8I),r===e.SHORT&&(c=e.RGB16I),r===e.INT&&(c=e.RGB32I)),n===e.RGBA_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGBA8UI),r===e.UNSIGNED_SHORT&&(c=e.RGBA16UI),r===e.UNSIGNED_INT&&(c=e.RGBA32UI),r===e.BYTE&&(c=e.RGBA8I),r===e.SHORT&&(c=e.RGBA16I),r===e.INT&&(c=e.RGBA32I)),n===e.RGB&&(r===e.UNSIGNED_SHORT&&s&&(c=s.RGB16_EXT),r===e.SHORT&&s&&(c=s.RGB16_SNORM_EXT),r===e.UNSIGNED_INT_5_9_9_9_REV&&(c=e.RGB9_E5),r===e.UNSIGNED_INT_10F_11F_11F_REV&&(c=e.R11F_G11F_B10F)),n===e.RGBA){let t=o?Be:It.getTransfer(a);r===e.FLOAT&&(c=e.RGBA32F),r===e.HALF_FLOAT&&(c=e.RGBA16F),r===e.UNSIGNED_BYTE&&(c=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),r===e.UNSIGNED_SHORT&&s&&(c=s.RGBA16_EXT),r===e.SHORT&&s&&(c=s.RGBA16_SNORM_EXT),r===e.UNSIGNED_SHORT_4_4_4_4&&(c=e.RGBA4),r===e.UNSIGNED_SHORT_5_5_5_1&&(c=e.RGB5_A1)}return(c===e.R16F||c===e.R32F||c===e.RG16F||c===e.RG32F||c===e.RGBA16F||c===e.RGBA32F)&&u.get(`EXT_color_buffer_float`),c}function j(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function M(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function N(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function P(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ne(e){ie(e.target)}function re(e){ae(e.target)}function ie(e){e.removeEventListener(`dispose`,ne),P(e),se(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ae(e){e.removeEventListener(`dispose`,re),P(e),F(e)}function oe(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ae(t):ie(t))}C.clear(),b.clear()}function se(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ce(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ce(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function F(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&ie(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let le=0;function ue(){le=0}function de(){return le}function fe(e){le=e}function pe(){let e=le;return e>=p.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),le+=1,e}function me(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function he(t,n){let r=f.get(t);if(t.isVideoTexture&&Le(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{Ee(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function ge(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?Ee(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))}function _e(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?Ee(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)}function ve(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?De(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let ye={[t]:e.REPEAT,[n]:e.CLAMP_TO_EDGE,[r]:e.MIRRORED_REPEAT},be={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},xe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function Se(t,n){if(n.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(n.magFilter===1006||n.magFilter===1007||n.magFilter===1005||n.magFilter===1008||n.minFilter===1006||n.minFilter===1007||n.minFilter===1005||n.minFilter===1008)&&B(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(t,e.TEXTURE_WRAP_S,ye[n.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,ye[n.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,ye[n.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,be[n.magFilter]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,be[n.minFilter]),n.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,xe[n.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(n.magFilter===1003||n.minFilter!==1005&&n.minFilter!==1008||n.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(n.anisotropy>1||f.get(n).__currentAnisotropy){let r=u.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(n.anisotropy,p.getMaxAnisotropy())),f.get(n).__currentAnisotropy=n.anisotropy}}}function Ce(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ne),N(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=me(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ce(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function we(e,t,n){return Math.floor(Math.floor(e/n)/t)}function Te(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=we(r.start,n.width,4),c=we(t.start,n.width,4);r.start<=i+1&&s===c&&we(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function Ee(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=Ce(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=It.getPrimaries(It.workingColorSpace),r=n.colorSpace===``?null:It.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let t=O(n.image,!1,p.maxTextureSize);t=R(n,t);let c=m.convert(n.format,n.colorSpace),l=m.convert(n.type),u=te(n.internalFormat,c,l,n.normalized,n.colorSpace,n.isVideoTexture);Se(i,n);let f,h=n.mipmaps,g=n.isVideoTexture!==!0,_=s.__version===void 0||a===!0,v=o.dataReady,y=M(n,t);if(n.isDepthTexture)u=j(n.format===D,n.type),_&&(g?d.texStorage2D(e.TEXTURE_2D,1,u,t.width,t.height):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,null));else if(n.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data);n.generateMipmaps=!1}else g?(_&&d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height),v&&Te(n,t,c,l)):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,t.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){g&&_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,t.depth);for(let r=0,i=h.length;r<i;r++)if(f=h[r],n.format!==1023){if(c!==null){if(g){if(v){if(n.layerUpdates.size>0){let t=bc(f.width,f.height,n.format,n.type);for(let i of n.layerUpdates){let n=f.data.subarray(i*t/f.data.BYTES_PER_ELEMENT,(i+1)*t/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,i,f.width,f.height,1,c,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,f.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,f.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,l,f.data):d.texImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,c,l,f.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,r=h.length;t<r;t++)f=h[t],n.format===1023?g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data):c===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,f.data):d.compressedTexImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,f.data)}}else if(n.isDataArrayTexture){if(g){if(_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,t.width,t.height,t.depth),v){if(n.layerUpdates.size>0){let r=bc(t.width,t.height,n.format,n.type);for(let i of n.layerUpdates){let n=t.data.subarray(i*r/t.data.BYTES_PER_ELEMENT,(i+1)*r/t.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,t.width,t.height,1,c,l,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,u,t.width,t.height,t.depth,0,c,l,t.data)}else if(n.isData3DTexture)g?(_&&d.texStorage3D(e.TEXTURE_3D,y,u,t.width,t.height,t.depth),v&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)):d.texImage3D(e.TEXTURE_3D,0,u,t.width,t.height,t.depth,0,c,l,t.data);else if(n.isFramebufferTexture){if(_){if(g)d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height);else{let n=t.width,r=t.height;for(let t=0;t<y;t++)d.texImage2D(e.TEXTURE_2D,t,u,n,r,0,c,l,null),n>>=1,r>>=1}}}else if(n.isHTMLTexture){if(`texElementImage2D`in e){let r=e.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),t.parentNode!==r){r.appendChild(t),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=z(h[0]);d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height)}for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,c,l,f):d.texImage2D(e.TEXTURE_2D,t,u,c,l,f);n.generateMipmaps=!1}else if(g){if(_){let n=z(t);d.texStorage2D(e.TEXTURE_2D,y,u,n.width,n.height)}v&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,c,l,t)}else d.texImage2D(e.TEXTURE_2D,0,u,c,l,t);k(n)&&n.mipmapsAutoUpdate===!0&&A(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function De(t,n,r){if(n.image.length!==6)return;let i=Ce(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=It.getPrimaries(It.workingColorSpace),s=n.colorSpace===``?null:It.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=O(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=R(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=te(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=M(n,h);Se(e.TEXTURE_CUBE_MAP,n);let C;if(n.isDepthTexture){if(v=j(n.format===D,n.type),b){if(y)d.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=z(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}k(n)&&n.mipmapsAutoUpdate===!0&&A(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function Oe(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=te(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),L(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,Ie(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function ke(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=j(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;L(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ie(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ie(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=te(a.internalFormat,o,s,a.normalized,a.colorSpace);L(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ie(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ie(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ae(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);a.__renderTarget=n;let o=i?n.depthTexture.image[0]:n.depthTexture.image;a.__webglTexture&&o.width===n.width&&o.height===n.height||(o.width=n.width,o.height=n.height,n.depthTexture.needsUpdate=!0),i?ve(n.depthTexture,0):he(n.depthTexture,0);let s=a.__webglTexture,c=Ie(n),l=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,u=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)L(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else if(n.depthTexture.format===1027)L(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function je(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)Ae(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Ae(n.__webglFramebuffer[0],t,0):Ae(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),ke(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),ke(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}d.bindFramebuffer(e.FRAMEBUFFER,null)}function Me(t,n,r){let i=f.get(t);n!==void 0&&Oe(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&je(t)}function Ne(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,re),N(t);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&L(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=te(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=Ie(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),ke(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),Se(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)Oe(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else Oe(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);k(n)?A(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),Se(s,i),Oe(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),k(i)&&A(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),Se(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)Oe(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else Oe(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);k(n)?A(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}t.depthBuffer&&je(t)}function I(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}}let Pe=[];function Fe(t){if(t.samples>0){if(L(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(Pe.length=0,Pe.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Pe.push(o),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Pe))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function Ie(e){return Math.min(p.maxSamples,e.samples)}function L(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Le(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function R(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(It.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function z(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=pe,this.resetTextureUnits=ue,this.getTextureUnits=de,this.setTextureUnits=fe,this.setTexture2D=he,this.setTexture2DArray=ge,this.setTexture3D=_e,this.setTextureCube=ve,this.rebindTextures=Me,this.setupRenderTarget=Ne,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=Oe,this.useMultisampledRTT=L,this.dispose=oe}function bd(e,t){function n(n,r=``){let i,a=It.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var xd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sd=`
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

}`,Cd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new oa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Uo({vertexShader:xd,fragmentShader:Sd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new J(new ko(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wd=class extends tt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new Cd,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],O=new U,k=null,A=null,ee=new Us;ee.viewport=new qt;let te=new Us;te.viewport=new qt;let j=[ee,te],M=new rc,N=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new On,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new On,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new On,C[e]=t),t.getHandSpace()};function ne(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function re(){r.removeEventListener(`select`,ne),r.removeEventListener(`selectstart`,ne),r.removeEventListener(`selectend`,ne),r.removeEventListener(`squeeze`,ne),r.removeEventListener(`squeezestart`,ne),r.removeEventListener(`squeezeend`,ne),r.removeEventListener(`end`,re),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}N=null,P=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,F.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ne),r.addEventListener(`selectstart`,ne),r.addEventListener(`selectend`,ne),r.addEventListener(`squeeze`,ne),r.addEventListener(`squeezestart`,ne),r.addEventListener(`squeezeend`,ne),r.addEventListener(`end`,re),r.addEventListener(`inputsourceschange`,ie),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Yt(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new ia(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Yt(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),F.setContext(r),F.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=te.near=ee.near=t,M.far=te.far=ee.far=n,(N!==M.near||P!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),N=M.near,P=M.far),M.layers.mask=e.layers.mask|6,ee.layers.mask=M.layers.mask&-5,te.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;ae(M,i);for(let e=0;e<a.length;e++)ae(a[e],i);M.projectionMatrix.copy(ee.projectionMatrix),M.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),oe(e,M,i)};function oe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=at*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let se=null;function ce(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=j[n];o===void 0&&(o=new Us,o.layers.enable(n),o.viewport=new qt,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new oa,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let F=new Sc;F.setAnimationLoop(ce),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},Td=new K,Ed=new G;Ed.set(-1,0,0,0,1,0,0,0,1);function Dd(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,zo(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Td.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Ed),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Od(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var kd=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ad=null;function jd(){return Ad===null&&(Ad=new gi(kd,16,16,A,_),Ad.name=`DFG_LUT`,Ad.minFilter=s,Ad.magFilter=s,Ad.wrapS=n,Ad.wrapT=n,Ad.generateMipmaps=!1,Ad.needsUpdate=!0),Ad}var Md=class{constructor(e={}){let{canvas:t=Je(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1,outputBufferType:g=u}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=g,C=new Set([te,ee,k]),w=new Set([u,h,p,b,v,y]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},O=null,A=null,j=[],M=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,ne=!1,re=null,ie=null,ae=null,oe=null;this._outputColorSpace=Re;let se=0,ce=0,F=null,le=-1,ue=null,de=new qt,fe=new qt,pe=null,me=new q(0),he=0,ge=t.width,_e=t.height,ve=1,ye=null,be=null,xe=new qt(0,0,ge,_e),Se=new qt(0,0,ge,_e),Ce=!1,we=new Mi,Te=new Pi,Ee=!1,De=!1,Oe=new K,ke=new W,Ae=new qt,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Ne(){return F===null?ve:1}let I=n;function Pe(e,n){return t.getContext(e,n)}let Fe,Ie,L,Le,R,z,ze,Be,Ve,He,Ue,Ge,Ke,qe,Ye,Ze,Qe,et,tt,nt,rt,it,at;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,st,!1),t.addEventListener(`webglcontextrestored`,ct,!1),t.addEventListener(`webglcontextcreationerror`,lt,!1),I===null){let t=`webgl2`;if(I=Pe(t,e),I===null)throw Pe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ot()}catch(e){throw t.removeEventListener(`webglcontextlost`,st,!1),t.removeEventListener(`webglcontextrestored`,ct,!1),t.removeEventListener(`webglcontextcreationerror`,lt,!1),V(`WebGLRenderer: `+e.message),e}function ot(){Fe=new Qc(I),Fe.init(),rt=new bd(I,Fe),Ie=new Mc(I,Fe,e,rt),L=new vd(I,Fe),Ie.reversedDepthBuffer&&m&&L.buffers.depth.setReversed(!0),ie=I.createFramebuffer(),ae=I.createFramebuffer(),oe=I.createFramebuffer(),Le=new tl(I),R=new Qu,z=new yd(I,Fe,L,R,Ie,rt,Le),ze=new Zc(P),Be=new Cc(I),it=new Ac(I,Be),Ve=new $c(I,Be,Le,it),He=new rl(I,Ve,Be,it,Le),et=new nl(I,Ie,z),Ye=new Nc(R),Ue=new Zu(P,ze,Fe,Ie,it,Ye),Ge=new Dd(P,R),Ke=new nd,qe=new ld(Fe),Qe=new kc(P,ze,L,He,x,s),Ze=new _d(P,He,Ie),at=new Od(I,Le,Ie,L),tt=new jc(I,Fe,Le),nt=new el(I,Fe,Le),Le.programs=Ue.programs,P.capabilities=Ie,P.extensions=Fe,P.properties=R,P.renderLists=Ke,P.shadowMap=Ze,P.state=L,P.info=Le}S!==1009&&(N=new al(S,t.width,t.height,o,r,i));let H=new wd(P,I);this.xr=H,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(e){e!==void 0&&(ve=e,this.setSize(ge,_e,!1))},this.getSize=function(e){return e.set(ge,_e)},this.setSize=function(e,n,r=!0){H.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(ge=e,_e=n,t.width=Math.floor(e*ve),t.height=Math.floor(n*ve),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ge*ve,_e*ve).floor()},this.setDrawingBufferSize=function(e,n,r){ge=e,_e=n,ve=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}N.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(xe)},this.setViewport=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),L.viewport(de.copy(xe).multiplyScalar(Ne()).round())},this.getScissor=function(e){return e.copy(Se)},this.setScissor=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),L.scissor(fe.copy(Se).multiplyScalar(Ne()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(e){L.setScissorTest(Ce=e)},this.setOpaqueSort=function(e){ye=e},this.setTransparentSort=function(e){be=e},this.getClearColor=function(e){return e.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor(...arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(F!==null){let t=F.texture.format;e=C.has(t)}if(e){let e=F.texture.type,t=w.has(e),n=Qe.getClearColor(),r=Qe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,I.clearBufferuiv(I.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,I.clearBufferiv(I.COLOR,0,E))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),re=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,st,!1),t.removeEventListener(`webglcontextrestored`,ct,!1),t.removeEventListener(`webglcontextcreationerror`,lt,!1),Qe.dispose(),Ke.dispose(),qe.dispose(),z.dispose(),R.dispose(),ze.dispose(),He.dispose(),Ve.dispose(),it.dispose(),at.dispose(),Ue.dispose(),H.dispose(),H.removeEventListener(`sessionstart`,gt),H.removeEventListener(`sessionend`,_t),vt.stop()};function st(e){e.preventDefault(),Xe(`WebGLRenderer: Context Lost.`),ne=!0}function ct(){Xe(`WebGLRenderer: Context Restored.`),ne=!1;let e=Le.autoReset,t=Ze.enabled,n=Ze.autoUpdate,r=Ze.needsUpdate,i=Ze.type;ot(),Le.autoReset=e,Ze.enabled=t,Ze.autoUpdate=n,Ze.needsUpdate=r,Ze.type=i}function lt(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ut(e){let t=e.target;t.removeEventListener(`dispose`,ut),dt(t)}function dt(e){ft(e),R.remove(e)}function ft(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){Ue.releaseProgram(e)}),e.isShaderMaterial&&Ue.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=je);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=U(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ve.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;it.setup(i,r,s,n,c);let h,g=tt;if(c!==null&&(h=Be.get(c),g=nt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*Ne()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*Ne()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(Fe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Be.get(c).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function pt(e,t,n,r){re!==null&&e.isNodeMaterial&&re.setObject(r,e),Ee===!0&&Ye.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tt(e,t,r),e.side=0,e.needsUpdate=!0,Tt(e,t,r),e.side=2):Tt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),re!==null&&re.renderStart(e,t,n),A=qe.get(n),A.init(t),M.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),re!==null&&re.updateLights(A.state.lightsArray),De=this.localClippingEnabled,Ee=Ye.init(this.clippingPlanes,De),Ee===!0&&Ye.setGlobalState(this.clippingPlanes,t),re!==null&&Ze.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pt(o,n,t,e),r.add(o)}else pt(i,n,t,e),r.add(i)}}),A=M.pop(),re!==null&&re.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=R.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Fe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mt=null;function ht(e){mt&&mt(e)}function gt(){vt.stop()}function _t(){vt.start()}let vt=new Sc;vt.setAnimationLoop(ht),typeof self<`u`&&vt.setContext(self),this.setAnimationLoop=function(e){mt=e,H.setAnimationLoop(e),e===null?vt.stop():vt.start()},H.addEventListener(`sessionstart`,gt),H.addEventListener(`sessionend`,_t),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ne===!0)return;re!==null&&re.renderStart(e,t);let n=H.enabled===!0&&H.isPresenting===!0,r=N!==null&&(F===null||n)&&N.begin(P,F);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),H.enabled===!0&&H.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(H.cameraAutoUpdate===!0&&H.updateCamera(t),t=H.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,F),A=qe.get(e,M.length),A.init(t),A.state.textureUnits=z.getTextureUnits(),M.push(A),Oe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Te.setFromArrayCamera(t):we.setFromProjectionMatrix(Oe,We,t.reversedDepth),De=this.localClippingEnabled,Ee=Ye.init(this.clippingPlanes,De),O=Ke.get(e,j.length),O.init(),j.push(O),this.info.render.frame++,H.enabled===!0&&H.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&yt(e,t,-1/0,P.sortObjects)}yt(e,t,0,P.sortObjects),O.finish(),re!==null&&re.updateLights(A.state.lightsArray),P.sortObjects===!0&&O.sort(ye,be),Me=H.enabled===!1||H.isPresenting===!1||H.hasDepthSensing()===!1,Me&&Qe.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&Ye.beginShadows();let i=A.state.shadowsArray;if(Ze.render(i,e,t),Ee===!0&&Ye.endShadows(),(r&&N.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];xt(n,r,e,a)}Me&&Qe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];bt(O,e,n,n.viewport)}}else r.length>0&&xt(n,r,e,t),Me&&Qe.render(e),bt(O,e,t)}F!==null&&ce===0&&(z.updateMultisampleRenderTarget(F),z.updateRenderTargetMipmap(F)),r&&N.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),it.resetDefaultState(),le=-1,ue=null,M.pop(),M.length>0?(A=M[M.length-1],z.setTextureUnits(A.state.textureUnits),Ee===!0&&Ye.setGlobalState(P.clippingPlanes,A.state.camera)):A=null,j.pop(),O=j.length>0?j[j.length-1]:null,re!==null&&re.renderEnd()};function yt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ae.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Oe);let i=He.update(e),a=e.material;a.visible&&O.push(e,i,a,n,Ae.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=He.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ae.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ae.copy(e.boundingSphere.center)),Ae.applyMatrix4(e.matrixWorld).applyMatrix4(Oe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,Ae.z,s,t)}}else a.visible&&O.push(e,i,a,n,Ae.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)yt(i[e],t,n,r)}function bt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),Ee===!0&&Ye.setGlobalState(P.clippingPlanes,n),r&&L.viewport(de.copy(r)),i.length>0&&St(i,t,n),a.length>0&&St(a,t,n),o.length>0&&St(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function xt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=Fe.has(`EXT_color_buffer_half_float`)||Fe.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new Yt(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,Ie.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:It.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],o=r.viewport||de;a.setSize(o.z*P.transmissionResolutionScale,o.w*P.transmissionResolutionScale);let s=P.getRenderTarget(),c=P.getActiveCubeFace(),d=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(me),he=P.getClearAlpha(),he<1&&P.setClearColor(16777215,.5),P.clear(),Me&&Qe.render(n);let f=P.toneMapping;P.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),Ee===!0&&Ye.setGlobalState(P.clippingPlanes,r),St(e,n,r),z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a),Fe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Ct(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a))}P.setRenderTarget(s,c,d),P.setClearColor(me,he),p!==void 0&&(r.viewport=p),P.toneMapping=f}function St(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Ct(o,t,n,s,l,c)}}function Ct(e,t,n,r,i,a){re!==null&&i.isNodeMaterial&&re.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function wt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Tt(e,t,n){t.isScene!==!0&&(t=je);let r=R.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=Ue.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=Ue.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ze.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ut),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Ot(e,s),d}else s.uniforms=Ue.getUniforms(e),re!==null&&e.isNodeMaterial&&re.build(e,n,s),e.onBeforeCompile(s,P),d=Ue.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ye.uniform),Ot(e,s),r.needsLights=At(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=wt(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Et(e,t,n,r,i){let a=R.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Tt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Dt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=mu.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Ot(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function U(e,t,n,r,i){t.isScene!==!0&&(t=je),z.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=F===null?P.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:It.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ze.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(h=P.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=R.get(r),y=A.state.lights;if(Ee===!0&&(De===!0||e!==ue)){let t=e===ue&&r.id===le;Ye.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ye.numPlanes||v.numIntersection!==Ye.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===wt(A.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Et(r,t,i,s,h):Tt(r,t,i),re&&r.isNodeMaterial&&re.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(L.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==le&&(le=r.id,w=!0),C||ue!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(I,`projectionMatrix`,e.projectionMatrix),E.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(I,ke.setFromMatrixPosition(e.matrixWorld)),Ie.logarithmicDepthBuffer&&E.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(I,`sunShadowMap`,y.state.sunShadowMap,z),y.state.directionalShadowMap.length>0&&E.setValue(I,`directionalShadowMap`,y.state.directionalShadowMap,z),y.state.spotShadowMap.length>0&&E.setValue(I,`spotShadowMap`,y.state.spotShadowMap,z),y.state.pointShadowMap.length>0&&E.setValue(I,`pointShadowMap`,y.state.pointShadowMap,z)),i.isSkinnedMesh){E.setOptional(I,i,`bindMatrix`),E.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(I,`boneTexture`,e.boneTexture,z))}i.isBatchedMesh&&(E.setOptional(I,i,`batchingTexture`),E.setValue(I,`batchingTexture`,i._matricesTexture,z),E.setOptional(I,i,`batchingIdTexture`),E.setValue(I,`batchingIdTexture`,i._indirectTexture,z),E.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(I,`batchingColorTexture`,i._colorsTexture,z));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&et.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=jd()),w){if(E.setValue(I,`toneMappingExposure`,P.toneMappingExposure),v.needsLights&&kt(O,T),a&&r.fog===!0&&Ge.refreshFogUniforms(O,a),Ge.refreshMaterialUniforms(O,r,ve,_e,A.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}mu.upload(I,Dt(v),O,z)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(mu.upload(I,Dt(v),O,z),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(I,`center`,i.center),E.setValue(I,`modelViewMatrix`,i.modelViewMatrix),E.setValue(I,`normalMatrix`,i.normalMatrix),E.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];at.update(n,S),at.bind(n,S)}}return S}function kt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function At(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return ce},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){F=e,se=t,ce=n;let r=null,i=!1,a=!1;if(e){let o=R.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest,L.viewport(de),L.scissor(fe),L.setScissorTest(pe),le=-1;return}if(o.__webglFramebuffer===void 0)z.setupRenderTarget(e);else if(o.__hasExternalTextures)z.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);z.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&z.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest}else de.copy(xe).multiplyScalar(ve).floor(),fe.copy(Se).multiplyScalar(ve).floor(),pe=Ce;if(n!==0&&(r=ie),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(de),L.scissor(fe),L.setScissorTest(pe),i){let r=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=R.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}le=-1};function jt(e){let t=R.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ie.textureFormatReadable(e.format),t.__typeReadable=Ie.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){L.bindFramebuffer(I.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=jt(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,rt.convert(c),rt.convert(l),a)}finally{let e=F===null?null:R.get(F).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){L.bindFramebuffer(I.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let d=jt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,rt.convert(l),rt.convert(u),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let p=F===null?null:R.get(F).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,p);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await $e(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(f),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;z.setTexture2D(e,0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=rt.convert(t.format),_=rt.convert(t.type),v;t.isData3DTexture?(z.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(z.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(z.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,ae),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,oe);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&z.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?z.setTextureCube(e,0):e.isData3DTexture?z.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?z.setTexture2DArray(e,0):z.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){se=0,ce=0,F=null,L.reset(),it.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return We}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=It._getDrawingBufferColorSpace(e),t.unpackColorSpace=It._getUnpackColorSpace()}},Nd=[`#000000`,`#ffffff`,`#813338`,`#75cec8`,`#8e3c97`,`#56ac4d`,`#2e2c9b`,`#edf171`,`#8e5029`,`#553800`,`#c46c71`,`#4a4a4a`,`#7b7b7b`,`#a9ff9f`,`#706deb`,`#b2b2b2`].map(e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)]),Pd=new Uint8Array(1024);function Q(e,t){let n=(e&127)*8;for(let e=0;e<8;e++)Pd[n+e]=t[e]??0}Q(0,[60,102,110,110,96,98,60,0]),Q(1,[24,60,102,126,102,102,102,0]),Q(2,[124,102,102,124,102,102,124,0]),Q(3,[60,102,96,96,96,102,60,0]),Q(4,[120,108,102,102,102,108,120,0]),Q(5,[126,96,96,120,96,96,126,0]),Q(6,[126,96,96,120,96,96,96,0]),Q(7,[60,102,96,110,102,102,60,0]),Q(8,[102,102,102,126,102,102,102,0]),Q(9,[60,24,24,24,24,24,60,0]),Q(10,[30,12,12,12,108,108,56,0]),Q(11,[102,108,120,112,120,108,102,0]),Q(12,[96,96,96,96,96,96,126,0]),Q(13,[99,119,127,107,99,99,99,0]),Q(14,[102,118,126,126,110,102,102,0]),Q(15,[60,102,102,102,102,102,60,0]),Q(16,[124,102,102,124,96,96,96,0]),Q(17,[60,102,102,102,106,108,54,0]),Q(18,[124,102,102,124,108,102,102,0]),Q(19,[60,102,96,60,6,102,60,0]),Q(20,[126,24,24,24,24,24,24,0]),Q(21,[102,102,102,102,102,102,60,0]),Q(22,[102,102,102,102,102,60,24,0]),Q(23,[99,99,99,107,127,119,99,0]),Q(24,[102,102,60,24,60,102,102,0]),Q(25,[102,102,102,60,24,24,24,0]),Q(26,[126,6,12,24,48,96,126,0]),Q(27,[60,48,48,48,48,48,60,0]),Q(28,[28,54,48,124,48,48,126,0]),Q(29,[60,12,12,12,12,12,60,0]),Q(30,[24,60,126,24,24,24,24,0]),Q(31,[0,16,48,126,48,16,0,0]),Q(32,[0,0,0,0,0,0,0,0]),Q(33,[24,24,24,24,0,0,24,0]),Q(34,[102,102,102,0,0,0,0,0]),Q(35,[102,102,255,102,255,102,102,0]),Q(36,[24,62,96,60,6,124,24,0]),Q(37,[98,102,12,24,48,102,70,0]),Q(38,[60,102,60,56,103,102,63,0]),Q(39,[6,12,24,0,0,0,0,0]),Q(40,[12,24,48,48,48,24,12,0]),Q(41,[48,24,12,12,12,24,48,0]),Q(42,[0,102,60,255,60,102,0,0]),Q(43,[0,24,24,126,24,24,0,0]),Q(44,[0,0,0,0,0,24,24,48]),Q(45,[0,0,0,126,0,0,0,0]),Q(46,[0,0,0,0,0,24,24,0]),Q(47,[0,3,6,12,24,48,96,0]),Q(48,[60,102,110,118,102,102,60,0]),Q(49,[24,56,24,24,24,24,126,0]),Q(50,[60,102,6,28,48,96,126,0]),Q(51,[126,12,24,28,6,102,60,0]),Q(52,[12,28,60,108,126,12,12,0]),Q(53,[126,96,124,6,6,102,60,0]),Q(54,[60,96,124,102,102,102,60,0]),Q(55,[126,102,12,24,24,24,24,0]),Q(56,[60,102,102,60,102,102,60,0]),Q(57,[60,102,102,62,6,12,56,0]),Q(58,[0,0,24,0,0,24,0,0]),Q(59,[0,0,24,0,0,24,24,48]),Q(60,[12,24,48,96,48,24,12,0]),Q(61,[0,0,126,0,126,0,0,0]),Q(62,[48,24,12,6,12,24,48,0]),Q(63,[60,102,6,12,24,0,24,0]),Q(64,[0,0,0,255,0,0,0,0]),Q(65,[24,60,126,255,255,24,60,0]),Q(66,[24,24,24,24,24,24,24,24]),Q(67,[0,0,0,255,0,0,0,0]),Q(68,[0,0,0,0,0,255,0,0]),Q(69,[0,255,0,0,0,0,0,0]),Q(70,[0,0,0,0,0,0,255,0]),Q(71,[96,96,96,96,96,96,96,96]),Q(72,[6,6,6,6,6,6,6,6]),Q(73,[0,0,0,0,7,24,32,96]),Q(74,[96,32,24,7,0,0,0,0]),Q(75,[6,4,24,224,0,0,0,0]),Q(76,[0,0,0,0,0,0,0,255]),Q(77,[128,192,96,48,24,12,6,3]),Q(78,[1,3,6,12,24,48,96,192]),Q(79,[0,0,0,0,224,24,4,6]),Q(80,[0,0,0,15,8,8,8,8]),Q(81,[0,60,126,126,126,126,60,0]),Q(82,[0,0,0,0,0,0,255,255]),Q(83,[0,108,254,254,124,56,16,0]),Q(84,[192,192,192,192,192,192,192,192]),Q(85,[0,0,0,224,24,8,8,8]),Q(86,[129,66,36,24,24,36,66,129]),Q(87,[0,60,102,102,102,102,60,0]),Q(88,[24,60,24,126,255,126,24,60]),Q(89,[3,3,3,3,3,3,3,3]),Q(90,[24,60,126,255,126,60,24,0]),Q(91,[24,24,24,255,24,24,24,24]),Q(92,[170,85,170,85,170,85,170,85]),Q(93,[24,24,24,24,24,24,24,24]),Q(94,[0,126,36,36,36,36,102,0]),Q(95,[128,192,224,240,248,252,254,255]),Q(96,[0,0,0,0,0,0,0,0]),Q(97,[240,240,240,240,240,240,240,240]),Q(98,[0,0,0,0,255,255,255,255]),Q(99,[255,0,0,0,0,0,0,0]),Q(100,[0,0,0,0,0,0,0,255]),Q(101,[192,192,192,192,192,192,192,192]),Q(102,[85,170,85,170,85,170,85,170]),Q(103,[3,3,3,3,3,3,3,3]),Q(104,[0,0,0,0,85,170,85,170]),Q(105,[1,3,7,15,31,63,127,255]),Q(106,[3,3,3,3,3,3,3,3]),Q(107,[24,24,24,31,24,24,24,24]),Q(108,[0,0,0,0,15,15,15,15]),Q(109,[24,24,24,31,0,0,0,0]),Q(110,[0,0,0,248,24,24,24,24]),Q(111,[0,0,0,0,0,0,255,255]),Q(112,[0,0,0,31,24,24,24,24]),Q(113,[24,24,24,255,0,0,0,0]),Q(114,[0,0,0,255,24,24,24,24]),Q(115,[24,24,24,248,24,24,24,24]),Q(116,[192,192,192,192,192,192,192,192]),Q(117,[224,224,224,224,224,224,224,224]),Q(118,[7,7,7,7,7,7,7,7]),Q(119,[255,255,0,0,0,0,0,0]),Q(120,[255,255,255,0,0,0,0,0]),Q(121,[0,0,0,0,0,255,255,255]),Q(122,[0,0,0,0,15,15,15,15]),Q(123,[0,0,0,0,240,240,240,240]),Q(124,[240,240,240,240,15,15,15,15]),Q(125,[24,24,24,248,0,0,0,0]),Q(126,[240,240,240,240,0,0,0,0]),Q(127,[15,15,15,15,240,240,240,240]);function Fd(e){if(e===163)return 28;let t=e&255;return t>=97&&t<=122?t-96:t>=64&&t<=95?t-64:t>=32&&t<=63?t:t>=160&&t<=191?t-64:t>=192&&t<=223||t>=224&&t<=254?t-128:t===255?94:-1}function Id(e){let t=e&127;return t===0?`@`:t>=1&&t<=26?String.fromCharCode(t+64):t===27?`[`:t===28?`£`:t===29?`]`:t===30?`^`:t===31?`_`:t>=32&&t<=63?String.fromCharCode(t):t>=64&&t<=95?String.fromCharCode(t+128):t>=96&&t<=127?String.fromCharCode(t+64):` `}var Ld={5:1,28:2,30:5,31:6,129:8,144:0,149:9,150:10,151:11,152:12,153:13,154:14,155:15,156:4,158:7,159:3},Rd=new Uint32Array(Nd.map(([e,t,n])=>4278190080|n<<16|t<<8|e)),zd=class{screenRam=new Uint8Array(1e3);colorRam=new Uint8Array(1e3);continued=new Uint8Array(25);ram=null;borderColor=14;bgColor=6;bgColor1=0;bgColor2=0;bgColor3=0;textColor=14;vicD011=27;vicD016=8;vicD018=20;vicBank=0;ultimaxMirror=!1;spriteX=new Uint16Array(8);spriteY=new Uint8Array(8);spriteColor=new Uint8Array(8);spriteEnable=0;spriteExpandX=0;spriteExpandY=0;spritePriority=0;spriteMulticolor=0;spriteMcColor0=0;spriteMcColor1=0;spriteSpriteCollision=0;spriteBgCollision=0;fgMask=new Uint8Array(64e3);spriteOccMask=new Uint8Array(64e3);rasterBorder=new Uint8Array(272);rasterBg=new Uint8Array(272);rasterD011=new Uint8Array(272);rasterD016=new Uint8Array(272);rasterD018=new Uint8Array(272);rasterBank=new Uint16Array(272);hasRasterSplits=!1;hasModeSplits=!1;cursorX=0;cursorY=0;cursorEnabled=!0;cursorBlinkOn=!0;reverseMode=!1;canvas;ctx;imgData;pixels;blinkAccum=0;scrollCount=0;dirty=!0;constructor(){this.canvas=document.createElement(`canvas`),this.canvas.width=384,this.canvas.height=272;let e=this.canvas.getContext(`2d`);if(!e)throw Error(`2D context unavailable`);this.ctx=e,this.imgData=e.createImageData(384,272),this.pixels=new Uint32Array(this.imgData.data.buffer),this.clear()}attachRam(e){this.ram=e}reset(){this.borderColor=14,this.bgColor=6,this.textColor=14,this.resetVic(),this.reverseMode=!1,this.cursorEnabled=!0,this.resetBlink(),this.clear()}resetVic(){this.vicD011=27,this.vicD016=8,this.vicD018=20,this.vicBank=0,this.bgColor1=0,this.bgColor2=0,this.bgColor3=0,this.ultimaxMirror=!1,this.spriteEnable=0,this.spriteExpandX=0,this.spriteExpandY=0,this.spritePriority=0,this.spriteMulticolor=0,this.spriteMcColor0=0,this.spriteMcColor1=0,this.spriteSpriteCollision=0,this.spriteBgCollision=0,this.spriteX.fill(0),this.spriteY.fill(0),this.spriteColor.fill(1),this.hasRasterSplits=!1,this.hasModeSplits=!1,this.dirty=!0}isBitmapMode(){return!!(this.vicD011&32)}beginRasterFrame(){(this.hasRasterSplits||this.hasModeSplits)&&(this.dirty=!0),this.hasRasterSplits=!1,this.hasModeSplits=!1}latchRasterLine(e){let t=e-14;if(t<0||t>=272)return;let n=this.borderColor,r=this.bgColor,i=this.vicD011,a=this.vicD016,o=this.vicD018,s=this.vicBank;(this.rasterBorder[t]!==n||this.rasterBg[t]!==r||this.rasterD011[t]!==i||this.rasterD016[t]!==a||this.rasterD018[t]!==o||this.rasterBank[t]!==s)&&(this.dirty=!0),this.rasterBorder[t]=n,this.rasterBg[t]=r,this.rasterD011[t]=i,this.rasterD016[t]=a,this.rasterD018[t]=o,this.rasterBank[t]=s,t>0&&((n!==this.rasterBorder[0]||r!==this.rasterBg[0])&&(this.hasRasterSplits=!0),(i!==this.rasterD011[0]||a!==this.rasterD016[0]||o!==this.rasterD018[0]||s!==this.rasterBank[0]||(a&15)!=8)&&(this.hasModeSplits=!0))}markDirty(){this.dirty=!0}clear(){this.screenRam.fill(32),this.colorRam.fill(this.textColor),this.continued.fill(0),this.cursorX=0,this.cursorY=0,this.dirty=!0}home(){this.cursorX=0,this.cursorY=0,this.reverseMode=!1,this.resetBlink(),this.dirty=!0}resetBlink(){this.blinkAccum=0,this.cursorBlinkOn||(this.cursorBlinkOn=!0,this.dirty=!0)}tick(e){this.cursorEnabled&&!this.isBitmapMode()&&(this.blinkAccum+=e,this.blinkAccum>=.42&&(this.blinkAccum%=.42,this.cursorBlinkOn=!this.cursorBlinkOn,this.dirty=!0))}setBorder(e){let t=e&15;t!==this.borderColor&&(this.borderColor=t,this.dirty=!0)}setBg(e){let t=e&15;t!==this.bgColor&&(this.bgColor=t,this.dirty=!0)}setTextColor(e){this.textColor=e&15}pokeScreen(e,t){e>=0&&e<1e3&&(this.screenRam[e]=t&255,this.dirty=!0)}pokeColor(e,t){e>=0&&e<1e3&&(this.colorRam[e]=t&15,this.dirty=!0)}scrollUp(){this.screenRam.copyWithin(0,40),this.colorRam.copyWithin(0,40),this.continued.copyWithin(0,1),this.screenRam.fill(32,960),this.colorRam.fill(this.textColor,960),this.continued[24]=0,this.scrollCount++,this.dirty=!0}newLine(){this.reverseMode=!1,this.cursorX=0,this.cursorY<24?this.cursorY++:this.scrollUp(),this.dirty=!0}printCode(e,t=!1){let n=e&255,r=Ld[n];if(r!==void 0){this.textColor=r;return}switch(n){case 13:case 10:this.newLine();return;case 147:this.clear();return;case 19:this.home();return;case 18:this.reverseMode=!0;return;case 146:this.reverseMode=!1;return;case 17:this.moveCursor(0,1);return;case 145:this.moveCursor(0,-1);return;case 29:this.moveCursor(1,0);return;case 157:this.moveCursor(-1,0);return;case 20:this.backspace();return}let i=Fd(n);if(i<0)return;let a=this.cursorY*40+this.cursorX;this.screenRam[a]=this.reverseMode?i|128:i,this.colorRam[a]=this.textColor,this.cursorX++,this.cursorX>=40&&(this.cursorX=0,this.cursorY<24?this.cursorY++:this.scrollUp(),t&&(this.continued[this.cursorY]=1)),this.dirty=!0}print(e){for(let t=0;t<e.length;t++)this.printCode(e.charCodeAt(t),!1)}printLine(e=``){this.print(e),this.newLine()}typeChar(e){if(!e)return;let t=e.charCodeAt(0);this.printCode(t,!0),this.resetBlink()}backspace(e=0,t=-1){if(t>=0&&(this.cursorY<t||this.cursorY===t&&this.cursorX<=e))return;if(this.cursorX>0)this.cursorX--;else if(this.cursorY>0&&this.continued[this.cursorY])this.cursorY--,this.cursorX=39;else if(this.cursorY>0&&t<0){this.cursorY--,this.cursorX=39,this.resetBlink(),this.dirty=!0;return}else return;let n=this.getLogicalLineEnd(this.cursorY),r=this.cursorY*40+this.cursorX,i=n*40+39;for(let e=r;e<i;e++)this.screenRam[e]=this.screenRam[e+1],this.colorRam[e]=this.colorRam[e+1];this.screenRam[i]=32,this.colorRam[i]=this.textColor,this.resetBlink(),this.dirty=!0}moveCursor(e,t){let n=this.cursorX+e,r=this.cursorY+t;n<0?r>0?(r--,n=39):n=0:n>=40&&(r<24?(r++,n=0):n=39),r=Math.max(0,Math.min(24,r)),this.cursorX=n,this.cursorY=r,this.resetBlink(),this.dirty=!0}getLogicalLineStart(e){let t=e;for(;t>0&&this.continued[t];)t--;return t}getLogicalLineEnd(e){let t=e;for(;t<24&&this.continued[t+1];)t++;return t}commitLogicalLine(e=0,t=-1){let n=t>=0?t:this.getLogicalLineStart(this.cursorY),r=Math.max(this.cursorY,this.getLogicalLineEnd(n)),i=``;for(let t=n;t<=r;t++){let r=t===n?e:0;for(let e=r;e<40;e++)i+=Id(this.screenRam[t*40+e])}return this.cursorY=r,this.newLine(),i.replace(/\s+$/,``)}readVicByte(e){let t=e&65535;return t>=1024&&t<2024?this.screenRam[t-1024]:this.ultimaxMirror&&t>=12288&&t<16384?this.ram?this.ram[t|49152]:0:this.ram?this.ram[t]:0}readCharByte(e,t,n){return!this.ram||e===4096||e===6144?Pd[(t&127)*8+n]:this.readVicByte(e+(t&255)*8+n&65535)}glowCache=[0,0,0];getScreenGlowColor(){if(this.isBitmapMode()){let[e,t,n]=Nd[this.borderColor];return this.glowCache[0]=(e*.4+45)/255,this.glowCache[1]=(t*.4+130)/255,this.glowCache[2]=(n*.4+165)/255,this.glowCache}let[e,t,n]=Nd[this.borderColor],[r,i,a]=Nd[this.bgColor],[o,s,c]=Nd[this.textColor];return this.glowCache[0]=(r*.55+e*.3+o*.15)/255,this.glowCache[1]=(i*.55+t*.3+s*.15)/255,this.glowCache[2]=(a*.55+n*.3+c*.15)/255,this.glowCache}render(){if(!this.dirty)return!1;this.dirty=!1;let e=this.pixels;if(this.hasRasterSplits)for(let t=0;t<272;t++){let n=Rd[this.rasterBorder[t]&15],r=t*384;e.fill(n,r,r+384)}else e.fill(Rd[this.borderColor&15]);let t=!!(this.vicD011&16),n=this.vicBank+(this.vicD018>>4&15)*1024&65535;if((this.hasModeSplits||this.vicD011&64||(this.vicD011&15)!=11||(this.vicD016&15)!=8)&&this.ram)this.renderScanlineSplit(this.hasModeSplits),this.spriteEnable!==0&&this.renderSprites(n);else if(t){if(this.isBitmapMode()&&this.ram){let e=this.vicBank+(this.vicD018&8?8192:0)&65535,t=!!(this.vicD016&16);this.renderBitmap(n,e,t)}else this.renderText(n);this.spriteEnable!==0&&this.ram&&this.renderSprites(n)}return this.ctx.putImageData(this.imgData,0,0),!0}renderScanlineSplit(e){let t=this.pixels,n=this.ram,r=this.hasRasterSplits,i=Rd[this.bgColor&15],a=Rd[this.borderColor&15],o=Rd[this.bgColor1&15],s=Rd[this.bgColor2&15],c=Rd[this.bgColor3&15],l=this.spriteEnable!==0,u=this.fgMask;l&&u.fill(0);for(let d=0;d<200;d++){let f=36+d,p=e?this.rasterD011[f]:this.vicD011;if(!(p&16))continue;let m=r?Rd[this.rasterBorder[f]&15]:a;if(!(p&8)&&(d<4||d>=196))continue;let h=e?this.rasterD016[f]:this.vicD016,g=e?this.rasterD018[f]:this.vicD018,_=e?this.rasterBank[f]:this.vicBank,v=_+(g>>4&15)*1024&65535,y=(p&7)-3,b=d-y,x=r?Rd[this.rasterBg[f]&15]:i,S=f*384+32;if(b<0||b>=200){t.fill(x,S,S+320);continue}let C=b>>3,w=b&7,T=h&7,E=!(h&8),D=d*320;if(p&32){let e=_+(g&8?8192:0)&65535;for(let r=0;r<40;r++){let i=C*40+r,a=this.readVicByte(v+i),o=Rd[a>>4&15],s=Rd[a&15],c=n[e+i*8+w&65535],d=S+r*8;if(c===0)t.fill(s,d,d+8);else for(let e=0;e<8;e++){let n=!!(c&128>>e);t[d+e]=n?o:s,l&&n&&(u[D+r*8+e]=1)}}}else{t.fill(x,S,S+320);let e=v===1024,n=_+(g&14)*1024&65535,r=n===4096||n===6144,i=!!(p&64),a=!i&&!!(h&16);for(let d=0;d<40;d++){let f=C*40+d,p=e?this.screenRam[f]:this.readVicByte(v+f),m=this.colorRam[f]&15,h=a&&!!(m&8),g=i?p&63:p,_=i&&p>>6?p>>6==1?o:p>>6==2?s:c:x,y=r&&!i&&!!(p&128),b=r?Pd[(g&127)*8+w]:this.readCharByte(n,g,w),E=Rd[h?m&7:m],O=d*8+T;if(h)for(let e=0;e<4;e++){let n=b>>6-e*2&3,r=n===0?_:n===1?o:n===2?s:E,i=O+e*2;i<320&&(t[S+i]=r,l&&n>=2&&(u[D+i]=1)),i+1<320&&(t[S+i+1]=r,l&&n>=2&&(u[D+i+1]=1))}else for(let e=0;e<8;e++){let n=O+e;if(n>=320)break;let r=!!(b&128>>e)!==y;t[S+n]=r?E:_,l&&r&&(u[D+n]=1)}}E&&(t.fill(m,S,S+7),t.fill(m,S+311,S+320))}}}renderText(e){let t=this.pixels,n=Rd[this.bgColor&15],r=Rd[this.bgColor1&15],i=Rd[this.bgColor2&15],a=this.hasRasterSplits,o=e===1024,s=(this.vicD018&14)*1024,c=this.vicBank+s&65535,l=!this.ram||c===4096||c===6144,u=!!(this.vicD016&16),d=this.spriteEnable!==0,f=this.fgMask;d&&f.fill(0);for(let s=0;s<25;s++){let p=36+s*8;for(let m=0;m<40;m++){let h=s*40+m,g=o?this.screenRam[h]:this.readVicByte(e+h),_=l&&o&&this.cursorEnabled&&this.cursorBlinkOn&&s===this.cursorY&&m===this.cursorX,v=this.colorRam[h]&15,y=u&&!!(v&8),b=l&&!!(g&128)!==_,x=_?Rd[this.textColor&15]:Rd[y?v&7:v],S=32+m*8;for(let e=0;e<8;e++){let o=p+e,u=a?Rd[this.rasterBg[o]&15]:n,h=l?Pd[(g&127)*8+e]:this.readCharByte(c,g,e),_=o*384+S,v=(s*8+e)*320+m*8;if(y)for(let e=0;e<4;e++){let n=h>>6-e*2&3,a=n===0?u:n===1?r:n===2?i:x,o=e*2;t[_+o]=a,t[_+o+1]=a,d&&n>=2&&(f[v+o]=1,f[v+o+1]=1)}else for(let e=0;e<8;e++){let n=!!(h&128>>e)!==b;t[_+e]=n?x:u,d&&n&&(f[v+e]=1)}}}}}renderBitmap(e,t,n){let r=this.pixels,i=this.ram,a=this.hasRasterSplits,o=Rd[this.bgColor&15];if(n)for(let n=0;n<25;n++){let s=36+n*8;for(let c=0;c<40;c++){let l=n*40+c,u=this.readVicByte(e+l),d=Rd[u>>4&15],f=Rd[u&15],p=Rd[this.colorRam[l]&15],m=t+l*8&65535,h=32+c*8;for(let e=0;e<8;e++){let t=s+e,n=a?Rd[this.rasterBg[t]&15]:o,c=i[m+e&65535],l=t*384+h;for(let e=0;e<4;e++){let t=c>>6-e*2&3,i=t===0?n:t===1?d:t===2?f:p;r[l+e*2]=i,r[l+e*2+1]=i}}}}else for(let n=0;n<25;n++){let a=36+n*8;for(let o=0;o<40;o++){let s=n*40+o,c=this.readVicByte(e+s),l=Rd[c>>4&15],u=Rd[c&15],d=t+s*8&65535,f=32+o*8;for(let e=0;e<8;e++){let t=i[d+e&65535],n=(a+e)*384+f;t===0?(r[n]=u,r[n+1]=u,r[n+2]=u,r[n+3]=u,r[n+4]=u,r[n+5]=u,r[n+6]=u,r[n+7]=u):(r[n]=t&128?l:u,r[n+1]=t&64?l:u,r[n+2]=t&32?l:u,r[n+3]=t&16?l:u,r[n+4]=t&8?l:u,r[n+5]=t&4?l:u,r[n+6]=t&2?l:u,r[n+7]=t&1?l:u)}}}}renderSprites(e){let t=this.pixels,n=this.fgMask,r=this.spriteOccMask;r.fill(0);let i=Rd[this.spriteMcColor0&15],a=Rd[this.spriteMcColor1&15];for(let o=7;o>=0;o--){let s=1<<o;if((this.spriteEnable&s)===0)continue;let c=this.readVicByte(e+1016+o),l=this.vicBank+c*64&65535,u=this.spriteX[o]-24,d=this.spriteY[o]-50,f=(this.spriteExpandX&s)===0?1:2,p=(this.spriteExpandY&s)===0?1:2,m=(this.spriteMulticolor&s)!==0,h=(this.spritePriority&s)!==0,g=Rd[this.spriteColor[o]&15];for(let e=0;e<21;e++){let o=this.readVicByte(l+e*3),c=this.readVicByte(l+e*3+1),_=this.readVicByte(l+e*3+2),v=o<<16|c<<8|_;if(v!==0)for(let o=0;o<p;o++){let c=d+e*p+o;if(c<0||c>=200)continue;let l=(c+36)*384+32,_=c*320;if(m)for(let e=0;e<12;e++){let o=v>>>22-e*2&3;if(o===0)continue;let c=o===1?i:o===2?g:a,d=f*2;for(let i=0;i<d;i++){let a=u+e*d+i;if(a<0||a>=320)continue;let o=_+a,f=n[o]!==0;f&&(this.spriteBgCollision|=s),r[o]&&(this.spriteSpriteCollision|=r[o]|s),r[o]|=s,h&&f||(t[l+a]=c)}}else for(let e=0;e<24;e++)if(v&8388608>>>e)for(let i=0;i<f;i++){let a=u+e*f+i;if(a<0||a>=320)continue;let o=_+a,c=n[o]!==0;c&&(this.spriteBgCollision|=s),r[o]&&(this.spriteSpriteCollision|=r[o]|s),r[o]|=s,h&&c||(t[l+a]=g)}}}}}};function Bd(e,t){let n=[`${e}:`];for(let e=0;e<t.length;e+=16){let r=t.slice(e,e+16).map(e=>`$`+(e&255).toString(16).toUpperCase().padStart(2,`0`)).join(`,`);n.push(`  .BYTE ${r}`)}return n.join(`
`)}var Vd=Array.from({length:256},(e,t)=>Math.round(Math.sin(t*Math.PI*2/256)*40)&255),Hd=Array.from({length:256},(e,t)=>{let n=t-128;return Math.max(60,Math.min(212,Math.round(25650/(225-n))))&255}),Ud=Array.from({length:200},(e,t)=>{let n=t>>3,r=t&7;return 8192+n*320+r+32}),Wd=Ud.map(e=>e&255),Gd=Ud.map(e=>e>>8&255),Kd=`; *** C64 6502 3D WIREFRAME CUBE ***
; DOUBLE-BUFFERED 320x200 BITMAP ($2000/$6000)
; VIC-II RASTER IRQ BARS + SID + TAC-2 JOYSTICK
; RUN: SYS 49152 ($C000)

* = $C000

; Zero-page workspace (main loop)
ZP_ANGY    = $02
ZP_ANGX    = $03
ZP_VELY    = $04
ZP_VELX    = $05
ZP_UX      = $06
ZP_UY      = $07
ZP_UZ      = $08
ZP_VY      = $09
ZP_VZ      = $0A
ZP_WX      = $0B
ZP_WY      = $0C
ZP_WZ      = $0D
ZP_RX      = $0E
ZP_RY      = $0F
ZP_RZ      = $10
ZP_SCALE   = $11
ZP_M1      = $12
ZP_M2      = $13
ZP_MLO     = $14
ZP_MHI     = $15
ZP_SIGN    = $16
ZP_HASPRV0 = $17
ZP_MODE    = $18   ; 1 = DRAW, 0 = ERASE
ZP_PAL     = $19
ZP_PAL_CHG = $1A
ZP_BACKPG  = $1B   ; 0 = drawing Bank 0 ($2000), 1 = drawing Bank 1 ($6000)
ZP_PG_XOR  = $1C   ; $00 for Bank 0, $40 for Bank 1
ZP_HASPRV1 = $1D
ZP_IDX     = $1E

; Zero-page Bresenham state (main loop)
ZP_X0      = $20
ZP_Y0      = $21
ZP_X1      = $22
ZP_Y1      = $23
ZP_DX      = $24
ZP_DY      = $25
ZP_SX      = $26
ZP_SY      = $27
ZP_ERR     = $28
ZP_CNT     = $29
ZP_PTR_LO  = $2A
ZP_PTR_HI  = $2B

; Projected 2D vertices (current + per-page previous for double-buffered differential erase!)
CUR_X      = $30   ; $30..$37
CUR_Y      = $38   ; $38..$3F
PREV0_X    = $40   ; $40..$47 (last frame drawn on Bank 0)
PREV0_Y    = $48   ; $48..$4F
PREV1_X    = $60   ; $60..$67 (last frame drawn on Bank 1)
PREV1_Y    = $68   ; $68..$6F

; Zero-page IRQ-only workspace (isolated from main loop!)
IRQ_PHASE  = $50
IRQ_FIRE   = $51
IRQ_BEAT   = $52
IRQ_NOTE   = $53
IRQ_TMP    = $54

; Hardware registers
IRQ_VEC_LO = $FFFE
IRQ_VEC_HI = $FFFF
VIC_D011   = $D011
VIC_RAST   = $D012
VIC_D016   = $D016
VIC_D018   = $D018
VIC_IRQ_ST = $D019
VIC_IRQ_EN = $D01A
VIC_BDR    = $D020
VIC_BG     = $D021
SID_FH     = $D401
SID_CTRL   = $D404
SID_AD     = $D405
SID_SR     = $D406
SID_VOL    = $D418
CIA_JOY2   = $DC00
CIA2_BANK  = $DD00

START:
  SEI
  LDA #$00
  STA VIC_BDR
  STA VIC_BG
  STA ZP_ANGY
  STA ZP_ANGX
  STA ZP_HASPRV0
  STA ZP_HASPRV1
  STA ZP_PAL
  STA ZP_PAL_CHG
  STA ZP_BACKPG
  STA ZP_PG_XOR
  STA IRQ_PHASE
  STA IRQ_FIRE
  STA IRQ_BEAT
  STA IRQ_NOTE
  LDA #$04
  STA ZP_VELY
  LDA #$02
  STA ZP_VELX

  ; Clear Bank 0 bitmap ($2000-$3FFF) and Bank 1 bitmap ($6000-$7FFF)
  LDA #$20
  JSR CLEAR_8KB
  LDA #$60
  JSR CLEAR_8KB

  ; Paint neon gradient color matrices in BOTH Bank 0 ($0400) & Bank 1 ($4400)
  JSR APPLY_PALETTE

  ; Show Bank 0 initially ($DD00 = $03 -> $0000-$3FFF), draw first frame to Bank 1 ($6000)
  LDA #$03
  STA CIA2_BANK
  LDA #$01
  STA ZP_BACKPG
  LDA #$40
  STA ZP_PG_XOR

  ; Switch VIC-II to 320x200 Hi-Res Bitmap mode
  LDA #$3B
  STA VIC_D011
  LDA #$08
  STA VIC_D016
  LDA #$18
  STA VIC_D018

  ; Initialize SID Voice 1 (triangle synth bass pulse)
  LDA #$0C
  STA SID_VOL
  LDA #$04
  STA SID_AD
  LDA #$00
  STA SID_SR

  ; Install VIC-II Raster IRQ handler at $0314/$0315 for rock-solid top & bottom raster bars
  LDA #<RASTER_IRQ
  STA IRQ_VEC_LO
  LDA #>RASTER_IRQ
  STA IRQ_VEC_HI
  LDA #28
  STA VIC_RAST
  LDA #$01
  STA VIC_IRQ_ST
  STA VIC_IRQ_EN
  CLI

; ---- MAIN DOUBLE-BUFFERED 3D VECTOR LOOP ----
MAIN_LOOP:
  ; Apply palette change requested by TAC-2 Fire button
  LDA ZP_PAL_CHG
  BEQ NO_PAL_UPD
  LDA #$00
  STA ZP_PAL_CHG
  JSR APPLY_PALETTE
NO_PAL_UPD:

  ; Compute 3D rotated & perspective-projected vertices into CUR_X / CUR_Y
  JSR COMPUTE_CUBE

  ; Erase only the old edges on the HIDDEN back buffer (zero visible tearing!)
  LDA ZP_BACKPG
  BNE ERASE_PG1

  LDA ZP_HASPRV0
  BEQ DRAW_NEW
  LDA #$00
  STA ZP_MODE
  JSR DRAW_EDGES_PREV0
  JMP DRAW_NEW

ERASE_PG1:
  LDA ZP_HASPRV1
  BEQ DRAW_NEW
  LDA #$00
  STA ZP_MODE
  JSR DRAW_EDGES_PREV1

DRAW_NEW:
  ; Draw all 12 fresh wireframe edges onto the HIDDEN back buffer
  LDA #$01
  STA ZP_MODE
  JSR DRAW_EDGES_CUR

  ; Save CUR_X/Y into this back buffer's PREV table & flip VIC-II bank atomically!
  LDA ZP_BACKPG
  BNE FINISH_PG1

  ; Back buffer was Bank 0 ($2000): save PREV0, show Bank 0 ($DD00=$03), next draw Bank 1
  LDX #$07
CPY_P0:
  LDA CUR_X,X
  STA PREV0_X,X
  LDA CUR_Y,X
  STA PREV0_Y,X
  DEX
  BPL CPY_P0
  LDA #$01
  STA ZP_HASPRV0
  LDA #$03
  STA CIA2_BANK     ; Atomic page flip -> display Bank 0 ($2000)
  LDA #$01
  STA ZP_BACKPG
  LDA #$40
  STA ZP_PG_XOR
  JMP ADVANCE_ANGLES

FINISH_PG1:
  ; Back buffer was Bank 1 ($6000): save PREV1, show Bank 1 ($DD00=$02), next draw Bank 0
  LDX #$07
CPY_P1:
  LDA CUR_X,X
  STA PREV1_X,X
  LDA CUR_Y,X
  STA PREV1_Y,X
  DEX
  BPL CPY_P1
  LDA #$01
  STA ZP_HASPRV1
  LDA #$02
  STA CIA2_BANK     ; Atomic page flip -> display Bank 1 ($6000)
  LDA #$00
  STA ZP_BACKPG
  STA ZP_PG_XOR

ADVANCE_ANGLES:
  CLC
  LDA ZP_ANGY
  ADC ZP_VELY
  STA ZP_ANGY
  CLC
  LDA ZP_ANGX
  ADC ZP_VELX
  STA ZP_ANGX

  JMP MAIN_LOOP

; Clear 8KB starting at page A ($20 or $60)
CLEAR_8KB:
  STA ZP_PTR_HI
  LDA #$00
  STA ZP_PTR_LO
  LDX #$20
CLR_PG_LP:
  LDY #$00
  LDA #$00
CLR_BT_LP:
  STA (ZP_PTR_LO),Y
  INY
  BNE CLR_BT_LP
  INC ZP_PTR_HI
  DEX
  BNE CLR_PG_LP
  RTS

; ---- VIC-II RASTER IRQ HANDLER (60HZ TOP & BOTTOM RASTER BARS + JOY + SID) ----
RASTER_IRQ:
  PHA
  TXA
  PHA
  TYA
  PHA

  LDA #$01
  STA VIC_IRQ_ST

  ; Paint 16-scanline classic C64 raster bar across border
  LDX #$00
IRQ_BAR_LP:
  LDA RASTER_BAR,X
  STA VIC_BDR
  LDA VIC_RAST
IRQ_WAIT_LN:
  CMP VIC_RAST
  BEQ IRQ_WAIT_LN
  INX
  CPX #16
  BNE IRQ_BAR_LP
  LDA #$00
  STA VIC_BDR

  ; Toggle top bar (line 28) vs bottom bar (line 254)
  LDA IRQ_PHASE
  BNE IRQ_WAS_BOT
  LDA #$01
  STA IRQ_PHASE
  LDA #254
  STA VIC_RAST
  JMP IRQ_EXIT

IRQ_WAS_BOT:
  LDA #$00
  STA IRQ_PHASE
  LDA #28
  STA VIC_RAST

  ; Poll Suncom TAC-2 Joystick ($DC00, active-low)
  LDA CIA_JOY2
  STA IRQ_TMP
  AND #$04        ; Left
  BNE IRQ_CHK_R
  LDA #$FA        ; -6
  STA ZP_VELY
  JMP IRQ_CHK_U
IRQ_CHK_R:
  LDA IRQ_TMP
  AND #$08        ; Right
  BNE IRQ_CHK_U
  LDA #$06        ; +6
  STA ZP_VELY
IRQ_CHK_U:
  LDA IRQ_TMP
  AND #$01        ; Up
  BNE IRQ_CHK_D
  LDA #$FB        ; -5
  STA ZP_VELX
  JMP IRQ_CHK_F
IRQ_CHK_D:
  LDA IRQ_TMP
  AND #$02        ; Down
  BNE IRQ_CHK_F
  LDA #$05        ; +5
  STA ZP_VELX
IRQ_CHK_F:
  LDA IRQ_TMP
  AND #$10        ; Fire
  BNE IRQ_FIRE_UP
  LDA IRQ_FIRE
  BNE IRQ_DO_SID
  LDA #$01
  STA IRQ_FIRE
  INC ZP_PAL
  LDA ZP_PAL
  CMP #$03
  BCC IRQ_PAL_OK
  LDA #$00
  STA ZP_PAL
IRQ_PAL_OK:
  LDA #$01
  STA ZP_PAL_CHG
  LDA #$04
  STA ZP_VELY
  LDA #$02
  STA ZP_VELX
  JMP IRQ_DO_SID
IRQ_FIRE_UP:
  LDA #$00
  STA IRQ_FIRE

  ; SID Voice 1 arpeggio every 14 frames
IRQ_DO_SID:
  INC IRQ_BEAT
  LDA IRQ_BEAT
  CMP #14
  BCC IRQ_EXIT
  LDA #$00
  STA IRQ_BEAT
  LDX IRQ_NOTE
  LDA #$10
  STA SID_CTRL
  LDA SID_NOTES,X
  STA SID_FH
  LDA #$11
  STA SID_CTRL
  INX
  TXA
  AND #$07
  STA IRQ_NOTE

IRQ_EXIT:
  PLA
  TAY
  PLA
  TAX
  PLA
  RTI

; ---- PAINT NEON COLOR MATRICES ($0400-$07E7 AND $4400-$47E7) ----
APPLY_PALETTE:
  LDA #$04
  JSR FILL_PAL_AT
  LDA #$44
  JSR FILL_PAL_AT
  RTS

FILL_PAL_AT:
  STA ZP_PTR_HI
  LDA #$00
  STA ZP_PTR_LO
  LDA ZP_PAL
  ASL A
  ASL A
  ASL A
  TAX
  LDA #$05
  STA ZP_CNT
BAND_LP:
  LDA PAL_BANDS,X
  INX
  LDY #199
CELL_LP:
  STA (ZP_PTR_LO),Y
  DEY
  CPY #$FF
  BNE CELL_LP
  CLC
  LDA ZP_PTR_LO
  ADC #200
  STA ZP_PTR_LO
  BCC BAND_NO_INC
  INC ZP_PTR_HI
BAND_NO_INC:
  DEC ZP_CNT
  BNE BAND_LP
  RTS

; ---- COMPUTE 3D BASIS VECTORS (PRODUCT-TO-SUM, ZERO MULTIPLIES!) ----
COMPUTE_CUBE:
  LDA ZP_ANGY
  TAX
  LDA SIN_TBL,X
  EOR #$FF
  CLC
  ADC #$01
  STA ZP_WX
  TXA
  CLC
  ADC #64
  TAX
  LDA SIN_TBL,X
  STA ZP_UX

  LDA ZP_ANGX
  TAX
  LDA SIN_TBL,X
  STA ZP_VZ
  TXA
  CLC
  ADC #64
  TAX
  LDA SIN_TBL,X
  STA ZP_VY

  CLC
  LDA ZP_ANGY
  ADC ZP_ANGX
  TAX
  SEC
  LDA ZP_ANGY
  SBC ZP_ANGX
  TAY

  CLC
  LDA SIN_TBL,X
  ADC SIN_TBL,Y
  JSR ASR_A
  STA ZP_UZ

  SEC
  LDA SIN_TBL,Y
  SBC SIN_TBL,X
  JSR ASR_A
  STA ZP_WY

  TXA
  CLC
  ADC #64
  TAX
  TYA
  CLC
  ADC #64
  TAY

  SEC
  LDA SIN_TBL,X
  SBC SIN_TBL,Y
  JSR ASR_A
  STA ZP_UY

  CLC
  LDA SIN_TBL,Y
  ADC SIN_TBL,X
  JSR ASR_A
  STA ZP_WZ

  LDX #$00
VERT_LP:
  STX ZP_IDX

  TXA
  AND #$01
  BNE V_POS_X
  LDA ZP_UX
  JSR NEG_A
  STA ZP_RX
  LDA ZP_UY
  JSR NEG_A
  STA ZP_RY
  LDA ZP_UZ
  JSR NEG_A
  STA ZP_RZ
  JMP V_ADD_Y
V_POS_X:
  LDA ZP_UX
  STA ZP_RX
  LDA ZP_UY
  STA ZP_RY
  LDA ZP_UZ
  STA ZP_RZ

V_ADD_Y:
  LDA ZP_IDX
  AND #$02
  BNE V_POS_Y
  SEC
  LDA ZP_RY
  SBC ZP_VY
  STA ZP_RY
  SEC
  LDA ZP_RZ
  SBC ZP_VZ
  STA ZP_RZ
  JMP V_ADD_Z
V_POS_Y:
  CLC
  LDA ZP_RY
  ADC ZP_VY
  STA ZP_RY
  CLC
  LDA ZP_RZ
  ADC ZP_VZ
  STA ZP_RZ

V_ADD_Z:
  LDA ZP_IDX
  AND #$04
  BNE V_POS_Z
  SEC
  LDA ZP_RX
  SBC ZP_WX
  STA ZP_RX
  SEC
  LDA ZP_RY
  SBC ZP_WY
  STA ZP_RY
  SEC
  LDA ZP_RZ
  SBC ZP_WZ
  STA ZP_RZ
  JMP V_PROJECT
V_POS_Z:
  CLC
  LDA ZP_RX
  ADC ZP_WX
  STA ZP_RX
  CLC
  LDA ZP_RY
  ADC ZP_WY
  STA ZP_RY
  CLC
  LDA ZP_RZ
  ADC ZP_WZ
  STA ZP_RZ

V_PROJECT:
  LDA ZP_RZ
  EOR #$80
  TAY
  LDA PERSP_TBL,Y
  STA ZP_SCALE

  LDA ZP_RX
  JSR MUL_S8_U8_HI
  CLC
  ADC #128
  LDX ZP_IDX
  STA CUR_X,X

  LDA ZP_RY
  JSR MUL_S8_U8_HI
  CLC
  ADC #100
  LDX ZP_IDX
  STA CUR_Y,X

  INX
  CPX #$08
  BEQ VERT_DONE
  JMP VERT_LP
VERT_DONE:
  RTS

ASR_A:
  CMP #$80
  ROR A
  RTS

NEG_A:
  EOR #$FF
  CLC
  ADC #$01
  RTS

MUL_S8_U8_HI:
  STA ZP_M1
  LDA #$00
  STA ZP_SIGN
  LDA ZP_M1
  BPL MUL_POS
  JSR NEG_A
  STA ZP_M1
  LDA #$01
  STA ZP_SIGN
MUL_POS:
  LDA ZP_SCALE
  STA ZP_M2
  LDA #$00
  STA ZP_MHI
  LDY #$08
MUL_LP:
  LSR ZP_M1
  BCC MUL_NO_ADD
  CLC
  LDA ZP_MHI
  ADC ZP_M2
  STA ZP_MHI
MUL_NO_ADD:
  ROR ZP_MHI
  ROR ZP_MLO
  DEY
  BNE MUL_LP
  ASL ZP_MLO
  ROL ZP_MHI
  LDA ZP_MHI
  LDY ZP_SIGN
  BEQ MUL_DONE
  JSR NEG_A
MUL_DONE:
  RTS

; ---- DRAW ALL 12 EDGES ----
DRAW_EDGES_CUR:
  LDX #$00
EC_LP:
  STX ZP_IDX
  LDY EDGE_A,X
  LDA CUR_X,Y
  STA ZP_X0
  LDA CUR_Y,Y
  STA ZP_Y0
  LDY EDGE_B,X
  LDA CUR_X,Y
  STA ZP_X1
  LDA CUR_Y,Y
  STA ZP_Y1
  JSR DRAW_LINE
  LDX ZP_IDX
  INX
  CPX #12
  BNE EC_LP
  RTS

DRAW_EDGES_PREV0:
  LDX #$00
EP0_LP:
  STX ZP_IDX
  LDY EDGE_A,X
  LDA PREV0_X,Y
  STA ZP_X0
  LDA PREV0_Y,Y
  STA ZP_Y0
  LDY EDGE_B,X
  LDA PREV0_X,Y
  STA ZP_X1
  LDA PREV0_Y,Y
  STA ZP_Y1
  JSR DRAW_LINE
  LDX ZP_IDX
  INX
  CPX #12
  BNE EP0_LP
  RTS

DRAW_EDGES_PREV1:
  LDX #$00
EP1_LP:
  STX ZP_IDX
  LDY EDGE_A,X
  LDA PREV1_X,Y
  STA ZP_X0
  LDA PREV1_Y,Y
  STA ZP_Y0
  LDY EDGE_B,X
  LDA PREV1_X,Y
  STA ZP_X1
  LDA PREV1_Y,Y
  STA ZP_Y1
  JSR DRAW_LINE
  LDX ZP_IDX
  INX
  CPX #12
  BNE EP1_LP
  RTS

; ---- FAST 8-BIT DOUBLE-BUFFERED BRESENHAM LINE ----
DRAW_LINE:
  LDA ZP_X1
  SEC
  SBC ZP_X0
  BCS DX_POS
  EOR #$FF
  CLC
  ADC #$01
  STA ZP_DX
  LDA #$FF
  STA ZP_SX
  JMP DO_DY
DX_POS:
  STA ZP_DX
  LDA #$01
  STA ZP_SX

DO_DY:
  LDA ZP_Y1
  SEC
  SBC ZP_Y0
  BCS DY_POS
  EOR #$FF
  CLC
  ADC #$01
  STA ZP_DY
  LDA #$FF
  STA ZP_SY
  JMP CHK_MAJOR
DY_POS:
  STA ZP_DY
  LDA #$01
  STA ZP_SY

CHK_MAJOR:
  LDA ZP_DX
  CMP ZP_DY
  BCC Y_MAJOR

; ---- X-MAJOR BRESENHAM ----
X_MAJOR:
  LDA ZP_DX
  STA ZP_CNT
  LSR A
  STA ZP_ERR
  LDY ZP_Y0
  LDA ROW_LO,Y
  STA ZP_PTR_LO
  LDA ROW_HI,Y
  EOR ZP_PG_XOR
  STA ZP_PTR_HI
XM_LP:
  LDA ZP_X0
  AND #$F8
  TAY
  LDA ZP_X0
  AND #$07
  TAX
  LDA ZP_MODE
  BEQ XM_CLR
  LDA (ZP_PTR_LO),Y
  ORA BIT_MASK,X
  STA (ZP_PTR_LO),Y
  JMP XM_STEP
XM_CLR:
  LDA (ZP_PTR_LO),Y
  AND INV_MASK,X
  STA (ZP_PTR_LO),Y
XM_STEP:
  LDA ZP_CNT
  BNE XM_CONT
  RTS
XM_CONT:
  DEC ZP_CNT
  CLC
  LDA ZP_X0
  ADC ZP_SX
  STA ZP_X0
  SEC
  LDA ZP_ERR
  SBC ZP_DY
  BCS XM_NO_Y
  CLC
  ADC ZP_DX
  STA ZP_ERR
  CLC
  LDA ZP_Y0
  ADC ZP_SY
  STA ZP_Y0
  TAY
  LDA ROW_LO,Y
  STA ZP_PTR_LO
  LDA ROW_HI,Y
  EOR ZP_PG_XOR
  STA ZP_PTR_HI
  JMP XM_LP
XM_NO_Y:
  STA ZP_ERR
  JMP XM_LP

; ---- Y-MAJOR BRESENHAM ----
Y_MAJOR:
  LDA ZP_DY
  STA ZP_CNT
  LSR A
  STA ZP_ERR
YM_LP:
  LDY ZP_Y0
  LDA ROW_LO,Y
  STA ZP_PTR_LO
  LDA ROW_HI,Y
  EOR ZP_PG_XOR
  STA ZP_PTR_HI
  LDA ZP_X0
  AND #$F8
  TAY
  LDA ZP_X0
  AND #$07
  TAX
  LDA ZP_MODE
  BEQ YM_CLR
  LDA (ZP_PTR_LO),Y
  ORA BIT_MASK,X
  STA (ZP_PTR_LO),Y
  JMP YM_STEP
YM_CLR:
  LDA (ZP_PTR_LO),Y
  AND INV_MASK,X
  STA (ZP_PTR_LO),Y
YM_STEP:
  LDA ZP_CNT
  BEQ LINE_DONE
  DEC ZP_CNT
  CLC
  LDA ZP_Y0
  ADC ZP_SY
  STA ZP_Y0
  SEC
  LDA ZP_ERR
  SBC ZP_DX
  BCS YM_NO_X
  CLC
  ADC ZP_DY
  STA ZP_ERR
  CLC
  LDA ZP_X0
  ADC ZP_SX
  STA ZP_X0
  JMP YM_LP
YM_NO_X:
  STA ZP_ERR
  JMP YM_LP

LINE_DONE:
  RTS

; ---- TABLES ----
EDGE_A:
  .BYTE 0,1,3,2, 4,5,7,6, 0,1,2,3
EDGE_B:
  .BYTE 1,3,2,0, 5,7,6,4, 4,5,6,7

BIT_MASK:
  .BYTE $80,$40,$20,$10,$08,$04,$02,$01
INV_MASK:
  .BYTE $7F,$BF,$DF,$EF,$F7,$FB,$FD,$FE

RASTER_BAR:
  .BYTE $06,$06,$0E,$0E,$03,$03,$01,$01,$01,$03,$03,$0E,$0E,$06,$06,$00

PAL_BANDS:
  .BYTE $E0,$30,$10,$30,$E0, $00,$00,$00
  .BYTE $50,$D0,$70,$D0,$50, $00,$00,$00
  .BYTE $40,$A0,$70,$A0,$40, $00,$00,$00

SID_NOTES:
  .BYTE 14,18,21,28,21,18,16,21

${Bd(`SIN_TBL`,Vd)}

${Bd(`PERSP_TBL`,Hd)}

${Bd(`ROW_LO`,Wd)}

${Bd(`ROW_HI`,Gd)}
`,qd=`; *** C64 6502 RASTER BARS ***
; CLASSIC DEMOSCENE BORDER COPPER BARS

* = $C000

CHROUT = $FFD2
CLRSCR = $E544

START:
  JSR CLRSCR
  LDA #$00
  STA $D020
  STA $D021
  LDX #$00
PRINT_LP:
  LDA MSG,X
  BEQ LOOP
  JSR CHROUT
  INX
  BNE PRINT_LP

LOOP:
  LDA $D012
  CMP #110
  BNE LOOP
  LDX #$00
BAR_LP:
  LDA COLORS,X
  STA $D020
  STA $D021
  LDA $D012
WAIT_LN:
  CMP $D012
  BEQ WAIT_LN
  INX
  CPX #24
  BNE BAR_LP
  LDA #$00
  STA $D020
  STA $D021
  JMP LOOP

COLORS:
  .BYTE $06,$06,$0E,$0E,$03,$03,$01,$01
  .BYTE $07,$07,$08,$08,$0A,$0A,$02,$02
  .BYTE $04,$04,$06,$06,$0E,$0E,$03,$00

MSG:
  .BYTE 13,"   *** 6502 ASSEMBLY RASTER BARS ***",13
  .BYTE "   RUNNING AT $C000 (ESC TO BREAK)",13,0
`,Jd=`; ============================================================================
;   CODEVEMBER 2026 — "TTB" (YET ANOTHER C64 CRACK INTRO)
;   BY TTB & GEMINI 4 NEON
; ============================================================================
;   100% Pure MOS 6502/6510 Assembly for the Day 22 Commodore 64 Emulator
;
;   HOW TO RUN:
;     1. Copy this entire file and paste (Cmd+V / Ctrl+V) onto the C64 screen
;     2. Type: SYS 32768
;     (Or on the 1541 disk: LOAD "INTRO",8  then  RUN)
;
;   CONTROLS:
;     Arrows / WASD / TAC-2  -> Steer 3D wireframe cube spin
;     Space / Fire Button    -> Cycle neon vector palettes
;     Esc (RUN/STOP)         -> Break cleanly back to BASIC READY.
;
;   MEMORY MAP:
;     $0400-$07E7  Bank 0 Screen Matrix (Logo colors + Credits + Scroller + Cube colors)
;     $2000-$3F3F  Bank 0 Bitmap (Chrome CODEVEMBER logo + Cube/Stars Page 0)
;     $4400-$47E7  Bank 1 Screen Matrix (Cube/Stars colors)
;     $6000-$7F3F  Bank 1 Bitmap (Cube/Stars Page 1 - hardware double buffer)
;     $8000-$96FF  Cracktro 6502 code, 3-voice SID music, tables & chrome logo data
;
;   FEATURES:
;     * Giant sculpted 3D-beveled chrome "CODEVEMBER" bitmap logo + stripes
;     * VIC-II 5-way Raster IRQ split-screen (Bitmap / Text / Bitmap / Scroll)
;     * Animated copper/gold color-wash credits (DRAGON / FRONTIERS vibes)
;     * 3-layer parallax starfield + double-buffered 3D wireframe cube ($2000/$6000)
;     * Smooth 60 FPS 38-col hardware fine-scrolled cracktro scroller ($D016)
;     * Animated multi-color raster copper floor + top border raster bar
;     * 3-Voice 6581 SID Chiptune (Pulse Lead + Octave Saw Bass + Arp/Noise Drums)
; ============================================================================

* = $8000

; ---- Zero-Page Workspace (Main 3D + Parallax Loop) ----
ZP_ANGY    = $02
ZP_ANGX    = $03
ZP_VELY    = $04
ZP_VELX    = $05
ZP_UX      = $06
ZP_UY      = $07
ZP_UZ      = $08
ZP_VY      = $09
ZP_VZ      = $0A
ZP_WX      = $0B
ZP_WY      = $0C
ZP_WZ      = $0D
ZP_RX      = $0E
ZP_RY      = $0F
ZP_RZ      = $10
ZP_SCALE   = $11
ZP_M1      = $12
ZP_M2      = $13
ZP_MLO     = $14
ZP_MHI     = $15
ZP_SIGN    = $16
ZP_HASPRV0 = $17
ZP_MODE    = $18
ZP_PAL     = $19
ZP_PAL_CHG = $1A
ZP_BACKPG  = $1B
ZP_PG_XOR  = $1C
ZP_HASPRV1 = $1D
ZP_IDX     = $1E
ZP_SHOWBNK = $1F   ; $03 = Bank 0 ($2000), $02 = Bank 1 ($6000)

; Bresenham line state
ZP_X0      = $20
ZP_Y0      = $21
ZP_X1      = $22
ZP_Y1      = $23
ZP_DX      = $24
ZP_DY      = $25
ZP_SX      = $26
ZP_SY      = $27
ZP_ERR     = $28
ZP_CNT     = $29
ZP_PTR_LO  = $2A
ZP_PTR_HI  = $2B
ZP_SRC_LO  = $2C
ZP_SRC_HI  = $2D

; Projected 2D cube vertices (current + per-page previous)
CUR_X      = $30   ; $30..$37
CUR_Y      = $38   ; $38..$3F
PREV0_X    = $40   ; $40..$47
PREV0_Y    = $48   ; $48..$4F
PREV1_X    = $60   ; $60..$67
PREV1_Y    = $68   ; $68..$6F

; ---- Zero-Page Workspace (IRQ-only — completely isolated from Main Loop!) ----
IRQ_STATE  = $50   ; 0=Top, 1=Credits, 2=Cube, 3=Scroller, 4=Footer+Floor+SID
IRQ_TMP    = $51
IRQ_FIRE   = $52
ZP_SCRX    = $53   ; Hardware fine X-scroll 0..7
ZP_MSG_LO  = $54
ZP_MSG_HI  = $55
ZP_WASH    = $56   ; Color-wash animation phase
ZP_FLOOR   = $57   ; Bottom copper floor roll phase
ZP_FRAME   = $58   ; Frame counter
SID_TICK   = $59   ; Music sub-step tick (0..10 -> ~88 BPM vaporwave!)
SID_STEP   = $5A   ; Song step (0..63)
SID_ARP    = $5B   ; Slow cascading 4-note chord arpeggio phase (0..3)
SID_CHORD  = $5C   ; Current chord index * 4
SID_SNARE  = $5D   ; Non-zero while soft snare owns Voice 3
SID_ARPTK  = $5E   ; Arpeggio divider (steps every 6 frames -> dreamy harp!)
SID_VIB    = $5F   ; VHS tape-warble LFO phase (0..31)
SID_L1_LO  = $70   ; Base Voice 1 freq lo (for smooth tape-warble vibrato)
SID_L1_HI  = $71   ; Base Voice 1 freq hi

; Parallax star RAM arrays (page $02)
STAR_X     = $0200 ; 18 bytes: current X
STAR_O0    = $0220 ; 18 bytes: previous X drawn on Bank 0
STAR_O1    = $0240 ; 18 bytes: previous X drawn on Bank 1

; ---- Hardware Registers ----
IRQ_VEC_LO = $FFFE
IRQ_VEC_HI = $FFFF
VIC_D011   = $D011
VIC_RAST   = $D012
VIC_D016   = $D016
VIC_D018   = $D018
VIC_IRQ_ST = $D019
VIC_IRQ_EN = $D01A
VIC_BDR    = $D020
VIC_BG     = $D021
SID_V1_FL  = $D400
SID_V1_FH  = $D401
SID_V1_CR  = $D404
SID_V1_AD  = $D405
SID_V1_SR  = $D406
SID_V2_FL  = $D407
SID_V2_FH  = $D408
SID_V2_CR  = $D40B
SID_V2_AD  = $D40C
SID_V2_SR  = $D40D
SID_V3_FL  = $D40E
SID_V3_FH  = $D40F
SID_V3_CR  = $D412
SID_V3_AD  = $D413
SID_V3_SR  = $D414
SID_VOL    = $D418
CIA_JOY2   = $DC00
CIA2_BANK  = $DD00

; ============================================================================
;   INITIALIZATION
; ============================================================================
START:
  SEI
  LDA #$00
  STA VIC_BDR
  STA VIC_BG
  STA ZP_ANGY
  STA ZP_ANGX
  STA ZP_HASPRV0
  STA ZP_HASPRV1
  STA ZP_PAL
  STA ZP_PAL_CHG
  STA IRQ_STATE
  STA IRQ_FIRE
  STA ZP_WASH
  STA ZP_FLOOR
  STA ZP_FRAME
  STA SID_TICK
  STA SID_STEP
  STA SID_ARP
  STA SID_CHORD
  STA SID_SNARE
  STA SID_ARPTK
  STA SID_VIB
  STA SID_L1_LO
  STA SID_L1_HI

  LDA #$07
  STA ZP_SCRX
  LDA #$03
  STA ZP_VELY
  LDA #$02
  STA ZP_VELX

  ; Reset scrolltext pointer
  LDA #<SCROLL_DATA
  STA ZP_MSG_LO
  LDA #>SCROLL_DATA
  STA ZP_MSG_HI

  ; Clear Bank 0 ($2000-$3FFF) and Bank 1 ($6000-$7FFF) bitmaps
  LDA #$20
  JSR CLEAR_8KB
  LDA #$60
  JSR CLEAR_8KB

  ; Copy sculpted chrome "CODEVEMBER" bitmap logo (1600 bytes) into Bank 0 ($2000)
  JSR COPY_LOGO

  ; Setup Bank 0 & Bank 1 color matrices + Text Mode credits, scroller & footer
  JSR INIT_SCREEN_LAYOUT

  ; Initialize 18 parallax stars across 3 depth layers
  LDX #17
INIT_STARS:
  LDA STAR_INIT_X_TBL,X
  STA STAR_X,X
  STA STAR_O0,X
  STA STAR_O1,X
  DEX
  BPL INIT_STARS

  ; Show Bank 0 initially, draw first cube/star frame onto hidden Bank 1 ($6000)
  LDA #$03
  STA ZP_SHOWBNK
  STA CIA2_BANK
  LDA #$01
  STA ZP_BACKPG
  LDA #$40
  STA ZP_PG_XOR

  ; Switch VIC-II to Hi-Res Bitmap mode at top of screen
  LDA #$3B
  STA VIC_D011
  LDA #$08
  STA VIC_D016
  LDA #$18
  STA VIC_D018

  ; Initialize 3-Voice 6581 SID Synth (Warm Nostalgic Vaporwave Patch!)
  LDA #$0D
  STA SID_VOL
  ; Voice 1: Dreamy Bloom Triangle Lead (soft attack, lush sustain & long release)
  LDA #$2A
  STA SID_V1_AD
  LDA #$89
  STA SID_V1_SR
  ; Voice 2: Deep Warm Analog Vaporwave Bass (gentle sustain)
  LDA #$19
  STA SID_V2_AD
  LDA #$78
  STA SID_V2_SR
  ; Voice 3: Shimmering Maj7/Min9 Harp Pad & Soft Brushed Snare
  LDA #$18
  STA SID_V3_AD
  LDA #$47
  STA SID_V3_SR

  ; Install 5-Stage VIC-II Raster IRQ Multiplexer at $0314/$0315
  LDA #<RASTER_IRQ
  STA IRQ_VEC_LO
  LDA #>RASTER_IRQ
  STA IRQ_VEC_HI
  LDA #18
  STA VIC_RAST
  LDA #$01
  STA VIC_IRQ_ST
  STA VIC_IRQ_EN
  CLI

; ============================================================================
;   MAIN LOOP — DOUBLE-BUFFERED 3D WIREFRAME CUBE + 3-LAYER PARALLAX STARS
; ============================================================================
MAIN_LOOP:
  LDA ZP_PAL_CHG
  BEQ NO_PAL_UPD
  LDA #$00
  STA ZP_PAL_CHG
  JSR PAINT_ARENA_PALETTE
NO_PAL_UPD:

  ; 1. Compute rotated & perspective-projected 3D cube vertices
  JSR COMPUTE_CUBE

  ; 2. Erase previous cube edges & previous stars on the HIDDEN back buffer
  LDA ZP_BACKPG
  BNE ERASE_PG1

  JSR ERASE_STARS_PG0
  LDA ZP_HASPRV0
  BEQ DRAW_STAGE
  LDA #$00
  STA ZP_MODE
  JSR DRAW_EDGES_PREV0
  JMP DRAW_STAGE

ERASE_PG1:
  JSR ERASE_STARS_PG1
  LDA ZP_HASPRV1
  BEQ DRAW_STAGE
  LDA #$00
  STA ZP_MODE
  JSR DRAW_EDGES_PREV1

DRAW_STAGE:
  ; 3. Advance & draw 3-layer parallax starfield onto hidden back buffer
  JSR UPDATE_AND_DRAW_STARS

  ; 4. Draw all 12 fresh 3D wireframe cube edges onto hidden back buffer
  LDA #$01
  STA ZP_MODE
  JSR DRAW_EDGES_CUR

  ; 5. Save per-page PREV vertices and atomically flip ZP_SHOWBNK!
  LDA ZP_BACKPG
  BNE FINISH_PG1

  LDX #$07
CPY_P0:
  LDA CUR_X,X
  STA PREV0_X,X
  LDA CUR_Y,X
  STA PREV0_Y,X
  DEX
  BPL CPY_P0
  LDA #$01
  STA ZP_HASPRV0
  LDA #$03
  STA ZP_SHOWBNK    ; Atomic double-buffer swap -> show Bank 0 ($2000)
  LDA #$01
  STA ZP_BACKPG
  LDA #$40
  STA ZP_PG_XOR
  JMP ADVANCE_CUBE

FINISH_PG1:
  LDX #$07
CPY_P1:
  LDA CUR_X,X
  STA PREV1_X,X
  LDA CUR_Y,X
  STA PREV1_Y,X
  DEX
  BPL CPY_P1
  LDA #$01
  STA ZP_HASPRV1
  LDA #$02
  STA ZP_SHOWBNK    ; Atomic double-buffer swap -> show Bank 1 ($6000)
  LDA #$00
  STA ZP_BACKPG
  STA ZP_PG_XOR

ADVANCE_CUBE:
  CLC
  LDA ZP_ANGY
  ADC ZP_VELY
  STA ZP_ANGY
  CLC
  LDA ZP_ANGX
  ADC ZP_VELX
  STA ZP_ANGX

  JMP MAIN_LOOP

; ============================================================================
;   5-STAGE VIC-II RASTER IRQ MULTIPLEXER (60 HZ)
; ============================================================================
RASTER_IRQ:
  PHA
  TXA
  PHA
  TYA
  PHA

  LDA #$01
  STA VIC_IRQ_ST

  LDA IRQ_STATE
  BEQ STAGE0_TOP
  CMP #$01
  BEQ STAGE1_CREDITS
  CMP #$02
  BEQ STAGE2_CUBE
  CMP #$03
  BNE GO_STAGE4
  JMP STAGE3_SCROLL
GO_STAGE4:
  JMP STAGE4_FLOOR_AND_ENGINE

; ---- STAGE 0 (Line 18): Top Copper Bar + Chrome CODEVEMBER Logo (Bitmap Bank 0) ----
STAGE0_TOP:
  LDX #$00
TOP_BAR_LP:
  LDA TOP_RASTER_BAR,X
  STA VIC_BDR
  LDA VIC_RAST
TOP_WAIT_LN:
  CMP VIC_RAST
  BEQ TOP_WAIT_LN
  INX
  CPX #12
  BNE TOP_BAR_LP
  LDA #$00
  STA VIC_BDR
  STA VIC_BG

  ; Show Chrome Logo in Bank 0 Hi-Res Bitmap
  LDA #$03
  STA CIA2_BANK
  LDA #$3B
  STA VIC_D011
  LDA #$08
  STA VIC_D016
  LDA #$18
  STA VIC_D018

  LDA #$01
  STA IRQ_STATE
  LDA #90           ; Row 5 (y=40)
  STA VIC_RAST
  JMP IRQ_DONE

; ---- STAGE 1 (Line 90): Switch to Text Mode for Color-Wash Credits (Rows 5-6) ----
STAGE1_CREDITS:
  LDA #$03
  STA CIA2_BANK
  LDA #$1B          ; Standard Text Mode
  STA VIC_D011
  LDA #$08          ; 40-col, no scroll
  STA VIC_D016
  LDA #$14
  STA VIC_D018
  LDA #$00
  STA VIC_BG

  LDA #$02
  STA IRQ_STATE
  LDA #106          ; Row 7 (y=56)
  STA VIC_RAST
  JMP IRQ_DONE

; ---- STAGE 2 (Line 106): Switch to Double-Buffered Bitmap Mode (3D Cube + Stars) ----
STAGE2_CUBE:
  LDA ZP_SHOWBNK    ; Atomic Bank 0 ($03) or Bank 1 ($02)
  STA CIA2_BANK
  LDA #$3B          ; Hi-Res Bitmap Mode
  STA VIC_D011
  LDA #$08
  STA VIC_D016
  LDA #$18
  STA VIC_D018

  LDA #$03
  STA IRQ_STATE
  LDA #218          ; Row 21 (y=168)
  STA VIC_RAST
  JMP IRQ_DONE

; ---- STAGE 3 (Line 218): Full-Width Separator Line + 38-Col Smooth Fine-Scrolled Text (Row 22) ----
STAGE3_SCROLL:
  ; Switch to Bank 0 Text Mode first so the glowing divider slices cleanly across the full screen!
  LDA #$03
  STA CIA2_BANK
  LDA #$1B
  STA VIC_D011
  LDA #$14
  STA VIC_D018
  ; Glowing 2-scanline electric cyan/white divider bar
  LDA #$0E
  STA VIC_BDR
  STA VIC_BG
  LDA VIC_RAST
DIV_WAIT1:
  CMP VIC_RAST
  BEQ DIV_WAIT1
  LDA #$03
  STA VIC_BDR
  STA VIC_BG
  LDA VIC_RAST
DIV_WAIT2:
  CMP VIC_RAST
  BEQ DIV_WAIT2
  LDA #$00
  STA VIC_BDR
  STA VIC_BG

  ; Enable authentic 38-col VIC-II fine X-scroll ($D016 = 0..7) for Row 22 scroller
  LDA ZP_SCRX
  AND #$07
  STA VIC_D016

  LDA #$04
  STA IRQ_STATE
  LDA #236          ; Below Row 22 scroller (y=186)
  STA VIC_RAST
  JMP IRQ_DONE

; ---- STAGE 4 (Line 236): Static Footer + Animated Copper Floor + Scroll + 3-Voice SID ----
STAGE4_FLOOR_AND_ENGINE:
  ; Restore non-scrolling 40-col Text Mode for Row 24 (- MUSIC & CODE BY THEO / 6502 -)
  LDA #$08
  STA VIC_D016

  ; Wait for bottom border (line 250) and draw animated rolling DRAGON-style copper floor!
WAIT_FLOOR:
  LDA VIC_RAST
  CMP #250
  BCC WAIT_FLOOR

  LDX #$00
  LDY ZP_FLOOR
FLOOR_LP:
  LDA FLOOR_PAL,Y
  STA VIC_BDR
  LDA VIC_RAST
FLOOR_WAIT_LN:
  CMP VIC_RAST
  BEQ FLOOR_WAIT_LN
  INY
  TYA
  AND #$1F
  TAY
  INX
  CPX #22
  BNE FLOOR_LP
  LDA #$00
  STA VIC_BDR

  ; ---- 60HZ FRAME UPDATES ----
  INC ZP_FRAME
  LDA ZP_FRAME
  AND #$01
  BNE SKIP_FLOOR_ROLL
  INC ZP_FLOOR
  LDA ZP_FLOOR
  AND #$1F
  STA ZP_FLOOR
SKIP_FLOOR_ROLL:

  ; 1. Smooth 1px/frame Hardware Scroller (Row 22 = $0400 + 880 = $0770)
  DEC ZP_SCRX
  BPL SCROLL_FINE_OK
  LDA #$07
  STA ZP_SCRX
  ; Shift all 39 visible chars left by 1
  LDX #$00
SHIFT_SCR_LP:
  LDA $0771,X
  STA $0770,X
  INX
  CPX #39
  BNE SHIFT_SCR_LP
  ; Pull next screen code from SCROLL_DATA
  LDY #$00
  LDA (ZP_MSG_LO),Y
  CMP #$FF
  BNE PUT_SCR_CHAR
  LDA #<SCROLL_DATA
  STA ZP_MSG_LO
  LDA #>SCROLL_DATA
  STA ZP_MSG_HI
  LDA (ZP_MSG_LO),Y
PUT_SCR_CHAR:
  STA $0797         ; Rightmost column of Row 22 ($0770 + 39)
  INC ZP_MSG_LO
  BNE SCROLL_FINE_OK
  INC ZP_MSG_HI
SCROLL_FINE_OK:

  ; 2. Animated Metallic Copper/Gold Color-Wash on Credits (Rows 5-6) & Neon Wave on Scroller (Row 22)
  INC ZP_WASH
  LDA ZP_WASH
  LSR A
  TAX
  LDY #$00
WASH_LP:
  TXA
  AND #$1F
  STA IRQ_TMP
  TXA
  PHA
  LDX IRQ_TMP
  LDA COPPER_WASH,X
  STA $D8C8,Y       ; Row 5 Color RAM ($D800 + 5*40)
  LDA GOLD_WASH,X
  STA $D8F0,Y       ; Row 6 Color RAM ($D800 + 6*40)
  LDA SCROLL_WASH,X
  STA $DB70,Y       ; Row 22 Color RAM ($D800 + 22*40)
  PLA
  TAX
  INX
  INY
  CPY #40
  BNE WASH_LP

  ; 3. Poll Suncom TAC-2 Joystick ($DC00)
  JSR IRQ_POLL_JOY

  ; 4. Play 3-Voice 6581 SID Chiptune!
  JSR PLAY_SID_MUSIC

  ; Rearm Stage 0 for next frame
  LDA #$00
  STA IRQ_STATE
  LDA #18
  STA VIC_RAST

IRQ_DONE:
  PLA
  TAY
  PLA
  TAX
  PLA
  RTI

; ============================================================================
;   3-VOICE 6581 SID VAPORWAVE ENGINE (~88 BPM SUNSET NOSTALGIA)
;   Voice 1: Dreamy triangle lead + VHS tape-warble vibrato LFO
;   Voice 2: Deep warm analog sawtooth bass with lazy sustain
;   Voice 3: Slow cascading Maj7/Min9 harp arpeggio + soft brushed snare
; ============================================================================
PLAY_SID_MUSIC:
  ; ---- Gentle VHS Tape-Warble Vibrato on Voice 1 Lead ----
  LDA SID_L1_HI
  BEQ SKIP_VIB
  LDA ZP_FRAME
  AND #$01
  BNE SKIP_VIB
  INC SID_VIB
  LDA SID_VIB
  AND #$1F
  STA SID_VIB
  TAX
  LDA VIB_TBL,X
  BPL VIB_POS
  CLC
  ADC SID_L1_LO
  STA SID_V1_FL
  LDA SID_L1_HI
  BCS VIB_HI_OK
  SEC
  SBC #$01
  JMP VIB_HI_OK
VIB_POS:
  CLC
  ADC SID_L1_LO
  STA SID_V1_FL
  LDA SID_L1_HI
  ADC #$00
VIB_HI_OK:
  STA SID_V1_FH
SKIP_VIB:

  ; ---- Slow Cascading Dreamy 4-Note Chord Harp on Voice 3 ----
  LDA SID_SNARE
  BEQ DO_DREAM_ARP
  DEC SID_SNARE
  BNE CHECK_STEP
  LDA #$10          ; Release brushed snare cleanly
  STA SID_V3_CR
  JMP CHECK_STEP

DO_DREAM_ARP:
  DEC SID_ARPTK
  BPL CHECK_STEP
  LDA #$06          ; Gentle cascading harp note every 7 frames
  STA SID_ARPTK
  LDA SID_CHORD
  CLC
  ADC SID_ARP
  TAX
  LDA #$10
  STA SID_V3_CR
  LDA ARP_LO,X
  STA SID_V3_FL
  LDA ARP_HI,X
  STA SID_V3_FH
  LDA #$11          ; Soft shimmering triangle harp pluck!
  STA SID_V3_CR
  INC SID_ARP
  LDA SID_ARP
  AND #$03          ; 4-note lush Maj7/Min9 chord cycle
  STA SID_ARP

CHECK_STEP:
  ; Advance nostalgic 8th-note sequencer every 11 frames (~88 BPM vaporwave groove)
  DEC SID_TICK
  BMI DO_SONG_STEP
  RTS
DO_SONG_STEP:
  LDA #10
  STA SID_TICK

  LDX SID_STEP

  ; ---- Voice 1: Dreamy Sustained Lead (0=HOLD, 1=SOFT REST, else new note) ----
  LDA LEAD_HI,X
  BNE V1_NEW_NOTE
  LDA LEAD_LO,X
  BEQ DO_VOICE2     ; 0 = sustain/hold current dreamy note!
  ; 1 = soft rest/breath
  LDA #$10
  STA SID_V1_CR
  LDA #$00
  STA SID_L1_HI
  JMP DO_VOICE2
V1_NEW_NOTE:
  LDA #$10          ; Gate off triangle
  STA SID_V1_CR
  LDA LEAD_LO,X
  STA SID_L1_LO
  STA SID_V1_FL
  LDA LEAD_HI,X
  STA SID_L1_HI
  STA SID_V1_FH
  LDA #$11          ; Gate ON dreamy triangle lead!
  STA SID_V1_CR

  ; ---- Voice 2: Deep Warm Analog Vaporwave Bass (0=HOLD) ----
DO_VOICE2:
  LDA BASS_HI,X
  BEQ DO_VOICE3     ; 0 = hold warm sustained bass note!
  LDA #$20          ; Gate off sawtooth
  STA SID_V2_CR
  LDA BASS_LO,X
  STA SID_V2_FL
  LDA BASS_HI,X
  STA SID_V2_FH
  LDA #$21          ; Gate ON warm lowpassed analog bass!
  STA SID_V2_CR

  ; ---- Voice 3: Update 8-Bar Maj7/Min9 Chord + Soft Brushed Snare on Beat 4 ----
DO_VOICE3:
  ; Chord index = (SID_STEP >> 3) * 4
  TXA
  LSR A
  LSR A
  LSR A
  ASL A
  ASL A
  STA SID_CHORD

  ; Soft lo-fi vaporwave brushed snare on steps 4, 12, 20, 28, ... (step & 7 == 4)
  TXA
  AND #$07
  CMP #$04
  BNE NEXT_SONG_STEP
  LDA #$80
  STA SID_V3_CR
  LDA #$00
  STA SID_V3_FL
  LDA #$14          ; Warm low-pitched lo-fi LinnDrum brush snare
  STA SID_V3_FH
  LDA #$81
  STA SID_V3_CR
  LDA #$06
  STA SID_SNARE

NEXT_SONG_STEP:
  INX
  TXA
  AND #$3F          ; 64-step 8-bar sunset loop
  STA SID_STEP
SID_RET:
  RTS

; ============================================================================
;   TAC-2 JOYSTICK POLL ($DC00)
; ============================================================================
IRQ_POLL_JOY:
  LDA CIA_JOY2
  STA IRQ_TMP
  AND #$04
  BNE J_CHK_R
  LDA #$FB          ; -5
  STA ZP_VELY
  JMP J_CHK_U
J_CHK_R:
  LDA IRQ_TMP
  AND #$08
  BNE J_CHK_U
  LDA #$05          ; +5
  STA ZP_VELY
J_CHK_U:
  LDA IRQ_TMP
  AND #$01
  BNE J_CHK_D
  LDA #$FC          ; -4
  STA ZP_VELX
  JMP J_CHK_F
J_CHK_D:
  LDA IRQ_TMP
  AND #$02
  BNE J_CHK_F
  LDA #$04          ; +4
  STA ZP_VELX
J_CHK_F:
  LDA IRQ_TMP
  AND #$10
  BNE J_FIRE_UP
  LDA IRQ_FIRE
  BNE J_DONE
  LDA #$01
  STA IRQ_FIRE
  INC ZP_PAL
  LDA ZP_PAL
  CMP #$03
  BCC J_PAL_OK
  LDA #$00
  STA ZP_PAL
J_PAL_OK:
  LDA #$01
  STA ZP_PAL_CHG
  LDA #$03
  STA ZP_VELY
  LDA #$02
  STA ZP_VELX
  RTS
J_FIRE_UP:
  LDA #$00
  STA IRQ_FIRE
J_DONE:
  RTS

; ============================================================================
;   3-LAYER PARALLAX STARFIELD (DOUBLE-BUFFERED ON BANK 0 & BANK 1)
; ============================================================================
ERASE_STARS_PG0:
  LDX #17
ES0_LP:
  STX ZP_IDX
  LDA STAR_O0,X
  STA ZP_X0
  LDA STAR_Y_TBL,X
  STA ZP_Y0
  JSR CLEAR_STAR_PX
  LDX ZP_IDX
  DEX
  BPL ES0_LP
  RTS

ERASE_STARS_PG1:
  LDX #17
ES1_LP:
  STX ZP_IDX
  LDA STAR_O1,X
  STA ZP_X0
  LDA STAR_Y_TBL,X
  STA ZP_Y0
  JSR CLEAR_STAR_PX
  LDX ZP_IDX
  DEX
  BPL ES1_LP
  RTS

UPDATE_AND_DRAW_STARS:
  LDX #17
US_LP:
  STX ZP_IDX
  ; Advance star left by its parallax layer speed (1, 2, or 3 px)
  SEC
  LDA STAR_X,X
  SBC STAR_SPD_TBL,X
  STA STAR_X,X
  STA ZP_X0
  ; Store into current back-buffer's old-X array for spotless next erase
  LDA ZP_BACKPG
  BNE SAVE_O1
  LDA ZP_X0
  STA STAR_O0,X
  JMP PLOT_STAR
SAVE_O1:
  LDA ZP_X0
  STA STAR_O1,X
PLOT_STAR:
  LDA STAR_Y_TBL,X
  STA ZP_Y0
  JSR SET_STAR_PX
  LDX ZP_IDX
  DEX
  BPL US_LP
  RTS

; Set 1px star (or 2px streak for fast foreground layer!) at (ZP_X0, ZP_Y0)
SET_STAR_PX:
  LDY ZP_Y0
  LDA ROW_LO,Y
  STA ZP_PTR_LO
  LDA ROW_HI,Y
  EOR ZP_PG_XOR
  STA ZP_PTR_HI
  LDA ZP_X0
  AND #$F8
  TAY
  LDA ZP_X0
  AND #$07
  TAX
  LDA (ZP_PTR_LO),Y
  ORA BIT_MASK,X
  STA (ZP_PTR_LO),Y
  RTS

CLEAR_STAR_PX:
  LDY ZP_Y0
  LDA ROW_LO,Y
  STA ZP_PTR_LO
  LDA ROW_HI,Y
  EOR ZP_PG_XOR
  STA ZP_PTR_HI
  LDA ZP_X0
  AND #$F8
  TAY
  LDA ZP_X0
  AND #$07
  TAX
  LDA (ZP_PTR_LO),Y
  AND INV_MASK,X
  STA (ZP_PTR_LO),Y
  RTS

; ============================================================================
;   INIT HELPERS: CLEAR BITMAP, COPY CHROME LOGO, COLOR MATRICES & TEXT ROWS
; ============================================================================
CLEAR_8KB:
  STA ZP_PTR_HI
  LDA #$00
  STA ZP_PTR_LO
  LDX #$20
C8_PG:
  LDY #$00
  LDA #$00
C8_BT:
  STA (ZP_PTR_LO),Y
  INY
  BNE C8_BT
  INC ZP_PTR_HI
  DEX
  BNE C8_PG
  RTS

; Copy 1600 bytes (6 pages + 64 bytes) from LOGO_BITMAP -> $2000
COPY_LOGO:
  LDA #<LOGO_BITMAP
  STA ZP_SRC_LO
  LDA #>LOGO_BITMAP
  STA ZP_SRC_HI
  LDA #$00
  STA ZP_PTR_LO
  LDA #$20
  STA ZP_PTR_HI
  LDX #$06          ; 6 full pages = 1536 bytes
CL_PG:
  LDY #$00
CL_BT:
  LDA (ZP_SRC_LO),Y
  STA (ZP_PTR_LO),Y
  INY
  BNE CL_BT
  INC ZP_SRC_HI
  INC ZP_PTR_HI
  DEX
  BNE CL_PG
  ; Remaining 64 bytes
  LDY #63
CL_REM:
  LDA (ZP_SRC_LO),Y
  STA (ZP_PTR_LO),Y
  DEY
  BPL CL_REM
  RTS

INIT_SCREEN_LAYOUT:
  ; 1. Paint Chrome Logo color matrix (Rows 0-4 in Bank 0 $0400-$04C7)
  LDX #39
LOGO_COL_LP:
  LDA #$10          ; Row 0: White on Black
  STA $0400,X
  LDA #$30          ; Row 1: Cyan on Black
  STA $0428,X
  LDA #$10          ; Row 2: Gleaming White Horizon
  STA $0450,X
  LDA #$E0          ; Row 3: Light Blue Chrome
  STA $0478,X
  LDA #$60          ; Row 4: Deep Blue Reflection
  STA $04A0,X
  DEX
  BPL LOGO_COL_LP

  ; 2. Populate Text Mode Credits (Rows 5-6), Blank Scroller (Row 22), Static Footer (Row 24)
  LDX #39
TXT_INIT_LP:
  LDA CREDIT1_TXT,X
  STA $04C8,X       ; Row 5 ($0400 + 200)
  LDA CREDIT2_TXT,X
  STA $04F0,X       ; Row 6 ($0400 + 240)
  LDA #$20          ; Space
  STA $0748,X       ; Row 21 (under divider)
  STA $0770,X       ; Row 22 (scroller)
  STA $0798,X       ; Row 23 (blank gap)
  LDA FOOTER_TXT,X
  STA $07C0,X       ; Row 24 (- MUSIC & CODE BY THEO / 6502 -)
  LDA #$0E          ; Light blue footer text color
  STA $DBC0,X       ; Row 24 Color RAM
  DEX
  BPL TXT_INIT_LP

  ; 3. Paint Cube + Parallax Arena Color Matrix (Rows 7-20 in BOTH Bank 0 & Bank 1!)
  JSR PAINT_ARENA_PALETTE
  RTS

; Paint Rows 7-20 ($0518-$0747 and $4518-$4747) with selected neon vertical gradient!
PAINT_ARENA_PALETTE:
  LDA #$05
  JSR FILL_ARENA_AT
  LDA #$45
  JSR FILL_ARENA_AT
  RTS

FILL_ARENA_AT:
  STA ZP_PTR_HI
  LDA #$18
  STA ZP_PTR_LO
  LDA ZP_PAL
  ASL A
  ASL A
  ASL A
  TAX
  LDA #$07          ; 7 bands of 2 char rows (80 cells each) = 14 rows (Rows 7..20)
  STA ZP_CNT
AR_BAND:
  LDA ARENA_PALS,X
  INX
  LDY #79
AR_CELL:
  STA (ZP_PTR_LO),Y
  DEY
  BPL AR_CELL
  CLC
  LDA ZP_PTR_LO
  ADC #80
  STA ZP_PTR_LO
  BCC AR_NO_HI
  INC ZP_PTR_HI
AR_NO_HI:
  DEC ZP_CNT
  BNE AR_BAND
  RTS

; ============================================================================
;   3D PRODUCT-TO-SUM ROTATION + PERSPECTIVE PROJECTION (CENTER Y = 112)
; ============================================================================
COMPUTE_CUBE:
  LDA ZP_ANGY
  TAX
  LDA SIN_TBL,X
  EOR #$FF
  CLC
  ADC #$01
  STA ZP_WX
  TXA
  CLC
  ADC #64
  TAX
  LDA SIN_TBL,X
  STA ZP_UX

  LDA ZP_ANGX
  TAX
  LDA SIN_TBL,X
  STA ZP_VZ
  TXA
  CLC
  ADC #64
  TAX
  LDA SIN_TBL,X
  STA ZP_VY

  CLC
  LDA ZP_ANGY
  ADC ZP_ANGX
  TAX
  SEC
  LDA ZP_ANGY
  SBC ZP_ANGX
  TAY

  CLC
  LDA SIN_TBL,X
  ADC SIN_TBL,Y
  JSR ASR_A
  STA ZP_UZ

  SEC
  LDA SIN_TBL,Y
  SBC SIN_TBL,X
  JSR ASR_A
  STA ZP_WY

  TXA
  CLC
  ADC #64
  TAX
  TYA
  CLC
  ADC #64
  TAY

  SEC
  LDA SIN_TBL,X
  SBC SIN_TBL,Y
  JSR ASR_A
  STA ZP_UY

  CLC
  LDA SIN_TBL,Y
  ADC SIN_TBL,X
  JSR ASR_A
  STA ZP_WZ

  LDX #$00
VERT_LP:
  STX ZP_IDX

  TXA
  AND #$01
  BNE V_POS_X
  LDA ZP_UX
  JSR NEG_A
  STA ZP_RX
  LDA ZP_UY
  JSR NEG_A
  STA ZP_RY
  LDA ZP_UZ
  JSR NEG_A
  STA ZP_RZ
  JMP V_ADD_Y
V_POS_X:
  LDA ZP_UX
  STA ZP_RX
  LDA ZP_UY
  STA ZP_RY
  LDA ZP_UZ
  STA ZP_RZ

V_ADD_Y:
  LDA ZP_IDX
  AND #$02
  BNE V_POS_Y
  SEC
  LDA ZP_RY
  SBC ZP_VY
  STA ZP_RY
  SEC
  LDA ZP_RZ
  SBC ZP_VZ
  STA ZP_RZ
  JMP V_ADD_Z
V_POS_Y:
  CLC
  LDA ZP_RY
  ADC ZP_VY
  STA ZP_RY
  CLC
  LDA ZP_RZ
  ADC ZP_VZ
  STA ZP_RZ

V_ADD_Z:
  LDA ZP_IDX
  AND #$04
  BNE V_POS_Z
  SEC
  LDA ZP_RX
  SBC ZP_WX
  STA ZP_RX
  SEC
  LDA ZP_RY
  SBC ZP_WY
  STA ZP_RY
  SEC
  LDA ZP_RZ
  SBC ZP_WZ
  STA ZP_RZ
  JMP V_PROJECT
V_POS_Z:
  CLC
  LDA ZP_RX
  ADC ZP_WX
  STA ZP_RX
  CLC
  LDA ZP_RY
  ADC ZP_WY
  STA ZP_RY
  CLC
  LDA ZP_RZ
  ADC ZP_WZ
  STA ZP_RZ

V_PROJECT:
  LDA ZP_RZ
  EOR #$80
  TAY
  LDA PERSP_TBL,Y
  STA ZP_SCALE

  LDA ZP_RX
  JSR MUL_S8_U8_HI
  CLC
  ADC #128
  LDX ZP_IDX
  STA CUR_X,X

  LDA ZP_RY
  JSR MUL_S8_U8_HI
  CLC
  ADC #112          ; Centered cleanly inside Rows 7..20 (y=56..167)!
  LDX ZP_IDX
  STA CUR_Y,X

  INX
  CPX #$08
  BEQ VERT_DONE
  JMP VERT_LP
VERT_DONE:
  RTS

ASR_A:
  CMP #$80
  ROR A
  RTS

NEG_A:
  EOR #$FF
  CLC
  ADC #$01
  RTS

MUL_S8_U8_HI:
  STA ZP_M1
  LDA #$00
  STA ZP_SIGN
  LDA ZP_M1
  BPL MUL_POS
  JSR NEG_A
  STA ZP_M1
  LDA #$01
  STA ZP_SIGN
MUL_POS:
  LDA ZP_SCALE
  STA ZP_M2
  LDA #$00
  STA ZP_MHI
  LDY #$08
MUL_LP:
  LSR ZP_M1
  BCC MUL_NO_ADD
  CLC
  LDA ZP_MHI
  ADC ZP_M2
  STA ZP_MHI
MUL_NO_ADD:
  ROR ZP_MHI
  ROR ZP_MLO
  DEY
  BNE MUL_LP
  ASL ZP_MLO
  ROL ZP_MHI
  LDA ZP_MHI
  LDY ZP_SIGN
  BEQ MUL_DONE
  JSR NEG_A
MUL_DONE:
  RTS

; ============================================================================
;   FAST 8-BIT DOUBLE-BUFFERED BRESENHAM LINE RENDERER
; ============================================================================
DRAW_EDGES_CUR:
  LDX #$00
EC_LP:
  STX ZP_IDX
  LDY EDGE_A,X
  LDA CUR_X,Y
  STA ZP_X0
  LDA CUR_Y,Y
  STA ZP_Y0
  LDY EDGE_B,X
  LDA CUR_X,Y
  STA ZP_X1
  LDA CUR_Y,Y
  STA ZP_Y1
  JSR DRAW_LINE
  LDX ZP_IDX
  INX
  CPX #12
  BNE EC_LP
  RTS

DRAW_EDGES_PREV0:
  LDX #$00
EP0_LP:
  STX ZP_IDX
  LDY EDGE_A,X
  LDA PREV0_X,Y
  STA ZP_X0
  LDA PREV0_Y,Y
  STA ZP_Y0
  LDY EDGE_B,X
  LDA PREV0_X,Y
  STA ZP_X1
  LDA PREV0_Y,Y
  STA ZP_Y1
  JSR DRAW_LINE
  LDX ZP_IDX
  INX
  CPX #12
  BNE EP0_LP
  RTS

DRAW_EDGES_PREV1:
  LDX #$00
EP1_LP:
  STX ZP_IDX
  LDY EDGE_A,X
  LDA PREV1_X,Y
  STA ZP_X0
  LDA PREV1_Y,Y
  STA ZP_Y0
  LDY EDGE_B,X
  LDA PREV1_X,Y
  STA ZP_X1
  LDA PREV1_Y,Y
  STA ZP_Y1
  JSR DRAW_LINE
  LDX ZP_IDX
  INX
  CPX #12
  BNE EP1_LP
  RTS

DRAW_LINE:
  LDA ZP_X1
  SEC
  SBC ZP_X0
  BCS DX_POS
  EOR #$FF
  CLC
  ADC #$01
  STA ZP_DX
  LDA #$FF
  STA ZP_SX
  JMP DO_DY
DX_POS:
  STA ZP_DX
  LDA #$01
  STA ZP_SX

DO_DY:
  LDA ZP_Y1
  SEC
  SBC ZP_Y0
  BCS DY_POS
  EOR #$FF
  CLC
  ADC #$01
  STA ZP_DY
  LDA #$FF
  STA ZP_SY
  JMP CHK_MAJOR
DY_POS:
  STA ZP_DY
  LDA #$01
  STA ZP_SY

CHK_MAJOR:
  LDA ZP_DX
  CMP ZP_DY
  BCC Y_MAJOR

X_MAJOR:
  LDA ZP_DX
  STA ZP_CNT
  LSR A
  STA ZP_ERR
  LDY ZP_Y0
  LDA ROW_LO,Y
  STA ZP_PTR_LO
  LDA ROW_HI,Y
  EOR ZP_PG_XOR
  STA ZP_PTR_HI
XM_LP:
  LDA ZP_X0
  AND #$F8
  TAY
  LDA ZP_X0
  AND #$07
  TAX
  LDA ZP_MODE
  BEQ XM_CLR
  LDA (ZP_PTR_LO),Y
  ORA BIT_MASK,X
  STA (ZP_PTR_LO),Y
  JMP XM_STEP
XM_CLR:
  LDA (ZP_PTR_LO),Y
  AND INV_MASK,X
  STA (ZP_PTR_LO),Y
XM_STEP:
  LDA ZP_CNT
  BNE XM_CONT
  RTS
XM_CONT:
  DEC ZP_CNT
  CLC
  LDA ZP_X0
  ADC ZP_SX
  STA ZP_X0
  SEC
  LDA ZP_ERR
  SBC ZP_DY
  BCS XM_NO_Y
  CLC
  ADC ZP_DX
  STA ZP_ERR
  CLC
  LDA ZP_Y0
  ADC ZP_SY
  STA ZP_Y0
  TAY
  LDA ROW_LO,Y
  STA ZP_PTR_LO
  LDA ROW_HI,Y
  EOR ZP_PG_XOR
  STA ZP_PTR_HI
  JMP XM_LP
XM_NO_Y:
  STA ZP_ERR
  JMP XM_LP

Y_MAJOR:
  LDA ZP_DY
  STA ZP_CNT
  LSR A
  STA ZP_ERR
YM_LP:
  LDY ZP_Y0
  LDA ROW_LO,Y
  STA ZP_PTR_LO
  LDA ROW_HI,Y
  EOR ZP_PG_XOR
  STA ZP_PTR_HI
  LDA ZP_X0
  AND #$F8
  TAY
  LDA ZP_X0
  AND #$07
  TAX
  LDA ZP_MODE
  BEQ YM_CLR
  LDA (ZP_PTR_LO),Y
  ORA BIT_MASK,X
  STA (ZP_PTR_LO),Y
  JMP YM_STEP
YM_CLR:
  LDA (ZP_PTR_LO),Y
  AND INV_MASK,X
  STA (ZP_PTR_LO),Y
YM_STEP:
  LDA ZP_CNT
  BEQ LINE_DONE
  DEC ZP_CNT
  CLC
  LDA ZP_Y0
  ADC ZP_SY
  STA ZP_Y0
  SEC
  LDA ZP_ERR
  SBC ZP_DX
  BCS YM_NO_X
  CLC
  ADC ZP_DY
  STA ZP_ERR
  CLC
  LDA ZP_X0
  ADC ZP_SX
  STA ZP_X0
  JMP YM_LP
YM_NO_X:
  STA ZP_ERR
  JMP YM_LP
LINE_DONE:
  RTS

; ============================================================================
;   DATA TABLES — PALETTES, RASTER BARS, TEXT, 3-VOICE SID SONG & CHROME LOGO
; ============================================================================
EDGE_A:
  .BYTE 0,1,3,2, 4,5,7,6, 0,1,2,3
EDGE_B:
  .BYTE 1,3,2,0, 5,7,6,4, 4,5,6,7

BIT_MASK:
  .BYTE $80,$40,$20,$10,$08,$04,$02,$01
INV_MASK:
  .BYTE $7F,$BF,$DF,$EF,$F7,$FB,$FD,$FE

; Top border chrome-blue copper bar (12 scanlines)
TOP_RASTER_BAR:
  .BYTE $06,$06,$0E,$03,$01,$01,$03,$0E,$06,$06,$00,$00

; Animated rolling DRAGON-inspired warm/cool copper floor (32-entry looping table)
FLOOR_PAL:
  .BYTE $06,$0E,$03,$01,$07,$08,$09,$02,$08,$07,$01,$03,$0E,$06,$00,$00
  .BYTE $04,$0A,$07,$01,$0D,$05,$03,$0E,$06,$04,$0A,$07,$01,$03,$0E,$06

; 32-entry metallic color-wash tables for credits & scroller!
COPPER_WASH:
  .BYTE $0B,$0C,$0F,$01,$01,$0F,$07,$08,$09,$08,$07,$01,$0F,$0C,$0B,$0C
  .BYTE $0F,$01,$03,$0E,$06,$0E,$03,$01,$0F,$07,$08,$0A,$07,$01,$0F,$0C

GOLD_WASH:
  .BYTE $09,$08,$0A,$07,$01,$07,$0A,$08,$09,$0B,$0C,$0F,$01,$0F,$0C,$0B
  .BYTE $09,$08,$07,$01,$01,$07,$08,$09,$06,$0E,$03,$01,$03,$0E,$06,$09

; Extend-inspired vivid neon green/yellow/white scroller wash!
SCROLL_WASH:
  .BYTE $05,$05,$0D,$0D,$07,$01,$01,$07,$0D,$0D,$05,$05,$03,$03,$01,$07
  .BYTE $08,$0A,$07,$01,$0D,$0D,$05,$05,$0D,$07,$01,$07,$0D,$05,$03,$0E

; 3 selectable neon bitmap color gradients for Rows 7..20 (7 bands of 2 rows each)
ARENA_PALS:
  ; Theme 0: Cyber Cyan / White / Electric Blue
  .BYTE $60,$E0,$30,$10,$30,$E0,$60,$00
  ; Theme 1: Extend Phosphor Green / Yellow / White
  .BYTE $50,$D0,$70,$10,$70,$D0,$50,$00
  ; Theme 2: Blazon Synth Purple / Peach / White
  .BYTE $40,$A0,$70,$10,$70,$A0,$40,$00

STAR_INIT_X_TBL:
  .BYTE $0C,$36,$62,$8E,$BC,$E8,$1A,$48,$76,$A6,$D2,$F6,$28,$58,$86,$B2,$DC,$08
STAR_Y_TBL:
  .BYTE $3C,$4E,$60,$76,$8A,$9E,$42,$56,$6A,$7E,$92,$A2,$48,$5C,$70,$84,$98,$3E
STAR_SPD_TBL:
  .BYTE $01,$01,$01,$01,$01,$01,$02,$02,$02,$02,$02,$02,$03,$03,$03,$03,$03,$03

CREDIT1_TXT:
  .BYTE $20,$20,$20,$20,$20,$20,$20,$14,$14,$02,$20,$20,$2A,$20,$20,$19,$05,$14,$20,$01
  .BYTE $0E,$0F,$14,$08,$05,$12,$20,$09,$0E,$14,$12,$0F,$20,$20,$20,$20,$20,$20,$20,$20
CREDIT2_TXT:
  .BYTE $20,$2A,$2A,$2A,$20,$03,$0F,$04,$05,$16,$05,$0D,$02,$05,$12,$20,$32,$30,$32,$36
  .BYTE $20,$2B,$20,$07,$05,$0D,$09,$0E,$09,$20,$34,$20,$0E,$05,$0F,$0E,$20,$2A,$2A,$2A
FOOTER_TXT:
  .BYTE $20,$20,$20,$2D,$20,$03,$0F,$04,$05,$20,$26,$20,$13,$09,$04,$3A,$20,$14,$14,$02
  .BYTE $20,$2B,$20,$07,$05,$0D,$09,$0E,$09,$20,$34,$20,$0E,$05,$0F,$0E,$20,$2D,$20,$20

SCROLL_DATA:
  .BYTE $20,$20,$2A,$2A,$2A,$20,$03,$0F,$04,$05,$16,$05,$0D,$02,$05,$12,$20,$32,$30,$32
  .BYTE $36,$20,$2A,$2A,$2A,$20,$20,$20,$20,$14,$14,$02,$20,$10,$12,$05,$13,$05,$0E,$14
  .BYTE $13,$3A,$20,$19,$05,$14,$20,$01,$0E,$0F,$14,$08,$05,$12,$20,$09,$0E,$14,$12,$0F
  .BYTE $21,$21,$20,$20,$20,$20,$03,$0F,$04,$05,$04,$20,$09,$0E,$20,$10,$15,$12,$05,$20
  .BYTE $36,$35,$30,$32,$20,$01,$13,$13,$05,$0D,$02,$0C,$19,$20,$02,$19,$20,$14,$14,$02
  .BYTE $20,$26,$20,$07,$05,$0D,$09,$0E,$09,$20,$34,$20,$0E,$05,$0F,$0E,$20,$0F,$0E,$20
  .BYTE $01,$20,$16,$09,$12,$14,$15,$01,$0C,$20,$03,$36,$34,$2E,$2E,$2E,$20,$20,$20,$20
  .BYTE $06,$05,$01,$14,$15,$12,$09,$0E,$07,$3A,$20,$03,$08,$12,$0F,$0D,$05,$20,$0C,$0F
  .BYTE $07,$0F,$20,$2D,$20,$33,$20,$0C,$01,$19,$05,$12,$20,$10,$01,$12,$01,$0C,$0C,$01
  .BYTE $18,$20,$13,$14,$01,$12,$13,$20,$2D,$20,$04,$0F,$15,$02,$0C,$05,$20,$02,$15,$06
  .BYTE $06,$05,$12,$05,$04,$20,$33,$04,$20,$16,$05,$03,$14,$0F,$12,$20,$03,$15,$02,$05
  .BYTE $20,$2D,$20,$16,$09,$03,$2D,$09,$09,$20,$12,$01,$13,$14,$05,$12,$20,$13,$10,$0C
  .BYTE $09,$14,$13,$20,$2D,$20,$33,$20,$16,$0F,$09,$03,$05,$20,$36,$35,$38,$31,$20,$13
  .BYTE $09,$04,$20,$14,$15,$0E,$05,$20,$2D,$20,$1A,$05,$12,$0F,$20,$0D,$05,$12,$03,$19
  .BYTE $21,$21,$20,$20,$20,$20,$0D,$05,$07,$01,$20,$07,$12,$05,$05,$14,$1A,$20,$14,$0F
  .BYTE $3A,$20,$06,$12,$0F,$0E,$14,$09,$05,$12,$13,$20,$2D,$20,$05,$18,$14,$05,$0E,$04
  .BYTE $20,$2D,$20,$02,$0C,$01,$1A,$0F,$0E,$20,$2D,$20,$06,$01,$09,$12,$0C,$09,$07,$08
  .BYTE $14,$20,$2D,$20,$14,$12,$09,$01,$04,$20,$2D,$20,$07,$05,$0D,$09,$0E,$09,$20,$34
  .BYTE $20,$0E,$05,$0F,$0E,$20,$2D,$20,$01,$0E,$04,$20,$01,$0C,$0C,$20,$03,$0F,$04,$05
  .BYTE $16,$05,$0D,$02,$05,$12,$20,$03,$12,$05,$01,$14,$0F,$12,$13,$20,$17,$0F,$12,$0C
  .BYTE $04,$17,$09,$04,$05,$21,$21,$20,$20,$20,$20,$15,$13,$05,$20,$01,$12,$12,$0F,$17
  .BYTE $13,$20,$0F,$12,$20,$14,$01,$03,$2D,$32,$20,$14,$0F,$20,$13,$14,$05,$05,$12,$20
  .BYTE $14,$08,$05,$20,$03,$15,$02,$05,$20,$2D,$20,$10,$12,$05,$13,$13,$20,$13,$10,$01
  .BYTE $03,$05,$2F,$06,$09,$12,$05,$20,$14,$0F,$20,$13,$17,$09,$14,$03,$08,$20,$0E,$05
  .BYTE $0F,$0E,$20,$10,$01,$0C,$05,$14,$14,$05,$20,$2D,$20,$10,$12,$05,$13,$13,$20,$05
  .BYTE $13,$03,$20,$14,$0F,$20,$02,$12,$05,$01,$0B,$2E,$2E,$2E,$20,$20,$20,$20,$14,$14
  .BYTE $02,$20,$26,$20,$07,$05,$0D,$09,$0E,$09,$20,$34,$20,$0E,$05,$0F,$0E,$21,$21,$20
  .BYTE $20,$20,$20,$17,$12,$01,$10,$20,$01,$12,$0F,$15,$0E,$04,$2E,$2E,$2E,$20,$20,$20
  .BYTE $20,$20,$20,$20,$20,$20,$20,$FF

; ---- 3-Voice 6581 SID Vaporwave Song Data (64 steps, Fmaj7-Em7-Dm9-Cmaj7) ----
LEAD_LO:
  .BYTE $3D,$00,$00,$A1,$86,$00,$31,$00,$A4,$00,$00,$A1,$1D,$00,$00,$01
  .BYTE $3D,$00,$C0,$3D,$A1,$00,$31,$00,$A4,$00,$00,$31,$1D,$00,$00,$01
  .BYTE $31,$00,$A1,$00,$C0,$00,$3D,$A1,$86,$00,$00,$A4,$31,$00,$1E,$01
  .BYTE $31,$00,$DE,$31,$1D,$00,$A1,$00,$A1,$00,$86,$00,$1D,$00,$31,$01
LEAD_HI:
  .BYTE $2A,$00,$00,$25,$21,$00,$1C,$00,$1F,$00,$00,$25,$19,$00,$00,$00
  .BYTE $2A,$00,$2C,$2A,$25,$00,$1C,$00,$1F,$00,$00,$1C,$19,$00,$00,$00
  .BYTE $1C,$00,$25,$00,$2C,$00,$2A,$25,$21,$00,$00,$1F,$1C,$00,$15,$00
  .BYTE $1C,$00,$1D,$1C,$19,$00,$25,$00,$25,$00,$21,$00,$19,$00,$1C,$00
BASS_LO:
  .BYTE $98,$00,$00,$98,$00,$61,$98,$00,$48,$00,$00,$48,$00,$E9,$48,$00
  .BYTE $B4,$00,$00,$B4,$00,$0C,$B4,$00,$31,$00,$00,$31,$00,$47,$31,$00
  .BYTE $BC,$00,$00,$BC,$00,$98,$77,$00,$86,$00,$00,$86,$00,$48,$0C,$00
  .BYTE $24,$00,$00,$24,$00,$B4,$47,$00,$31,$00,$00,$31,$00,$47,$B4,$31
BASS_HI:
  .BYTE $05,$00,$00,$05,$00,$08,$05,$00,$05,$00,$00,$05,$00,$07,$05,$00
  .BYTE $04,$00,$00,$04,$00,$07,$04,$00,$04,$00,$00,$04,$00,$06,$04,$00
  .BYTE $03,$00,$00,$03,$00,$05,$07,$00,$03,$00,$00,$03,$00,$05,$07,$00
  .BYTE $03,$00,$00,$03,$00,$04,$06,$00,$04,$00,$00,$04,$00,$06,$04,$04
ARP_LO:
  .BYTE $30,$18,$C3,$1E,$8F,$8F,$D2,$D0,$68,$30,$18,$1E,$61,$8F,$8F,$D2
  .BYTE $EF,$D0,$60,$31,$18,$C3,$1E,$1D,$8F,$EF,$D0,$31,$61,$8F,$EF,$D0
ARP_HI:
  .BYTE $0B,$0E,$10,$15,$0A,$0C,$0F,$12,$09,$0B,$0E,$15,$08,$0A,$0C,$0F
  .BYTE $0E,$12,$16,$1C,$0E,$10,$15,$19,$0C,$0E,$12,$1C,$08,$0C,$0E,$12
VIB_TBL:
  .BYTE $00,$01,$01,$02,$02,$02,$03,$03,$03,$03,$03,$02,$02,$02,$01,$01
  .BYTE $00,$FF,$FF,$FE,$FE,$FE,$FD,$FD,$FD,$FD,$FD,$FE,$FE,$FE,$FF,$FF

; ---- 3D Trig, Perspective & Bitmap Row Address Tables ----
SIN_TBL:
  .BYTE $00,$01,$02,$02,$03,$04,$05,$05,$06,$07,$08,$09,$09,$0A,$0B,$0C
  .BYTE $0C,$0D,$0E,$0E,$0F,$10,$10,$11,$12,$12,$13,$14,$14,$15,$15,$16
  .BYTE $17,$17,$18,$18,$19,$19,$1A,$1A,$1B,$1B,$1B,$1C,$1C,$1D,$1D,$1D
  .BYTE $1E,$1E,$1E,$1E,$1F,$1F,$1F,$1F,$1F,$20,$20,$20,$20,$20,$20,$20
  .BYTE $20,$20,$20,$20,$20,$20,$20,$20,$1F,$1F,$1F,$1F,$1F,$1E,$1E,$1E
  .BYTE $1E,$1D,$1D,$1D,$1C,$1C,$1B,$1B,$1B,$1A,$1A,$19,$19,$18,$18,$17
  .BYTE $17,$16,$15,$15,$14,$14,$13,$12,$12,$11,$10,$10,$0F,$0E,$0E,$0D
  .BYTE $0C,$0C,$0B,$0A,$09,$09,$08,$07,$06,$05,$05,$04,$03,$02,$02,$01
  .BYTE $00,$FF,$FE,$FE,$FD,$FC,$FB,$FB,$FA,$F9,$F8,$F7,$F7,$F6,$F5,$F4
  .BYTE $F4,$F3,$F2,$F2,$F1,$F0,$F0,$EF,$EE,$EE,$ED,$EC,$EC,$EB,$EB,$EA
  .BYTE $E9,$E9,$E8,$E8,$E7,$E7,$E6,$E6,$E5,$E5,$E5,$E4,$E4,$E3,$E3,$E3
  .BYTE $E2,$E2,$E2,$E2,$E1,$E1,$E1,$E1,$E1,$E0,$E0,$E0,$E0,$E0,$E0,$E0
  .BYTE $E0,$E0,$E0,$E0,$E0,$E0,$E0,$E0,$E1,$E1,$E1,$E1,$E1,$E2,$E2,$E2
  .BYTE $E2,$E3,$E3,$E3,$E4,$E4,$E5,$E5,$E5,$E6,$E6,$E7,$E7,$E8,$E8,$E9
  .BYTE $E9,$EA,$EB,$EB,$EC,$EC,$ED,$EE,$EE,$EF,$F0,$F0,$F1,$F2,$F2,$F3
  .BYTE $F4,$F4,$F5,$F6,$F7,$F7,$F8,$F9,$FA,$FB,$FB,$FC,$FD,$FE,$FE,$FF
PERSP_TBL:
  .BYTE $34,$34,$34,$34,$35,$35,$35,$35,$35,$35,$36,$36,$36,$36,$36,$36
  .BYTE $37,$37,$37,$37,$37,$38,$38,$38,$38,$38,$38,$39,$39,$39,$39,$39
  .BYTE $3A,$3A,$3A,$3A,$3A,$3B,$3B,$3B,$3B,$3B,$3C,$3C,$3C,$3C,$3D,$3D
  .BYTE $3D,$3D,$3D,$3E,$3E,$3E,$3E,$3F,$3F,$3F,$3F,$40,$40,$40,$40,$41
  .BYTE $41,$41,$41,$42,$42,$42,$42,$43,$43,$43,$43,$44,$44,$44,$44,$45
  .BYTE $45,$45,$46,$46,$46,$46,$47,$47,$47,$48,$48,$48,$49,$49,$49,$4A
  .BYTE $4A,$4A,$4B,$4B,$4B,$4C,$4C,$4C,$4D,$4D,$4D,$4E,$4E,$4E,$4F,$4F
  .BYTE $4F,$50,$50,$51,$51,$51,$52,$52,$53,$53,$53,$54,$54,$55,$55,$56
  .BYTE $56,$56,$57,$57,$58,$58,$59,$59,$5A,$5A,$5B,$5B,$5C,$5C,$5D,$5D
  .BYTE $5E,$5E,$5F,$5F,$60,$60,$61,$62,$62,$63,$63,$64,$64,$65,$66,$66
  .BYTE $67,$68,$68,$69,$69,$6A,$6B,$6C,$6C,$6D,$6E,$6E,$6F,$70,$71,$71
  .BYTE $72,$73,$74,$74,$75,$76,$77,$78,$79,$7A,$7A,$7B,$7C,$7D,$7E,$7F
  .BYTE $80,$81,$82,$83,$84,$85,$86,$87,$88,$89,$8B,$8C,$8D,$8E,$8F,$91
  .BYTE $92,$93,$94,$96,$97,$98,$9A,$9B,$9D,$9E,$A0,$A1,$A3,$A4,$A6,$A8
  .BYTE $A9,$AB,$AD,$AF,$B1,$B2,$B4,$B6,$B8,$BA,$BC,$BC,$BC,$BC,$BC,$BC
  .BYTE $BC,$BC,$BC,$BC,$BC,$BC,$BC,$BC,$BC,$BC,$BC,$BC,$BC,$BC,$BC,$BC
ROW_LO:
  .BYTE $20,$21,$22,$23,$24,$25,$26,$27,$60,$61,$62,$63,$64,$65,$66,$67
  .BYTE $A0,$A1,$A2,$A3,$A4,$A5,$A6,$A7,$E0,$E1,$E2,$E3,$E4,$E5,$E6,$E7
  .BYTE $20,$21,$22,$23,$24,$25,$26,$27,$60,$61,$62,$63,$64,$65,$66,$67
  .BYTE $A0,$A1,$A2,$A3,$A4,$A5,$A6,$A7,$E0,$E1,$E2,$E3,$E4,$E5,$E6,$E7
  .BYTE $20,$21,$22,$23,$24,$25,$26,$27,$60,$61,$62,$63,$64,$65,$66,$67
  .BYTE $A0,$A1,$A2,$A3,$A4,$A5,$A6,$A7,$E0,$E1,$E2,$E3,$E4,$E5,$E6,$E7
  .BYTE $20,$21,$22,$23,$24,$25,$26,$27,$60,$61,$62,$63,$64,$65,$66,$67
  .BYTE $A0,$A1,$A2,$A3,$A4,$A5,$A6,$A7,$E0,$E1,$E2,$E3,$E4,$E5,$E6,$E7
  .BYTE $20,$21,$22,$23,$24,$25,$26,$27,$60,$61,$62,$63,$64,$65,$66,$67
  .BYTE $A0,$A1,$A2,$A3,$A4,$A5,$A6,$A7,$E0,$E1,$E2,$E3,$E4,$E5,$E6,$E7
  .BYTE $20,$21,$22,$23,$24,$25,$26,$27,$60,$61,$62,$63,$64,$65,$66,$67
  .BYTE $A0,$A1,$A2,$A3,$A4,$A5,$A6,$A7,$E0,$E1,$E2,$E3,$E4,$E5,$E6,$E7
  .BYTE $20,$21,$22,$23,$24,$25,$26,$27
ROW_HI:
  .BYTE $20,$20,$20,$20,$20,$20,$20,$20,$21,$21,$21,$21,$21,$21,$21,$21
  .BYTE $22,$22,$22,$22,$22,$22,$22,$22,$23,$23,$23,$23,$23,$23,$23,$23
  .BYTE $25,$25,$25,$25,$25,$25,$25,$25,$26,$26,$26,$26,$26,$26,$26,$26
  .BYTE $27,$27,$27,$27,$27,$27,$27,$27,$28,$28,$28,$28,$28,$28,$28,$28
  .BYTE $2A,$2A,$2A,$2A,$2A,$2A,$2A,$2A,$2B,$2B,$2B,$2B,$2B,$2B,$2B,$2B
  .BYTE $2C,$2C,$2C,$2C,$2C,$2C,$2C,$2C,$2D,$2D,$2D,$2D,$2D,$2D,$2D,$2D
  .BYTE $2F,$2F,$2F,$2F,$2F,$2F,$2F,$2F,$30,$30,$30,$30,$30,$30,$30,$30
  .BYTE $31,$31,$31,$31,$31,$31,$31,$31,$32,$32,$32,$32,$32,$32,$32,$32
  .BYTE $34,$34,$34,$34,$34,$34,$34,$34,$35,$35,$35,$35,$35,$35,$35,$35
  .BYTE $36,$36,$36,$36,$36,$36,$36,$36,$37,$37,$37,$37,$37,$37,$37,$37
  .BYTE $39,$39,$39,$39,$39,$39,$39,$39,$3A,$3A,$3A,$3A,$3A,$3A,$3A,$3A
  .BYTE $3B,$3B,$3B,$3B,$3B,$3B,$3B,$3B,$3C,$3C,$3C,$3C,$3C,$3C,$3C,$3C
  .BYTE $3E,$3E,$3E,$3E,$3E,$3E,$3E,$3E

; ---- Sculpted 320x40 Chrome-Blue "CODEVEMBER" Cracktro Logo (1600 bytes) ----
LOGO_BITMAP:
  .BYTE $00,$00,$00,$00,$00,$00,$00,$00,$00,$00,$00,$00,$00,$00,$00,$00
  .BYTE $00,$00,$00,$00,$00,$03,$03,$02,$00,$00,$00,$00,$00,$FF,$8F,$3E
  .BYTE $00,$00,$00,$00,$00,$FF,$8F,$3E,$00,$00,$00,$00,$00,$C0,$E0,$50
  .BYTE $00,$00,$00,$00,$00,$1F,$1F,$1E,$00,$00,$00,$00,$00,$FF,$8F,$3E
  .BYTE $00,$00,$00,$00,$00,$C0,$E0,$50,$00,$00,$00,$00,$00,$1F,$1F,$1E
  .BYTE $00,$00,$00,$00,$00,$FF,$8F,$3E,$00,$00,$00,$00,$00,$FE,$8E,$3F
  .BYTE $00,$00,$00,$00,$00,$00,$80,$00,$00,$00,$00,$00,$00,$FF,$8F,$BE
  .BYTE $00,$00,$00,$00,$00,$FF,$8F,$3E,$00,$00,$00,$00,$00,$FF,$8F,$3E
  .BYTE $00,$00,$00,$00,$00,$87,$A7,$C6,$00,$00,$00,$00,$00,$FE,$8E,$3F
  .BYTE $00,$00,$00,$00,$00,$0F,$8F,$0E,$00,$00,$00,$00,$00,$FC,$8E,$3D
  .BYTE $00,$00,$00,$00,$00,$3F,$2F,$3E,$00,$00,$00,$00,$00,$FF,$8F,$3E
  .BYTE $00,$00,$00,$00,$00,$FF,$8F,$3E,$00,$00,$00,$00,$00,$E1,$A9,$31
  .BYTE $00,$00,$00,$00,$00,$FF,$8F,$3E,$00,$00,$00,$00,$00,$83,$A3,$C2
  .BYTE $00,$00,$00,$00,$00,$FF,$8F,$3F,$00,$00,$00,$00,$00,$0F,$8F,$4E
  .BYTE $00,$00,$00,$00,$00,$FF,$8F,$3E,$00,$00,$00,$00,$00,$FF,$8F,$3F
  .BYTE $00,$00,$00,$00,$00,$00,$80,$40,$00,$00,$00,$00,$00,$7F,$4F,$7E
  .BYTE $00,$00,$00,$00,$00,$FF,$8F,$3E,$00,$00,$00,$00,$00,$FF,$8F,$3E
  .BYTE $00,$00,$00,$00,$00,$C3,$E3,$52,$00,$00,$00,$00,$00,$FF,$8F,$3E
  .BYTE $00,$00,$00,$00,$00,$FF,$8F,$3E,$00,$00,$00,$00,$00,$C0,$E0,$50
  .BYTE $00,$00,$00,$00,$00,$00,$00,$00,$00,$00,$00,$00,$00,$00,$00,$00
  .BYTE $00,$00,$AA,$AA,$00,$00,$00,$00,$00,$00,$AA,$AA,$00,$00,$00,$00
  .BYTE $02,$7F,$4F,$7E,$78,$63,$4F,$6A,$FF,$F5,$AA,$30,$E8,$F0,$A8,$B0
  .BYTE $FF,$55,$AA,$00,$00,$00,$00,$00,$E0,$53,$A3,$02,$02,$03,$03,$02
  .BYTE $18,$E3,$8F,$3F,$F9,$E3,$8F,$AB,$F8,$57,$AF,$46,$84,$47,$87,$46
  .BYTE $E0,$FE,$8E,$3F,$FA,$E3,$8E,$AB,$18,$13,$9F,$1E,$98,$13,$9F,$1A
  .BYTE $FF,$ED,$8A,$3C,$FA,$EC,$8A,$AC,$FA,$63,$AF,$3E,$38,$23,$2F,$2A
  .BYTE $80,$F0,$98,$34,$F8,$F4,$98,$B4,$F8,$E3,$8F,$BE,$F8,$E3,$8F,$AA
  .BYTE $FF,$D5,$EA,$50,$E0,$FF,$8F,$AA,$FF,$55,$AA,$00,$00,$F0,$98,$B4
  .BYTE $A4,$47,$A7,$06,$04,$07,$07,$06,$FA,$E3,$8E,$3F,$FA,$E3,$8E,$AB
  .BYTE $88,$0B,$AF,$2E,$88,$0B,$8F,$0A,$FE,$E5,$8E,$3D,$FE,$E5,$8E,$AD
  .BYTE $38,$23,$2F,$3E,$38,$23,$2F,$2A,$FF,$F5,$9A,$34,$F8,$EF,$8F,$AA
  .BYTE $FF,$55,$AA,$00,$00,$FC,$8E,$AD,$E9,$51,$A9,$01,$01,$01,$01,$01
  .BYTE $F8,$E3,$8F,$3E,$F8,$E3,$8F,$AA,$A2,$FF,$8F,$3E,$F8,$E3,$8F,$AA
  .BYTE $F9,$E3,$8F,$3F,$F9,$E3,$8F,$AB,$88,$4B,$8F,$4E,$88,$4B,$8F,$4A
  .BYTE $FB,$E5,$8E,$3D,$FE,$E3,$8F,$AA,$F9,$53,$BF,$1E,$18,$E3,$8F,$AB
  .BYTE $80,$F8,$8A,$3C,$FA,$54,$AA,$40,$78,$63,$4F,$7E,$78,$63,$4F,$6A
  .BYTE $FF,$F5,$AA,$30,$E8,$FF,$8F,$AA,$FF,$55,$AA,$00,$00,$F8,$8A,$AC
  .BYTE $E2,$53,$A3,$02,$02,$03,$03,$02,$F8,$E3,$8F,$3F,$F9,$E3,$8F,$AB
  .BYTE $F8,$57,$AF,$46,$84,$47,$87,$46,$E0,$FE,$8E,$3F,$FA,$E3,$8E,$AB
  .BYTE $00,$00,$AA,$2A,$80,$00,$80,$00,$00,$00,$AA,$AA,$00,$00,$00,$00
  .BYTE $AA,$AA,$00,$00,$00,$00,$AA,$AA,$AA,$AA,$00,$00,$00,$00,$AA,$AA
  .BYTE $6A,$7F,$6A,$6A,$78,$63,$4F,$7E,$AA,$F2,$A8,$B0,$E8,$F0,$AA,$32
  .BYTE $AA,$AA,$00,$00,$00,$00,$AA,$AA,$AA,$AB,$02,$02,$02,$03,$AB,$AA
  .BYTE $AB,$FF,$AB,$AB,$F9,$E3,$8F,$3F,$86,$47,$86,$46,$84,$47,$87,$46
  .BYTE $AA,$FF,$AA,$AB,$FA,$E3,$8E,$3F,$9A,$1F,$9A,$1A,$98,$13,$9F,$1E
  .BYTE $AA,$FC,$AA,$AC,$FA,$EC,$8A,$3C,$AA,$BF,$2A,$2A,$38,$23,$AF,$BE
  .BYTE $B8,$F4,$B8,$B4,$F8,$F4,$98,$34,$AA,$FF,$AA,$AA,$F8,$E3,$8F,$BE
  .BYTE $AA,$FF,$AA,$AA,$FF,$D5,$EA,$50,$B8,$F4,$B8,$B4,$F8,$54,$A8,$00
  .BYTE $A6,$A7,$06,$06,$04,$07,$A7,$A6,$AA,$FF,$AA,$AB,$FA,$E3,$8E,$3F
  .BYTE $AA,$2F,$8A,$0A,$88,$0B,$AF,$2E,$AE,$FD,$AE,$AD,$FE,$E5,$8E,$3D
  .BYTE $2A,$3F,$2A,$2A,$38,$23,$2F,$3E,$AA,$FF,$AA,$AA,$FF,$F5,$9A,$34
  .BYTE $AE,$FD,$AE,$AD,$FE,$55,$AA,$00,$29,$29,$01,$01,$01,$01,$29,$29
  .BYTE $AA,$FF,$AA,$AA,$F8,$E3,$8F,$3E,$FE,$D7,$AA,$C2,$A2,$C3,$AB,$CA
  .BYTE $AB,$FF,$AB,$AB,$F9,$E3,$8F,$3F,$8A,$4F,$8A,$4A,$88,$4B,$8F,$4E
  .BYTE $AA,$FF,$AA,$AA,$FB,$E5,$8E,$3D,$AB,$FF,$AB,$AB,$F9,$53,$BF,$1E
  .BYTE $8A,$4A,$80,$40,$80,$F8,$8A,$3C,$6A,$7F,$6A,$6A,$78,$63,$4F,$7E
  .BYTE $AA,$FF,$AA,$AA,$FF,$F5,$AA,$30,$AA,$FC,$AA,$AC,$FA,$54,$AA,$00
  .BYTE $AA,$AB,$02,$02,$02,$03,$AB,$AA,$AB,$FF,$AA,$AA,$F8,$E3,$8F,$3E
  .BYTE $86,$FF,$AA,$AA,$FF,$ED,$8A,$3C,$BE,$D5,$EA,$D0,$E0,$50,$A2,$02
  .BYTE $AA,$2A,$80,$00,$00,$00,$AA,$AA,$AA,$AA,$00,$00,$00,$00,$AA,$AA
  .BYTE $00,$00,$00,$00,$AA,$AA,$00,$00,$00,$00,$00,$00,$AA,$AA,$00,$00
  .BYTE $78,$63,$4F,$7E,$7C,$17,$2B,$02,$E8,$F0,$A8,$30,$E8,$FF,$8F,$3E
  .BYTE $00,$00,$00,$00,$00,$FF,$8F,$3E,$02,$03,$03,$02,$0B,$C1,$E0,$50
  .BYTE $F9,$E3,$8F,$3F,$F9,$53,$BF,$1E,$84,$47,$87,$46,$84,$FB,$8F,$3E
  .BYTE $FA,$E3,$8E,$3F,$FE,$D5,$EA,$50,$98,$13,$9F,$1E,$98,$13,$9F,$1E
  .BYTE $FA,$EC,$8A,$3C,$FA,$E7,$8F,$3E,$38,$23,$2F,$3E,$39,$E3,$8E,$3F
  .BYTE $F8,$F4,$98,$34,$F8,$54,$A8,$00,$F8,$E3,$8F,$BE,$F8,$E3,$8F,$BE
  .BYTE $E0,$D0,$E0,$50,$E0,$FF,$8F,$3E,$00,$00,$00,$00,$00,$FF,$8F,$3E
  .BYTE $07,$01,$02,$00,$2A,$8A,$A0,$C0,$FA,$63,$AF,$3E,$BE,$95,$0B,$01
  .BYTE $88,$F3,$8F,$3E,$FF,$F5,$9A,$34,$FE,$D5,$AA,$C0,$AA,$4A,$A0,$00
  .BYTE $38,$23,$2F,$3E,$B8,$A3,$2F,$3E,$F8,$F4,$98,$34,$F8,$EF,$8F,$3E
  .BYTE $00,$00,$00,$00,$00,$FF,$8F,$3E,$01,$01,$01,$01,$09,$E1,$A9,$31
  .BYTE $F8,$E3,$8F,$3E,$F8,$E3,$8F,$3E,$A2,$C3,$A3,$C2,$AA,$CB,$A3,$C2
  .BYTE $F9,$E3,$8F,$3F,$F9,$E3,$8F,$3F,$88,$4B,$8F,$4E,$88,$4B,$8F,$4E
  .BYTE $FE,$E5,$8E,$3D,$FE,$E3,$8F,$3E,$18,$13,$1F,$1E,$18,$E3,$8F,$3F
  .BYTE $FA,$EC,$8A,$3C,$FA,$54,$AA,$40,$78,$63,$4F,$7E,$78,$63,$4F,$7E
  .BYTE $E8,$F0,$A8,$30,$E8,$FF,$8F,$3E,$00,$00,$00,$00,$00,$FF,$8F,$3E
  .BYTE $02,$03,$03,$02,$0A,$C3,$E3,$52,$F8,$E3,$8F,$3F,$F9,$E3,$8F,$3F
  .BYTE $FA,$57,$AF,$46,$84,$47,$87,$46,$00,$FE,$8E,$3F,$FA,$E3,$8E,$3F
  .BYTE $00,$00,$80,$00,$AA,$2A,$80,$00,$00,$00,$00,$00,$AA,$AA,$00,$00
  .BYTE $00,$00,$AA,$AA,$00,$00,$FF,$FF,$00,$00,$AA,$AA,$00,$00,$FF,$FF
  .BYTE $03,$01,$A8,$A8,$00,$00,$FF,$FF,$FF,$55,$AA,$00,$00,$00,$FF,$FF
  .BYTE $FF,$55,$AA,$00,$00,$00,$FF,$FF,$E0,$50,$A2,$02,$00,$00,$FF,$FF
  .BYTE $1F,$05,$AA,$A0,$00,$00,$FF,$FF,$FF,$55,$AA,$00,$00,$00,$FF,$FF
  .BYTE $E0,$50,$A2,$02,$00,$00,$FF,$FF,$1F,$05,$AA,$A0,$00,$00,$FF,$FF
  .BYTE $FF,$55,$AA,$00,$00,$00,$FF,$FF,$FE,$55,$AA,$00,$00,$00,$FF,$FF
  .BYTE $80,$00,$AA,$2A,$00,$00,$FF,$FF,$FF,$55,$2A,$00,$00,$00,$FF,$FF
  .BYTE $FF,$55,$AA,$00,$00,$00,$FF,$FF,$FF,$55,$AA,$00,$00,$00,$FF,$FF
  .BYTE $A0,$40,$AA,$0A,$00,$00,$FF,$FF,$01,$00,$AA,$AA,$00,$00,$FF,$FF
  .BYTE $F8,$54,$A8,$00,$00,$00,$FF,$FF,$00,$00,$AA,$AA,$00,$00,$FF,$FF
  .BYTE $3F,$15,$8A,$80,$00,$00,$FF,$FF,$FF,$55,$AA,$00,$00,$00,$FF,$FF
  .BYTE $FF,$55,$AA,$00,$00,$00,$FF,$FF,$E9,$50,$AA,$02,$00,$00,$FF,$FF
  .BYTE $FF,$55,$AA,$00,$00,$00,$FF,$FF,$A3,$41,$A8,$08,$00,$00,$FF,$FF
  .BYTE $FF,$55,$AA,$00,$00,$00,$FF,$FF,$8F,$45,$82,$00,$00,$00,$FF,$FF
  .BYTE $FF,$55,$AA,$00,$00,$00,$FF,$FF,$FF,$55,$AA,$00,$00,$00,$FF,$FF
  .BYTE $80,$40,$8A,$0A,$00,$00,$FF,$FF,$7F,$15,$AA,$80,$00,$00,$FF,$FF
  .BYTE $FF,$55,$AA,$00,$00,$00,$FF,$FF,$FF,$55,$AA,$00,$00,$00,$FF,$FF
  .BYTE $E3,$51,$A0,$00,$00,$00,$FF,$FF,$FF,$55,$AA,$00,$00,$00,$FF,$FF
  .BYTE $87,$41,$8A,$08,$00,$00,$FF,$FF,$FE,$55,$AA,$00,$00,$00,$FF,$FF
  .BYTE $80,$00,$AA,$2A,$00,$00,$FF,$FF,$00,$00,$AA,$AA,$00,$00,$FF,$FF
`,Yd=`codevember-2026-day22-1541-disk-v1`,Xd=`codevember-2026-day22-1541-seq-v1`,Zd=[{name:`ECHO`,builtin:!0,lines:{10:`PRINT CHR$(147)`,20:`PRINT "*** ECHO CANYON ***"`,30:`PRINT "(PRESS ESC TO QUIT)"`,40:`PRINT`,50:`INPUT "SHOUT";A$`,60:`IF A$="" THEN 50`,70:`FOR I=1 TO 4`,80:`POKE 53280,14-I`,90:`PRINT SPC(I*3);A$;"..."`,100:`FOR D=1 TO 80:NEXT D`,110:`NEXT I`,120:`POKE 53280,14`,130:`PRINT`,140:`GOTO 50`}},{name:`DODGE`,builtin:!0,lines:{10:`POKE 53280,0:POKE 53281,0:POKE 646,13`,20:`PRINT CHR$(147)`,30:`PRINT "   *** ASTEROID DODGE ***"`,40:`PRINT "   A = LEFT    D = RIGHT"`,50:`PRINT "   PRESS ANY KEY TO FLY"`,60:`GET K$:IF K$="" THEN 60`,70:`X=18:SC=0:MX=INT(RND(1)*34)+2:MY=1`,80:`M2=INT(RND(1)*34)+2:Y2=-6`,90:`PRINT CHR$(147)`,100:`GET K$`,110:`IF K$="A" AND X>1 THEN X=X-2`,120:`IF K$="D" AND X<35 THEN X=X+2`,130:`PRINT CHR$(19);"SCORE:";SC;"   (A/D MOVE, ESC QUIT)"`,140:`MY=MY+1:Y2=Y2+1`,150:`IF MY>22 THEN MY=2:MX=INT(RND(1)*34)+2:SC=SC+10`,160:`IF Y2>22 THEN Y2=2:M2=INT(RND(1)*34)+2:SC=SC+10`,170:`POKE 1024+MY*40+MX,42:POKE 55296+MY*40+MX,7`,180:`IF Y2>1 THEN POKE 1024+Y2*40+M2,42:POKE 55296+Y2*40+M2,10`,190:`POKE 1024+22*40+X,60:POKE 1024+22*40+X+1,1:POKE 1024+22*40+X+2,62`,200:`POKE 55296+22*40+X,3:POKE 55296+22*40+X+1,1:POKE 55296+22*40+X+2,3`,210:`IF MY=22 AND ABS(MX-(X+1))<2 THEN 300`,220:`IF Y2=22 AND ABS(M2-(X+1))<2 THEN 300`,230:`FOR D=1 TO 75:NEXT D`,240:`POKE 1024+MY*40+MX,32`,250:`IF Y2>1 THEN POKE 1024+Y2*40+M2,32`,260:`POKE 1024+22*40+X,32:POKE 1024+22*40+X+1,32:POKE 1024+22*40+X+2,32`,270:`GOTO 100`,300:`POKE 53280,2:POKE 54296,15:POKE 54273,8:POKE 54276,33`,310:`PRINT CHR$(147)`,320:`PRINT "      *** BOOM! GAME OVER ***"`,330:`PRINT:PRINT "      FINAL SCORE:";SC`,340:`FOR D=1 TO 45:NEXT D:POKE 54276,0`,350:`PRINT:PRINT "      PRESS SPACE TO PLAY AGAIN"`,360:`GET K$:IF K$<>" " THEN 360`,370:`POKE 53280,0:GOTO 70`}},{name:`GUESS`,builtin:!0,lines:{10:`PRINT CHR$(147)`,20:`PRINT "  *** GUESS MY NUMBER (1-100) ***"`,30:`PRINT`,40:`N=INT(RND(1)*100)+1:T=0`,50:`INPUT "YOUR GUESS";G`,60:`T=T+1`,70:`IF G<N THEN PRINT "TOO LOW!":GOTO 50`,80:`IF G>N THEN PRINT "TOO HIGH!":GOTO 50`,90:`POKE 53280,5:POKE 54296,15:POKE 54273,35:POKE 54276,17`,100:`PRINT:PRINT "YES! IT WAS";N;"IN";T;"TRIES!"`,110:`FOR D=1 TO 40:NEXT D:POKE 54276,0:POKE 53280,14`,120:`INPUT "PLAY AGAIN (Y/N)";A$`,130:`IF LEFT$(A$,1)="Y" THEN 10`,140:`PRINT "BYE!":END`}},{name:`CAVE`,builtin:!0,lines:{10:`PRINT CHR$(147):POKE 53280,0:POKE 53281,0:POKE 646,3`,20:`PRINT "*** THE ECHO CAVE ***"`,30:`PRINT "COMMANDS: N, S, LOOK, SHOUT, TAKE"`,40:`R=1:K=0`,50:`PRINT`,60:`IF R=1 THEN PRINT "YOU STAND AT A MISTY CAVE MOUTH. PATH S."`,70:`IF R=2 THEN PRINT "A WIDE STONE HALL. EXITS N AND S."`,80:`IF R=3 THEN PRINT "A GLOWING CRYSTAL CHAMBER! EXIT N."`,90:`IF R=3 AND K=0 THEN PRINT "A BLUE CRYSTAL HUMS ON A LEDGE."`,100:`INPUT "> ";C$`,110:`IF C$="S" AND R<3 THEN R=R+1:GOTO 50`,120:`IF C$="N" AND R>1 THEN R=R-1:GOTO 50`,130:`IF C$="LOOK" THEN 50`,140:`IF C$="SHOUT" THEN PRINT "ECHO... ECHO... ECHO...":GOTO 100`,150:`IF C$="TAKE" AND R=3 AND K=0 THEN K=1:PRINT "THE CRYSTAL RINGS! YOU WIN!":GOTO 100`,160:`PRINT "NOTHING HAPPENS.":GOTO 100`}},{name:`MAZE`,builtin:!0,lines:{10:`POKE 53280,6:POKE 53281,6:POKE 646,14`,20:`PRINT CHR$(147)`,30:`PRINT CHR$(205.5+RND(1));`,40:`GOTO 30`}},{name:`PIANO`,builtin:!0,lines:{10:`PRINT CHR$(147):POKE 53280,0:POKE 53281,0:POKE 646,1`,20:`PRINT "  *** C64 SID PIANO ***"`,30:`PRINT "  KEYS: A S D F G H J K"`,40:`PRINT "  ESC = QUIT"`,50:`POKE 54296,15:POKE 54277,9:POKE 54278,0`,60:`GET K$:IF K$="" THEN 60`,70:`F=0`,80:`IF K$="A" THEN F=17`,90:`IF K$="S" THEN F=19`,100:`IF K$="D" THEN F=21`,110:`IF K$="F" THEN F=22`,120:`IF K$="G" THEN F=25`,130:`IF K$="H" THEN F=28`,140:`IF K$="J" THEN F=32`,150:`IF K$="K" THEN F=34`,160:`IF F=0 THEN 60`,170:`POKE 54276,16:POKE 54273,F:POKE 54276,17`,180:`POKE 53280,F-INT(F/14)*14+1`,190:`PRINT K$;" ";`,200:`GOTO 60`}},{name:`AI`,builtin:!0,lines:{10:`POKE 53280,0:POKE 53281,0:POKE 646,1:PRINT CHR$(147)`,20:`PRINT "   *** C64 AI AGENT V0.64 ***"`,30:`PRINT "   64K CONTEXT  38911 TOKENS FREE"`,40:`PRINT:PRINT "   CHOOSE YOUR MODEL:"`,50:`PRINT "   1) CLAUDE 64"`,60:`PRINT "   2) GEMINI 64"`,70:`PRINT "   3) CODEX 64"`,80:`PRINT:INPUT "MODEL (1-3)";M`,90:`IF M<1 OR M>3 THEN 80`,100:`IF M=1 THEN N$="CLAUDE":C=8:TC=10`,110:`IF M=2 THEN N$="GEMINI":C=14:TC=3`,120:`IF M=3 THEN N$="CODEX":C=5:TC=13`,130:`POKE 53280,C:POKE 646,TC:TK=38911`,140:`PRINT CHR$(147);"*** ";N$;" 64 ONLINE (ESC TO QUIT) ***"`,150:`POKE 646,1:PRINT`,160:`INPUT "> ";Q$`,170:`IF Q$="" THEN 160`,180:`POKE 646,TC:PRINT "* THINKING";`,190:`POKE 54296,12:POKE 54277,3:POKE 54278,0`,200:`FOR I=1 TO 4:PRINT ".";`,210:`POKE 54276,16:POKE 54273,18+I*4:POKE 54276,17`,220:`FOR D=1 TO 45:NEXT D:NEXT I:PRINT`,230:`TK=TK-LEN(Q$)*17-120:IF TK<0 THEN TK=38911:PRINT "(CONTEXT COMPACTED!)"`,240:`POKE 646,1:R=INT(RND(1)*4)+1`,250:`IF Q$="ECHO" THEN PRINT N$;": 10 INPUT A$:20 PRINT A$:30 GOTO 10":GOTO 460`,260:`IF LEFT$(Q$,2)="HI" OR LEFT$(Q$,5)="HELLO" THEN PRINT N$;": READY TO SHIP IN 64K!":GOTO 460`,270:`IF LEFT$(Q$,3)="FIX" OR LEFT$(Q$,3)="BUG" THEN PRINT N$;": FIXED! (MAYBE 2 NEW BUGS)":GOTO 460`,280:`ON M GOTO 300,350,400`,300:`IF R=1 THEN PRINT "CLAUDE: YOU ARE ABSOLUTELY RIGHT ABOUT"`,305:`IF R=1 THEN PRINT "  ";Q$;"!"`,310:`IF R=2 THEN PRINT "CLAUDE: LET ME REFACTOR ";Q$;" INTO 12 FILES."`,320:`IF R=3 THEN PRINT "CLAUDE: GREAT CATCH ON ";Q$;"! SO SUBTLE."`,330:`IF R=4 THEN PRINT "CLAUDE: APOLOGIES! REWRITING ";Q$;"..."`,340:`GOTO 460`,350:`IF R=1 THEN PRINT "GEMINI: REASONING OVER ";Q$;" IN 1 PASS..."`,360:`IF R=2 THEN PRINT "GEMINI: HERE ARE 3 ANGLES ON ";Q$;":"`,370:`IF R=3 THEN PRINT "GEMINI: DEEP THINKING ABOUT ";Q$;" -> DONE!"`,380:`IF R=4 THEN PRINT "GEMINI: MULTIMODAL ";Q$;" SYNTHESIZED!"`,390:`GOTO 460`,400:`IF R=1 THEN PRINT "CODEX: GREPPED ";Q$;". PATCH APPLIED."`,410:`IF R=2 THEN PRINT "CODEX: RUNNING TESTS ON ";Q$;"... GREEN!"`,420:`IF R=3 THEN PRINT "CODEX: 1. PLAN ";Q$;" 2. SHIP IT."`,430:`IF R=4 THEN PRINT "CODEX: DIFF READY FOR ";Q$;". LGTM."`,460:`POKE 646,12:PRINT "  [";TK;" TOKENS LEFT]":POKE 646,1:PRINT`,470:`GOTO 160`}},{name:`INTRO`,builtin:!0,asmSource:Jd,lines:{10:`REM *** CODEVEMBER 2026 CRACKTRO ***`,20:`REM TTB - YET ANOTHER INTRO`,30:`REM ARROWS/TAC-2 SPIN, SPACE=PALETTE`,40:`SYS 32768`}},{name:`CUBE3D`,builtin:!0,asmSource:Kd,lines:{10:`REM *** 6502 3D WIREFRAME CUBE ***`,20:`REM ARROWS/TAC-2 SPIN  SPACE=COLOR`,30:`REM TYPE MON THEN D C000 TO INSPECT`,40:`SYS 49152`}},{name:`RASTER`,builtin:!0,asmSource:qd,lines:{10:`REM *** 6502 RASTER BARS ($C000) ***`,20:`REM TYPE MON THEN D C000 TO INSPECT`,30:`SYS 49152`}}],Qd=class{diskTitle=`GAMES DISK 84   `;diskId=`22 2A`;inserted=!0;programs=new Map;seqFiles=new Map;dosStatus=`00, OK,00,00`;constructor(){this.loadFromStorage()}loadFromStorage(){this.programs.clear(),this.seqFiles.clear();for(let e of Zd)this.programs.set(e.name,{name:e.name,lines:{...e.lines},asmSource:e.asmSource,builtin:!0});try{let e=localStorage.getItem(Yd);if(e){let t=JSON.parse(e);if(Array.isArray(t))for(let e of t){if(!e||typeof e!=`object`||typeof e.name!=`string`)continue;let t=e.lines;if(!t||typeof t!=`object`||Array.isArray(t))continue;let n={};for(let[e,r]of Object.entries(t)){let t=Number(e);Number.isInteger(t)&&t>=0&&t<=63999&&typeof r==`string`&&(n[t]=r)}let r=e.name.trim().toUpperCase();r&&this.programs.set(r,{name:r,lines:n})}}let t=localStorage.getItem(Xd);if(t){let e=JSON.parse(t);if(e&&typeof e==`object`&&!Array.isArray(e)){for(let[t,n]of Object.entries(e))if(typeof n==`string`){let e=t.trim().toUpperCase().slice(0,16);e&&this.seqFiles.set(e,n)}}}}catch{}}persistUserPrograms(){try{let e=[];for(let t of this.programs.values())t.builtin||e.push(t);localStorage.setItem(Yd,JSON.stringify(e))}catch{}}persistSeqFiles(){try{let e={};for(let[t,n]of this.seqFiles)e[t]=n;localStorage.setItem(Xd,JSON.stringify(e))}catch{}}getStatus(){return this.dosStatus}setStatus(e){this.dosStatus=e}normalizeFileName(e){return e.trim().replace(/^@/,``).replace(/^0:/,``).toUpperCase().slice(0,16)}matchesWildcard(e,t){let n=0,r=0;for(;r<t.length;){let i=t[r];if(i===`*`)return!0;if(n>=e.length||i!==`?`&&i!==e[n])return!1;n++,r++}return n===e.length}hasSeq(e){let t=this.normalizeFileName(e);return t.length>0&&this.seqFiles.has(t)}readSeq(e){let t=this.normalizeFileName(e);if(!t)return this.dosStatus=`30, SYNTAX ERROR,00,00`,null;let n=this.seqFiles.get(t);if(n!==void 0)return this.dosStatus=`00, OK,00,00`,n;if(t.includes(`*`)||t.includes(`?`)){for(let[e,n]of this.seqFiles)if(this.matchesWildcard(e,t))return this.dosStatus=`00, OK,00,00`,n}return this.dosStatus=`62, FILE NOT FOUND,00,00`,null}writeSeq(e,t,n=!0){let r=this.normalizeFileName(e);return!r||r===`$`?(this.dosStatus=`30, SYNTAX ERROR,00,00`,{ok:!1,status:this.dosStatus}):!n&&this.seqFiles.has(r)?(this.dosStatus=`63, FILE EXISTS,00,00`,{ok:!1,status:this.dosStatus}):(this.seqFiles.set(r,t),this.persistSeqFiles(),this.dosStatus=`00, OK,00,00`,{ok:!0,status:this.dosStatus})}scratch(e){let t=this.normalizeFileName(e);if(!t)return 0;let n=0;for(let e of Array.from(this.seqFiles.keys()))this.matchesWildcard(e,t)&&(this.seqFiles.delete(e),n++);let r=!1;for(let[e,i]of Array.from(this.programs.entries()))!i.builtin&&this.matchesWildcard(e,t)&&(this.programs.delete(e),r=!0,n++);return n>0&&this.persistSeqFiles(),r&&this.persistUserPrograms(),n}execCommand(e){let t=e.trim();if(!t)return this.dosStatus;let n=t.toUpperCase(),r=n.match(/^(?:S(?:CRATCH)?)(?:0)?\s*:\s*(.+)$/);if(r){let e=r[1].split(`,`).map(e=>e.trim()).filter(Boolean),t=0;for(let n of e)t+=this.scratch(n);return this.dosStatus=`01, FILES SCRATCHED,${String(t).padStart(2,`0`)},00`,this.dosStatus}let i=n.match(/^(?:R(?:ENAME)?)(?:0)?\s*:\s*([^=]+)=(.+)$/);if(i){let e=this.normalizeFileName(i[1]),t=this.normalizeFileName(i[2]);if(!e||!t)return this.dosStatus=`30, SYNTAX ERROR,00,00`,this.dosStatus;if(this.seqFiles.has(e)||this.programs.has(e))return this.dosStatus=`63, FILE EXISTS,00,00`,this.dosStatus;let n=this.seqFiles.get(t);if(n!==void 0)return this.seqFiles.delete(t),this.seqFiles.set(e,n),this.persistSeqFiles(),this.dosStatus=`00, OK,00,00`,this.dosStatus;let r=this.programs.get(t);return r&&!r.builtin?(this.programs.delete(t),this.programs.set(e,{...r,name:e}),this.persistUserPrograms(),this.dosStatus=`00, OK,00,00`,this.dosStatus):(this.dosStatus=`62, FILE NOT FOUND,00,00`,this.dosStatus)}return/^(?:I(?:NITIALIZE)?|V(?:ALIDATE)?)0?$/.test(n)?(this.dosStatus=`00, OK,00,00`,this.dosStatus):(this.dosStatus=`30, SYNTAX ERROR,00,00`,this.dosStatus)}listEntries(){let e=[];for(let t of this.programs.values()){let n=Object.values(t.lines).reduce((e,t)=>e+t.length+6,0),r=Math.max(1,Math.ceil(n/120));e.push({name:t.name,blocks:r,type:`PRG`})}for(let[t,n]of this.seqFiles){let r=Math.max(1,Math.ceil(n.length/254));e.push({name:t,blocks:r,type:`SEQ`})}return e}formatDirectory(){let e=this.listEntries(),t=e.reduce((e,t)=>e+t.blocks,0),n=Math.max(0,664-t),r=[`0 "${this.diskTitle}" ${this.diskId}`];for(let t of e){let e=String(t.blocks).padEnd(5,` `),n=`"${t.name}"`.padEnd(19,` `);r.push(`${e}${n}${t.type}`)}return r.push(`${n} BLOCKS FREE.`),r}find(e){let t=e.trim().toUpperCase().replace(/^0:/,``);if(!t||t===`*`){let e=this.programs.values().next();return e.done?null:e.value}let n=this.programs.get(t);if(n)return n;let r=t.indexOf(`*`);if(r>=0){let e=t.slice(0,r);for(let t of this.programs.values())if(t.name.startsWith(e))return t}return null}save(e,t){e.trim().startsWith(`@`);let n=e.trim().replace(/^@/,``).replace(/^0:/,``).toUpperCase().slice(0,16);if(!n||n===`$`)return{ok:!1,error:`SYNTAX`,name:n};this.programs.has(n);let r={};for(let[e,n]of t)r[e]=n;return this.programs.set(n,{name:n,lines:r,builtin:!1}),this.persistUserPrograms(),{ok:!0,name:n}}},$d=class{a=0;x=0;y=0;sp=255;pc=49152;p=36;cycles=0;halted=!1;haltReason=`none`;lastIllegalOpcode=0;bus;constructor(e){this.bus=e}reset(e=49152){this.a=0,this.x=0,this.y=0,this.sp=255,this.p=36,this.pc=e&65535,this.cycles=0,this.halted=!1,this.haltReason=`none`}callSys(e){this.halted=!1,this.haltReason=`none`,this.sp=255,this.push(255),this.push(248),this.pc=e&65535}read(e){return this.bus.read(e&65535)&255}write(e,t){this.bus.write(e&65535,t&255)}read16(e){return this.read(e)|this.read(e+1&65535)<<8}push(e){this.write(256|this.sp,e&255),this.sp=this.sp-1&255}pull(){return this.sp=this.sp+1&255,this.read(256|this.sp)}rts(){let e=this.pull(),t=this.pull();this.pc=(t<<8|e)+1&65535}setFlag(e,t){t?this.p|=e:this.p&=~e}getFlag(e){return(this.p&e)!==0}setZN(e){let t=e&255;return this.setFlag(2,t===0),this.setFlag(128,!!(t&128)),t}fetch8(){let e=this.read(this.pc);return this.pc=this.pc+1&65535,e}fetch16(){return this.fetch8()|this.fetch8()<<8}addrZp(){return this.fetch8()}addrZpX(){return this.fetch8()+this.x&255}addrZpY(){return this.fetch8()+this.y&255}addrAbs(){return this.fetch16()}addrAbsX(){let e=this.fetch16(),t=e+this.x&65535;return{addr:t,cross:(e&65280)!=(t&65280)}}addrAbsY(){let e=this.fetch16(),t=e+this.y&65535;return{addr:t,cross:(e&65280)!=(t&65280)}}addrIndX(){let e=this.fetch8()+this.x&255;return this.read(e)|this.read(e+1&255)<<8}addrIndY(){let e=this.fetch8(),t=this.read(e)|this.read(e+1&255)<<8,n=t+this.y&65535;return{addr:n,cross:(t&65280)!=(n&65280)}}branch(e){let t=this.fetch8();if(!e)return 2;let n=t<128?t:t-256,r=this.pc;return this.pc=this.pc+n&65535,(r&65280)==(this.pc&65280)?3:4}adc(e){let t=+!!this.getFlag(1);if(this.getFlag(8)){let n=(this.a&15)+(e&15)+t,r=(this.a>>4)+(e>>4);n>9&&(n-=10,r++);let i=this.a+e+t;this.setFlag(2,!(i&255)),this.setFlag(128,!!(r&8)),this.setFlag(64,!!(~(this.a^e)&(this.a^(r<<4|n&15))&128)),r>9?(r-=10,this.setFlag(1,!0)):this.setFlag(1,!1),this.a=(r<<4|n&15)&255}else{let n=this.a+e+t,r=n&255;this.setFlag(1,n>255),this.setFlag(64,!!(~(this.a^e)&(this.a^r)&128)),this.a=this.setZN(r)}}sbc(e){let t=+!this.getFlag(1);if(this.getFlag(8)){let n=(this.a&15)-(e&15)-t,r=(this.a>>4)-(e>>4);n<0&&(n+=10,r--);let i=this.a-e-t;this.setFlag(64,!!((this.a^e)&(this.a^i&255)&128)),this.setFlag(2,!(i&255)),this.setFlag(128,!!(i&128)),r<0?(r+=10,this.setFlag(1,!1)):this.setFlag(1,!0),this.a=(r<<4|n&15)&255}else this.adc(e^255)}cmp(e,t){let n=e-t;this.setFlag(1,e>=t),this.setZN(n)}bit(e){this.setFlag(2,(this.a&e)===0),this.setFlag(128,!!(e&128)),this.setFlag(64,!!(e&64))}aslVal(e){return this.setFlag(1,!!(e&128)),this.setZN(e<<1)}lsrVal(e){return this.setFlag(1,!!(e&1)),this.setZN(e>>>1)}rolVal(e){let t=+!!this.getFlag(1);return this.setFlag(1,!!(e&128)),this.setZN(e<<1|t)}rorVal(e){let t=this.getFlag(1)?128:0;return this.setFlag(1,!!(e&1)),this.setZN(e>>>1|t)}step(){if(this.halted)return 0;if(this.pc===65529)return this.halted=!0,this.haltReason=`rts`,0;if(this.pc>=57344&&this.bus.kernalTrap?.(this.pc,this))return this.cycles+=12,12;let e=this.fetch8(),t=2;switch(e){case 169:this.a=this.setZN(this.fetch8()),t=2;break;case 165:this.a=this.setZN(this.read(this.addrZp())),t=3;break;case 181:this.a=this.setZN(this.read(this.addrZpX())),t=4;break;case 173:this.a=this.setZN(this.read(this.addrAbs())),t=4;break;case 189:{let{addr:e,cross:n}=this.addrAbsX();this.a=this.setZN(this.read(e)),t=n?5:4;break}case 185:{let{addr:e,cross:n}=this.addrAbsY();this.a=this.setZN(this.read(e)),t=n?5:4;break}case 161:this.a=this.setZN(this.read(this.addrIndX())),t=6;break;case 177:{let{addr:e,cross:n}=this.addrIndY();this.a=this.setZN(this.read(e)),t=n?6:5;break}case 162:this.x=this.setZN(this.fetch8()),t=2;break;case 166:this.x=this.setZN(this.read(this.addrZp())),t=3;break;case 182:this.x=this.setZN(this.read(this.addrZpY())),t=4;break;case 174:this.x=this.setZN(this.read(this.addrAbs())),t=4;break;case 190:{let{addr:e,cross:n}=this.addrAbsY();this.x=this.setZN(this.read(e)),t=n?5:4;break}case 160:this.y=this.setZN(this.fetch8()),t=2;break;case 164:this.y=this.setZN(this.read(this.addrZp())),t=3;break;case 180:this.y=this.setZN(this.read(this.addrZpX())),t=4;break;case 172:this.y=this.setZN(this.read(this.addrAbs())),t=4;break;case 188:{let{addr:e,cross:n}=this.addrAbsX();this.y=this.setZN(this.read(e)),t=n?5:4;break}case 133:this.write(this.addrZp(),this.a),t=3;break;case 149:this.write(this.addrZpX(),this.a),t=4;break;case 141:this.write(this.addrAbs(),this.a),t=4;break;case 157:this.write(this.addrAbsX().addr,this.a),t=5;break;case 153:this.write(this.addrAbsY().addr,this.a),t=5;break;case 129:this.write(this.addrIndX(),this.a),t=6;break;case 145:this.write(this.addrIndY().addr,this.a),t=6;break;case 134:this.write(this.addrZp(),this.x),t=3;break;case 150:this.write(this.addrZpY(),this.x),t=4;break;case 142:this.write(this.addrAbs(),this.x),t=4;break;case 132:this.write(this.addrZp(),this.y),t=3;break;case 148:this.write(this.addrZpX(),this.y),t=4;break;case 140:this.write(this.addrAbs(),this.y),t=4;break;case 170:this.x=this.setZN(this.a),t=2;break;case 138:this.a=this.setZN(this.x),t=2;break;case 168:this.y=this.setZN(this.a),t=2;break;case 152:this.a=this.setZN(this.y),t=2;break;case 186:this.x=this.setZN(this.sp),t=2;break;case 154:this.sp=this.x,t=2;break;case 72:this.push(this.a),t=3;break;case 104:this.a=this.setZN(this.pull()),t=4;break;case 8:this.push(this.p|48),t=3;break;case 40:this.p=this.pull()&-17|32,t=4;break;case 41:this.a=this.setZN(this.a&this.fetch8()),t=2;break;case 37:this.a=this.setZN(this.a&this.read(this.addrZp())),t=3;break;case 53:this.a=this.setZN(this.a&this.read(this.addrZpX())),t=4;break;case 45:this.a=this.setZN(this.a&this.read(this.addrAbs())),t=4;break;case 61:{let{addr:e,cross:n}=this.addrAbsX();this.a=this.setZN(this.a&this.read(e)),t=n?5:4;break}case 57:{let{addr:e,cross:n}=this.addrAbsY();this.a=this.setZN(this.a&this.read(e)),t=n?5:4;break}case 33:this.a=this.setZN(this.a&this.read(this.addrIndX())),t=6;break;case 49:{let{addr:e,cross:n}=this.addrIndY();this.a=this.setZN(this.a&this.read(e)),t=n?6:5;break}case 9:this.a=this.setZN(this.a|this.fetch8()),t=2;break;case 5:this.a=this.setZN(this.a|this.read(this.addrZp())),t=3;break;case 21:this.a=this.setZN(this.a|this.read(this.addrZpX())),t=4;break;case 13:this.a=this.setZN(this.a|this.read(this.addrAbs())),t=4;break;case 29:{let{addr:e,cross:n}=this.addrAbsX();this.a=this.setZN(this.a|this.read(e)),t=n?5:4;break}case 25:{let{addr:e,cross:n}=this.addrAbsY();this.a=this.setZN(this.a|this.read(e)),t=n?5:4;break}case 1:this.a=this.setZN(this.a|this.read(this.addrIndX())),t=6;break;case 17:{let{addr:e,cross:n}=this.addrIndY();this.a=this.setZN(this.a|this.read(e)),t=n?6:5;break}case 73:this.a=this.setZN(this.a^this.fetch8()),t=2;break;case 69:this.a=this.setZN(this.a^this.read(this.addrZp())),t=3;break;case 85:this.a=this.setZN(this.a^this.read(this.addrZpX())),t=4;break;case 77:this.a=this.setZN(this.a^this.read(this.addrAbs())),t=4;break;case 93:{let{addr:e,cross:n}=this.addrAbsX();this.a=this.setZN(this.a^this.read(e)),t=n?5:4;break}case 89:{let{addr:e,cross:n}=this.addrAbsY();this.a=this.setZN(this.a^this.read(e)),t=n?5:4;break}case 65:this.a=this.setZN(this.a^this.read(this.addrIndX())),t=6;break;case 81:{let{addr:e,cross:n}=this.addrIndY();this.a=this.setZN(this.a^this.read(e)),t=n?6:5;break}case 36:this.bit(this.read(this.addrZp())),t=3;break;case 44:this.bit(this.read(this.addrAbs())),t=4;break;case 105:this.adc(this.fetch8()),t=2;break;case 101:this.adc(this.read(this.addrZp())),t=3;break;case 117:this.adc(this.read(this.addrZpX())),t=4;break;case 109:this.adc(this.read(this.addrAbs())),t=4;break;case 125:{let{addr:e,cross:n}=this.addrAbsX();this.adc(this.read(e)),t=n?5:4;break}case 121:{let{addr:e,cross:n}=this.addrAbsY();this.adc(this.read(e)),t=n?5:4;break}case 97:this.adc(this.read(this.addrIndX())),t=6;break;case 113:{let{addr:e,cross:n}=this.addrIndY();this.adc(this.read(e)),t=n?6:5;break}case 233:this.sbc(this.fetch8()),t=2;break;case 229:this.sbc(this.read(this.addrZp())),t=3;break;case 245:this.sbc(this.read(this.addrZpX())),t=4;break;case 237:this.sbc(this.read(this.addrAbs())),t=4;break;case 253:{let{addr:e,cross:n}=this.addrAbsX();this.sbc(this.read(e)),t=n?5:4;break}case 249:{let{addr:e,cross:n}=this.addrAbsY();this.sbc(this.read(e)),t=n?5:4;break}case 225:this.sbc(this.read(this.addrIndX())),t=6;break;case 241:{let{addr:e,cross:n}=this.addrIndY();this.sbc(this.read(e)),t=n?6:5;break}case 201:this.cmp(this.a,this.fetch8()),t=2;break;case 197:this.cmp(this.a,this.read(this.addrZp())),t=3;break;case 213:this.cmp(this.a,this.read(this.addrZpX())),t=4;break;case 205:this.cmp(this.a,this.read(this.addrAbs())),t=4;break;case 221:{let{addr:e,cross:n}=this.addrAbsX();this.cmp(this.a,this.read(e)),t=n?5:4;break}case 217:{let{addr:e,cross:n}=this.addrAbsY();this.cmp(this.a,this.read(e)),t=n?5:4;break}case 193:this.cmp(this.a,this.read(this.addrIndX())),t=6;break;case 209:{let{addr:e,cross:n}=this.addrIndY();this.cmp(this.a,this.read(e)),t=n?6:5;break}case 224:this.cmp(this.x,this.fetch8()),t=2;break;case 228:this.cmp(this.x,this.read(this.addrZp())),t=3;break;case 236:this.cmp(this.x,this.read(this.addrAbs())),t=4;break;case 192:this.cmp(this.y,this.fetch8()),t=2;break;case 196:this.cmp(this.y,this.read(this.addrZp())),t=3;break;case 204:this.cmp(this.y,this.read(this.addrAbs())),t=4;break;case 230:{let e=this.addrZp();this.write(e,this.setZN(this.read(e)+1)),t=5;break}case 246:{let e=this.addrZpX();this.write(e,this.setZN(this.read(e)+1)),t=6;break}case 238:{let e=this.addrAbs();this.write(e,this.setZN(this.read(e)+1)),t=6;break}case 254:{let e=this.addrAbsX().addr;this.write(e,this.setZN(this.read(e)+1)),t=7;break}case 198:{let e=this.addrZp();this.write(e,this.setZN(this.read(e)-1)),t=5;break}case 214:{let e=this.addrZpX();this.write(e,this.setZN(this.read(e)-1)),t=6;break}case 206:{let e=this.addrAbs();this.write(e,this.setZN(this.read(e)-1)),t=6;break}case 222:{let e=this.addrAbsX().addr;this.write(e,this.setZN(this.read(e)-1)),t=7;break}case 232:this.x=this.setZN(this.x+1),t=2;break;case 202:this.x=this.setZN(this.x-1),t=2;break;case 200:this.y=this.setZN(this.y+1),t=2;break;case 136:this.y=this.setZN(this.y-1),t=2;break;case 10:this.a=this.aslVal(this.a),t=2;break;case 6:{let e=this.addrZp();this.write(e,this.aslVal(this.read(e))),t=5;break}case 22:{let e=this.addrZpX();this.write(e,this.aslVal(this.read(e))),t=6;break}case 14:{let e=this.addrAbs();this.write(e,this.aslVal(this.read(e))),t=6;break}case 30:{let e=this.addrAbsX().addr;this.write(e,this.aslVal(this.read(e))),t=7;break}case 74:this.a=this.lsrVal(this.a),t=2;break;case 70:{let e=this.addrZp();this.write(e,this.lsrVal(this.read(e))),t=5;break}case 86:{let e=this.addrZpX();this.write(e,this.lsrVal(this.read(e))),t=6;break}case 78:{let e=this.addrAbs();this.write(e,this.lsrVal(this.read(e))),t=6;break}case 94:{let e=this.addrAbsX().addr;this.write(e,this.lsrVal(this.read(e))),t=7;break}case 42:this.a=this.rolVal(this.a),t=2;break;case 38:{let e=this.addrZp();this.write(e,this.rolVal(this.read(e))),t=5;break}case 54:{let e=this.addrZpX();this.write(e,this.rolVal(this.read(e))),t=6;break}case 46:{let e=this.addrAbs();this.write(e,this.rolVal(this.read(e))),t=6;break}case 62:{let e=this.addrAbsX().addr;this.write(e,this.rolVal(this.read(e))),t=7;break}case 106:this.a=this.rorVal(this.a),t=2;break;case 102:{let e=this.addrZp();this.write(e,this.rorVal(this.read(e))),t=5;break}case 118:{let e=this.addrZpX();this.write(e,this.rorVal(this.read(e))),t=6;break}case 110:{let e=this.addrAbs();this.write(e,this.rorVal(this.read(e))),t=6;break}case 126:{let e=this.addrAbsX().addr;this.write(e,this.rorVal(this.read(e))),t=7;break}case 76:this.pc=this.fetch16(),t=3;break;case 108:{let e=this.fetch16(),n=this.read(e),r=this.read(e&65280|e+1&255);this.pc=n|r<<8,t=5;break}case 32:{let e=this.fetch16(),n=this.pc-1&65535;this.push(n>>8&255),this.push(n&255),this.pc=e,t=6;break}case 96:this.rts(),t=6;break;case 64:{this.p=this.pull()&-17|32;let e=this.pull(),n=this.pull();this.pc=e|n<<8,t=6;break}case 16:t=this.branch(!this.getFlag(128));break;case 48:t=this.branch(this.getFlag(128));break;case 80:t=this.branch(!this.getFlag(64));break;case 112:t=this.branch(this.getFlag(64));break;case 144:t=this.branch(!this.getFlag(1));break;case 176:t=this.branch(this.getFlag(1));break;case 208:t=this.branch(!this.getFlag(2));break;case 240:t=this.branch(this.getFlag(2));break;case 24:this.setFlag(1,!1),t=2;break;case 56:this.setFlag(1,!0),t=2;break;case 88:this.setFlag(4,!1),t=2;break;case 120:this.setFlag(4,!0),t=2;break;case 184:this.setFlag(64,!1),t=2;break;case 216:this.setFlag(8,!1),t=2;break;case 248:this.setFlag(8,!0),t=2;break;case 234:t=2;break;case 0:this.pc=this.pc+1&65535,this.halted=!0,this.haltReason=`brk`,t=7;break;case 167:{let e=this.read(this.addrZp());this.a=this.x=this.setZN(e),t=3;break}case 183:{let e=this.read(this.addrZpY());this.a=this.x=this.setZN(e),t=4;break}case 175:{let e=this.read(this.addrAbs());this.a=this.x=this.setZN(e),t=4;break}case 191:{let{addr:e,cross:n}=this.addrAbsY(),r=this.read(e);this.a=this.x=this.setZN(r),t=n?5:4;break}case 163:{let e=this.read(this.addrIndX());this.a=this.x=this.setZN(e),t=6;break}case 179:{let{addr:e,cross:n}=this.addrIndY(),r=this.read(e);this.a=this.x=this.setZN(r),t=n?6:5;break}case 171:{let e=this.fetch8();this.a=this.x=this.setZN(e),t=2;break}case 135:this.write(this.addrZp(),this.a&this.x),t=3;break;case 151:this.write(this.addrZpY(),this.a&this.x),t=4;break;case 143:this.write(this.addrAbs(),this.a&this.x),t=4;break;case 131:this.write(this.addrIndX(),this.a&this.x),t=6;break;case 199:{let e=this.addrZp(),n=this.read(e)-1&255;this.write(e,n),this.cmp(this.a,n),t=5;break}case 215:{let e=this.addrZpX(),n=this.read(e)-1&255;this.write(e,n),this.cmp(this.a,n),t=6;break}case 207:{let e=this.addrAbs(),n=this.read(e)-1&255;this.write(e,n),this.cmp(this.a,n),t=6;break}case 223:{let e=this.addrAbsX().addr,n=this.read(e)-1&255;this.write(e,n),this.cmp(this.a,n),t=7;break}case 219:{let e=this.addrAbsY().addr,n=this.read(e)-1&255;this.write(e,n),this.cmp(this.a,n),t=7;break}case 195:{let e=this.addrIndX(),n=this.read(e)-1&255;this.write(e,n),this.cmp(this.a,n),t=8;break}case 211:{let e=this.addrIndY().addr,n=this.read(e)-1&255;this.write(e,n),this.cmp(this.a,n),t=8;break}case 231:{let e=this.addrZp(),n=this.read(e)+1&255;this.write(e,n),this.sbc(n),t=5;break}case 247:{let e=this.addrZpX(),n=this.read(e)+1&255;this.write(e,n),this.sbc(n),t=6;break}case 239:{let e=this.addrAbs(),n=this.read(e)+1&255;this.write(e,n),this.sbc(n),t=6;break}case 255:{let e=this.addrAbsX().addr,n=this.read(e)+1&255;this.write(e,n),this.sbc(n),t=7;break}case 251:{let e=this.addrAbsY().addr,n=this.read(e)+1&255;this.write(e,n),this.sbc(n),t=7;break}case 227:{let e=this.addrIndX(),n=this.read(e)+1&255;this.write(e,n),this.sbc(n),t=8;break}case 243:{let e=this.addrIndY().addr,n=this.read(e)+1&255;this.write(e,n),this.sbc(n),t=8;break}case 7:{let e=this.addrZp(),n=this.aslVal(this.read(e));this.write(e,n),this.a=this.setZN(this.a|n),t=5;break}case 23:{let e=this.addrZpX(),n=this.aslVal(this.read(e));this.write(e,n),this.a=this.setZN(this.a|n),t=6;break}case 15:{let e=this.addrAbs(),n=this.aslVal(this.read(e));this.write(e,n),this.a=this.setZN(this.a|n),t=6;break}case 31:{let e=this.addrAbsX().addr,n=this.aslVal(this.read(e));this.write(e,n),this.a=this.setZN(this.a|n),t=7;break}case 27:{let e=this.addrAbsY().addr,n=this.aslVal(this.read(e));this.write(e,n),this.a=this.setZN(this.a|n),t=7;break}case 3:{let e=this.addrIndX(),n=this.aslVal(this.read(e));this.write(e,n),this.a=this.setZN(this.a|n),t=8;break}case 19:{let e=this.addrIndY().addr,n=this.aslVal(this.read(e));this.write(e,n),this.a=this.setZN(this.a|n),t=8;break}case 39:{let e=this.addrZp(),n=this.rolVal(this.read(e));this.write(e,n),this.a=this.setZN(this.a&n),t=5;break}case 55:{let e=this.addrZpX(),n=this.rolVal(this.read(e));this.write(e,n),this.a=this.setZN(this.a&n),t=6;break}case 47:{let e=this.addrAbs(),n=this.rolVal(this.read(e));this.write(e,n),this.a=this.setZN(this.a&n),t=6;break}case 63:{let e=this.addrAbsX().addr,n=this.rolVal(this.read(e));this.write(e,n),this.a=this.setZN(this.a&n),t=7;break}case 59:{let e=this.addrAbsY().addr,n=this.rolVal(this.read(e));this.write(e,n),this.a=this.setZN(this.a&n),t=7;break}case 35:{let e=this.addrIndX(),n=this.rolVal(this.read(e));this.write(e,n),this.a=this.setZN(this.a&n),t=8;break}case 51:{let e=this.addrIndY().addr,n=this.rolVal(this.read(e));this.write(e,n),this.a=this.setZN(this.a&n),t=8;break}case 71:{let e=this.addrZp(),n=this.lsrVal(this.read(e));this.write(e,n),this.a=this.setZN(this.a^n),t=5;break}case 87:{let e=this.addrZpX(),n=this.lsrVal(this.read(e));this.write(e,n),this.a=this.setZN(this.a^n),t=6;break}case 79:{let e=this.addrAbs(),n=this.lsrVal(this.read(e));this.write(e,n),this.a=this.setZN(this.a^n),t=6;break}case 95:{let e=this.addrAbsX().addr,n=this.lsrVal(this.read(e));this.write(e,n),this.a=this.setZN(this.a^n),t=7;break}case 91:{let e=this.addrAbsY().addr,n=this.lsrVal(this.read(e));this.write(e,n),this.a=this.setZN(this.a^n),t=7;break}case 67:{let e=this.addrIndX(),n=this.lsrVal(this.read(e));this.write(e,n),this.a=this.setZN(this.a^n),t=8;break}case 83:{let e=this.addrIndY().addr,n=this.lsrVal(this.read(e));this.write(e,n),this.a=this.setZN(this.a^n),t=8;break}case 103:{let e=this.addrZp(),n=this.rorVal(this.read(e));this.write(e,n),this.adc(n),t=5;break}case 119:{let e=this.addrZpX(),n=this.rorVal(this.read(e));this.write(e,n),this.adc(n),t=6;break}case 111:{let e=this.addrAbs(),n=this.rorVal(this.read(e));this.write(e,n),this.adc(n),t=6;break}case 127:{let e=this.addrAbsX().addr,n=this.rorVal(this.read(e));this.write(e,n),this.adc(n),t=7;break}case 123:{let e=this.addrAbsY().addr,n=this.rorVal(this.read(e));this.write(e,n),this.adc(n),t=7;break}case 99:{let e=this.addrIndX(),n=this.rorVal(this.read(e));this.write(e,n),this.adc(n),t=8;break}case 115:{let e=this.addrIndY().addr,n=this.rorVal(this.read(e));this.write(e,n),this.adc(n),t=8;break}case 203:{let e=this.fetch8(),n=(this.a&this.x)-e;this.setFlag(1,(this.a&this.x)>=e),this.x=this.setZN(n),t=2;break}case 11:case 43:this.a=this.setZN(this.a&this.fetch8()),this.setFlag(1,!!(this.a&128)),t=2;break;case 75:this.a=this.lsrVal(this.a&this.fetch8()),t=2;break;case 107:this.a=this.rorVal(this.a&this.fetch8()),t=2;break;case 235:this.sbc(this.fetch8()),t=2;break;case 26:case 58:case 90:case 122:case 218:case 250:t=2;break;case 128:case 130:case 137:case 194:case 226:this.fetch8(),t=2;break;case 4:case 68:case 100:this.fetch8(),t=3;break;case 20:case 52:case 84:case 116:case 212:case 244:this.fetch8(),t=4;break;case 12:this.fetch16(),t=4;break;case 28:case 60:case 92:case 124:case 220:case 252:this.fetch16(),t=4;break;default:this.lastIllegalOpcode=e,this.halted=!0,this.haltReason=`jam`,t=2}return this.cycles+=t,t}irq(){if(this.halted||this.getFlag(4))return!1;let e=this.read16(65534),t=this.read16(788);return!e&&!t?!1:(this.push(this.pc>>8&255),this.push(this.pc&255),this.push(this.p&-17|32),this.setFlag(4,!0),e?this.pc=e:(this.push(this.a),this.push(this.x),this.push(this.y),this.pc=t),this.cycles+=7,!0)}nmi(){if(this.halted)return!1;let e=this.read16(65530),t=this.read16(792);return!e&&!t?!1:(this.push(this.pc>>8&255),this.push(this.pc&255),this.push(this.p&-17|32),this.setFlag(4,!0),e?this.pc=e:(this.push(this.a),this.push(this.x),this.push(this.y),this.pc=t),this.cycles+=7,!0)}formatRegisters(){let e=e=>(e&255).toString(16).toUpperCase().padStart(2,`0`);return`${(e=>(e&65535).toString(16).toUpperCase().padStart(4,`0`))(this.pc)}  ${e(this.p)} ${e(this.a)} ${e(this.x)} ${e(this.y)} ${e(this.sp)}`}},ef={IMP:1,ACC:1,IMM:2,ZP:2,ZPX:2,ZPY:2,ABS:3,ABSX:3,ABSY:3,IND:3,INDX:2,INDY:2,REL:2},tf={ADC:{IMM:105,ZP:101,ZPX:117,ABS:109,ABSX:125,ABSY:121,INDX:97,INDY:113},AND:{IMM:41,ZP:37,ZPX:53,ABS:45,ABSX:61,ABSY:57,INDX:33,INDY:49},ASL:{ACC:10,IMP:10,ZP:6,ZPX:22,ABS:14,ABSX:30},BCC:{REL:144},BCS:{REL:176},BEQ:{REL:240},BIT:{ZP:36,ABS:44},BMI:{REL:48},BNE:{REL:208},BPL:{REL:16},BRK:{IMP:0},BVC:{REL:80},BVS:{REL:112},CLC:{IMP:24},CLD:{IMP:216},CLI:{IMP:88},CLV:{IMP:184},CMP:{IMM:201,ZP:197,ZPX:213,ABS:205,ABSX:221,ABSY:217,INDX:193,INDY:209},CPX:{IMM:224,ZP:228,ABS:236},CPY:{IMM:192,ZP:196,ABS:204},DEC:{ZP:198,ZPX:214,ABS:206,ABSX:222},DEX:{IMP:202},DEY:{IMP:136},EOR:{IMM:73,ZP:69,ZPX:85,ABS:77,ABSX:93,ABSY:89,INDX:65,INDY:81},INC:{ZP:230,ZPX:246,ABS:238,ABSX:254},INX:{IMP:232},INY:{IMP:200},JMP:{ABS:76,IND:108},JSR:{ABS:32},LDA:{IMM:169,ZP:165,ZPX:181,ABS:173,ABSX:189,ABSY:185,INDX:161,INDY:177},LDX:{IMM:162,ZP:166,ZPY:182,ABS:174,ABSY:190},LDY:{IMM:160,ZP:164,ZPX:180,ABS:172,ABSX:188},LSR:{ACC:74,IMP:74,ZP:70,ZPX:86,ABS:78,ABSX:94},NOP:{IMP:234},ORA:{IMM:9,ZP:5,ZPX:21,ABS:13,ABSX:29,ABSY:25,INDX:1,INDY:17},PHA:{IMP:72},PHP:{IMP:8},PLA:{IMP:104},PLP:{IMP:40},ROL:{ACC:42,IMP:42,ZP:38,ZPX:54,ABS:46,ABSX:62},ROR:{ACC:106,IMP:106,ZP:102,ZPX:118,ABS:110,ABSX:126},RTI:{IMP:64},RTS:{IMP:96},SBC:{IMM:233,ZP:229,ZPX:245,ABS:237,ABSX:253,ABSY:249,INDX:225,INDY:241},SEC:{IMP:56},SED:{IMP:248},SEI:{IMP:120},STA:{ZP:133,ZPX:149,ABS:141,ABSX:157,ABSY:153,INDX:129,INDY:145},STX:{ZP:134,ZPY:150,ABS:142},STY:{ZP:132,ZPX:148,ABS:140},TAX:{IMP:170},TAY:{IMP:168},TSX:{IMP:186},TXA:{IMP:138},TXS:{IMP:154},TYA:{IMP:152},LAX:{ZP:167,ZPY:183,ABS:175,ABSY:191,INDX:163,INDY:179,IMM:171},SAX:{ZP:135,ZPY:151,ABS:143,INDX:131},DCP:{ZP:199,ZPX:215,ABS:207,ABSX:223,ABSY:219,INDX:195,INDY:211},ISB:{ZP:231,ZPX:247,ABS:239,ABSX:255,ABSY:251,INDX:227,INDY:243},ISC:{ZP:231,ZPX:247,ABS:239,ABSX:255,ABSY:251,INDX:227,INDY:243},SLO:{ZP:7,ZPX:23,ABS:15,ABSX:31,ABSY:27,INDX:3,INDY:19},RLA:{ZP:39,ZPX:55,ABS:47,ABSX:63,ABSY:59,INDX:35,INDY:51},SRE:{ZP:71,ZPX:87,ABS:79,ABSX:95,ABSY:91,INDX:67,INDY:83},RRA:{ZP:103,ZPX:119,ABS:111,ABSX:127,ABSY:123,INDX:99,INDY:115},SBX:{IMM:203},AXS:{IMM:203},ANC:{IMM:11},ALR:{IMM:75},ASR:{IMM:75},ARR:{IMM:107},LAS:{ABSY:187},SHA:{ABSY:159,INDY:147},SHX:{ABSY:158},SHY:{ABSX:156},TAS:{ABSY:155},ANE:{IMM:139},LXA:{IMM:171},USBC:{IMM:235}},nf=Array(256).fill(null);for(let[e,t]of Object.entries(tf))for(let[n,r]of Object.entries(t))r!==void 0&&!nf[r]&&(nf[r]={mnem:e,mode:n});var rf=new Set(Object.keys(tf));function af(e){let t=!1,n=``;for(let r=0;r<e.length;r++){let i=e[r];if(t)i===n&&(t=!1);else if(i===`"`||i===`'`)t=!0,n=i;else if(i===`;`)return e.slice(0,r)}return e}function of(e,t,n,r,i=0){let a=e.trim();if(!a)throw Error(`EMPTY EXPRESSION`);let o=0,s=!1,c=()=>{for(;o<a.length&&/\s/.test(a[o]);)o++},l=()=>{let e=u();for(;c(),a[o]===`|`;)o++,e|=u();return e},u=()=>{let e=d();for(;c(),a[o]===`^`;)o++,e^=d();return e},d=()=>{let e=f();for(;c(),a[o]===`&`;)o++,e&=f();return e},f=()=>{let e=p();for(;;)if(c(),a.startsWith(`<<`,o))o+=2,e<<=p();else if(a.startsWith(`>>`,o))o+=2,e>>=p();else break;return e},p=()=>{let e=m();for(;;)if(c(),a[o]===`+`)o++,e+=m();else if(a[o]===`-`)o++,e-=m();else break;return e},m=()=>{let e=h();for(;;)if(c(),a[o]===`*`)o++,e*=h();else if(a[o]===`/`){o++;let t=h();e=t===0?0:Math.trunc(e/t)}else break;return e},h=()=>(c(),a[o]===`<`?(o++,h()&255):a[o]===`>`?(o++,h()>>8&255):a[o]===`-`?(o++,-h()):a[o]===`+`?(o++,h()):a[o]===`~`?(o++,~h()):g()),g=()=>{if(c(),a[o]===`(`){o++;let e=l();if(c(),a[o]!==`)`)throw Error(`MISSING )`);return o++,e}if(a[o]===`*`)return o++,n;if(a[o]===`$`){o++;let e=o;for(;o<a.length&&/[0-9a-fA-F]/.test(a[o]);)o++;if(o===e)throw Error(`BAD HEX`);return parseInt(a.slice(e,o),16)}if(a[o]===`%`){o++;let e=o;for(;o<a.length&&/[01_]/.test(a[o]);)o++;if(o===e)throw Error(`BAD BINARY`);return parseInt(a.slice(e,o).replace(/_/g,``),2)}if(a[o]===`'`&&o+2<a.length&&a[o+2]===`'`){let e=a.charCodeAt(o+1);return o+=3,e}if(/[0-9]/.test(a[o]??``)){let e=o;if(a[o]===`0`&&(a[o+1]===`x`||a[o+1]===`X`)){o+=2;let e=o;for(;o<a.length&&/[0-9a-fA-F]/.test(a[o]);)o++;return parseInt(a.slice(e,o),16)}for(;o<a.length&&/[0-9]/.test(a[o]);)o++;return parseInt(a.slice(e,o),10)}if(/[A-Za-z_.]/.test(a[o]??``)){let e=o;for(;o<a.length&&/[A-Za-z0-9_.]/.test(a[o]);)o++;let n=a.slice(e,o).toUpperCase();if(n.startsWith(`.`)){let e=`@@${i}${n}`;if(e in t)return t[e]}if(n in t)return t[n];if(r)throw Error(`UNKNOWN SYMBOL ${n}`);return s=!0,0}throw Error(`UNEXPECTED '${a.slice(o,o+8)}'`)},_=l();if(c(),o<a.length)throw Error(`TRAILING '${a.slice(o)}'`);return s?null:_}function sf(e){let t=[],n=``,r=!1,i=``;for(let a=0;a<e.length;a++){let o=e[a];r?(n+=o,o===i&&(r=!1)):o===`"`||o===`'`?(r=!0,i=o,n+=o):o===`,`?(t.push(n.trim()),n=``):n+=o}return n.trim()&&t.push(n.trim()),t}function cf(e){let t=e.trim();if(!t)return{kind:`IMP`,expr:``};if(/^[Aa]$/.test(t))return{kind:`ACC`,expr:``};if(t.startsWith(`#`))return{kind:`IMM`,expr:t.slice(1).trim()};let n=t.match(/^\((.+),\s*[Xx]\)$/);if(n)return{kind:`INDX`,expr:n[1].trim()};let r=t.match(/^\((.+)\),\s*[Yy]$/);if(r)return{kind:`INDY`,expr:r[1].trim()};if(t.startsWith(`(`)&&t.endsWith(`)`)){let e=0,n=!0;for(let r=0;r<t.length-1;r++)if(t[r]===`(`?e++:t[r]===`)`&&e--,e===0){n=!1;break}if(n)return{kind:`IND`,expr:t.slice(1,-1).trim()}}let i=t.match(/^(.+),\s*[Xx]$/);if(i)return{kind:`X`,expr:i[1].trim()};let a=t.match(/^(.+),\s*[Yy]$/);return a?{kind:`Y`,expr:a[1].trim()}:{kind:`DIRECT`,expr:t}}function lf(e,t,n,r,i,a,o=0){let s=e,c=!1,l=!1,u=e.match(/^([A-Z]{3,4})\.(W|B|Z)$/);u&&(s=u[1],c=u[2]===`W`,l=u[2]===`B`||u[2]===`Z`);let d=tf[s];if(!d)throw Error(`UNKNOWN OPCODE ${e}`);let f=cf(t),p=i===2;if(d.REL!==void 0){if(f.kind!==`DIRECT`)throw Error(`BAD BRANCH OPERAND`);let e=of(f.expr,n,r,p,o),t=0;if(e!==null){let n=e-(r+2);if(p&&(n<-128||n>127))throw Error(`BRANCH OUT OF RANGE (${n})`);t=n&255}return{mode:`REL`,opcode:d.REL,size:2,bytes:[d.REL,t]}}if(f.kind===`IMP`){if(d.IMP!==void 0)return{mode:`IMP`,opcode:d.IMP,size:1,bytes:[d.IMP]};if(d.ACC!==void 0)return{mode:`ACC`,opcode:d.ACC,size:1,bytes:[d.ACC]};throw Error(`${s} NEEDS OPERAND`)}if(f.kind===`ACC`&&d.ACC!==void 0)return{mode:`ACC`,opcode:d.ACC,size:1,bytes:[d.ACC]};if(f.kind===`IMM`){if(d.IMM===void 0)throw Error(`${s} NO IMM MODE`);let e=of(f.expr,n,r,p,o)??0;return{mode:`IMM`,opcode:d.IMM,size:2,bytes:[d.IMM,e&255]}}if(f.kind===`INDX`){if(d.INDX===void 0)throw Error(`${s} NO (ZP,X) MODE`);let e=of(f.expr,n,r,p,o)??0;return{mode:`INDX`,opcode:d.INDX,size:2,bytes:[d.INDX,e&255]}}if(f.kind===`INDY`){if(d.INDY===void 0)throw Error(`${s} NO (ZP),Y MODE`);let e=of(f.expr,n,r,p,o)??0;return{mode:`INDY`,opcode:d.INDY,size:2,bytes:[d.INDY,e&255]}}if(f.kind===`IND`&&d.IND!==void 0){let e=of(f.expr,n,r,p,o)??0;return{mode:`IND`,opcode:d.IND,size:3,bytes:[d.IND,e&255,e>>8&255]}}let m=of(f.kind===`ACC`||f.kind===`IND`?t.trim():f.expr,n,r,p,o),h=!c&&(l||m!==null&&m>=0&&m<=255);if(f.kind===`X`){if((a?a===`ZPX`:h&&d.ZPX!==void 0)&&d.ZPX!==void 0)return{mode:`ZPX`,opcode:d.ZPX,size:2,bytes:[d.ZPX,(m??0)&255]};if(d.ABSX!==void 0){let e=m??0;return{mode:`ABSX`,opcode:d.ABSX,size:3,bytes:[d.ABSX,e&255,e>>8&255]}}if(d.ZPX!==void 0)return{mode:`ZPX`,opcode:d.ZPX,size:2,bytes:[d.ZPX,(m??0)&255]};throw Error(`${s} NO ,X MODE`)}if(f.kind===`Y`){if((a?a===`ZPY`:h&&d.ZPY!==void 0)&&d.ZPY!==void 0)return{mode:`ZPY`,opcode:d.ZPY,size:2,bytes:[d.ZPY,(m??0)&255]};if(d.ABSY!==void 0){let e=m??0;return{mode:`ABSY`,opcode:d.ABSY,size:3,bytes:[d.ABSY,e&255,e>>8&255]}}if(d.ZPY!==void 0)return{mode:`ZPY`,opcode:d.ZPY,size:2,bytes:[d.ZPY,(m??0)&255]};throw Error(`${s} NO ,Y MODE`)}if((a?a===`ZP`:h&&d.ZP!==void 0)&&d.ZP!==void 0)return{mode:`ZP`,opcode:d.ZP,size:2,bytes:[d.ZP,(m??0)&255]};if(d.ABS!==void 0){let e=m??0;return{mode:`ABS`,opcode:d.ABS,size:3,bytes:[d.ABS,e&255,e>>8&255]}}if(d.ZP!==void 0)return{mode:`ZP`,opcode:d.ZP,size:2,bytes:[d.ZP,(m??0)&255]};throw Error(`${s} BAD MODE`)}function uf(e){let t=e.replace(/[^0-9a-fA-F]/g,``);if(t.length%2!=0)throw Error(`ODD HEX DIGITS`);let n=[];for(let e=0;e<t.length;e+=2)n.push(parseInt(t.slice(e,e+2),16));return n}function df(e){let t=e.replace(/\r\n/g,`
`).replace(/\r/g,`
`).split(`
`),n=[],r=0;for(let e=0;e<t.length;e++){let i=e+1,a=af(t[e]).trim();if(!a){n.push({lineNo:i,op:``,arg:``,kind:`EMPTY`,scopeId:r});continue}let o=a.match(/^\*\s*=\s*(.+)$/);if(o){n.push({lineNo:i,op:`ORG`,arg:o[1].trim(),kind:`ORG`,scopeId:r});continue}let s=a.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*(?:=|\bEQU\b)\s*(.+)$/i);if(s){n.push({lineNo:i,op:`EQU`,equName:s[1].toUpperCase(),arg:s[2].trim(),kind:`EQU`,scopeId:r});continue}let c=a.match(/^([A-Za-z_][A-Za-z0-9_]*)\s+SUBROUTINE\b(.*)$/i);if(c){r++,n.push({lineNo:i,label:c[1].toUpperCase(),op:`SUBROUTINE`,arg:c[2].trim(),kind:`SUBROUTINE`,scopeId:r});continue}let l,u=a.match(/^([A-Za-z_.][A-Za-z0-9_.]*):(.*)$/);if(u&&(l=u[1].toUpperCase(),a=u[2].trim(),!a)){n.push({lineNo:i,label:l,op:``,arg:``,kind:`EMPTY`,scopeId:r});continue}let d=a.match(/^([.!A-Za-z_][A-Za-z0-9_.]*)\s*(.*)$/);if(!d){n.push({lineNo:i,label:l,op:a.toUpperCase(),arg:``,kind:`INST`,scopeId:r});continue}let f=d[1].toUpperCase(),p=d[2].trim(),m=f.replace(/^[.!]/,``);m===`SUBROUTINE`?(r++,n.push({lineNo:i,label:l,op:`SUBROUTINE`,arg:p,kind:`SUBROUTINE`,scopeId:r})):m===`PROCESSOR`||m===`SEG`||m===`SEG.U`||m===`LIST`||m===`NOLIST`?n.push({lineNo:i,label:l,op:``,arg:``,kind:`EMPTY`,scopeId:r}):m===`ORG`?n.push({lineNo:i,label:l,op:`ORG`,arg:p,kind:`ORG`,scopeId:r}):m===`HEX`?n.push({lineNo:i,label:l,op:`HEX`,arg:p,kind:`HEX`,scopeId:r}):m===`BYTE`||m===`DB`||m===`DC.B`||m===`TEXT`||m===`PETSCII`||m===`ASCII`?n.push({lineNo:i,label:l,op:`BYTE`,arg:p,kind:`BYTE`,scopeId:r}):m===`WORD`||m===`DW`||m===`DC.W`?n.push({lineNo:i,label:l,op:`WORD`,arg:p,kind:`WORD`,scopeId:r}):m===`FILL`||m===`DS`||m===`DS.B`||m===`RES`?n.push({lineNo:i,label:l,op:`FILL`,arg:p,kind:`FILL`,scopeId:r}):n.push({lineNo:i,label:l,op:f,arg:p,kind:`INST`,scopeId:r})}return n}function ff(e,t=49152){let n=df(e),r={},i=[],a=new Map,o=t&65535,s=-1;for(let e=0;e<n.length;e++){let t=n[e];try{if(t.label){let e=t.label.startsWith(`.`)?`@@${t.scopeId}${t.label}`:t.label;r[e]=o}if(t.kind===`EMPTY`||t.kind===`SUBROUTINE`)continue;if(t.kind===`EQU`&&t.equName){let e=of(t.arg,r,o,!1,t.scopeId);e!==null&&(r[t.equName]=e);continue}if(t.kind===`ORG`){let e=of(t.arg,r,o,!0,t.scopeId);if(e===null)throw Error(`BAD ORG`);o=e&65535,s<0&&(s=o);continue}if(s<0&&(s=o),t.kind===`HEX`){let e=uf(t.arg);o=o+e.length&65535}else if(t.kind===`BYTE`){let e=sf(t.arg);for(let t of e)o=t.startsWith(`"`)&&t.endsWith(`"`)||t.startsWith(`'`)&&t.endsWith(`'`)&&t.length>3?o+t.length-2&65535:o+1&65535}else if(t.kind===`WORD`){let e=sf(t.arg);o=o+e.length*2&65535}else if(t.kind===`FILL`){let e=of(sf(t.arg)[0]??`0`,r,o,!0,t.scopeId)??0;o=o+Math.max(0,e)&65535}else if(t.kind===`INST`){let n=lf(t.op,t.arg,r,o,1,void 0,t.scopeId);a.set(e,n.mode),o=o+n.size&65535}}catch(e){i.push(`LINE ${t.lineNo}: ${e.message}`)}}for(let e of n)if(e.kind===`EQU`&&e.equName&&!(e.equName in r))try{let n=of(e.arg,r,t,!0,e.scopeId);n!==null&&(r[e.equName]=n)}catch(t){i.push(`LINE ${e.lineNo}: ${t.message}`)}if(i.length>0)return{ok:!1,segments:[],entryAddr:t,totalBytes:0,symbols:r,errors:i};let c=[],l=null;o=t&65535;let u=e=>{l&&l.org+l.bytes.length===o||(l={org:o,bytes:[]},c.push(l)),l.bytes.push(e&255),o=o+1&65535};for(let e=0;e<n.length;e++){let s=n[e];if(s.kind!==`EMPTY`&&s.kind!==`EQU`&&s.kind!==`SUBROUTINE`)try{if(s.kind===`ORG`){o=(of(s.arg,r,o,!0,s.scopeId)??t)&65535,l=null;continue}if(s.kind===`HEX`)for(let e of uf(s.arg))u(e);else if(s.kind===`BYTE`){let e=sf(s.arg);for(let t of e)if(t.startsWith(`"`)&&t.endsWith(`"`)||t.startsWith(`'`)&&t.endsWith(`'`)&&t.length>3){let e=t.slice(1,-1);for(let t=0;t<e.length;t++)u(e.charCodeAt(t))}else u(of(t,r,o,!0,s.scopeId)??0)}else if(s.kind===`WORD`){let e=sf(s.arg);for(let t of e){let e=of(t,r,o,!0,s.scopeId)??0;u(e&255),u(e>>8&255)}}else if(s.kind===`FILL`){let e=sf(s.arg),t=of(e[0]??`0`,r,o,!0,s.scopeId)??0,n=e[1]?of(e[1],r,o,!0,s.scopeId)??0:0;for(let e=0;e<t;e++)u(n)}else if(s.kind===`INST`){let t=lf(s.op,s.arg,r,o,2,a.get(e),s.scopeId);for(let e of t.bytes)u(e)}}catch(e){i.push(`LINE ${s.lineNo}: ${e.message}`)}}let d=c.reduce((e,t)=>e+t.bytes.length,0),f=s<0?t:s;for(let e of c){if(e.org===32768&&e.bytes.length>=9&&e.bytes[4]===195&&e.bytes[5]===194&&e.bytes[6]===205&&e.bytes[7]===56&&e.bytes[8]===48){let t=e.bytes[0]|e.bytes[1]<<8;t>=32777&&(f=t)}if(e.org<=65532&&e.org+e.bytes.length>=65534){let t=e.bytes[65532-e.org]|e.bytes[65533-e.org]<<8;t>=2048&&(f=t)}}return{ok:i.length===0,segments:c,entryAddr:f,totalBytes:d,symbols:r,errors:i}}function pf(e,t,n={}){let r=af(t).trim().match(/^([A-Za-z]{3})\s*(.*)$/);if(!r)return{ok:!1,error:`SYNTAX`};let i=r[1].toUpperCase(),a=r[2].trim();try{return{ok:!0,bytes:lf(i,a,n,e&65535,2).bytes}}catch(e){return{ok:!1,error:e.message}}}function mf(e,t){let n=t&65535,r=e[n],i=nf[r],a=e=>(e&255).toString(16).toUpperCase().padStart(2,`0`),o=e=>(e&65535).toString(16).toUpperCase().padStart(4,`0`);if(!i)return{text:`??? ($${a(r)})`,bytes:[r],size:1};let s=ef[i.mode],c=e[n+1&65535],l=e[n+2&65535],u=c|l<<8,d=s===1?[r]:s===2?[r,c]:[r,c,l],f=``;switch(i.mode){case`IMP`:f=``;break;case`ACC`:f=` A`;break;case`IMM`:f=` #$${a(c)}`;break;case`ZP`:f=` $${a(c)}`;break;case`ZPX`:f=` $${a(c)},X`;break;case`ZPY`:f=` $${a(c)},Y`;break;case`ABS`:f=` $${o(u)}`;break;case`ABSX`:f=` $${o(u)},X`;break;case`ABSY`:f=` $${o(u)},Y`;break;case`IND`:f=` ($${o(u)})`;break;case`INDX`:f=` ($${a(c)},X)`;break;case`INDY`:f=` ($${a(c)}),Y`;break;case`REL`:{let e=c<128?c:c-256;f=` $${o(n+2+e&65535)}`;break}}return{text:`${i.mnem}${f}`,bytes:d,size:s}}function hf(e){let t=e.replace(/\r\n/g,`
`).split(`
`).map(e=>af(e).trim()).filter(e=>e.length>0);if(t.length===0)return!1;let n=0,r=0;for(let e of t){if(/^\d+\s+/.test(e)){n++;continue}if(/^\*\s*=|^\.?(ORG|BYTE|WORD|DB|DW|DC\.B|DC\.W|DS\.B|HEX|TEXT|FILL|PROCESSOR|SUBROUTINE)\b/i.test(e)){r+=2;continue}let t=(e.replace(/^[A-Za-z_.][A-Za-z0-9_.]*:\s*/,``).split(/\s+/)[0]?.toUpperCase()??``).replace(/\.(W|B|Z)$/,``);rf.has(t)&&r++}return n===0&&r>=2}var $=class extends Error{constructor(e){super(e),this.name=`BasicError`}},gf=`PRINT.INPUT.GOTO.GOSUB.RETURN.IF.THEN.FOR.TO.STEP.NEXT.LET.DIM.REM.END.STOP.CONT.LIST.RUN.NEW.CLR.DATA.READ.RESTORE.POKE.SYS.GET.ON.WAIT.LOAD.SAVE.VERIFY.OPEN.CLOSE.CMD.DEF.FN`.split(`.`),_f=[2,8,16,24,38,56,68,80,100,250,500,800,1e3,3e3,5e3,8e3],vf=[6,24,48,72,114,168,204,240,300,750,1500,2400,3e3,9e3,15e3,24e3],yf={Backspace:[0,0],Enter:[0,1],ArrowRight:[0,2],F7:[0,3],F1:[0,4],F3:[0,5],F5:[0,6],ArrowDown:[0,7],3:[1,0],W:[1,1],A:[1,2],4:[1,3],Z:[1,4],S:[1,5],E:[1,6],Shift:[1,7],5:[2,0],R:[2,1],D:[2,2],6:[2,3],C:[2,4],F:[2,5],T:[2,6],X:[2,7],7:[3,0],Y:[3,1],G:[3,2],8:[3,3],B:[3,4],H:[3,5],U:[3,6],V:[3,7],9:[4,0],I:[4,1],J:[4,2],0:[4,3],M:[4,4],K:[4,5],O:[4,6],N:[4,7],"+":[5,0],P:[5,1],L:[5,2],"-":[5,3],".":[5,4],":":[5,5],"@":[5,6],",":[5,7],"*":[6,1],";":[6,2],Home:[6,3],"=":[6,5],"/":[6,7],1:[7,0],2:[7,3]," ":[7,4],Q:[7,6]},bf=class{screen;disk;options;program=new Map;sortedLines=[];directoryListing=null;diskTimer=null;vars=new Map;arrays=new Map;forStack=[];gosubStack=[];dataItems=[];dataPointer=0;openFiles=new Map;ioStatus=0;running=!1;pcLineIndex=0;pcOffset=0;currentLineNum=null;stoppedState=null;inputState=null;loadedBuiltinName=null;pendingEchoInput=null;lastEchoCelebrationAt=-99999;keyBuffer=[];bootTime=performance.now();rngState=305419896;directRemainder=null;ram=new Uint8Array(65536);cpu;cpuRunning=!1;cpuReturnToBasic=null;cpuReturnToMonitor=!1;currentRasterLine=0;rasterIrqLine=0;vicD019=0;vicD01A=0;jiffyLow=0;cpuPort01=55;cartRomStart=0;cartRomEnd=0;sidV3Phase=`idle`;sidV3Env=0;sidV3Ctrl=0;sidV3Ad=0;sidV3Sr=0;joyHeldBits=0;joyPulseTimers=[0,0,0,0,0];cia1Pra=255;cia1TaLatch=16667;cia1TaCounter=16667;cia1TbLatch=65535;cia1TbCounter=65535;cia1IcrMask=0;cia1IcrData=0;cia1Cra=0;cia1Crb=0;cia2TaLatch=65535;cia2TaCounter=65535;cia2TbLatch=65535;cia2TbCounter=65535;cia2IcrMask=0;cia2IcrData=0;cia2Cra=0;cia2Crb=0;keyMatrix=new Uint8Array(8);keyMatrixPulse=new Float32Array(64);monitorMode=!1;monAssemblePc=49152;monDisasmPc=49152;monMemPc=49152;lastAsmSymbols={};lastAsmEntry=49152;constructor(e,t={}){this.screen=e,this.screen.attachRam(this.ram),this.disk=t.disk??new Qd,this.options=t,this.cpu=new $d({read:e=>this.peek(e),write:(e,t)=>this.poke(e,t),kernalTrap:(e,t)=>this.handleKernalTrap(e,t)}),this.boot()}setJoystickBit(e,t){e<0||e>4||(t?this.joyHeldBits|=1<<e:this.joyHeldBits&=~(1<<e))}pulseJoystickBit(e,t=.22){e<0||e>4||(this.joyPulseTimers[e]=Math.max(this.joyPulseTimers[e],t))}setMatrixKey(e,t){let n=yf[e]??yf[e.toUpperCase()];if(!n)return;let[r,i]=n;t?this.keyMatrix[r]|=1<<i:this.keyMatrix[r]&=~(1<<i)}pulseMatrixKey(e,t=.14){let n=yf[e]??yf[e.toUpperCase()];if(!n)return;let r=n[0]*8+n[1];this.keyMatrixPulse[r]=Math.max(this.keyMatrixPulse[r],t)}clearMatrixKeys(){this.keyMatrix.fill(0),this.keyMatrixPulse.fill(0)}getJoy2Byte(){let e=this.joyHeldBits;for(let t=0;t<5;t++)this.joyPulseTimers[t]>0&&(e|=1<<t);return~e&255}readCia1PortB(){let e=0;for(let t=0;t<8;t++)if(!(this.cia1Pra&1<<t)){e|=this.keyMatrix[t];let n=t*8;for(let t=0;t<8;t++)this.keyMatrixPulse[n+t]>0&&(e|=1<<t)}let t=this.joyHeldBits;for(let e=0;e<5;e++)this.joyPulseTimers[e]>0&&(t|=1<<e);return~(e|t)&255}assembleSource(e,t=49152){let n=ff(e,t);if(n.ok){let e=!1;this.cartRomStart=0,this.cartRomEnd=0;for(let t of n.segments){(t.org>=57344||t.org+t.bytes.length>61440)&&(e=!0,this.cartRomStart=t.org,this.cartRomEnd=t.org+t.bytes.length-1&65535),t.org===32768&&t.bytes.length>=9&&t.bytes[4]===195&&t.bytes[5]===194&&t.bytes[6]===205&&t.bytes[7]===56&&t.bytes[8]===48&&(this.cartRomStart=32768,this.cartRomEnd=Math.min(49151,32768+t.bytes.length-1));for(let e=0;e<t.bytes.length;e++)this.ram[t.org+e&65535]=t.bytes[e]&255}this.screen.ultimaxMirror=e,this.cpuPort01=55,this.lastAsmSymbols=n.symbols,this.lastAsmEntry=n.entryAddr,this.monDisasmPc=n.entryAddr,this.monMemPc=n.entryAddr,this.monAssemblePc=n.entryAddr,this.cpu.pc=n.entryAddr}return n}boot(){this.program.clear(),this.sortedLines=[],this.directoryListing=null,this.diskTimer=null,this.cpuRunning=!1,this.cpuReturnToBasic=null,this.cpuReturnToMonitor=!1,this.monitorMode=!1,this.ram.fill(0),this.vicD019=0,this.vicD01A=0,this.rasterIrqLine=0,this.currentRasterLine=0,this.joyHeldBits=0,this.joyPulseTimers.fill(0),this.cpu.reset(49152),this.options.onDiskActivity?.(`idle`),this.options.onSidSilence?.(),this.clearRuntime(),this.bootTime=performance.now(),this.screen.reset(),this.screen.printLine(``),this.screen.printLine(`    **** COMMODORE 64 BASIC V2 ****`),this.screen.printLine(``),this.screen.printLine(` 64K RAM SYSTEM  38911 BASIC BYTES FREE`),this.screen.printLine(``),this.screen.printLine(`READY.`),this.screen.cursorEnabled=!0,this.screen.resetBlink()}setIoStatus(e){this.ioStatus=e&255,this.ram[144]=this.ioStatus}clearRuntime(){this.vars.clear(),this.arrays.clear(),this.forStack=[],this.gosubStack=[],this.dataItems=[],this.dataPointer=0,this.openFiles.clear(),this.setIoStatus(0),this.running=!1,this.inputState=null,this.currentLineNum=null,this.stoppedState=null,this.directRemainder=null,this.keyBuffer=[]}rebuildLineIndex(){this.sortedLines=Array.from(this.program.keys()).sort((e,t)=>e-t)}bytesFree(){let e=0;for(let[,t]of this.program)e+=t.length+5;for(let[t,n]of this.vars)e+=t.length+(typeof n==`string`?n.length+5:7);return Math.max(0,38911-e)}exportListing(){return this.sortedLines.length>0?this.sortedLines.map(e=>`${e} ${this.program.get(e)??``}`).join(`
`):this.directoryListing?this.directoryListing.map(e=>e.replace(/[\x12\x92]/g,``)).join(`
`):``}pasteText(e){let t=e.replace(/\r\n/g,`
`).replace(/\r/g,`
`);if(!t)return 0;if(this.inputState||!t.includes(`
`)){let e=t.split(`
`)[0];for(let t=0;t<e.length;t++)this.screen.typeChar(e[t]);return 1}if((this.running||this.cpuRunning||this.diskTimer)&&this.breakProgram(),hf(t)){let e=e=>(e&65535).toString(16).toUpperCase().padStart(4,`0`);this.screen.printLine(`ASSEMBLING 6502...`);let n=this.assembleSource(t);if(!n.ok){for(let e of n.errors.slice(0,5))this.screen.printLine(`?ASM ${e}`);return this.screen.printLine(`READY.`),this.screen.cursorEnabled=!0,this.screen.resetBlink(),t.split(`
`).length}let r=n.segments[0]?.org??n.entryAddr,i=n.segments[n.segments.length-1],a=i?i.org+Math.max(0,i.bytes.length-1)&65535:n.entryAddr;return this.screen.printLine(`OK: $${e(r)}-$${e(a)} (${n.totalBytes} BYTES)`),this.screen.printLine(`TYPE SYS ${n.entryAddr} TO RUN (OR MON)`),this.screen.printLine(this.monitorMode?`.`:`READY.`),this.screen.cursorEnabled=!0,this.screen.resetBlink(),t.split(`
`).length}let n=t.split(`
`).map(e=>e.trim()).filter(e=>e.length>0),r=0;for(let e of n){this.screen.printLine(e),r++;let t=e.match(/^(\d+)\s*(.*)$/);if(t){let e=parseInt(t[1],10),n=t[2].trim();e<=63999&&(n.length===0?this.program.delete(e):this.program.set(e,n),this.loadedBuiltinName=null,this.directoryListing=null,this.rebuildLineIndex(),this.stoppedState=null)}else if(this.executeDirect(e),this.running||this.inputState||this.diskTimer)break}return this.running||this.inputState||this.diskTimer||(this.screen.cursorEnabled=!0,this.screen.resetBlink()),r}handleKey(e,t=!1,n=!1){if(n)return!1;if(e===`Escape`||t&&(e===`c`||e===`C`))return this.breakProgram(),!0;if(e===`Home`||t&&(e===`l`||e===`L`))return this.running||this.cpuRunning||this.inputState||(t?this.screen.clear():this.screen.home()),!0;if(this.diskTimer)return!0;if((this.running||this.cpuRunning)&&!this.inputState)return e.length===1?this.keyBuffer.length<16&&this.keyBuffer.push(e.toUpperCase()):e===`Enter`&&this.keyBuffer.length<16&&this.keyBuffer.push(`\r`),!0;if(e===`Enter`)return this.onReturnPressed(),!0;if(e===`Backspace`){if(this.inputState){let e=this.screen.scrollCount-this.inputState.scrollSnapshot,t=Math.max(0,this.inputState.promptRow-e);this.screen.backspace(this.inputState.promptCol,t)}else this.screen.backspace();return!0}if(e===`ArrowLeft`){if(this.inputState){let e=this.screen.scrollCount-this.inputState.scrollSnapshot,t=Math.max(0,this.inputState.promptRow-e);(this.screen.cursorY>t||this.screen.cursorX>this.inputState.promptCol)&&this.screen.moveCursor(-1,0)}else this.screen.moveCursor(-1,0);return!0}return e===`ArrowRight`?(this.screen.moveCursor(1,0),!0):e===`ArrowUp`?(this.inputState||this.screen.moveCursor(0,-1),!0):e===`ArrowDown`?(this.inputState||this.screen.moveCursor(0,1),!0):e.length===1&&!t&&(this.screen.typeChar(e),!0)}stepSidV3Envelope(e){if(this.sidV3Phase===`idle`)return;let t=e*1e3,n=(this.sidV3Sr>>4&15)*17;if(this.sidV3Phase===`attack`){let e=_f[this.sidV3Ad>>4&15];this.sidV3Env+=255*t/e,this.sidV3Env>=255&&(this.sidV3Env=255,this.sidV3Phase=`decay`)}else if(this.sidV3Phase===`decay`){let e=vf[this.sidV3Ad&15];this.sidV3Env-=255*t/e,this.sidV3Env<=n&&(this.sidV3Env=n)}else if(this.sidV3Phase===`release`){let e=vf[this.sidV3Sr&15];this.sidV3Env-=255*t/e,this.sidV3Env<=0&&(this.sidV3Env=0,this.sidV3Phase=`idle`)}}breakProgram(){if(this.cpuRunning){let e=this.screen.isBitmapMode(),t=this.cpuReturnToMonitor;this.cpuRunning=!1,this.cpuReturnToBasic=null,this.cpuReturnToMonitor=!1,this.running=!1,this.vicD01A=0,this.vicD019=0,this.cia1Cra=0,this.cia1Crb=0,this.cia1IcrMask=0,this.cia1IcrData=0,this.cia2Cra=0,this.cia2Crb=0,this.cia2IcrMask=0,this.cia2IcrData=0,this.options.onSidSilence?.(),this.screen.resetVic(),e?(this.screen.setBorder(14),this.screen.setBg(6),this.screen.setTextColor(14),this.screen.clear()):this.screen.newLine(),this.screen.printLine(`BREAK`),t||this.monitorMode?(this.monitorMode=!0,this.screen.printLine(` PC  SR AC XR YR SP`),this.screen.printLine(`.${this.cpu.formatRegisters()}`),this.screen.print(`.`)):this.screen.printLine(`READY.`),this.screen.cursorEnabled=!0,this.screen.resetBlink()}else if(this.diskTimer)this.diskTimer=null,this.options.onDiskActivity?.(`idle`),this.screen.newLine(),this.screen.printLine(`BREAK`),this.screen.printLine(`READY.`),this.screen.cursorEnabled=!0,this.screen.resetBlink();else if(this.running||this.inputState){let e=this.currentLineNum;this.stoppedState=this.running?{lineIndex:this.pcLineIndex,offset:this.pcOffset}:null,this.running=!1,this.inputState=null,this.directRemainder=null,this.options.onSidSilence?.(),this.screen.newLine(),e===null?this.screen.printLine(`BREAK`):this.screen.printLine(`BREAK IN ${e}`),this.screen.printLine(`READY.`),this.screen.cursorEnabled=!0,this.screen.resetBlink()}}step(e=24,t=1/60){for(let e=0;e<5;e++)this.joyPulseTimers[e]>0&&(this.joyPulseTimers[e]=Math.max(0,this.joyPulseTimers[e]-t));for(let e=0;e<64;e++)this.keyMatrixPulse[e]>0&&(this.keyMatrixPulse[e]=Math.max(0,this.keyMatrixPulse[e]-t));if(this.jiffyLow=this.jiffyLow+1&255,this.ram[162]=this.jiffyLow,this.stepSidV3Envelope(t),this.diskTimer){if(this.diskTimer.remaining-=t,this.diskTimer.remaining<=0){if(this.diskTimer.phase===`searching`)this.diskTimer.phase=`transfer`,this.diskTimer.remaining=.58,this.diskTimer.mode===`load`?this.screen.printLine(`LOADING`):this.diskTimer.mode===`verify`&&this.screen.printLine(`VERIFYING`);else{let e=this.diskTimer.finish;this.diskTimer=null,e()}}return}if(this.cpuRunning){this.stepCpuFrame();return}if(!this.running||this.inputState)return;let n=0;for(;this.running&&!this.cpuRunning&&!this.inputState&&n<e;){if(this.pcLineIndex>=this.sortedLines.length){this.finishProgram();return}let e=this.sortedLines[this.pcLineIndex],t=this.program.get(e)??``;this.currentLineNum=e;try{let r=this.executeOneStatement(t,this.pcOffset,!1);if(n++,r.action===`stop`||r.action===`end`){r.action===`stop`&&(this.stoppedState={lineIndex:this.pcLineIndex,offset:r.nextOffset},this.screen.printLine(`BREAK IN ${e}`)),this.finishProgram();return}if(r.action===`input`)return;if(r.action===`jump`){this.jumpToLine(r.targetLine);continue}if(r.action===`jumpPc`){this.pcLineIndex=r.lineIndex,this.pcOffset=r.offset;continue}if(r.action===`nextLine`){this.pcLineIndex++,this.pcOffset=0;continue}r.action===`continue`&&(this.pcOffset=r.nextOffset,this.pcOffset>=t.length&&(this.pcLineIndex++,this.pcOffset=0))}catch(t){let n=t instanceof $?t.message:`SYNTAX`;this.reportError(n,e);return}}}finishProgram(){this.running=!1,this.currentLineNum=null,this.screen.cursorX>0&&this.screen.newLine(),this.screen.printLine(`READY.`),this.screen.cursorEnabled=!0,this.screen.resetBlink()}reportError(e,t){this.running=!1,this.inputState=null,this.directRemainder=null,this.currentLineNum=null,this.screen.cursorX>0&&this.screen.newLine();let n=t===null?``:` IN ${t}`;this.screen.printLine(`?${e}  ERROR${n}`),this.screen.printLine(`READY.`),this.screen.cursorEnabled=!0,this.screen.resetBlink()}onReturnPressed(){if(this.inputState){let e=this.inputState,t=this.screen.scrollCount-e.scrollSnapshot,n=Math.max(0,e.promptRow-t),r=this.screen.commitLogicalLine(e.promptCol,n);this.handleInputResponse(e,r);return}let e=this.screen.commitLogicalLine().trim();if(!e){this.monitorMode&&this.screen.print(`.`);return}if(this.monitorMode){this.handleMonitorCommand(e);return}let t=e.toUpperCase();if(t===`MON`||t===`MONITOR`||t===`ASM`){this.enterMonitor();return}let n=e.match(/^(\d+)\s*(.*)$/);if(n){let e=parseInt(n[1],10),t=n[2].trim();if(e>63999){this.reportError(`SYNTAX`,null);return}t.length===0?this.program.delete(e):this.program.set(e,t),this.loadedBuiltinName=null,this.directoryListing=null,this.rebuildLineIndex(),this.stoppedState=null}else this.executeDirect(e)}handleInputResponse(e,t){let n;if(e.targets.length===1&&e.targets[0].isString){let e=t.trim();n=e.startsWith(`"`)&&e.endsWith(`"`)&&e.length>=2?[e.slice(1,-1)]:[t]}else n=Af(t);let r=e.targets.length-e.collected.length;n.length>r&&this.screen.printLine(`?EXTRA IGNORED`);let i=[...e.collected];for(let t=0;t<Math.min(n.length,r);t++){let r=e.targets[i.length],a=n[t];if(!r.isString){let t=a.trim();if(t!==``&&Number.isNaN(Number(t))){this.screen.printLine(`?REDO FROM START`),this.screen.print(`? `),e.collected=[],e.promptRow=this.screen.cursorY,e.promptCol=this.screen.cursorX,e.scrollSnapshot=this.screen.scrollCount,this.screen.cursorEnabled=!0,this.screen.resetBlink();return}}i.push(a)}if(e.collected=i,e.collected.length<e.targets.length)this.screen.print(`?? `),e.promptRow=this.screen.cursorY,e.promptCol=this.screen.cursorX,e.scrollSnapshot=this.screen.scrollCount,this.screen.cursorEnabled=!0,this.screen.resetBlink();else{for(let t=0;t<e.targets.length;t++){let n=e.targets[t],r=e.collected[t],i=n.isString?r:r.trim()===``?0:Number(r.trim());if(this.assignTarget(n,i),!e.fromDirect){let e=r.trim().toUpperCase();e.length>0&&(this.pendingEchoInput={text:e,at:performance.now()})}}if(this.inputState=null,e.fromDirect)this.directRemainder={text:e.directLine,offset:e.resumeStmtOffset},this.resumeDirect();else{this.screen.cursorEnabled=!1,this.pcLineIndex=e.resumeLineIndex,this.pcOffset=e.resumeStmtOffset;let t=this.program.get(this.sortedLines[this.pcLineIndex])??``;this.pcOffset>=t.length&&(this.pcLineIndex++,this.pcOffset=0)}}}executeDirect(e){this.directRemainder={text:e,offset:0},this.resumeDirect()}resumeDirect(){let e=0;for(;this.directRemainder;){if(++e>4e3){this.directRemainder=null,this.reportError(`OUT OF MEMORY`,null);return}let{text:t,offset:n}=this.directRemainder;if(n>=t.length){this.directRemainder=null,this.running||(this.screen.cursorX>0&&this.screen.newLine(),this.screen.printLine(`READY.`),this.screen.cursorEnabled=!0,this.screen.resetBlink());return}this.currentLineNum=null;try{let e=this.executeOneStatement(t,n,!0);if(e.action===`startedRun`){this.directRemainder=null;return}if(e.action===`input`)return;if(e.action===`jumpPc`){this.directRemainder={text:t,offset:e.offset};continue}if(e.action===`jump`){this.directRemainder=null,this.collectDataStatements(),this.running=!0,this.screen.cursorEnabled=!1,this.jumpToLine(e.targetLine);return}if(e.action===`stop`||e.action===`end`||e.action===`nextLine`){this.directRemainder=null,this.running||(this.screen.cursorX>0&&this.screen.newLine(),this.screen.printLine(`READY.`),this.screen.cursorEnabled=!0,this.screen.resetBlink());return}e.action===`continue`&&(this.directRemainder={text:t,offset:e.nextOffset})}catch(e){let t=e instanceof $?e.message:`SYNTAX`;this.reportError(t,null);return}}}jumpToLine(e){let t=this.sortedLines.indexOf(e);if(t<0)throw new $(`UNDEF'D STATEMENT`);this.pcLineIndex=t,this.pcOffset=0}collectDataStatements(){this.dataItems=[],this.dataPointer=0;for(let e of this.sortedLines){let t=this.program.get(e)??``,n=0;for(;n<t.length&&(n=wf(t,n),!(n>=t.length));)if(t[n]===`:`)n++;else{if(Tf(t,n,`REM`))break;if(Tf(t,n,`DATA`)){n+=4;let e=Ef(t,n),r=t.slice(n,e);for(let e of Af(r))this.dataItems.push(e);n=e+1}else n=Ef(t,n)+1}}}executeOneStatement(e,t,n){let r=wf(e,t);for(;r<e.length&&e[r]===`:`;)r=wf(e,r+1);if(r>=e.length)return{action:`nextLine`};if(e[r]===`?`){let t=Ef(e,r+1);return this.execPrint(e.slice(r+1,t)),{action:`continue`,nextOffset:t<e.length?t+1:e.length}}let i=null;for(let t of gf)if(Tf(e,r,t)){i=t;break}if(i===`REM`||i===`DATA`){if(i===`REM`)return{action:`nextLine`};let t=Ef(e,r+i.length);return{action:`continue`,nextOffset:t<e.length?t+1:e.length}}if(i===`PRINT`){let t=Ef(e,r+5),n=e.slice(r+5,t);return n.trimStart().startsWith(`#`)?this.execPrintFile(n.trimStart().slice(1)):this.execPrint(n),{action:`continue`,nextOffset:t<e.length?t+1:e.length}}if(i===`LIST`){let t=Ef(e,r+4);return this.execList(e.slice(r+4,t).trim()),{action:`continue`,nextOffset:t<e.length?t+1:e.length}}if(i===`NEW`)return this.program.clear(),this.sortedLines=[],this.directoryListing=null,this.loadedBuiltinName=null,this.pendingEchoInput=null,this.clearRuntime(),{action:`end`};if(i===`CLR`){this.vars.clear(),this.arrays.clear(),this.forStack=[],this.gosubStack=[],this.dataPointer=0,this.openFiles.clear(),this.setIoStatus(0);let t=Ef(e,r+3);return{action:`continue`,nextOffset:t<e.length?t+1:e.length}}if(i===`RUN`){let t=Ef(e,r+3),n=e.slice(r+3,t).trim();if(this.vars.clear(),this.arrays.clear(),this.forStack=[],this.gosubStack=[],this.openFiles.clear(),this.setIoStatus(0),this.stoppedState=null,this.pendingEchoInput=null,this.keyBuffer=[],this.rebuildLineIndex(),this.collectDataStatements(),this.sortedLines.length===0)return{action:`end`};if(n){let e=parseInt(n,10);if(Number.isNaN(e))throw new $(`SYNTAX`);this.jumpToLine(e)}else this.pcLineIndex=0,this.pcOffset=0;return this.running=!0,this.screen.cursorEnabled=!1,{action:`startedRun`}}if(i===`CONT`){if(!this.stoppedState)throw new $(`CAN'T CONTINUE`);return this.pcLineIndex=this.stoppedState.lineIndex,this.pcOffset=this.stoppedState.offset,this.stoppedState=null,this.running=!0,this.screen.cursorEnabled=!1,{action:`startedRun`}}if(i===`END`)return{action:`end`};if(i===`STOP`){let t=Ef(e,r+4);return{action:`stop`,nextOffset:t<e.length?t+1:e.length}}if(i===`GOTO`){let t=Ef(e,r+4);return{action:`jump`,targetLine:this.parseLineNumber(e.slice(r+4,t).trim())}}if(i===`GOSUB`){let t=Ef(e,r+5),n=this.parseLineNumber(e.slice(r+5,t).trim()),i=t<e.length?t+1:e.length;if(this.gosubStack.push({lineIndex:this.pcLineIndex,stmtOffset:i}),this.gosubStack.length>128)throw new $(`OUT OF MEMORY`);return{action:`jump`,targetLine:n}}if(i===`RETURN`){let e=this.gosubStack.pop();if(!e)throw new $(`RETURN WITHOUT GOSUB`);return{action:`jumpPc`,lineIndex:e.lineIndex,offset:e.stmtOffset}}if(i===`ON`){let t=Ef(e,r+2),n=e.slice(r+2,t).match(/^(.*?)\b(GOTO|GOSUB)\b(.*)$/i);if(!n)throw new $(`SYNTAX`);let i=Math.trunc(this.evalNum(n[1]));if(i<0||i>255)throw new $(`ILLEGAL QUANTITY`);let a=n[3].split(`,`).map(e=>this.parseLineNumber(e.trim())),o=t<e.length?t+1:e.length;return i>=1&&i<=a.length?(n[2].toUpperCase()===`GOSUB`&&this.gosubStack.push({lineIndex:this.pcLineIndex,stmtOffset:o}),{action:`jump`,targetLine:a[i-1]}):{action:`continue`,nextOffset:o}}if(i===`IF`){let t=Nf(e.slice(r+2));if(!t)throw new $(`SYNTAX`);if(this.evalNum(t.cond)===0)return{action:`nextLine`};let n=t.after.trim();return/^\d+$/.test(n)?{action:`jump`,targetLine:parseInt(n,10)}:{action:`continue`,nextOffset:r+2+t.afterIndex}}if(i===`FOR`){let t=Ef(e,r+3),n=e.slice(r+3,t),i=t<e.length?t+1:e.length;return this.execFor(n,i),{action:`continue`,nextOffset:i}}if(i===`NEXT`){let t=Ef(e,r+4),n=e.slice(r+4,t).trim(),i=t<e.length?t+1:e.length,a=n?n.split(`,`).map(e=>Cf(e.trim())):[``];for(let e of a){let t=this.execNext(e);if(t)return t}return{action:`continue`,nextOffset:i}}if(i===`INPUT`){let t=Ef(e,r+5),i=e.slice(r+5,t).trim(),a=t<e.length?t+1:e.length;return i.startsWith(`#`)?(this.execInputFile(i.slice(1)),{action:`continue`,nextOffset:a}):(this.execInput(i,a,n,e),{action:`input`})}if(i===`GET`){let t=Ef(e,r+3),n=e.slice(r+3,t).trim(),i=t<e.length?t+1:e.length;if(n.startsWith(`#`))return this.execGetFile(n.slice(1)),{action:`continue`,nextOffset:i};let a=this.parseTarget(n),o=this.keyBuffer.shift()??``;if(a.isString)this.assignTarget(a,o);else{let e=o?Number(o):0;if(Number.isNaN(e))throw new $(`SYNTAX`);this.assignTarget(a,e)}return{action:`continue`,nextOffset:i}}if(i===`OPEN`){let t=Ef(e,r+4);return this.execOpen(e.slice(r+4,t).trim()),{action:`continue`,nextOffset:t<e.length?t+1:e.length}}if(i===`CLOSE`){let t=Ef(e,r+5);return this.execClose(e.slice(r+5,t).trim()),{action:`continue`,nextOffset:t<e.length?t+1:e.length}}if(i===`DIM`){let t=Ef(e,r+3);return this.execDim(e.slice(r+3,t)),{action:`continue`,nextOffset:t<e.length?t+1:e.length}}if(i===`READ`){let t=Ef(e,r+4);return this.execRead(e.slice(r+4,t)),{action:`continue`,nextOffset:t<e.length?t+1:e.length}}if(i===`RESTORE`){this.dataPointer=0;let t=Ef(e,r+7);return{action:`continue`,nextOffset:t<e.length?t+1:e.length}}if(i===`POKE`){let t=Ef(e,r+4),n=kf(e.slice(r+4,t));if(n.length!==2)throw new $(`SYNTAX`);let i=Math.trunc(this.evalNum(n[0])),a=Math.trunc(this.evalNum(n[1]));if(i<0||i>65535||a<0||a>255)throw new $(`ILLEGAL QUANTITY`);return this.poke(i,a),{action:`continue`,nextOffset:t<e.length?t+1:e.length}}if(i===`SYS`){let t=Ef(e,r+3),i=Math.trunc(this.evalNum(e.slice(r+3,t)));if(i<0||i>65535)throw new $(`ILLEGAL QUANTITY`);if(i===64738)return this.boot(),this.options.onReset?.(),{action:`startedRun`};let a=t<e.length?t+1:e.length;return this.startCpu(i,n?null:{lineIndex:this.pcLineIndex,offset:a},!1),{action:`startedRun`}}if(i===`WAIT`){let t=Ef(e,r+4);return{action:`continue`,nextOffset:t<e.length?t+1:e.length}}if(i===`LOAD`||i===`SAVE`||i===`VERIFY`){let t=Ef(e,r+i.length);return this.execDiskCommand(i,e.slice(r+i.length,t).trim()),{action:`startedRun`}}let a=i===`LET`?r+3:r,o=Ef(e,a);return this.execAssignment(e.slice(a,o)),{action:`continue`,nextOffset:o<e.length?o+1:e.length}}execDiskCommand(e,t){let n=t?kf(t):[],r=n[0]?.trim()?this.asStr(this.evalExpr(n[0].trim())):`*`;if((n[1]?.trim()?Math.trunc(this.evalNum(n[1].trim())):8)!==8)throw new $(`DEVICE NOT PRESENT`);if(this.running=!1,this.screen.cursorEnabled=!1,e===`SAVE`){if(!r||r===`*`||r===`$`)throw new $(`SYNTAX`);if(!this.disk.inserted){this.options.onDiskActivity?.(`error`),this.screen.printLine(`?FILE NOT FOUND  ERROR`),this.screen.printLine(`READY.`),this.screen.cursorEnabled=!0,this.screen.resetBlink();return}let e=r.trim().toUpperCase().replace(/^@/,``).replace(/^0:/,``);this.screen.printLine(`SAVING ${e}`),this.options.onDiskActivity?.(`write`),this.diskTimer={phase:`transfer`,remaining:.72,mode:`save`,filename:e,finish:()=>{let e=this.disk.save(r,this.program);this.options.onDiskActivity?.(e.ok?`idle`:`error`),e.ok||this.screen.printLine(`?${e.error??`SYNTAX`}  ERROR`),this.screen.printLine(`READY.`),this.screen.cursorEnabled=!0,this.screen.resetBlink()}};return}let i=r.trim().toUpperCase();if(this.screen.printLine(`SEARCHING FOR ${i||`*`}`),this.options.onDiskActivity?.(`read`),!this.disk.inserted){this.diskTimer={phase:`transfer`,remaining:.55,mode:e===`LOAD`?`load`:`verify`,filename:i,finish:()=>{this.options.onDiskActivity?.(`error`),this.screen.printLine(`?FILE NOT FOUND  ERROR`),this.screen.printLine(`READY.`),this.screen.cursorEnabled=!0,this.screen.resetBlink()}};return}if(i===`$`||i===`$0`){this.diskTimer={phase:`searching`,remaining:.35,mode:e===`LOAD`?`load`:`verify`,filename:`$`,finish:()=>{e===`LOAD`?(this.program.clear(),this.sortedLines=[],this.directoryListing=this.disk.formatDirectory()):this.screen.printLine(`OK`),this.options.onDiskActivity?.(`idle`),this.screen.printLine(`READY.`),this.screen.cursorEnabled=!0,this.screen.resetBlink()}};return}let a=this.disk.find(i);this.diskTimer=a?{phase:`searching`,remaining:.38,mode:e===`LOAD`?`load`:`verify`,filename:a.name,finish:()=>{if(e===`LOAD`){this.program.clear(),this.directoryListing=null,this.loadedBuiltinName=a.builtin?a.name:null,this.pendingEchoInput=null;for(let[e,t]of Object.entries(a.lines))this.program.set(Number(e),t);a.asmSource&&this.assembleSource(a.asmSource),this.rebuildLineIndex(),this.clearRuntime()}else this.screen.printLine(`OK`);this.options.onDiskActivity?.(`idle`),this.screen.printLine(`READY.`),this.screen.cursorEnabled=!0,this.screen.resetBlink()}}:{phase:`transfer`,remaining:.52,mode:e===`LOAD`?`load`:`verify`,filename:i,finish:()=>{this.options.onDiskActivity?.(`error`),this.screen.printLine(`?FILE NOT FOUND  ERROR`),this.screen.printLine(`READY.`),this.screen.cursorEnabled=!0,this.screen.resetBlink()}}}execOpen(e){if(!e)throw new $(`SYNTAX`);let t=kf(e);if(t.length<1||t.length>4)throw new $(`SYNTAX`);let n=Math.trunc(this.evalNum(t[0].trim()));if(n<1||n>255)throw new $(`ILLEGAL QUANTITY`);if(this.openFiles.has(n))throw new $(`FILE OPEN`);let r=t[1]?.trim()?Math.trunc(this.evalNum(t[1].trim())):1,i=t[2]?.trim()?Math.trunc(this.evalNum(t[2].trim())):0,a=t[3]?.trim()?this.asStr(this.evalExpr(t[3].trim())):``;if(r<0||r>255||i<0||i>255)throw new $(`ILLEGAL QUANTITY`);if(this.setIoStatus(0),r===3){this.openFiles.set(n,{lfn:n,device:r,secondary:i,mode:`w`,filename:``,overwrite:!0,buffer:``,pos:0,col:0});return}if(r!==8)throw new $(`DEVICE NOT PRESENT`);if(i===15){this.disk.inserted?a.trim()&&(this.disk.execCommand(a),this.options.onDiskActivity?.(`idle`)):(this.disk.setStatus(`74, DRIVE NOT READY,00,00`),this.options.onDiskActivity?.(`error`)),this.openFiles.set(n,{lfn:n,device:8,secondary:15,mode:`cmd`,filename:``,overwrite:!0,buffer:`${this.disk.getStatus()}\r`,pos:0,col:0});return}let o=a.split(`,`).map(e=>e.trim()),s=o[0]??``,c=s.startsWith(`@`),l=s.replace(/^@/,``).replace(/^0:/,``).trim(),u=o.slice(1).map(e=>e.toUpperCase()),d=i===1?`w`:`r`;for(let e of u)e===`W`||e===`WRITE`?d=`w`:e===`A`||e===`APPEND`?d=`a`:(e===`R`||e===`READ`)&&(d=`r`);if(!this.disk.inserted){this.disk.setStatus(`74, DRIVE NOT READY,00,00`),this.options.onDiskActivity?.(`error`),this.openFiles.set(n,{lfn:n,device:8,secondary:i,mode:d,filename:l,overwrite:c,buffer:``,pos:0,col:0,notFound:!0,writeBlocked:!0});return}if(d===`r`){let e=this.disk.readSeq(l);if(e===null){this.options.onDiskActivity?.(`error`),this.openFiles.set(n,{lfn:n,device:8,secondary:i,mode:`r`,filename:l,overwrite:c,buffer:``,pos:0,col:0,notFound:!0});return}this.options.onDiskActivity?.(`idle`),this.openFiles.set(n,{lfn:n,device:8,secondary:i,mode:`r`,filename:l,overwrite:c,buffer:e,pos:0,col:0});return}if(d===`w`){if(this.disk.hasSeq(l)&&!c){this.disk.setStatus(`63, FILE EXISTS,00,00`),this.options.onDiskActivity?.(`error`),this.openFiles.set(n,{lfn:n,device:8,secondary:i,mode:`w`,filename:l,overwrite:!1,buffer:``,pos:0,col:0,writeBlocked:!0});return}this.disk.setStatus(`00, OK,00,00`),this.openFiles.set(n,{lfn:n,device:8,secondary:i,mode:`w`,filename:l,overwrite:!0,buffer:``,pos:0,col:0});return}let f=this.disk.readSeq(l)??``;this.disk.setStatus(`00, OK,00,00`),this.openFiles.set(n,{lfn:n,device:8,secondary:i,mode:`a`,filename:l,overwrite:!0,buffer:f,pos:0,col:0})}execClose(e){if(!e)throw new $(`SYNTAX`);let t=Math.trunc(this.evalNum(e));if(t<1||t>255)throw new $(`ILLEGAL QUANTITY`);let n=this.openFiles.get(t);n&&(n.device!==8||n.mode!==`w`&&n.mode!==`a`||n.writeBlocked||(this.disk.writeSeq(n.filename,n.buffer,!0),this.options.onDiskActivity?.(`idle`)),this.openFiles.delete(t),this.setIoStatus(0))}execPrintFile(e){let t=Of(e,0),n=e.slice(0,t).trim();if(!n)throw new $(`SYNTAX`);let r=Math.trunc(this.evalNum(n)),i=this.openFiles.get(r);if(!i)throw new $(`FILE NOT OPEN`);if(i.mode===`r`)throw new $(`NOT OUTPUT FILE`);let a=t<e.length?e.slice(t+1):``,o=``,s=!1;if(a.trim().length>0){let e=0;for(;e<a.length&&(e=wf(a,e),!(e>=a.length));){let t=a[e];if(t===`;`){s=!0,e++;continue}if(t===`,`){s=!0;let t=(Math.floor(i.col/10)+1)*10,n=Math.max(1,t-i.col);o+=` `.repeat(n),i.col+=n,e++;continue}if(s=!1,Tf(a,e,`TAB(`)||Tf(a,e,`SPC(`)){let t=a[e].toUpperCase()===`T`,n=Df(a,e+3);if(n<0)throw new $(`SYNTAX`);let r=Math.trunc(this.evalNum(a.slice(e+4,n)));if(r<0||r>255)throw new $(`ILLEGAL QUANTITY`);let c=t?Math.max(0,r-i.col):r;o+=` `.repeat(c),i.col+=c,e=n+1,s=!0;continue}let n=Of(a,e),r=a.slice(e,n).trim();if(r){let e=this.evalExpr(r),t=typeof e==`string`?e:Pf(e);o+=t;let n=Math.max(t.lastIndexOf(`\r`),t.lastIndexOf(`
`));i.col=n>=0?t.length-n-1:i.col+t.length}e=n}}if(s||(o+=`\r`,i.col=0),i.device===3){for(let e=0;e<o.length;e++)o[e]===`\r`?this.screen.newLine():this.screen.print(o[e]);this.setIoStatus(0)}else if(i.mode===`cmd`){let e=o.replace(/\r+$/,``);e.trim()&&(this.disk.execCommand(e),i.buffer=`${this.disk.getStatus()}\r`,i.pos=0),this.setIoStatus(0)}else i.writeBlocked||(i.buffer+=o),this.setIoStatus(0)}execGetFile(e){let t=jf(e,`,`);if(t<0)throw new $(`SYNTAX`);let n=e.slice(0,t).trim(),r=e.slice(t+1).trim();if(!n||!r)throw new $(`SYNTAX`);let i=Math.trunc(this.evalNum(n)),a=this.openFiles.get(i);if(!a)throw new $(`FILE NOT OPEN`);if(a.mode!==`r`&&a.mode!==`cmd`)throw new $(`NOT INPUT FILE`);let o=kf(r).map(e=>this.parseTarget(e.trim()));for(let e of o){if(a.notFound||a.pos>=a.buffer.length){this.setIoStatus(64),this.assignTarget(e,e.isString?``:0);continue}let t=a.buffer[a.pos++];if(this.setIoStatus(a.pos>=a.buffer.length?64:0),e.isString)this.assignTarget(e,t===`\0`?``:t);else{let n=t.trim(),r=n===``?0:Number(n);if(Number.isNaN(r))throw new $(`SYNTAX`);this.assignTarget(e,r)}}}execInputFile(e){let t=jf(e,`,`);if(t<0)throw new $(`SYNTAX`);let n=e.slice(0,t).trim(),r=e.slice(t+1).trim();if(!n||!r)throw new $(`SYNTAX`);let i=Math.trunc(this.evalNum(n)),a=this.openFiles.get(i);if(!a)throw new $(`FILE NOT OPEN`);if(a.mode!==`r`&&a.mode!==`cmd`)throw new $(`NOT INPUT FILE`);let o=kf(r).map(e=>this.parseTarget(e.trim()));for(let e of o){if(a.notFound||a.pos>=a.buffer.length){this.setIoStatus(64),this.assignTarget(e,e.isString?``:0);continue}for(;a.pos<a.buffer.length&&(a.buffer[a.pos]===` `||a.buffer[a.pos]===`
`);)a.pos++;let t=``;if(a.pos<a.buffer.length&&a.buffer[a.pos]===`"`){for(a.pos++;a.pos<a.buffer.length&&a.buffer[a.pos]!==`"`&&a.buffer[a.pos]!==`\r`;)t+=a.buffer[a.pos++];for(a.pos<a.buffer.length&&a.buffer[a.pos]===`"`&&a.pos++;a.pos<a.buffer.length&&a.buffer[a.pos]!==`,`&&a.buffer[a.pos]!==`\r`;)a.pos++}else for(;a.pos<a.buffer.length&&a.buffer[a.pos]!==`,`&&a.buffer[a.pos]!==`\r`&&a.buffer[a.pos]!==`
`;)t+=a.buffer[a.pos++];if(a.pos<a.buffer.length){let e=a.buffer[a.pos];(e===`,`||e===`\r`||e===`
`)&&a.pos++}if(this.setIoStatus(a.pos>=a.buffer.length?64:0),e.isString)this.assignTarget(e,t);else{let n=t.trim(),r=n===``?0:Number(n);if(Number.isNaN(r))throw new $(`SYNTAX`);this.assignTarget(e,r)}}}execList(e){if(this.directoryListing&&!e){for(let e of this.directoryListing)this.screen.printLine(e);return}let t=0,n=65535;if(e){let r=e.indexOf(`-`);if(r>=0){let i=e.slice(0,r).trim(),a=e.slice(r+1).trim();i&&(t=parseInt(i,10)),a&&(n=parseInt(a,10))}else t=n=parseInt(e,10);if(Number.isNaN(t)||Number.isNaN(n))throw new $(`SYNTAX`)}for(let e of this.sortedLines)e>=t&&e<=n&&this.screen.printLine(`${e} ${this.program.get(e)??``}`)}execPrint(e){let t=0,n=!1,r=``;for(;t<e.length&&(t=wf(e,t),!(t>=e.length));){let i=e[t];if(i===`;`){n=!0,t++;continue}if(i===`,`){n=!0;let e=(Math.floor(this.screen.cursorX/10)+1)*10;e>=40?this.screen.newLine():this.screen.print(` `.repeat(e-this.screen.cursorX)),t++;continue}if(n=!1,Tf(e,t,`TAB(`)||Tf(e,t,`SPC(`)){let r=e[t].toUpperCase()===`T`,i=Df(e,t+3);if(i<0)throw new $(`SYNTAX`);let a=Math.trunc(this.evalNum(e.slice(t+4,i)));if(a<0||a>255)throw new $(`ILLEGAL QUANTITY`);if(r){let e=a%40;e>this.screen.cursorX?this.screen.print(` `.repeat(e-this.screen.cursorX)):e<this.screen.cursorX&&(this.screen.newLine(),this.screen.print(` `.repeat(e)))}else this.screen.print(` `.repeat(a));t=i+1,n=!0;continue}let a=Of(e,t),o=e.slice(t,a).trim();if(o){let e=this.evalExpr(o);if(typeof e==`string`)this.screen.print(e),r+=e;else{let t=Pf(e);this.screen.print(t),r+=t}}t=a}if(n||this.screen.newLine(),this.running&&this.pendingEchoInput&&r.trim().length>0){let e=this.loadedBuiltinName!==null&&this.loadedBuiltinName!==`ECHO`,t=performance.now();if(!e&&t-this.pendingEchoInput.at<8e3&&t-this.lastEchoCelebrationAt>9e3){let e=this.pendingEchoInput.text,n=r.trim().toUpperCase();(n===e||e.length>=2&&n.includes(e))&&(this.pendingEchoInput=null,this.lastEchoCelebrationAt=t,this.options.onEchoAchieved?.(e))}}}execInput(e,t,n,r){let i=e,a=``;if(i.startsWith(`"`)){let e=i.indexOf(`"`,1);if(e<0)throw new $(`SYNTAX`);if(a=i.slice(1,e),i=i.slice(e+1).trim(),i.startsWith(`;`)||i.startsWith(`,`))i=i.slice(1).trim();else throw new $(`SYNTAX`)}let o=kf(i);if(o.length===0||!o[0].trim())throw new $(`SYNTAX`);let s=o.map(e=>this.parseTarget(e.trim()));a&&this.screen.print(a),this.screen.print(`? `),this.inputState={targets:s,collected:[],promptRow:this.screen.cursorY,promptCol:this.screen.cursorX,scrollSnapshot:this.screen.scrollCount,resumeLineIndex:this.pcLineIndex,resumeStmtOffset:t,fromDirect:n,directLine:r},this.screen.cursorEnabled=!0,this.screen.resetBlink()}execFor(e,t){let n=e.indexOf(`=`);if(n<0)throw new $(`SYNTAX`);let r=Cf(e.slice(0,n).trim());if(!r||r.endsWith(`$`))throw new $(`TYPE MISMATCH`);let i=e.slice(n+1),a=Mf(i,`TO`);if(a<0)throw new $(`SYNTAX`);let o=i.slice(0,a),s=i.slice(a+2),c=Mf(s,`STEP`),l=c>=0?s.slice(0,c):s,u=c>=0?s.slice(c+4):`1`,d=this.evalNum(o),f=this.evalNum(l),p=this.evalNum(u);this.vars.set(r,d);let m=this.forStack.findIndex(e=>e.varName===r);m>=0&&this.forStack.splice(m),this.forStack.push({varName:r,endVal:f,stepVal:p,lineIndex:this.pcLineIndex,stmtOffset:t})}execNext(e){if(this.forStack.length===0)throw new $(`NEXT WITHOUT FOR`);let t=this.forStack.length-1;if(e){for(;t>=0&&this.forStack[t].varName!==e;)t--;if(t<0)throw new $(`NEXT WITHOUT FOR`);this.forStack.splice(t+1)}let n=this.forStack[t],r=(this.vars.get(n.varName)??0)+n.stepVal;return this.vars.set(n.varName,r),(n.stepVal>=0?r>n.endVal:r<n.endVal)?(this.forStack.pop(),null):{action:`jumpPc`,lineIndex:n.lineIndex,offset:n.stmtOffset}}execDim(e){let t=kf(e);for(let e of t){let t=e.trim().match(/^([A-Za-z][A-Za-z0-9]*\$?)\s*\((.*)\)$/);if(!t)throw new $(`SYNTAX`);let n=Cf(t[1]),r=n.endsWith(`$`),i=kf(t[2]).map(e=>{let t=Math.trunc(this.evalNum(e));if(t<0)throw new $(`ILLEGAL QUANTITY`);return t+1});if(this.arrays.has(n))throw new $(`REDIM'D ARRAY`);let a=i.reduce((e,t)=>e*t,1);if(a>65536)throw new $(`OUT OF MEMORY`);this.arrays.set(n,{dims:i,isString:r,data:Array(a).fill(r?``:0)})}}execRead(e){let t=kf(e);for(let e of t){if(this.dataPointer>=this.dataItems.length)throw new $(`OUT OF DATA`);let t=this.parseTarget(e.trim()),n=this.dataItems[this.dataPointer++];if(t.isString)this.assignTarget(t,n);else{let e=Number(n.trim());if(Number.isNaN(e))throw new $(`SYNTAX`);this.assignTarget(t,e)}}}execAssignment(e){let t=jf(e,`=`);if(t<0)throw new $(`SYNTAX`);let n=e.slice(0,t).trim(),r=e.slice(t+1).trim();if(!n||!r)throw new $(`SYNTAX`);let i=this.parseTarget(n);if(!i.indices&&(i.name===`ST`||i.name===`TI`))throw new $(`SYNTAX`);let a=this.evalExpr(r);if(i.isString&&typeof a!=`string`||!i.isString&&typeof a!=`number`)throw new $(`TYPE MISMATCH`);this.assignTarget(i,a)}parseTarget(e){let t=e.match(/^([A-Za-z][A-Za-z0-9]*\$?)(?:\s*\((.*)\))?$/);if(!t)throw new $(`SYNTAX`);let n=Cf(t[1]),r=n.endsWith(`$`);return t[2]===void 0?{name:n,isString:r}:{name:n,isString:r,indices:kf(t[2]).map(e=>Math.trunc(this.evalNum(e)))}}assignTarget(e,t){if(!e.indices){this.vars.set(e.name,t);return}let n=this.getOrAutoDimArray(e.name,e.isString,e.indices.length),r=this.flattenIndex(n,e.indices);n.data[r]=t}getOrAutoDimArray(e,t,n){let r=this.arrays.get(e);if(!r){let i=Array(n).fill(11),a=i.reduce((e,t)=>e*t,1);r={dims:i,isString:t,data:Array(a).fill(t?``:0)},this.arrays.set(e,r)}return r}flattenIndex(e,t){if(t.length!==e.dims.length)throw new $(`BAD SUBSCRIPT`);let n=0;for(let r=0;r<t.length;r++){let i=t[r];if(i<0||i>=e.dims[r])throw new $(`BAD SUBSCRIPT`);n=n*e.dims[r]+i}return n}parseLineNumber(e){if(!/^\d+$/.test(e))throw new $(`SYNTAX`);return parseInt(e,10)}poke(e,t){let n=e&65535,r=t&255;if(n===1)this.cpuPort01=r,this.ram[n]=r;else if(!(this.cartRomEnd>0&&n>=this.cartRomStart&&n<=this.cartRomEnd)){if(this.ram[n]=r,n>=1024&&n<2024)this.screen.pokeScreen(n-1024,r);else if(n>=55296&&n<56296)this.screen.pokeColor(n-55296,r);else if(n===646)this.screen.setTextColor(r);else if(n>=53248&&n<=53294){if(n<=53263){let e=n-53248>>1;n&1?this.screen.spriteY[e]=r:this.screen.spriteX[e]=this.screen.spriteX[e]&256|r,this.screen.spriteEnable&&this.screen.markDirty()}else if(n===53264){for(let e=0;e<8;e++)this.screen.spriteX[e]=this.screen.spriteX[e]&255|(r>>e&1)<<8;this.screen.spriteEnable&&this.screen.markDirty()}else n===53265?(this.screen.vicD011=r&127,this.rasterIrqLine=this.rasterIrqLine&255|(r&128)<<1,this.screen.markDirty()):n===53266?this.rasterIrqLine=this.rasterIrqLine&256|r:n===53269?(this.screen.spriteEnable=r,this.screen.markDirty()):n===53270?(this.screen.vicD016=r,this.screen.markDirty()):n===53271?(this.screen.spriteExpandY=r,this.screen.spriteEnable&&this.screen.markDirty()):n===53272?(this.screen.vicD018=r,this.screen.markDirty()):n===53273?this.vicD019&=~r:n===53274?this.vicD01A=r&15:n===53275?(this.screen.spritePriority=r,this.screen.spriteEnable&&this.screen.markDirty()):n===53276?(this.screen.spriteMulticolor=r,this.screen.spriteEnable&&this.screen.markDirty()):n===53277?(this.screen.spriteExpandX=r,this.screen.spriteEnable&&this.screen.markDirty()):n===53280?this.screen.setBorder(r):n===53281?this.screen.setBg(r):n===53282?(this.screen.bgColor1=r&15,this.screen.markDirty()):n===53283?(this.screen.bgColor2=r&15,this.screen.markDirty()):n===53284?(this.screen.bgColor3=r&15,this.screen.markDirty()):n===53285?(this.screen.spriteMcColor0=r&15,this.screen.spriteEnable&&this.screen.markDirty()):n===53286?(this.screen.spriteMcColor1=r&15,this.screen.spriteEnable&&this.screen.markDirty()):n>=53287&&n<=53294&&(this.screen.spriteColor[n-53287]=r&15,this.screen.spriteEnable&&this.screen.markDirty())}else if(n>=54272&&n<=54296){if(n===54290){let e=!!(this.sidV3Ctrl&1),t=!!(r&1);this.sidV3Ctrl=r,t&&!e?this.sidV3Phase=`attack`:!t&&e&&(this.sidV3Phase=`release`)}else n===54291?this.sidV3Ad=r:n===54292&&(this.sidV3Sr=r);this.options.onSidPoke?.(n-54272,r)}else if(n>=56320&&n<=56335)n===56320?this.cia1Pra=r:n===56324?this.cia1TaLatch=this.cia1TaLatch&65280|r:n===56325?(this.cia1TaLatch=this.cia1TaLatch&255|r<<8,this.cia1Cra&1||(this.cia1TaCounter=this.cia1TaLatch)):n===56326?this.cia1TbLatch=this.cia1TbLatch&65280|r:n===56327?(this.cia1TbLatch=this.cia1TbLatch&255|r<<8,this.cia1Crb&1||(this.cia1TbCounter=this.cia1TbLatch)):n===56333?r&128?this.cia1IcrMask|=r&31:this.cia1IcrMask&=~(r&31):n===56334?(r&16&&(this.cia1TaCounter=this.cia1TaLatch),this.cia1Cra=r):n===56335&&(r&16&&(this.cia1TbCounter=this.cia1TbLatch),this.cia1Crb=r);else if(n>=56576&&n<=56591)n===56576?(this.screen.vicBank=(3-(r&3))*16384,this.screen.markDirty()):n===56580?this.cia2TaLatch=this.cia2TaLatch&65280|r:n===56581?(this.cia2TaLatch=this.cia2TaLatch&255|r<<8,this.cia2Cra&1||(this.cia2TaCounter=this.cia2TaLatch)):n===56582?this.cia2TbLatch=this.cia2TbLatch&65280|r:n===56583?(this.cia2TbLatch=this.cia2TbLatch&255|r<<8,this.cia2Crb&1||(this.cia2TbCounter=this.cia2TbLatch)):n===56589?r&128?this.cia2IcrMask|=r&31:this.cia2IcrMask&=~(r&31):n===56590?(r&16&&(this.cia2TaCounter=this.cia2TaLatch),this.cia2Cra=r):n===56591&&(r&16&&(this.cia2TbCounter=this.cia2TbLatch),this.cia2Crb=r);else if(this.screen.isBitmapMode()||this.screen.spriteEnable!==0){let e=this.screen.vicBank;n>=e&&n<e+16384&&this.screen.markDirty()}}}peek(e){let t=e&65535;if(t===1)return this.cpuPort01;if(t===646)return this.screen.textColor;if(t===198)return this.keyBuffer.length;if(t===162)return this.jiffyLow;if(t>=1024&&t<2024)return this.screen.screenRam[t-1024];if(!(this.cpuPort01&4)&&t>=53248&&t<55296)return Pd[t-53248&1023];if(t>=55296&&t<56296)return this.screen.colorRam[t-55296];if(t===54297||t===54298)return 255;if(t===54299)return Math.random()*256|0;if(t===54300)return Math.round(this.sidV3Env)&255;if(t===53265)return this.screen.vicD011&127|(this.currentRasterLine&256?128:0);if(t===53266)return this.currentRasterLine&255;if(t===53269)return this.screen.spriteEnable;if(t===53270)return this.screen.vicD016;if(t===53272)return this.screen.vicD018;if(t===53273)return this.vicD019;if(t===53274)return this.vicD01A;if(t===53275)return this.screen.spritePriority;if(t===53276)return this.screen.spriteMulticolor;if(t===53278){let e=this.screen.spriteSpriteCollision;return this.screen.spriteSpriteCollision=0,e}if(t===53279){let e=this.screen.spriteBgCollision;return this.screen.spriteBgCollision=0,e}if(t===53280)return this.screen.borderColor;if(t===53281)return this.screen.bgColor;if(t===53282)return this.screen.bgColor1;if(t===53283)return this.screen.bgColor2;if(t===53284)return this.screen.bgColor3;if(t===56320)return this.getJoy2Byte();if(t===56321)return this.readCia1PortB();if(t===56324)return this.cia1TaCounter&255;if(t===56325)return this.cia1TaCounter>>8&255;if(t===56326)return this.cia1TbCounter&255;if(t===56327)return this.cia1TbCounter>>8&255;if(t===56333){let e=this.cia1IcrData;return this.cia1IcrData=0,e}if(t===56334)return this.cia1Cra;if(t===56335)return this.cia1Crb;if(t===56580)return this.cia2TaCounter&255;if(t===56581)return this.cia2TaCounter>>8&255;if(t===56582)return this.cia2TbCounter&255;if(t===56583)return this.cia2TbCounter>>8&255;if(t===56589){let e=this.cia2IcrData;return this.cia2IcrData=0,e}return t===56590?this.cia2Cra:t===56591?this.cia2Crb:this.ram[t]}startCpu(e,t,n){this.cpuReturnToBasic=t,this.cpuReturnToMonitor=n,this.cpuRunning=!0,this.screen.cursorEnabled=!1,this.cpu.callSys(e&65535)}handleKernalTrap(e,t){if(this.screen.ultimaxMirror||this.ram[e]!==0)return!1;switch(e){case 65409:case 65371:return this.screen.resetVic(),this.screen.setBorder(14),this.screen.setBg(6),this.screen.setTextColor(14),this.screen.clear(),t.rts(),!0;case 65412:case 64931:return this.cia1TaLatch=16667,this.cia1TaCounter=16667,this.cia1IcrMask=1,this.cia1Cra=17,this.cia2IcrMask=0,this.cia2Cra=0,this.cia2Crb=0,t.rts(),!0;case 65415:case 64848:for(let e=2;e<=257;e++)this.ram[e]=0;for(let e=512;e<=1023;e++)this.ram[e]=0;return this.ram[641]=0,this.ram[642]=8,this.ram[643]=0,this.ram[644]=160,this.ram[648]=4,t.rts(),!0;case 65418:case 64789:return this.ram[788]=49,this.ram[789]=234,this.ram[792]=71,this.ram[793]=254,t.rts(),!0;case 65490:return this.screen.printCode(t.a,!1),t.rts(),!0;case 65508:{let e=this.keyBuffer.shift();return t.a=e?e.charCodeAt(0)&255:0,t.rts(),!0}case 58692:return this.screen.clear(),t.rts(),!0;case 58726:return this.screen.home(),t.rts(),!0;case 65520:return t.getFlag(1)?(t.x=this.screen.cursorY,t.y=this.screen.cursorX):(this.screen.cursorY=Math.max(0,Math.min(24,t.x)),this.screen.cursorX=Math.max(0,Math.min(39,t.y))),t.rts(),!0;case 59953:case 60033:case 65095:case 65212:return t.y=t.pull(),t.x=t.pull(),t.a=t.pull(),t.p=t.pull()&-17|32,t.pc=t.pull()|t.pull()<<8,!0;default:return!1}}stepCpuFrame(){this.screen.beginRasterFrame();for(let e=0;e<312;e++){this.currentRasterLine=e,this.vicD01A&1&&e===this.rasterIrqLine&&(this.vicD019|=129,this.cpu.irq());let t=0;for(;t<63&&!this.cpu.halted;)t+=this.cpu.step();let n=!1;if(this.cia1Cra&1&&(this.cia1TaCounter-=t,this.cia1TaCounter<=0&&(n=!0,this.cia1TaCounter+=Math.max(16,this.cia1TaLatch),this.cia1Cra&8&&(this.cia1Cra&=-2),this.cia1IcrData|=1,this.cia1IcrMask&1&&(this.cia1IcrData|=128,this.cpu.irq()))),this.cia1Crb&1){let e=(this.cia1Crb&96)==64?+!!n:t;e>0&&(this.cia1TbCounter-=e,this.cia1TbCounter<=0&&(this.cia1TbCounter+=Math.max(16,this.cia1TbLatch),this.cia1Crb&8&&(this.cia1Crb&=-2),this.cia1IcrData|=2,this.cia1IcrMask&2&&(this.cia1IcrData|=128,this.cpu.irq())))}let r=!1;if(this.cia2Cra&1&&(this.cia2TaCounter-=t,this.cia2TaCounter<=0&&(r=!0,this.cia2TaCounter+=Math.max(16,this.cia2TaLatch),this.cia2Cra&8&&(this.cia2Cra&=-2),this.cia2IcrData|=1,this.cia2IcrMask&1&&(this.cia2IcrData|=128,this.cpu.nmi()))),this.cia2Crb&1){let e=(this.cia2Crb&96)==64?+!!r:t;e>0&&(this.cia2TbCounter-=e,this.cia2TbCounter<=0&&(this.cia2TbCounter+=Math.max(16,this.cia2TbLatch),this.cia2Crb&8&&(this.cia2Crb&=-2),this.cia2IcrData|=2,this.cia2IcrMask&2&&(this.cia2IcrData|=128,this.cpu.nmi())))}if(this.screen.latchRasterLine(e),this.cpu.halted){this.finishCpuRun();return}}}finishCpuRun(){let e=this.cpu.haltReason,t=this.cpuReturnToBasic,n=this.cpuReturnToMonitor;if(this.cpuRunning=!1,this.cpuReturnToBasic=null,this.cpuReturnToMonitor=!1,e===`rts`&&t&&!n){this.pcLineIndex=t.lineIndex,this.pcOffset=t.offset;let e=this.sortedLines[this.pcLineIndex],n=e===void 0?``:this.program.get(e)??``;this.pcOffset>=n.length&&(this.pcLineIndex++,this.pcOffset=0)}else{if(e===`brk`||e===`jam`){let t=this.screen.isBitmapMode();if(this.vicD01A=0,this.options.onSidSilence?.(),this.screen.resetVic(),t?(this.screen.setBorder(14),this.screen.setBg(6),this.screen.setTextColor(14),this.screen.clear()):this.screen.cursorX>0&&this.screen.newLine(),e===`jam`){let e=this.cpu.lastIllegalOpcode.toString(16).toUpperCase().padStart(2,`0`);this.screen.printLine(`?ILLEGAL OPCODE $${e}`)}else this.screen.printLine(`BREAK`);this.screen.printLine(` PC  SR AC XR YR SP`),this.screen.printLine(`.${this.cpu.formatRegisters()}`)}n||this.monitorMode?(this.monitorMode=!0,this.screen.cursorX>0&&this.screen.newLine(),this.screen.print(`.`),this.screen.cursorEnabled=!0,this.screen.resetBlink()):(this.running=!1,this.screen.cursorX>0&&this.screen.newLine(),this.screen.printLine(`READY.`),this.screen.cursorEnabled=!0,this.screen.resetBlink())}}enterMonitor(){this.monitorMode=!0,this.screen.printLine(`*** 6502 MONITOR (H=HELP, X=EXIT) ***`),this.screen.printLine(` PC  SR AC XR YR SP`),this.screen.printLine(`.${this.cpu.formatRegisters()}`),this.screen.print(`.`),this.screen.cursorEnabled=!0,this.screen.resetBlink()}handleMonitorCommand(e){let t=e.replace(/^\.+/,``).trim();if(!t){this.screen.print(`.`);return}let n=e=>(e&255).toString(16).toUpperCase().padStart(2,`0`),r=e=>(e&65535).toString(16).toUpperCase().padStart(4,`0`),i=e=>{if(!e)return null;let t=e.replace(/^\$/,``);return/^[0-9a-fA-F]{1,4}$/.test(t)?parseInt(t,16)&65535:null},a=t[0].toUpperCase(),o=t.slice(1).trim();if(a===`X`)this.monitorMode=!1,this.screen.printLine(`READY.`),this.screen.cursorEnabled=!0,this.screen.resetBlink();else if(a===`H`||a===`?`)this.screen.printLine(`A C000 LDA #$01  ASSEMBLE`),this.screen.printLine(`D C000           DISASSEMBLE`),this.screen.printLine(`M C000           MEMORY HEX DUMP`),this.screen.printLine(`> C000 A9 01     WRITE HEX BYTES`),this.screen.printLine(`G C000           GO / RUN 6502`),this.screen.printLine(`R                SHOW REGISTERS`),this.screen.printLine(`X                EXIT TO BASIC`),this.screen.printLine(`(OR PASTE FULL .ASM WITH CMD+V!)`),this.screen.print(`.`);else if(a===`R`)this.screen.printLine(` PC  SR AC XR YR SP`),this.screen.printLine(`.${this.cpu.formatRegisters()}`),this.screen.print(`.`);else if(a===`G`){let e=i(o.split(/\s+/)[0])??this.lastAsmEntry;this.startCpu(e,null,!0)}else if(a===`D`){let e=o.split(/\s+/).filter(Boolean),t=i(e[0])??this.monDisasmPc,a=i(e[1]),s=a===null?10:24;for(let e=0;e<s&&!(a!==null&&t>a);e++){let e=mf(this.ram,t),i=e.bytes.map(n).join(` `).padEnd(8,` `);this.screen.printLine(`.${r(t)} ${i} ${e.text}`),t=t+e.size&65535}this.monDisasmPc=t,this.screen.print(`.`)}else if(a===`M`){let e=o.split(/\s+/).filter(Boolean),t=i(e[0])??this.monMemPc,a=i(e[1]),s=a===null?8:Math.min(16,Math.max(1,Math.ceil((a-t+1)/8)));for(let e=0;e<s;e++){let e=[],i=``;for(let r=0;r<8;r++){let a=this.ram[t+r&65535];e.push(n(a)),i+=a>=32&&a<96?String.fromCharCode(a):`.`}this.screen.printLine(`:${r(t)} ${e.join(` `)} ${i}`),t=t+8&65535}this.monMemPc=t,this.screen.print(`.`)}else if(a===`>`||a===`:`){let e=o.split(/\s+/).filter(Boolean),t=i(e[0]);if(t===null||e.length<2){this.screen.printLine(`?SYNTAX`),this.screen.print(`.`);return}for(let n=1;n<e.length;n++){let r=i(e[n]);r!==null&&this.poke(t+n-1&65535,r&255)}this.screen.printLine(`WROTE ${e.length-1} BYTES AT $${r(t)}`),this.screen.print(`.`)}else if(a===`A`){let e=o.split(/\s+/).filter(Boolean);if(e.length===0){this.screen.printLine(`NEXT: $${r(this.monAssemblePc)}`),this.screen.print(`.`);return}let t=this.monAssemblePc,a=o,s=i(e[0]);s!==null&&e.length>=2&&!/^(ADC|AND|ASL|BCC|BCS|BEQ|BIT|BMI|BNE|BPL|BRK|BVC|BVS|CLC|CLD|CLI|CLV|CMP|CPX|CPY|DEC|DEX|DEY|EOR|INC|INX|INY|JMP|JSR|LDA|LDX|LDY|LSR|NOP|ORA|PHA|PHP|PLA|PLP|ROL|ROR|RTI|RTS|SBC|SEC|SED|SEI|STA|STX|STY|TAX|TAY|TSX|TXA|TXS|TYA)$/i.test(e[0])&&(t=s,a=o.slice(e[0].length).trim());let c=pf(t,a,this.lastAsmSymbols);if(!c.ok){this.screen.printLine(`?${c.error}`),this.screen.print(`.`);return}for(let e=0;e<c.bytes.length;e++)this.ram[t+e&65535]=c.bytes[e];let l=mf(this.ram,t),u=l.bytes.map(n).join(` `).padEnd(8,` `);this.screen.printLine(`.${r(t)} ${u} ${l.text}`),this.monAssemblePc=t+c.bytes.length&65535,this.screen.print(`.`)}else this.screen.printLine(`?UNKNOWN CMD (TYPE H FOR HELP)`),this.screen.print(`.`)}nextRnd(e){e<0?this.rngState=Math.abs(Math.floor(e*16777215))||1:e===0&&(this.rngState^=(Date.now()|0)>>>0);let t=this.rngState||305419896;return t^=t<<13,t^=t>>>17,t^=t<<5,this.rngState=t>>>0,(this.rngState&16777215)/16777216}evalNum(e){let t=this.evalExpr(e);if(typeof t!=`number`)throw new $(`TYPE MISMATCH`);return t}evalExpr(e){let t=new xf(e,this),n=t.parseOr();return t.expectEnd(),n}resolveIdentifier(e,t){let n=e.toUpperCase();if(t!==null){switch(n){case`CHR$`:{this.expectArity(t,1);let e=Math.trunc(this.asNum(t[0]));if(e<0||e>255)throw new $(`ILLEGAL QUANTITY`);return String.fromCharCode(e)}case`ASC`:{this.expectArity(t,1);let e=this.asStr(t[0]);if(!e.length)throw new $(`ILLEGAL QUANTITY`);return e.charCodeAt(0)}case`LEN`:return this.expectArity(t,1),this.asStr(t[0]).length;case`LEFT$`:{this.expectArity(t,2);let e=this.asStr(t[0]),n=Math.trunc(this.asNum(t[1]));if(n<0||n>255)throw new $(`ILLEGAL QUANTITY`);return e.slice(0,n)}case`RIGHT$`:{this.expectArity(t,2);let e=this.asStr(t[0]),n=Math.trunc(this.asNum(t[1]));if(n<0||n>255)throw new $(`ILLEGAL QUANTITY`);return n===0?``:e.slice(-n)}case`MID$`:{if(t.length<2||t.length>3)throw new $(`SYNTAX`);let e=this.asStr(t[0]),n=Math.trunc(this.asNum(t[1]));if(n<1||n>255)throw new $(`ILLEGAL QUANTITY`);if(t.length===2)return e.slice(n-1);let r=Math.trunc(this.asNum(t[2]));if(r<0||r>255)throw new $(`ILLEGAL QUANTITY`);return e.slice(n-1,n-1+r)}case`STR$`:{this.expectArity(t,1);let e=this.asNum(t[0]);return(e>=0?` `:``)+String(e)}case`VAL`:{this.expectArity(t,1);let e=this.asStr(t[0]).trim().match(/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/i);return e?Number(e[0]):0}case`RND`:return this.expectArity(t,1),this.nextRnd(this.asNum(t[0]));case`INT`:return this.expectArity(t,1),Math.floor(this.asNum(t[0]));case`ABS`:return this.expectArity(t,1),Math.abs(this.asNum(t[0]));case`SGN`:return this.expectArity(t,1),Math.sign(this.asNum(t[0]));case`SQR`:{this.expectArity(t,1);let e=this.asNum(t[0]);if(e<0)throw new $(`ILLEGAL QUANTITY`);return Math.sqrt(e)}case`SIN`:return this.expectArity(t,1),Math.sin(this.asNum(t[0]));case`COS`:return this.expectArity(t,1),Math.cos(this.asNum(t[0]));case`TAN`:return this.expectArity(t,1),Math.tan(this.asNum(t[0]));case`ATN`:return this.expectArity(t,1),Math.atan(this.asNum(t[0]));case`LOG`:{this.expectArity(t,1);let e=this.asNum(t[0]);if(e<=0)throw new $(`ILLEGAL QUANTITY`);return Math.log(e)}case`EXP`:return this.expectArity(t,1),Math.exp(this.asNum(t[0]));case`PEEK`:{this.expectArity(t,1);let e=Math.trunc(this.asNum(t[0]));if(e<0||e>65535)throw new $(`ILLEGAL QUANTITY`);return this.peek(e)}case`FRE`:return this.expectArity(t,1),this.bytesFree();case`POS`:return this.expectArity(t,1),this.screen.cursorX}let e=Cf(n),r=e.endsWith(`$`),i=t.map(e=>Math.trunc(this.asNum(e))),a=this.getOrAutoDimArray(e,r,i.length),o=this.flattenIndex(a,i);return a.data[o]}if(n===`ST`)return this.ioStatus;if(n===`TI`)return Math.floor((performance.now()-this.bootTime)*60/1e3)%5184e3;if(n===`TI$`){let e=Math.floor((performance.now()-this.bootTime)/1e3)%86400;return`${String(Math.floor(e/3600)).padStart(2,`0`)}${String(Math.floor(e%3600/60)).padStart(2,`0`)}${String(e%60).padStart(2,`0`)}`}let r=Cf(n),i=this.vars.get(r);return i===void 0?r.endsWith(`$`)?``:0:i}expectArity(e,t){if(e.length!==t)throw new $(`SYNTAX`)}asNum(e){if(typeof e!=`number`)throw new $(`TYPE MISMATCH`);return e}asStr(e){if(typeof e!=`string`)throw new $(`TYPE MISMATCH`);return e}},xf=class{src;vm;pos=0;constructor(e,t){this.src=e,this.vm=t}skip(){for(;this.pos<this.src.length&&this.src[this.pos]===` `;)this.pos++}expectEnd(){if(this.skip(),this.pos<this.src.length)throw new $(`SYNTAX`)}parseOr(){let e=this.parseAnd();for(;this.skip(),Tf(this.src,this.pos,`OR`);){this.pos+=2;let t=this.parseAnd();e=Sf(e)|Sf(t)}return e}parseAnd(){let e=this.parseNot();for(;this.skip(),Tf(this.src,this.pos,`AND`);){this.pos+=3;let t=this.parseNot();e=Sf(e)&Sf(t)}return e}parseNot(){return this.skip(),Tf(this.src,this.pos,`NOT`)?(this.pos+=3,~Sf(this.parseNot())):this.parseCompare()}parseCompare(){let e=this.parseAddSub();for(;;){this.skip();let t=this.src.slice(this.pos,this.pos+2),n=this.src[this.pos],r=null;if(t===`<>`||t===`><`||t===`<=`||t===`=<`||t===`>=`||t===`=>`?(r=t,this.pos+=2):(n===`=`||n===`<`||n===`>`)&&(r=n,this.pos+=1),!r)break;let i=this.parseAddSub();if(typeof e!=typeof i)throw new $(`TYPE MISMATCH`);let a=!1;r===`=`?a=e===i:r===`<>`||r===`><`?a=e!==i:r===`<`?a=e<i:r===`>`?a=e>i:r===`<=`||r===`=<`?a=e<=i:(r===`>=`||r===`=>`)&&(a=e>=i),e=a?-1:0}return e}parseAddSub(){let e=this.parseMulDiv();for(;;){this.skip();let t=this.src[this.pos];if(t===`+`){this.pos++;let t=this.parseMulDiv();if(typeof e==`string`&&typeof t==`string`)e+=t;else if(typeof e==`number`&&typeof t==`number`)e+=t;else throw new $(`TYPE MISMATCH`)}else if(t===`-`){this.pos++;let t=this.parseMulDiv();if(typeof e!=`number`||typeof t!=`number`)throw new $(`TYPE MISMATCH`);e-=t}else break}return e}parseMulDiv(){let e=this.parseUnary();for(;;){this.skip();let t=this.src[this.pos];if(t===`*`||t===`/`){this.pos++;let n=this.parseUnary();if(typeof e!=`number`||typeof n!=`number`)throw new $(`TYPE MISMATCH`);if(t===`*`)e*=n;else{if(n===0)throw new $(`DIVISION BY ZERO`);e/=n}}else break}return e}parseUnary(){this.skip();let e=this.src[this.pos];if(e===`-`){this.pos++;let e=this.parseUnary();if(typeof e!=`number`)throw new $(`TYPE MISMATCH`);return-e}if(e===`+`){this.pos++;let e=this.parseUnary();if(typeof e!=`number`)throw new $(`TYPE MISMATCH`);return e}return this.parsePower()}parsePower(){let e=this.parsePrimary();if(this.skip(),this.src[this.pos]===`^`){this.pos++;let t=this.parseUnary();if(typeof e!=`number`||typeof t!=`number`)throw new $(`TYPE MISMATCH`);e**=+t}return e}parsePrimary(){if(this.skip(),this.pos>=this.src.length)throw new $(`SYNTAX`);let e=this.src[this.pos];if(e===`"`){this.pos++;let e=``;for(;this.pos<this.src.length&&this.src[this.pos]!==`"`;)e+=this.src[this.pos++];return this.pos<this.src.length&&this.src[this.pos]===`"`&&this.pos++,e}if(e===`(`){this.pos++;let e=this.parseOr();if(this.skip(),this.src[this.pos]!==`)`)throw new $(`SYNTAX`);return this.pos++,e}if(e>=`0`&&e<=`9`||e===`.`){let e=this.src.slice(this.pos).match(/^(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/i);if(!e)throw new $(`SYNTAX`);return this.pos+=e[0].length,Number(e[0])}if(e===`π`||e.charCodeAt(0)===255)return this.pos++,Math.PI;if(e>=`A`&&e<=`Z`||e>=`a`&&e<=`z`){let e=this.pos;for(;this.pos<this.src.length&&/[A-Za-z0-9]/.test(this.src[this.pos]);)this.pos++;(this.src[this.pos]===`$`||this.src[this.pos]===`%`)&&this.pos++;let t=this.src.slice(e,this.pos);if(this.skip(),this.src[this.pos]===`(`){this.pos++;let e=[];if(this.skip(),this.src[this.pos]!==`)`)for(;e.push(this.parseOr()),this.skip(),this.src[this.pos]===`,`;)this.pos++;if(this.src[this.pos]!==`)`)throw new $(`SYNTAX`);return this.pos++,this.vm.resolveIdentifier(t,e)}return this.vm.resolveIdentifier(t,null)}throw new $(`SYNTAX`)}};function Sf(e){if(typeof e!=`number`)throw new $(`TYPE MISMATCH`);return Math.trunc(e)}function Cf(e){return e.toUpperCase().replace(/%$/,``)}function wf(e,t){for(;t<e.length&&e[t]===` `;)t++;return t}function Tf(e,t,n){if(t+n.length>e.length||e.slice(t,t+n.length).toUpperCase()!==n)return!1;let r=n[n.length-1];if(/[A-Z]/i.test(r)){let r=e[t+n.length];if(r&&/[A-Za-z0-9$]/.test(r))return!1}return!0}function Ef(e,t){let n=!1;for(let r=t;r<e.length;r++){let t=e[r];if(t===`"`)n=!n;else if(!n&&t===`:`)return r}return e.length}function Df(e,t){let n=0,r=!1;for(let i=t;i<e.length;i++){let t=e[i];if(t===`"`)r=!r;else if(!r){if(t===`(`)n++;else if(t===`)`&&(n--,n===0))return i}}return-1}function Of(e,t){let n=0,r=!1;for(let i=t;i<e.length;i++){let t=e[i];if(t===`"`)r=!r;else if(!r){if(t===`(`)n++;else if(t===`)`)n=Math.max(0,n-1);else if(n===0&&(t===`;`||t===`,`))return i}}return e.length}function kf(e){let t=[],n=0,r=!1,i=0;for(let a=0;a<e.length;a++){let o=e[a];o===`"`?r=!r:r||(o===`(`?n++:o===`)`?n=Math.max(0,n-1):n===0&&o===`,`&&(t.push(e.slice(i,a)),i=a+1))}return t.push(e.slice(i)),t}function Af(e){let t=[],n=0;for(;n<=e.length;){for(;n<e.length&&e[n]===` `;)n++;if(n<e.length&&e[n]===`"`){n++;let r=``;for(;n<e.length&&e[n]!==`"`;)r+=e[n++];for(n<e.length&&e[n]===`"`&&n++,t.push(r);n<e.length&&e[n]!==`,`;)n++;if(n<e.length&&e[n]===`,`)n++;else break}else{let r=e.indexOf(`,`,n);if(r<0){t.push(e.slice(n).trim());break}t.push(e.slice(n,r).trim()),n=r+1}}return t}function jf(e,t){let n=0,r=!1;for(let i=0;i<e.length;i++){let a=e[i];if(a===`"`)r=!r;else if(!r){if(a===`(`)n++;else if(a===`)`)n=Math.max(0,n-1);else if(n===0&&a===t)return i}}return-1}function Mf(e,t){let n=0,r=!1;for(let i=0;i<e.length;i++){let a=e[i];if(a===`"`)r=!r;else if(!r){if(a===`(`)n++;else if(a===`)`)n=Math.max(0,n-1);else if(n===0&&Tf(e,i,t)){let t=i>0?e[i-1]:` `;if(!/[A-Za-z0-9$]/.test(t))return i}}}return-1}function Nf(e){let t=Mf(e,`THEN`);if(t>=0)return{cond:e.slice(0,t).trim(),after:e.slice(t+4),afterIndex:t+4};let n=Mf(e,`GOTO`);return n>=0?{cond:e.slice(0,n).trim(),after:e.slice(n+4),afterIndex:n}:null}function Pf(e){Object.is(e,-0)&&(e=0);let t=Math.abs(e)>=1e9||Math.abs(e)>0&&Math.abs(e)<.01?e.toExponential(7).replace(/\.?0+e/,`E`).toUpperCase():Number(e.toPrecision(9)).toString();return(e>=0?` `:``)+t+` `}var Ff=class{root=new En;screenMesh;powerButton;hatchPivot=new En;hatchMesh;knobMeshes;interactiveMeshes=[];crtMaterial;ledMaterial;ledLight;screenGlowLight;screenTexture;powered=!0;hatchOpen=!1;knobs={color:.52,tint:.5,bright:.52,contrast:.54};powerAnim=0;powerOffFlash=0;degaussAnim=1;hatchAngle=0;buttonDepth=1;constructor(e){this.screenTexture=new ra(e),this.screenTexture.minFilter=s,this.screenTexture.magFilter=s,this.screenTexture.generateMipmaps=!1,this.screenTexture.colorSpace=Re;let t=Bf(),n=new X({color:11050379,roughness:.62,metalness:.04,bumpMap:t,bumpScale:.004}),r=new X({color:9734519,roughness:.68,metalness:.04,bumpMap:t,bumpScale:.005}),i=new X({color:2630946,roughness:.52,metalness:.08,bumpMap:t,bumpScale:.0025}),a=new X({color:1578516,roughness:.75,metalness:.05}),o=new X({color:1381395,roughness:.9,metalness:.02}),c=new X({color:12235944,roughness:.34,metalness:.68}),l=3.56,u=new En;u.position.y=1.7300000000000002,this.root.add(u);let d=2.15,f=new To(If(l,3.24,.12),{depth:2.07,bevelEnabled:!0,bevelThickness:.04,bevelSize:.04,bevelSegments:4,curveSegments:12});f.center();let p=new J(f,n);p.position.z=0,p.castShadow=!0,p.receiveShadow=!0,u.add(p);let m=If(3.575,3.2550000000000003,.125),h=If(3.52,3.2,.1);m.holes.push(h);let g=new To(m,{depth:.016,bevelEnabled:!1,curveSegments:10});g.center();let _=new J(g,a);_.position.z=d/2-.52,u.add(_);let v=new To(If(3.3200000000000003,3,.07),{depth:.04,bevelEnabled:!1,curveSegments:10});v.center();let y=new J(v,i);y.position.z=.967,y.receiveShadow=!0,u.add(y);let b=new J(new Y(3.3000000000000003,.64,.14),i);b.position.set(0,-1.2,1.047),u.add(b);let x=.27,S=If(3.3000000000000003,2.38,.055),C=If(2.72,2.02,.16);S.holes.push(C);let w=new To(S,{depth:.18,bevelEnabled:!0,bevelThickness:.022,bevelSize:.022,bevelSegments:4,curveSegments:20});w.center();let T=new J(w,i);T.position.set(0,x,1.1219999999999999),T.castShadow=!0,T.receiveShadow=!0,u.add(T);let E=If(2.9400000000000004,2.24,.19),D=If(2.7100000000000004,2.0100000000000002,.155);E.holes.push(D);let O=new To(E,{depth:.2,bevelEnabled:!1,curveSegments:20});O.center();let k=new J(O,a);k.position.set(0,x,1.087),u.add(k);let A=Lf(2.9000000000000004,2.2,24,18,.095);this.crtMaterial=zf(this.screenTexture),this.screenMesh=new J(A,this.crtMaterial),this.screenMesh.position.set(0,x,1.119),this.screenMesh.userData.hit={kind:`screen`},u.add(this.screenMesh),this.interactiveMeshes.push(this.screenMesh);let ee=-1.21,te=new J(new Y(3.2600000000000002,.018,.03),c);te.position.set(0,-.94,1.1669999999999998),u.add(te);let j=new J(new Y(3.24,.48,.05),a);j.position.set(0,ee,1.1269999999999998),u.add(j);let M=new X({map:Vf(),roughness:.38,metalness:.25}),N=new J(new ko(1.16,.36),M);N.position.set(-1,ee,1.156),u.add(N);let P=new En;P.position.set(-.14,ee,1.154);let ne=new X({color:3880755,roughness:.48,metalness:.12}),re=new Y(.02,.32,.026);for(let e=0;e<11;e++){let t=new J(re,ne);t.position.x=(e-5)*.042,P.add(t)}u.add(P);let ie=.62,ae=.36,oe=Hf(),se=new J(new ko(.8999999999999999,.33999999999999997),new X({map:oe,roughness:.55,metalness:.1}));se.position.set(ie,ee,1.15),u.add(se);let ce=[`color`,`tint`,`bright`,`contrast`],F=new la(.056,.062,.075,20);F.rotateX(Math.PI/2);let le=new X({color:3485997,roughness:.42,metalness:.2}),ue=new Gr({color:14604750}),de=new Y(.011,.032,.012),fe={};for(let e=0;e<ce.length;e++){let t=ce[e],n=.305+e*.21,r=new J(F,le);r.position.set(n,-1.185,1.1769999999999998),r.userData.hit={kind:`knob`,knob:t};let i=new J(de,ue);i.position.set(0,.028,.036),r.add(i),u.add(r),fe[t]=r,this.interactiveMeshes.push(r)}this.knobMeshes=fe,this.syncKnobRotations(),this.hatchPivot.position.set(ie,ee-ae/2,1.2169999999999999),u.add(this.hatchPivot);let pe=new Go({color:2104345,roughness:.16,metalness:.05,transparent:!0,opacity:.78,clearcoat:.9,clearcoatRoughness:.12}),me=new Y(.94,ae,.022);this.hatchMesh=new J(me,pe),this.hatchMesh.position.set(0,ae/2,0),this.hatchMesh.userData.hit={kind:`hatch`};let he=new J(new Y(.22,.018,.03),c);he.position.set(0,ae/2-.03,.012),this.hatchMesh.add(he),this.hatchPivot.add(this.hatchMesh),this.interactiveMeshes.push(this.hatchMesh);let ge=1.36,_e=new J(new ko(.36,.12),new Gr({map:Uf(),transparent:!0}));_e.position.set(ge,-1.345,1.156),u.add(_e),this.ledMaterial=new X({color:1916960,emissive:5111656,emissiveIntensity:2.2,roughness:.25});let ve=new J(new Y(.085,.042,.022),this.ledMaterial);ve.position.set(ge,-1.085,1.158),u.add(ve),this.ledLight=new qs(5111656,.18,.9,2),this.ledLight.position.set(ge,-1.085,1.2819999999999998),u.add(this.ledLight);let ye=new J(new Y(.19,.15,.03),a);ye.position.set(ge,-1.22,1.156),u.add(ye);let be=new X({color:3880497,roughness:.42,metalness:.12});this.powerButton=new J(new Y(.145,.11,.095),be),this.powerButton.position.set(ge,-1.22,1.1769999999999998),this.powerButton.userData.hit={kind:`power`};let xe=new J(new Y(.055,.016,.008),new X({color:14209733,roughness:.5}));xe.position.set(0,0,.048),this.powerButton.add(xe),u.add(this.powerButton),this.interactiveMeshes.push(this.powerButton);let Se=new En;for(let e=0;e<12;e++){let t=new J(new Y(2.46,.025,.038),a);t.position.set(0,1.655,-.82+e*.088),Se.add(t)}u.add(Se);for(let e of[-1,1]){let t=new J(new Y(.06,.24,.92),a);t.position.set(e*1.798,.22,-.05),u.add(t);let r=new J(new Y(.05,.045,.94),n);r.position.set(e*1.804,.34,-.05),u.add(r)}let Ce=new J(Rf(3.22,2.8600000000000003,1.98,1.72,1.48),r);Ce.position.set(0,.04,-1.755),Ce.castShadow=!0,Ce.receiveShadow=!0,u.add(Ce);for(let e=0;e<7;e++){let t=new J(new Y(1.5,.03,.04),a);t.position.set(0,1.24-e*.055,-2.15/2-.16-e*.155),t.rotation.x=.34,u.add(t)}let we=new J(new ko(1.22,.54),new X({map:Wf(),roughness:.6,metalness:.1}));we.position.set(0,.36,-2.5029999999999997),we.rotation.y=Math.PI,u.add(we);let Te=new J(new Y(1.36,.38,.08),a);Te.position.set(0,-.34,-2.473),u.add(Te);let Ee=[14071090,14210508,12073012,3158064],De=new la(.055,.055,.09,14);De.rotateX(Math.PI/2);let Oe=new la(.028,.028,.11,12);Oe.rotateX(Math.PI/2);for(let e=0;e<Ee.length;e++){let t=-.39+e*.26,n=new J(De,new X({color:Ee[e],roughness:.45}));n.position.set(t,-.34,-2.5129999999999995),u.add(n);let r=new J(Oe,c);r.position.set(t,-.34,-2.518),u.add(r)}let ke=new J(new Po(new ya([new W(-.55,-.62,-2.4629999999999996),new W(-.62,-.82,-2.8229999999999995),new W(-.88,-1.6900000000000002,-3.0829999999999997),new W(-1.45,-1.6950000000000003,-3.7529999999999997),new W(-2.3,-1.6950000000000003,-4.802999999999999)]),28,.036,10,!1),o);ke.castShadow=!0,u.add(ke);let Ae=new la(.16,.19,.12,16),je=[[-1.36,d/2-.36],[l/2-.42,d/2-.36],[-1.32,-.715],[l/2-.46,-.715]];for(let[e,t]of je){let n=new J(Ae,o);n.position.set(e,.06,t),n.castShadow=!0,n.receiveShadow=!0,this.root.add(n)}this.screenGlowLight=new qs(5396696,2.2,8.5,1.7),this.screenGlowLight.position.set(0,2,2.2569999999999997),this.root.add(this.screenGlowLight)}togglePower(){return this.powered=!this.powered,this.powered?(this.degaussAnim=1,this.powerOffFlash=0):this.powerOffFlash=1,this.powered}toggleHatch(){return this.hatchOpen=!this.hatchOpen,this.hatchOpen}adjustKnob(e,t){this.knobs[e]=Math.max(0,Math.min(1,this.knobs[e]+t)),this.syncKnobRotations(),this.syncShaderKnobs()}syncKnobRotations(){for(let e of Object.keys(this.knobs))this.knobMeshes[e].rotation.z=-(this.knobs[e]-.5)*Math.PI*1.5}syncShaderKnobs(){let e=this.crtMaterial.uniforms;e.uColor.value=this.knobs.color,e.uTint.value=this.knobs.tint,e.uBright.value=this.knobs.bright,e.uContrast.value=this.knobs.contrast}markScreenDirty(){this.screenTexture.needsUpdate=!0}update(e,t,n){this.powered?(this.powerAnim=Math.min(1,this.powerAnim+e*1.45),this.powerOffFlash=Math.max(0,this.powerOffFlash-e*2.5)):(this.powerAnim=Math.max(0,this.powerAnim-e*4.2),this.powerOffFlash=Math.max(0,this.powerOffFlash-e*1.35)),this.degaussAnim>0&&(this.degaussAnim=Math.max(0,this.degaussAnim-e*1.3));let r=+!!this.powered;this.buttonDepth+=(r-this.buttonDepth)*Math.min(1,e*18),this.powerButton.position.z=1.194-this.buttonDepth*.028;let i=this.hatchOpen?Math.PI*.56:0;this.hatchAngle+=(i-this.hatchAngle)*Math.min(1,e*12),this.hatchPivot.rotation.x=this.hatchAngle;let a=+!!this.powered;this.ledMaterial.emissiveIntensity=.05+a*2.4,this.ledLight.intensity=a*.22;let o=this.crtMaterial.uniforms;o.uTime.value=t,o.uPower.value=this.powerAnim,o.uOffFlash.value=this.powerOffFlash,o.uDegauss.value=this.degaussAnim;let s=this.powerAnim*(.75+this.knobs.bright*.65);this.screenGlowLight.color.setRGB(Math.max(.08,n[0]),Math.max(.08,n[1]),Math.max(.1,n[2])),this.screenGlowLight.intensity=s*2.5}};function If(e,t,n){let r=new Ba,i=e/2,a=t/2;return r.moveTo(-i+n,-a),r.lineTo(i-n,-a),r.quadraticCurveTo(i,-a,i,-a+n),r.lineTo(i,a-n),r.quadraticCurveTo(i,a,i-n,a),r.lineTo(-i+n,a),r.quadraticCurveTo(-i,a,-i,a-n),r.lineTo(-i,-a+n),r.quadraticCurveTo(-i,-a,-i+n,-a),r}function Lf(e,t,n,r,i){let a=new ko(e,t,n,r),o=a.attributes.position;for(let n=0;n<o.count;n++){let r=o.getX(n),a=o.getY(n),s=r/(e*.5),c=a/(t*.5),l=s*s*.85+c*c*.85,u=i*Math.max(0,1-l*.58-s*s*c*c*.14);o.setZ(n,u)}return a.computeVertexNormals(),a}function Rf(e,t,n,r,i){let a=new Y(1,1,i,2,2,4),o=a.attributes.position;for(let a=0;a<o.count;a++){let s=o.getX(a),c=o.getY(a),l=o.getZ(a),u=Math.max(0,Math.min(1,.5-l/i)),d=u*u*(3-2*u),f=Ot.lerp(e,n,d),p=Ot.lerp(t,r,d);o.setX(a,s*f),o.setY(a,c*p)}return a.computeVertexNormals(),a}function zf(e){return new Uo({uniforms:{uScreen:{value:e},uTime:{value:0},uPower:{value:0},uOffFlash:{value:0},uDegauss:{value:0},uColor:{value:.52},uTint:{value:.5},uBright:{value:.52},uContrast:{value:.54}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewPos;

      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPos.xyz;
        vNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform sampler2D uScreen;
      uniform float uTime;
      uniform float uPower;
      uniform float uOffFlash;
      uniform float uDegauss;
      uniform float uColor;
      uniform float uTint;
      uniform float uBright;
      uniform float uContrast;

      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewPos;

      // Subtle CRT barrel warp with authentic slight overscan so the raster tucks cleanly behind the rounded bezel
      vec2 barrelUv(vec2 uv) {
        vec2 c = (uv * 2.0 - 1.0) * 0.94;
        vec2 off = c.yx * 0.14;
        c += c * off * off;
        return c * 0.5 + 0.5;
      }

      // Crisp sub-pixel texel interpolation (sharp pixels without harsh shimmering)
      vec3 sampleC64(vec2 uv) {
        vec2 res = vec2(384.0, 272.0);
        vec2 p = uv * res;
        vec2 f = fract(p);
        vec2 i = floor(p);
        // Smoothstep with narrow transition gives authentic CRT horizontal softness
        vec2 w = smoothstep(0.18, 0.82, f);
        vec2 suv = (i + w + 0.5) / res;
        // Slight composite chroma softness horizontally
        vec3 c0 = texture2D(uScreen, suv).rgb;
        vec3 cL = texture2D(uScreen, suv - vec2(0.55 / res.x, 0.0)).rgb;
        vec3 cR = texture2D(uScreen, suv + vec2(0.55 / res.x, 0.0)).rgb;
        return c0 * 0.72 + (cL + cR) * 0.14;
      }

      vec3 hueShift(vec3 col, float angle) {
        const vec3 k = vec3(0.57735, 0.57735, 0.57735);
        float c = cos(angle);
        return col * c + cross(k, col) * sin(angle) + k * dot(k, col) * (1.0 - c);
      }

      void main() {
        vec2 uv = barrelUv(vUv);

        // Subtle degauss wave on power-on
        if (uDegauss > 0.001) {
          float wave = sin(uv.y * 18.0 - uTime * 28.0) * 0.009 * uDegauss * uDegauss;
          uv.x += wave;
        }

        // Base unpowered dark CRT glass color (classic greenish-charcoal phosphor)
        vec3 glassBase = vec3(0.036, 0.044, 0.042);

        vec3 col = glassBase;
        float inBounds = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0);

        if (uPower > 0.002 && inBounds > 0.5) {
          // Warm-up raster vertical expansion
          float rasterOpen = smoothstep(0.0, 0.45, uPower);
          vec2 ruv = uv;
          ruv.y = (ruv.y - 0.5) / max(0.02, rasterOpen) + 0.5;
          float rasterMask = step(0.0, ruv.y) * step(ruv.y, 1.0);

          vec3 raw = sampleC64(clamp(ruv, 0.0, 1.0));

          // Soft 4-tap phosphor bloom / halation
          vec2 bOff = vec2(2.2 / 384.0, 2.2 / 272.0);
          vec3 bloom = (
            texture2D(uScreen, clamp(ruv + vec2(bOff.x, 0.0), 0.0, 1.0)).rgb +
            texture2D(uScreen, clamp(ruv - vec2(bOff.x, 0.0), 0.0, 1.0)).rgb +
            texture2D(uScreen, clamp(ruv + vec2(0.0, bOff.y), 0.0, 1.0)).rgb +
            texture2D(uScreen, clamp(ruv - vec2(0.0, bOff.y), 0.0, 1.0)).rgb
          ) * 0.25;

          vec3 phosphor = raw + bloom * 0.16;

          // Subtle horizontal scanlines (272 lines)
          float scan = sin(ruv.y * 272.0 * 3.14159265) * 0.5 + 0.5;
          float scanMul = mix(0.84, 1.06, pow(scan, 0.7));
          phosphor *= scanMul;

          // Very fine vertical phosphor triad shimmer
          float triad = sin(ruv.x * 384.0 * 3.14159265 * 2.0) * 0.5 + 0.5;
          phosphor *= mix(0.95, 1.03, triad);

          // Front-panel Color / Tint / Brightness / Contrast controls
          float luma = dot(phosphor, vec3(0.299, 0.587, 0.114));
          float sat = uColor * 2.0; // 0..2
          phosphor = mix(vec3(luma), phosphor, sat);
          phosphor = hueShift(phosphor, (uTint - 0.5) * 1.1);
          float contrast = 0.55 + uContrast * 1.05;
          float bright = (uBright - 0.5) * 0.45;
          phosphor = (phosphor - 0.5) * contrast + 0.5 + bright;
          phosphor = max(vec3(0.0), phosphor);

          // Filament brightness fade-in + subtle 50Hz breathing
          float filament = smoothstep(0.08, 0.85, uPower);
          float flicker = 0.992 + 0.008 * sin(uTime * 37.0);
          col = mix(glassBase, phosphor * 1.12 * flicker, filament * rasterMask);
        }

        // Authentic CRT power-off beam collapse (horizontal white line -> glowing center dot)
        if (uOffFlash > 0.002) {
          vec2 c = vUv - 0.5;
          float linePhase = smoothstep(0.42, 1.0, uOffFlash);
          float halfW = mix(0.015, 0.48, linePhase);
          float halfH = mix(0.004, 0.014, linePhase);
          float lineGlow = exp(-(c.y * c.y) / (halfH * halfH)) * smoothstep(halfW + 0.04, halfW * 0.4, abs(c.x));
          float dotGlow = exp(-(c.x * c.x + c.y * c.y) / 0.0014) * uOffFlash;
          vec3 flashCol = vec3(0.88, 0.94, 1.0) * (lineGlow * linePhase * 2.2 + dotGlow * 1.8);
          col += flashCol;
        }

        // Bezel edge shadow & curved CRT corner vignette
        vec2 edge = abs(vUv * 2.0 - 1.0);
        float cornerVig = smoothstep(1.38, 0.92, length(edge));
        float borderShadow = smoothstep(1.0, 0.92, max(edge.x, edge.y));
        col *= mix(0.62, 1.0, cornerVig * borderShadow);

        // Convex CRT glass specular Fresnel reflection (soft studio window glow)
        vec3 N = normalize(vNormal);
        vec3 V = normalize(vViewPos);
        float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.2);
        vec3 R = reflect(-V, N);
        // Subtle soft warm room reflection from upper-left window + cool rim
        float winRefl = smoothstep(0.42, 0.85, dot(R, normalize(vec3(-0.35, 0.55, 0.75))));
        float rimRefl = smoothstep(0.15, 0.8, R.y) * 0.14;
        vec3 glassSpec = vec3(0.85, 0.88, 0.95) * (fresnel * 0.24 + winRefl * 0.095 + rimRefl * 0.06);

        gl_FragColor = vec4(col + glassSpec, 1.0);
      }
    `})}function Bf(){let e=document.createElement(`canvas`);e.width=256,e.height=256;let n=e.getContext(`2d`),r=n.createImageData(256,256);for(let e=0;e<r.data.length;e+=4){let t=115+Math.floor(Math.random()*28);r.data[e]=t,r.data[e+1]=t,r.data[e+2]=t,r.data[e+3]=255}n.putImageData(r,0,0);let i=new ra(e);return i.wrapS=t,i.wrapT=t,i.repeat.set(6,6),i}function Vf(){let e=document.createElement(`canvas`);e.width=512,e.height=160;let t=e.getContext(`2d`);t.fillStyle=`#1e1c1a`,t.fillRect(0,0,e.width,e.height);for(let n=0;n<e.height;n+=2)t.fillStyle=n%4==0?`rgba(255,255,255,0.025)`:`rgba(0,0,0,0.06)`,t.fillRect(0,n,e.width,1);t.save(),t.beginPath(),t.arc(62,66,32,.42,Math.PI*2-.42),t.arc(62,66,17,Math.PI*2-.56,.56,!0),t.closePath(),t.fillStyle=`#3d63b8`,t.fill(),t.beginPath(),t.moveTo(74,50),t.lineTo(104,50),t.lineTo(93,63),t.lineTo(74,63),t.closePath(),t.fillStyle=`#3d63b8`,t.fill(),t.beginPath(),t.moveTo(74,69),t.lineTo(93,69),t.lineTo(104,82),t.lineTo(74,82),t.closePath(),t.fillStyle=`#c83e36`,t.fill(),t.restore(),t.fillStyle=`#e8e3d8`,t.font=`700 44px "IBM Plex Sans", Inter, sans-serif`,t.textBaseline=`middle`,t.fillText(`commodore`,118,66),t.fillStyle=`#9d9688`,t.font=`600 17px Inter, sans-serif`,t.fillText(`COLOR VIDEO MONITOR   1702`,32,126);let n=new ra(e);return n.colorSpace=Re,n.anisotropy=8,n}function Hf(){let e=document.createElement(`canvas`);e.width=512,e.height=196;let t=e.getContext(`2d`);t.fillStyle=`#1b1917`,t.fillRect(0,0,e.width,e.height);let n=[`COLOR`,`TINT`,`BRIGHT`,`CONTR`];t.fillStyle=`#bdb6a8`,t.font=`600 22px Inter, sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`;for(let e=0;e<n.length;e++){let r=82+e*116;t.fillText(n[e],r,162),t.strokeStyle=`rgba(210, 202, 188, 0.35)`,t.lineWidth=2;for(let e=-3;e<=3;e++){let n=-Math.PI/2+e*.42;t.beginPath(),t.moveTo(r+Math.cos(n)*34,82+Math.sin(n)*34),t.lineTo(r+Math.cos(n)*42,82+Math.sin(n)*42),t.stroke()}}let r=new ra(e);return r.colorSpace=Re,r}function Uf(){let e=document.createElement(`canvas`);e.width=192,e.height=64;let t=e.getContext(`2d`);t.clearRect(0,0,e.width,e.height),t.fillStyle=`#b9b2a4`,t.font=`600 26px Inter, sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(`POWER`,96,32);let n=new ra(e);return n.colorSpace=Re,n}function Wf(){let e=document.createElement(`canvas`);e.width=512,e.height=224;let t=e.getContext(`2d`);t.fillStyle=`#1b1a18`,t.fillRect(0,0,e.width,e.height),t.strokeStyle=`#8b8476`,t.lineWidth=4,t.strokeRect(10,10,e.width-20,e.height-20),t.fillStyle=`#ded8cb`,t.font=`700 28px "IBM Plex Sans", sans-serif`,t.fillText(`COMMODORE MODEL 1702`,28,52),t.fillStyle=`#a7a092`,t.font=`600 18px Inter, sans-serif`,t.fillText(`COLOR VIDEO MONITOR · NTSC / PAL`,28,90),t.fillText(`AC 220V ~ 50/60Hz   65W   FUSE 1.6A`,28,124),t.fillText(`CAUTION: HIGH VOLTAGE INSIDE`,28,158),t.fillText(`SERIAL NO.  1702-83-004192   MADE IN JAPAN`,28,192);let n=new ra(e);return n.colorSpace=Re,n}var Gf=class{root=new En;interactiveMeshes=[];leverPivot=new En;floppyGroup=new En;driveLedMat;driveLedLight;diskInserted=!0;activity=`idle`;insertAnim=1;ledTimer=0;constructor(){let e=2.02,t=qf(),n=new X({color:10984585,roughness:.62,metalness:.04,bumpMap:t,bumpScale:.004}),r=new X({color:2499103,roughness:.52,metalness:.08,bumpMap:t,bumpScale:.002}),i=new X({color:1315344,roughness:.8,metalness:.05}),a=new X({color:1907224,roughness:.36,metalness:.14}),o=new X({color:1381395,roughness:.9,metalness:.02}),s=new En;s.position.y=.55,this.root.add(s);let c=new To(Kf(e,.98,.075),{depth:3.09,bevelEnabled:!0,bevelThickness:.03,bevelSize:.03,bevelSegments:3,curveSegments:10});c.center();let l=new J(c,n);l.castShadow=!0,l.receiveShadow=!0,s.add(l);let u=new J(new Y(2.088,.015,3.155),i);u.position.y=-.04,s.add(u);for(let e=0;e<11;e++){let t=new J(new Y(1.56,.022,.042),i);t.position.set(0,.516,-1.25+e*.092),s.add(t)}let d=.84,f=new J(new Y(1.88,d,.06),r);f.position.set(0,0,1.5799999999999998),f.receiveShadow=!0,s.add(f);let p=new J(new ko(1.7999999999999998,.21),new X({map:Jf(),roughness:.36,metalness:.24}));p.position.set(0,d/2-.13,1.6139999999999999),s.add(p);let m=-.02,h=new J(new Y(1.48,.075,.07),i);h.position.set(0,m,1.5939999999999999),s.add(h);let g=new J(new Y(.32,.26,.07),i);g.position.set(0,-.04,1.5939999999999999),s.add(g);let _=new X({color:1710361,roughness:.65,metalness:.08}),v=new J(new Y(1.36,.022,1.38),_);v.castShadow=!0,v.userData.hit={kind:`drive`},this.floppyGroup.add(v);let y=new J(new ko(.92,.42),new X({map:Xf(),roughness:.85}));y.rotation.x=-Math.PI/2,y.position.set(.12,.012,.36),y.userData.hit={kind:`drive`},this.floppyGroup.add(y),this.floppyGroup.position.set(0,m,1.0099999999999998),s.add(this.floppyGroup),this.interactiveMeshes.push(v,y),this.leverPivot.position.set(0,.02,1.626),s.add(this.leverPivot);let b=new J(new la(.052,.055,.04,14),a);b.rotation.x=Math.PI/2,b.userData.hit={kind:`drive`},this.leverPivot.add(b);let x=new J(new Y(.1,.27,.048),a);x.position.set(0,-.1,.018),x.castShadow=!0,x.userData.hit={kind:`drive`},this.leverPivot.add(x),this.interactiveMeshes.push(b,x);let S=new J(new Y(1.65,.52,.14),new Gr({visible:!1}));S.position.set(0,-.06,1.63),S.userData.hit={kind:`drive`},s.add(S),this.interactiveMeshes.push(S);let C=-.3,w=new J(new ko(.72,.11),new Gr({map:Yf(),transparent:!0}));w.position.set(.54,-.375,1.6149999999999998),s.add(w);let T=new X({color:1719583,emissive:5046120,emissiveIntensity:2,roughness:.25}),E=new J(new Y(.078,.034,.02),T);E.position.set(.36,C,1.6159999999999999),s.add(E),this.driveLedMat=new X({color:3871250,emissive:16722464,emissiveIntensity:.06,roughness:.25});let D=new J(new Y(.078,.034,.02),this.driveLedMat);D.position.set(.72,C,1.6159999999999999),s.add(D),this.driveLedLight=new qs(16722976,0,1.35,2),this.driveLedLight.position.set(.72,C,1.7699999999999998),s.add(this.driveLedLight);let O=new la(.055,.055,.06,12);O.rotateX(Math.PI/2);for(let e of[-.45,-.22]){let t=new J(O,i);t.position.set(e,-.08,-1.595),s.add(t)}let k=new la(.11,.13,.07,14),A=e/2-.28,ee=3.15/2-.34;for(let[e,t]of[[-.73,ee],[A,ee],[-.73,-1.2349999999999999],[A,-1.2349999999999999]]){let n=new J(k,o);n.position.set(e,.035,t),n.castShadow=!0,this.root.add(n)}this.root.position.set(3.05,0,-.82),this.root.rotation.y=-.18}setActivity(e){this.activity=e,this.ledTimer=0}toggleDisk(){return this.diskInserted=!this.diskInserted,this.diskInserted&&this.activity===`error`&&(this.activity=`idle`),this.diskInserted}update(e,t){this.ledTimer+=e;let n=+!!this.diskInserted;this.insertAnim+=(n-this.insertAnim)*Math.min(1,e*11),this.leverPivot.rotation.z=-(1-this.insertAnim)*(Math.PI*.48),this.floppyGroup.position.z=1.0099999999999998+(1-this.insertAnim)*.72;let r=0;this.activity===`read`||this.activity===`write`?r=.85+.15*Math.sin(t*42):this.activity===`error`&&(r=+(Math.sin(this.ledTimer*16)>0)),this.driveLedMat.emissiveIntensity=.05+r*3.2,this.driveLedLight.intensity=r*.48}};function Kf(e,t,n){let r=new Ba,i=e/2,a=t/2;return r.moveTo(-i+n,-a),r.lineTo(i-n,-a),r.quadraticCurveTo(i,-a,i,-a+n),r.lineTo(i,a-n),r.quadraticCurveTo(i,a,i-n,a),r.lineTo(-i+n,a),r.quadraticCurveTo(-i,a,-i,a-n),r.lineTo(-i,-a+n),r.quadraticCurveTo(-i,-a,-i+n,-a),r}function qf(){let e=document.createElement(`canvas`);e.width=128,e.height=128;let n=e.getContext(`2d`),r=n.createImageData(128,128);for(let e=0;e<r.data.length;e+=4){let t=116+Math.floor(Math.random()*26);r.data[e]=t,r.data[e+1]=t,r.data[e+2]=t,r.data[e+3]=255}n.putImageData(r,0,0);let i=new ra(e);return i.wrapS=t,i.wrapT=t,i.repeat.set(4,4),i}function Jf(){let e=document.createElement(`canvas`);e.width=512,e.height=64;let t=e.getContext(`2d`);t.fillStyle=`#1b1917`,t.fillRect(0,0,512,64),t.fillStyle=`#a9a295`,t.fillRect(0,60,512,3),[`#cc3a32`,`#de7a28`,`#e5c136`,`#4da34e`,`#3c68b8`].forEach((e,n)=>{t.fillStyle=e,t.fillRect(14,12+n*7,16,6)}),t.fillStyle=`#ebe5d8`,t.font=`700 28px "IBM Plex Sans", sans-serif`,t.textBaseline=`middle`,t.fillText(`commodore`,42,30),t.fillStyle=`#d4cec0`,t.font=`700 28px "IBM Plex Sans", sans-serif`,t.textAlign=`right`,t.fillText(`1541`,494,30);let n=new ra(e);return n.colorSpace=Re,n.anisotropy=8,n}function Yf(){let e=document.createElement(`canvas`);e.width=256,e.height=48;let t=e.getContext(`2d`);t.clearRect(0,0,e.width,e.height),t.fillStyle=`#aba496`,t.font=`600 20px Inter, sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(`POWER`,64,24),t.fillText(`DRIVE`,192,24);let n=new ra(e);return n.colorSpace=Re,n}function Xf(){let e=document.createElement(`canvas`);e.width=256,e.height=128;let t=e.getContext(`2d`);t.fillStyle=`#ebe4d4`,t.fillRect(0,0,e.width,e.height),t.fillStyle=`#c83a32`,t.fillRect(0,0,e.width,22),t.fillStyle=`#1f3e88`,t.font=`700 24px "IBM Plex Sans", sans-serif`,t.fillText(`GAMES DISK '84`,18,66),t.fillStyle=`#4a453c`,t.font=`600 15px Inter, sans-serif`,t.fillText(`ECHO · DODGE · GUESS · CAVE`,18,98);let n=new ra(e);return n.colorSpace=Re,n}var Zf=class{root=new En;hitMesh;canvas;hovered=!1;lift=0;baseY=.012;constructor(){this.canvas=tp();let e=new ra(this.canvas);e.colorSpace=Re,e.anisotropy=8;let t=1.92,n=2.28,r=new ko(t,n,18,22);r.rotateX(-Math.PI/2);let i=r.attributes.position;for(let e=0;e<i.count;e++){let r=i.getX(e),a=i.getZ(e),o=r/(t*.5),s=a/(n*.5),c=Math.exp(-s*s*20)*.016,l=Math.max(0,o+s-1.04),u=l*l*.16,d=Math.max(0,-s-.72)*.035,f=Math.sin(o*2.1+.4)*.006+Math.cos(s*2.5)*.005;i.setY(e,c+u+d+f)}r.computeVertexNormals();let a=new J(r,new X({map:e,roughness:.9,metalness:0,side:2}));a.castShadow=!0,a.receiveShadow=!0,a.userData.hit={kind:`paper`},this.root.add(a),this.hitMesh=a,this.root.scale.setScalar(.86),this.root.position.set(-2.96,this.baseY,2.25),this.root.rotation.y=.16}setHovered(e){this.hovered=e}update(e){let t=+!!this.hovered;this.lift+=(t-this.lift)*Math.min(1,e*12),this.root.position.y=this.baseY+this.lift*.045,this.root.rotation.x=-this.lift*.04}};function Qf(e){let t=e>>>0;return()=>(t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0&65535)/65536)}var $f={a:{w:.58,s:[[[.78,.46],[.5,.36],[.2,.5],[.16,.78],[.36,.98],[.66,.92],[.8,.62]],[[.78,.4],[.76,.76],[.84,.98]]]},b:{w:.58,s:[[[.2,.02],[.18,.55],[.2,.98]],[[.2,.52],[.5,.38],[.8,.54],[.78,.84],[.5,.99],[.2,.92]]]},c:{w:.52,s:[[[.82,.48],[.56,.36],[.24,.48],[.16,.74],[.3,.96],[.64,.98],[.86,.86]]]},d:{w:.6,s:[[[.76,.48],[.48,.38],[.2,.52],[.16,.8],[.38,.98],[.68,.92],[.78,.68]],[[.8,.02],[.78,.56],[.82,.98]]]},e:{w:.56,s:[[[.2,.66],[.54,.64],[.82,.56],[.76,.4],[.48,.36],[.2,.52],[.18,.8],[.4,.98],[.76,.92]]]},f:{w:.44,s:[[[.8,.14],[.58,.02],[.38,.16],[.36,.58],[.38,.98]],[[.14,.46],[.48,.44],[.78,.44]]]},g:{w:.58,s:[[[.78,.46],[.48,.36],[.2,.52],[.2,.8],[.46,.96],[.76,.82]],[[.78,.42],[.76,.92],[.64,1.24],[.36,1.32],[.14,1.18]]]},h:{w:.58,s:[[[.2,.02],[.18,.55],[.2,.98]],[[.2,.62],[.42,.4],[.7,.44],[.8,.7],[.82,.98]]]},i:{w:.28,s:[[[.48,.42],[.48,.72],[.52,.98]],[[.46,.16],[.52,.2]]]},k:{w:.56,s:[[[.2,.02],[.18,.54],[.2,.98]],[[.78,.42],[.44,.62],[.22,.7]],[[.4,.64],[.64,.84],[.84,.98]]]},l:{w:.28,s:[[[.46,.02],[.46,.56],[.5,.96],[.64,.98]]]},m:{w:.82,s:[[[.12,.4],[.12,.72],[.14,.98]],[[.14,.56],[.3,.38],[.46,.52],[.48,.98]],[[.48,.56],[.66,.38],[.84,.52],[.88,.98]]]},n:{w:.58,s:[[[.18,.4],[.18,.72],[.2,.98]],[[.2,.58],[.44,.38],[.74,.48],[.8,.76],[.82,.98]]]},o:{w:.58,s:[[[.52,.38],[.22,.48],[.16,.74],[.32,.96],[.62,.96],[.84,.78],[.8,.48],[.52,.38]]]},p:{w:.58,s:[[[.2,.4],[.18,.88],[.2,1.32]],[[.2,.52],[.48,.38],[.78,.52],[.78,.82],[.5,.98],[.2,.9]]]},r:{w:.46,s:[[[.24,.4],[.24,.72],[.26,.98]],[[.24,.6],[.44,.4],[.72,.38],[.84,.46]]]},s:{w:.52,s:[[[.78,.46],[.54,.36],[.24,.44],[.24,.6],[.56,.68],[.8,.8],[.74,.96],[.44,1],[.18,.9]]]},t:{w:.44,s:[[[.46,.1],[.44,.58],[.48,.94],[.68,.98]],[[.18,.42],[.48,.4],[.78,.38]]]},u:{w:.58,s:[[[.2,.4],[.18,.76],[.36,.98],[.64,.94],[.78,.68]],[[.78,.4],[.78,.74],[.84,.98]]]},v:{w:.54,s:[[[.14,.4],[.32,.74],[.5,.98],[.68,.7],[.86,.4]]]},w:{w:.78,s:[[[.08,.4],[.22,.96],[.46,.56],[.68,.96],[.9,.4]]]},y:{w:.56,s:[[[.16,.4],[.34,.74],[.52,.94]],[[.84,.4],[.62,.84],[.4,1.18],[.22,1.32]]]},z:{w:.54,s:[[[.18,.42],[.52,.4],[.82,.42],[.5,.7],[.16,.96],[.52,.96],[.86,.94]]]},A:{w:.64,s:[[[.1,.98],[.32,.44],[.5,.04],[.7,.5],[.9,.98]],[[.22,.66],[.52,.64],[.8,.62]]]},B:{w:.6,s:[[[.16,.04],[.16,.52],[.18,.98]],[[.16,.06],[.62,.04],[.82,.24],[.64,.48],[.18,.5],[.72,.54],[.86,.76],[.68,.98],[.18,.98]]]},C:{w:.6,s:[[[.84,.18],[.58,.02],[.26,.16],[.14,.52],[.26,.88],[.58,.98],[.86,.84]]]},D:{w:.62,s:[[[.16,.04],[.16,.52],[.18,.98]],[[.16,.06],[.58,.08],[.84,.34],[.84,.68],[.58,.96],[.18,.98]]]},E:{w:.56,s:[[[.8,.06],[.46,.04],[.18,.06],[.18,.52],[.2,.96],[.54,.98],[.84,.94]],[[.18,.5],[.48,.48],[.72,.48]]]},F:{w:.54,s:[[[.8,.06],[.48,.04],[.18,.06],[.18,.54],[.2,.98]],[[.18,.5],[.46,.48],[.7,.48]]]},G:{w:.64,s:[[[.82,.18],[.54,.02],[.22,.18],[.14,.54],[.26,.9],[.6,.98],[.84,.82],[.84,.54],[.52,.54]]]},H:{w:.62,s:[[[.16,.04],[.16,.54],[.18,.98]],[[.82,.04],[.82,.52],[.84,.98]],[[.16,.52],[.5,.48],[.82,.48]]]},I:{w:.36,s:[[[.26,.06],[.5,.05],[.74,.06]],[[.5,.06],[.48,.54],[.5,.96]],[[.24,.98],[.5,.96],[.76,.96]]]},K:{w:.6,s:[[[.18,.04],[.18,.52],[.2,.98]],[[.82,.08],[.48,.34],[.2,.52],[.52,.74],[.86,.98]]]},L:{w:.54,s:[[[.2,.04],[.18,.56],[.2,.96],[.54,.98],[.86,.94]]]},M:{w:.74,s:[[[.1,.98],[.16,.06],[.5,.56],[.84,.06],[.9,.98]]]},N:{w:.62,s:[[[.16,.98],[.16,.06],[.52,.54],[.82,.96],[.84,.06]]]},O:{w:.64,s:[[[.52,.04],[.22,.18],[.14,.54],[.26,.88],[.56,.98],[.84,.82],[.88,.46],[.76,.14],[.52,.04]]]},P:{w:.58,s:[[[.18,.98],[.16,.48],[.18,.04],[.64,.06],[.84,.26],[.68,.5],[.18,.52]]]},R:{w:.6,s:[[[.18,.98],[.16,.48],[.18,.04],[.64,.06],[.82,.26],[.66,.5],[.18,.52]],[[.46,.52],[.68,.76],[.88,.98]]]},S:{w:.56,s:[[[.8,.18],[.54,.04],[.24,.14],[.2,.36],[.5,.5],[.8,.64],[.8,.86],[.5,.98],[.18,.88]]]},T:{w:.58,s:[[[.12,.08],[.5,.05],[.88,.06]],[[.5,.06],[.48,.54],[.5,.98]]]},U:{w:.62,s:[[[.18,.06],[.18,.68],[.36,.96],[.66,.96],[.82,.68],[.84,.06]]]},V:{w:.6,s:[[[.14,.06],[.32,.56],[.5,.98],[.68,.54],[.86,.06]]]},W:{w:.78,s:[[[.08,.06],[.28,.96],[.5,.48],[.72,.96],[.92,.06]]]},Y:{w:.58,s:[[[.14,.06],[.34,.34],[.5,.52],[.68,.3],[.86,.06]],[[.5,.52],[.48,.76],[.5,.98]]]},0:{w:.58,s:[[[.52,.04],[.22,.18],[.14,.54],[.26,.88],[.54,.98],[.82,.82],[.86,.46],[.74,.14],[.52,.04]]]},1:{w:.4,s:[[[.26,.24],[.5,.06],[.5,.54],[.52,.96]],[[.26,.98],[.52,.96],[.78,.96]]]},2:{w:.56,s:[[[.18,.24],[.42,.04],[.72,.1],[.82,.32],[.58,.6],[.18,.96],[.54,.96],[.88,.94]]]},3:{w:.56,s:[[[.2,.16],[.52,.04],[.78,.2],[.7,.44],[.42,.5],[.76,.58],[.82,.82],[.54,.98],[.18,.88]]]},4:{w:.58,s:[[[.68,.06],[.4,.38],[.14,.66],[.54,.66],[.88,.64]],[[.68,.06],[.66,.56],[.68,.98]]]},5:{w:.56,s:[[[.78,.06],[.48,.06],[.24,.08],[.2,.48],[.56,.42],[.82,.62],[.76,.88],[.46,.98],[.18,.88]]]},6:{w:.56,s:[[[.74,.1],[.42,.06],[.2,.34],[.18,.74],[.44,.98],[.76,.88],[.8,.62],[.54,.48],[.2,.6]]]},7:{w:.54,s:[[[.16,.08],[.52,.06],[.84,.08],[.62,.52],[.4,.98]]]},8:{w:.56,s:[[[.52,.48],[.24,.34],[.24,.14],[.5,.04],[.76,.16],[.74,.36],[.5,.48],[.2,.66],[.22,.88],[.52,.98],[.8,.86],[.78,.64],[.52,.48]]]},$:{w:.58,s:[[[.78,.22],[.5,.1],[.24,.22],[.26,.42],[.74,.56],[.76,.78],[.48,.9],[.2,.8]],[[.5,0],[.48,.52],[.5,1.04]]]},"?":{w:.52,s:[[[.2,.22],[.46,.04],[.76,.14],[.78,.36],[.5,.56],[.48,.72]],[[.48,.9],[.52,.96]]]},"!":{w:.28,s:[[[.5,.04],[.48,.42],[.48,.72]],[[.48,.9],[.52,.96]]]},"=":{w:.54,s:[[[.18,.46],[.5,.44],[.82,.44]],[[.18,.7],[.5,.68],[.82,.68]]]},"+":{w:.52,s:[[[.5,.28],[.48,.56],[.5,.84]],[[.2,.56],[.5,.54],[.8,.54]]]},_:{w:.58,s:[[[.08,.96],[.5,.95],[.92,.96]]]},",":{w:.26,s:[[[.54,.82],[.48,.98],[.38,1.12]]]},".":{w:.24,s:[[[.46,.88],[.54,.94]]]},":":{w:.26,s:[[[.48,.42],[.52,.48]],[[.48,.84],[.52,.9]]]},";":{w:.28,s:[[[.48,.42],[.52,.48]],[[.52,.82],[.46,.98],[.38,1.1]]]},"(":{w:.36,s:[[[.68,.06],[.38,.3],[.32,.56],[.4,.82],[.68,.98]]]},")":{w:.36,s:[[[.32,.06],[.62,.3],[.68,.56],[.6,.82],[.32,.98]]]},'"':{w:.36,s:[[[.3,.04],[.28,.28]],[[.66,.04],[.62,.28]]]},"/":{w:.44,s:[[[.84,.06],[.5,.52],[.16,.98]]]}};function ep(e,t,n,r,i){let a=i*i,o=a*i;return .5*(2*t+(-e+n)*i+(2*e-5*t+4*n-r)*a+(-e+3*t-3*n+r)*o)}function tp(){let e=document.createElement(`canvas`);e.width=720,e.height=860;let t=e.getContext(`2d`),n=Qf(19842209),r=t.createLinearGradient(0,0,720,860);r.addColorStop(0,`#f5efde`),r.addColorStop(.55,`#eee6d3`),r.addColorStop(1,`#e3d9c3`),t.fillStyle=r,t.fillRect(0,0,720,860);for(let e=0;e<6500;e++){let e=n()*720,r=n()*860;t.fillStyle=n()>.5?`rgba(88, 70, 44, 0.032)`:`rgba(255, 255, 255, 0.045)`,t.fillRect(e,r,2,2)}t.fillStyle=`rgba(42, 34, 26, 0.16)`;for(let e=22;e<704;e+=26)t.beginPath(),t.arc(e,0,5.5,0,Math.PI),t.fill();t.strokeStyle=`rgba(78, 136, 198, 0.30)`,t.lineWidth=1.6;for(let e=114;e<836;e+=50)t.beginPath(),t.moveTo(0,e),t.lineTo(720,e),t.stroke();t.strokeStyle=`rgba(210, 88, 92, 0.35)`,t.lineWidth=2,t.beginPath(),t.moveTo(86,0),t.lineTo(86,860),t.stroke();let i=t.createLinearGradient(0,421.4,0,455.8);i.addColorStop(0,`rgba(60, 48, 32, 0.0)`),i.addColorStop(.5,`rgba(60, 48, 32, 0.075)`),i.addColorStop(1,`rgba(60, 48, 32, 0.0)`),t.fillStyle=i,t.fillRect(0,421.4,720,34.4),t.beginPath(),t.moveTo(642,860),t.lineTo(720,782),t.lineTo(720,860),t.closePath(),t.fillStyle=`rgba(90, 74, 52, 0.14)`,t.fill();let a=[24,58,146],o=[194,42,38],s=(e,r,i)=>{if(e.length<2)return;t.save(),t.lineCap=`round`,t.lineJoin=`round`;let a=[];for(let t=0;t<e.length-1;t++){let n=e[Math.max(0,t-1)],r=e[t],i=e[t+1],o=e[Math.min(e.length-1,t+2)];for(let e=0;e<8;e++){let t=e/8;a.push([ep(n[0],r[0],i[0],o[0],t),ep(n[1],r[1],i[1],o[1],t)])}}a.push(e[e.length-1]),t.fillStyle=`rgba(${r[0]},${r[1]},${r[2]},0.82)`,t.beginPath(),t.arc(a[0][0],a[0][1],i*.56,0,Math.PI*2),t.fill();for(let e=1;e<a.length;e++){let[o,s]=a[e-1],[c,l]=a[e],u=i*(l-s>0?1.12:.88)*(.92+n()*.16),d=.74+n()*.18;t.strokeStyle=`rgba(${r[0]},${r[1]},${r[2]},${d.toFixed(2)})`,t.lineWidth=u,t.beginPath(),t.moveTo(o,s),t.lineTo(c,l),t.stroke()}t.restore()},c=(e,t,r,i,o=a,c=3.2,l=-.012)=>{let u=t,d=r;for(let t=0;t<e.length;t++){let r=e[t];if(r===` `){u+=i*(.4+(n()-.5)*.12),d+=i*l*.4;continue}let a=$f[r]??$f[r.toUpperCase()],f=(a?.w??.55)*i,p=i*(.88+n()*.24),m=f*(.88+n()*.22),h=-.08+(n()-.5)*.22,g=(n()-.5)*i*.15;if(a)for(let e of a.s){let t=e.map(([e,t])=>{let r=(e-.5)*m+(n()-.5)*1.4,i=(t-1)*p+(n()-.5)*1.4,a=r-i*.08,o=a*Math.cos(h)-i*Math.sin(h),s=a*Math.sin(h)+i*Math.cos(h);return[u+m*.5+o,d+g+s]});s(t,o,c)}u+=m+i*(.1+n()*.09),d+=(m+i*.12)*l}};c(`BASIC CHEAT SHEET`,98,94,37,a,3.9,-.014),s([[98,105],[260,101],[415,97],[534,94]],a,3.2),s([[112,112],[290,108],[480,104]],a,2),np(568,38,80,a,o,s),c(`make it echo:`,100,162,26,a,2.8,-.01),c(`10 INPUT A$`,106,214,34,a,3.6,-.01),c(`(words!)`,378,210,22,a,2.4,.015),c(`20`,106,266,34,a,3.6,-.01),c(`echo`,176,266,31,a,2.9,-.008),s([[170,262],[192,240],[210,266],[234,240],[252,266],[274,244],[284,260]],o,3.6),s([[168,253],[228,250],[286,252]],o,2.8),c(`PRINT ???`,302,264,34,a,3.6,-.015),c(`30 GOTO __`,106,318,34,a,3.6,-.006),s([[356,308],[488,326],[596,286],[600,212],[552,174],[496,178]],a,3.3),s([[516,162],[492,178],[516,194]],a,3.3),c(`loop!`,526,258,22,o,2.6,.07),c(`then type  RUN`,108,372,29,a,3.2,-.01),s([[314,380],[362,379],[412,377]],a,2.8),s([[96,424],[116,394],[350,390],[588,398],[608,426],[590,456],[344,460],[110,456],[94,428],[114,398]],o,3.4),c(`stuck?? press  ESC !!`,118,439,31,o,3.6,-.005);let l=[];for(let e=98;e<=638;e+=26)l.push([e,502+Math.sin(e*.075)*6]);return s(l,a,2.3),c(`LIST = see code`,102,548,26,a,3,-.006),c(`NEW  = erase all`,102,590,26,a,3,-.004),c(`CMD+C/V = copy/paste list!`,102,634,24,a,2.8,-.006),c(`GAMES ON DISK!!`,102,692,26,o,3.2,-.012),s([[102,700],[238,696],[352,692]],o,2.2),c(`LOAD "$",8`,108,738,28,a,3.3,-.006),c(`then LIST`,326,736,21,a,2.4,.01),c(`LOAD "DODGE",8`,108,782,28,a,3.3,-.006),c(`SAVE "MINE",8`,108,826,28,a,3.3,-.004),ip(42,558,a,o,s),rp(586,744,26,o,s),rp(636,784,16,a,s),e}function np(e,t,n,r,i,a){a([[e,t],[e+n,t-2],[e+n+2,t+n*.8],[e-2,t+n*.82],[e,t]],r,2.8),a([[e+10,t+11],[e+n-10,t+10],[e+n-9,t+n*.56],[e+10,t+n*.58],[e+10,t+11]],r,2.1),a([[e+25,t+23],[e+26,t+27]],r,3.2),a([[e+n-25,t+23],[e+n-24,t+27]],r,3.2),a([[e+24,t+36],[e+n*.5,t+43],[e+n-24,t+35]],r,2.4),a([[e+n-17,t+n*.69],[e+n-12,t+n*.69]],i,4.4)}function rp(e,t,n,r,i){i([0,2,4,1,3,0].map(r=>{let i=-Math.PI/2+r*Math.PI*2/5;return[e+Math.cos(i)*n,t+Math.sin(i)*n]}),r,2.6)}function ip(e,t,n,r,i){i([[e,t-34],[e+12,t-10],[e+12,t+20],[e-12,t+20],[e-12,t-10],[e,t-34]],n,2.4),i([[e-12,t+6],[e-22,t+24],[e-12,t+20]],n,2.2),i([[e+12,t+6],[e+22,t+24],[e+12,t+20]],n,2.2),i([[e-4,t-4],[e+4,t-4],[e+4,t+4],[e-4,t+4],[e-4,t-4]],n,2),i([[e-7,t+22],[e-2,t+38],[e+2,t+28],[e+6,t+40],[e+8,t+22]],r,2.5)}var ap=[{name:`blue`,hex:1987512},{name:`red`,hex:13183526},{name:`green`,hex:2526020},{name:`black`,hex:1776153}],op=class{root=new En;hitMesh;sliders=[];sliderAnim=[1,0,0,0];nibMat;nibMesh;activeIndex=0;hovered=!1;hoverLift=0;baseY=.056;constructor(){let e=new En;this.root.add(e);let t=new X({color:3898306,roughness:.22,metalness:.05}),n=new X({color:15921128,roughness:.24,metalness:.04}),r=new X({color:1512982,roughness:.38,metalness:.1}),i=new X({color:13942914,roughness:.25,metalness:.85}),a=.055,o=new Oo([new U(.011,-.74),new U(.022,-.72),new U(.036,-.67),new U(.046,-.58),new U(a*.94,-.42),new U(a*1,.06)],28);o.rotateZ(-Math.PI/2);let s=new J(o,t);s.castShadow=!0,s.receiveShadow=!0,e.add(s),this.nibMat=new X({color:ap[0].hex,roughness:.35,metalness:.45});let c=new J(new la(.004,.01,.042,10),i);c.rotation.z=Math.PI/2;let l=new J(new Mo(.0055,8,8),this.nibMat);l.position.x=-.022,this.nibMesh=new En,this.nibMesh.add(c,l),this.nibMesh.position.x=-.755,e.add(this.nibMesh);let u=new la(a*1.005,a*1.005,.024,24);u.rotateZ(Math.PI/2);let d=new J(u,r);d.position.x=.072,e.add(d);let f=new Oo([new U(a*1,.084),new U(a*.98,.42),new U(a*.88,.62),new U(a*.62,.665),new U(.018,.675)],28);f.rotateZ(-Math.PI/2);let p=new J(f,n);p.castShadow=!0,p.receiveShadow=!0,e.add(p);let m=new la(.013,.017,.036,12);m.rotateZ(Math.PI/2);let h=new J(m,n);h.position.x=.688,e.add(h);let g=new J(new Mo(.029,16,12),n);g.position.x=.722,g.castShadow=!0,e.add(g);let _=new Ba;_.moveTo(.62,a*.78),_.quadraticCurveTo(.42,.113,.14,.097),_.lineTo(.11,.07),_.lineTo(.17,.07),_.quadraticCurveTo(.4,.08,.54,a*.88),_.closePath();let v=new To(_,{depth:.032,bevelEnabled:!0,bevelSize:.003,bevelThickness:.003,bevelSegments:2});v.translate(0,0,-.016);let y=new J(v,n);y.rotation.x=Math.PI*.58,y.castShadow=!0,e.add(y);let b=[.55,-.55,Math.PI-.55,Math.PI+.55];for(let t=0;t<ap.length;t++){let n=new En;n.rotation.x=b[t],e.add(n);let r=new En,i=new X({color:ap[t].hex,roughness:.28,metalness:.05}),o=new J(new sa(.017,.14,6,12),i);o.rotation.z=Math.PI/2,o.position.set(0,a*.9,0),o.castShadow=!0,r.add(o);let s=new J(new Y(.034,.028,.026),i);s.position.set(.068,a*.96,0),r.add(s),n.add(r),this.sliders.push(r)}let x=new Y(1.64,.24,.28);this.hitMesh=new J(x,new Gr({visible:!1})),this.hitMesh.userData.hit={kind:`pen`},e.add(this.hitMesh),this.root.position.set(-3.08,this.baseY,.42),this.root.rotation.y=.36}clickNextColor(){return this.activeIndex=(this.activeIndex+1)%ap.length,this.nibMat.color.setHex(ap[this.activeIndex].hex),ap[this.activeIndex].name}setHovered(e){this.hovered=e}update(e){let t=+!!this.hovered;this.hoverLift+=(t-this.hoverLift)*Math.min(1,e*14),this.root.position.y=this.baseY+this.hoverLift*.028;let n=0;for(let t=0;t<this.sliders.length;t++){let r=+(t===this.activeIndex);this.sliderAnim[t]+=(r-this.sliderAnim[t])*Math.min(1,e*24),this.sliders[t].position.x=.56-this.sliderAnim[t]*.105,t===this.activeIndex&&(n=this.sliderAnim[t])}this.nibMesh.position.x=-.735-n*.028}};function sp(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function cp(e){let t=new Map,n=new Map,r=e.clone();return lp(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function lp(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)lp(e.children[r],t.children[r],n)}var up=class extends Cs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new _p(e)}),this.register(function(e){return new vp(e)}),this.register(function(e){return new yp(e)}),this.register(function(e){return new Op(e)}),this.register(function(e){return new kp(e)}),this.register(function(e){return new Ap(e)}),this.register(function(e){return new xp(e)}),this.register(function(e){return new Sp(e)}),this.register(function(e){return new Cp(e)}),this.register(function(e){return new wp(e)}),this.register(function(e){return new gp(e)}),this.register(function(e){return new Tp(e)}),this.register(function(e){return new bp(e)}),this.register(function(e){return new Dp(e)}),this.register(function(e){return new Ep(e)}),this.register(function(e){return new mp(e)}),this.register(function(e){return new jp(e,pp.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new jp(e,pp.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new Mp(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=Zs.extractUrlBase(e);a=Zs.resolveURL(t,this.path)}else a=Zs.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new Es(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===Np){try{a[pp.KHR_BINARY_GLTF]=new Ip(e)}catch(e){r&&r(e);return}i=JSON.parse(a[pp.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new cm(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case pp.KHR_MATERIALS_UNLIT:a[t]=new hp;break;case pp.KHR_DRACO_MESH_COMPRESSION:a[t]=new Lp(i,this.dracoLoader);break;case pp.KHR_TEXTURE_TRANSFORM:a[t]=new Rp;break;case pp.KHR_MESH_QUANTIZATION:a[t]=new zp;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function dp(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function fp(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var pp={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},mp=class{constructor(e){this.parser=e,this.name=pp.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new q(16777215);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],ze);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new Xs(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new qs(s),o.distance=c;break;case`spot`:o=new Gs(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),em(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},hp=class{constructor(){this.name=pp.KHR_MATERIALS_UNLIT}getMaterialType(){return Gr}extendParams(e,t,n){let r=[];e.color=new q(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],ze),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,Re))}return Promise.all(r)}},gp=class{constructor(e){this.parser=e,this.name=pp.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=fp(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},_p=class{constructor(e){this.parser=e,this.name=pp.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return fp(this.parser,e,this.name)===null?null:Go}extendMaterialParams(e,t){let n=fp(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new U(e,e)}return Promise.all(r)}},vp=class{constructor(e){this.parser=e,this.name=pp.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return fp(this.parser,e,this.name)===null?null:Go}extendMaterialParams(e,t){let n=fp(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},yp=class{constructor(e){this.parser=e,this.name=pp.KHR_MATERIALS_DISPERSION}getMaterialType(e){return fp(this.parser,e,this.name)===null?null:Go}extendMaterialParams(e,t){let n=fp(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},bp=class{constructor(e){this.parser=e,this.name=pp.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return fp(this.parser,e,this.name)===null?null:Go}extendMaterialParams(e,t){let n=fp(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},xp=class{constructor(e){this.parser=e,this.name=pp.KHR_MATERIALS_SHEEN}getMaterialType(e){return fp(this.parser,e,this.name)===null?null:Go}extendMaterialParams(e,t){let n=fp(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new q(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],ze)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,Re)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},Sp=class{constructor(e){this.parser=e,this.name=pp.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return fp(this.parser,e,this.name)===null?null:Go}extendMaterialParams(e,t){let n=fp(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},Cp=class{constructor(e){this.parser=e,this.name=pp.KHR_MATERIALS_VOLUME}getMaterialType(e){return fp(this.parser,e,this.name)===null?null:Go}extendMaterialParams(e,t){let n=fp(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new q().setRGB(i[0],i[1],i[2],ze),Promise.all(r)}},wp=class{constructor(e){this.parser=e,this.name=pp.KHR_MATERIALS_IOR}getMaterialType(e){return fp(this.parser,e,this.name)===null?null:Go}extendMaterialParams(e,t){let n=fp(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Tp=class{constructor(e){this.parser=e,this.name=pp.KHR_MATERIALS_SPECULAR}getMaterialType(e){return fp(this.parser,e,this.name)===null?null:Go}extendMaterialParams(e,t){let n=fp(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new q().setRGB(i[0],i[1],i[2],ze),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,Re)),Promise.all(r)}},Ep=class{constructor(e){this.parser=e,this.name=pp.EXT_MATERIALS_BUMP}getMaterialType(e){return fp(this.parser,e,this.name)===null?null:Go}extendMaterialParams(e,t){let n=fp(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},Dp=class{constructor(e){this.parser=e,this.name=pp.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return fp(this.parser,e,this.name)===null?null:Go}extendMaterialParams(e,t){let n=fp(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},Op=class{constructor(e){this.parser=e,this.name=pp.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},kp=class{constructor(e){this.parser=e,this.name=pp.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Ap=class{constructor(e){this.parser=e,this.name=pp.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},jp=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},Mp=class{constructor(e){this.name=pp.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==Up.TRIANGLES&&e.mode!==Up.TRIANGLE_STRIP&&e.mode!==Up.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new K,n=new W,a=new kt,s=new W(1,1,1),c=new Oi(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new bi(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new kr,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new bi(t.array,t.itemSize,t.normalized))}Tn.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},Np=`glTF`,Pp=12,Fp={JSON:1313821514,BIN:5130562},Ip=class{constructor(e){this.name=pp.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Pp),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Np)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-Pp,i=new DataView(e,Pp),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===Fp.JSON){let r=new Uint8Array(e,Pp+a,t);this.content=n.decode(r)}else if(r===Fp.BIN){let n=Pp+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},Lp=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=pp.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=Jp[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=Jp[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=Wp[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,ze,n)})})}},Rp=class{constructor(){this.name=pp.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},zp=class{constructor(){this.name=pp.KHR_MESH_QUANTIZATION}},Bp=class extends $o{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},Vp=new kt,Hp=class extends Bp{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return Vp.fromArray(i).normalize().toArray(i),i}},Up={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Wp={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Gp={9728:i,9729:s,9984:a,9985:c,9986:o,9987:l},Kp={33071:n,33648:r,10497:t},qp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Jp={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},Yp={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},Xp={CUBICSPLINE:void 0,LINEAR:I,STEP:Ne},Zp={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function Qp(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new X({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function $p(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function em(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function tm(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function nm(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function rm(e){let t,n=e.extensions&&e.extensions[pp.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+im(n.attributes):e.indices+`:`+im(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+im(e.targets[n]);return t}function im(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function am(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function om(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var sm=new K,cm=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new dp,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new ks(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new $s(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Es(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return $p(i,a,r),em(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[pp.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(Zs.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=qp[r.type],t=Wp[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new mr(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=qp[r.type],o=Wp[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new Ar(f,u/s),t.cache.add(n,c)),p=new Nr(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new mr(f,a,d);if(r.sparse!==void 0){let t=qp.SCALAR,n=Wp[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new mr(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=Gp[n.magFilter]||1006,t.minFilter=Gp[n.minFilter]||1008,t.wrapS=Kp[n.wrapS]||1e3,t.wrapT=Kp[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t),s});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new Kt(e);t.needsUpdate=!0,n(t)}),t.load(Zs.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),em(e,a),e.userData.mimeType=a.mimeType||om(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[pp.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[pp.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[pp.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Yi,zr.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Fi,zr.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return X}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[pp.KHR_MATERIALS_UNLIT]){let e=r[pp.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new q(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],ze),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,Re)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||Zp.OPAQUE;if(l===Zp.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===Zp.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==Gr&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new U(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==Gr&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==Gr){let e=i.emissiveFactor;o.emissive=new q().setRGB(e[0],e[1],e[2],ze)}return i.emissiveTexture!==void 0&&a!==Gr&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,Re)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),em(n,i),t.associations.set(n,{materials:e}),i.extensions&&$p(r,n,i),n})}createUniqueName(e){let t=hc.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[pp.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return um(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=rm(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[pp.KHR_DRACO_MESH_COMPRESSION]?i(o):um(new kr,o,t),o.mode===Up.TRIANGLE_STRIP?e=e.then(e=>sp(e,1)):o.mode===Up.TRIANGLE_FAN&&(e=e.then(e=>sp(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?Qp(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===Up.TRIANGLES||u.mode===Up.TRIANGLE_STRIP||u.mode===Up.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new mi(l,f):new J(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===Up.LINES)d=new qi(l,f);else if(u.mode===Up.LINE_STRIP)d=new Ui(l,f);else if(u.mode===Up.LINE_LOOP)d=new Ji(l,f);else if(u.mode===Up.POINTS)d=new ea(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&nm(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),em(d,i),u.extensions&&$p(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&$p(r,c[0],i),c[0];let l=new En;i.extensions&&$p(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new Us(Ot.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new Js(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),em(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new K;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new yi(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new _s(i,void 0,l);return em(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,sm)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new W().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new hi:t.length>1?new En:t.length===1?t[0]:new Tn,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),em(o,i),i.extensions&&$p(n,o,i),i.matrix!==void 0){let e=new K;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new En;n.name&&(i.name=r.createUniqueName(n.name)),em(i,n),n.extensions&&$p(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(cp(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof zr||e instanceof Kt)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];function c(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}Yp[i.path]===Yp.weights?(c(e),e.isGroup&&e.children.forEach(c)):s.push(o);let l;switch(Yp[i.path]){case Yp.weights:l=fs;break;case Yp.rotation:l=ms;break;case Yp.translation:case Yp.scale:l=gs;break;default:switch(n.itemSize){case 1:l=fs;break;default:l=gs}}let u=r.interpolation===void 0?I:Xp[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new l(s[e]+`.`+Yp[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=am(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof ms?Hp:Bp)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function lm(e,t,n){let r=t.attributes,i=new Xn;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new W(t[0],t[1],t[2]),new W(a[0],a[1],a[2])),e.normalized){let t=am(Wp[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new W,t=new W;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=am(Wp[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new xr;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function um(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=Jp[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return It.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${It.workingColorSpace}" not supported.`),em(e,t),lm(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:tm(e,t.targets,n)})}var dm=class{root=new En;interactiveMeshes=[];spotLight;wallGlow;bulbMat=null;innerShadeMat=null;switchRocker=null;lit=!0;lightAnim=1;constructor(e){this.spotLight=new Gs(16768944,28,18,Math.PI*.34,.72,1.4),this.spotLight.position.set(1.75,3.25,.25),this.spotLight.castShadow=!0,this.spotLight.shadow.mapSize.set(2048,2048),this.spotLight.shadow.camera.near=.45,this.spotLight.shadow.camera.far=14,this.spotLight.shadow.bias=-4e-4,this.spotLight.shadow.normalBias=.025,this.spotLight.shadow.radius=4,this.root.add(this.spotLight);let t=new Tn;t.position.set(3.2,.2,1),this.root.add(t),this.spotLight.target=t,this.wallGlow=new qs(16763784,4.4,12.5,1.55),this.wallGlow.position.set(.55,3.65,-.55),this.root.add(this.wallGlow),this.root.position.set(-7.62,-1.46,.35),this.root.rotation.set(0,-.06,-.32),this.root.scale.setScalar(1.34),new up().load(`./lamp.glb`,t=>{let n=t.scene;this.root.add(n);let r=null,i=null,a=null;if(n.traverse(e=>{e.name===`light_origin`&&(r=e),e.name===`light_target`&&(i=e),e.name===`switch_rocker`&&(this.switchRocker=e),e.name===`shade_outer`&&(a=e),e instanceof J&&(e.castShadow=!(e.name===`bulb`||e.name.startsWith(`shade_`)||e.name.startsWith(`cord_`)),e.receiveShadow=!0,e.userData.hit={kind:`lamp`},this.interactiveMeshes.push(e),e.name===`bulb`&&e.material instanceof X&&(this.bulbMat=e.material),e.name===`shade_inner`&&e.material instanceof X&&(this.innerShadeMat=e.material))}),a){let e=fm();a.add(e),this.interactiveMeshes.push(e)}if(r&&i){let e=r,t=i;e.add(this.spotLight),this.spotLight.position.set(0,0,0),this.spotLight.target=t}e?.()},void 0,e=>{console.warn(`Failed to load desk lamp model:`,e)})}toggle(){return this.lit=!this.lit,this.lit}update(e){let t=+!!this.lit;this.lightAnim+=(t-this.lightAnim)*Math.min(1,e*16),this.spotLight.intensity=this.lightAnim*28,this.wallGlow.intensity=this.lightAnim*4.4,this.bulbMat&&(this.bulbMat.emissiveIntensity=this.lightAnim*3.6),this.innerShadeMat&&(this.innerShadeMat.emissiveIntensity=this.lightAnim*.78),this.switchRocker&&(this.switchRocker.rotation.x=this.lit?-.28:.28)}};function fm(){let e=new ko(1,1,22,22),t=e.attributes.position,n=Math.hypot(.255,.3949999999999999),r=.43,i=250/350*r,a=n*.55,o=.03,s=Math.cos(o),c=Math.sin(o);for(let e=0;e<t.count;e++){let o=t.getX(e),l=t.getY(e),u=o*i*s-l*r*c,d=(a-(o*i*c+l*r*s))/n,f=.355+.255*d,p=-.545+-.3949999999999999*d,m=.94+u/Math.max(.15,f),h=Math.min(.5-Math.abs(o),.5-Math.abs(l)),g=.002+Math.min(1,h/.045)*.0065,_=Math.max(0,o-.14)*Math.max(0,l-.14)*.09,v=f+g+_;t.setXYZ(e,Math.sin(m)*v,p,Math.cos(m)*v)}e.computeVertexNormals();let l=document.createElement(`canvas`);l.width=512,l.height=716;let u=document.createElement(`canvas`);u.width=512,u.height=716;let d=new ra(l);d.colorSpace=Re,d.anisotropy=8;let f=new ra(u);f.anisotropy=4;let p=new Image;p.crossOrigin=`anonymous`,p.onload=()=>{pm(l,u,p),d.needsUpdate=!0,f.needsUpdate=!0},p.src=`./gpk-sticker.jpg`;let m=new J(e,new Go({map:d,bumpMap:f,bumpScale:.012,roughness:.34,metalness:.02,clearcoat:.38,clearcoatRoughness:.24,transparent:!0,alphaTest:.02,polygonOffset:!0,polygonOffsetFactor:-2,side:2}));return m.receiveShadow=!0,m.userData.hit={kind:`lamp`},m}function pm(e,t,n){let r=e.width,i=e.height,a=e.getContext(`2d`),o=t.getContext(`2d`),s=r-32,c=i-32,l=(e,t=0)=>{e.beginPath(),e.moveTo(r*.62-t,0),e.lineTo(r,0),e.lineTo(r,i*.3+t),e.lineTo(r*.9-t*.8,i*.27+t*.5),e.lineTo(r*.85-t,i*.21+t*.5),e.lineTo(r*.78-t,i*.22+t*.6),e.lineTo(r*.74-t,i*.14+t*.5),e.lineTo(r*.68-t,i*.1+t*.5),e.lineTo(r*.65-t,i*.04+t*.3),e.closePath(),e.moveTo(0,i*.73-t),e.lineTo(34+t,i*.75-t*.4),e.lineTo(27+t,i*.79),e.lineTo(38+t,i*.83+t*.3),e.lineTo(24+t,i*.86+t*.5),e.lineTo(0,i*.87+t),e.closePath()};a.clearRect(0,0,r,i),a.save(),a.shadowColor=`rgba(18, 4, 0, 0.55)`,a.shadowBlur=12,a.shadowOffsetX=3,a.shadowOffsetY=5,a.fillStyle=`#e8e2d4`,a.beginPath(),a.roundRect(16,16,s,c,14),a.fill(),a.restore(),a.save(),a.beginPath(),a.roundRect(16,16,s,c,14),a.clip(),a.fillStyle=`#f2ede2`,a.fillRect(16,16,s,c),a.drawImage(n,20,20,s-8,c-8),a.fillStyle=`rgba(245, 224, 185, 0.10)`,a.fillRect(16,16,s,c),a.lineWidth=7,a.strokeStyle=`rgba(255, 252, 245, 0.55)`,a.beginPath(),a.roundRect(19,19,s-6,c-6,12),a.stroke(),a.lineWidth=4,a.strokeStyle=`rgba(65, 52, 42, 0.32)`,a.beginPath(),a.roundRect(17,17,s-2,c-2,14),a.stroke(),a.save(),l(a,11),a.fillStyle=`#ece6d8`,a.fill(),a.strokeStyle=`rgba(120, 105, 88, 0.35)`,a.lineWidth=3,a.stroke(),a.restore(),a.strokeStyle=`rgba(255, 250, 240, 0.32)`,a.lineWidth=3,a.beginPath(),a.moveTo(r*.52,16),a.lineTo(r-16,i*.42),a.stroke(),a.restore(),a.save(),a.globalCompositeOperation=`destination-out`,l(a,0),a.fillStyle=`#000`,a.fill(),a.restore(),o.fillStyle=`#000000`,o.fillRect(0,0,r,i),o.save(),o.shadowColor=`#ffffff`,o.shadowBlur=10,o.fillStyle=`#ffffff`,o.beginPath(),o.roundRect(21,21,s-10,c-10,10),o.fill(),o.restore(),o.save(),l(o,11),o.fillStyle=`#999999`,o.fill(),o.restore(),o.save(),l(o,0),o.fillStyle=`#000000`,o.fill(),o.restore()}var mm=class{root=new En;hitMesh;hourHand=new En;minuteHand=new En;secondHand=new En;tickSoundOn=!0;lastSecond=-1;onTickCallback;constructor(e){this.onTickCallback=e;let t=.92,n=.17,r=new En;this.root.add(r);let i=new X({color:1118482,roughness:.16,metalness:.12}),a=new X({color:2500138,roughness:.45,metalness:.25}),o=new X({color:14823990,roughness:.32,metalness:.15}),s=new la(t,t*.96,n,40);s.rotateX(Math.PI/2);let c=new J(s,i);c.position.z=n*.5,c.castShadow=!0,c.receiveShadow=!0,r.add(c);let l=new J(new No(.89,.055,16,48),i);l.position.z=n,l.castShadow=!0,r.add(l);let u=new X({map:hm(),roughness:.62,metalness:0}),d=new J(new ca(.87,44),u);d.position.z=.17400000000000002,d.receiveShadow=!0,r.add(d);let f=new J(new Y(.054,.46,.012),a);f.position.y=.2,this.hourHand.add(f),this.hourHand.position.z=.186,r.add(this.hourHand);let p=new J(new Y(.044,.66,.012),a);p.position.y=.3,this.minuteHand.add(p),this.minuteHand.position.z=.2,r.add(this.minuteHand);let m=new J(new Y(.016,.78,.008),o);m.position.y=.25,this.secondHand.add(m),this.secondHand.position.z=.212,r.add(this.secondHand);let h=new J(new la(.055,.058,.032,16),o);h.rotation.x=Math.PI/2,h.position.z=.214,r.add(h);let g=new Go({color:16777215,roughness:.08,metalness:0,transparent:!0,opacity:.14,clearcoat:1,clearcoatRoughness:.08}),_=new J(new ca(.878,40),g);_.position.z=.224,_.userData.hit={kind:`clock`},r.add(_),this.hitMesh=_;let v=new J(new ko(t*2.55,t*2.55),new Gr({map:gm(),transparent:!0,depthWrite:!1,opacity:.55}));v.position.set(.08,-.1,.006),r.add(v),this.root.scale.setScalar(1.15),this.root.position.set(3.22,4.18,-3.44),this.syncTime(!1)}toggleTickSound(){return this.tickSoundOn=!this.tickSoundOn,this.tickSoundOn}update(){this.syncTime(!0)}syncTime(e){let t=new Date,n=t.getSeconds(),r=t.getMilliseconds(),i=t.getMinutes()+n/60,a=t.getHours()%12+i/60;n!==this.lastSecond&&(e&&this.lastSecond>=0&&this.tickSoundOn&&this.onTickCallback?.(n),this.lastSecond=n);let o=r<95?Math.sin(r/95*Math.PI)*.022:0;this.secondHand.rotation.z=-(n/60)*Math.PI*2-o,this.minuteHand.rotation.z=-(i/60)*Math.PI*2,this.hourHand.rotation.z=-(a/12)*Math.PI*2}};function hm(){let e=240.64,t=document.createElement(`canvas`);t.width=512,t.height=512;let n=t.getContext(`2d`);n.fillStyle=`#faf8f0`,n.fillRect(0,0,512,512),n.save(),n.beginPath(),n.arc(256,256,e*.9,0,Math.PI*2),n.clip(),n.fillStyle=`#a48ee4`,n.fillRect(0,0,512,284),n.strokeStyle=`rgba(255, 255, 255, 0.82)`,n.lineWidth=2.6;for(let e=4;e<512;e+=28)n.beginPath(),n.moveTo(e,0),n.lineTo(e,284),n.stroke();for(let e=284;e>=0;e-=28)n.beginPath(),n.moveTo(0,e),n.lineTo(512,e),n.stroke();n.restore(),n.strokeStyle=`#977fd9`,n.lineWidth=4,n.beginPath(),n.arc(256,256,e*.9,0,Math.PI*2),n.stroke(),n.fillStyle=`#977fd9`,n.fillRect(246,434.0736,6,e*.2),n.fillRect(260,434.0736,6,e*.2);let r=(e,t)=>{n.save(),n.translate(e,t),n.fillStyle=`#e03e32`,n.beginPath(),n.moveTo(-22,6),n.quadraticCurveTo(-10,-8,0,-4),n.quadraticCurveTo(10,-8,22,6),n.quadraticCurveTo(8,2,0,8),n.quadraticCurveTo(-8,2,-22,6),n.fill(),n.restore()};r(256,256-e*.89),r(256-e*.88,256),r(467.7632,256),n.save(),n.translate(256,272);let i=e=>{n.beginPath(),n.moveTo(0,-68*e),n.lineTo(-10*e,-44*e),n.lineTo(-22*e,-66*e),n.lineTo(-26*e,-34*e),n.quadraticCurveTo(-82*e,-54*e,-148*e,-6*e),n.quadraticCurveTo(-162*e,34*e,-172*e,88*e),n.quadraticCurveTo(-110*e,48*e,-56*e,64*e),n.quadraticCurveTo(-24*e,56*e,0,82*e),n.quadraticCurveTo(24*e,56*e,56*e,64*e),n.quadraticCurveTo(110*e,48*e,172*e,88*e),n.quadraticCurveTo(162*e,34*e,148*e,-6*e),n.quadraticCurveTo(82*e,-54*e,26*e,-34*e),n.lineTo(22*e,-66*e),n.lineTo(10*e,-44*e),n.closePath()};i(1.04),n.fillStyle=`#faf8f0`,n.fill(),i(1),n.fillStyle=`#2d2926`,n.fill(),n.fillStyle=`#f5e7d2`,n.beginPath(),n.arc(0,-14,11,.1,Math.PI-.1),n.fill(),n.fillStyle=`#ffffff`,n.fillRect(-7,-23,5,3),n.fillRect(2,-23,5,3),n.restore();let a=new ra(t);return a.colorSpace=Re,a.anisotropy=8,a}function gm(){let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,30.72,64,64,64);return n.addColorStop(0,`rgba(0, 0, 0, 0.92)`),n.addColorStop(.62,`rgba(0, 0, 0, 0.45)`),n.addColorStop(1,`rgba(0, 0, 0, 0)`),t.fillStyle=n,t.fillRect(0,0,128,128),new ra(e)}function _m(){let e=new En,t=[{canvas:xm(),w:1.55,h:2.05,x:-5.15,y:.008,z:2.35,rotY:.32,curl:.05},{canvas:Sm(),w:2.05,h:1.52,x:-5.95,y:.015,z:1.65,rotY:-.24,curl:.07},{canvas:Cm(),w:1.48,h:1.92,x:-5.55,y:.022,z:2.85,rotY:-.58,curl:.09},{canvas:wm(),w:1.38,h:1.72,x:-6.45,y:.012,z:2.45,rotY:.14,curl:.06}];for(let n of t){let t=new ra(n.canvas);t.colorSpace=Re,t.anisotropy=8;let r=new ko(n.w,n.h,12,12);r.rotateX(-Math.PI/2);let i=r.attributes.position;for(let e=0;e<i.count;e++){let t=i.getX(e),r=i.getZ(e),a=t/(n.w*.5),o=r/(n.h*.5),s=Math.max(0,a+o-1.05),c=s*s*n.curl+Math.sin(a*2.4)*.004;i.setY(e,c)}r.computeVertexNormals();let a=new J(r,new X({map:t,roughness:.91,metalness:0,side:2}));a.position.set(n.x,n.y,n.z),a.rotation.y=n.rotY,a.castShadow=!0,a.receiveShadow=!0,e.add(a)}return e}function vm(e,t,n=`#f2ebda`){let r=document.createElement(`canvas`);r.width=e,r.height=t;let i=r.getContext(`2d`);i.fillStyle=n,i.fillRect(0,0,e,t);for(let n=0;n<3200;n++)i.fillStyle=Math.random()>.5?`rgba(80,64,40,0.03)`:`rgba(255,255,255,0.04)`,i.fillRect(Math.random()*e,Math.random()*t,2,2);return[r,i]}function ym(e,t,n,r=3,i=2.5){if(!(t.length<2)){e.save(),e.strokeStyle=n,e.lineWidth=r,e.lineCap=`round`,e.lineJoin=`round`,e.beginPath(),e.moveTo(t[0][0],t[0][1]);for(let n=1;n<t.length;n++){let[r,a]=t[n-1],[o,s]=t[n],c=(r+o)*.5+(Math.random()-.5)*i,l=(a+s)*.5+(Math.random()-.5)*i;e.quadraticCurveTo(c,l,o,s)}e.stroke(),e.restore()}}function bm(e,t,n,r,i,a){e.save(),e.strokeStyle=a,e.lineWidth=3.2,e.lineCap=`round`,e.beginPath();for(let a=3;a<r+i-3;a+=6){let o=t+Math.max(2,a-i+2),s=n+Math.min(i-2,a),c=t+Math.min(r-2,a),l=n+Math.max(2,a-r+2);e.moveTo(o+(Math.random()-.5)*2,s+(Math.random()-.5)*2),e.lineTo(c+(Math.random()-.5)*2,l+(Math.random()-.5)*2)}e.stroke(),e.restore()}function xm(){let[e,t]=vm(512,680,`#f3eedf`);t.strokeStyle=`rgba(92, 148, 198, 0.28)`,t.lineWidth=1.2;for(let e=0;e<=512;e+=32)t.beginPath(),t.moveTo(e,0),t.lineTo(e,680),t.stroke();for(let e=0;e<=680;e+=32)t.beginPath(),t.moveTo(0,e),t.lineTo(512,e),t.stroke();let n=`rgba(26, 66, 162, 0.85)`,r=`rgba(196, 44, 38, 0.85)`,i=`rgba(38, 138, 66, 0.85)`,a=[`...1....`,`..111...`,`..121...`,`.11111..`,`1112111.`,`1.111.1.`,`..2.2...`];for(let e=0;e<a.length;e++)for(let i=0;i<a[e].length;i++){let o=a[e][i];o===`1`&&bm(t,96+i*32,96+e*32,32,32,n),o===`2`&&bm(t,96+i*32,96+e*32,32,32,r)}ym(t,[[96,96],[352,96],[352,320],[96,320],[96,96]],n,2.5);let o=[`..1...1.`,`...1.1..`,`..11111.`,`.11.1.11`,`11111111`,`1.11111.`,`1.1...1.`,`...1.1..`];for(let e=0;e<o.length;e++)for(let n=0;n<o[e].length;n++)o[e][n]===`1`&&bm(t,96+n*32,384+e*32,32,32,i);return ym(t,[[96,384],[352,384],[352,640],[96,640],[96,384]],i,2.5),ym(t,[[370,165],[415,162],[448,178]],r,3),ym(t,[[382,152],[368,165],[385,178]],r,3),e}function Sm(){let[e,t]=vm(680,512,`#f6f1e4`),n=`rgba(26, 64, 158, 0.85)`,r=`rgba(196, 44, 38, 0.86)`,i=`rgba(34, 32, 30, 0.82)`;ym(t,[[38,42],[640,36],[646,468],[34,474],[38,42]],i,4.2,5),ym(t,[[44,412],[125,340],[185,396],[260,318],[335,398],[418,365],[495,305],[575,392],[638,380]],`rgba(40, 136, 66, 0.85)`,4.5,4),ym(t,[[150,255],[270,252]],n,5,3),ym(t,[[360,215],[475,218]],n,5,3),t.save(),t.strokeStyle=n,t.lineWidth=3.6,t.beginPath(),t.arc(195,191,13,0,Math.PI*2),t.stroke(),t.restore(),ym(t,[[195,205],[195,235]],n,3.6),ym(t,[[179,217],[217,213]],n,3.4),ym(t,[[195,235],[181,255]],n,3.4),ym(t,[[195,235],[210,253]],n,3.4);for(let e=0;e<6;e++){let n=236+e*38;ym(t,[[n,206-e*8],[n+24,202-e*8]],r,4,1.5)}ym(t,[[448,148],[480,124],[556,124],[590,148],[552,172],[482,172],[448,148]],r,4.2,3),ym(t,[[486,126],[500,94],[536,94],[550,126]],n,3.5,2),ym(t,[[508,112],[514,116]],i,3.2),ym(t,[[528,112],[522,116]],i,3.2);for(let[e,n,i]of[[448,165,24],[118,118,18],[322,102,14]])ym(t,[0,2,4,1,3,0].map(t=>{let r=-Math.PI/2+t*Math.PI*2/5;return[e+Math.cos(r)*i,n+Math.sin(r)*i]}),r,2.8,1.5);for(let e=0;e<3;e++){let n=76+e*34;ym(t,[[n,90],[n-12,76],[n-6,66],[n,74],[n+6,66],[n+12,76],[n,90]],r,3.2,1)}return e}function Cm(){let[e,t]=vm(512,640,`#f0e9d7`);t.strokeStyle=`rgba(84, 138, 198, 0.28)`,t.lineWidth=1.4;for(let e=72;e<620;e+=40)t.beginPath(),t.moveTo(0,e),t.lineTo(512,e),t.stroke();let n=`rgba(26, 62, 152, 0.85)`,r=`rgba(194, 42, 38, 0.86)`;for(let[e,r,i,a]of[[160,440,170,120],[140,250,210,125],[44,110,140,105],[290,95,165,115]])ym(t,[[e,r],[e+i,r],[e+i,r+a],[e,r+a],[e,r]],n,3.8,4);ym(t,[[232,440],[234,375]],n,3.5),ym(t,[[262,440],[260,375]],n,3.5),ym(t,[[165,250],[122,215]],n,3.5),ym(t,[[310,250],[348,210]],n,3.5),ym(t,[[348,126],[402,178]],r,5,2),ym(t,[[402,126],[348,178]],r,5,2);for(let e=0;e<12;e++){let n=e/11,i=245+Math.sin(n*3.1)*50+n*115,a=500-n*340;t.fillStyle=r,t.beginPath(),t.arc(i,a,4,0,Math.PI*2),t.fill()}return e}function wm(){let[e,t]=vm(480,600,`#eee7d6`),n=`rgba(26, 64, 158, 0.82)`,r=`rgba(196, 44, 38, 0.84)`;return t.save(),t.strokeStyle=n,t.lineWidth=4,t.beginPath(),t.arc(175,195,58,0,Math.PI*2),t.stroke(),t.strokeStyle=r,t.beginPath(),t.ellipse(175,198,108,24,-.28,0,Math.PI*2),t.stroke(),t.restore(),ym(t,[[290,420],[360,275],[395,295],[326,440],[290,420]],n,4,3),ym(t,[[360,275],[405,245],[395,295]],r,4,2),ym(t,[[290,420],[254,445],[276,466],[308,434]],r,3.8,2),ym(t,[[326,440],[344,480],[312,474],[308,434]],r,3.8,2),ym(t,[[296,445],[268,502],[294,485],[274,535],[312,462]],r,3.8,3),ym(t,[[120,440],[185,435],[178,495],[116,498],[120,440]],`rgba(38, 136, 66, 0.82)`,3.4,3),e}var Tm=[{label:`←`,key:`_`,w:1,col:0,row:0},{label:`1`,shiftLabel:`!`,petscii:`BLK`,key:`1`,aliases:[`!`],w:1,col:1,row:0},{label:`2`,shiftLabel:`"`,petscii:`WHT`,key:`2`,aliases:[`"`,`@`],w:1,col:2,row:0},{label:`3`,shiftLabel:`#`,petscii:`RED`,key:`3`,aliases:[`#`],w:1,col:3,row:0},{label:`4`,shiftLabel:`$`,petscii:`CYN`,key:`4`,aliases:[`$`],w:1,col:4,row:0},{label:`5`,shiftLabel:`%`,petscii:`PUR`,key:`5`,aliases:[`%`],w:1,col:5,row:0},{label:`6`,shiftLabel:`&`,petscii:`GRN`,key:`6`,aliases:[`&`],w:1,col:6,row:0},{label:`7`,shiftLabel:`'`,petscii:`BLU`,key:`7`,aliases:[`'`],w:1,col:7,row:0},{label:`8`,shiftLabel:`(`,petscii:`YEL`,key:`8`,aliases:[`(`],w:1,col:8,row:0},{label:`9`,shiftLabel:`)`,petscii:`RVS`,key:`9`,aliases:[`)`],w:1,col:9,row:0},{label:`0`,petscii:`OFF`,key:`0`,w:1,col:10,row:0},{label:`+`,petscii:`╋`,key:`+`,w:1,col:11,row:0},{label:`-`,petscii:`━`,key:`-`,aliases:[`_`],w:1,col:12,row:0},{label:`£`,petscii:`◥`,key:`\\`,w:1,col:13,row:0},{label:`HOME`,shiftLabel:`CLR`,key:`Home`,w:1,col:14,row:0},{label:`DEL`,shiftLabel:`INST`,key:`Backspace`,w:1,col:15,row:0},{label:`f 1`,shiftLabel:`f 2`,key:`F1`,w:1.48,col:16.65,row:0,fn:!0},{label:`CTRL`,key:`Control`,w:1.5,col:0,row:1},{label:`Q`,petscii:`● ├`,key:`q`,w:1,col:1.5,row:1},{label:`W`,petscii:`○ ┤`,key:`w`,w:1,col:2.5,row:1},{label:`E`,petscii:`━ ┴`,key:`e`,w:1,col:3.5,row:1},{label:`R`,petscii:`━ ┬`,key:`r`,w:1,col:4.5,row:1},{label:`T`,petscii:`│ ▎`,key:`t`,w:1,col:5.5,row:1},{label:`Y`,petscii:`│ ▍`,key:`y`,w:1,col:6.5,row:1},{label:`U`,petscii:`╭ ▌`,key:`u`,w:1,col:7.5,row:1},{label:`I`,petscii:`╮ ▄`,key:`i`,w:1,col:8.5,row:1},{label:`O`,petscii:`┏ ▆`,key:`o`,w:1,col:9.5,row:1},{label:`P`,petscii:`┓ ▇`,key:`p`,w:1,col:10.5,row:1},{label:`@`,petscii:`━ ▀`,key:`@`,w:1,col:11.5,row:1},{label:`*`,petscii:`─ ◣`,key:`*`,w:1,col:12.5,row:1},{label:`↑`,petscii:`π`,key:`^`,w:1,col:13.5,row:1},{label:`RESTORE`,key:`F9`,w:1.5,col:14.5,row:1},{label:`f 3`,shiftLabel:`f 4`,key:`F3`,w:1.48,col:16.65,row:1,fn:!0},{label:`STOP`,shiftLabel:`RUN`,key:`Escape`,w:1,col:0,row:2},{label:`LOCK`,shiftLabel:`SHIFT`,key:`CapsLock`,w:1,col:1,row:2},{label:`A`,petscii:`♠ ┌`,key:`a`,w:1,col:2,row:2},{label:`S`,petscii:`♥ ┐`,key:`s`,w:1,col:3,row:2},{label:`D`,petscii:`━ ┘`,key:`d`,w:1,col:4,row:2},{label:`F`,petscii:`━ └`,key:`f`,w:1,col:5,row:2},{label:`G`,petscii:`│ ▌`,key:`g`,w:1,col:6,row:2},{label:`H`,petscii:`│ ▐`,key:`h`,w:1,col:7,row:2},{label:`J`,petscii:`╰ ▄`,key:`j`,w:1,col:8,row:2},{label:`K`,petscii:`╯ ▀`,key:`k`,w:1,col:9,row:2},{label:`L`,petscii:`┗ ▖`,key:`l`,w:1,col:10,row:2},{label:`:`,shiftLabel:`[`,key:`:`,aliases:[`[`],w:1,col:11,row:2},{label:`;`,shiftLabel:`]`,key:`;`,aliases:[`]`],w:1,col:12,row:2},{label:`=`,key:`=`,w:1,col:13,row:2},{label:`RETURN`,key:`Enter`,w:2,col:14,row:2},{label:`f 5`,shiftLabel:`f 6`,key:`F5`,w:1.48,col:16.65,row:2,fn:!0},{label:`C=`,key:`Alt`,w:1,col:0,row:3},{label:`SHIFT`,key:`Shift`,w:1.5,col:1,row:3},{label:`Z`,petscii:`♦ ┼`,key:`z`,w:1,col:2.5,row:3},{label:`X`,petscii:`♣ ╳`,key:`x`,w:1,col:3.5,row:3},{label:`C`,petscii:`─ ▂`,key:`c`,w:1,col:4.5,row:3},{label:`V`,petscii:`╳ ▎`,key:`v`,w:1,col:5.5,row:3},{label:`B`,petscii:`│ ▍`,key:`b`,w:1,col:6.5,row:3},{label:`N`,petscii:`╱ ▗`,key:`n`,w:1,col:7.5,row:3},{label:`M`,petscii:`╲ ▘`,key:`m`,w:1,col:8.5,row:3},{label:`,`,shiftLabel:`<`,key:`,`,aliases:[`<`],w:1,col:9.5,row:3},{label:`.`,shiftLabel:`>`,key:`.`,aliases:[`>`],w:1,col:10.5,row:3},{label:`/`,shiftLabel:`?`,key:`/`,aliases:[`?`],w:1,col:11.5,row:3},{label:`SHIFT`,key:`Shift`,w:1.5,col:12.5,row:3},{label:`CRSR`,shiftLabel:`↕`,key:`ArrowDown`,aliases:[`ArrowUp`],w:1,col:14,row:3},{label:`CRSR`,shiftLabel:`↔`,key:`ArrowRight`,aliases:[`ArrowLeft`],w:1,col:15,row:3},{label:`f 7`,shiftLabel:`f 8`,key:`F7`,w:1.48,col:16.65,row:3,fn:!0},{label:``,key:` `,w:9,col:3.2,row:4}],Em=class{root=new En;interactiveMeshes=[];liveKeys=[];keyLookup=new Map;constructor(e){let t=new X({color:14077888,roughness:.5,metalness:.04,bumpMap:jm(),bumpScale:.0032}),n=new X({color:6446162,roughness:.78}),r=new X({color:1973274,roughness:.82,metalness:.05}),i=new X({color:1512982,roughness:.62,metalness:.06}),a=new X({color:2236446,roughness:.48,metalness:.08}),o=new X({color:2828325,roughness:.58,metalness:.05}),s=new X({color:10262930,roughness:.36,metalness:.78}),c=.52,l=new En;l.position.set(0,0,2.71),this.root.add(l);let u=2.18/2,d=new Ba;d.moveTo(-1.06,.02),d.lineTo(1.05,.02),d.lineTo(u,.13),d.quadraticCurveTo(u,.21,1.03,.22),d.lineTo(-1.09+.66,.43),d.lineTo(-1.09+.58,.5),d.lineTo(-1.03,c),d.quadraticCurveTo(-1.09,c,-1.09,.45),d.lineTo(-1.09,.06),d.quadraticCurveTo(-1.09,.02,-1.06,.02);let f=new To(d,{depth:3.98,bevelEnabled:!0,bevelThickness:.028,bevelSize:.028,bevelSegments:4,curveSegments:10});f.center(),f.rotateY(-Math.PI/2),f.computeBoundingBox();let p=f.boundingBox.min.y,m=new J(f,t);m.position.set(0,-p,0),m.castShadow=!0,m.receiveShadow=!0,l.add(m);let h=new J(new Y(4.048,.012,2.188),r);h.position.set(0,.095,0),l.add(h);let g=f.boundingBox.max.y-p,_=new En,v=.495/11,y=new J(new Y(4.01,.016,.525),n);y.position.set(0,g-.004,-.7675000000000001),_.add(y);let b=new Y(4.0200000000000005,.018,v*.56);for(let e=0;e<11;e++){let n=-1.0150000000000001+(e+.5)*v,r=new J(b,t);r.position.set(0,g+.005,n),r.rotation.x=.08,r.receiveShadow=!0,_.add(r)}l.add(_);let x=g-.088,S=g-.302,C=Math.atan2(x-S,1.46),w=new En;w.position.set(0,(x+S)*.5+.004,.3),w.rotation.x=C,l.add(w);let T=new X({color:12959408,roughness:.56,metalness:.04}),E=(e,t,n,i)=>{let a=new J(new Y(n,.032,i),r);a.position.set(e,-.002,t),w.add(a);let o=.022,s=new J(new Y(n+o*2,.014,o),T);s.position.set(e,.013,t-i/2-o*.45),s.rotation.x=.45,w.add(s);let c=new J(new Y(n+o*2,.014,o),T);c.position.set(e,.013,t+i/2+o*.45),c.rotation.x=-.45,w.add(c);let l=new J(new Y(o,.014,i+o*2),T);l.position.set(e-n/2-o*.45,.013,t),l.rotation.z=-.45,w.add(l);let u=new J(new Y(o,.014,i+o*2),T);u.position.set(e+n/2+o*.45,.013,t),u.rotation.z=.45,w.add(u)};E(-.22,-.1,3.16,.83),E(-.26,.39,1.79,.22),E(1.62,-.1,.33,.83);let D=new J(new ko(.16,.045),new X({map:km(),roughness:.55,transparent:!0}));D.rotation.x=-Math.PI/2,D.position.set(-1.89,.022,-.53),w.add(D);let O=new X({color:7344656,emissive:16722716,emissiveIntensity:2.8,roughness:.2}),k=new J(new Y(.042,.016,.018),O);k.position.set(-1.89,.022,-.48),w.add(k);let A=new qs(16722716,.04,.28,2);A.position.set(-1.89,.05,-.48),w.add(A);let ee=new J(new Y(.84,.014,.2),n);ee.position.set(1.3,.012,.41),w.add(ee);let te=new J(new ko(.81,.18),new X({map:Am(),roughness:.36,metalness:.42}));te.rotation.x=-Math.PI/2,te.position.set(1.3,.021,.41),w.add(te);let j=.194,M=.132,{keycapMat:N,uvRectFor:P}=Om(j,M);for(let e=0;e<Tm.length;e++){let t=Tm[e],n=new J(Dm(t.w*j-.018,M,.17400000000000002,P(e)),N),r=-1.78+(t.col+t.w*.5)*j,i=-.4+t.row*.2,a=.068;n.position.set(r,a,i),n.receiveShadow=!0,n.userData.hit={kind:`key`,key:t.key},w.add(n),this.interactiveMeshes.push(n);let o={mesh:n,restY:a,press:0};this.liveKeys.push(o);let s=e=>{let t=e.length===1?e.toLowerCase():e,n=this.keyLookup.get(t)??[];n.push(o),this.keyLookup.set(t,n)};s(t.key),t.aliases&&t.aliases.forEach(s)}let ne=-1.114,re=new J(new Y(.76,.16,.05),r);re.position.set(-1.26,.25,ne),l.add(re);let ie=new J(new Y(.3,.16,.04),s);ie.position.set(-.56,.25,ne),l.add(ie);for(let e of[-.14,.34,.92,1.48]){let t=new J(new Y(.22,.15,.04),r);t.position.set(e,.24,ne),l.add(t)}let ae=e=>{let t=new J(new la(.054,.06,.22,16),a);t.rotation.x=Math.PI/2,t.position.set(e,.24,-1.2040000000000002),t.castShadow=!0,l.add(t);let n=new J(new la(.028,.042,.1,12),a);n.rotation.x=Math.PI/2,n.position.set(e,.24,-1.334),l.add(n)};ae(-.14),ae(.34);let oe=new J(new Y(.2,.1,.18),a);oe.position.set(2.09,.2,-.53),oe.castShadow=!0,l.add(oe);let se=new J(new la(.054,.06,.2,14),a);se.rotation.z=Math.PI/2,se.position.set(2.1,.21,-1.09+.24),se.castShadow=!0,l.add(se);let ce=(e,t,n)=>{let r=new J(new Po(new ya(e.map(e=>new W(...e))),52,t,10,!1),n);r.castShadow=!0,r.receiveShadow=!0,this.root.add(r)};ce([[-.14,.24,1.4000000000000001],[-.55,.11,1.3],[-1.42,.028,1.24],[-1.98,.028,1.05],[-2.04,.028,.15],[-1.92,.032,-1.25],[-1.18,.12,-2.55],[-.38,1.15,-2.82],[-.39,1.38,-2.56]],.028,i),ce([[-1.18,.12,-2.55],[-.42,.88,-2.86],[-.13,1.38,-2.56]],.02,i);for(let[e,t]of[[-.39,14202934],[-.13,14736852]]){let n=new J(new la(.044,.044,.18,12),new X({color:t,roughness:.42}));n.rotation.x=Math.PI/2,n.position.set(e,1.38,-2.62),this.root.add(n)}ce([[.34,.24,1.4000000000000001],[.72,.11,1.32],[1.5,.028,1.26],[1.96,.028,.85],[1.98,.028,-.4],[2.06,.032,-1.85],[2.42,.16,-2.74],[2.78,.46,-2.48]],.03,o),ce([[2.17,.2,2.18],[2.39,.08,2.06],[2.56,.024,1.98],[2.88,.028,1.96],[e.x-.04,.055,e.z-.14],[e.x,e.y,e.z]],.022,i),ce([[2.18,.21,1.86],[2.58,.1,1.7000000000000002],[3.42,.034,1.72],[4.38,.034,1.15],[4.56,.034,-.45],[4.46,.034,-2.15],[4.2,.034,-3.15]],.034,i),ce([[3.38,.44,-2.34],[3.62,.18,-2.74],[3.88,.032,-3.02],[4.05,.032,-3.28]],.032,i)}triggerKey(e){let t=e.length===1?e.toLowerCase():e,n=this.keyLookup.get(t);if(n)for(let e of n)e.press=1}update(e){for(let t=0;t<this.liveKeys.length;t++){let n=this.liveKeys[t];n.press>.001?(n.press=Math.max(0,n.press-e*8.5),n.mesh.position.y=n.restY-n.press*.052):n.mesh.position.y!==n.restY&&(n.mesh.position.y=n.restY)}}};function Dm(e,t,n,r){let i=new Y(e,t,n,6,4,6),a=i.attributes.position,o=i.attributes.uv,s=i.attributes.normal,c=e*.5,l=t*.5,u=n*.5,d=Math.min(.015,e*.09,n*.09),f=Math.min(.013,t*.11),p=Math.max(.75,1-.048/e),m=Array(a.count);for(let e=0;e<a.count;e++)s.getY(e)>.8?m[e]=`top`:s.getZ(e)>.8?m[e]=`front`:m[e]=`other`;let h=(e,t)=>{let n=Math.sign(e),r=Math.abs(e)/t;return r>.99?n*t:r>.6?n*(t-d):r>.25?n*(t-d)*.48:0},g=e=>{let n=(e+l)/t;return n>.99?l:n>.7?l-f:n>.45?l*.35:n>.2?-l*.32:-l},_=c*p,v=u*.72,y=e=>e<0?0:e>1?1:e,[b,x,S,C]=r,w=S-b,T=C-x,E=x+80/192*T;for(let e=0;e<a.count;e++){let n=h(a.getX(e),c),r=g(a.getY(e)),i=h(a.getZ(e),u),s=Math.abs(Math.abs(n)-c)<1e-4,S=Math.abs(Math.abs(i)-u)<1e-4,D=Math.abs(r-l)<1e-4;s&&S&&(n-=Math.sign(n)*d*.42,i-=Math.sign(i)*d*.42),D&&(s||S)&&(s&&(n-=Math.sign(n)*d*.82),S&&(i-=Math.sign(i)*d*.82),r-=f*.52);let O=Math.max(0,Math.min(1,(r+l)/t)),k=O**.85,A=1+(p-1)*k,ee=1+-.28*k,te=-.014*k,j=0;if(O>.94&&!s&&!S){let e=n/Math.max(.01,c-d),t=i/Math.max(.01,u-d);j=-(1-e*e)*.01*(1-Math.abs(t)*.25)}let M=n*A,N=r+j,P=i*ee+te;if(a.setXYZ(e,M,N,P),m[e]===`top`){let t=y(.5+M/(2*_)),n=y(.5-(P+.014)/(2*v));o.setXY(e,b+(.03+t*.94)*w,E+(.03+n*.94)*(C-E))}else if(m[e]===`front`){let n=y(.5+M/(2*c)),r=y((N+l)/t);o.setXY(e,b+(.03+n*.94)*w,x+(.04+r*.92)*(E-x))}else o.setXY(e,b+w*.025,C-T*.025)}return i.computeVertexNormals(),i}function Om(e,t){let n=1440,r=1536,i=document.createElement(`canvas`);i.width=n,i.height=r;let a=i.getContext(`2d`);a.fillStyle=`#ded7c9`,a.fillRect(0,0,n,r),a.textAlign=`center`,a.textBaseline=`middle`;let o=e-.02;for(let n=0;n<Tm.length;n++){let r=Tm[n],i=n%9*160,s=Math.floor(n/9)*192,c=r.fn?`#7f7a71`:`#ded7c9`,l=r.fn?`#716c63`:`#d2cab9`,u=r.fn?`#1d1b19`:`#252321`;a.fillStyle=c,a.fillRect(i,s,160,112);let d=a.createRadialGradient(i+80,s+47.04,6,i+80,s+56,86.4);d.addColorStop(0,`rgba(255,255,255,0.12)`),d.addColorStop(.7,`rgba(0,0,0,0.0)`),d.addColorStop(1,`rgba(0,0,0,0.09)`),a.fillStyle=d,a.fillRect(i,s,160,112),a.fillStyle=l,a.fillRect(i,s+112,160,80);let f=r.w*e-.018,p=1.4285714285714286/(f*Math.max(.75,1-.048/f)/(o*.72)),m=i+80;if(a.save(),a.translate(m,s),a.scale(p,1),a.fillStyle=u,r.shiftLabel&&r.label){let e=r.shiftLabel.length>2,t=r.label.length>2,n=r.fn?22:e?19:26,i=r.fn?22:t?20:32;a.font=`700 ${n}px "IBM Plex Sans", Inter, sans-serif`,a.fillText(r.shiftLabel,0,33.6),a.font=`700 ${i}px "IBM Plex Sans", Inter, sans-serif`,a.fillText(r.label,0,112*.7)}else if(r.label){let e=r.label.length;a.font=`700 ${e>5?24:e>2?27:e===2?34:44}px "IBM Plex Sans", Inter, sans-serif`,a.fillText(r.label,0,112*.51)}if(a.restore(),r.petscii){let e=2/(f/t);a.save(),a.translate(m,s+112+80*.46),a.scale(e,1),a.fillStyle=`#4b4741`,a.font=/^[A-Z]{3}$/.test(r.petscii)?`700 13px "IBM Plex Sans", Inter, sans-serif`:`600 15px "IBM Plex Sans", Inter, sans-serif`,a.fillText(r.petscii,0,0),a.restore()}}let s=new ra(i);return s.colorSpace=Re,s.anisotropy=8,{keycapMat:new X({map:s,roughness:.42,metalness:.03}),uvRectFor:e=>{let t=e%9,n=Math.floor(e/9),r=t/9,i=(t+1)/9,a=1-n/8;return[r,1-(n+1)/8,i,a]}}}function km(){let e=document.createElement(`canvas`);e.width=192,e.height=56;let t=e.getContext(`2d`);t.clearRect(0,0,192,56),t.fillStyle=`#3a3632`,t.font=`700 28px "IBM Plex Sans", sans-serif`,t.textAlign=`left`,t.textBaseline=`middle`,t.fillText(`POWER`,8,28);let n=new ra(e);return n.colorSpace=Re,n}function Am(){let e=document.createElement(`canvas`);e.width=512,e.height=112;let t=e.getContext(`2d`),n=t.createLinearGradient(0,0,512,112);n.addColorStop(0,`#8d8880`),n.addColorStop(.5,`#9d988f`),n.addColorStop(1,`#7f7a72`),t.fillStyle=n,t.fillRect(0,0,512,112),t.strokeStyle=`rgba(255,255,255,0.28)`,t.lineWidth=3,t.strokeRect(4,4,504,104),t.beginPath(),t.arc(42,42,18,.42,Math.PI*2-.42),t.arc(42,42,9.5,Math.PI*2-.56,.56,!0),t.closePath(),t.fillStyle=`#f2efe8`,t.fill(),t.fillRect(50,33,17,6.5),t.fillRect(50,44.5,17,6.5),t.fillStyle=`#f4f1ea`,t.font=`700 44px "IBM Plex Sans", sans-serif`,t.textBaseline=`middle`,t.fillText(`commodore`,76,44),t.font=`700 46px "IBM Plex Sans", sans-serif`,t.fillText(`64`,418,45),t.fillStyle=`rgba(244, 241, 234, 0.88)`,t.font=`600 22px Inter, sans-serif`,t.letterSpacing=`3px`,t.fillText(`PERSONAL COMPUTER`,78,86);let r=new ra(e);return r.colorSpace=Re,r.anisotropy=8,r}function jm(){let e=document.createElement(`canvas`);e.width=128,e.height=128;let n=e.getContext(`2d`),r=n.createImageData(128,128);for(let e=0;e<r.data.length;e+=4){let t=116+Math.floor(Math.random()*26);r.data[e]=t,r.data[e+1]=t,r.data[e+2]=t,r.data[e+3]=255}n.putImageData(r,0,0);let i=new ra(e);return i.wrapS=t,i.wrapT=t,i.repeat.set(5,3),i}var Mm=class{root=new En;interactiveMeshes=[];cableEntryWorld=new W;stickPivot=new En;leftBtn;rightBtn;btnRestY;targetTiltX=0;targetTiltZ=0;tiltX=0;tiltZ=0;fireAnim=0;fireHeld=!1;pulseTimer=0;constructor(){let e=new X({color:1513240,roughness:.44,metalness:.08,bumpMap:Rm(),bumpScale:.0028}),t=new X({color:723724,roughness:.85}),n=new X({color:1776412,roughness:.42,metalness:.14}),r=new Go({color:855310,roughness:.14,metalness:.08,clearcoat:1,clearcoatRoughness:.05}),i=new X({color:15352868,roughness:.28,metalness:.04}),a=new X({color:1250068,roughness:.78}),o=new En;this.root.add(o);let s=.068,c=new To(Nm(1.08-s*2,1.1-s*2,.18),{depth:.34-s*2,bevelEnabled:!0,bevelThickness:s,bevelSize:s,bevelSegments:6,curveSegments:16});c.rotateX(-Math.PI/2),c.translate(0,s,0);let l=new J(c,e);l.castShadow=!0,l.receiveShadow=!0,l.userData.hit={kind:`joystick`},o.add(l),this.interactiveMeshes.push(l);let u=new To(Nm(1.088,1.108,.22),{depth:.012,bevelEnabled:!1,curveSegments:14});u.rotateX(-Math.PI/2),u.translate(0,.135,0);let d=new J(u,t);o.add(d);let f=.74,p=.76,m=new Ao(Nm(f,p,.065),12);m.rotateX(-Math.PI/2);let h=m.attributes.position,g=m.attributes.uv;for(let e=0;e<h.count;e++)g.setXY(e,h.getX(e)/f+.5,.5-h.getZ(e)/p);let _=new J(m,new X({map:Fm(),roughness:.3,metalness:.74}));_.position.set(0,.343,.01),_.receiveShadow=!0,o.add(_);let v=new J(new Oo([new U(.285,0),new U(.235,.022),new U(.182,.068),new U(.145,.125),new U(.124,.155)],48),new X({map:Im(),roughness:.28,metalness:.72}));v.position.set(0,.342,.03),v.castShadow=!0,v.receiveShadow=!0,o.add(v);let y=new J(new No(.105,.02,12,28),a);y.rotation.x=Math.PI/2,y.position.set(0,.495,.03),o.add(y);let b=new J(new la(.102,.088,.04,24),t);b.position.set(0,.47500000000000003,.03),o.add(b);let x=new la(.132,.14,.026,28),S=new Oo([new U(.112,0),new U(.112,.036),new U(.104,.056),new U(.086,.064),new U(.048,.057),new U(0,.053)],28);this.btnRestY=.34400000000000003;let C=(e,t)=>{let n=new J(x,a);n.position.set(e,.34800000000000003,t),o.add(n);let r=new J(S,i);return r.position.set(e,this.btnRestY,t),r.castShadow=!0,r.receiveShadow=!0,r.userData.hit={kind:`joystick-fire`},o.add(r),this.interactiveMeshes.push(r),r};this.leftBtn=C(-.33,-.32),this.rightBtn=C(.33,-.32),this.stickPivot.position.set(0,.4,.03),o.add(this.stickPivot);let w=new J(new la(.058,.062,.44,22),n);w.position.y=.24,w.castShadow=!0,w.userData.hit={kind:`joystick`},this.stickPivot.add(w);let T=new J(new Mo(.215,36,28),r);T.position.y=.62,T.castShadow=!0,T.receiveShadow=!0,T.userData.hit={kind:`joystick`},this.stickPivot.add(T),this.interactiveMeshes.push(w,T);let E=new J(new la(.034,.044,.14,14),a);E.rotation.x=Math.PI/2,E.position.set(0,.15,-1.1/2-.04),o.add(E);let D=new J(new ko(.26,.065),new X({map:Lm(),roughness:.48,metalness:.1,transparent:!0}));D.rotation.x=-Math.PI/2,D.position.set(0,.34400000000000003,.455),o.add(D),this.root.position.set(3.04,0,2.74),this.root.rotation.y=-.22,this.root.updateMatrixWorld(!0),this.cableEntryWorld.set(0,.15,-1.1/2-.1).applyMatrix4(this.root.matrixWorld)}nudge(e,t,n=.16){this.targetTiltZ=-e*.34,this.targetTiltX=t*.34,this.pulseTimer=n}pressFire(e=!1){this.fireAnim=1,this.fireHeld=e}releaseFire(){this.fireHeld=!1}update(e){this.pulseTimer>0&&(this.pulseTimer-=e,this.pulseTimer<=0&&(this.targetTiltX=0,this.targetTiltZ=0));let t=Math.min(1,e*22);this.tiltX+=(this.targetTiltX-this.tiltX)*t,this.tiltZ+=(this.targetTiltZ-this.tiltZ)*t,this.stickPivot.rotation.x=this.tiltX,this.stickPivot.rotation.z=this.tiltZ,this.fireHeld||(this.fireAnim=Math.max(0,this.fireAnim-e*9.5));let n=this.btnRestY-this.fireAnim*.026;this.leftBtn.position.y=n,this.rightBtn.position.y=n}};function Nm(e,t,n){let r=new Ba,i=e/2,a=t/2;return r.moveTo(-i+n,-a),r.lineTo(i-n,-a),r.quadraticCurveTo(i,-a,i,-a+n),r.lineTo(i,a-n),r.quadraticCurveTo(i,a,i-n,a),r.lineTo(-i+n,a),r.quadraticCurveTo(-i,a,-i,a-n),r.lineTo(-i,-a+n),r.quadraticCurveTo(-i,-a,-i+n,-a),r}function Pm(e,t,n){let r=e.createLinearGradient(0,0,t,n);r.addColorStop(0,`#c8c6c1`),r.addColorStop(.35,`#dfddd8`),r.addColorStop(.65,`#b8b6b0`),r.addColorStop(1,`#cfcdc7`),e.fillStyle=r,e.fillRect(0,0,t,n);for(let r=0;r<n;r+=2){let n=.02+Math.random()*.045;e.fillStyle=Math.random()>.5?`rgba(255,255,255,${n})`:`rgba(30,30,32,${n})`,e.fillRect(0,r,t,1)}}function Fm(){let e=document.createElement(`canvas`);e.width=512,e.height=512;let t=e.getContext(`2d`);Pm(t,512,512),t.strokeStyle=`rgba(40, 40, 42, 0.35)`,t.lineWidth=6,t.strokeRect(3,3,506,506);let n=e=>{t.save(),t.translate(256,266.24);for(let n=0;n<4;n++){let r=e<0?-Math.PI*.8+n*.08:-Math.PI*.2-n*.08;t.save(),t.rotate(r),t.fillStyle=`#19191a`,t.fillRect(184,-11,16,22),t.fillStyle=`#e84324`,t.fillRect(188,-8,8,16),t.restore()}t.restore()};n(-1),n(1),t.fillStyle=`#181819`,t.textAlign=`center`,t.textBaseline=`middle`,t.font=`italic 700 44px "IBM Plex Sans", sans-serif`,t.fillText(`TAC-2`,256,446),t.fillStyle=`#363638`,t.font=`italic 600 17px Inter, sans-serif`,t.fillText(`Totally Accurate Controller`,256,480);let r=new ra(e);return r.colorSpace=Re,r.anisotropy=8,r}function Im(){let e=1024,n=document.createElement(`canvas`);n.width=e,n.height=256;let r=n.getContext(`2d`);Pm(r,e,256),r.fillStyle=`rgba(20, 20, 22, 0.14)`,r.fillRect(0,0,e,28);for(let e=0;e<8;e++){let t=(e+.5)*128;r.fillStyle=`#161617`,r.fillRect(t-38,148.48,76,32),r.fillRect(t-18,61.44,36,122.88),r.fillStyle=`#ea4222`,r.fillRect(t-7,66.56,14,107.52),r.fillRect(t-14,163.84,28,10)}let i=new ra(n);return i.colorSpace=Re,i.wrapS=t,i.anisotropy=8,i}function Lm(){let e=document.createElement(`canvas`);e.width=256,e.height=64;let t=e.getContext(`2d`);t.clearRect(0,0,256,64),t.strokeStyle=`rgba(255,255,255,0.14)`,t.lineWidth=3,t.beginPath(),t.roundRect(6,8,244,48,22),t.stroke(),t.fillStyle=`rgba(255,255,255,0.22)`,t.font=`700 26px "IBM Plex Sans", sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(`SUNCOM`,128,34);let n=new ra(e);return n.colorSpace=Re,n}function Rm(){let e=document.createElement(`canvas`);e.width=128,e.height=128;let n=e.getContext(`2d`),r=n.createImageData(128,128);for(let e=0;e<r.data.length;e+=4){let t=105+Math.floor(Math.random()*44);r.data[e]=t,r.data[e+1]=t,r.data[e+2]=t,r.data[e+3]=255}n.putImageData(r,0,0);let i=new ra(e);return i.wrapS=t,i.wrapT=t,i.repeat.set(6,6),i}var zm=[[7399679,16777215],[16769370,16751164],[16735842,16761713],[7664268,14221206],[13796607,8832511]],Bm=1400,Vm=class{root=new En;rockets=[];sparks=[];flashes=[];pendingLaunches=[];positions=new Float32Array(Bm*3);colors=new Float32Array(Bm*3);trailPositions=new Float32Array(Bm*6);trailColors=new Float32Array(Bm*6);geo;trailGeo;points;burstLight;onPop;constructor(e){this.onPop=e,this.geo=new kr,this.geo.setAttribute(`position`,new mr(this.positions,3)),this.geo.setAttribute(`color`,new mr(this.colors,3)),this.geo.setDrawRange(0,0);let t=new Yi({size:.24,map:Hm(),vertexColors:!0,transparent:!0,opacity:.98,blending:2,depthWrite:!1,sizeAttenuation:!0});this.points=new ea(this.geo,t),this.points.frustumCulled=!1,this.root.add(this.points),this.trailGeo=new kr,this.trailGeo.setAttribute(`position`,new mr(this.trailPositions,3)),this.trailGeo.setAttribute(`color`,new mr(this.trailColors,3)),this.trailGeo.setDrawRange(0,0);let n=new Fi({vertexColors:!0,transparent:!0,opacity:.85,blending:2,depthWrite:!1}),r=new qi(this.trailGeo,n);r.frustumCulled=!1,this.root.add(r),this.burstLight=new qs(16777215,0,14,1.5),this.burstLight.position.set(0,3.6,-2),this.root.add(this.burstLight)}celebrate(){for(let e of[{delay:0,x:-2.45,targetY:3.15},{delay:.24,x:2.35,targetY:2.85},{delay:.56,x:-.25,targetY:3.85},{delay:.92,x:-3.05,targetY:2.55},{delay:1.24,x:2.75,targetY:3.25},{delay:1.68,x:.85,targetY:3.92},{delay:2.08,x:-2.15,targetY:3.45},{delay:2.42,x:2.1,targetY:2.7},{delay:2.82,x:-.95,targetY:3.88}])this.pendingLaunches.push(e)}launchRocket(e,t){let n=zm[Math.floor(Math.random()*zm.length)],r=-2.25+(Math.random()-.5)*.65,i=1.05,a=.4+Math.random()*.14,o=(t-i+1.2*a*a)/a;this.rockets.push({pos:new W(e,i,r),vel:new W((Math.random()-.5)*.45,o,(Math.random()-.5)*.18),fuse:a,color:new q(n[0]),accent:new q(n[1])})}detonate(e){this.onPop?.(),this.flashes.push({pos:e.pos.clone(),color:e.color.clone(),life:.34,maxLife:.34});for(let t=0;t<95&&!(this.sparks.length>=Bm);t++){let n=Math.random(),r=Math.random(),i=n*Math.PI*2,a=Math.acos(2*r-1),o=(1.35+Math.random()*1.45)*(t%7==0?.55:1),s=Math.sin(a)*Math.cos(i)*o,c=Math.cos(a)*o*.92+.35,l=Math.sin(a)*Math.sin(i)*o*.45,u=Math.random()<.32;this.sparks.push({pos:e.pos.clone(),vel:new W(s,c,l),color:(u?e.accent:e.color).clone(),age:0,life:1.05+Math.random()*.65,size:1,twinkle:Math.random()*Math.PI*2})}}update(e){if(this.pendingLaunches.length===0&&this.rockets.length===0&&this.sparks.length===0&&this.flashes.length===0){this.burstLight.intensity>0&&(this.burstLight.intensity=0);return}for(let t=this.pendingLaunches.length-1;t>=0;t--)this.pendingLaunches[t].delay-=e,this.pendingLaunches[t].delay<=0&&(this.launchRocket(this.pendingLaunches[t].x,this.pendingLaunches[t].targetY),this.pendingLaunches.splice(t,1));for(let t=this.rockets.length-1;t>=0;t--){let n=this.rockets[t];n.pos.addScaledVector(n.vel,e),n.vel.y-=2.4*e,n.fuse-=e,this.sparks.length<Bm&&this.sparks.push({pos:n.pos.clone(),vel:new W((Math.random()-.5)*.35,-.4-Math.random()*.4,(Math.random()-.5)*.25),color:new q(16768928),age:0,life:.28+Math.random()*.14,size:.7,twinkle:0}),(n.fuse<=0||n.pos.y>4.65)&&(this.detonate(n),this.rockets.splice(t,1))}let t=.26**e,n=0;for(let r=this.sparks.length-1;r>=0;r--){let i=this.sparks[r];if(i.age+=e,i.age>=i.life){this.sparks.splice(r,1);continue}i.vel.multiplyScalar(t),i.vel.y-=1.45*e,i.pos.addScaledVector(i.vel,e),i.pos.z<-3.32&&(i.pos.z=-3.32);let a=i.age/i.life,o=(1-a)**1.35*(a>.55?.65+.35*Math.sin(i.age*36+i.twinkle):1)*1.45,s=n*3;this.positions[s]=i.pos.x,this.positions[s+1]=i.pos.y,this.positions[s+2]=i.pos.z;let c=Math.min(1,i.color.r*o),l=Math.min(1,i.color.g*o),u=Math.min(1,i.color.b*o);this.colors[s]=c,this.colors[s+1]=l,this.colors[s+2]=u;let d=n*6,f=.085;this.trailPositions[d]=i.pos.x,this.trailPositions[d+1]=i.pos.y,this.trailPositions[d+2]=i.pos.z,this.trailPositions[d+3]=i.pos.x-i.vel.x*f,this.trailPositions[d+4]=i.pos.y-i.vel.y*f,this.trailPositions[d+5]=i.pos.z-i.vel.z*f,this.trailColors[d]=c,this.trailColors[d+1]=l,this.trailColors[d+2]=u,this.trailColors[d+3]=c*.12,this.trailColors[d+4]=l*.12,this.trailColors[d+5]=u*.12,n++}if(this.geo.setDrawRange(0,n),this.trailGeo.setDrawRange(0,n*2),n>0){let e=this.geo.attributes.position,t=this.geo.attributes.color,r=this.trailGeo.attributes.position,i=this.trailGeo.attributes.color;e.clearUpdateRanges(),e.addUpdateRange(0,n*3),t.clearUpdateRanges(),t.addUpdateRange(0,n*3),r.clearUpdateRanges(),r.addUpdateRange(0,n*6),i.clearUpdateRanges(),i.addUpdateRange(0,n*6),e.needsUpdate=!0,t.needsUpdate=!0,r.needsUpdate=!0,i.needsUpdate=!0}if(this.flashes.length>0){let t=null;for(let n=this.flashes.length-1;n>=0;n--){let r=this.flashes[n];r.life-=e,r.life<=0?this.flashes.splice(n,1):(!t||r.life/r.maxLife>t.life/t.maxLife)&&(t=r)}if(t){let e=(t.life/t.maxLife)**1.6*8.5;this.burstLight.position.copy(t.pos),this.burstLight.color.copy(t.color),this.burstLight.intensity=e}else this.burstLight.intensity=0}else this.burstLight.intensity>0&&(this.burstLight.intensity=0)}};function Hm(){let e=document.createElement(`canvas`);e.width=64,e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,`rgba(255, 255, 255, 1.0)`),n.addColorStop(.22,`rgba(255, 252, 235, 0.92)`),n.addColorStop(.55,`rgba(255, 235, 190, 0.30)`),n.addColorStop(1,`rgba(255, 220, 150, 0.0)`),t.fillStyle=n,t.fillRect(0,0,64,64);let r=new ra(e);return r.colorSpace=Re,r}var Um=class{target;postScene;postCam;mat;constructor(e,t,n){this.target=new Yt(Math.max(1,Math.floor(e*n)),Math.max(1,Math.floor(t*n)),{type:_,samples:4,depthBuffer:!0}),this.postScene=new Fn,this.postCam=new Js(-1,1,1,-1,0,1),this.mat=new Uo({uniforms:{tDiffuse:{value:this.target.texture},uTime:{value:0},uExposure:{value:.98}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,fragmentShader:`
        uniform sampler2D tDiffuse;
        uniform float uTime;
        uniform float uExposure;
        varying vec2 vUv;

        // Filmic ACES approximation (Narkowicz 2015)
        vec3 acesFilm(vec3 x) {
          const float a = 2.51;
          const float b = 0.03;
          const float c = 2.43;
          const float d = 0.59;
          const float e = 0.14;
          return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
        }

        // Fast hash for subtle organic 35mm grain
        float hash12(vec2 p) {
          vec3 p3 = fract(vec3(p.xyx) * 0.1031);
          p3 += dot(p3, p3.yzx + 33.33);
          return fract((p3.x + p3.y) * p3.z);
        }

        void main() {
          vec3 hdr = texture2D(tDiffuse, vUv).rgb;

          // 1. Exposure + filmic ACES tone map (from linear HDR)
          vec3 col = acesFilm(hdr * uExposure);

          // Convert to sRGB working space for gentle analog print grading
          col = pow(max(col, vec3(0.0)), vec3(1.0 / 2.2));

          float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));

          // 2. 1984 Swedish 35mm split-toning:
          //    - Slightly lifted cool-slate shadows (keeps dark desk wood & crevices rich)
          //    - Warm creamy amber-gold midtones & highlights
          float shadowMask = pow(1.0 - clamp(luma, 0.0, 1.0), 2.4);
          float highMask = smoothstep(0.45, 1.0, luma);
          float midMask = 1.0 - abs(luma * 2.0 - 1.0);

          col += shadowMask * vec3(0.010, 0.016, 0.024);     // cool film-base shadow toe
          col *= mix(vec3(1.0), vec3(1.022, 1.006, 0.976), midMask * 0.75); // cozy analog mid warmth
          col *= mix(vec3(1.0), vec3(1.032, 1.004, 0.945), highMask * 0.72); // creamy tungsten roll-off

          // 3. Gentle analog S-curve contrast (preserves crisp C64 CRT blue legibility)
          vec3 sCurve = col * col * (3.0 - 2.0 * col);
          col = mix(col, sCurve, 0.16);

          // Slight saturation lift (+6%) for rich burnt-orange enamel, Colodore blue & TAC-2 vermilion
          float gLuma = dot(col, vec3(0.2126, 0.7152, 0.0722));
          col = mix(vec3(gLuma), col, 1.06);

          // 4. Soft 35mm lens optical vignette framing the centered CRT
          vec2 d = (vUv - 0.5) * vec2(1.06, 1.0);
          float vig = 1.0 - dot(d, d) * 0.42;
          col *= clamp(vig, 0.68, 1.0);

          // 5. Ultra-fine luma-weighted 24fps 35mm film grain (never noisy on text)
          float frameStep = floor(uTime * 24.0);
          float n = hash12(gl_FragCoord.xy + vec2(frameStep * 17.3, frameStep * 31.7)) - 0.5;
          float grainWeight = (1.0 - highMask * 0.65) * 0.022;
          col += n * grainWeight;

          gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
        }
      `,depthTest:!1,depthWrite:!1});let r=new J(new ko(2,2),this.mat);this.postScene.add(r)}resize(e,t,n){this.target.setSize(Math.max(1,Math.floor(e*n)),Math.max(1,Math.floor(t*n)))}render(e,t,n,r){this.mat.uniforms.uTime.value=r,e.setRenderTarget(this.target),e.render(t,n),e.setRenderTarget(null),e.render(this.postScene,this.postCam)}},Wm=[{name:`Swedish Summer Meadow`,url:`wallpaper-meadow.jpg`,repeat:[6,3.2],tint:12367530},{name:`Sage & Burgundy Stripe`,url:`wallpaper-stripe.jpg`,repeat:[9.5,5],tint:12367272},{name:`Nordic Blue Stars`,url:`wallpaper-stars.jpg`,repeat:[7.5,4],tint:12235943},{name:`Swedish Sprig`,repeat:[9.5,5],tint:16777215}];function Gm(){let e=new En,n=qm(),r=new X({map:n.color,roughnessMap:n.roughness,bumpMap:n.bump,bumpScale:.012,roughness:.92,metalness:.04}),i=new J(new ko(18,10),r);i.rotation.x=-Math.PI/2,i.position.set(0,0,1.5),i.receiveShadow=!0,e.add(i);let a=new J(new ko(48,32),new X({color:1446415,roughness:.9}));a.rotation.x=-Math.PI/2,a.position.set(0,-.005,4),e.add(a);let o=Jm(),s=new J(new ko(5.6,5.4),new Gr({map:o,transparent:!0,depthWrite:!1,opacity:.78}));s.rotation.x=-Math.PI/2,s.position.set(0,.004,-.35),e.add(s);let c=new J(new ko(3.3,4.4),new Gr({map:o,transparent:!0,depthWrite:!1,opacity:.72}));c.rotation.x=-Math.PI/2,c.position.set(3.05,.004,-.82),c.rotation.z=.18,e.add(c);let{map:l,bump:u}=Km(),d=new X({map:l,bumpMap:u,bumpScale:.012,roughness:.92,metalness:0,side:0}),f=new J(new ko(30,16),d);f.position.set(0,6.2,-3.45),f.receiveShadow=!0,f.userData={hit:{kind:`wallpaper`}},e.add(f);let p=new ks,m=Wm.map(e=>e.url?null:l),h=0,g=e=>{let n=m[e];if(n)return n;let r=Wm[e],i=p.load(`./${r.url}`);return i.colorSpace=Re,i.wrapS=t,i.wrapT=t,i.repeat.set(r.repeat[0],r.repeat[1]),i.anisotropy=8,m[e]=i,i};d.map=g(0),d.color.setHex(Wm[0].tint);for(let e=1;e<Wm.length;e++)g(e);let _=()=>{h=(h+1)%Wm.length;let e=Wm[h];return d.map=g(h),d.color.setHex(e.tint),d.needsUpdate=!0,e.name},v=new X({color:12367530,roughness:.62,metalness:.03,side:0}),y=new J(new Y(30,.34,.08),v);y.position.set(0,.17,-3.41),y.receiveShadow=!0,e.add(y);let b=new J(new Y(30,.055,.11),v);return b.position.set(0,.35,-3.395),e.add(b),{group:e,wallMesh:f,cycleWallpaper:_}}function Km(){let e=document.createElement(`canvas`);e.width=512,e.height=512;let n=e.getContext(`2d`);n.fillStyle=`#aba69c`,n.fillRect(0,0,512,512);for(let e=0;e<14e3;e++){let e=Math.random()*512,t=Math.random()*512;n.fillStyle=Math.random()>.48?`rgba(248, 244, 234, 0.06)`:`rgba(52, 48, 42, 0.055)`,n.fillRect(e,t,2,2)}n.fillStyle=`rgba(40, 36, 30, 0.08)`,n.fillRect(0,0,2,512),n.fillStyle=`rgba(255, 252, 245, 0.045)`,n.fillRect(2,0,1,512);let r=(e,t,r)=>{n.save(),n.translate(e,t),n.scale(r,1),n.rotate(-.18),n.strokeStyle=`#5c7286`,n.lineWidth=2,n.lineCap=`round`,n.beginPath(),n.moveTo(0,8),n.quadraticCurveTo(1,2,0,-4),n.stroke();for(let[e,t,r,i,a]of[[0,-8,.02,3,6.2],[-5.2,-2.5,-.78,2.7,5.5],[5.4,-1.8,.72,2.6,5.3]])n.save(),n.translate(e,t),n.rotate(r),n.fillStyle=`#586e82`,n.beginPath(),n.ellipse(0,0,i,a,0,0,Math.PI*2),n.fill(),n.fillStyle=`rgba(154, 176, 196, 0.32)`,n.beginPath(),n.ellipse(-.4,-.8,i*.45,a*.45,0,0,Math.PI*2),n.fill(),n.restore();n.restore()},i=512/6,a=512/6;for(let e=0;e<6;e++){let t=e%2*(i*.5),n=e%2==0?1:-1;for(let o=-1;o<=6;o++){let s=o*i+t+i*.25,c=e*a+a*.5;for(let e of[-512,0,512]){let t=s+e;t>=-24&&t<=536&&r(t,c,n)}}}let o=new ra(e);o.colorSpace=Re,o.wrapS=t,o.wrapT=t,o.repeat.set(9.5,5),o.anisotropy=8;let s=document.createElement(`canvas`);s.width=128,s.height=128;let c=s.getContext(`2d`),l=c.createImageData(128,128);for(let e=0;e<l.data.length;e+=4){let t=112+Math.floor(Math.random()*32);l.data[e]=t,l.data[e+1]=t,l.data[e+2]=t,l.data[e+3]=255}c.putImageData(l,0,0);let u=new ra(s);return u.wrapS=t,u.wrapT=t,u.repeat.set(24,12),{map:o,bump:u}}function qm(){let e=2048,t=1152,n=document.createElement(`canvas`),r=document.createElement(`canvas`),i=document.createElement(`canvas`);n.width=r.width=i.width=e,n.height=r.height=i.height=t;let a=n.getContext(`2d`),o=r.getContext(`2d`),s=i.getContext(`2d`),c=19841122,l=()=>(c^=c<<13,c^=c>>>17,c^=c<<5,(c>>>0&65535)/65536),u=(n,r)=>[(n+9)/18*e,(r+3.5)/10*t];a.fillStyle=`#332820`,a.fillRect(0,0,e,t),o.fillStyle=`rgb(138,138,138)`,o.fillRect(0,0,e,t),s.fillStyle=`rgb(128,128,128)`,s.fillRect(0,0,e,t);for(let n=0;n<t;n++){let t=Math.sin(n*.055)*9+Math.sin(n*.17+1.1)*5+Math.sin(n*.43)*2.5+(l()-.5)*6;a.fillStyle=`rgb(${Math.max(24,Math.min(78,Math.round(54+t)))},${Math.max(18,Math.min(64,Math.round(42+t*.82)))},${Math.max(14,Math.min(52,Math.round(32+t*.68)))})`,a.fillRect(0,n,e,1);let r=Math.max(105,Math.min(185,Math.round(142-t*1.4)));o.fillStyle=`rgb(${r},${r},${r})`,o.fillRect(0,n,e,1);let i=Math.max(108,Math.min(148,Math.round(128+t*.8)));s.fillStyle=`rgb(${i},${i},${i})`,s.fillRect(0,n,e,1)}for(let t of[-1.2,1.4,4.1]){let[,n]=u(0,t);a.fillStyle=`rgba(14, 10, 8, 0.35)`,a.fillRect(0,n,e,2),s.fillStyle=`rgb(76,76,76)`,s.fillRect(0,n,e,2)}let[d,f]=u(0,2.7),p=a.createRadialGradient(d,f,40,d,f,440);p.addColorStop(0,`rgba(128, 98, 70, 0.14)`),p.addColorStop(1,`rgba(128, 98, 70, 0)`),a.fillStyle=p,a.fillRect(d-440,f-440,880,880);let m=o.createRadialGradient(d,f,30,d,f,420);m.addColorStop(0,`rgba(84, 84, 84, 0.55)`),m.addColorStop(1,`rgba(84, 84, 84, 0)`),o.fillStyle=m,o.fillRect(d-420,f-420,840,840);let h=(e,t,n,r,i,c)=>{let u=e+Math.cos(n)*r,d=t+Math.sin(n)*r,f=(e+u)*.5+(l()-.5)*(r*.08),p=(t+d)*.5+(l()-.5)*(r*.08);a.save(),a.strokeStyle=`rgba(148, 120, 90, ${c.toFixed(3)})`,a.lineWidth=i,a.lineCap=`round`,a.beginPath(),a.moveTo(e,t),a.quadraticCurveTo(f,p,u,d),a.stroke(),a.restore(),o.save(),o.strokeStyle=`rgba(205, 205, 205, ${(c*2.2).toFixed(3)})`,o.lineWidth=i+.4,o.beginPath(),o.moveTo(e,t),o.quadraticCurveTo(f,p,u,d),o.stroke(),o.restore(),s.save(),s.strokeStyle=`rgba(72, 72, 72, 0.55)`,s.lineWidth=i,s.beginPath(),s.moveTo(e,t),s.quadraticCurveTo(f,p,u,d),s.stroke(),s.restore()};for(let[e,t,n,r,i,a]of[[-2.85,1.75,.22,118,1.3,.14],[-1.45,3.35,-.41,64,.9,.11],[1.65,1.85,.78,86,1.1,.12],[2.75,3.1,-.15,142,1.5,.13],[-3.6,2.7,1.12,48,.85,.1]]){let[o,s]=u(e,t);h(o,s,n,r,i,a)}let g=(e,t,n,r)=>{let[i,c]=u(e,t),l=i+Math.cos(n)*r,d=c+Math.sin(n)*r;a.save(),a.strokeStyle=`rgba(18, 12, 8, 0.34)`,a.lineWidth=.75,a.beginPath(),a.moveTo(i,c),a.lineTo(l,d),a.stroke(),a.strokeStyle=`rgba(155, 128, 96, 0.10)`,a.lineWidth=.6,a.beginPath(),a.moveTo(i+.6,c+.6),a.lineTo(l+.6,d+.6),a.stroke(),a.restore(),o.save(),o.strokeStyle=`rgba(195, 195, 195, 0.45)`,o.lineWidth=.9,o.beginPath(),o.moveTo(i,c),o.lineTo(l,d),o.stroke(),o.restore(),s.save(),s.strokeStyle=`rgb(44, 44, 44)`,s.lineWidth=.85,s.beginPath(),s.moveTo(i,c),s.lineTo(l,d),s.stroke(),s.restore()};for(let[e,t,n,r]of[[-2.05,2.72,.04,155],[-2.02,2.8,.05,128],[-1.92,2.66,.02,92],[-1.68,2.55,1.54,118],[-1.62,2.59,1.56,84],[1.38,2.22,-.08,134],[1.42,2.29,-.06,98],[1.72,2.15,.62,74],[1.82,2.86,.03,146]])g(e,t,n,r);for(let[e,t,n]of[[2.9,1.3,120]]){let[r,i]=u(e,t);a.save(),a.strokeStyle=`rgba(148, 120, 88, 0.11)`,a.lineWidth=1.6,a.beginPath(),a.arc(r,i,n,.3,1.45),a.stroke(),a.restore()}let _=(e,t,n,r,i,c)=>{let[d,f]=u(e,t);for(let e of[a,o,s])e.save(),e.translate(d,f),e.rotate(n);let p=e=>{let t=r/2,n=i/2;e.beginPath(),e.moveTo(-t,-n),e.lineTo(t,-n);for(let r=0;r<5;r++){-n+r/5*i;let a=-n+(r+.5)/5*i,o=-n+(r+1)/5*i;e.lineTo(t+4.5,a),e.lineTo(t,o)}e.lineTo(-t,n);for(let r=4;r>=0;r--){let a=-n+(r+.5)/5*i,o=-n+r/5*i;e.lineTo(-t-4.5,a),e.lineTo(-t,o)}e.closePath()};if(c)p(a),a.fillStyle=`rgba(210, 196, 158, 0.13)`,a.fill(),a.strokeStyle=`rgba(226, 214, 180, 0.17)`,a.lineWidth=1.1,a.stroke(),a.fillStyle=`rgba(238, 230, 206, 0.10)`,a.fillRect(-r*.48,-i*.44,r*.14,i*.88),p(o),o.fillStyle=`rgb(62, 62, 62)`,o.fill(),p(s),s.fillStyle=`rgb(140, 140, 140)`,s.fill();else{p(a),a.fillStyle=`rgba(176, 162, 136, 0.065)`,a.fill(),a.strokeStyle=`rgba(190, 176, 150, 0.12)`,a.lineWidth=1.4,a.stroke();for(let e=0;e<32;e++){let e=(l()-.5)*r*.96,t=(l()-.5)*i*.94;a.fillStyle=l()>.4?`rgba(194, 182, 158, 0.12)`:`rgba(24, 18, 12, 0.15)`,a.fillRect(e,t,1.8,1.4)}p(o),o.fillStyle=`rgb(202, 202, 202)`,o.fill(),p(s),s.fillStyle=`rgb(133, 133, 133)`,s.fill()}for(let e of[a,o,s])e.restore()};_(-2.45,2.55,-.34,114,28,!0),_(-1.78,1.9,.52,96,26,!1),_(2.12,2.48,-.58,108,26,!1);let[v,y]=u(1.55,2.92);a.save(),a.strokeStyle=`rgba(32, 74, 168, 0.48)`,a.lineWidth=2,a.lineCap=`round`,a.beginPath();for(let e=0;e<16;e++){let t=v+e*3.4,n=y+(e%2==0?-9:9)+(l()-.5)*3;e===0?a.moveTo(t,n):a.lineTo(t,n)}a.stroke(),a.restore();let[b,x]=u(-3.15,2.95);a.save(),a.strokeStyle=`rgba(176, 152, 122, 0.14)`,a.lineWidth=5.5,a.beginPath(),a.arc(b,x,52,.2,Math.PI*1.85),a.stroke(),a.restore(),o.save(),o.strokeStyle=`rgba(205, 205, 205, 0.55)`,o.lineWidth=6.5,o.beginPath(),o.arc(b,x,52,.2,Math.PI*1.85),o.stroke(),o.restore();let S=new ra(n);S.colorSpace=Re,S.anisotropy=8;let C=new ra(r);C.anisotropy=8;let w=new ra(i);return w.anisotropy=8,{color:S,roughness:C,bump:w}}function Jm(){let e=document.createElement(`canvas`);e.width=256,e.height=256;let t=e.getContext(`2d`),n=t.createRadialGradient(128,128,35.84,128,128,122.88);return n.addColorStop(0,`rgba(0, 0, 0, 0.92)`),n.addColorStop(.55,`rgba(0, 0, 0, 0.52)`),n.addColorStop(1,`rgba(0, 0, 0, 0.0)`),t.fillStyle=n,t.fillRect(0,0,256,256),new ra(e)}var Ym=class{ctx=null;noiseBuf=null;humGain=null;sidVoices=[null,null,null];sidBus=null;sidGlobalFilter=null;sidEchoWet=null;sidPulseWaves=null;sidRegs=new Uint8Array(25);enabled=!0;powered=!0;ensureContext(){if(!this.enabled)return null;if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return null;this.ctx=new e,this.noiseBuf=this.makeNoiseBuffer(this.ctx),this.setupHum(this.ctx)}return this.ctx.state===`suspended`&&this.ctx.resume().catch(()=>{}),this.ctx}makeNoiseBuffer(e){let t=Math.floor(e.sampleRate*.25),n=e.createBuffer(1,t,e.sampleRate),r=n.getChannelData(0);for(let e=0;e<t;e++)r[e]=Math.random()*2-1;return n}setupHum(e){let t=e.createOscillator();t.type=`sine`,t.frequency.value=100;let n=e.createOscillator();n.type=`triangle`,n.frequency.value=50;let r=e.createBiquadFilter();r.type=`lowpass`,r.frequency.value=160;let i=e.createGain();i.gain.value=this.powered&&this.enabled?.008:0,t.connect(r),n.connect(r),r.connect(i),i.connect(e.destination),t.start(),n.start(),this.humGain=i}setEnabled(e){if(this.enabled=e,this.ctx&&this.humGain){let t=this.ctx.currentTime;this.humGain.gain.cancelScheduledValues(t),this.humGain.gain.setTargetAtTime(e&&this.powered?.008:0,t,.04)}if(!e&&this.ctx){let e=this.ctx.currentTime;for(let t of this.sidVoices)t&&(t.gain.gain.cancelScheduledValues(e),t.gain.gain.setTargetAtTime(0,e,.02))}this.ctx&&(!e&&this.ctx.state===`running`?this.ctx.suspend().catch(()=>{}):e&&this.ctx.state===`suspended`&&this.ctx.resume().catch(()=>{}))}setPageVisible(e){this.ctx&&(!e&&this.ctx.state===`running`?this.ctx.suspend().catch(()=>{}):e&&this.enabled&&this.ctx.state===`suspended`&&this.ctx.resume().catch(()=>{}))}setPowered(e){this.powered=e;let t=this.ensureContext();if(!t)return;let n=t.currentTime;if(this.playSwitchClick(t,n,e?1:.85),e){let e=t.createOscillator();e.type=`sawtooth`,e.frequency.setValueAtTime(58,n),e.frequency.exponentialRampToValueAtTime(50,n+.55);let r=t.createBiquadFilter();r.type=`lowpass`,r.frequency.setValueAtTime(240,n),r.frequency.exponentialRampToValueAtTime(75,n+.55);let i=t.createGain();if(i.gain.setValueAtTime(1e-4,n),i.gain.linearRampToValueAtTime(.11,n+.02),i.gain.exponentialRampToValueAtTime(1e-4,n+.6),e.connect(r),r.connect(i),i.connect(t.destination),e.start(n),e.stop(n+.65),this.noiseBuf){let e=t.createBufferSource();e.buffer=this.noiseBuf;let r=t.createBiquadFilter();r.type=`bandpass`,r.frequency.value=4200,r.Q.value=1.8;let i=t.createGain();i.gain.setValueAtTime(1e-4,n+.04),i.gain.linearRampToValueAtTime(.025,n+.08),i.gain.exponentialRampToValueAtTime(1e-4,n+.28),e.connect(r),r.connect(i),i.connect(t.destination),e.start(n+.04)}this.humGain&&this.humGain.gain.setTargetAtTime(.008,n+.25,.2)}else{let e=t.createOscillator();e.type=`sine`,e.frequency.setValueAtTime(6200,n),e.frequency.exponentialRampToValueAtTime(1400,n+.14);let r=t.createGain();r.gain.setValueAtTime(.018,n),r.gain.exponentialRampToValueAtTime(1e-4,n+.16),e.connect(r),r.connect(t.destination),e.start(n),e.stop(n+.18),this.humGain&&this.humGain.gain.setTargetAtTime(0,n,.04),this.silenceSid()}}playSwitchClick(e,t,n=1){if(!this.noiseBuf)return;let r=e.createBufferSource();r.buffer=this.noiseBuf;let i=e.createBiquadFilter();i.type=`bandpass`,i.frequency.value=1100*n,i.Q.value=2;let a=e.createGain();a.gain.setValueAtTime(.14,t),a.gain.exponentialRampToValueAtTime(1e-4,t+.028),r.connect(i),i.connect(a),a.connect(e.destination),r.start(t),r.stop(t+.032)}playKey(e){let t=this.ensureContext();if(!t||!this.noiseBuf)return;let n=t.currentTime,r=e===` `,i=e===`Enter`,a=.92+Math.random()*.16,o=t.createBufferSource();o.buffer=this.noiseBuf;let s=t.createBiquadFilter();s.type=`bandpass`,s.frequency.value=(r?950:i?1250:1750)*a,s.Q.value=1.6;let c=t.createGain();c.gain.setValueAtTime(i?.065:r?.055:.042,n),c.gain.exponentialRampToValueAtTime(1e-4,n+.018),o.connect(s),s.connect(c),c.connect(t.destination),o.start(n),o.stop(n+.022);let l=t.createOscillator();l.type=`triangle`,l.frequency.setValueAtTime((r?150:i?185:240)*a,n),l.frequency.exponentialRampToValueAtTime(85,n+.025);let u=t.createGain();u.gain.setValueAtTime(r?.045:.025,n),u.gain.exponentialRampToValueAtTime(1e-4,n+.028),l.connect(u),u.connect(t.destination),l.start(n),l.stop(n+.03)}playHatch(e){let t=this.ensureContext();t&&this.playSwitchClick(t,t.currentTime,e?1.35:.9)}playPageFlip(){let e=this.ensureContext();if(!e||!this.noiseBuf)return;let t=e.currentTime,n=e.createBufferSource();n.buffer=this.noiseBuf;let r=e.createBiquadFilter();r.type=`bandpass`,r.frequency.setValueAtTime(1600,t),r.frequency.exponentialRampToValueAtTime(3400,t+.09),r.Q.value=1.2;let i=e.createGain();i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(.055,t+.025),i.gain.exponentialRampToValueAtTime(1e-4,t+.12),n.connect(r),r.connect(i),i.connect(e.destination),n.start(t),n.stop(t+.14)}playBicClick(){let e=this.ensureContext();if(!e||!this.noiseBuf)return;let t=e.currentTime,n=(t,n,r)=>{let i=e.createBufferSource();i.buffer=this.noiseBuf;let a=e.createBiquadFilter();a.type=`bandpass`,a.frequency.value=n,a.Q.value=3.2;let o=e.createGain();o.gain.setValueAtTime(r,t),o.gain.exponentialRampToValueAtTime(1e-4,t+.014),i.connect(a),a.connect(o),o.connect(e.destination),i.start(t),i.stop(t+.018)};n(t,3100,.11),n(t+.032,2250,.14)}playLampSwitch(e){let t=this.ensureContext();t&&this.playSwitchClick(t,t.currentTime,e?1.45:1.05)}unlock(){this.ensureContext()}playClockTick(e=0,t=!1){if(!this.enabled)return;t&&this.ensureContext();let n=this.ctx;if(!n||n.state!==`running`||!this.noiseBuf)return;let r=n.currentTime,i=e%2==0,a=n.createBufferSource();a.buffer=this.noiseBuf;let o=n.createBiquadFilter();o.type=`bandpass`,o.frequency.value=i?3300:2850,o.Q.value=3.8;let s=n.createGain();s.gain.setValueAtTime(i?.024:.02,r),s.gain.exponentialRampToValueAtTime(1e-4,r+.011),a.connect(o),o.connect(s),s.connect(n.destination),a.start(r),a.stop(r+.014);let c=n.createOscillator();c.type=`triangle`,c.frequency.setValueAtTime(i?690:610,r),c.frequency.exponentialRampToValueAtTime(240,r+.014);let l=n.createGain();l.gain.setValueAtTime(i?.014:.011,r),l.gain.exponentialRampToValueAtTime(1e-4,r+.015),c.connect(l),l.connect(n.destination),c.start(r),c.stop(r+.018)}playFloppyLatch(e){let t=this.ensureContext();if(!t)return;let n=t.currentTime;this.playSwitchClick(t,n,e?.72:1.15),this.playSwitchClick(t,n+.06,e?1.2:.85)}playDiskSeek(e){let t=this.ensureContext();if(!t||!this.noiseBuf)return;let n=t.currentTime,r=t.createOscillator();r.type=`sawtooth`,r.frequency.value=62;let i=t.createBiquadFilter();i.type=`lowpass`,i.frequency.value=180;let a=t.createGain(),o=e===`error`?.45:.88;a.gain.setValueAtTime(1e-4,n),a.gain.linearRampToValueAtTime(.028,n+.06),a.gain.setValueAtTime(.026,n+o-.1),a.gain.exponentialRampToValueAtTime(1e-4,n+o),r.connect(i),i.connect(a),a.connect(t.destination),r.start(n),r.stop(n+o+.02);let s=e===`error`?[.02,.05,.08,.11,.14,.17,.2]:e===`write`?[.04,.1,.15,.26,.34,.41,.52,.6,.68]:[.03,.09,.14,.22,.33,.42,.5,.62,.72,.78];for(let r=0;r<s.length;r++){let i=n+s[r],a=t.createOscillator();a.type=`square`,a.frequency.setValueAtTime(e===`error`?110:145+r%3*18,i),a.frequency.exponentialRampToValueAtTime(75,i+.024);let o=t.createBiquadFilter();o.type=`bandpass`,o.frequency.value=e===`error`?420:620,o.Q.value=2.4;let c=t.createGain();c.gain.setValueAtTime(e===`error`?.085:.048,i),c.gain.exponentialRampToValueAtTime(1e-4,i+.026),a.connect(o),o.connect(c),c.connect(t.destination),a.start(i),a.stop(i+.03)}}silenceSid(){if(this.ctx){let e=this.ctx.currentTime;for(let t of this.sidVoices)t&&(t.gain.gain.cancelScheduledValues(e),t.gain.gain.setTargetAtTime(0,e,.015));this.sidEchoWet&&(this.sidEchoWet.gain.cancelScheduledValues(e),this.sidEchoWet.gain.setTargetAtTime(0,e,.03))}this.sidRegs[4]&=-2,this.sidRegs[11]&=-2,this.sidRegs[18]&=-2}ensureSidBus(e){if(!this.sidBus){let t=e.createGain();t.gain.value=1,t.connect(e.destination);let n=e.createDelay(.6);n.delayTime.value=.27;let r=e.createBiquadFilter();r.type=`lowpass`,r.frequency.value=1450;let i=e.createGain();i.gain.value=.34;let a=e.createGain();a.gain.value=.28,t.connect(n),n.connect(r),r.connect(i),i.connect(n),r.connect(a),a.connect(e.destination),this.sidBus=t,this.sidEchoWet=a;let o=e.createBiquadFilter();o.type=`lowpass`,o.frequency.value=2400,o.Q.value=1.4,o.connect(t),this.sidGlobalFilter=o}return this.sidBus}getSidPulseWave(e,t){if(!this.sidPulseWaves){this.sidPulseWaves=[];for(let t=0;t<16;t++){let n=.06+t/15*.44,r=new Float32Array(33),i=new Float32Array(33);for(let e=1;e<=32;e++)i[e]=2/(e*Math.PI)*Math.sin(e*Math.PI*n);this.sidPulseWaves.push(e.createPeriodicWave(r,i))}}let n=t>.5?1-t:t,r=Math.max(0,Math.min(15,Math.round((n-.06)/.44*15)));return this.sidPulseWaves[r]}updateSidGlobalFilter(e){this.ensureSidBus(e);let t=this.sidGlobalFilter;if(!t)return;let n=e.currentTime,r=40*300**((this.sidRegs[21]&7|this.sidRegs[22]<<3)/2047),i=this.sidRegs[23]>>4&15,a=this.sidRegs[24]&112;t.type=a&16?`lowpass`:a&32?`bandpass`:a&64?`highpass`:`lowpass`,t.frequency.setTargetAtTime(Math.max(40,Math.min(12e3,r)),n,.01),t.Q.setTargetAtTime(.7+i*.75,n,.01);let o=this.sidRegs[23]&7;for(let e=0;e<3;e++){let n=this.sidVoices[e];if(!n||!this.sidBus)continue;let r=!!(o&1<<e);r!==n.routedToGlobalFilter&&(n.gain.disconnect(),n.gain.connect(r?t:this.sidBus),n.routedToGlobalFilter=r)}}ensureSidVoice(e,t){let n=this.sidVoices[t];if(!n){let r=this.ensureSidBus(e),i=e.createOscillator(),a=e.createBiquadFilter();a.type=`lowpass`,a.frequency.value=t===1?1100:2200,a.Q.value=1.6;let o=e.createGain();o.gain.value=0;let s=!!(this.sidRegs[23]&1<<t)&&!!this.sidGlobalFilter;i.connect(a),a.connect(o),o.connect(s&&this.sidGlobalFilter?this.sidGlobalFilter:r),i.start(),n={osc:i,filter:a,gain:o,routedToGlobalFilter:s,lastPwBucket:-1},this.sidVoices[t]=n}return n}triggerSidNoise(e,t,n,r){if(!this.noiseBuf)return;let i=this.ensureSidBus(e),a=e.currentTime,o=e.createBufferSource();o.buffer=this.noiseBuf;let s=e.createBiquadFilter();s.type=`bandpass`,s.frequency.value=Math.max(350,Math.min(4200,t*1.1)),s.Q.value=.85;let c=e.createGain();c.gain.setValueAtTime(Math.max(1e-4,n*.72),a),c.gain.exponentialRampToValueAtTime(1e-4,a+Math.max(.04,Math.min(.26,r))),o.connect(s),s.connect(c),c.connect(i),o.start(a),o.stop(a+Math.max(.05,Math.min(.28,r))+.01)}sidPoke(e,t){if(e<0||e>=25)return;let n=this.sidRegs[e];this.sidRegs[e]=t&255;let r=this.ensureContext();if(!r||!this.powered)return;let i=r.currentTime,a=(this.sidRegs[24]&15)/15;if(this.sidEchoWet&&a>0&&this.sidEchoWet.gain.setTargetAtTime(.28,i,.05),e>=21&&e<=23){this.updateSidGlobalFilter(r);return}if(e===24){this.updateSidGlobalFilter(r);for(let e=0;e<3;e++){let t=e*7,n=this.sidRegs[t+4],r=this.sidVoices[e];r&&n&1&&!(n&128)&&(r.gain.gain.cancelScheduledValues(i),r.gain.gain.setTargetAtTime(a*.11,i,.015))}return}let o=Math.floor(e/7),s=o*7,c=e-s,l=this.sidRegs[s]|this.sidRegs[s+1]<<8,u=Math.max(24,Math.min(8e3,l*.06097)),d=this.sidRegs[s+4],f=!!(d&1),p=!!(d&128),m=this.ensureSidVoice(r,o);if(!p){if(d&64){let e=this.sidRegs[s+2]|(this.sidRegs[s+3]&15)<<8;if(e>0&&e<4095){let t=e/4096,n=t>.5?1-t:t,i=Math.max(0,Math.min(15,Math.round((n-.06)/.44*15)));m.lastPwBucket!==i&&(m.osc.setPeriodicWave(this.getSidPulseWave(r,t)),m.lastPwBucket=i)}else m.lastPwBucket!==-2&&(m.osc.type=`square`,m.lastPwBucket=-2)}else m.lastPwBucket=-1,d&32?m.osc.type=`sawtooth`:d&16?m.osc.type=`triangle`:m.osc.type=`square`;m.osc.frequency.setTargetAtTime(u,i,.003)}if(c===4){let e=!!(n&1),t=this.sidRegs[s+5],c=this.sidRegs[s+6],l=t>>4&15,d=t&15,h=(c>>4&15)/15,g=c&15,_=t!==0||c!==0,v=a*(o===0?.11:o===1?.1:.075),y=.005+l/15*.18,b=_?.045+d/15*.72:.32,x=_?v*h:v*.8,S=_?.035+g/15*.5:.045;m.gain.gain.cancelScheduledValues(i),p?(m.gain.gain.setTargetAtTime(0,i,.005),f&&!e&&v>5e-4&&this.triggerSidNoise(r,u,v,b)):f&&!e?(m.gain.gain.setValueAtTime(1e-4,i),m.gain.gain.linearRampToValueAtTime(Math.max(1e-4,v),i+y),m.gain.gain.exponentialRampToValueAtTime(Math.max(1e-4,x),i+y+b),_&&h===0&&m.gain.gain.setValueAtTime(0,i+y+b+.01)):f||m.gain.gain.setTargetAtTime(0,i,S*.3)}}playJoystickClick(e=!1){let t=this.ensureContext();if(!t)return;let n=t.currentTime,r=t.createOscillator();r.type=`triangle`,r.frequency.setValueAtTime(e?920:540,n),r.frequency.exponentialRampToValueAtTime(e?260:150,n+.028);let i=t.createGain();if(i.gain.setValueAtTime(1e-4,n),i.gain.linearRampToValueAtTime(e?.095:.075,n+.003),i.gain.exponentialRampToValueAtTime(1e-4,n+.032),r.connect(i),i.connect(t.destination),r.start(n),r.stop(n+.036),this.noiseBuf){let r=t.createBufferSource();r.buffer=this.noiseBuf;let i=t.createBiquadFilter();i.type=`bandpass`,i.frequency.value=e?2900:1850,i.Q.value=2.4;let a=t.createGain();a.gain.setValueAtTime(1e-4,n),a.gain.linearRampToValueAtTime(e?.065:.05,n+.002),a.gain.exponentialRampToValueAtTime(1e-4,n+.022),r.connect(i),i.connect(a),a.connect(t.destination),r.start(n),r.stop(n+.026)}}playEchoFanfare(){let e=this.ensureContext();if(!e)return;let t=e.currentTime,n=[523.25,659.25,783.99,987.77,1046.5,1318.51,1567.98];n.forEach((r,i)=>{let a=t+i*.072,o=i===n.length-1,s=o?.42:.12,c=e.createOscillator();c.type=i%2==0?`square`:`triangle`,c.frequency.setValueAtTime(r,a);let l=e.createBiquadFilter();l.type=`lowpass`,l.frequency.setValueAtTime(2800,a);let u=e.createGain();u.gain.setValueAtTime(1e-4,a),u.gain.linearRampToValueAtTime(o?.075:.06,a+.008),u.gain.exponentialRampToValueAtTime(1e-4,a+s),c.connect(l),l.connect(u),u.connect(e.destination),c.start(a),c.stop(a+s+.02)})}playFireworkPop(){if(!this.enabled)return;let e=this.ctx;if(!e||e.state!==`running`||!this.noiseBuf)return;let t=e.currentTime,n=e.createOscillator();n.type=`sine`,n.frequency.setValueAtTime(140+Math.random()*45,t),n.frequency.exponentialRampToValueAtTime(42,t+.14);let r=e.createGain();r.gain.setValueAtTime(.08,t),r.gain.exponentialRampToValueAtTime(1e-4,t+.15),n.connect(r),r.connect(e.destination),n.start(t),n.stop(t+.17);let i=e.createBufferSource();i.buffer=this.noiseBuf;let a=e.createBiquadFilter();a.type=`bandpass`,a.frequency.value=1400+Math.random()*1400,a.Q.value=1.2;let o=e.createGain();o.gain.setValueAtTime(.065,t),o.gain.exponentialRampToValueAtTime(1e-4,t+.18),i.connect(a),a.connect(o),o.connect(e.destination),i.start(t),i.stop(t+.2)}};new URLSearchParams(location.search).has(`clean`)&&document.body.classList.add(`clean`);var Xm=document.querySelector(`#c`),Zm=document.querySelector(`#crt-fullscreen`),Qm=document.querySelector(`#crt-fs-canvas`).getContext(`2d`),$m=document.querySelector(`#touch-kbd`),eh=document.querySelector(`#btn-esc`),th=document.querySelector(`#btn-focus`),nh=document.querySelector(`#btn-sound`),rh=document.querySelector(`#btn-paper`),ih=document.querySelector(`#paper-view`),ah=document.querySelector(`#paper-img`),oh=document.querySelector(`#paper-close`),sh=document.querySelector(`#toast`),ch=null;function lh(e,t=1600){sh.textContent=e,sh.classList.add(`show`),ch!==null&&window.clearTimeout(ch),ch=window.setTimeout(()=>{sh.classList.remove(`show`),ch=null},t)}var uh=new Ym,dh=new Vm(()=>uh.playFireworkPop()),fh=new zd,ph=new Qd,mh=new Gf,hh=new bf(fh,{disk:ph,onSidPoke:(e,t)=>uh.sidPoke(e,t),onSidSilence:()=>uh.silenceSid(),onDiskActivity:e=>{mh.setActivity(e),e!==`idle`&&uh.playDiskSeek(e)},onEchoAchieved:e=>{dh.celebrate(),uh.playEchoFanfare(),lh(`ECHO! "${e.length>18?`${e.slice(0,18)}…`:e}" — nice work!`,3400)}}),gh=new Md({canvas:Xm,antialias:!0,powerPreference:`high-performance`});gh.setPixelRatio(Math.min(window.devicePixelRatio,2)),gh.setSize(window.innerWidth,window.innerHeight),gh.shadowMap.enabled=!0,gh.shadowMap.type=1,gh.toneMapping=0;var _h=new Um(window.innerWidth,window.innerHeight,Math.min(window.devicePixelRatio,2)),vh=new Fn;vh.background=new q(855051),vh.fog=new Pn(855051,.026);var yh=new Us(34,window.innerWidth/window.innerHeight,.1,60),bh=!1,xh=new W,Sh=new W,Ch=new W,wh=new W,Th={x:0,y:0},Eh={x:0,y:0},Dh=new W,Oh=new W,kh=!1;function Ah(e){let t=Math.max(1,window.innerWidth),n=Math.max(1,window.innerHeight),r=t/n,i=t<640,a=!e&&r<.85;if(e)Sh.set(0,1.98,1),xh.set(0,2.02,4.2);else if(kh&&i){let e=window.visualViewport,t=e?.height??n,i=e?.offsetTop??0,a=Math.tan(Ot.degToRad(yh.fov*.5)),o=1.15,s=Math.max(140,t-84-52),c=s/n,l=1.62/(a*r),u=1.19/(a*c),d=Math.max(l,u),f=2.02-(1-2*(i+84+s*.5)/n)*d*a;Sh.set(0,f,o),xh.set(0,f,o+d)}else if(a){let e=Math.max(.84,Math.min(1.12,.48/Math.max(.38,r)));Sh.set(.1,1.66,.35),xh.set(.28,3.65,18.2*e)}else{let e=r<1.5?Math.min(1.85,1.5/Math.max(.85,r)):1;Sh.set(.16,1.7,.3),xh.set(.48*Math.min(1.25,e),3.02*e**.28,8.62*e)}}Ah(!1),Ch.copy(xh),wh.copy(Sh),yh.position.copy(Ch),yh.lookAt(wh);var jh=new Ff(fh.canvas);vh.add(jh.root),vh.add(mh.root);var Mh=new dm(()=>{Bh.push(...Mh.interactiveMeshes)});vh.add(Mh.root);var Nh=new Zf;vh.add(Nh.root);var Ph=!1,Fh=new op;vh.add(Fh.root);var Ih=new mm(e=>uh.playClockTick(e));vh.add(Ih.root);var Lh=new Mm;vh.add(Lh.root);var Rh=new Em(Lh.cableEntryWorld);vh.add(Rh.root);var zh=Gm();vh.add(zh.group),vh.add(_m()),vh.add(dh.root);var Bh=[...jh.interactiveMeshes,...mh.interactiveMeshes,...Mh.interactiveMeshes,...Rh.interactiveMeshes,...Lh.interactiveMeshes,Nh.hitMesh,Fh.hitMesh,Ih.hitMesh,zh.wallMesh],Vh=new js(14077892,2366743,.34);vh.add(Vh);var Hh=new Xs(16770238,1.45);Hh.position.set(-4.2,6.8,4.8),Hh.castShadow=!0,Hh.shadow.mapSize.set(2048,2048),Hh.shadow.camera.near=2,Hh.shadow.camera.far=19;var Uh=4.8;Hh.shadow.camera.left=-4.8,Hh.shadow.camera.right=Uh,Hh.shadow.camera.top=Uh,Hh.shadow.camera.bottom=-4.8,Hh.shadow.bias=-4e-4,Hh.shadow.normalBias=.025,Hh.shadow.radius=3.5,vh.add(Hh);var Wh=new Xs(10993898,.58);Wh.position.set(4.5,4.4,-5.2),vh.add(Wh);var Gh=new Xs(15063236,.38);Gh.position.set(4.2,2.6,4.6),vh.add(Gh);var Kh=1,qh=new _c,Jh=new U,Yh={x:0,y:0},Xh=null,Zh=null,Qh=0,$h=``,eg=Xm.getBoundingClientRect(),tg=new Set,ng=!1,rg=new W;function ig(e){$h!==e&&($h=e,Xm.style.cursor=e)}function ag(){Xh&&(Zh!==null&&Xm.hasPointerCapture(Zh)&&Xm.releasePointerCapture(Zh),Xh=null,Zh=null,ig(`default`))}function og(e,t){let n=eg;Jh.x=(e-n.left)/n.width*2-1,Jh.y=-((t-n.top)/n.height)*2+1,qh.setFromCamera(Jh,yh);let r=qh.intersectObjects(Bh,!1);for(let e of r){let t=e.object.userData.hit;if(t&&(t.kind!==`knob`||jh.hatchOpen))return rg.copy(e.point),t}return null}Xm.addEventListener(`pointerdown`,e=>{if(uh.unlock(),e.pointerType===`mouse`&&e.button!==0)return;if(tg.add(e.pointerId),tg.size>1){ng=!0;return}ng=!1,Yh={x:e.clientX,y:e.clientY};let t=og(e.clientX,e.clientY);t?.kind===`knob`&&t.knob&&(Xh=t.knob,Zh=e.pointerId,Qh=e.clientY,Xm.setPointerCapture(e.pointerId),ig(`ns-resize`))}),window.addEventListener(`pointermove`,e=>{if(e.pointerType!==`touch`){let t=(e.clientX/Math.max(1,window.innerWidth)-.5)*2,n=(e.clientY/Math.max(1,window.innerHeight)-.5)*2;Th.x=Math.max(-1,Math.min(1,t)),Th.y=Math.max(-1,Math.min(1,n))}}),Xm.addEventListener(`pointermove`,e=>{if(Xh){let t=Qh-e.clientY;Qh=e.clientY,jh.adjustKnob(Xh,t*.0045)}else if(e.buttons===0&&e.pointerType===`mouse`){let t=og(e.clientX,e.clientY);Nh.setHovered(t?.kind===`paper`),Fh.setHovered(t?.kind===`pen`),t?.kind===`power`||t?.kind===`hatch`||t?.kind===`paper`||t?.kind===`drive`||t?.kind===`pen`||t?.kind===`lamp`||t?.kind===`clock`||t?.kind===`key`||t?.kind===`joystick`||t?.kind===`joystick-fire`?ig(`pointer`):t?.kind===`knob`?ig(`ns-resize`):t?.kind===`screen`?ig(`text`):ig(`default`)}}),Xm.addEventListener(`pointerleave`,()=>{Nh.setHovered(!1),Fh.setHovered(!1),Th.x=0,Th.y=0}),Xm.addEventListener(`pointercancel`,e=>{tg.delete(e.pointerId),ag()}),Xm.addEventListener(`lostpointercapture`,()=>{ag()});var sg={1:`!`,2:`"`,3:`#`,4:`$`,5:`%`,6:`&`,7:`'`,8:`(`,9:`)`,":":`[`,";":`]`,",":`<`,".":`>`,"/":`?`},cg=!1,lg=!1;Xm.addEventListener(`click`,()=>{lg&&(lg=!1,_g())}),Xm.addEventListener(`pointerup`,e=>{if(tg.delete(e.pointerId),e.pointerType===`mouse`&&e.button!==0)return;if(Xh){ag();return}if(ng||Math.hypot(e.clientX-Yh.x,e.clientY-Yh.y)>6)return;let t=og(e.clientX,e.clientY);if(!t){document.activeElement===$m&&$m.blur();return}let n=document.activeElement===$m;if(t.kind!==`screen`&&t.kind!==`key`&&n&&$m.blur(),t.kind===`power`){let e=jh.togglePower();uh.setPowered(e)}else if(t.kind===`hatch`){let e=jh.toggleHatch();uh.playHatch(e)}else if(t.kind===`drive`){let e=mh.toggleDisk();ph.inserted=e,uh.playFloppyLatch(e)}else if(t.kind===`pen`)Fh.clickNextColor(),uh.playBicClick();else if(t.kind===`lamp`){let e=Mh.toggle();uh.playLampSwitch(e)}else if(t.kind===`clock`){let e=Ih.toggleTickSound();e&&uh.playClockTick(0,!0),lh(e?`Clock tick on`:`Clock tick off`)}else if(t.kind===`key`){if(e.pointerType===`touch`)lg=!0,_g();else if(Rh.triggerKey(t.key),uh.playKey(t.key),t.key===`Shift`)cg=!cg;else{let e=cg?sg[t.key]??t.key:t.key;cg=!1,hh.pulseMatrixKey(e),hh.handleKey(e,!1,!1)}}else if(t.kind===`joystick`){let e=Lh.root.worldToLocal(rg.clone()),t=Math.abs(e.x)>=Math.abs(e.z)?e.x>=0?1:-1:0,n=Math.abs(e.z)>Math.abs(e.x)?e.z>=0?1:-1:0;Lh.nudge(t===0&&n===0?1:t,n,.22),uh.playJoystickClick(!1),t<0?hh.pulseJoystickBit(2):t>0?hh.pulseJoystickBit(3):n<0?hh.pulseJoystickBit(0):n>0&&hh.pulseJoystickBit(1),hh.running&&(t<0?hh.handleKey(`a`,!1,!1):t>0?hh.handleKey(`d`,!1,!1):n<0?hh.handleKey(`w`,!1,!1):n>0&&hh.handleKey(`s`,!1,!1))}else t.kind===`joystick-fire`?(Lh.pressFire(!1),uh.playJoystickClick(!0),hh.pulseJoystickBit(4),hh.running&&hh.handleKey(` `,!1,!1)):t.kind===`paper`?ug(ih.hidden):t.kind===`wallpaper`?n||zh.cycleWallpaper():t.kind===`screen`&&e.pointerType===`touch`&&(lg=!0,_g())}),Xm.addEventListener(`dblclick`,e=>{og(e.clientX,e.clientY)?.kind===`screen`&&Sg(!bh)}),Zm.addEventListener(`dblclick`,()=>{Sg(!1)}),Zm.addEventListener(`pointerdown`,e=>{uh.unlock(),e.pointerType===`touch`&&_g()});function ug(e){e&&!Ph&&(Ph=!0,ah.src=Nh.canvas.toDataURL(`image/png`)),ih.hidden=!e,Nh.root.visible=!e,rh.setAttribute(`aria-pressed`,String(e)),uh.playPageFlip()}oh.addEventListener(`click`,()=>{ug(!1),oh.blur()});function dg(){let e=hh.exportListing();if(!e){lh(`No program to copy`);return}let t=e.split(`
`).length;navigator.clipboard?.writeText(e).then(()=>lh(`Copied ${t} ${t===1?`line`:`lines`}`),()=>lh(`Clipboard unavailable`))}window.addEventListener(`copy`,e=>{if(window.getSelection()?.toString())return;let t=hh.exportListing();if(!t)return;e.preventDefault(),e.clipboardData?.setData(`text/plain`,t);let n=t.split(`
`).length;lh(`Copied ${n} ${n===1?`line`:`lines`}`)});var fg=0;function pg(e){if(!e)return;fg=performance.now();let t=hh.pasteText(e);t>0&&(uh.playKey(`Enter`),t>1&&lh(`Pasted ${t} lines`))}window.addEventListener(`paste`,e=>{let t=e.clipboardData?.getData(`text/plain`);t&&(e.preventDefault(),pg(t))}),window.addEventListener(`keydown`,e=>{if(uh.unlock(),e.metaKey&&!e.ctrlKey&&!e.altKey&&e.key.toLowerCase()===`c`||e.ctrlKey&&e.shiftKey&&!e.metaKey&&e.key.toLowerCase()===`c`){e.preventDefault(),dg();return}if((e.metaKey||e.ctrlKey)&&!e.altKey&&e.key.toLowerCase()===`v`){let e=performance.now();window.setTimeout(()=>{fg>=e||navigator.clipboard?.readText().then(pg).catch(()=>{})},35);return}if(e.metaKey)return;if(document.activeElement===$m){(e.key===`Enter`||e.key===`Backspace`||e.key===`Escape`)&&(e.preventDefault(),vg(e.key),gg());return}if(e.key===`Escape`&&!hh.running&&!ih.hidden){ug(!1),e.preventDefault();return}(e.key===` `||e.key===`Backspace`||e.key===`Enter`||e.key===`Escape`||e.key===`Home`||!e.altKey&&e.key.startsWith(`Arrow`)||e.ctrlKey&&(e.key===`l`||e.key===`L`||e.key===`c`||e.key===`C`))&&e.preventDefault(),document.activeElement instanceof HTMLButtonElement&&document.activeElement.blur(),(e.key===`F1`||e.key===`F3`||e.key===`F5`||e.key===`F7`)&&e.preventDefault(),hh.setMatrixKey(e.key,!0);let t=hh.handleKey(e.key,e.ctrlKey,e.metaKey);Rh.triggerKey(e.key);let n=hh.running||hh.cpuRunning;e.key===`ArrowLeft`||n&&e.key.toLowerCase()===`a`?(Lh.nudge(-1,0),hh.setJoystickBit(2,!0)):e.key===`ArrowRight`||n&&e.key.toLowerCase()===`d`?(Lh.nudge(1,0),hh.setJoystickBit(3,!0)):e.key===`ArrowUp`||n&&e.key.toLowerCase()===`w`?(Lh.nudge(0,-1),hh.setJoystickBit(0,!0)):e.key===`ArrowDown`||n&&e.key.toLowerCase()===`s`?(Lh.nudge(0,1),hh.setJoystickBit(1,!0)):e.key===` `&&n&&(Lh.pressFire(!1),hh.setJoystickBit(4,!0)),t&&uh.playKey(e.key)}),window.addEventListener(`keyup`,e=>{hh.setMatrixKey(e.key,!1);let t=e.key.toLowerCase();e.key===`ArrowUp`||t===`w`?hh.setJoystickBit(0,!1):e.key===`ArrowDown`||t===`s`?hh.setJoystickBit(1,!1):e.key===`ArrowLeft`||t===`a`?hh.setJoystickBit(2,!1):e.key===`ArrowRight`||t===`d`?hh.setJoystickBit(3,!1):e.key===` `&&hh.setJoystickBit(4,!1)}),window.addEventListener(`blur`,()=>{hh.clearMatrixKeys();for(let e=0;e<5;e++)hh.setJoystickBit(e,!1)});var mg=` `,hg=0;function gg(){$m.value=mg;try{$m.setSelectionRange(1,1)}catch{}}function _g(){gg(),$m.focus({preventScroll:!0});try{$m.setSelectionRange(1,1)}catch{}}function vg(e){let t=performance.now();t-hg<25||(hg=t,Rh.triggerKey(e),hh.handleKey(e,!1,!1)&&uh.playKey(e))}$m.addEventListener(`focus`,()=>{kh=!0,gg(),eh.hidden=!1,yg(),Ah(bh)}),$m.addEventListener(`blur`,()=>{kh=!1,eh.hidden=!0,document.documentElement.style.setProperty(`--vv-bottom`,`${window.innerHeight}px`),Ah(bh)}),$m.addEventListener(`beforeinput`,e=>{e.inputType===`insertLineBreak`||e.inputType===`insertParagraph`?(e.preventDefault(),vg(`Enter`),gg()):e.inputType===`deleteContentBackward`&&(e.preventDefault(),vg(`Backspace`),gg())}),$m.addEventListener(`input`,()=>{let e=$m.value;if(e.length===0){vg(`Backspace`),gg();return}let t=e.startsWith(mg)?e.slice(1):e.endsWith(mg)?e.slice(0,-1):e;if(t.length>0)for(let e of t)e===`
`||e===`\r`?vg(`Enter`):(Rh.triggerKey(e),hh.handleKey(e,!1,!1)&&uh.playKey(e));gg()}),eh.addEventListener(`pointerdown`,e=>{e.preventDefault(),uh.unlock(),vg(`Escape`)});function yg(){let e=window.visualViewport,t=e?Math.round(e.offsetTop+e.height):window.innerHeight;document.documentElement.style.setProperty(`--vv-bottom`,`${t}px`),Ah(bh)}window.visualViewport?.addEventListener(`resize`,yg),window.visualViewport?.addEventListener(`scroll`,yg);var bg=-1;function xg(e=!1){if((bh||e)&&(Qm.drawImage(fh.canvas,0,0),e||fh.borderColor!==bg)){bg=fh.borderColor;let[e,t,n]=Nd[fh.borderColor];Zm.style.backgroundColor=`rgb(${e}, ${t}, ${n})`}}function Sg(e){bh=e,th.setAttribute(`aria-pressed`,String(e)),Zm.classList.toggle(`open`,e),Zm.setAttribute(`aria-hidden`,String(!e)),e&&xg(!0),Ah(e)}th.addEventListener(`click`,()=>{Sg(!bh),th.blur()}),nh.addEventListener(`click`,()=>{let e=!uh.enabled;uh.setEnabled(e),nh.setAttribute(`aria-pressed`,String(e)),nh.blur()}),rh.addEventListener(`click`,()=>{ug(ih.hidden),rh.blur()});function Cg(){let e=window.innerWidth,t=window.innerHeight,n=Math.min(window.devicePixelRatio,2);yh.aspect=e/t,yh.updateProjectionMatrix(),gh.setPixelRatio(n),gh.setSize(e,t),_h.resize(e,t,n),eg=Xm.getBoundingClientRect(),Ah(bh)}window.addEventListener(`resize`,Cg),document.addEventListener(`visibilitychange`,()=>{uh.setPageVisible(!document.hidden)});var wg=performance.now(),Tg=wg;function Eg(e){requestAnimationFrame(Eg);let t=Math.min(.05,(e-wg)/1e3);wg=e;let n=(e-Tg)/1e3;hh.step(18,t),fh.tick(t),fh.render()&&(jh.markScreenDirty(),xg(!1)),jh.update(t,n,fh.getScreenGlowColor()),mh.update(t,n),Mh.update(t),Nh.update(t),Fh.update(t),Ih.update(),Rh.update(t),Lh.update(t),dh.update(t);let r=+!!Mh.lit;Kh+=(r-Kh)*Math.min(1,t*14),Hh.intensity=.16+Kh*1.28,Gh.intensity=.08+Kh*.3,Vh.intensity=.12+Kh*.22;let i=Math.min(1,t*3.4),a=bh||kh?0:Th.x,o=bh||kh?0:Th.y;Eh.x+=(a-Eh.x)*i,Eh.y+=(o-Eh.y)*i,Dh.set(xh.x+Eh.x*.24,xh.y-Eh.y*.1,xh.z-Math.abs(Eh.x)*.02),Oh.set(Sh.x+Eh.x*.05,Sh.y-Eh.y*.03,Sh.z);let s=Math.min(1,t*6.5);Ch.lerp(Dh,s),wh.lerp(Oh,s),yh.position.copy(Ch),yh.lookAt(wh),_h.render(gh,vh,yh,n)}fh.render(),jh.markScreenDirty(),requestAnimationFrame(Eg);