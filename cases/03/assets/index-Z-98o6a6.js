(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,j=1033,M=33776,N=33777,P=33778,F=33779,I=35840,L=35841,R=35842,ee=35843,te=36196,ne=37492,z=37496,re=37488,B=37489,ie=37490,ae=37491,oe=37808,se=37809,ce=37810,le=37811,ue=37812,de=37813,fe=37814,pe=37815,me=37816,he=37817,ge=37818,_e=37819,ve=37820,ye=37821,be=36492,V=36494,xe=36495,Se=36283,Ce=36284,we=36285,Te=36286,Ee=2300,De=2301,H=2302,Oe=2303,ke=2400,Ae=2401,U=2402,je=3200,Me=`srgb`,W=`srgb-linear`,Ne=`linear`,Pe=`srgb`,Fe=7680,Ie=35044,Le=35048,Re=`300 es`,ze=2e3;function Be(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ve(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function He(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ue(){let e=He(`canvas`);return e.style.display=`block`,e}var We={};function Ge(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ke(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function qe(...e){e=Ke(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Je(...e){e=Ke(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ye(...e){let t=e.join(` `);t in We||(We[t]=!0,qe(...e))}function Xe(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Ze={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Qe=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},$e=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),et=1234567,tt=Math.PI/180,nt=180/Math.PI;function rt(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return($e[e&255]+$e[e>>8&255]+$e[e>>16&255]+$e[e>>24&255]+`-`+$e[t&255]+$e[t>>8&255]+`-`+$e[t>>16&15|64]+$e[t>>24&255]+`-`+$e[n&63|128]+$e[n>>8&255]+`-`+$e[n>>16&255]+$e[n>>24&255]+$e[r&255]+$e[r>>8&255]+$e[r>>16&255]+$e[r>>24&255]).toLowerCase()}function it(e,t,n){return Math.max(t,Math.min(n,e))}function at(e,t){return(e%t+t)%t}function ot(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function st(e,t,n){return e===t?0:(n-e)/(t-e)}function ct(e,t,n){return(1-n)*e+n*t}function lt(e,t,n,r){return ct(e,t,1-Math.exp(-n*r))}function ut(e,t=1){return t-Math.abs(at(e,t*2)-t)}function dt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function ft(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function pt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function mt(e,t){return e+Math.random()*(t-e)}function ht(e){return e*(.5-Math.random())}function gt(e){e!==void 0&&(et=e);let t=et+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _t(e){return e*tt}function vt(e){return e*nt}function yt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function bt(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function xt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function St(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:qe(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Ct(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wt(e,t){if(t.constructor===Float32Array)return e;let n=Ct(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Tt(e,t){if(t.constructor===Float32Array)return e;let n=Ct(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Et={DEG2RAD:tt,RAD2DEG:nt,generateUUID:rt,clamp:it,euclideanModulo:at,mapLinear:ot,inverseLerp:st,lerp:ct,damp:lt,pingpong:ut,smoothstep:dt,smootherstep:ft,randInt:pt,randFloat:mt,randFloatSpread:ht,seededRandom:gt,degToRad:_t,radToDeg:vt,isPowerOfTwo:yt,ceilPowerOfTwo:bt,floorPowerOfTwo:xt,setQuaternionFromProperEuler:St,normalize:Tt,denormalize:wt},G=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Dt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:qe(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ot.copy(this).projectOnVector(e),this.sub(Ot)}reflect(e){return this.sub(Ot.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ot=new K,kt=new Dt,At=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ye(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(jt.makeScale(e,t)),this}rotate(e){return Ye(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(jt.makeRotation(-e)),this}translate(e,t){return Ye(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(jt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},jt=new At,Mt=new At().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nt=new At().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pt(){let e={enabled:!0,workingColorSpace:W,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=It(e.r),e.g=It(e.g),e.b=It(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Lt(e.r),e.g=Lt(e.g),e.b=Lt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ne:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[W]:{primaries:t,whitePoint:r,transfer:Ne,toXYZ:Mt,fromXYZ:Nt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Me},outputColorSpaceConfig:{drawingBufferColorSpace:Me}},[Me]:{primaries:t,whitePoint:r,transfer:Pe,toXYZ:Mt,fromXYZ:Nt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Me}}}),e}var Ft=Pt();function It(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Lt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Rt,zt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Rt===void 0&&(Rt=He(`canvas`)),Rt.width=e.width,Rt.height=e.height;let t=Rt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Rt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=He(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=It(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(It(t[e]/255)*255):t[e]=It(t[e]);return{data:t,width:e.width,height:e.height}}return qe(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Bt=0,Vt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bt++}),this.uuid=rt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Ht(r[t].image)):e.push(Ht(r[t]))}else e=Ht(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Ht(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?zt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(qe(`Texture: Unable to serialize Texture.`),{})}var Ut=0,Wt=new K,Gt=class r extends Qe{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ut++}),this.uuid=rt(),this.name=``,this.source=new Vt(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new G(0,0),this.repeat=new G(1,1),this.center=new G(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new At,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wt).x}get height(){return this.source.getSize(Wt).y}get depth(){return this.source.getSize(Wt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?qe(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gt.DEFAULT_IMAGE=null,Gt.DEFAULT_MAPPING=300,Gt.DEFAULT_ANISOTROPY=1;var Kt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qt=class extends Qe{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Kt(0,0,e,t),this.scissorTest=!1,this.viewport=new Kt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Gt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Vt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Jt=class extends qt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Yt=class extends Gt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Xt=class extends Gt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Zt=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Qt.setFromMatrixColumn(e,0).length(),i=1/Qt.setFromMatrixColumn(e,1).length(),a=1/Qt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(en,e,tn)}lookAt(e,t,n){let r=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),nn.crossVectors(n,an),nn.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),nn.crossVectors(n,an)),nn.normalize(),rn.crossVectors(an,nn),r[0]=nn.x,r[4]=rn.x,r[8]=an.x,r[1]=nn.y,r[5]=rn.y,r[9]=an.y,r[2]=nn.z,r[6]=rn.z,r[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Qt.set(r[0],r[1],r[2]).length(),o=Qt.set(r[4],r[5],r[6]).length(),s=Qt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),$t.copy(this);let c=1/a,l=1/o,u=1/s;return $t.elements[0]*=c,$t.elements[1]*=c,$t.elements[2]*=c,$t.elements[4]*=l,$t.elements[5]*=l,$t.elements[6]*=l,$t.elements[8]*=u,$t.elements[9]*=u,$t.elements[10]*=u,t.setFromRotationMatrix($t),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ze,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ze,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Qt=new K,$t=new Zt,en=new K(0,0,0),tn=new K(1,1,1),nn=new K,rn=new K,an=new K,on=new Zt,sn=new Dt,cn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-it(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(it(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(it(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:qe(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return on.makeRotationFromQuaternion(e),this.setFromRotationMatrix(on,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sn.setFromEuler(this),this.setFromQuaternion(sn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER=`XYZ`;var ln=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},un=0,dn=new K,fn=new Dt,pn=new Zt,mn=new K,hn=new K,gn=new K,_n=new Dt,vn=new K(1,0,0),yn=new K(0,1,0),bn=new K(0,0,1),xn={type:`added`},Sn={type:`removed`},Cn={type:`childadded`,child:null},wn={type:`childremoved`,child:null},Tn=class e extends Qe{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:un++}),this.uuid=rt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new K,n=new cn,r=new Dt,i=new K(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Zt},normalMatrix:{value:new At}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ln,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fn.setFromAxisAngle(e,t),this.quaternion.multiply(fn),this}rotateOnWorldAxis(e,t){return fn.setFromAxisAngle(e,t),this.quaternion.premultiply(fn),this}rotateX(e){return this.rotateOnAxis(vn,e)}rotateY(e){return this.rotateOnAxis(yn,e)}rotateZ(e){return this.rotateOnAxis(bn,e)}translateOnAxis(e,t){return dn.copy(e).applyQuaternion(this.quaternion),this.position.add(dn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vn,e)}translateY(e){return this.translateOnAxis(yn,e)}translateZ(e){return this.translateOnAxis(bn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mn.copy(e):mn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),hn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pn.lookAt(hn,mn,this.up):pn.lookAt(mn,hn,this.up),this.quaternion.setFromRotationMatrix(pn),r&&(pn.extractRotation(r.matrixWorld),fn.setFromRotationMatrix(pn),this.quaternion.premultiply(fn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(Je(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xn),Cn.child=e,this.dispatchEvent(Cn),Cn.child=null):Je(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sn),wn.child=e,this.dispatchEvent(wn),wn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pn.multiply(e.parent.matrixWorld)),e.applyMatrix4(pn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xn),Cn.child=e,this.dispatchEvent(Cn),Cn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hn,e,gn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hn,_n,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Tn.DEFAULT_UP=new K(0,1,0),Tn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var En=class extends Tn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Dn={type:`move`},On=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new En,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new En,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new En,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Dn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new En;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},kn={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},An={h:0,s:0,l:0},jn={h:0,s:0,l:0};function Mn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Nn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Me){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ft.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ft.workingColorSpace){if(e=at(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Mn(i,r,e+1/3),this.g=Mn(i,r,e),this.b=Mn(i,r,e-1/3)}return Ft.colorSpaceToWorking(this,r),this}setStyle(e,t=Me){function n(t){t!==void 0&&parseFloat(t)<1&&qe(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:qe(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);qe(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Me){let n=kn[e.toLowerCase()];return n===void 0?qe(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=It(e.r),this.g=It(e.g),this.b=It(e.b),this}copyLinearToSRGB(e){return this.r=Lt(e.r),this.g=Lt(e.g),this.b=Lt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Me){return Ft.workingToColorSpace(Pn.copy(this),e),Math.round(it(Pn.r*255,0,255))*65536+Math.round(it(Pn.g*255,0,255))*256+Math.round(it(Pn.b*255,0,255))}getHexString(e=Me){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ft.workingColorSpace){Ft.workingToColorSpace(Pn.copy(this),t);let n=Pn.r,r=Pn.g,i=Pn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Ft.workingColorSpace){return Ft.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=Me){Ft.workingToColorSpace(Pn.copy(this),e);let t=Pn.r,n=Pn.g,r=Pn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(An),this.setHSL(An.h+e,An.s+t,An.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(An),e.getHSL(jn);let n=ct(An.h,jn.h,t),r=ct(An.s,jn.s,t),i=ct(An.l,jn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new Nn;Nn.NAMES=kn;var Fn=class extends Tn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},In=new K,Ln=new K,Rn=new K,zn=new K,Bn=new K,Vn=new K,Hn=new K,Un=new K,Wn=new K,Gn=new K,Kn=new Kt,qn=new Kt,Jn=new Kt,Yn=class e{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),In.subVectors(e,t),r.cross(In);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){In.subVectors(r,t),Ln.subVectors(n,t),Rn.subVectors(e,t);let a=In.dot(In),o=In.dot(Ln),s=In.dot(Rn),c=Ln.dot(Ln),l=Ln.dot(Rn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,zn)!==null&&zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,zn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,zn.x),s.addScaledVector(a,zn.y),s.addScaledVector(o,zn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Kn.setScalar(0),qn.setScalar(0),Jn.setScalar(0),Kn.fromBufferAttribute(e,t),qn.fromBufferAttribute(e,n),Jn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Kn,i.x),a.addScaledVector(qn,i.y),a.addScaledVector(Jn,i.z),a}static isFrontFacing(e,t,n,r){return In.subVectors(n,t),Ln.subVectors(e,t),In.cross(Ln).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return In.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),In.cross(Ln).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Bn.subVectors(r,n),Vn.subVectors(i,n),Un.subVectors(e,n);let s=Bn.dot(Un),c=Vn.dot(Un);if(s<=0&&c<=0)return t.copy(n);Wn.subVectors(e,r);let l=Bn.dot(Wn),u=Vn.dot(Wn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Bn,a);Gn.subVectors(e,i);let f=Bn.dot(Gn),p=Vn.dot(Gn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Vn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Hn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Hn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Bn,a).addScaledVector(Vn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xn=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Qn):Qn.fromBufferAttribute(r,t),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),$n.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),$n.copy(e.boundingBox)),$n.applyMatrix4(e.matrixWorld),this.union($n)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(or),sr.subVectors(this.max,or),er.subVectors(e.a,or),tr.subVectors(e.b,or),nr.subVectors(e.c,or),rr.subVectors(tr,er),ir.subVectors(nr,tr),ar.subVectors(er,nr);let t=[0,-rr.z,rr.y,0,-ir.z,ir.y,0,-ar.z,ar.y,rr.z,0,-rr.x,ir.z,0,-ir.x,ar.z,0,-ar.x,-rr.y,rr.x,0,-ir.y,ir.x,0,-ar.y,ar.x,0];return!ur(t,er,tr,nr,sr)||(t=[1,0,0,0,1,0,0,0,1],!ur(t,er,tr,nr,sr))?!1:(cr.crossVectors(rr,ir),t=[cr.x,cr.y,cr.z],ur(t,er,tr,nr,sr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zn=[new K,new K,new K,new K,new K,new K,new K,new K],Qn=new K,$n=new Xn,er=new K,tr=new K,nr=new K,rr=new K,ir=new K,ar=new K,or=new K,sr=new K,cr=new K,lr=new K;function ur(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){lr.fromArray(e,a);let o=i.x*Math.abs(lr.x)+i.y*Math.abs(lr.y)+i.z*Math.abs(lr.z),s=t.dot(lr),c=n.dot(lr),l=r.dot(lr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var dr=new K,fr=new G,pr=0,mr=class extends Qe{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ie,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:Ct(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fr.fromBufferAttribute(this,t),fr.applyMatrix3(e),this.setXY(t,fr.x,fr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)dr.fromBufferAttribute(this,t),dr.applyMatrix3(e),this.setXYZ(t,dr.x,dr.y,dr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)dr.fromBufferAttribute(this,t),dr.applyMatrix4(e),this.setXYZ(t,dr.x,dr.y,dr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dr.fromBufferAttribute(this,t),dr.applyNormalMatrix(e),this.setXYZ(t,dr.x,dr.y,dr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dr.fromBufferAttribute(this,t),dr.transformDirection(e),this.setXYZ(t,dr.x,dr.y,dr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?wt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Tt(e,this.array):Math.round(e*t)}},hr=class extends mr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},gr=class extends mr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},_r=class extends mr{constructor(e,t,n){super(new Float32Array(e),t,n)}},vr=new Xn,yr=new K,br=new K,xr=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?vr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yr.subVectors(e,this.center);let t=yr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(yr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(br.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yr.copy(e.center).add(br)),this.expandByPoint(yr.copy(e.center).sub(br))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Sr=0,Cr=new Zt,wr=new Tn,Tr=new K,Er=new Xn,Dr=new Xn,Or=new K,kr=class e extends Qe{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sr++}),this.uuid=rt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Be(e)?gr:hr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new At().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Cr.makeRotationFromQuaternion(e),this.applyMatrix4(Cr),this}rotateX(e){return Cr.makeRotationX(e),this.applyMatrix4(Cr),this}rotateY(e){return Cr.makeRotationY(e),this.applyMatrix4(Cr),this}rotateZ(e){return Cr.makeRotationZ(e),this.applyMatrix4(Cr),this}translate(e,t,n){return Cr.makeTranslation(e,t,n),this.applyMatrix4(Cr),this}scale(e,t,n){return Cr.makeScale(e,t,n),this.applyMatrix4(Cr),this}lookAt(e){return wr.lookAt(e),wr.updateMatrix(),this.applyMatrix4(wr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new _r(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&qe(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Je(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Er.setFromBufferAttribute(n),this.morphTargetsRelative?(Or.addVectors(this.boundingBox.min,Er.min),this.boundingBox.expandByPoint(Or),Or.addVectors(this.boundingBox.max,Er.max),this.boundingBox.expandByPoint(Or)):(this.boundingBox.expandByPoint(Er.min),this.boundingBox.expandByPoint(Er.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Je(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new K,1/0);else if(e){let n=this.boundingSphere.center;if(Er.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Dr.setFromBufferAttribute(n),this.morphTargetsRelative?(Or.addVectors(Er.min,Dr.min),Er.expandByPoint(Or),Or.addVectors(Er.max,Dr.max),Er.expandByPoint(Or)):(Er.expandByPoint(Dr.min),Er.expandByPoint(Dr.max))}Er.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Or.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Or));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Or.fromBufferAttribute(a,t),o&&(Tr.fromBufferAttribute(e,t),Or.add(Tr)),r=Math.max(r,n.distanceToSquared(Or))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Je(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new mr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new K,s[e]=new K;let l=new K,u=new K,d=new K,f=new G,p=new G,m=new G,h=new K,g=new K;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new K,b=new K,x=new K,S=new K;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new mr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new K,i=new K,a=new K,o=new K,s=new K,c=new K,l=new K,u=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Or.fromBufferAttribute(e,t),Or.normalize(),e.setXYZ(t,Or.x,Or.y,Or.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new mr(a,r,i)}if(this.index===null)return qe(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ar=new K,jr=new K,Mr=new At,Nr=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ar.subVectors(n,t).cross(jr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Ar),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Mr.getNormalMatrix(e),r=this.coplanarPoint(Ar).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Pr=0,Fr=class extends Qe{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pr++}),this.uuid=rt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nn(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fe,this.stencilZFail=Fe,this.stencilZPass=Fe,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?qe(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Nn().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Nr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new G().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new G().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Ir=new K,Lr=new K,Rr=new K,zr=new K,Br=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ir)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ir.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ir.copy(this.origin).addScaledVector(this.direction,t),Ir.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Lr.copy(e).add(t).multiplyScalar(.5),Rr.copy(t).sub(e).normalize(),zr.copy(this.origin).sub(Lr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Rr),o=zr.dot(this.direction),s=-zr.dot(Rr),c=zr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Lr).addScaledVector(Rr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ir.subVectors(e.center,this.origin);let n=Ir.dot(this.direction),r=Ir.dot(Ir)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ir)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,L=T-P*D,R=E-F*D,ee=O-P*A,te=k-F*A,ne=j-P*N,z=M-F*N,re=ne*te-z*ee,B=L*z-R*ne,ie=ee*R-te*L;if(r){if(re<0||B<0||ie<0)return null}else if((re<0||B<0||ie<0)&&(re>0||B>0||ie>0))return null;let ae=re+B+ie;if(ae===0)return null;let oe=I*(re*D+B*A+ie*N);return(ae>0?oe<0:oe>0)?null:this.at(oe/ae,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vr=class extends Fr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Nn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Hr=new Zt,Ur=new Br,Wr=new xr,Gr=new K,Kr=new K,qr=new K,Jr=new K,Yr=new K,Xr=new K,Zr=new K,Qr=new K,$r=class extends Tn{constructor(e=new kr,t=new Vr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Xr.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Yr.fromBufferAttribute(s,e),a?Xr.addScaledVector(Yr,r):Xr.addScaledVector(Yr.sub(t),r))}t.add(Xr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(i),Ur.copy(e.ray).recast(e.near),Wr.containsPoint(Ur.origin)===!1&&(Ur.intersectSphere(Wr,Gr)===null||Ur.origin.distanceToSquared(Gr)>(e.far-e.near)**2)||(Hr.copy(i).invert(),Ur.copy(e.ray).applyMatrix4(Hr),(n.boundingBox===null||Ur.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Ur)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=ti(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=ti(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=ti(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=ti(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ei(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Qr.copy(s),Qr.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Qr);return l<n.near||l>n.far?null:{distance:l,point:Qr.clone(),object:e}}function ti(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Kr),e.getVertexPosition(c,qr),e.getVertexPosition(l,Jr);let u=ei(e,t,n,r,Kr,qr,Jr,Zr);if(u){let e=new K;Yn.getBarycoord(Zr,Kr,qr,Jr,e),i&&(u.uv=Yn.getInterpolatedAttribute(i,s,c,l,e,new G)),a&&(u.uv1=Yn.getInterpolatedAttribute(a,s,c,l,e,new G)),o&&(u.normal=Yn.getInterpolatedAttribute(o,s,c,l,e,new K),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new K,materialIndex:0};Yn.getNormal(Kr,qr,Jr,t.normal),u.face=t,u.barycoord=e}return u}var ni=class extends Gt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ri=class extends mr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ii=new Zt,ai=new Zt,oi=[],si=new Xn,ci=new Zt,li=new $r,ui=new xr,di=class extends $r{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ri(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ci)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ii),si.copy(e.boundingBox).applyMatrix4(ii),this.boundingBox.union(si)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ii),ui.copy(e.boundingSphere).applyMatrix4(ii),this.boundingSphere.union(ui)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(li.geometry=this.geometry,li.material=this.material,li.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ui.copy(this.boundingSphere),ui.applyMatrix4(n),e.ray.intersectsSphere(ui)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ii),ai.multiplyMatrices(n,ii),li.matrixWorld=ai,li.raycast(e,oi);for(let e=0,n=oi.length;e<n;e++){let n=oi[e];n.instanceId=i,n.object=this,t.push(n)}oi.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ri(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ni(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},fi=new xr,pi=new G(.5,.5),mi=new K,hi=class{constructor(e=new Nr,t=new Nr,n=new Nr,r=new Nr,i=new Nr,a=new Nr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ze,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(e){return fi.center.set(0,0,0),fi.radius=.7071067811865476+pi.distanceTo(e.center),fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(mi.x=r.normal.x>0?e.max.x:e.min.x,mi.y=r.normal.y>0?e.max.y:e.min.y,mi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(mi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gi=new Zt,_i=class e{constructor(){this.coordinateSystem=ze,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];gi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new hi),n[e].setFromProjectionMatrix(gi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new hi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},vi=class extends Fr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new Nn(16777215),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},yi=new K,bi=new K,xi=new Zt,Si=new Br,Ci=new xr,wi=new K,Ti=new K,Ei=class extends Tn{constructor(e=new kr,t=new vi){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)yi.fromBufferAttribute(t,e-1),bi.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=yi.distanceTo(bi);e.setAttribute(`lineDistance`,new _r(n,1))}else qe(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ci.copy(n.boundingSphere),Ci.applyMatrix4(r),Ci.radius+=i,e.ray.intersectsSphere(Ci)===!1)return;xi.copy(r).invert(),Si.copy(e.ray).applyMatrix4(xi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Di(this,e,Si,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Di(this,e,Si,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Di(this,e,Si,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Di(this,e,Si,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Di(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(yi.fromBufferAttribute(s,i),bi.fromBufferAttribute(s,a),n.distanceSqToSegment(yi,bi,wi,Ti)>r)return;wi.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(wi);if(!(c<t.near||c>t.far))return{distance:c,point:Ti.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Oi=new K,ki=new K,Ai=class extends Ei{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Oi.fromBufferAttribute(t,e),ki.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Oi.distanceTo(ki);e.setAttribute(`lineDistance`,new _r(n,1))}else qe(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},ji=class extends Gt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Mi=class extends Gt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ni=class extends Gt{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Pi=class extends Ni{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Fi=class extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ii=class e extends kr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new _r(c,3)),this.setAttribute(`normal`,new _r(l,3)),this.setAttribute(`uv`,new _r(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new K;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Li=class e extends kr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new _r(i,3)),this.setAttribute(`normal`,new _r(i.slice(),3)),this.setAttribute(`uv`,new _r(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new K,r=new K,i=new K;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new K;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new K;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new K,t=new K,n=new K,r=new K,o=new G,s=new G,c=new G;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Ri=new K,zi=new K,Bi=new K,Vi=new Yn,Hi=class extends kr{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=1e4,r=Math.cos(tt*t),i=e.getIndex(),a=e.getAttribute(`position`),o=i?i.count:a.count,s=[0,0,0],c=[`a`,`b`,`c`],l=[,,,],u=new Map,d=[];for(let e=0;e<o;e+=3){i?(s[0]=i.getX(e),s[1]=i.getX(e+1),s[2]=i.getX(e+2)):(s[0]=e,s[1]=e+1,s[2]=e+2);let{a:t,b:o,c:f}=Vi;if(t.fromBufferAttribute(a,s[0]),o.fromBufferAttribute(a,s[1]),f.fromBufferAttribute(a,s[2]),Vi.getNormal(Bi),l[0]=`${Math.round(t.x*n)},${Math.round(t.y*n)},${Math.round(t.z*n)}`,l[1]=`${Math.round(o.x*n)},${Math.round(o.y*n)},${Math.round(o.z*n)}`,l[2]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,l[0]!==l[1]&&l[1]!==l[2]&&l[2]!==l[0])for(let e=0;e<3;e++){let t=(e+1)%3,n=l[e],i=l[t],a=Vi[c[e]],o=Vi[c[t]],f=`${n}_${i}`,p=`${i}_${n}`,m=u.get(p);m?(Bi.dot(m.normal)<=r&&(d.push(a.x,a.y,a.z),d.push(o.x,o.y,o.z)),u.set(p,null)):u.has(f)||u.set(f,{index0:s[e],index1:s[t],normal:Bi.clone()})}}for(let e of u.values())if(e){let{index0:t,index1:n}=e;Ri.fromBufferAttribute(a,t),zi.fromBufferAttribute(a,n),d.push(Ri.x,Ri.y,Ri.z),d.push(zi.x,zi.y,zi.z)}this.setAttribute(`position`,new _r(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Ui=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new G:new K);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new K,r=[],i=[],a=[],o=new K,s=new Zt;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new K)}i[0]=new K,a[0]=new K;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(it(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(it(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Wi=class extends Ui{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new G){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Gi=class extends Wi{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Ki(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var qi=new K,Ji=new K,Yi=new Ki,Xi=new Ki,Zi=new Ki,Qi=class extends Ui{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new K){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Ji.subVectors(r[0],r[1]).add(r[0]),c=Ji);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(qi.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=qi),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Yi.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Xi.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Zi.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Yi.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Xi.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Zi.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Yi.calc(s),Xi.calc(s),Zi.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function $i(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ea(e,t){let n=1-e;return n*n*t}function ta(e,t){return 2*(1-e)*e*t}function na(e,t){return e*e*t}function ra(e,t,n,r){return ea(e,t)+ta(e,n)+na(e,r)}function ia(e,t){let n=1-e;return n*n*n*t}function aa(e,t){let n=1-e;return 3*n*n*e*t}function oa(e,t){return 3*(1-e)*e*e*t}function sa(e,t){return e*e*e*t}function ca(e,t,n,r,i){return ia(e,t)+aa(e,n)+oa(e,r)+sa(e,i)}var la=class extends Ui{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ca(e,r.x,i.x,a.x,o.x),ca(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ua=class extends Ui{constructor(e=new K,t=new K,n=new K,r=new K){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ca(e,r.x,i.x,a.x,o.x),ca(e,r.y,i.y,a.y,o.y),ca(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},da=class extends Ui{constructor(e=new G,t=new G){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fa=class extends Ui{constructor(e=new K,t=new K){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new K){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pa=class extends Ui{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ra(e,r.x,i.x,a.x),ra(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ma=class extends Ui{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ra(e,r.x,i.x,a.x),ra(e,r.y,i.y,a.y),ra(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends Ui{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new G){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set($i(o,s.x,c.x,l.x,u.x),$i(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this}},ga=Object.freeze({__proto__:null,ArcCurve:Gi,CatmullRomCurve3:Qi,CubicBezierCurve:la,CubicBezierCurve3:ua,EllipseCurve:Wi,LineCurve:da,LineCurve3:fa,QuadraticBezierCurve:pa,QuadraticBezierCurve3:ma,SplineCurve:ha}),_a=class extends Ui{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new ga[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new ga[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},va=class extends _a{constructor(e){super(),this.type=`Path`,this.currentPoint=new G,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new da(this.currentPoint.clone(),new G(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new pa(this.currentPoint.clone(),new G(e,t),new G(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new la(this.currentPoint.clone(),new G(e,t),new G(n,r),new G(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new ha([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Wi(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ya=class extends va{constructor(e){super(e),this.uuid=rt(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new va().fromJSON(n))}return this}};function ba(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=xa(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Oa(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Ca(a,o,n,s,c,l,0),o}function xa(e,t,n,r,i){let a;if(i===Qa(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Ya(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Ya(i/r|0,e[i],e[i+1],a);return a&&Va(a,a.next)&&(Xa(a),a=a.next),a}function Sa(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Va(n,n.next)||Ba(n.prev,n,n.next)===0)){if(Xa(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Ca(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Na(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Ta(e,r,i,a):wa(e))t.push(c.i,e.i,l.i),Xa(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=Ea(Sa(e),t),Ca(e,t,n,r,i,a,2)):o===2&&Da(e,t,n,r,i,a):Ca(Sa(e),t,n,r,i,a,1);break}}}function wa(e){let t=e.prev,n=e,r=e.next;if(Ba(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Ra(i,s,a,c,o,l,m.x,m.y)&&Ba(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ta(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Ba(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Fa(p,m,t,n,r),v=Fa(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ra(s,u,c,d,l,f,y.x,y.y)&&Ba(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ra(s,u,c,d,l,f,b.x,b.y)&&Ba(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ra(s,u,c,d,l,f,y.x,y.y)&&Ba(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ra(s,u,c,d,l,f,b.x,b.y)&&Ba(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Ea(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Va(r,i)&&Ha(r,n,n.next,i)&&Ka(r,i)&&Ka(i,r)&&(t.push(r.i,n.i,i.i),Xa(n),Xa(n.next),n=e=i),n=n.next}while(n!==e);return Sa(n)}function Da(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&za(o,e)){let s=Ja(o,e);o=Sa(o,o.next),s=Sa(s,s.next),Ca(o,t,n,r,i,a,0),Ca(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Oa(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=xa(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Ia(o))}i.sort(ka);for(let e=0;e<i.length;e++)n=Aa(i[e],n);return n}function ka(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Aa(e,t){let n=ja(e,t);if(!n)return t;let r=Ja(n,e);return Sa(r,r.next),Sa(n,n.next)}function ja(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Va(e,n))return n;do{if(Va(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&La(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Ka(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Ma(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Ma(e,t){return Ba(e.prev,e,t.prev)<0&&Ba(t.next,e,e.next)<0}function Na(e,t,n,r){let i=e;do i.z===0&&(i.z=Fa(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Pa(i)}function Pa(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Fa(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Ia(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function La(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Ra(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&La(e,t,n,r,i,a,o,s)}function za(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Ga(e,t)&&(Ka(e,t)&&Ka(t,e)&&qa(e,t)&&(Ba(e.prev,e,t.prev)||Ba(e,t.prev,t))||Va(e,t)&&Ba(e.prev,e,e.next)>0&&Ba(t.prev,t,t.next)>0)}function Ba(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Va(e,t){return e.x===t.x&&e.y===t.y}function Ha(e,t,n,r){let i=Wa(Ba(e,t,n)),a=Wa(Ba(e,t,r)),o=Wa(Ba(n,r,e)),s=Wa(Ba(n,r,t));return!!(i!==a&&o!==s||i===0&&Ua(e,n,t)||a===0&&Ua(e,r,t)||o===0&&Ua(n,e,r)||s===0&&Ua(n,t,r))}function Ua(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Wa(e){return e>0?1:e<0?-1:0}function Ga(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Ha(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Ka(e,t){return Ba(e.prev,e,e.next)<0?Ba(e,t,e.next)>=0&&Ba(e,e.prev,t)>=0:Ba(e,t,e.prev)<0||Ba(e,e.next,t)<0}function qa(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Ja(e,t){let n=Za(e.i,e.x,e.y),r=Za(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Ya(e,t,n,r){let i=Za(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Xa(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Za(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Qa(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var $a=class{static triangulate(e,t,n=2){return ba(e,t,n)}},eo=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];to(e),no(n,e);let a=e.length;t.forEach(to);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,no(n,t[e]);let o=$a.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function to(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function no(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var ro=class e extends kr{constructor(e=new ya([new G(.5,.5),new G(-.5,.5),new G(-.5,-.5),new G(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++){let n=e[t];a(n)}this.setAttribute(`position`,new _r(r,3)),this.setAttribute(`uv`,new _r(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?io:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new K,b=new K,x=new K}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!eo.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];eo.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||Je(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new G(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new G(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let F;if(p===0)F=eo.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ne(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);ne(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}F=eo.triangulateShape(e,t)}let I=F.length,L=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],L):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ne(x.x,x.y,x.z)):ne(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],L):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ne(x.x,x.y,x.z)):ne(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ne(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?ne(i.x,i.y+g[s-1].y,g[s-1].x+n):ne(i.x,i.y,c+n)}}}R(),ee();function R(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<I;e++){let n=F[e];z(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<I;e++){let n=F[e];z(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<I;e++){let t=F[e];z(t[2],t[1],t[0])}for(let e=0;e<I;e++){let t=F[e];z(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function ee(){let e=r.length/3,t=0;te(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];te(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function te(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);re(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ne(e,t,n){a.push(e),a.push(t),a.push(n)}function z(e,t,i){B(e),B(t),B(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ie(o[0]),ie(o[1]),ie(o[2])}function re(e,t,i,a){B(e),B(t),B(a),B(t),B(i),B(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ie(s[0]),ie(s[1]),ie(s[3]),ie(s[1]),ie(s[2]),ie(s[3])}function B(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ie(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ao(t,n,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ga[i.type]().fromJSON(i)),new e(r,t.options)}},io={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new G(a,o),new G(s,c),new G(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new G(o,1-c),new G(l,1-d),new G(f,1-m),new G(h,1-_)]:[new G(s,1-c),new G(u,1-d),new G(p,1-m),new G(g,1-_)]}};function ao(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var oo=class e extends Li{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},so=class e extends kr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new _r(p,3)),this.setAttribute(`normal`,new _r(m,3)),this.setAttribute(`uv`,new _r(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},co=class e extends kr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new K,d=new K,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new _r(p,3)),this.setAttribute(`normal`,new _r(m,3)),this.setAttribute(`uv`,new _r(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function lo(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(fo(i))i.isRenderTargetTexture?(qe(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(fo(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function uo(e){let t={};for(let n=0;n<e.length;n++){let r=lo(e[n]);for(let e in r)t[e]=r[e]}return t}function fo(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function po(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function mo(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ft.workingColorSpace}var ho={clone:lo,merge:uo},go=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_o=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vo=class extends Fr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=go,this.fragmentShader=_o,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lo(e.uniforms),this.uniformsGroups=po(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Nn().setHex(r.value);break;case`v2`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Kt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new At().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Zt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},yo=class extends vo{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},bo=class extends Fr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Nn(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xo=class extends bo{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new G(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return it(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Nn(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Nn(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Nn(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ye(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ye(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},So=class extends Fr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=je,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Co=class extends Fr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function To(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Eo=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Do=class extends Eo{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ke,endingEnd:ke}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ae:i=e,o=2*t-n;break;case U:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ae:a=e,s=2*n-t;break;case U:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Oo=class extends Eo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ko=class extends Eo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ao=class extends Eo{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=No(n,t,g,y,r);i[p]=jo(x,o,_,b,m)}return i}};function jo(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Mo(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function No(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=jo(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Mo(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Po=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=wo(t,this.TimeBufferType),this.values=wo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wo(e.times,Array),values:wo(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),To(e.settings)&&(n.settings={inTangents:wo(e.settings.inTangents,Array),outTangents:wo(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Do(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ao(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ee:t=this.InterpolantFactoryMethodDiscrete;break;case De:t=this.InterpolantFactoryMethodLinear;break;case H:t=this.InterpolantFactoryMethodSmooth;break;case Oe:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return qe(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ee;case this.InterpolantFactoryMethodLinear:return De;case this.InterpolantFactoryMethodSmooth:return H;case this.InterpolantFactoryMethodBezier:return Oe}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;To(this.settings)&&(Fo(this.settings.inTangents,e),Fo(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;To(this.settings)&&(Io(this.settings.inTangents,e),Io(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(Je(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){Je(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){Je(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ve(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){Je(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===H,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,To(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Fo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Io(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Po.prototype.ValueTypeName=``,Po.prototype.TimeBufferType=Float32Array,Po.prototype.ValueBufferType=Float32Array,Po.prototype.DefaultInterpolation=De;var Lo=class extends Po{constructor(e,t,n){super(e,t,n)}};Lo.prototype.ValueTypeName=`bool`,Lo.prototype.ValueBufferType=Array,Lo.prototype.DefaultInterpolation=Ee,Lo.prototype.InterpolantFactoryMethodLinear=void 0,Lo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ro=class extends Po{constructor(e,t,n,r){super(e,t,n,r)}};Ro.prototype.ValueTypeName=`color`;var zo=class extends Po{constructor(e,t,n,r){super(e,t,n,r)}};zo.prototype.ValueTypeName=`number`;var Bo=class extends Eo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Dt.slerpFlat(i,0,a,c-o,a,c,s);return i}},Vo=class extends Po{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Bo(this.times,this.values,this.getValueSize(),e)}};Vo.prototype.ValueTypeName=`quaternion`,Vo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends Po{constructor(e,t,n){super(e,t,n)}};Ho.prototype.ValueTypeName=`string`,Ho.prototype.ValueBufferType=Array,Ho.prototype.DefaultInterpolation=Ee,Ho.prototype.InterpolantFactoryMethodLinear=void 0,Ho.prototype.InterpolantFactoryMethodSmooth=void 0;var Uo=class extends Po{constructor(e,t,n,r){super(e,t,n,r)}};Uo.prototype.ValueTypeName=`vector`;var Wo=class extends Tn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Nn(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Go=class extends Wo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nn(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ko=new Zt,qo=new K,Jo=new K,Yo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new G(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hi,this._frameExtents=new G(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;qo.setFromMatrixPosition(e.matrixWorld),t.position.copy(qo),Jo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jo),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Ko.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ko,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ko)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Xo=new K,Zo=new Dt,Qo=new K,$o=class extends Tn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=ze,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Xo,Zo,Qo),Qo.x===1&&Qo.y===1&&Qo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xo,Zo,Qo.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Xo,Zo,Qo),Qo.x===1&&Qo.y===1&&Qo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xo,Zo,Qo.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},es=new K,ts=new G,ns=new G,rs=class extends $o{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nt*2*Math.atan(Math.tan(tt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(es.x,es.y).multiplyScalar(-e/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(es.x,es.y).multiplyScalar(-e/es.z)}getViewSize(e,t){return this.getViewBounds(e,ts,ns),t.subVectors(ns,ts)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},is=class extends $o{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},as=class extends Yo{constructor(){super(new is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},os=class extends Wo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.target=new Tn,this.shadow=new as}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ss=class extends kr{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},cs=-90,ls=1,us=class extends Tn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new rs(cs,ls,e,t);r.layers=this.layers,this.add(r);let i=new rs(cs,ls,e,t);i.layers=this.layers,this.add(i);let a=new rs(cs,ls,e,t);a.layers=this.layers,this.add(a);let o=new rs(cs,ls,e,t);o.layers=this.layers,this.add(o);let s=new rs(cs,ls,e,t);s.layers=this.layers,this.add(s);let c=new rs(cs,ls,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ds=class extends rs{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},fs=`\\[\\]\\.:\\/`,ps=RegExp(`[\\[\\]\\.:\\/]`,`g`),ms=`[^\\[\\]\\.:\\/]`,hs=`[^`+fs.replace(`\\.`,``)+`]`,gs=`((?:WC+[\\/:])*)`.replace(`WC`,ms),_s=`(WCOD+)?`.replace(`WCOD`,hs),vs=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ms),ys=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ms),bs=RegExp(`^`+gs+_s+vs+ys+`$`),xs=[`material`,`materials`,`bones`,`map`],Ss=class{constructor(e,t,n){let r=n||Cs.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Cs=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ps,``)}static parseTrackName(e){let t=bs.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);xs.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qe(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){Je(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){Je(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){Je(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){Je(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){Je(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){Je(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){Je(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;Je(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){Je(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){Je(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Cs.Composite=Ss,Cs.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Cs.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Cs.prototype.GetterByBindingType=[Cs.prototype._getValue_direct,Cs.prototype._getValue_array,Cs.prototype._getValue_arrayElement,Cs.prototype._getValue_toArray],Cs.prototype.SetterByBindingTypeAndVersioning=[[Cs.prototype._setValue_direct,Cs.prototype._setValue_direct_setNeedsUpdate,Cs.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Cs.prototype._setValue_array,Cs.prototype._setValue_array_setNeedsUpdate,Cs.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Cs.prototype._setValue_arrayElement,Cs.prototype._setValue_arrayElement_setNeedsUpdate,Cs.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Cs.prototype._setValue_fromArray,Cs.prototype._setValue_fromArray_setNeedsUpdate,Cs.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ws=new Zt,Ts=class{constructor(e,t,n=0,r=1/0){this.ray=new Br(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ln,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Je(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return ws.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ws),this}intersectObject(e,t=!0,n=[]){return Ds(e,this,n,t),n.sort(Es),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Ds(e[r],this,n,t);return n.sort(Es),n}};function Es(e,t){return e.distance-t.distance}function Ds(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Ds(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function Os(e,t,n,r){let i=ks(r);switch(n){case S:return e*t;case D:return e*t/i.components*i.byteLength;case O:return e*t/i.components*i.byteLength;case k:return e*t*2/i.components*i.byteLength;case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:return e*t*4/i.components*i.byteLength;case j:return e*t*4/i.components*i.byteLength;case M:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case P:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case L:case ee:return Math.max(e,16)*Math.max(t,8)/4;case I:case R:return Math.max(e,8)*Math.max(t,8)/2;case te:case ne:case re:case B:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case z:case ie:case ae:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case oe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case se:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ce:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case le:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ue:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case de:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case fe:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case pe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case me:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ve:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ye:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case be:case V:case xe:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Se:case Ce:return Math.ceil(e/4)*Math.ceil(t/4)*8;case we:case Te:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function ks(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?qe(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function As(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function js(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Ms={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},q={common:{diffuse:{value:new Nn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new At}},envmap:{envMap:{value:null},envMapRotation:{value:new At},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new At}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new At}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new At},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new At},normalScale:{value:new G(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new At},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new At}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new At}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new At}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nn(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Nn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0},uvTransform:{value:new At}},sprite:{diffuse:{value:new Nn(16777215)},opacity:{value:1},center:{value:new G(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}}},Ns={basic:{uniforms:uo([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:Ms.meshbasic_vert,fragmentShader:Ms.meshbasic_frag},lambert:{uniforms:uo([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new Nn(0)},envMapIntensity:{value:1}}]),vertexShader:Ms.meshlambert_vert,fragmentShader:Ms.meshlambert_frag},phong:{uniforms:uo([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new Nn(0)},specular:{value:new Nn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ms.meshphong_vert,fragmentShader:Ms.meshphong_frag},standard:{uniforms:uo([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new Nn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ms.meshphysical_vert,fragmentShader:Ms.meshphysical_frag},toon:{uniforms:uo([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new Nn(0)}}]),vertexShader:Ms.meshtoon_vert,fragmentShader:Ms.meshtoon_frag},matcap:{uniforms:uo([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:Ms.meshmatcap_vert,fragmentShader:Ms.meshmatcap_frag},points:{uniforms:uo([q.points,q.fog]),vertexShader:Ms.points_vert,fragmentShader:Ms.points_frag},dashed:{uniforms:uo([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ms.linedashed_vert,fragmentShader:Ms.linedashed_frag},depth:{uniforms:uo([q.common,q.displacementmap]),vertexShader:Ms.depth_vert,fragmentShader:Ms.depth_frag},normal:{uniforms:uo([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:Ms.meshnormal_vert,fragmentShader:Ms.meshnormal_frag},sprite:{uniforms:uo([q.sprite,q.fog]),vertexShader:Ms.sprite_vert,fragmentShader:Ms.sprite_frag},background:{uniforms:{uvTransform:{value:new At},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ms.background_vert,fragmentShader:Ms.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new At}},vertexShader:Ms.backgroundCube_vert,fragmentShader:Ms.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ms.cube_vert,fragmentShader:Ms.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ms.equirect_vert,fragmentShader:Ms.equirect_frag},distance:{uniforms:uo([q.common,q.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ms.distance_vert,fragmentShader:Ms.distance_frag},shadow:{uniforms:uo([q.lights,q.fog,{color:{value:new Nn(0)},opacity:{value:1}}]),vertexShader:Ms.shadow_vert,fragmentShader:Ms.shadow_frag}};Ns.physical={uniforms:uo([Ns.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new At},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new At},clearcoatNormalScale:{value:new G(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new At},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new At},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new At},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new At},sheen:{value:0},sheenColor:{value:new Nn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new At},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new At},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new At},transmissionSamplerSize:{value:new G},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new At},attenuationDistance:{value:0},attenuationColor:{value:new Nn(0)},specularColor:{value:new Nn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new At},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new At},anisotropyVector:{value:new G},anisotropyMap:{value:null},anisotropyMapTransform:{value:new At}}]),vertexShader:Ms.meshphysical_vert,fragmentShader:Ms.meshphysical_frag};var Ps={r:0,b:0,g:0},Fs=new Zt,Is=new At;Is.set(-1,0,0,0,1,0,0,0,1);function Ls(e,t,n,r,i,a){let o=new Nn(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new $r(new Ii(1,1,1),new vo({name:`BackgroundCubeMaterial`,uniforms:lo(Ns.backgroundCube.uniforms),vertexShader:Ns.backgroundCube.vertexShader,fragmentShader:Ns.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Fs.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Is),l.material.toneMapped=Ft.getTransfer(i.colorSpace)!==Pe,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new $r(new so(2,2),new vo({name:`BackgroundMaterial`,uniforms:lo(Ns.background.uniforms),vertexShader:Ns.background.vertexShader,fragmentShader:Ns.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Ft.getTransfer(i.colorSpace)!==Pe,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Ps,mo(e)),n.buffers.color.setClear(Ps.r,Ps.g,Ps.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Rs(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function zs(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Bs(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(qe(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&qe(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&qe(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Vs(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Nr,s=new At,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Hs=class extends Jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ji(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ii(5,5,5),i=new vo({name:`CubemapFromEquirect`,uniforms:lo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new $r(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new us(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Us=256,Ws=3,Gs=20,Ks=256,qs=16,Js=3,Ys=new K,Xs=new Nn,Zs=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new us(1,10,null),this._boxMesh=new $r(new Ii(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Ys}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Xs));let h=new us(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ic(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Us,xt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Us:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Qs(e,!1,!1),n=Math.log2(e)-Ws;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Qs(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ic()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ec(),this._integrationMaterial=tc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/qs);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Js)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Ks*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=nc());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Qs(e,t,n){return new Hs(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:W,depthBuffer:n})}function $s(e,t,n){return new vo({name:e,uniforms:t,vertexShader:Ms.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ec(){return $s(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ks}u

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
	`)}function tc(){return $s(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qs}},`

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
	`)}function nc(){return $s(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Gs}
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
	`)}function rc(){return $s(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function ic(){return $s(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ac(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new Hs(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Zs(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Zs(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function oc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ye(`WebGLRenderer: `+e+` extension not supported.`),t}}}function sc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?gr:hr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function cc(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function lc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:Je(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function uc(e,t,n){let r=new WeakMap,i=new Kt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new Yt(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new G(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function dc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var fc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function pc(e,t,n,r,i,a){let o=new Jt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new kr;u.setAttribute(`position`,new _r([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new _r([0,2,0,0,2,0],2));let d=new yo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new $r(u,d),p=new is(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new Jt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new Jt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Ni(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Ft.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=fc[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var mc=new Gt,hc=new Ni(1,1),gc=new Pi(1),_c=new Yt,vc=new Xt,yc=new ji,bc=[],xc=[],Sc=new Float32Array(16),Cc=new Float32Array(9),wc=new Float32Array(4);function Tc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=bc[i];if(a===void 0&&(a=new Float32Array(i),bc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Ec(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Dc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Oc(e,t){let n=xc[t];n===void 0&&(n=new Int32Array(t),xc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function kc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Ac(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ec(n,t))return;e.uniform2fv(this.addr,t),Dc(n,t)}}function jc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ec(n,t))return;e.uniform3fv(this.addr,t),Dc(n,t)}}function Mc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ec(n,t))return;e.uniform4fv(this.addr,t),Dc(n,t)}}function Nc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ec(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Dc(n,t)}else{if(Ec(n,r))return;wc.set(r),e.uniformMatrix2fv(this.addr,!1,wc),Dc(n,r)}}function Pc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ec(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Dc(n,t)}else{if(Ec(n,r))return;Cc.set(r),e.uniformMatrix3fv(this.addr,!1,Cc),Dc(n,r)}}function Fc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ec(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Dc(n,t)}else{if(Ec(n,r))return;Sc.set(r),e.uniformMatrix4fv(this.addr,!1,Sc),Dc(n,r)}}function Ic(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Lc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ec(n,t))return;e.uniform2iv(this.addr,t),Dc(n,t)}}function Rc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ec(n,t))return;e.uniform3iv(this.addr,t),Dc(n,t)}}function zc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ec(n,t))return;e.uniform4iv(this.addr,t),Dc(n,t)}}function Bc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Vc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ec(n,t))return;e.uniform2uiv(this.addr,t),Dc(n,t)}}function Hc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ec(n,t))return;e.uniform3uiv(this.addr,t),Dc(n,t)}}function Uc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ec(n,t))return;e.uniform4uiv(this.addr,t),Dc(n,t)}}function Wc(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Gc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Wc(hc):mc,n.setTexture2D(t||a,i)}function Kc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||vc,i)}function qc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Wc(gc):yc,n.setTextureCube(t||a,i)}function Jc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||_c,i)}function Yc(e){switch(e){case 5126:return kc;case 35664:return Ac;case 35665:return jc;case 35666:return Mc;case 35674:return Nc;case 35675:return Pc;case 35676:return Fc;case 5124:case 35670:return Ic;case 35667:case 35671:return Lc;case 35668:case 35672:return Rc;case 35669:case 35673:return zc;case 5125:return Bc;case 36294:return Vc;case 36295:return Hc;case 36296:return Uc;case 35678:case 36198:case 36298:case 36306:case 35682:return Gc;case 35679:case 36299:case 36307:return Kc;case 35680:case 36300:case 36308:case 36293:return qc;case 36289:case 36303:case 36311:case 36292:return Jc}}function Xc(e,t){e.uniform1fv(this.addr,t)}function Zc(e,t){let n=Tc(t,this.size,2);e.uniform2fv(this.addr,n)}function Qc(e,t){let n=Tc(t,this.size,3);e.uniform3fv(this.addr,n)}function $c(e,t){let n=Tc(t,this.size,4);e.uniform4fv(this.addr,n)}function el(e,t){let n=Tc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function tl(e,t){let n=Tc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function nl(e,t){let n=Tc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function rl(e,t){e.uniform1iv(this.addr,t)}function il(e,t){e.uniform2iv(this.addr,t)}function al(e,t){e.uniform3iv(this.addr,t)}function ol(e,t){e.uniform4iv(this.addr,t)}function sl(e,t){e.uniform1uiv(this.addr,t)}function cl(e,t){e.uniform2uiv(this.addr,t)}function ll(e,t){e.uniform3uiv(this.addr,t)}function ul(e,t){e.uniform4uiv(this.addr,t)}function dl(e,t,n){let r=this.cache,i=t.length,a=Oc(n,i);Ec(r,a)||(e.uniform1iv(this.addr,a),Dc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Wc(hc):mc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function fl(e,t,n){let r=this.cache,i=t.length,a=Oc(n,i);Ec(r,a)||(e.uniform1iv(this.addr,a),Dc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||vc,a[e])}function pl(e,t,n){let r=this.cache,i=t.length,a=Oc(n,i);Ec(r,a)||(e.uniform1iv(this.addr,a),Dc(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Wc(gc):yc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ml(e,t,n){let r=this.cache,i=t.length,a=Oc(n,i);Ec(r,a)||(e.uniform1iv(this.addr,a),Dc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||_c,a[e])}function hl(e){switch(e){case 5126:return Xc;case 35664:return Zc;case 35665:return Qc;case 35666:return $c;case 35674:return el;case 35675:return tl;case 35676:return nl;case 5124:case 35670:return rl;case 35667:case 35671:return il;case 35668:case 35672:return al;case 35669:case 35673:return ol;case 5125:return sl;case 36294:return cl;case 36295:return ll;case 36296:return ul;case 35678:case 36198:case 36298:case 36306:case 35682:return dl;case 35679:case 36299:case 36307:return fl;case 35680:case 36300:case 36308:case 36293:return pl;case 36289:case 36303:case 36311:case 36292:return ml}}var gl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Yc(t.type)}},_l=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hl(t.type)}},vl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},yl=/(\w+)(\])?(\[|\.)?/g;function bl(e,t){e.seq.push(t),e.map[t.id]=t}function xl(e,t,n){let r=e.name,i=r.length;for(yl.lastIndex=0;;){let a=yl.exec(r),o=yl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){bl(n,l===void 0?new gl(s,e,t):new _l(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new vl(s),bl(n,e)),n=e}}}var Sl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);xl(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Cl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var wl=37297,Tl=0;function El(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Dl=new At;function Ol(e){Ft._getMatrix(Dl,Ft.workingColorSpace,e);let t=`mat3( ${Dl.elements.map(e=>e.toFixed(4))} )`;switch(Ft.getTransfer(e)){case Ne:return[t,`LinearTransferOETF`];case Pe:return[t,`sRGBTransferOETF`];default:return qe(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function kl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+El(e.getShaderSource(t),r)}return i}function Al(e,t){let n=Ol(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var jl={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Ml(e,t){let n=jl[t];return n===void 0?(qe(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Nl=new K;function Pl(){return Ft.getLuminanceCoefficients(Nl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Nl.x.toFixed(4)}, ${Nl.y.toFixed(4)}, ${Nl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Fl(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Rl).join(`
`)}function Il(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Ll(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Rl(e){return e!==``}function zl(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Bl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Vl=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hl(e){return e.replace(Vl,Ul)}function Ul(e,t){let n=Ms[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Hl(n)}var Wl=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gl(e){return e.replace(Wl,Kl)}function Kl(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ql(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Jl={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Yl(e){return Jl[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Xl={302:`ENVMAP_MODE_REFRACTION`};function Zl(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Xl[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Ql={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function $l(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Ql[e.combine]||`ENVMAP_BLENDING_NONE`}function eu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Yl(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Zl(n),d=$l(n),f=Fl(n),p=Il(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Rl).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Rl).join(`
`),g.length>0&&(g+=`
`)):(h=[ql(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Rl).join(`
`),g=[ql(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Ms.tonemapping_pars_fragment,n.toneMapping===0?``:Ml(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Ms.colorspace_pars_fragment,Al(`linearToOutputTexel`,n.outputColorSpace),Pl(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Rl).join(`
`)),o=Hl(o),o=zl(o,n),o=Bl(o,n),s=Hl(s),s=zl(s,n),s=Bl(s,n),o=Gl(o),s=Gl(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Cl(i,i.VERTEX_SHADER,v),x=Cl(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=kl(i,b,`vertex`),n=kl(i,x,`fragment`);Je(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):qe(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Sl(i,m),w=Ll(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,wl)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Tl++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var tu=0,nu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ru(e),t.set(e,n)),n}},ru=class{constructor(e){this.id=tu++,this.code=e,this.usedTimes=0}};function iu(e){return e===1030||e===37490||e===36285}function au(e,t,n,r,i,a){let o=new ln,s=new nu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&qe(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Ns[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,I=!!b,L=I&&b.isPMREMTexture===!0,R=!!i.aoMap,ee=!!i.lightMap,te=!!i.bumpMap&&i.wireframe===!1,ne=!!i.normalMap,z=!!i.displacementMap,re=!!i.emissiveMap,B=!!i.metalnessMap,ie=!!i.roughnessMap,ae=i.anisotropy>0,oe=i.clearcoat>0,se=i.diffuseRoughness>0,ce=i.dispersion>0,le=i.retroreflectivity>0,ue=i.iridescence>0,de=i.sheen>0,fe=i.transmission>0,pe=ae&&!!i.anisotropyMap,me=oe&&!!i.clearcoatMap,he=oe&&!!i.clearcoatNormalMap,ge=oe&&!!i.clearcoatRoughnessMap,_e=se&&!!i.diffuseRoughnessMap,ve=ue&&!!i.iridescenceMap,ye=ue&&!!i.iridescenceThicknessMap,be=de&&!!i.sheenColorMap,V=de&&!!i.sheenRoughnessMap,xe=!!i.specularMap,Se=!!i.specularColorMap,Ce=!!i.specularIntensityMap,we=fe&&!!i.transmissionMap,Te=fe&&!!i.thicknessMap,Ee=!!i.gradientMap,De=!!i.alphaMap,H=i.alphaTest>0,Oe=!!i.alphaHash,ke=!!i.extensions,Ae=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ae=e.toneMapping);let U=L?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,je={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ft.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:I,envMapMode:I&&b.mapping,envMapPMREM:L,envMapMaxLod:L?U.length-1:null,envMapSize:L?U[0].width:null,aoMap:R,lightMap:ee,bumpMap:te,normalMap:ne,displacementMap:z,emissiveMap:re,normalMapObjectSpace:ne&&i.normalMapType===1,normalMapTangentSpace:ne&&i.normalMapType===0,packedNormalMap:ne&&i.normalMapType===0&&iu(i.normalMap.format),metalnessMap:B,roughnessMap:ie,anisotropy:ae,anisotropyMap:pe,clearcoat:oe,clearcoatMap:me,clearcoatNormalMap:he,clearcoatRoughnessMap:ge,diffuseRoughness:se,diffuseRoughnessMap:_e,dispersion:ce,retroreflection:le,iridescence:ue,iridescenceMap:ve,iridescenceThicknessMap:ye,sheen:de,sheenColorMap:be,sheenRoughnessMap:V,specularMap:xe,specularColorMap:Se,specularIntensityMap:Ce,transmission:fe,transmissionMap:we,thicknessMap:Te,gradientMap:Ee,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:De,alphaTest:H,alphaHash:Oe,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:R&&p(i.aoMap.channel),lightMapUv:ee&&p(i.lightMap.channel),bumpMapUv:te&&p(i.bumpMap.channel),normalMapUv:ne&&p(i.normalMap.channel),displacementMapUv:z&&p(i.displacementMap.channel),emissiveMapUv:re&&p(i.emissiveMap.channel),metalnessMapUv:B&&p(i.metalnessMap.channel),roughnessMapUv:ie&&p(i.roughnessMap.channel),anisotropyMapUv:pe&&p(i.anisotropyMap.channel),clearcoatMapUv:me&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:he&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ve&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:be&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:V&&p(i.sheenRoughnessMap.channel),specularMapUv:xe&&p(i.specularMap.channel),specularColorMapUv:Se&&p(i.specularColorMap.channel),specularIntensityMapUv:Ce&&p(i.specularIntensityMap.channel),transmissionMapUv:we&&p(i.transmissionMap.channel),thicknessMapUv:Te&&p(i.thicknessMap.channel),alphaMapUv:De&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ne||ae),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||De),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ne===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ae,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&Ft.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:re&&i.emissiveMap.isVideoTexture===!0&&Ft.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ke&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ke&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return je.vertexUv1s=c.has(1),je.vertexUv2s=c.has(2),je.vertexUv3s=c.has(3),c.clear(),je}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Ns[t];n=ho.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new eu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function ou(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function su(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function cu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function lu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||su),r.length>1&&r.sort(t||cu),i.length>1&&i.sort(t||cu)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function uu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new lu,e.set(t,[i])):n>=r.length?(i=new lu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function du(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new K,color:new Nn};break;case`SpotLight`:n={position:new K,direction:new K,color:new Nn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new Nn,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new Nn,groundColor:new Nn};break;case`RectAreaLight`:n={color:new Nn,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}function fu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var pu=0;function mu(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function hu(e){let t=new du,n=fu(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new K);let i=new K,a=new Zt,o=new Zt;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(mu);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=pu++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function gu(e){let t=new hu(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function _u(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new gu(e),t.set(n,[a])):r>=i.length?(a=new gu(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var vu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yu=`uniform sampler2D shadow_pass;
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
}`,bu=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],xu=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],Su=new Zt,Cu=new K,wu=new K;function Tu(e,t,n){let i=new hi,a=new G,s=new G,c=new Kt,l=new So,u=new Co,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new vo({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new G},radius:{value:4}},vertexShader:vu,fragmentShader:yu}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new kr;y.setAttribute(`position`,new mr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new $r(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(qe(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){qe(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){qe(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Jt(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Ni(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new Hs(a.x),p.map.depthTexture=new Pi(a.x,m)):(p.map=new Jt(a.x,a.y),p.map.depthTexture=new Ni(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&4294967294?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Cu.setFromMatrixPosition(d.matrixWorld),e.position.copy(Cu),wu.copy(e.position),wu.add(bu[t]),e.up.copy(xu[t]),e.lookAt(wu),e.updateMatrixWorld(),n.makeTranslation(-Cu.x,-Cu.y,-Cu.z),Su.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Su,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new Jt(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Eu(e,t){function n(){let t=!1,n=new Kt,r=null,i=new Kt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?B(e.DEPTH_TEST):ie(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Ze[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?B(e.STENCIL_TEST):ie(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Nn(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,F=e.getParameter(e.VERSION);F.indexOf(`WebGL`)===-1?F.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=P>=1);let I=null,L={},R=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),te=new Kt().fromArray(R),ne=new Kt().fromArray(ee);function z(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let re={};re[e.TEXTURE_2D]=z(e.TEXTURE_2D,e.TEXTURE_2D,1),re[e.TEXTURE_CUBE_MAP]=z(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[e.TEXTURE_2D_ARRAY]=z(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),re[e.TEXTURE_3D]=z(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),B(e.DEPTH_TEST),o.setFunc(3),fe(!1),pe(1),B(e.CULL_FACE),ue(0);function B(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ie(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ae(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function oe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function se(t){return h!==t&&(e.useProgram(t),h=t,!0)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ie(e.BLEND),g=!1);else if(g===!1&&(B(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Je(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Je(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:Je(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:Je(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(ce[n],ce[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function de(t,n){t.side===2?ie(e.CULL_FACE):B(e.CULL_FACE);let r=t.side===1;n&&(r=!r),fe(r),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?B(e.SAMPLE_ALPHA_TO_COVERAGE):ie(e.SAMPLE_ALPHA_TO_COVERAGE)}function fe(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function pe(t){t===0?ie(e.CULL_FACE):(B(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function me(t){t!==k&&(N&&e.lineWidth(t),k=t)}function he(t,n,r){t?(B(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ie(e.POLYGON_OFFSET_FILL)}function ge(t){t?B(e.SCISSOR_TEST):ie(e.SCISSOR_TEST)}function _e(t){t===void 0&&(t=e.TEXTURE0+M-1),I!==t&&(e.activeTexture(t),I=t)}function ve(t,n,r){r===void 0&&(r=I===null?e.TEXTURE0+M-1:I);let i=L[r];i===void 0&&(i={type:void 0,texture:void 0},L[r]=i),(i.type!==t||i.texture!==n)&&(I!==r&&(e.activeTexture(r),I=r),e.bindTexture(t,n||re[t]),i.type=t,i.texture=n)}function ye(){let t=L[I];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function be(){try{e.compressedTexImage2D(...arguments)}catch(e){Je(`WebGLState:`,e)}}function V(){try{e.compressedTexImage3D(...arguments)}catch(e){Je(`WebGLState:`,e)}}function xe(){try{e.texSubImage2D(...arguments)}catch(e){Je(`WebGLState:`,e)}}function Se(){try{e.texSubImage3D(...arguments)}catch(e){Je(`WebGLState:`,e)}}function Ce(){try{e.compressedTexSubImage2D(...arguments)}catch(e){Je(`WebGLState:`,e)}}function we(){try{e.compressedTexSubImage3D(...arguments)}catch(e){Je(`WebGLState:`,e)}}function Te(){try{e.texStorage2D(...arguments)}catch(e){Je(`WebGLState:`,e)}}function Ee(){try{e.texStorage3D(...arguments)}catch(e){Je(`WebGLState:`,e)}}function De(){try{e.texImage2D(...arguments)}catch(e){Je(`WebGLState:`,e)}}function H(){try{e.texImage3D(...arguments)}catch(e){Je(`WebGLState:`,e)}}function Oe(t){return d[t]===void 0?e.getParameter(t):d[t]}function ke(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ae(t){te.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),te.copy(t))}function U(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))}function je(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Me(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function W(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},I=null,L={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Nn(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,te.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:B,disable:ie,bindFramebuffer:ae,drawBuffers:oe,useProgram:se,setBlending:ue,setMaterial:de,setFlipSided:fe,setCullFace:pe,setLineWidth:me,setPolygonOffset:he,setScissorTest:ge,activeTexture:_e,bindTexture:ve,unbindTexture:ye,compressedTexImage2D:be,compressedTexImage3D:V,texImage2D:De,texImage3D:H,pixelStorei:ke,getParameter:Oe,updateUBOMapping:je,uniformBlockBinding:Me,texStorage2D:Te,texStorage3D:Ee,texSubImage2D:xe,texSubImage3D:Se,compressedTexSubImage2D:Ce,compressedTexSubImage3D:we,scissor:Ae,viewport:U,reset:W}}function Du(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new G,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):He(`canvas`)}function O(e,t,n){let r=1,i=W(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),qe(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&qe(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(e){l.generateMipmap(e)}function j(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function M(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];qe(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||qe(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?Ne:Ft.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function N(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,qe(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function P(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function F(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function I(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function L(e){ee(e.target)}function R(e){te(e.target)}function ee(e){e.removeEventListener(`dispose`,L),I(e),z(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function te(e){e.removeEventListener(`dispose`,R),I(e),B(e)}function ne(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?te(t):ee(t))}C.clear(),b.clear()}function z(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&re(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function re(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function B(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&ee(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let ie=0;function ae(){ie=0}function oe(){return ie}function se(e){ie=e}function ce(){let e=ie;return e>=p.maxTextures&&qe(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),ie+=1,e}function le(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ue(e,t){let n=f.get(e);if(e.isVideoTexture&&je(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)qe(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)qe(`WebGLRenderer: Texture marked for update but image is incomplete`);else{V(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function de(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?V(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))}function fe(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?V(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)}function pe(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?xe(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let me={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},he={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},ge={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function _e(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&qe(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,me[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,me[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,me[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,he[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,he[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,ge[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function ve(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,L),F(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=le(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&re(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function ye(e,t,n){return Math.floor(Math.floor(e/n)/t)}function be(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=ye(r.start,t.width,4),c=ye(n.start,t.width,4);r.start<=o+1&&s===c&&ye(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function V(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=ve(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=Ft.getPrimaries(Ft.workingColorSpace),n=t.colorSpace===``?null:Ft.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=O(t.image,!1,p.maxTextureSize);e=Me(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=M(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);_e(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=P(t,e);if(t.isDepthTexture)u=N(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&be(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=Os(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else qe(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?qe(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=Os(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=W(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=W(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function xe(e,t,n){if(t.image.length!==6)return;let r=ve(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=Ft.getPrimaries(Ft.workingColorSpace),o=t.colorSpace===``?null:Ft.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=Me(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=M(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=P(t,h);_e(l.TEXTURE_CUBE_MAP,t);let C;if(t.isDepthTexture){if(v=N(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?qe(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=W(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Se(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=M(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),U(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,Ae(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function Ce(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=N(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;U(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Ae(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Ae(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=M(i.internalFormat,a,o,i.normalized,i.colorSpace);U(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Ae(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Ae(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function we(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?pe(t.depthTexture,0):ue(t.depthTexture,0);let o=i.__webglTexture,s=Ae(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)U(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)U(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Te(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)we(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?we(t.__webglFramebuffer[0],e,0):we(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),Ce(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),Ce(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}function Ee(e,t,n){let r=f.get(e);t!==void 0&&Se(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Te(e)}function De(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,R),F(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&U(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=M(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=Ae(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),Ce(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),_e(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)Se(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else Se(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),_e(o,r),Se(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),_e(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)Se(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else Se(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&Te(e)}function H(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=j(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}}let Oe=[];function ke(e){if(e.samples>0){if(U(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Oe.length=0,Oe.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&Oe.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Oe))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}}function Ae(e){return Math.min(p.maxSamples,e.samples)}function U(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function je(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Me(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Ft.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&qe(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):Je(`WebGLTextures: Unsupported texture color space:`,n)),t}function W(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=ce,this.resetTextureUnits=ae,this.getTextureUnits=oe,this.setTextureUnits=se,this.setTexture2D=ue,this.setTexture2DArray=de,this.setTexture3D=fe,this.setTextureCube=pe,this.rebindTextures=Ee,this.setupRenderTarget=De,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=ke,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=U,this.dispose=ne}function Ou(e,t){function n(n,r=``){let i,a=Ft.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var ku=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Au=`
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

}`,ju=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Fi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new vo({vertexShader:ku,fragmentShader:Au,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $r(new so(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mu=class extends Qe{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new ju,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new G,k=null,A=null,j=new rs;j.viewport=new Kt;let M=new rs;M.viewport=new Kt;let N=[j,M],P=new ds,F=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new On,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new On,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new On,C[e]=t),t.getHandSpace()};function L(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function R(){r.removeEventListener(`select`,L),r.removeEventListener(`selectstart`,L),r.removeEventListener(`selectend`,L),r.removeEventListener(`squeeze`,L),r.removeEventListener(`squeezestart`,L),r.removeEventListener(`squeezeend`,L),r.removeEventListener(`end`,R),r.removeEventListener(`inputsourceschange`,ee);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}F=null,I=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,B.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&qe(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&qe(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,L),r.addEventListener(`selectstart`,L),r.addEventListener(`selectend`,L),r.addEventListener(`squeeze`,L),r.addEventListener(`squeezestart`,L),r.addEventListener(`squeezeend`,L),r.addEventListener(`end`,R),r.addEventListener(`inputsourceschange`,ee),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Jt(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new Ni(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Jt(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),B.setContext(r),B.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ee(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(F!==P.near||I!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,I=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;te(P,i);for(let e=0;e<a.length;e++)te(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ne(e,P,i)};function ne(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=nt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(e){return v[e]};let z=null;function re(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=N[n];o===void 0&&(o=new rs,o.layers.enable(n),o.viewport=new Kt,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Fi,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}z&&z(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let B=new As;B.setAnimationLoop(re),this.setAnimationLoop=function(e){z=e},this.dispose=function(){}}},Nu=new Zt,Pu=new At;Pu.set(-1,0,0,0,1,0,0,0,1);function Fu(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,mo(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Nu.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Pu),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Iu(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?qe(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):qe(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Lu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ru=null;function zu(){return Ru===null&&(Ru=new ni(Lu,16,16,k,g),Ru.name=`DFG_LUT`,Ru.minFilter=o,Ru.magFilter=o,Ru.wrapS=t,Ru.wrapT=t,Ru.generateMipmaps=!1,Ru.needsUpdate=!0),Ru}var Bu=class{constructor(e={}){let{canvas:t=Ue(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([j,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},k=null,M=null,N=[],P=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,L=!1,R=null,ee=null,te=null,ne=null;this._outputColorSpace=Me;let z=0,re=0,B=null,ie=-1,ae=null,oe=new Kt,se=new Kt,ce=null,le=new Nn(0),ue=0,de=t.width,fe=t.height,pe=1,me=null,he=null,ge=new Kt(0,0,de,fe),_e=new Kt(0,0,de,fe),ve=!1,ye=new hi,be=new _i,V=!1,xe=!1,Se=new Zt,Ce=new K,we=new Kt,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function De(){return B===null?pe:1}let H=n;function Oe(e,n){return t.getContext(e,n)}let ke,Ae,U,je,W,Ne,Pe,Fe,Ie,Le,Re,Be,Ve,He,We,Ke,Ye,Ze,Qe,$e,et,tt,nt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,at,!1),t.addEventListener(`webglcontextrestored`,ot,!1),t.addEventListener(`webglcontextcreationerror`,st,!1),H===null){let t=`webgl2`;if(H=Oe(t,e),H===null)throw Oe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}rt()}catch(e){throw t.removeEventListener(`webglcontextlost`,at,!1),t.removeEventListener(`webglcontextrestored`,ot,!1),t.removeEventListener(`webglcontextcreationerror`,st,!1),Je(`WebGLRenderer: `+e.message),e}function rt(){ke=new oc(H),ke.init(),et=new Ou(H,ke),Ae=new Bs(H,ke,e,et),U=new Eu(H,ke),Ae.reversedDepthBuffer&&h&&U.buffers.depth.setReversed(!0),ee=H.createFramebuffer(),te=H.createFramebuffer(),ne=H.createFramebuffer(),je=new lc(H),W=new ou,Ne=new Du(H,ke,U,W,Ae,et,je),Pe=new ac(I),Fe=new js(H),tt=new Rs(H,Fe),Ie=new sc(H,Fe,je,tt),Le=new dc(H,Ie,Fe,tt,je),Ze=new uc(H,Ae,Ne),We=new Vs(W),Re=new au(I,Pe,ke,Ae,tt,We),Be=new Fu(I,W),Ve=new uu,He=new _u(ke),Ye=new Ls(I,Pe,U,Le,x,s),Ke=new Tu(I,Le,Ae),nt=new Iu(H,je,Ae,U),Qe=new zs(H,ke,je),$e=new cc(H,ke,je),je.programs=Re.programs,I.capabilities=Ae,I.extensions=ke,I.properties=W,I.renderLists=Ve,I.shadowMap=Ke,I.state=U,I.info=je}S!==1009&&(F=new pc(S,t.width,t.height,o,r,i));let it=new Mu(I,H);this.xr=it,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let e=ke.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ke.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(e){e!==void 0&&(pe=e,this.setSize(de,fe,!1))},this.getSize=function(e){return e.set(de,fe)},this.setSize=function(e,n,r=!0){it.isPresenting?qe(`WebGLRenderer: Can't change size while VR device is presenting.`):(de=e,fe=n,t.width=Math.floor(e*pe),t.height=Math.floor(n*pe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(de*pe,fe*pe).floor()},this.setDrawingBufferSize=function(e,n,r){de=e,fe=n,pe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)Je(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){qe(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}F.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(oe)},this.getViewport=function(e){return e.copy(ge)},this.setViewport=function(e,t,n,r){e.isVector4?ge.set(e.x,e.y,e.z,e.w):ge.set(e,t,n,r),U.viewport(oe.copy(ge).multiplyScalar(De()).round())},this.getScissor=function(e){return e.copy(_e)},this.setScissor=function(e,t,n,r){e.isVector4?_e.set(e.x,e.y,e.z,e.w):_e.set(e,t,n,r),U.scissor(se.copy(_e).multiplyScalar(De()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(e){U.setScissorTest(ve=e)},this.setOpaqueSort=function(e){me=e},this.setTransparentSort=function(e){he=e},this.getClearColor=function(e){return e.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(B!==null){let t=B.texture.format;e=C.has(t)}if(e){let e=B.texture.type,t=w.has(e),n=Ye.getClearColor(),r=Ye.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,H.clearBufferuiv(H.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,H.clearBufferiv(H.COLOR,0,E))}else r|=H.COLOR_BUFFER_BIT}t&&(r|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&H.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),R=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,at,!1),t.removeEventListener(`webglcontextrestored`,ot,!1),t.removeEventListener(`webglcontextcreationerror`,st,!1),Ye.dispose(),Ve.dispose(),He.dispose(),Ne.dispose(),W.dispose(),Pe.dispose(),Le.dispose(),Ie.dispose(),tt.dispose(),nt.dispose(),Re.dispose(),it.dispose(),it.removeEventListener(`sessionstart`,mt),it.removeEventListener(`sessionend`,ht),gt.stop()};function at(e){e.preventDefault(),Ge(`WebGLRenderer: Context Lost.`),L=!0}function ot(){Ge(`WebGLRenderer: Context Restored.`),L=!1;let e=je.autoReset,t=Ke.enabled,n=Ke.autoUpdate,r=Ke.needsUpdate,i=Ke.type;rt(),je.autoReset=e,Ke.enabled=t,Ke.autoUpdate=n,Ke.needsUpdate=r,Ke.type=i}function st(e){Je(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ct(e){let t=e.target;t.removeEventListener(`dispose`,ct),lt(t)}function lt(e){ut(e),W.remove(e)}function ut(e){let t=W.get(e).programs;t!==void 0&&(t.forEach(function(e){Re.releaseProgram(e)}),e.isShaderMaterial&&Re.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Te);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=G(e,t,n,r,i);U.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ie.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;tt.setup(i,r,s,n,c);let h,g=Qe;if(c!==null&&(h=Fe.get(c),g=$e,g.setIndex(h)),i.isMesh)r.wireframe===!0?(U.setLineWidth(r.wireframeLinewidth*De()),g.setMode(H.LINES)):g.setMode(H.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),U.setLineWidth(e*De()),i.isLineSegments?g.setMode(H.LINES):i.isLineLoop?g.setMode(H.LINE_LOOP):g.setMode(H.LINE_STRIP)}else i.isPoints?g.setMode(H.POINTS):i.isSprite&&g.setMode(H.TRIANGLES);if(i.isBatchedMesh){if(ke.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Fe.get(c).bytesPerElement:1,o=W.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(H,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function dt(e,t,n,r){R!==null&&e.isNodeMaterial&&R.setObject(r,e),V===!0&&We.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Ct(e,t,r),e.side=0,e.needsUpdate=!0,Ct(e,t,r),e.side=2):Ct(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),R!==null&&R.renderStart(e,t,n),M=He.get(n),M.init(t),P.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),R!==null&&R.updateLights(M.state.lightsArray),xe=this.localClippingEnabled,V=We.init(this.clippingPlanes,xe),V===!0&&We.setGlobalState(this.clippingPlanes,t),R!==null&&Ke.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];dt(o,n,t,e),r.add(o)}else dt(i,n,t,e),r.add(i)}}),M=P.pop(),R!==null&&R.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=W.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ke.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ft=null;function pt(e){ft&&ft(e)}function mt(){gt.stop()}function ht(){gt.start()}let gt=new As;gt.setAnimationLoop(pt),typeof self<`u`&&gt.setContext(self),this.setAnimationLoop=function(e){ft=e,it.setAnimationLoop(e),e===null?gt.stop():gt.start()},it.addEventListener(`sessionstart`,mt),it.addEventListener(`sessionend`,ht),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){Je(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(L===!0)return;R!==null&&R.renderStart(e,t);let n=it.enabled===!0&&it.isPresenting===!0,r=F!==null&&(B===null||n)&&F.begin(I,B);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(t),t=it.getCamera()),e.isScene===!0&&e.onBeforeRender(I,e,t,B),M=He.get(e,P.length),M.init(t),M.state.textureUnits=Ne.getTextureUnits(),P.push(M),Se.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?be.setFromArrayCamera(t):ye.setFromProjectionMatrix(Se,ze,t.reversedDepth),xe=this.localClippingEnabled,V=We.init(this.clippingPlanes,xe),k=Ve.get(e,N.length),k.init(),N.push(k),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let e=I.xr.getDepthSensingMesh();e!==null&&_t(e,t,-1/0,I.sortObjects)}_t(e,t,0,I.sortObjects),k.finish(),R!==null&&R.updateLights(M.state.lightsArray),I.sortObjects===!0&&k.sort(me,he),Ee=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Ee&&Ye.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),V===!0&&We.beginShadows();let i=M.state.shadowsArray;if(Ke.render(i,e,t),V===!0&&We.endShadows(),(r&&F.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];yt(n,r,e,a)}Ee&&Ye.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];vt(k,e,n,n.viewport)}}else r.length>0&&yt(n,r,e,t),Ee&&Ye.render(e),vt(k,e,t)}B!==null&&re===0&&(Ne.updateMultisampleRenderTarget(B),Ne.updateRenderTargetMipmap(B)),r&&F.end(I),e.isScene===!0&&e.onAfterRender(I,e,t),tt.resetDefaultState(),ie=-1,ae=null,P.pop(),P.length>0?(M=P[P.length-1],Ne.setTextureUnits(M.state.textureUnits),V===!0&&We.setGlobalState(I.clippingPlanes,M.state.camera)):M=null,N.pop(),k=N.length>0?N[N.length-1]:null,R!==null&&R.renderEnd()};function _t(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?be:ye;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&we.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Se);let i=Le.update(e),a=e.material;a.visible&&k.push(e,i,a,n,we.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?be:ye;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Le.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),we.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),we.copy(e.boundingSphere.center)),we.applyMatrix4(e.matrixWorld).applyMatrix4(Se)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,we.z,s,t)}}else a.visible&&k.push(e,i,a,n,we.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)_t(i[e],t,n,r)}function vt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),V===!0&&We.setGlobalState(I.clippingPlanes,n),r&&U.viewport(oe.copy(r)),i.length>0&&bt(i,t,n),a.length>0&&bt(a,t,n),o.length>0&&bt(o,t,n),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function yt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=ke.has(`EXT_color_buffer_half_float`)||ke.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new Jt(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,Ae.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ft.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],o=r.viewport||oe;a.setSize(o.z*I.transmissionResolutionScale,o.w*I.transmissionResolutionScale);let s=I.getRenderTarget(),u=I.getActiveCubeFace(),d=I.getActiveMipmapLevel();I.setRenderTarget(a),I.getClearColor(le),ue=I.getClearAlpha(),ue<1&&I.setClearColor(16777215,.5),I.clear(),Ee&&Ye.render(n);let f=I.toneMapping;I.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),V===!0&&We.setGlobalState(I.clippingPlanes,r),bt(e,n,r),Ne.updateMultisampleRenderTarget(a),Ne.updateRenderTargetMipmap(a),ke.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ne.updateMultisampleRenderTarget(a),Ne.updateRenderTargetMipmap(a))}I.setRenderTarget(s,u,d),I.setClearColor(le,ue),p!==void 0&&(r.viewport=p),I.toneMapping=f}function bt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xt(o,t,n,s,l,c)}}function xt(e,t,n,r,i,a){R!==null&&i.isNodeMaterial&&R.setObject(e,i),e.onBeforeRender(I,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(I,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=2):I.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(I,t,n,r,i,a)}function St(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Ct(e,t,n){t.isScene!==!0&&(t=Te);let r=W.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=Re.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=Re.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Pe.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ct),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Et(e,s),d}else s.uniforms=Re.getUniforms(e),R!==null&&e.isNodeMaterial&&R.build(e,n,s),e.onBeforeCompile(s,I),d=Re.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=We.uniform),Et(e,s),r.needsLights=Ot(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=St(M.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function wt(e,t,n,r,i){let a=W.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Ct(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Tt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Sl.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Et(e,t){let n=W.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function G(e,t,n,r,i){t.isScene!==!0&&(t=Te),Ne.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=B===null?I.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Ft.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Pe.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(h=I.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=W.get(r),y=M.state.lights;if(V===!0&&(xe===!0||e!==ae)){let t=e===ae&&r.id===ie;We.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==We.numPlanes||v.numIntersection!==We.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===St(M.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?wt(r,t,i,s,h):Ct(r,t,i),R&&r.isNodeMaterial&&R.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(U.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==ie&&(ie=r.id,w=!0),C||ae!==e){U.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(H,`projectionMatrix`,e.projectionMatrix),E.setValue(H,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(H,Ce.setFromMatrixPosition(e.matrixWorld)),Ae.logarithmicDepthBuffer&&E.setValue(H,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(H,`isOrthographic`,e.isOrthographicCamera===!0),ae!==e&&(ae=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(H,`sunShadowMap`,y.state.sunShadowMap,Ne),y.state.directionalShadowMap.length>0&&E.setValue(H,`directionalShadowMap`,y.state.directionalShadowMap,Ne),y.state.spotShadowMap.length>0&&E.setValue(H,`spotShadowMap`,y.state.spotShadowMap,Ne),y.state.pointShadowMap.length>0&&E.setValue(H,`pointShadowMap`,y.state.pointShadowMap,Ne)),i.isSkinnedMesh){E.setOptional(H,i,`bindMatrix`),E.setOptional(H,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(H,`boneTexture`,e.boneTexture,Ne))}i.isBatchedMesh&&(E.setOptional(H,i,`batchingTexture`),E.setValue(H,`batchingTexture`,i._matricesTexture,Ne),E.setOptional(H,i,`batchingIdTexture`),E.setValue(H,`batchingIdTexture`,i._indirectTexture,Ne),E.setOptional(H,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(H,`batchingColorTexture`,i._colorsTexture,Ne));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&Ze.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(H,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=zu()),w){if(E.setValue(H,`toneMappingExposure`,I.toneMappingExposure),v.needsLights&&Dt(O,T),a&&r.fog===!0&&Be.refreshFogUniforms(O,a),Be.refreshMaterialUniforms(O,r,pe,fe,M.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of M.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}Sl.upload(H,Tt(v),O,Ne)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Sl.upload(H,Tt(v),O,Ne),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(H,`center`,i.center),E.setValue(H,`modelViewMatrix`,i.modelViewMatrix),E.setValue(H,`normalMatrix`,i.normalMatrix),E.setValue(H,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];nt.update(n,S),nt.bind(n,S)}}return S}function Dt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Ot(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return re},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(e,t,n){let r=W.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),W.get(e.texture).__webglTexture=t,W.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=W.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){B=e,z=t,re=n;let r=null,i=!1,a=!1;if(e){let o=W.get(e);if(o.__useDefaultFramebuffer!==void 0){U.bindFramebuffer(H.FRAMEBUFFER,o.__webglFramebuffer),oe.copy(e.viewport),se.copy(e.scissor),ce=e.scissorTest,U.viewport(oe),U.scissor(se),U.setScissorTest(ce),ie=-1;return}if(o.__webglFramebuffer===void 0)Ne.setupRenderTarget(e);else if(o.__hasExternalTextures)Ne.rebindTextures(e,W.get(e.texture).__webglTexture,W.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&W.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Ne.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=W.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ne.useMultisampledRTT(e)===!1?W.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,oe.copy(e.viewport),se.copy(e.scissor),ce=e.scissorTest}else oe.copy(ge).multiplyScalar(pe).floor(),se.copy(_e).multiplyScalar(pe).floor(),ce=ve;if(n!==0&&(r=ee),U.bindFramebuffer(H.FRAMEBUFFER,r)&&U.drawBuffers(e,r),U.viewport(oe),U.scissor(se),U.setScissorTest(ce),i){let r=W.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=W.get(e.textures[t]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=W.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,t.__webglTexture,n)}ie=-1};function kt(e){let t=W.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ae.textureFormatReadable(e.format),t.__typeReadable=Ae.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){Je(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=W.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){U.bindFramebuffer(H.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let u=kt(o);if(u.__formatReadable===!1){Je(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){Je(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&H.readPixels(t,n,r,i,et.convert(c),et.convert(l),a)}finally{let e=B===null?null:W.get(B).__webglFramebuffer;U.bindFramebuffer(H.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=W.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){U.bindFramebuffer(H.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let d=kt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,f),H.bufferData(H.PIXEL_PACK_BUFFER,a.byteLength,H.STREAM_READ),H.readPixels(t,n,r,i,et.convert(l),et.convert(u),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let p=B===null?null:W.get(B).__webglFramebuffer;U.bindFramebuffer(H.FRAMEBUFFER,p);let m=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Xe(H,m,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,f),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,a),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(f),H.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ne.setTexture2D(e,0),H.copyTexSubImage2D(H.TEXTURE_2D,n,0,0,o,s,i,a),U.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=et.convert(t.format),_=et.convert(t.type),v;t.isData3DTexture?(Ne.setTexture3D(t,0),v=H.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ne.setTexture2DArray(t,0),v=H.TEXTURE_2D_ARRAY):(Ne.setTexture2D(t,0),v=H.TEXTURE_2D),U.activeTexture(H.TEXTURE0),U.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,t.flipY),U.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),U.pixelStorei(H.UNPACK_ALIGNMENT,t.unpackAlignment);let y=U.getParameter(H.UNPACK_ROW_LENGTH),b=U.getParameter(H.UNPACK_IMAGE_HEIGHT),x=U.getParameter(H.UNPACK_SKIP_PIXELS),S=U.getParameter(H.UNPACK_SKIP_ROWS),C=U.getParameter(H.UNPACK_SKIP_IMAGES);U.pixelStorei(H.UNPACK_ROW_LENGTH,h.width),U.pixelStorei(H.UNPACK_IMAGE_HEIGHT,h.height),U.pixelStorei(H.UNPACK_SKIP_PIXELS,l),U.pixelStorei(H.UNPACK_SKIP_ROWS,u),U.pixelStorei(H.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=W.get(e),r=W.get(t),h=W.get(n.__renderTarget),g=W.get(r.__renderTarget);U.bindFramebuffer(H.READ_FRAMEBUFFER,h.__webglFramebuffer),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,W.get(e).__webglTexture,i,d+n),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,W.get(t).__webglTexture,a,m+n)),H.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,H.DEPTH_BUFFER_BIT,H.NEAREST);U.bindFramebuffer(H.READ_FRAMEBUFFER,null),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||W.has(e)){let n=W.get(e),r=W.get(t);U.bindFramebuffer(H.READ_FRAMEBUFFER,te),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,ne);for(let e=0;e<c;e++)w?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,n.__webglTexture,i),T?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,r.__webglTexture,a),i===0?T?H.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):H.copyTexSubImage2D(v,a,f,p,l,u,o,s):H.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,H.COLOR_BUFFER_BIT,H.NEAREST);U.bindFramebuffer(H.READ_FRAMEBUFFER,null),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?H.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?H.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):H.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):H.texSubImage2D(H.TEXTURE_2D,a,f,p,o,s,g,_,h);U.pixelStorei(H.UNPACK_ROW_LENGTH,y),U.pixelStorei(H.UNPACK_IMAGE_HEIGHT,b),U.pixelStorei(H.UNPACK_SKIP_PIXELS,x),U.pixelStorei(H.UNPACK_SKIP_ROWS,S),U.pixelStorei(H.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&H.generateMipmap(v),U.unbindTexture()},this.initRenderTarget=function(e){W.get(e).__webglFramebuffer===void 0&&Ne.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ne.setTextureCube(e,0):e.isData3DTexture?Ne.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ne.setTexture2DArray(e,0):Ne.setTexture2D(e,0),U.unbindTexture()},this.resetState=function(){z=0,re=0,B=null,U.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ze}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ft._getUnpackColorSpace()}};function Vu(e){let t=e>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Hu(e,t,n){let r=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(n,2147483647);return r=Math.imul(r^r>>>13,1274126177),((r^r>>>16)>>>0)/4294967296}function Uu(e){return e*e*(3-2*e)}function Wu(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=Math.floor(n),o=Uu(e-r),s=Uu(t-i),c=Uu(n-a),l=Hu(r,i,a),u=Hu(r+1,i,a),d=Hu(r,i+1,a),f=Hu(r+1,i+1,a),p=Hu(r,i,a+1),m=Hu(r+1,i,a+1),h=Hu(r,i+1,a+1),g=Hu(r+1,i+1,a+1),_=l+(u-l)*o,v=d+(f-d)*o,y=p+(m-p)*o,b=h+(g-h)*o,x=_+(v-_)*s;return x+(y+(b-y)*s-x)*c}function Gu(e,t,n,r=4){let i=0,a=.5,o=0,s=1;for(let c=0;c<r;c++)i+=Wu(e*s,t*s,n*s)*a,o+=a,a*=.5,s*=2.03;return i/o}function Ku(e,t){let n=Math.imul(e,374761393)^Math.imul(t,668265263);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function qu(e,t){let n=Math.floor(e),r=Math.floor(t),i=Uu(e-n),a=Uu(t-r),o=Ku(n,r),s=Ku(n+1,r),c=Ku(n,r+1),l=Ku(n+1,r+1),u=o+(s-o)*i;return u+(c+(l-c)*i-u)*a}function Ju(e,t,n=4){let r=0,i=.5,a=0,o=1;for(let s=0;s<n;s++)r+=qu(e*o,t*o)*i,a+=i,i*=.5,o*=2.03;return r/a}function J(e,t,n){return e<t?t:e>n?n:e}function Y(e,t,n){let r=t-e;if(Math.abs(r)<1e-12)return n<e?0:1;let i=J((n-e)/r,0,1);return i*i*(3-2*i)}var Yu=typeof window<`u`&&(window.matchMedia(`(pointer: coarse)`).matches||Math.min(window.innerWidth,window.innerHeight)<=820)?32:48;function Xu(e,t,n,r){let i=Math.imul(e,374761393)+Math.imul(t,668265263)+Math.imul(n,2147483647)+Math.imul(r,1274126177);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967295}function Zu(e,t,n,r,i){let a=e*r,o=t*r,s=n*r,c=Math.floor(a),l=Math.floor(o),u=Math.floor(s),d=a-c,f=o-l,p=s-u,m=d*d*(3-2*d),h=f*f*(3-2*f),g=p*p*(3-2*p),_=(c%r+r)%r,v=(l%r+r)%r,y=(u%r+r)%r,b=(_+1)%r,x=(v+1)%r,S=(y+1)%r,C=Xu(_,v,y,i),w=Xu(b,v,y,i),T=Xu(_,x,y,i),E=Xu(b,x,y,i),D=Xu(_,v,S,i),O=Xu(b,v,S,i),k=Xu(_,x,S,i),A=Xu(b,x,S,i),j=C+(w-C)*m,M=T+(E-T)*m,N=D+(O-D)*m,P=k+(A-k)*m,F=j+(M-j)*h;return F+(N+(P-N)*h-F)*g}var Qu=null,$u=null;function ed(){if(Qu&&$u)return{texture:Qu,cpuData:$u};let t=Yu*Yu*Yu,n=new Uint8Array(t*4),r=new Float32Array(t),i=new Float32Array(512),a=new Float32Array(512),s=new Float32Array(512);for(let e=0;e<8;e++)for(let t=0;t<8;t++)for(let n=0;n<8;n++){let r=(e*8+t)*8+n;i[r]=Xu(n,t,e,71),a[r]=Xu(n,t,e,137),s[r]=Xu(n,t,e,251)}let c=0;for(let e=0;e<Yu;e++){let t=e/Yu,o=t*8,l=Math.floor(o),u=o-l;for(let e=0;e<Yu;e++){let o=e/Yu,d=o*8,f=Math.floor(d),p=d-f;for(let e=0;e<Yu;e++){let d=e/Yu,m=d*8,h=Math.floor(m),g=m-h,_=Zu(d,o,t,6,11)*.667+Zu(d,o,t,12,23)*.333,v=Zu(d,o,t,6,37)*.667+Zu(d,o,t,12,53)*.333,y=8;for(let e=-1;e<=1;e++){let t=(l+e+8)%8;for(let n=-1;n<=1;n++){let r=(f+n+8)%8,o=(t*8+r)*8;for(let t=-1;t<=1;t++){let r=o+(h+t+8)%8,c=t+i[r]-g,l=n+a[r]-p,d=e+s[r]-u,f=c*c+l*l+d*d;f<y&&(y=f)}}}let b=Math.max(0,Math.min(1,1-Math.sqrt(y)*.96)),x=Zu(d,o,t,12,89)*.65+Zu(d,o,t,24,113)*.35;r[c]=_;let S=c*4;n[S]=_*255+.5|0,n[S+1]=v*255+.5|0,n[S+2]=b*255+.5|0,n[S+3]=x*255+.5|0,c++}}}let u=new Xt(n,Yu,Yu,Yu);return u.format=w,u.type=l,u.minFilter=o,u.magFilter=o,u.wrapS=e,u.wrapT=e,u.wrapR=e,u.unpackAlignment=1,u.needsUpdate=!0,Qu=u,$u=r,{texture:u,cpuData:r}}function td(){return Qu??ed().texture}var nd=Yu/6,rd=Yu*Yu,id=Yu-1;function ad(e,t,n){let r=$u??ed().cpuData,i=e*nd,a=t*nd,o=n*nd,s=Math.floor(i),c=Math.floor(a),l=Math.floor(o),u=i-s,d=a-c,f=o-l,p=s%Yu;p<0&&(p+=Yu);let m=c%Yu;m<0&&(m+=Yu);let h=l%Yu;h<0&&(h+=Yu);let g=p===id?0:p+1,_=m===id?0:m+1,v=h===id?0:h+1,y=h*rd,b=v*rd,x=m*Yu,S=_*Yu,C=r[y+x+p],w=r[y+x+g],T=r[y+S+p],E=r[y+S+g],D=r[b+x+p],O=r[b+x+g],k=r[b+S+p],A=r[b+S+g],j=C+(w-C)*u,M=T+(E-T)*u,N=D+(O-D)*u,P=k+(A-k)*u,F=j+(M-j)*d;return F+(N+(P-N)*d-F)*f}var od=.215,sd=.042,cd=sd*.19,ld=cd*.7,ud=.035,dd=1.05,fd=.18,pd=.215;function md(e){let t=J(e,0,1);if(t<=.18)return 0;let n=(t-fd)/.8200000000000001;return n*(.35+.65*Y(0,.1,n))}var X={yTop:1.12,yBottom:-1.02,domeStartNorm:.735,halfWidthTop:.545,halfWidthBottom:.625,halfDepth:.215,fluteX:.165,fluteWidth:.036,fluteDepth:.024,stickWidth:od,stickDepth:sd,stickBevelThickness:cd,stickBevelSize:ld,stickEdgeX:.11308599999999999,stickTopY:.54,stickBottomY:-1.48};function hd(e){return e*.55+(.5-.5*Math.cos(e*Math.PI))*.45}function gd(e){let t=J(e,0,1),n=X.halfWidthBottom+(X.halfWidthTop-X.halfWidthBottom)*t;if(t>X.domeStartNorm){let e=J((t-X.domeStartNorm)/(1-X.domeStartNorm),0,1);n*=Math.sqrt(Math.max(0,1-e*e))}return n}var _d=21,vd=-.75,yd=-1.15,bd=1.5/20,xd=2.4/32,Sd=20/1.5,Cd=32/2.4,wd=1.35;function Td(){return{front:new Float32Array(693),back:new Float32Array(693),hasHeat:!1,version:0,minX:99,maxX:-99,minY:99,maxY:-99}}function Ed(e){e.hasHeat&&(e.front.fill(0),e.back.fill(0),e.hasHeat=!1,e.version++,e.minX=99,e.maxX=-99,e.minY=99,e.maxY=-99)}function Dd(e){return e.heatGrid!==void 0&&e.heatGrid.hasHeat}function Od(e,t,n,r,i){if(r<=0)return;let a=e.heatGrid;a||(a=Td(),e.heatGrid=a);let o=Math.max(0,Math.floor((t-.92-vd)*Sd)),s=Math.min(20,Math.ceil((t+.92-vd)*Sd)),c=Math.max(0,Math.floor((n-1.95-yd)*Cd)),l=Math.min(32,Math.ceil((n+.9-yd)*Cd));if(o>s||c>l)return;let u=i===void 0||i>=-.02?1:.52,d=i===void 0||i<=.02?1:.52,f=a.front,p=a.back,m=!1;for(let e=c;e<=l;e++){let i=yd+e*xd-n,a=i<0?i*.46:i*1.05,c=a*a;if(c>=.88)continue;let l=e*_d;for(let e=o;e<=s;e++){let n=vd+e*bd-t,i=n*n+c;if(i>=.88)continue;let a=1/(1+i*9.5),o=r*a*a;if(o<=1e-6)continue;let s=l+e,h=f[s]+o*u,g=h>wd?wd:h;g>f[s]&&(f[s]=g,m=!0);let _=p[s]+o*d,v=_>wd?wd:_;v>p[s]&&(p[s]=v,m=!0)}}m&&(a.hasHeat=!0,a.version++,t-.92<a.minX&&(a.minX=t-.92),t+.92>a.maxX&&(a.maxX=t+.92),n-1.95<a.minY&&(a.minY=n-1.95),n+.9>a.maxY&&(a.maxY=n+.9))}function kd(e,t,n,r){let i=n.heatGrid;if(!i||!i.hasHeat)return 0;let a=J((e-vd)*Sd,0,19.9999),o=J((t-yd)*Cd,0,31.9999),s=a|0,c=o|0,l=a-s,u=o-c,d=c*_d+s,f=d+1,p=d+_d,m=p+1,h=i.front,g=(h[d]+(h[f]-h[d])*l)*(1-u)+(h[p]+(h[m]-h[p])*l)*u;if(r===void 0)return g;let _=J(r*(1/X.halfDepth),-1,1);if(_>=.5)return g;let v=i.back,y=(v[d]+(v[f]-v[d])*l)*(1-u)+(v[p]+(v[m]-v[p])*l)*u;if(_<=-.5)return y;let b=Y(-.5,.5,_);return y+(g-y)*b}var Ad=-1,jd={yTop:X.yTop,yBot:X.yBottom,slideY:0,iceAmount:1,iceGone:!1};function Md(e){if(e===Ad)return jd;Ad=e;let t=md(e),n=Y(.4,.975,t),r=n*n,i=-.46,a=X.yTop-t*.72,o=X.yBottom+t*.14,s=Y(.64,.9,t),c=-.88*s*s,l=a+(i-a)*n**1.38+c,u=o+(i-o)*(r*.9+n**3*.1)+c,d=1-Y(.78,.885,t),f=t>=.895||l-u<.014;return jd.yTop=l,jd.yBot=u,jd.slideY=c,jd.iceAmount=d,jd.iceGone=f,jd}var Nd={rawMelt:0,m:0,yTop:X.yTop,yBot:X.yBottom,slideY:0,bodyH:X.yTop-X.yBottom,iceAmount:1,collapse:0,endRound:0,bulletTaper:0,radialCollapseW:1,radialCollapseD:1,domeStart:X.domeStartNorm,botBevel:.072,flatKeep:.86,fluteCenter:X.fluteX,waveScale:1,erodeScale:0,carveGate:0,so:0,timeMacroY:0,timeRivY:0,poolAmt:0,w0:1,w1:1,w2:1,w3:1,pullL0:0,pullL1:0,pullR0:0,pullR1:0,hasHeatSpots:!1,creamy:!1},Pd={yBase:0,hNorm:0,bodyHalfW:.5,halfW:.5,halfD:.2,capFactor:1,domeDepthFactor:1,bodyBlend:1,invExpX:.5,invExpZ:.5,fluteVerticalMask:0,botProximity:0,rimBellyMask:0,xL0:-.35,xL1:-.2,xR0:.2,xR1:.35,invSL0:10,invSL1:10,invSR0:10,invSR1:10};function Fd(e,t=Nd){let n=J(e.melt,0,1),r=md(n),{yTop:i,yBot:a,slideY:o,iceAmount:s}=Md(n),c=Y(.4,.975,r),l=Y(.72,.94,r),u=Y(.06,.72,r);t.rawMelt=n,t.m=r,t.yTop=i,t.yBot=a,t.slideY=o,t.bodyH=Math.max(.02,i-a),t.iceAmount=s,t.collapse=c,t.endRound=l,t.bulletTaper=u,t.radialCollapseW=1-c**1.58*.85,t.radialCollapseD=1-c**1.5*.88,t.domeStart=X.domeStartNorm-u*.14-l*.08,t.botBevel=.072+u*.24+l*.16,t.flatKeep=.86*(1-u*.62)*(1-l*.85),t.fluteCenter=X.fluteX*(1-r*.25),t.creamy=!!e.creamy,t.waveScale=(1-c*.78)*s,t.erodeScale=t.creamy?0:Y(.185,.34,n)*(1-c*.42)*s,t.carveGate=Y(.16999999999999998,.19999999999999998,n),t.so=e.seedOffset,t.timeMacroY=e.time*.012,t.timeRivY=e.time*.035;let d=1-Y(.66,.9,r),f=Y(.008,.18,r);t.poolAmt=J(e.bottomPool??1.05,0,2.2)*f*d;let p=e.bottomLobes,m=e.pendantPull,h=e.time*.65;return t.w0=(p?p[0]:1)*(1+.04*Math.sin(h+.4)),t.w1=(p?p[1]:1)*(1+.04*Math.sin(h*1.15+1.9)),t.w2=(p?p[2]:1)*(1+.04*Math.sin(h*.95+3.4)),t.w3=(p?p[3]:1)*(1+.04*Math.sin(h*1.1+4.8)),t.pullL0=m?m[0]:0,t.pullL1=m?m[1]:0,t.pullR0=m?m[2]:0,t.pullR1=m?m[3]:0,t.hasHeatSpots=Dd(e),t}function Id(e,t,n,r,i,a,o,s,c,l,u){let d=(1-t*.44*(.62+.58*e))*i,f=(X.halfWidthBottom+(X.halfWidthTop-X.halfWidthBottom)*e)*d;f*=1-n*(1-r*.55)*.22*Y(.35,.92,e);let p=(1-t*.48*(.68+.45*e))*a,m=X.halfDepth*p,h=1,g=1;if(e>o){let t=J((e-o)/Math.max(.1,1-o),0,1),n=Math.sqrt(Math.max(0,1-t*t));h=n,g=n**.74}if(e<s){let t=J(1-e/s,0,1),n=Math.sqrt(Math.max(0,1-t*t));h*=c+(1-c)*n,g*=l?Math.max(.22,n):n}u.bodyHalfW=f,u.halfW=f*h,u.halfD=m*g,u.capFactor=h,u.domeDepthFactor=g}var Ld={bodyHalfW:0,halfW:0,halfD:0,capFactor:1,domeDepthFactor:1};function Rd(e,t,n=Pd){let r=t.yBot+(t.yTop-t.yBot)*e,i=J((r-t.yBot)/t.bodyH,0,1);Id(i,t.m,t.bulletTaper,t.endRound,t.radialCollapseW,t.radialCollapseD,t.domeStart,t.botBevel,t.flatKeep,!1,Ld);let a=Y(.03,.14,i)*Y(.98,.78,i)*(1-t.bulletTaper*.65);if(n.yBase=r,n.hNorm=i,n.bodyHalfW=Ld.bodyHalfW,n.halfW=Ld.halfW,n.halfD=Ld.halfD,n.capFactor=Ld.capFactor,n.domeDepthFactor=Ld.domeDepthFactor,n.bodyBlend=a,n.invExpX=2/(2+1.15*a),n.invExpZ=2/(2+1.45*a),n.fluteVerticalMask=Y(.06,.15,i)*Y(.92,.78,i),i<.24&&t.poolAmt>.005){n.botProximity=Y(.24,0,i)**1.4,n.rimBellyMask=Y(.2,.036,i)*Y(0,.025,i);let e=X.stickWidth*.5,t=Math.max(e+.08,Ld.bodyHalfW*.86),r=Math.max(.075,t-e);n.xL0=-(e+r*.62),n.xL1=-(e+r*.2),n.xR0=+(e+r*.24),n.xR1=+(e+r*.65),n.invSL0=1/Math.max(.056,r*.28),n.invSL1=1/Math.max(.046,r*.23),n.invSR0=1/Math.max(.058,r*.28),n.invSR1=1/Math.max(.05,r*.24)}else n.botProximity=0,n.rimBellyMask=0;return n}function zd(e,t,n,r,i,a){let o=r.yBase,s=e>=0?1:-1,c=t>=0?1:-1,l=Math.abs(e),u=Math.abs(t),d=s*l**+r.invExpX,f=c*u**+r.invExpZ,p=d*r.halfW,m=f*r.halfD,h=n.hasHeatSpots?kd(p,o,i,m):0,g=J(n.m+h*.62,0,1),_=Math.max(0,1-Y(.04,.58,g));if(r.fluteVerticalMask>0&&_>0&&u>.18){let e=Y(.18,.52,u),t=X.fluteWidth*(1+g*.85),i=1/t,a=(p+n.fluteCenter)*i,o=(p-n.fluteCenter)*i,s=Math.exp(-a*a*1.45)+Math.exp(-o*o*1.45),l=(Math.abs(p+n.fluteCenter)-t*1.05)/(t*.65),d=(Math.abs(p-n.fluteCenter)-t*1.05)/(t*.65),f=Math.exp(-l*l)+Math.exp(-d*d);m+=c*(-s*X.fluteDepth+f*X.fluteDepth*.16)*r.fluteVerticalMask*e*_}if(h>.001){let e=Math.min(.64,h*.44)*n.iceAmount;p*=1-e*.56;let t=X.stickDepth*.5+.01,i=m*(1-e*.86);m=Math.abs(p)<X.stickEdgeX+.02&&o<X.stickTopY+.04&&Math.abs(i)<t?c*Math.min(Math.abs(m),t):i;let a=Y(.54,.96,r.hNorm)*e*.26,s=Y(.28,.02,r.hNorm)*e*.14;o+=s-a}let v=n.so,y=d*X.halfWidthBottom,b=X.yBottom+r.hNorm*(X.yTop-X.yBottom),x=f*X.halfDepth,S=ad(y*2.4+v,b*1.7+n.timeMacroY,x*2.4)-.5,C=ad(y*7.8+v*1.7,b*1.9+n.timeRivY,x*4.5)-.5,w=Y(.08,.45,g),T=w>0||n.erodeScale>0?ad(y*18+v*2.3,b*17,x*18)-.5:0,E=1-r.botProximity*.84,D=0;if(n.erodeScale>.002&&E>.02){let e=ad(y*34+v*4.1,b*36,x*34),t=(e-.5)*1.18+(Math.abs(e-.5)-.22)*.55;D=(T*.02+t*.018)*n.erodeScale*E}let O=(.004+g*.052)*n.waveScale,k=n.creamy?.62:1,A=n.creamy?.18:1,j=n.creamy?.12:1,M=S*O*(.65+.55*l)*k+C*(.0025+g*.018)*n.waveScale*A+.014*w*T*n.waveScale*j;p+=s*(M+D)*(.48+.52*l)*r.capFactor,m+=c*(M+D*.42)*.78*r.domeDepthFactor;let N=0;if(r.botProximity>0){let e=X.stickWidth*.5,t=ad(p*3.6+v*1.1,v*.5,Math.abs(m)*3.2),i=Math.max(0,t-.36)*.014,a=Math.exp(-((Math.abs(p-r.xL0)*r.invSL0)**2.2)),d=Math.exp(-((Math.abs(p-r.xL1)*r.invSL1)**2.2)),f=Math.exp(-((Math.abs(p-r.xR0)*r.invSR0)**2.2)),g=Math.exp(-((Math.abs(p-r.xR1)*r.invSR1)**2.2)),_=a*(.04*n.w0+Math.max(-.012,n.pullL0*.024)),y=d*(.028*n.w1+Math.max(-.01,n.pullL1*.018)),b=f*(.038*n.w2+Math.max(-.012,n.pullR0*.022)),x=g*(.026*n.w3+Math.max(-.009,n.pullR1*.016)),S=(p+e+.01)/.048,C=(p-e-.01)/.048,w=p/(e*.68),T=Y(.08,.24,n.m)*(1-Y(.6,.78,n.m)),E=Math.exp(-S*S)*(.022+.024*T)*(.7+.3*n.w1),D=Math.exp(-C*C)*(.018+.022*T)*(.7+.3*n.w2),O=Math.exp(-w*w),k=.74+.26*(1-Math.min(1,Math.abs(m)/Math.max(.04,r.halfD))),A=1-J(h*.78,0,.82),j=((i+_+y+b+x)*(1-O*.88)+E+D)*n.poolAmt*A,M=.088,P=M*j/(M+j)*k*r.botProximity;o-=P,N=J(P/.048,0,1);let F=(.006*A+P*.34)*r.rimBellyMask;m+=c*F*(.58+.42*u)*(1-O*.58),p+=s*F*.16*l}a.x=p,a.y=o,a.z=m,a.hang=N}var Bd={depth:0,dx:0,dz:0,dyBot:0,dyTop:0},Vd=-1,Hd=0,Ud=X.yTop,Wd=X.yBottom,Gd=1/(X.yTop-X.yBottom),Kd=1,qd=!1,Jd=0,Yd=0,Xd=1,Zd=1,Qd=X.domeStartNorm,$d=.072,ef=.86,tf=2.6,nf=1/2.6;function rf(e,t,n,r,i=Bd){let a=J(r.melt,0,1);if(a!==Vd){Vd=a;let e=md(a),t=Md(a);Hd=e,Ud=t.yTop,Wd=t.yBot,Gd=1/Math.max(.02,t.yTop-t.yBot),Kd=t.iceAmount,qd=t.iceGone;let n=Y(.4,.975,e);Jd=Y(.72,.94,e),Yd=Y(.06,.72,e),Xd=1-n**1.58*.85,Zd=1-n**1.5*.88,Qd=X.domeStartNorm-Yd*.14-Jd*.08,$d=.072+Yd*.24+Jd*.16,ef=.86*(1-Yd*.62)*(1-Jd*.85),tf=2.6-Yd*.5,nf=1/tf}if(qd)return i.depth=-99,i.dx=-99,i.dz=-99,i.dyBot=-99,i.dyTop=-99,i;let o=J(t,Wd,Ud),s=J((o-Wd)*Gd,0,1);Id(s,Hd,Yd,Jd,Xd,Zd,Qd,$d,ef,!0,Ld);let c=Ld.halfW,l=Ld.halfD,u=kd(e,o,r,n),d=Math.min(.64,u*.44)*Kd;c*=1-d*.56,l*=1-d*.86;let f=Ud-d*.24*Y(.54,.96,s),p=Wd+d*.13*Y(.28,.02,s),m=Math.abs(e)/Math.max(.015,c),h=Math.abs(n)/Math.max(.012,l),g=(m**+tf+h**+tf)**nf,_=Math.min(c,l)+(Math.max(c,l)-Math.min(c,l))*(m/Math.max(1e-4,m+h)),v=(1-g)*_,y=f-t,b=t-p,x=Math.min(y,b);if(i.dx=c-Math.abs(e),i.dz=l-Math.abs(n),i.dyBot=b,i.dyTop=y,v>=0&&x>=0)i.depth=Math.min(v,x);else{let e=Math.max(0,-v),t=Math.max(0,-x);i.depth=-Math.hypot(e,t)}return i}function af(e,t,n,r){return rf(e,t,n,r,Bd).depth}var of={...Pd},sf={...Pd},cf={...Pd},lf={x:0,y:0,z:0},uf={x:0,y:0,z:0},df={x:0,y:0,z:0},ff={x:0,y:0,z:0},pf={x:0,y:0,z:0},mf={x:0,y:0,z:0};function hf(e,t,n,r,i,a){if(r.iceAmount<=.001)return a.sx=0,a.sy=r.yBot,a.sz=0,a.nx=0,a.ny=1,a.nz=0,a.signedOut=99,a.iceGone=!0,a;let o=J((t-r.yBot)/r.bodyH,.002,.998),s=Rd(o,r,of),c=J(Math.abs(e)/Math.max(.015,s.halfW),0,.996),l=(e>=0?1:-1)*c**(1/s.invExpX),u=(n>=0?1:-1)*Math.sqrt(Math.max(0,1-l*l));zd(l,u,r,s,i,lf);let d=l,f=u,p=lf.x,m=lf.y,h=lf.z;if(c>=.68){let t=J(Math.abs(n)/Math.max(.012,s.halfD),0,.996),a=(n>=0?1:-1)*t**(1/s.invExpZ),o=(e>=0?1:-1)*Math.sqrt(Math.max(0,1-a*a));zd(o,a,r,s,i,uf);let c=(e-lf.x)*(e-lf.x)+(n-lf.z)*(n-lf.z);(e-uf.x)*(e-uf.x)+(n-uf.z)*(n-uf.z)<c&&(d=o,f=a,p=uf.x,m=uf.y,h=uf.z)}let g=Math.atan2(d,f),_=.045;zd(Math.sin(g+_),Math.cos(g+_),r,s,i,df),zd(Math.sin(g-_),Math.cos(g-_),r,s,i,ff);let v=Math.min(.999,o+.012),y=Math.max(.001,o-.012),b=Rd(v,r,sf),x=Rd(y,r,cf);zd(d,f,r,b,i,pf),zd(d,f,r,x,i,mf);let S=df.x-ff.x,C=df.y-ff.y,w=df.z-ff.z,T=pf.x-mf.x,E=pf.y-mf.y,D=pf.z-mf.z,O=C*D-w*E,k=w*T-S*D,A=S*E-C*T,j=Math.hypot(O,k,A);j>1e-6?(O/=j,k/=j,A/=j):(O=d,k=0,A=f);let M=(e-p)*O+(t-m)*k+(n-h)*A;return t>r.yTop?M=Math.max(M,t-r.yTop):o<=.002&&t<m&&(M=Math.max(M,m-t)),a.sx=p,a.sy=m,a.sz=h,a.nx=O,a.ny=k,a.nz=A,a.signedOut=M,a.iceGone=!1,a}var gf=new URL(`noras-paletas-logo-C1LTKbE1.png`,import.meta.url).href,_f=typeof window<`u`&&(window.matchMedia(`(pointer: coarse)`).matches||Math.min(window.innerWidth,window.innerHeight)<=820),vf=_f?960:1280,yf=_f?144:192,bf=null,xf=[],Sf=!1;function Cf(e){if(bf){e(bf);return}if(xf.push(e),Sf||typeof Image>`u`)return;Sf=!0;let t=new Image;t.decoding=`async`,t.onload=()=>{bf=t;let e=xf.splice(0,xf.length);for(let n=0;n<e.length;n++)e[n](t)},t.src=gf}typeof Image<`u`&&Cf(()=>{});function wf(e){let t=Math.sin(e),n=Math.cos(e),r=.86+.14*Y(-.3,.55,t),i=1-.18*Y(-.35,-.98,t)*(1-Math.abs(n)*.4),a=1-.1*Math.max(0,t)**6,o=.84+.12*Math.abs(n)**2;return r*i*a*o*.9}function Tf(e=103){let t=_f?256:512,n=document.createElement(`canvas`),r=document.createElement(`canvas`),i=document.createElement(`canvas`);n.width=r.width=i.width=t,n.height=r.height=i.height=t;let a=n.getContext(`2d`),o=r.getContext(`2d`),s=i.getContext(`2d`),c=a.createImageData(t,t),l=o.createImageData(t,t),u=s.createImageData(t,t),d=Vu(e),f=d()*30,p=[];for(let e=0;e<28;e++){let t=e/28*Math.PI*2-Math.PI+(d()-.5)*.06,n=wf(t)*(.945+d()*.025);p.push({x:Math.cos(t)*n,y:Math.sin(t)*n})}for(let e=0;e<t;e++){let n=1-e/(t-1)*2;for(let r=0;r<t;r++){let i=r/(t-1)*2-1,a=Math.hypot(i,n),o=Math.atan2(n,i),s=wf(o),d=a/Math.max(.001,s),m=Ju(i*28+f,n*28+13.1,4),h=Ju(i*7.5+f,n*7.5+47.3,3),g=Ju(i*54+f,n*54+92.7,2),_=(h-.5)*2.8,v=.5+.5*Math.sin(o*24+_),y=.5+.5*Math.sin(o*42-_*.7),b=(v**3.2*.68+y**4.5*.32)*Y(.14,.36,d)*Y(.95,.7,d),x=n-.06,S=Math.hypot(i*1.42,x*1.04),C=(h-.5)*.14+Math.cos(o*5+f)*.032,w=1-Y(.14,.44,S+C),T=1-Y(.03,.2,Math.hypot(i*1.5,(n-.04)*1.1)),E=Y(.42,.88,d),D=Y(.74,.99,d),O=200+(m-.5)*32+(g-.5)*14,k=13+(m-.5)*14,A=13+(m-.5)*12;O=O*(1-E*.28)+E*.28*136,k=k*(1-E*.78)+E*.78*3,A=A*(1-E*.66)+E*.66*8,O=O*(1-D*.56)+D*.56*64,k*=1-D*.78,A*=1-D*.62;let j=Y(.91,.68,d);O+=(254-O)*b*.56*j,k+=(176-k)*b*.56*j,A+=(164-A)*b*.52*j;let M=J(w*(.84+m*.16),0,1);O+=(252-O)*M*.8,k+=(188-k)*M*.8,A+=(172-A)*M*.76;let N=Math.exp(-(((S+C-.2)/.085)**2));O+=(255-O)*N*.42,k+=(214-k)*N*.44,A+=(198-A)*N*.4,O+=(226-O)*T*.52,k+=(68-k)*T*.52,A+=(62-A)*T*.48;let P=128+(m-.5)*48+(g-.5)*26-b*24-T*32,F=(146+M*94-E*58+(m-.5)*24)*(1-D*.48);if(d>.84&&d<1.08)for(let e=0;e<28;e++){let t=p[e],r=i-t.x,a=n-t.y,o=r*r+a*a;if(o<.001936){let e=Math.sqrt(o),t=Y(.044,.018,e);if(O*=1-t*.42,k*=1-t*.55,A*=1-t*.55,P-=t*56,e<.016){let t=Y(.016,.007,e);O=O*(1-t)+188*t,k=k*(1-t)+126*t,A=A*(1-t)+46*t,P+=t*72,F*=1-t*.78}}}let I=(e*t+r)*4;c.data[I]=J(Math.round(O),0,255),c.data[I+1]=J(Math.round(k),0,255),c.data[I+2]=J(Math.round(A),0,255),c.data[I+3]=255;let L=J(Math.round(P),0,255);l.data[I]=l.data[I+1]=l.data[I+2]=L,l.data[I+3]=255;let R=J(Math.round(F),0,255);u.data[I]=u.data[I+1]=u.data[I+2]=R,u.data[I+3]=255}}a.putImageData(c,0,0),o.putImageData(l,0,0),s.putImageData(u,0,0);let m=new Mi(n);m.colorSpace=Me,m.anisotropy=8;let h=new Mi(r);h.anisotropy=4;let g=new Mi(i);return g.anisotropy=4,{albedo:m,bump:h,translucency:g}}function Ef(t=207){let n=_f?256:512,r=document.createElement(`canvas`),i=document.createElement(`canvas`),a=document.createElement(`canvas`);r.width=i.width=a.width=n,r.height=i.height=a.height=n;let o=r.getContext(`2d`),s=i.getContext(`2d`),c=a.getContext(`2d`),l=o.createImageData(n,n),u=s.createImageData(n,n),d=c.createImageData(n,n),f=Vu(t)()*40;for(let e=0;e<n;e++){let t=e/(n-1),r=t*Math.PI,i=Math.sin(r),a=Math.cos(r);for(let r=0;r<n;r++){let o=r/(n-1)*Math.PI*2,s=Math.cos(o)*i,c=a,p=Math.sin(o)*i,m=ad(s*.58+f,c*.58,p*.58),h=ad(s*1.45+f+9.7,c*1.15-3.1,p*1.45+2.4),g=ad(s*3.6+f+4.3,c*3.6,p*3.6),_=9+g*9,v=12+g*11,y=24+g*18,b=1-Y(.24,.88,t)*.28,x=m*.56+h*.32+g*.12,S=Y(.3,.72,x)*Y(.05,.16,t)*b,C=Y(.54,.86,x*.72+g*.28)*Y(.07,.19,t)*b;_+=(52-_)*S*.56,v+=(74-v)*S*.58,y+=(114-y)*S*.62,_+=(86-_)*C*.34,v+=(110-v)*C*.36,y+=(152-y)*C*.4;let w=.5+.5*Math.cos(o*5),T=1-Y(.03,.095,t),E=Math.exp(-(((t-(.095+w*.032))/.025)**2));_+=(94-_)*E*.58,v+=(66-v)*E*.52,y+=(52-y)*E*.44,_=_*(1-T*.76)+T*.76*42,v=v*(1-T*.78)+T*.78*30,y=y*(1-T*.76)+T*.76*26;let D=128+S*94+C*28+(g-.5)*20+E*42,O=128+(g-.5)*56-T*72+E*64,k=(e*n+r)*4;l.data[k]=J(Math.round(_),0,255),l.data[k+1]=J(Math.round(v),0,255),l.data[k+2]=J(Math.round(y),0,255),l.data[k+3]=255;let A=J(Math.round(O),0,255);u.data[k]=u.data[k+1]=u.data[k+2]=A,u.data[k+3]=255;let j=J(Math.round(D),25,235);d.data[k]=d.data[k+1]=d.data[k+2]=j,d.data[k+3]=255}}o.putImageData(l,0,0),s.putImageData(u,0,0),c.putImageData(d,0,0);let p=new Mi(r);p.colorSpace=Me,p.wrapS=e,p.anisotropy=8;let m=new Mi(i);m.wrapS=e;let h=new Mi(a);return h.wrapS=e,{albedo:p,bump:m,roughness:h}}function Df(e=311){let n=_f?128:256,r=_f?256:512,i=document.createElement(`canvas`),a=document.createElement(`canvas`);i.width=a.width=n,i.height=a.height=r;let s=i.getContext(`2d`),l=a.getContext(`2d`),u=s.createImageData(n,r),d=l.createImageData(n,r),f=Vu(e)()*50;for(let e=0;e<r;e++){let t=e/(r-1);for(let r=0;r<n;r++){let i=r/(n-1),a=Ju(i*4.2+f,t*1.4+5.1,3)*.42,o=Ju(i*36+a*9+f,t*2.5+21.3,4),s=Ju(i*135+f,t*12+54.7,2),c=Ju(i*210+f,t*46+87.2,2),l=.5+.5*Math.sin((i*18+a*12)*Math.PI),p=Y(.68,.9,c)*26,m=186+(o-.5)*44-l*18+(s-.5)*22-p,h=132+(o-.5)*38-l*18+(s-.5)*18-p*.9,g=82+(o-.5)*28-l*14+(s-.5)*14-p*.7,_=Y(.32,.5,Math.abs(i-.5));m*=1-_*.16,h*=1-_*.18,g*=1-_*.16;let v=1-Y(.16,.46,t+(o-.5)*.08);m=m*(1-v*.12)+v*.1*158,h*=1-v*.24,g*=1-v*.26;let y=128+(s-.5)*76+(o-.5)*44-p*1.4,b=(e*n+r)*4;u.data[b]=J(Math.round(m),0,255),u.data[b+1]=J(Math.round(h),0,255),u.data[b+2]=J(Math.round(g),0,255),u.data[b+3]=255;let x=J(Math.round(y),0,255);d.data[b]=d.data[b+1]=d.data[b+2]=x,d.data[b+3]=255}}s.putImageData(u,0,0),l.putImageData(d,0,0);let p=new Mi(i);p.colorSpace=Me,p.anisotropy=8;let m=new Mi(a);m.anisotropy=4;let h=vf,g=yf,_=document.createElement(`canvas`);_.width=h,_.height=g;let v=_.getContext(`2d`),y=e=>{let t=document.createElement(`canvas`);t.width=h,t.height=g;let n=t.getContext(`2d`),r=document.createElement(`canvas`);r.width=h,r.height=g;let i=r.getContext(`2d`),a=h/1280,o=Math.round(256*a),s=h-o,c=(e,t,n,r,i)=>{let a=Array.from(t),o=a.map(t=>e.measureText(t).width),s=n-(o.reduce((e,t)=>e+t,0)+i*Math.max(0,a.length-1))*.5;for(let t=0;t<a.length;t++){let n=s+o[t]*.5;e.fillText(a[t],n,r),e.strokeText(a[t],n,r),s+=o[t]+i}},l=(t,n)=>{t.clearRect(0,0,h,g),t.save(),t.filter=n>0?`blur(${n}px)`:`none`,t.fillStyle=`#000000`,t.strokeStyle=`#000000`,t.lineWidth=1.25*a,t.lineJoin=`round`,t.font=`700 ${(32*a).toFixed(2)}px "IBM Plex Sans", "Helvetica Neue", Arial, sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`;let r=158*a,i=3.2*a;c(t,`MADE IN`,r,g*.36,i),c(t,`SWEDEN`,r,g*.64,i),t.drawImage(e,o,0,s,g),t.restore()};l(n,1.1*a),l(i,3.4*a);let u=n.getImageData(0,0,h,g).data,d=i.getImageData(0,0,h,g).data,f=v.createImageData(h,g);for(let e=0;e<f.data.length;e+=4)f.data[e]=u[e+3],f.data[e+1]=d[e+3],f.data[e+2]=0,f.data[e+3]=255;v.putImageData(f,0,0)};v.fillStyle=`#000000`,v.fillRect(0,0,h,g);let b=new Mi(_);b.anisotropy=8,b.generateMipmaps=!0,b.minFilter=c,b.magFilter=o,b.wrapS=t,b.wrapT=t;let x=!1;return b.addEventListener(`dispose`,()=>{x=!0}),Cf(e=>{x||(y(e),b.needsUpdate=!0,window.dispatchEvent(new Event(`day03-texture-dirty`)))}),{albedo:p,bump:m,carving:b}}function Of(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,n}function kf(e,t,n){return Ju(e,t,n)}function Af(t){let n=_f?128:256,r=Of(n,n),i=Of(n,n),a=Of(n,n),o=r.getContext(`2d`),s=i.getContext(`2d`),c=a.getContext(`2d`),l=o.createImageData(n,n),u=s.createImageData(n,n),d=c.createImageData(n,n),f=t*11.7;for(let e=0;e<n;e++)for(let t=0;t<n;t++){let r=t/n,i=e/n,a=kf(r*9+f,i*9,3),o=kf(r*28+f*1.4,i*28,2),s=Y(.56,.92,kf(r*62+f*2.1,i*62,2)),c=212+a*32+(o-.5)*16+s*10,p=J(c+8,0,255),m=J(c-4,0,255),h=J(c-2,0,255),g=J(104+a*62+o*52+s*36,0,255),_=J(88+s*86+(1-a)*44,0,255),v=(e*n+t)*4;l.data[v]=p,l.data[v+1]=m,l.data[v+2]=h,l.data[v+3]=255,u.data[v]=u.data[v+1]=u.data[v+2]=g,u.data[v+3]=255,d.data[v]=d.data[v+1]=d.data[v+2]=_,d.data[v+3]=255}o.putImageData(l,0,0),s.putImageData(u,0,0),c.putImageData(d,0,0);let p=new Mi(r);p.colorSpace=Me,p.wrapS=p.wrapT=e;let m=new Mi(i);m.wrapS=m.wrapT=e;let h=new Mi(a);return h.wrapS=h.wrapT=e,{albedo:p,bump:m,roughness:h}}function jf(t){let n=_f?128:256,r=Of(n,n),i=Of(n,n),a=Of(n,n),o=r.getContext(`2d`),s=i.getContext(`2d`),c=a.getContext(`2d`),l=o.createImageData(n,n),u=s.createImageData(n,n),d=c.createImageData(n,n),f=t*15.3;for(let e=0;e<n;e++)for(let t=0;t<n;t++){let r=t/n,i=e/n,a=kf(r*6+f,i*6,3),o=kf(r*28+f*2.1,i*28,3),s=Y(.6,.88,a),c=J(44+a*24+s*12,0,255),p=J(22+a*14+s*7,0,255),m=J(12+a*8+s*4,0,255),h=J(100+o*85+a*45,0,255),g=J(92+o*75+(1-s)*28,0,255),_=(e*n+t)*4;l.data[_]=c,l.data[_+1]=p,l.data[_+2]=m,l.data[_+3]=255,u.data[_]=u.data[_+1]=u.data[_+2]=h,u.data[_+3]=255,d.data[_]=d.data[_+1]=d.data[_+2]=g,d.data[_+3]=255}o.putImageData(l,0,0),s.putImageData(u,0,0),c.putImageData(d,0,0);let p=new Mi(r);p.colorSpace=Me,p.wrapS=p.wrapT=e;let m=new Mi(i);m.wrapS=m.wrapT=e;let h=new Mi(a);return h.wrapS=h.wrapT=e,{albedo:p,bump:m,roughness:h}}function Mf(t){let n=_f?128:256,r=Of(n,n),i=Of(n,n),a=Of(n,n),o=r.getContext(`2d`),s=i.getContext(`2d`),c=a.getContext(`2d`),l=o.createImageData(n,n),u=s.createImageData(n,n),d=c.createImageData(n,n),f=t*9.3;for(let e=0;e<n;e++)for(let t=0;t<n;t++){let r=t/n,i=e/n,a=Y(.35,.95,Math.sin(r*Math.PI*22+f)*Math.sin(i*Math.PI*10+f*.7)*.5+.5),o=kf(r*12+f,i*12,3),s=Y(.36,.5,Math.abs(i-.5)),c=248+o*7-a*12,p=212+o*18-a*18,m=26+o*24+s*145;c=J(c+s*6,0,255),p=J(p+s*28,0,255),m=J(m,0,255);let h=J(155-a*95+o*35,0,255),g=J(82+s*90+a*30,0,255),_=(e*n+t)*4;l.data[_]=c,l.data[_+1]=p,l.data[_+2]=m,l.data[_+3]=255,u.data[_]=u.data[_+1]=u.data[_+2]=h,u.data[_+3]=255,d.data[_]=d.data[_+1]=d.data[_+2]=g,d.data[_+3]=255}o.putImageData(l,0,0),s.putImageData(u,0,0),c.putImageData(d,0,0);let p=new Mi(r);p.colorSpace=Me,p.wrapS=p.wrapT=e;let m=new Mi(i);m.wrapS=m.wrapT=e;let h=new Mi(a);return h.wrapS=h.wrapT=e,{albedo:p,bump:m,roughness:h}}function Nf(t,n){let r=_f?128:256,i=Of(r,r),a=Of(r,r),o=Of(r,r),s=i.getContext(`2d`),c=a.getContext(`2d`),l=o.getContext(`2d`),u=s.createImageData(r,r),d=c.createImageData(r,r),f=l.createImageData(r,r),p=t*13.9;for(let e=0;e<r;e++)for(let t=0;t<r;t++){let i=t/r,a=e/r,o=kf(i*20+p,a*20,4),s=Y(.28,.78,kf(i*42+p*1.7,a*42,2)),c=Y(.68,.94,o),l,m,h;n===`dark`?(l=J(20+o*20+c*12-(1-s)*8,8,64),m=J(15+o*16+c*9-(1-s)*7,7,52),h=J(14+o*14+c*8-(1-s)*6,7,48)):(l=J(146+o*52-(1-s)*26,84,218),m=J(102+o*42-(1-s)*22,54,174),h=J(56+o*28-(1-s)*18,28,116));let g=J(65+o*125+s*65,0,255),_=J(195+(1-s)*48+o*18,0,255),v=(e*r+t)*4;u.data[v]=l,u.data[v+1]=m,u.data[v+2]=h,u.data[v+3]=255,d.data[v]=d.data[v+1]=d.data[v+2]=g,d.data[v+3]=255,f.data[v]=f.data[v+1]=f.data[v+2]=_,f.data[v+3]=255}s.putImageData(u,0,0),c.putImageData(d,0,0),l.putImageData(f,0,0);let m=new Mi(i);m.colorSpace=Me,m.wrapS=m.wrapT=e;let h=new Mi(a);h.wrapS=h.wrapT=e;let g=new Mi(o);return g.wrapS=g.wrapT=e,{albedo:m,bump:h,roughness:g}}var Pf=new Map;function Ff(e,t){let n=Pf.get(e);if(n)return n;let r=t();return Pf.set(e,r),r}function If(e){return Ff(`strawberry:${e}`,()=>Tf(e))}function Lf(e){return Ff(`blueberry:${e}`,()=>Ef(e))}function Rf(e){return Ff(`wood:${e}`,()=>Df(e))}function zf(e){return Ff(`raspberry:${e}`,()=>Af(e))}function Bf(e){return Ff(`chocolate:${e}`,()=>jf(e))}function Vf(e){return Ff(`lemon:${e}`,()=>Mf(e))}function Hf(e,t){return Ff(`kaksmulor:${t}:${e}`,()=>Nf(e,t))}function Uf(){for(let e of Pf.values())for(let t of Object.values(e))t instanceof Gt&&t.dispose();Pf.clear()}function Wf(e){let t=new Zs(e),n=new Fn;n.background=new Nn(12100506);let r=[],i=[],a=(e,t,i,a,o)=>{let s=new so(e,t);r.push(s);let c=new $r(s,i);c.position.set(a[0],a[1],a[2]),o&&c.lookAt(o[0],o[1],o[2]),n.add(c)},o=new Vr({color:new Nn(3.2,2.95,2.75),side:2}),s=new Vr({color:new Nn(3.6,3.5,3.45),side:2}),c=new Vr({color:new Nn(3.4,3.3,3.2),side:2}),l=new Vr({color:new Nn(2.4,2.28,2.18),side:2}),u=new Vr({color:new Nn(.08,.06,.07),side:2});i.push(o,s,c,l,u),a(14,14,o,[0,.2,-6.5]),a(2,12,s,[-5.8,.5,2.2],[0,.3,0]),a(2.2,12,c,[5.8,.6,2],[0,.3,0]),a(8,3,l,[0,6.2,1],[0,0,0]),a(3.4,9,u,[-4,0,5.2],[0,0,0]),a(3.4,9,u,[4,0,5.2],[0,0,0]);let d=t.fromScene(n,.025);t.dispose();for(let e of r)e.dispose();for(let e of i)e.dispose();return d.texture}var Gf=[{id:`mango`,label:`Mango`,swatch:`#f29214`,sigma:[.24,2.45,9.6],core:[1.48,.78,.09],mid:[1.24,.44,.028],deep:[.82,.18,.008],waterCloudiness:.36,creamAlbedo:[.9,.36,.025],creamSss:[1.12,.54,.07],creamDeep:[.54,.15,.008],stain:[.94,.48,.06],dropSigma:[.22,1.75,4.9]},{id:`lemon`,label:`Lemon`,swatch:`#f2de41`,sigma:[.26,.4,6.8],core:[1.62,1.56,.44],mid:[1.38,1.24,.16],deep:[.96,.78,.05],waterCloudiness:.08,creamAlbedo:[.92,.74,.16],creamSss:[1.12,.94,.28],creamDeep:[.6,.43,.05],stain:[.94,.84,.22],dropSigma:[.2,.32,3.2]},{id:`orange`,label:`Orange`,swatch:`#f26d1d`,sigma:[.2,3.05,9.4],core:[1.66,.82,.16],mid:[1.44,.4,.05],deep:[.98,.14,.02],waterCloudiness:.1,creamAlbedo:[.9,.28,.045],creamSss:[1.14,.44,.1],creamDeep:[.54,.11,.014],stain:[.94,.42,.09],dropSigma:[.2,2.05,4.8]},{id:`kiwi`,label:`Kiwi`,swatch:`#7b8f4e`,sigma:[3.1,1.95,5.2],core:[.76,.92,.42],mid:[.48,.62,.22],deep:[.22,.3,.095],waterCloudiness:.26,creamAlbedo:[.38,.48,.21],creamSss:[.56,.68,.32],creamDeep:[.19,.25,.1],stain:[.44,.54,.24],dropSigma:[2.05,1.35,3.45]},{id:`watermelon`,label:`Watermelon`,swatch:`#f24d64`,sigma:[.28,5.15,4.15],core:[1.58,.58,.56],mid:[1.32,.22,.3],deep:[.84,.05,.14],waterCloudiness:.02,creamAlbedo:[.84,.15,.22],creamSss:[1.08,.26,.34],creamDeep:[.42,.048,.09],stain:[.93,.28,.38],dropSigma:[.24,3,2.5]},{id:`strawberry`,label:`Strawberry`,swatch:`#e83845`,sigma:[.4,6.15,5.8],core:[1.48,.54,.4],mid:[1.2,.2,.19],deep:[.76,.03,.08],waterCloudiness:0,creamAlbedo:[.76,.085,.115],creamSss:[1.04,.18,.2],creamDeep:[.34,.024,.042],stain:[.88,.26,.32],dropSigma:[.26,3.45,3.25]},{id:`raspberry`,label:`Raspberry`,swatch:`#c81c5b`,sigma:[.68,7.6,4.15],core:[1.4,.26,.52],mid:[1.04,.07,.28],deep:[.54,.02,.14],waterCloudiness:.08,creamAlbedo:[.4,.052,.102],creamSss:[.64,.11,.19],creamDeep:[.15,.016,.036],stain:[.78,.14,.36],dropSigma:[.44,4.3,2.35]},{id:`blueberry`,label:`Blueberry`,swatch:`#2d58b8`,sigma:[6.4,3.35,1.05],core:[.34,.64,1.38],mid:[.12,.34,.96],deep:[.04,.14,.5],waterCloudiness:.14,creamAlbedo:[.1,.36,.72],creamSss:[.24,.54,.94],creamDeep:[.035,.15,.42],stain:[.16,.32,.68],dropSigma:[3.85,2.05,.68]},{id:`banana`,label:`Banana`,swatch:`#ebd367`,sigma:[.4,.78,3.9],core:[1.54,1.4,.76],mid:[1.28,1.08,.38],deep:[.88,.68,.18],waterCloudiness:.42,creamAlbedo:[.9,.72,.24],creamSss:[1.1,.9,.36],creamDeep:[.58,.4,.08],stain:[.86,.74,.36],dropSigma:[.32,.62,2.15]},{id:`chocolate`,label:`Chocolate`,swatch:`#57301e`,sigma:[5.2,8.9,13],core:[.46,.21,.1],mid:[.24,.1,.04],deep:[.1,.035,.015],waterCloudiness:.66,creamAlbedo:[.21,.092,.045],creamSss:[.36,.165,.085],creamDeep:[.075,.028,.012],stain:[.32,.15,.08],dropSigma:[2.8,4.9,6.8]}],Kf=Object.fromEntries(Gf.map(e=>[e.id,e])),qf=[{id:`blueberry`,label:`Blueberry`,swatch:`#272452`},{id:`chocolate`,label:`Chocolate`,swatch:`#3d2013`},{id:`shaved-lemon`,label:`Shaved lemon`,swatch:`#f5d738`},{id:`strawberry`,label:`Strawberry`,swatch:`#d92836`},{id:`tajin`,label:`Tajín`,swatch:`#c84110`},{id:`raspberry`,label:`Raspberry`,swatch:`#b9164d`},{id:`kaksmulor`,label:`Kaksmulor`,swatch:`#302420`}],Jf={base:`water`,flavors:[`strawberry`],toppings:[`strawberry`,`blueberry`]},Yf=[{id:`berry-classic`,name:`Berry Classic`,seed:1,recipe:{base:`water`,flavors:[`strawberry`],toppings:[`strawberry`,`blueberry`]}},{id:`mango-sunrise`,name:`Mango Tajín`,seed:4,recipe:{base:`water`,flavors:[`mango`],toppings:[`tajin`]}},{id:`berry-cream`,name:`Berry Milk`,seed:6,recipe:{base:`coconut`,flavors:[`strawberry`],toppings:[`strawberry`,`raspberry`]}},{id:`pink-lemonade`,name:`Pink Lemonade`,seed:7,recipe:{base:`water`,flavors:[`raspberry`,`lemon`],toppings:[`raspberry`,`shaved-lemon`]}},{id:`blueberry-ice`,name:`Blueberry Ice`,seed:9,recipe:{base:`water`,flavors:[`blueberry`],toppings:[`blueberry`,`shaved-lemon`]}},{id:`choco-banana`,name:`Choco Banana`,seed:11,recipe:{base:`coconut`,flavors:[`banana`,`chocolate`],toppings:[`chocolate`,`kaksmulor`]}},{id:`mango-kiwi`,name:`Tropical Zest`,seed:15,recipe:{base:`water`,flavors:[`mango`,`kiwi`],toppings:[`shaved-lemon`,`raspberry`]}}];function Xf(e,t){if(e.base!==t.base||e.flavors.length!==t.flavors.length||e.toppings.length!==t.toppings.length)return!1;for(let n=0;n<e.flavors.length;n++)if(e.flavors[n]!==t.flavors[n])return!1;let n=new Set(t.toppings);for(let t=0;t<e.toppings.length;t++)if(!n.has(e.toppings[t]))return!1;return!0}var Zf={sigma:[.45,.55,.72],core:[1.34,1.26,1.06],mid:[1.08,.99,.8],deep:[.76,.66,.48],waterCloudiness:.96,creamAlbedo:[.9,.8,.56],creamSss:[1.05,.92,.64],creamDeep:[.6,.48,.28],stain:[.88,.78,.54],dropSigma:[.38,.44,.54]};function Qf(e,t,n=.5){return[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n]}function $f(e){let t=e.base===`coconut`?`coconut`:`water`,n=[];for(let t of e.flavors)if(t in Kf&&!n.includes(t)&&n.push(t),n.length>=2)break;t===`water`&&n.length===0&&n.push(`strawberry`);let r=new Set(qf.map(e=>e.id)),i=[];for(let t of e.toppings)r.has(t)&&!i.includes(t)&&i.push(t);return{base:t,flavors:n,toppings:i}}function ep(e){let t=$f(e),n=t.base===`coconut`,r=t.flavors.length>0?Kf[t.flavors[0]]:n?Zf:Kf.strawberry,i=t.flavors.length>1?Kf[t.flavors[1]]:r,a=t.flavors.length>1&&t.flavors[0]!==t.flavors[1],o=+(t.flavors.length>0&&t.flavors[0]===`kiwi`),s=t.flavors.length>1?+(t.flavors[1]===`kiwi`):o,c=n?1:Math.max(r.waterCloudiness,i.waterCloudiness*.85+r.waterCloudiness*.15),l=n?r.creamAlbedo:Qf(r.creamAlbedo,[r.mid[0]*.72,r.mid[1]*.72,r.mid[2]*.72],.45),u=n?i.creamAlbedo:Qf(i.creamAlbedo,[i.mid[0]*.72,i.mid[1]*.72,i.mid[2]*.72],.45),d=Qf(r.stain,i.stain,a?.62:0),f=Qf(l,u,a?.58:0),p=n?t.flavors.length===0?Zf.stain:Qf(d,[Math.min(1,f[0]*1.05+.1),Math.min(1,f[1]*1.05+.1),Math.min(1,f[2]*1.05+.1)],.68):d,m=Qf(r.dropSigma,i.dropSigma,a?.58:0),h=n&&t.flavors.length>0?Qf(m,[-Math.log(Math.max(.14,Math.min(.95,f[0]*1.05+.06)))*1.65,-Math.log(Math.max(.14,Math.min(.95,f[1]*1.05+.06)))*1.65,-Math.log(Math.max(.14,Math.min(.95,f[2]*1.05+.06)))*1.65],.65):m,g=[.24+p[0]*.28,.16+p[1]*.26,.16+p[2]*.26];return{isCoconut:n,opacity:c,isDual:a,kiwiMaskA:o,kiwiMaskB:s,sigmaA:r.sigma,coreA:r.core,midA:r.mid,deepA:r.deep,creamAlbedoA:l,creamSssA:r.creamSss,creamDeepA:r.creamDeep,sigmaB:i.sigma,coreB:i.core,midB:i.mid,deepB:i.deep,creamAlbedoB:u,creamSssB:i.creamSss,creamDeepB:i.creamDeep,stainColor:p,dropSigma:h,dropCreamColor:f,shadowTint:g}}var tp=typeof window<`u`&&(window.matchMedia(`(pointer: coarse)`).matches||Math.min(window.innerWidth,window.innerHeight)<=820),np={uSideLightDir:{value:new K(-.88,.22,-.42).normalize()},uTransBoost:{value:1.45}};function rp(e,t,n){let r=Math.max(n-Math.abs(e-t),0)/n;return Math.min(e,t)-r*r*n*.25}function ip(e,t=.16,n=0){let r=Vu(e+n*197),i=r()*30,a=n===1,o=n===2,s=n===3,c=s?tp?24:36:tp?36:54,l=[0,.22,.46,.68,.85,.955,.995],u=[{rMul:1.012,zFrac:.84,uvR:.975},{rMul:1.028,zFrac:.48,uvR:.985},{rMul:1.034,zFrac:0,uvR:.992},{rMul:1.028,zFrac:-.48,uvR:.985},{rMul:1.012,zFrac:-.84,uvR:.975}],d=(r()-.5)*.08,f=r()*Math.PI*2,p=s?.44+r()*.14:o?.26+r()*.08:a?t*(1.06+r()*.16):t,m=0,h=0,g=[];if(a){let e=(r()<.5?0:Math.PI)+(r()-.5)*.95,t=Math.cos(e),n=Math.sin(e),i=(r()-.5)*.16,a=.34;m=t*(i+a),h=n*(i+a),g.push({nx:-t,ny:-n,dist:a})}else if(o){let e=r()*Math.PI*2,t=.82+r()*.24;m=Math.cos(e)*.36,h=Math.sin(e)*.36;let n=e+t+Math.PI*.5,i=e-t-Math.PI*.5,a=.24+r()*.07,o=.24+r()*.07;g.push({nx:Math.cos(n),ny:Math.sin(n),dist:a}),g.push({nx:Math.cos(i),ny:Math.sin(i),dist:o})}else if(s){let e=r()*Math.PI*2,t=.16+r()*.36;m=Math.cos(e)*t,h=Math.sin(e)*t;let n=r()<.55?4:3,i=r()*Math.PI*2;for(let e=0;e<n;e++){let t=i+e/n*Math.PI*2+(r()-.5)*.42;g.push({nx:Math.cos(t),ny:Math.sin(t),dist:.24+r()*.14})}}function _(e){let t=wf(e),n=1+d*Math.cos(e),r=1+.025*Math.sin(e*3+f),i=1+.012*Math.cos(e*26);return t*n*r*i}function v(e,t){if(m===0&&h===0)return _(Math.atan2(t,e));let n=.02,r=1.95;for(let i=0;i<12;i++){let i=.5*(n+r),a=m+e*i,o=h+t*i;Math.hypot(a,o)<_(Math.atan2(o,a))?n=i:r=i}return .5*(n+r)}function y(e){let t=Math.cos(e),n=Math.sin(e),r=v(t,n);if(g.length===0)return{r,isKnife:!1};let i=999;for(let e of g){let r=t*e.nx+n*e.ny;r>1e-4&&(i=Math.min(i,e.dist/r))}let a=rp(r,i,s?.055:.048);return{r:Math.max(.04,a),isKnife:i<r+.03}}let b=new Float32Array(c+1),x=new Uint8Array(c+1),S=0,C=0;for(let e=0;e<c;e++){let t=e/c*Math.PI*2-Math.PI,n=y(t);b[e]=n.r,x[e]=+!!n.isKnife,S+=m+Math.cos(t)*n.r,C+=h+Math.sin(t)*n.r}b[c]=b[0],x[c]=x[0];let w=g.length>0?S/c:0,T=g.length>0?C/c:0,E=.01;if(g.length>0)for(let e=0;e<c;e++){let t=e/c*Math.PI*2-Math.PI,n=m+Math.cos(t)*b[e]-w,r=h+Math.sin(t)*b[e]-T;E=Math.max(E,Math.hypot(n,r))}let D=g.length>0?.96/E:1,O=p*.5,k=[],A=[],j=[];function M(e,t,n,r,i){k.push((e-w)*D,(t-T)*D,n),A.push(J(.5+.5*r,.002,.998),J(.5+.5*i,.002,.998))}function N(e,t,n,r){let a=1+.16*J(t,-1,1),o=(Gu(e*3.6+i,t*3.6,n*1.7,3)-.5)*.032,c=1-(s?.16:.1)*r*r;return n*(O*a*c+o)}function P(e,t,n=1){if(g.length===0){let r=Math.atan2(t,e),i=_(r),a=wf(r),o=i>1e-4?a/i*n:n;return[e*o,t*o]}return[e*n,t*n]}let F=[],[I,L]=P(m,h,1);M(m,h,N(m,h,1,0),I,L);for(let e=1;e<l.length;e++){let t=l[e];F.push(k.length/3);for(let e=0;e<=c;e++){let n=e/c*Math.PI*2-Math.PI,r=b[e]*t,i=m+Math.cos(n)*r,a=h+Math.sin(n)*r,[o,s]=P(i,a,1);M(i,a,N(i,a,1,t),o,s)}}for(let e=0;e<u.length;e++){let t=u[e];F.push(k.length/3);for(let e=0;e<=c;e++){let n=e/c*Math.PI*2-Math.PI,r=x[e]===1,i=r?1:1-.015*(.5+.5*Math.cos(n*26))**4*(1-Math.abs(t.zFrac)),a=b[e]*(r?1+(t.rMul-1)*.55:t.rMul)*i,o=m+Math.cos(n)*a,s=h+Math.sin(n)*a,l=O*(1+.16*J(s,-1,1))*.9*t.zFrac,[u,d]=P(o,s,r?.96:t.uvR);M(o,s,l,u,d)}}for(let e=l.length-1;e>=1;e--){let t=l[e];F.push(k.length/3);for(let e=0;e<=c;e++){let n=e/c*Math.PI*2-Math.PI,r=b[e]*t,i=m+Math.cos(n)*r,a=h+Math.sin(n)*r,[o,s]=P(i,a,1);M(i,a,N(i,a,-1,t),o,s)}}let R=k.length/3;M(m,h,N(m,h,-1,0),I,L);let ee=F[0];for(let e=0;e<c;e++)j.push(0,ee+e,ee+e+1);for(let e=0;e<F.length-1;e++){let t=F[e],n=F[e+1];for(let e=0;e<c;e++){let r=t+e,i=t+e+1,a=n+e,o=n+e+1;j.push(r,a,i),j.push(i,a,o)}}let te=F[F.length-1];for(let e=0;e<c;e++)j.push(R,te+e+1,te+e);let ne=new kr;return ne.setAttribute(`position`,new _r(k,3)),ne.setAttribute(`uv`,new _r(A,2)),ne.setIndex(j),ne.computeVertexNormals(),ne}function ap(e,t=0){let n=Vu(e+t*151),r=n()*40,i=n()*Math.PI*2,a=.85+n()*.08,o=.96+n()*.07,s=.96+n()*.07,c=new co(1,tp?20:32,tp?14:24),l=c.attributes.position;for(let e=0;e<l.count;e++){let t=l.getX(e),n=l.getY(e),c=l.getZ(e),u=Math.acos(J(n,-1,1)),d=Math.atan2(c,t),f=1+(Gu(t*2.6+r,n*2.6,c*2.6,3)-.5)*.08,p=0;if(u<.52){let e=(.5+.5*Math.cos(d*5+i))**1.45,t=1-Y(0,.24,u),n=Math.exp(-(((u-.27)/.085)**2))*(.45+.85*e);f*=1-t*.2+n*.09,p+=n*.095-t*.14}if(u>Math.PI-.26){let e=Y(Math.PI-.26,Math.PI,u);f*=1-e*.09}let m=t*f*o,h=n*a*f+p,g=c*f*s;l.setXYZ(e,m,h,g)}return c.computeVertexNormals(),c}function op(){let e=X.stickWidth*.5,t=X.stickTopY,n=X.stickBottomY,r=e,i=new ya;i.absarc(0,n+r,r,Math.PI,Math.PI*2,!1),i.lineTo(e,t-r),i.absarc(0,t-r,r,0,Math.PI,!1),i.closePath();let a=X.stickDepth*.62,o=new ro(i,{depth:a,bevelEnabled:!0,bevelThickness:X.stickBevelThickness,bevelSize:X.stickBevelSize,bevelSegments:4,curveSegments:20});o.translate(0,0,-a*.5);let s=o.attributes.position,c=o.attributes.uv,l=t-n;for(let e=0;e<s.count;e++){let t=s.getX(e),r=s.getY(e),i=J(.5+(t+s.getZ(e)*.35)/(X.stickWidth*1.08),.01,.99),a=J((r-n)/l,0,1);c.setXY(e,i,a)}return o.computeVertexNormals(),o}function sp(e){let t={value:new K(0,0,0)},n={value:0},r=new xo({map:e.albedo,bumpMap:e.bump,bumpScale:.016,roughness:.56,metalness:0,clearcoat:.16,clearcoatRoughness:.36,specularIntensity:.38,envMapIntensity:.24});return r.customProgramCacheKey=()=>`strawberry-softbend-v2`,r.onBeforeCompile=r=>{r.uniforms.uTranslucencyMap={value:e.translucency},r.uniforms.uBacklightDir={value:new K(0,.08,-1).normalize()},r.uniforms.uBend=t,r.uniforms.uThaw=n,r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
        uniform vec3 uBend;
        varying vec2 vBerryUv;
        varying vec3 vBerryWorldNormal;
        varying vec3 vBerryWorldPos;`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
        {
          float dBdx = 2.0 * uBend.x * position.x + 2.0 * uBend.z * abs(position.x);
          float dBdy = 2.0 * uBend.x * position.y + 2.0 * uBend.y * abs(position.y);
          objectNormal = normalize(vec3(
            objectNormal.x - objectNormal.z * dBdx,
            objectNormal.y - objectNormal.z * dBdy,
            objectNormal.z
          ));
        }`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        {
          float bR2 = position.x * position.x + position.y * position.y;
          float bendZ = uBend.x * bR2 + uBend.y * position.y * abs(position.y) + uBend.z * position.x * abs(position.x);
          transformed.z += bendZ;
          // Subtle length-preserving inward draw so soft berry tissue curls naturally without stretching
          float bendMag = abs(uBend.x) + abs(uBend.y) * 0.65 + abs(uBend.z) * 0.65;
          transformed.xy *= 1.0 - clamp(bendMag * 0.16 * bR2, 0.0, 0.22);
        }`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
        vBerryUv = uv;
        vec4 berryWp = modelMatrix * vec4(transformed, 1.0);
        vBerryWorldPos = berryWp.xyz;
        vBerryWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`),r.fragmentShader=r.fragmentShader.replace(`#include <common>`,`#include <common>
        uniform sampler2D uTranslucencyMap;
        uniform vec3 uBacklightDir;
        uniform float uThaw;
        varying vec2 vBerryUv;
        varying vec3 vBerryWorldNormal;
        varying vec3 vBerryWorldPos;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, 0.22, clamp(uThaw, 0.0, 1.0) * 0.72);`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
        {
          vec3 bViewDir = normalize(cameraPosition - vBerryWorldPos);
          vec3 bNorm = normalize(vBerryWorldNormal);
          float sssMask = texture2D(uTranslucencyMap, vBerryUv).r;
          // Strong studio lightbox transmission through thin strawberry slice!
          float viewBack = pow(clamp(dot(bViewDir, -uBacklightDir), 0.0, 1.0), 1.4) * 0.65 + 0.35;
          float faceWrap = 0.55 + 0.45 * abs(dot(bNorm, uBacklightDir));
          // Luminous fiery scarlet-crimson to warm coral-peach backlit core transmission
          vec3 sssTint = mix(vec3(1.22, 0.14, 0.06), vec3(1.42, 0.62, 0.42), smoothstep(0.50, 0.96, sssMask));
          vec3 sssGlow = diffuseColor.rgb * sssTint * (0.55 + 1.05 * sssMask) * viewBack * faceWrap;
          reflectedLight.directDiffuse += sssGlow * 0.78;
        }`)},{material:r,uBend:t,uThaw:n}}function cp(e){let t={value:0},n=new xo({map:e.albedo,bumpMap:e.bump,bumpScale:.022,roughnessMap:e.roughness,roughness:.9,metalness:0,clearcoat:0,specularIntensity:.16,envMapIntensity:.06});return n.customProgramCacheKey=()=>`blueberry-wetthaw-v5`,n.onBeforeCompile=e=>{e.uniforms.uThaw=t,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        varying vec3 vBlueWorldPos;
        varying vec3 vBlueWorldNormal;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
        vBlueWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vBlueWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        uniform float uThaw;
        varying vec3 vBlueWorldPos;
        varying vec3 vBlueWorldNormal;`).replace(`#include <color_fragment>`,`#include <color_fragment>
        {
          // Wetting uncovered blueberry skin deepens & saturates its indigo skin while keeping subtle dusty-blue bloom
          vec3 wetRich = pow(max(diffuseColor.rgb, vec3(0.0001)), vec3(1.16)) * vec3(0.68, 0.74, 0.92);
          diffuseColor.rgb = mix(diffuseColor.rgb, wetRich, clamp(uThaw, 0.0, 1.0) * 0.58);
        }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        // Dry berry stays softly matte-powdery; watery meltwater fills the waxy bloom and turns skin glossier!
        roughnessFactor = mix(roughnessFactor, min(roughnessFactor, 0.28), clamp(uThaw, 0.0, 1.0) * 0.76);`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
        {
          vec3 vDir = normalize(cameraPosition - vBlueWorldPos);
          vec3 nDir = normalize(vBlueWorldNormal);
          float ndv = clamp(abs(dot(nDir, vDir)), 0.0, 1.0);
          float thaw = clamp(uThaw, 0.0, 1.0);

          // Suppress grazing backlight & studio-env Fresnel wash at spherical rims so berries NEVER wear a white frozen halo!
          float rimMask = smoothstep(0.04, 0.56, ndv);
          reflectedLight.indirectSpecular *= mix(0.06, 0.65, rimMask);
          reflectedLight.directSpecular *= mix(0.08, 0.85, rimMask);
          reflectedLight.indirectDiffuse *= mix(0.72, 1.0, smoothstep(0.04, 0.45, ndv));

          // Watery wet catchlights appear ONLY when meltwater coats the emerging berry (zero shiny blobs when dry!)
          float wetGloss = thaw * thaw;
          if (wetGloss > 0.01) {
            vec3 lA = normalize(vec3(-0.52, 0.54, 0.66));
            vec3 lB = normalize(vec3(0.56, 0.38, 0.73));
            vec3 hA = lA + vDir;
            hA *= inversesqrt(max(dot(hA, hA), 1e-8));
            vec3 hB = lB + vDir;
            hB *= inversesqrt(max(dot(hB, hB), 1e-8));
            float spA = pow(max(dot(nDir, hA), 0.0), 140.0);
            float spB = pow(max(dot(nDir, hB), 0.0), 105.0);
            reflectedLight.directSpecular += vec3(1.18, 1.24, 1.38) * (spA * 0.65 + spB * 0.34) * wetGloss;
          }
        }`)},{material:n,uThaw:t}}function lp(e,t=0){let n=Vu(e*73+19+t*131),r=[],i=[],a=[],o=[],s=[],c=[],l=[],u=t===1,d=t===2,f=t===3,p=t===4,m=t===5,h=u?1.12+n()*.14:.94+n()*.12,g=u?.9+n()*.12:.96+n()*.1,_=u?.54+n()*.12:d||f?.92+n()*.08:.86+n()*.14,v=1+(h-1)*.28,y=1+(g-1)*.28,b=1+(_-1)*.34,x=p||m?0:(n()-.5)*.16,S=p||m?0:(n()-.5)*.12;function C(e){let t=J(e,0,1);return t<=.04045?t/12.92:((t+.055)/1.055)**2.4}function w(e,t,n){let r=t*t;return[(e+x*r)*h,t*g,(n+S*r)*_]}function T(e,t,n){let a=r[e*3],o=r[e*3+1],s=r[e*3+2],c=r[t*3],u=r[t*3+1],d=r[t*3+2],f=r[n*3],p=r[n*3+1],m=r[n*3+2],h=c-a,g=u-o,_=d-s,v=f-a,y=p-o,b=m-s,x=g*b-_*y,S=_*v-h*b,C=h*y-g*v,w=i[e*3]+i[t*3]+i[n*3],T=i[e*3+1]+i[t*3+1]+i[n*3+1],E=i[e*3+2]+i[t*3+2]+i[n*3+2];x*w+S*T+C*E>=0?l.push(e,t,n):l.push(e,n,t)}let E=0,D=0;function O(e){let t=D<2,r=e&&t||t&&n()<.045?n():-1;if(r>=0)return D++,r<.44?[.27+n()*.08,.025+n()*.025,.11+n()*.05]:r<.78?[.85+n()*.07,.36+n()*.12,.42+n()*.12]:[.86+n()*.06,.44+n()*.12,.3+n()*.1];let i=n();return[.56+i*.22,.038+i*.062,.13+i*.125]}function k(e,t,l,u,d,f,p,m){let h=p*(.38+n()*.24),g=(n()-.5)*.85,_=-.45-n()*.45,v=(n()-.5)*.85,y=Math.abs(d)<.9?0:1,b=+(Math.abs(d)<.9),x=d*0-f*b,S=f*y-u*0,w=u*b-d*y,D=Math.hypot(x,S,w)||1;x/=D,S/=D,w/=D;let O=d*w-f*S,k=f*x-u*w,A=u*S-d*x,j=[{t:0,rad:.0115,hFlag:.35},{t:.38,rad:.0075,hFlag:.72},{t:.74,rad:.0042,hFlag:.92},{t:1,rad:.0018,hFlag:1}],M=[.66,.38,.36],N=E;for(let n=0;n<j.length;n++){let{t:p,rad:y,hFlag:b}=j[n],T=p*p*h*.52,E=e+p*h*u+g*T,D=t+p*h*d+_*T,N=l+p*h*f+v*T,P=Y(0,.78,p),F=C(m[0]*(1-P)+M[0]*P),I=C(m[1]*(1-P)+M[1]*P),L=C(m[2]*(1-P)+M[2]*P);for(let e=0;e<=3;e++){let t=e/3*Math.PI*2,n=Math.cos(t),l=Math.sin(t),u=x*n+O*l,d=S*n+k*l,f=w*n+A*l;r.push(E+u*y,D+d*y,N+f*y),i.push(u,d,f),a.push(e/3,p),o.push(F,I,L),s.push(b),c.push(1)}}for(let e=0;e<j.length-1;e++)for(let t=0;t<3;t++){let n=N+e*4+t,r=n+1,i=n+4,a=i+1;T(n,r,i),T(r,a,i)}E+=j.length*4}let A=tp?8:12,j=tp?6:8;function M(e,t,l,u,d,f,p,m=!1){let x=E,[S,D,O]=w(e,t,l),M=Math.hypot(S,D,O)||1,N=S/M,P=D/M,F=O/M,I=v*(.94+n()*.12),L=y*(.92+n()*.12),R=b*(.94+n()*.12);for(let e=0;e<=j;e++){let t=e/j*Math.PI,l=Math.sin(t),p=Math.cos(t);for(let t=0;t<=A;t++){let v=t/A*Math.PI*2,y=l*Math.cos(v),b=p,x=l*Math.sin(v),w=y*N+b*P+x*F,T=w<0?1+w*.16:1+w*.04,E=S+y*u*I*T,k=D+b*u*L*T,M=O+x*u*R*T,ee=!1,te=.055*_;if(m&&M>te&&(M=te+(M-te)*.14,ee=!0),m){let e=J((.5*g-k)/(1.02*g),0,1),t=.34*Math.max(.02,1-e*e*.92)**.62,n=E/h,r=(M-.02*_)/(_*.88),i=Math.hypot(n,r);if(i<t&&k>-.54*g&&k<.54*g){let e=t+.01;i>1e-4?(E=n/i*e*h,M=r/i*e*_*.88+.02*_):M=-e*_*.88+.02*_}}r.push(E,k,M);let ne=ee?y*.25:y/I,z=ee?b*.25:b/L,re=ee?.94:x/R,B=Math.hypot(ne,z,re)||1;i.push(ne/B,z/B,re/B),a.push(t/A,e/j);let ie=J((E*y+k*b+M*x)/Math.max(.15,Math.hypot(E,k,M)),0,1),ae=ee?J(.84+.16*n(),.72,1.04):m?J(d*(.5+.56*ie**.82),.42,1.06):J(d*(.3+.78*ie**.88),.2,1.06),oe=ee?Math.min(1,f[0]*1.12+.07):f[0],se=ee?Math.min(1,f[1]*1.3+.08):f[1],ce=ee?Math.min(1,f[2]*1.15+.08):f[2];o.push(C(oe*ae),C(se*ae*.95),C(ce*ae*.96)),s.push(0);let le=ee?.88:J(d*Y(-.18,.82,ie),0,1),ue=m?Math.max(.42,le):le;c.push(ue)}}let ee=A+1;for(let e=0;e<j;e++)for(let t=0;t<A;t++){let n=x+e*ee+t,r=n+1,i=n+ee,a=i+1;T(n,r,i),T(r,a,i)}if(E+=(j+1)*ee,p&&(!m||l<.02)){let e=N+(n()-.5)*.28,t=P*.75-.14+(n()-.5)*.22,r=F+(n()-.5)*.28,i=Math.hypot(e,t,r)||1,a=e/i,o=t/i,s=r/i;k(S+a*u*.94*I,D+o*u*.94*L,O+s*u*.94*R,a,o,s,u,f)}}if(m){if(n()<.36){let e=O(n()<.14),t=O(n()<.12),r=.64+n()*.08,i=.56+n()*.1;M(-.42,.05,.04,r,1,e,!0,!1),M(.44,-.06,-.04,i,1,t,!0,!1)}else M(0,0,0,.92,1,O(n()<.18),!0,!1)}else if(p){let e=3+Math.floor(n()*4),t=[[0,0,.06],[.54,.16,-.04],[-.48,.24,-.06],[.12,-.5,-.05],[-.42,-.34,.08],[.5,-.36,.12]];for(let r=0;r<e;r++){let[i,a,o]=t[r],s=(n()-.5)*.16,c=(n()-.5)*.16,l=(n()-.5)*.14,u=.4+n()*.12,d=O(r===e-1&&n()<.3);M(i+s,a+c,o+l,u,.98,d,!0,!1)}}else{if(d||f){let e=[{y:.32,r:.28,dr:.21,n:f?2:4},{y:-.04,r:.3,dr:.22,n:f?2:4},{y:-.38,r:.2,dr:.2,n:f?1:3}];for(let t of e)for(let e=0;e<t.n;e++){let n=t.n===1?.5:e/(t.n-1),r=f?Math.PI+.22+n*Math.PI*.42:Math.PI+.24+n*(Math.PI-.48);M(Math.cos(r)*t.r,t.y,Math.sin(r)*t.r-.04,t.dr,.78,[.64,.14,.2],!1,!0)}}else M(0,-.04,0,.62,.34,[.4,.025,.095],!1,!1);let e=[{y:.56,ringR:.44,count:8,drupR:.295,phase:n()*6.28},{y:.18,ringR:.61,count:10,drupR:.325,phase:n()*6.28},{y:-.24,ringR:.56,count:9,drupR:.315,phase:n()*6.28},{y:-.62,ringR:.36,count:6,drupR:.29,phase:n()*6.28}],t=n()<.58?Math.floor(n()*26):-1,r=0;for(let i of e)for(let e=0;e<i.count;e++){let a=i.phase+e/i.count*Math.PI*2+(n()-.5)*.16,o=i.ringR*(.93+n()*.13),s=Math.cos(a)*o,c=Math.sin(a)*o,l=i.y+(n()-.5)*.08;d&&c>.18||f&&(c>.16||s>.2)||M(s,l,c,i.drupR*(.91+n()*.18),.98,O(r===t),!0,d||f),r++}M(f?-.14:(n()-.5)*.06,-.82,d||f?-.12:(n()-.5)*.06,.29,1,O(!1),!0,d||f)}if(f||p||m){let e=r.length/3;if(e>0){let t=0,n=0,i=0;for(let a=0;a<e;a++)t+=r[a*3],n+=r[a*3+1],i+=r[a*3+2];t/=e,n/=e,i/=e;let a=.01;for(let o=0;o<e;o++){let e=r[o*3]-t,c=r[o*3+1]-n,l=r[o*3+2]-i;r[o*3]=e,r[o*3+1]=c,r[o*3+2]=l,s[o]<.2&&(a=Math.max(a,Math.hypot(e,c,l)))}let o=.96/a;for(let e=0;e<r.length;e++)r[e]*=o}}let N=r.length/3,P=new Float32Array(N),F=new Float32Array(N*3),I=m?1:p?.94:f?.86:d?.78:u?.68:.6;for(let e=0;e<N;e++){let t=r[e*3],n=r[e*3+1],i=r[e*3+2],a=Math.min(1,Math.hypot(t,n,i));F[e*3]=t,F[e*3+1]=n,F[e*3+2]=i,P[e]=J(I*(.42+.58*a),.18,1)}let L=new kr;return L.setAttribute(`position`,new _r(r,3)),L.setAttribute(`normal`,new _r(i,3)),L.setAttribute(`uv`,new _r(a,2)),L.setAttribute(`color`,new _r(o,3)),L.setAttribute(`aHair`,new _r(s,1)),L.setAttribute(`aDrupThin`,new _r(P,1)),L.setAttribute(`aDrupCrevice`,new _r(c,1)),L.setAttribute(`aBerryPos`,new _r(F,3)),L.setIndex(l),L}function up(e){let t=Vu(e*101+37),n=new co(1,tp?14:22,tp?10:16),r=n.attributes.position,i=t()*25,a=t()<.55,o=.94+t()*.16,s=a?.78+t()*.16:.9+t()*.18,c=.88+t()*.16;for(let e=0;e<r.count;e++){let t=r.getX(e),n=r.getY(e),l=r.getZ(e);if(a){if(n<0)n*=.68;else{let e=1-.18*n*n;t*=e,l*=e}}let u=1+(Gu(t*2.6+i,n*2.6,l*2.6,2)-.5)*.08;r.setXYZ(e,t*o*u,n*s*u,l*c*u)}return n.computeVertexNormals(),n}function dp(e){let t=Vu(e*89+43),n=(1.1+t()*1.45)*(t()<.5?1:-1),r=.72+t()*.38,i=(t()-.5)*.65,a=(t()-.5)*1.6,o=.22+t()*.08,s=[],c=[],l=[];for(let e=0;e<=14;e++){let t=e/14,l=t-.5,u=l*n,d=Math.sin(u)*r,f=(Math.cos(u)-1)*r,p=l*i,m=o*(.28+.72*Math.sin(t*Math.PI)**.55),h=l*a,g=Math.cos(h),_=Math.sin(h),v=Math.sin(u),y=Math.cos(u);for(let e=0;e<=2;e++){let n=e/2,r=(n-.5)*2*m,i=(1-(n-.5)*(n-.5)*4)*.06,a=d+v*(i+r*_),o=p+r*g,l=f+y*(i+r*_);s.push(a,o,l),c.push(t*2,n)}}for(let e=0;e<14;e++)for(let t=0;t<2;t++){let n=e*3+t,r=n+1,i=n+3,a=i+1;l.push(n,i,r),l.push(r,i,a)}let u=new kr;return u.setAttribute(`position`,new _r(s,3)),u.setAttribute(`uv`,new _r(c,2)),u.setIndex(l),u.computeVertexNormals(),u}function fp(e,t){let n=Vu(e*137+61),r=new oo(1,t?2:1),i=r.attributes.position,a=n()*30,o=t?.24+n()*.12:.48+n()*.28,s=.86+n()*.38,c=.78+n()*.36;for(let e=0;e<i.count;e++){let t=i.getX(e),n=i.getY(e),r=i.getZ(e),l=(.7+Gu(t*3.4+a,n*3.4,r*3.4,3)*.54)*(.86+Gu(t*11.5-a,n*11.5,r*11.5,2)*.26);i.setXYZ(e,t*s*l,n*c*l,r*o*l)}return r.computeVertexNormals(),r}function pp(e,t=0){let n={value:t},r=new xo({map:e.albedo,bumpMap:e.bump,bumpScale:.024,roughnessMap:e.roughness,roughness:.7,metalness:0,clearcoat:0,specularIntensity:.22,vertexColors:!0,envMapIntensity:.05});return r.customProgramCacheKey=()=>`raspberry-sideglass-v8`,r.onBeforeCompile=e=>{e.uniforms.uThaw=n,e.uniforms.uSideLightDir=np.uSideLightDir,e.uniforms.uTransBoost=np.uTransBoost,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        attribute float aHair;
        attribute float aDrupThin;
        attribute float aDrupCrevice;
        attribute vec3 aBerryPos;
        varying vec3 vRaspWorldPos;
        varying vec3 vRaspWorldNormal;
        varying vec3 vBerryWorldDir;
        varying float vBerryRad;
        varying float vHair;
        varying float vDrupThin;
        varying float vCrevice;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
        vRaspWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vRaspWorldNormal = normalize(mat3(modelMatrix) * objectNormal);
        vBerryRad = clamp(length(aBerryPos), 0.0, 1.0);
        vec3 bDirObj = aBerryPos / max(length(aBerryPos), 1e-4);
        vBerryWorldDir = normalize(mat3(modelMatrix) * bDirObj);
        vHair = aHair;
        vDrupThin = aDrupThin;
        vCrevice = aDrupCrevice;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        uniform float uThaw;
        uniform vec3 uSideLightDir;
        uniform float uTransBoost;
        varying vec3 vRaspWorldPos;
        varying vec3 vRaspWorldNormal;
        varying vec3 vBerryWorldDir;
        varying float vBerryRad;
        varying float vHair;
        varying float vDrupThin;
        varying float vCrevice;`).replace(`#include <color_fragment>`,`#include <color_fragment>
        {
          // Rich deep jewel-ruby raspberry base color (lush berry magenta-crimson!)
          float thaw = clamp(uThaw, 0.0, 1.0);
          float hairMask = clamp(vHair, 0.0, 1.0);
          vec3 deepRuby = pow(max(diffuseColor.rgb, vec3(0.0001)), vec3(1.26)) * vec3(0.92, 0.46, 0.68);
          diffuseColor.rgb = mix(diffuseColor.rgb, deepRuby, (0.32 + thaw * 0.48) * (1.0 - hairMask));
        }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        {
          // Silky frosted sea-glass / velvety berry skin roughness (eliminates shiny plastic marble dots!)
          float hairMask = clamp(vHair, 0.0, 1.0);
          float frostedSkin = mix(max(roughnessFactor, 0.46), 0.42, clamp(uThaw, 0.0, 1.0) * 0.45);
          roughnessFactor = mix(frostedSkin, 0.88, hairMask);
        }`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
        {
          vec3 vDir = normalize(cameraPosition - vRaspWorldPos);
          vec3 nDir = normalize(vRaspWorldNormal);
          vec3 bDir = normalize(vBerryWorldDir);
          vec3 sideL = normalize(uSideLightDir);
          float ndv = clamp(abs(dot(nDir, vDir)), 0.0, 1.0);
          float thaw = clamp(uThaw, 0.0, 1.0);
          float hairMask = clamp(vHair, 0.0, 1.0);
          float fleshMask = 1.0 - hairMask;
          float dThin = clamp(vDrupThin, 0.18, 1.0);
          float crevice = clamp(vCrevice, 0.0, 1.0);
          float outerDome = smoothstep(0.14, 0.90, crevice);
          float bRad = clamp(vBerryRad, 0.0, 1.0);

          // Outside-the-ice exaggeration factor (dramatic side-lit sea-glass glow when outside ice / in air!)
          float outsideIce = smoothstep(0.04, 0.72, thaw);
          float boost = uTransBoost * mix(0.58, 1.32, outsideIce);

          // Suppress hard plastic white speculars so the frosted translucent jelly glow is the hero!
          reflectedLight.indirectSpecular *= 0.08 * outerDome * fleshMask;
          reflectedLight.directSpecular *= 0.22 * outerDome * fleshMask;

          // === EXAGGERATED DAY-19 CARNELIAN-RUBY SIDE-LIT TRANSLUCENCY ===
          vec3 baseCol = clamp(diffuseColor.rgb, vec3(0.015), vec3(0.95));

          // 1. Directional side-light alignment across the WHOLE berry:
          //    +1 = side facing incoming light, 0 = grazing rim, -1 = far shadowed side
          float sideEntry = dot(bDir, sideL);
          float sideBand = smoothstep(-0.28, 0.86, sideEntry);
          float litSideCore = smoothstep(-0.02, 0.92, sideEntry);
          // Grazing silhouette of the whole berry relative to view ray (thin outer drupelets!)
          float berryEdge = 1.0 - clamp(abs(dot(bDir, vDir)), 0.0, 1.0);
          float grazingEdge = pow(berryEdge, 1.45) * smoothstep(0.36, 0.92, bRad);

          // 2. Sculpt deep dark velvet-wine shadow contrast on the unlit side, crevices & inner drupelet seed core!
          //    Deep shadow + glowing fiery side-transmitted light = unmistakable frosted-glass translucency!
          float darkSideShade = mix(0.18, 0.78, smoothstep(-0.80, 0.45, sideEntry));
          float creviceShade = mix(0.10, 1.0, smoothstep(0.08, 0.80, crevice));
          // Subtle darker seed pip inside the center of each plump drupelet so translucent walls glow around it!
          float seedPip = pow(ndv, 2.4) * 0.46 * outerDome;
          float surfaceKeep = mix(0.68, 0.44, outsideIce) * darkSideShade * creviceShade * (1.0 - seedPip * 0.55);
          reflectedLight.directDiffuse *= mix(1.0, surfaceKeep, fleshMask);
          reflectedLight.indirectDiffuse *= mix(1.0, darkSideShade * creviceShade * 0.28, fleshMask);

          // 3. True optical path thickness through the berry & each drupelet:
          //    - Thin along the lit side & curved translucent walls of each drupelet (away from seed core!)
          //    - Thick & dark through the shadowed half, berry center, and crevices between drupelets!
          float coreThick = mix(2.60, 0.22, sideBand) * mix(1.16, 0.42, grazingEdge);
          float drupPath = mix(0.10, 1.18, pow(ndv, 1.15));
          float optThick = clamp(
            coreThick * (0.34 + 0.66 * drupPath) * mix(1.25, 0.48, dThin) * mix(1.95, 0.62, outerDome),
            0.09,
            3.20
          );

          // True Raspberry-Ruby Beer-Lambert spectral absorption:
          // Deep wine shadows -> lush ripe crimson -> blazing luminous translucent ruby-scarlet -> warm glowing coral-rose edge (zero yellow/white wash!)
          vec3 carnelianSigma = vec3(0.32, 3.10, 3.35);
          vec3 beer = exp(-carnelianSigma * optThick);

          // 4. Henyey-Greenstein forward scatter + side-through-drupelet exit radiance:
          float cosL = dot(-vDir, sideL);
          float g = 0.60;
          float hg = (1.0 - g * g) / (12.56637 * pow(max(0.08, 1.0 + g * g - 2.0 * g * cosL), 1.5));
          // Light punching through each drupelet from sideL out toward the camera:
          float exitWrap = pow(clamp(dot(-nDir, sideL) * 0.55 + 0.45, 0.0, 1.0), 1.35);
          float entryWrap = pow(clamp(dot(nDir, sideL) * 0.65 + 0.35, 0.0, 1.0), 1.15);
          // Curved translucent wall around each individual drupelet (preserves crisp dark seed center & dark crevices!)
          float drupWall = pow(1.0 - ndv, 1.38) * smoothstep(0.02, 0.32, ndv) * outerDome;
          float drupBelly = (1.0 - seedPip * 0.72) * outerDome;

          // Intense sunlit ruby-crimson light streaming through the side (vivid raspberry-scarlet -> warm glowing coral-rose at thinnest edge!)
          vec3 sideSun = vec3(2.25, 0.24, 0.22);
          float sideGate = mix(0.05, 1.36, sideBand) + grazingEdge * (0.14 + 0.85 * litSideCore);

          // Primary light punching through the lit side of the raspberry!
          vec3 sidePunch = sideSun * beer * (exitWrap * 0.82 + entryWrap * 0.58 + hg * 0.55) * sideGate * drupBelly;

          // Exaggerated Day-19 light-piping along curved drupelet walls & grazing side silhouette (molten glowing raspberry-ruby!)
          vec3 pipeSpectrum = exp(-carnelianSigma * mix(0.85, 0.18, litSideCore));
          vec3 pipeSun = vec3(2.65, 0.30, 0.25);
          vec3 sidePipe = pipeSun * pipeSpectrum * (drupWall * (0.14 + 1.25 * litSideCore) + grazingEdge * (0.10 + 0.95 * litSideCore) * outerDome) * (0.55 + 0.50 * dThin);

          // Deep ruby-magenta internal bounce on the shaded side so shadow drupelets stay rich velvet-berry, never flat black
          vec3 shadowJewel = vec3(0.32, 0.012, 0.036) * (0.32 + 0.68 * drupWall) * outerDome;

          // Subtle per-drupelet ripeness modulation
          vec3 drupHueTint = mix(vec3(1.0), clamp(baseCol * 3.0 + vec3(0.36, 0.08, 0.12), vec3(0.45), vec3(1.22)), 0.28);
          vec3 transTotal = (sidePunch + sidePipe * 0.90) * drupHueTint * boost + shadowJewel;

          // Soft frosted sea-glass velvet sheen on curved rims (luminous raspberry-coral on the lit side, deep velvet on shadow side!)
          float frostRim = pow(1.0 - ndv, 2.2) * outerDome * fleshMask;
          vec3 frostTint = mix(vec3(0.34, 0.03, 0.08), vec3(1.55, 0.26, 0.26), litSideCore) * (0.16 + 0.22 * outsideIce);

          vec3 combinedDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + transTotal * fleshMask + frostTint * frostRim;
          // Inside ice: gentle frost veil softens the berry under frozen rime; outside ice: pure glowing frosted sea glass!
          float iceFrost = (1.0 - outsideIce) * 0.24 * (0.35 + 0.65 * pow(1.0 - ndv, 1.5)) * fleshMask;
          vec3 iceVeilCol = mix(vec3(0.86, 0.66, 0.70), baseCol * 1.45 + vec3(0.14, 0.02, 0.04), 0.68);
          combinedDiffuse = mix(combinedDiffuse, iceVeilCol, iceFrost);

          reflectedLight.directDiffuse = combinedDiffuse;
          reflectedLight.indirectDiffuse = vec3(0.0);

          // Delicate warm golden-crimson glow on tiny botanical hairs along the lit side silhouette!
          if (hairMask > 0.05) {
            float hairLit = (0.18 + 1.25 * litSideCore + 0.45 * grazingEdge) * (0.40 + 0.60 * pow(1.0 - ndv, 1.2));
            vec3 hairGlowCol = mix(vec3(0.42, 0.10, 0.10), vec3(1.85, 0.68, 0.34), litSideCore * outsideIce);
            reflectedLight.directDiffuse += hairGlowCol * hairLit * hairMask * (0.28 + 0.34 * outsideIce);
          }

          // Soft velvety micro-frosted satin sheen (wide gentle lobe, zero hard marble dots!)
          vec3 hSide = normalize(sideL + vDir);
          float softSatin = pow(max(dot(nDir, hSide), 0.0), 18.0) * (0.18 + 0.24 * litSideCore);
          float microGlint = pow(max(dot(nDir, hSide), 0.0), 64.0) * 0.14 * outsideIce;
          reflectedLight.directSpecular += vec3(1.45, 0.78, 0.62) * (softSatin + microGlint) * outerDome * fleshMask;
        }`)},{material:r,uThaw:n}}function mp(e){return new xo({map:e.albedo,bumpMap:e.bump,bumpScale:.016,roughnessMap:e.roughness,roughness:.68,metalness:0,specularIntensity:.24,specularColor:new Nn(9330762),envMapIntensity:.12})}function hp(e){return new xo({color:new Nn(12097160),map:e.albedo,bumpMap:e.bump,bumpScale:.005,roughness:.14,metalness:0,clearcoat:1,clearcoatRoughness:.06,specularIntensity:.72,specularColor:new Nn(13805714),envMapIntensity:.55})}function gp(e){return new xo({map:e.albedo,bumpMap:e.bump,bumpScale:.018,roughnessMap:e.roughness,roughness:.56,metalness:0,specularIntensity:.34,specularColor:new Nn(16773286),side:2,envMapIntensity:.22})}function _p(e=911){let t=new oo(1,0),n=Vu(e),r=t.attributes.position,i=new K;for(let e=0;e<r.count;e++){i.fromBufferAttribute(r,e);let t=.78+n()*.44;r.setXYZ(e,i.x*t*1.15,i.y*t*.92,i.z*t*.48)}return t.computeVertexNormals(),t}function vp(e=!0){let t=new bo({color:16777215,roughness:.86,metalness:0,flatShading:!0,envMapIntensity:.14});return e&&(t.customProgramCacheKey=()=>`tajin-surface-tag-v1`,t.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <dithering_fragment>`,`#include <dithering_fragment>
      gl_FragColor.a = 0.25;`)}),t}function yp(e,t,n,r=1){let i=e()<.8,a=r*(i?.21+e()*.14:.9+e()**1.35*.46),o=e();if(o<.44){let r=e();t.setRGB((178+r*44)/255,(34+r*34)/255,(6+r*10)/255,Me);let o=(.0085+e()*.0095)*a,s=o*(i?.78+e()*.36:.56+e()*.64);n.set(o,s,(.0038+e()*.003)*a)}else if(o<.72){let r=e();t.setRGB((204+r*30)/255,(76+r*44)/255,(10+r*12)/255,Me);let o=(.008+e()*.009)*a,s=o*(i?.78+e()*.36:.6+e()*.58);n.set(o,s,(.0038+e()*.003)*a)}else if(o<.85){let r=e();t.setRGB((222+r*22)/255,(138+r*38)/255,(26+r*22)/255,Me);let i=(.007+e()*.007)*a,o=i*(.72+e()*.45);n.set(i,o,(.0034+e()*.0028)*a)}else if(o<.93){let r=e();t.setRGB((236+r*16)/255,(214+r*22)/255,(178+r*28)/255,Me);let i=(.0062+e()*.0055)*a;n.set(i*(.85+e()*.35),i*(.85+e()*.35),i*.88)}else{let r=e();t.setRGB((52+r*30)/255,(16+r*12)/255,(7+r*8)/255,Me);let i=(.0068+e()*.0068)*a,o=i*(.68+e()*.5);n.set(i,o,(.0034+e()*.0028)*a)}}function bp(e){return new xo({map:e.albedo,bumpMap:e.bump,bumpScale:.028,roughnessMap:e.roughness,roughness:.94,metalness:0,specularIntensity:.14,specularColor:new Nn(13149316),envMapIntensity:.08})}function xp(e,t){let n=t.toppings;if(n.length===0)return[];let r=t.base===`coconut`,i=e===1&&!r&&n.length===2&&n.includes(`strawberry`)&&n.includes(`blueberry`),a=Vu(e*7919+13+n.length*97);if(i){let e=e=>(a()-.5)*e;return[{kind:`strawberry`,x:.26+e(.01),y:.45+e(.01),z:.014,scale:[.255,.295,.25],rot:[.36,-.44,-.62],radius:.2,baseBend:[.24,.16,-.16],variant:0},{kind:`strawberry`,x:-.24+e(.012),y:-.09+e(.012),z:.042,scale:[.22,.245,.225],rot:[-.38,.52,.38],radius:.195,baseBend:[-.28,.18,.18],variant:1},{kind:`strawberry`,x:-.26+e(.012),y:-.73+e(.012),z:.008,scale:[.185,.205,.19],rot:[.44,.48,-.92],radius:.165,baseBend:[.12,-.08,.08],variant:2},{kind:`strawberry`,x:.21+e(.015),y:-.44+e(.015),z:-.022,scale:[.225,.26,.225],rot:[-.48,-.56,.78],radius:.185,baseBend:[-.14,.12,-.1],variant:0},{kind:`strawberry`,x:-.01+e(.01),y:.9+e(.01),z:-.008,scale:[.115,.105,.11],rot:[.58,.28,2.82],radius:.098,baseBend:[.06,.04,.04],variant:3},{kind:`strawberry`,x:-.32+e(.015),y:.33+e(.015),z:-.015,scale:[.125,.14,.13],rot:[.46,.62,-.48],radius:.115,baseBend:[-.1,-.06,.06],variant:2},{kind:`strawberry`,x:.33+e(.015),y:-.81+e(.015),z:-.01,scale:[.095,.105,.1],rot:[-.42,-.54,1.18],radius:.088,baseBend:[.04,.04,-.04],variant:3},{kind:`strawberry`,x:.14+e(.015),y:.08+e(.015),z:.044,scale:[.082,.088,.086],rot:[.35,-.4,1.85],radius:.075,baseBend:[.04,-.03,.03],variant:3},{kind:`strawberry`,x:-.06+e(.015),y:-.24+e(.015),z:.048,scale:[.076,.082,.08],rot:[-.3,.42,-1.25],radius:.07,baseBend:[.03,.03,-.02],variant:3},{kind:`blueberry`,x:-.17+e(.012),y:.65+e(.012),z:-.034,scale:[.132,.132,.125],rot:[1.15,.35,-.25],radius:.128,variant:1},{kind:`blueberry`,x:.36+e(.012),y:-.07+e(.012),z:-.022,scale:[.118,.118,.112],rot:[1.28,-.52,.35],radius:.114,variant:0},{kind:`blueberry`,x:-.155+e(.01),y:-.45+e(.01),z:.028,scale:[.122,.122,.116],rot:[1.18,.22,-.18],radius:.118,variant:2},{kind:`blueberry`,x:.075+e(.01),y:-.63+e(.01),z:.034,scale:[.136,.136,.128],rot:[1.46,-.28,.38],radius:.132,variant:0},{kind:`blueberry`,x:.21+e(.01),y:-.84+e(.01),z:-.004,scale:[.094,.094,.09],rot:[1.35,.55,.12],radius:.092,variant:1},{kind:`blueberry`,x:-.42+e(.01),y:-.53+e(.01),z:-.03,scale:[.104,.104,.098],rot:[1.22,.72,-.4],radius:.1,variant:2},{kind:`blueberry`,x:.41+e(.01),y:-.67+e(.01),z:-.024,scale:[.098,.098,.092],rot:[1.1,-.65,.22],radius:.095,variant:0},{kind:`blueberry`,x:.31+e(.012),y:.24+e(.012),z:.022,scale:[.084,.084,.08],rot:[1.38,-.4,.5],radius:.082,variant:1},{kind:`blueberry`,x:-.34+e(.012),y:-.26+e(.012),z:-.018,scale:[.088,.088,.084],rot:[1.24,.48,-.35],radius:.085,variant:2}]}let o=[],s=[];function c(e,t,n,i,c,l=0){let u=e===`shaved-lemon`||e===`chocolate`||e===`kaksmulor`&&l>=2||e===`raspberry`&&l>=4||e===`strawberry`&&l===3||e===`blueberry`&&t<.096;for(let d=0;d<95;d++){let d=n+a()*(i-n),f=J((d-X.yBottom)/(X.yTop-X.yBottom),0,1),p=Math.max(.05,gd(f)),m=Math.max(.04,p-t*(e===`shaved-lemon`?1.55:e===`chocolate`?1.42:e===`kaksmulor`&&l<2?1.24:u?1.12:1.08)),h=(a()*2-1)*m,g=e===`strawberry`?l>=2?t*.62:t*.44:e===`shaved-lemon`?t*.35:e===`kaksmulor`&&l<2?t*.45:e===`chocolate`?t*.78:t*.92,_=e===`shaved-lemon`||e===`kaksmulor`||e===`chocolate`,v=.032*Math.exp(-(((Math.abs(h)-X.fluteX)/.085)**2)),y=Y(.66,1,f)*.055,b=X.halfDepth-v-y,x=Math.max(-.02,b-g-(r?_?.006:.014:.028)),S;if(r){let e=a()<.78?1:-1,t=_&&a()<.32?.02+a()*.038:a()*(_?.018:.026);S=e*Math.max(.015,x-t)}else S=J(c+(a()*2-1)*.026,-.05,x);if(d<X.stickTopY+t*.55&&Math.abs(h)<X.stickEdgeX+t*.52&&Math.abs(S)<X.stickDepth*.5+g*.52){let e=Math.min(Math.max(.035,x),X.stickDepth*.5+g*.62);S=(S>=0?1:-1)*e}let C=!0;for(let n of s){let r=h-n.x,i=d-n.y,a=(S-n.z)*1.45,o=(t+n.r)*(e===`shaved-lemon`||e===`kaksmulor`&&l>=2?.46:u?.56:.78);if(r*r+i*i+a*a<o*o){C=!1;break}}if(C){if(s.push({x:h,y:d,z:S,r:t}),e===`strawberry`){let n=l>=2,i=n?t*1.08:t*1.18,s=a()<.5?-1:1,c=a()<.5?-1:1,u=a()<.5?-1:1,f=n?.06:a()<.55?.22+a()*.14:.08+a()*.1,p=r?s*(.08+a()*.22):n?(a()-.5)*1.4:s*(.28+a()*.36),m=r?c*(.08+a()*.24):n?(a()-.5)*1.6:c*(.32+a()*.42);o.push({kind:e,x:h,y:d,z:S,scale:[i*(.94+a()*.12),i*(1.02+a()*.14),i],rot:[p,m,(a()-.5)*Math.PI*1.9],radius:t,baseBend:[u*f,(a()-.5)*(n?.08:.34),(a()-.5)*(n?.08:.3)],variant:l})}else if(e===`blueberry`)o.push({kind:e,x:h,y:d,z:S,scale:[t,t,t*.96],rot:[.95+a()*.85,(a()-.5)*1.6,(a()-.5)*1.4],radius:t,variant:0});else if(e===`raspberry`){let n=l===2||l===3,r=l>=4;o.push({kind:e,x:h,y:d,z:S,scale:r?[t*(.94+a()*.14),t*(.94+a()*.14),t*(.94+a()*.14)]:[t*.98,t*1.08,t*.98],rot:n?[(a()-.5)*.95,(a()-.5)*1.15,(a()-.5)*2.6]:[(a()-.5)*2.4,(a()-.5)*2.8,(a()-.5)*2.4],radius:t,variant:l})}else if(e===`chocolate`)o.push({kind:e,x:h,y:d,z:S,scale:[t*(.94+a()*.14),t*(.94+a()*.14),t*(.86+a()*.18)],rot:[a()*3.14,a()*3.14,a()*3.14],radius:t});else if(e===`shaved-lemon`)o.push({kind:e,x:h,y:d,z:S,scale:[t*1.35,t*1.35,t*1.2],rot:[(a()-.5)*1.2,(a()-.5)*1.4,a()*Math.PI*2],radius:t});else{let n=l<2,r=n?t*1.12:t*1.05;o.push({kind:e,x:h,y:d,z:S,scale:[r,r*(.88+a()*.24),r],rot:n?[(a()-.5)*.55,(a()-.5)*.65,a()*Math.PI*2]:[a()*3.14,a()*3.14,a()*3.14],radius:t,variant:l})}return!0}}return!1}let l=n.filter(e=>e===`strawberry`||e===`blueberry`||e===`raspberry`),u=n.includes(`chocolate`),d=n.includes(`shaved-lemon`),f=n.includes(`kaksmulor`);if(l.length>0){let e=l.length===1?10:l.length===2?6:4,t=[[.32,.88],[-.22,.34],[-.86,-.2]];for(let n=0;n<l.length;n++){let r=l[n];for(let i=0;i<e;i++){let[e,o]=t[(i+n)%t.length];if(r===`strawberry`){let t=i===0?0:i%4==1?1:i%4==2?2:i%4==3?3:0;c(r,t===0?.2+a()*.038:t===1?.165+a()*.036:t===2?.13+a()*.032:.072+a()*.028,e,o,i%2==0?.042:-.015,t)}else if(r===`blueberry`){let t=i%3==1?1:i%3==2?2:0;c(r,.088+a()*.044,e,o,i%3==0?.056:-.012,t)}else if(r===`raspberry`){let t=i%4;c(r,t===3?.105+a()*.028:t===2?.13+a()*.03:.14+a()*.032,e,o,i%2==0?.045:-.015,t)}}}if(l.includes(`raspberry`)){let e=l.length===1?6:4;for(let t=0;t<e;t++)c(`raspberry`,.06+a()*.026,-.84,.82,.048,4);let t=l.length===1?8:5;for(let e=0;e<t;e++)c(`raspberry`,.036+a()*.018,-.86,.84,.054,5)}if(l.includes(`strawberry`)){let e=l.length===1?6:4;for(let t=0;t<e;t++)c(`strawberry`,.058+a()*.032,-.84,.82,.046,3)}if(l.includes(`blueberry`)){let e=l.length===1?5:3;for(let t=0;t<e;t++)c(`blueberry`,.068+a()*.024,-.86,.8,.048,a()<.65?a()<.5?1:2:0)}}if(u){let e=l.length===0?72:50,t=Math.floor(e*.5),n=e-t;for(let e=0;e<t;e++){let n=-.84+e/t*1.56,r=Math.min(.82,n+.22);c(`chocolate`,e%2==0?.038+a()*.018:.028+a()*.014,n,r,e%3==0?-.012:.056)}for(let e=0;e<n;e++){let t=.024+a()*.03,n=a()<.34?2:a()<.67?3:4;c(`chocolate`,Math.min(.022,t/n),-.86,.84,e%3==0?-.014:.06)}}if(f){let e=l.length===0?14:9;for(let t=0;t<e;t++){let n=-.82+t/e*1.48,r=Math.min(.74,n+.24);c(`kaksmulor`,l.length===0?.064+a()*.032:.058+a()*.024,n,r,.056,a()<.8?0:1)}let t=l.length===0?54:34;for(let e=0;e<t;e++){let t=.018+a()*.024,n=a()<.78?2:3;c(`kaksmulor`,t,-.86,.82,e%3==0?-.014:.062,n)}}if(d){let e=l.length===0&&!f?56:42;for(let t=0;t<e;t++)c(`shaved-lemon`,.031+a()*.014,-.86,.82,t%3==0?-.014:.054,t%2)}return o}function Sp(e,t=Jf){let n=new En,r=new En,i=[],a=ep(t),o=new Set(t.toppings),s=o.has(`strawberry`)?If(e*31+103):null,c=o.has(`strawberry`)?If(e*37+211):null,l=o.has(`blueberry`)?Lf(e*41+307):null,u=o.has(`blueberry`)?Lf(e*43+419):null,d=o.has(`raspberry`)?zf(e*47+521):null,f=o.has(`chocolate`)?Bf(e*53+613):null,p=o.has(`shaved-lemon`)?Vf(e*59+709):null,m=o.has(`kaksmulor`)?Hf(e*61+811,`dark`):null,h=o.has(`kaksmulor`)?Hf(e*67+907,`butter`):null,g=Rf(e*19+503),_={uIceBottomY:{value:X.yBottom},uIceTopY:{value:X.yTop},uIceAmount:{value:1},uStickWetness:{value:0},uStainColor:{value:new K(a.stainColor[0],a.stainColor[1],a.stainColor[2])}},v=new xo({map:g.albedo,bumpMap:g.bump,bumpScale:.008,roughness:.72,metalness:0,clearcoat:0,clearcoatRoughness:.12,envMapIntensity:.62});v.customProgramCacheKey=()=>`wood-stick-v6`;let y=(2/vf).toFixed(7),b=(2/yf).toFixed(7);v.onBeforeCompile=e=>{e.uniforms.uIceBottomY=_.uIceBottomY,e.uniforms.uIceTopY=_.uIceTopY,e.uniforms.uIceAmount=_.uIceAmount,e.uniforms.uStickWetness=_.uStickWetness,e.uniforms.uStainColor=_.uStainColor,e.uniforms.uCarveMap={value:g.carving},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        varying vec3 vStickWorldPos;
        varying vec3 vStickWorldNormal;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
        vStickWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vStickWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        uniform float uIceBottomY;
        uniform float uIceTopY;
        uniform float uIceAmount;
        uniform float uStickWetness;
        uniform vec3 uStainColor;
        uniform sampler2D uCarveMap;
        varying vec3 vStickWorldPos;
        varying vec3 vStickWorldNormal;
        float stickRevStep(float hi, float lo, float x) { return 1.0 - smoothstep(lo, hi, x); }
        vec3 stickSafeNorm(vec3 v) { return v * inversesqrt(max(dot(v, v), 1e-8)); }`).replace(`#include <color_fragment>`,`#include <color_fragment>
        float sSharedDampMask = 0.0;
        float sSharedRevealedUpper = 0.0;
        float sSharedCarveGx = 0.0;
        float sSharedCarveGy = 0.0;
        float sSharedGroovePool = 0.0;
        float sSharedFrontFace = 0.0;
        {
          // Continuous seamless berry-stain along the entire stick (ZERO blonde seam at yBot or yTop!)
          float effRefY = mix(${X.yBottom.toFixed(3)}, uIceBottomY, uIceAmount);
          float distBelow = effRefY - vStickWorldPos.y;
          float collarShadow = exp(-max(0.0, distBelow) * 16.0) * smoothstep(-0.08, 0.02, distBelow) * uIceAmount;
          float insideIce = stickRevStep(0.04, -0.10, distBelow) * stickRevStep(uIceTopY + 0.04, uIceTopY - 0.04, vStickWorldPos.y) * uIceAmount;

          // Upper stick (y > -1.02) has been soaking inside frozen berry ice the whole time -> seamless deep berry stain!
          float wasSubmerged = smoothstep(-1.14, -0.96, vStickWorldPos.y);
          float upperSoak = wasSubmerged * smoothstep(0.08, 0.36, uStickWetness);
          float revealedUpper = wasSubmerged * max(1.0 - uIceAmount, smoothstep(uIceTopY - 0.04, uIceTopY + 0.03, vStickWorldPos.y));
          sSharedRevealedUpper = revealedUpper;

          // Porous birch fibers progressively capillary-wick melted berry juice down the ENTIRE lower handle!
          float grainWick =
            0.50 + 0.30 * sin(vStickWorldPos.x * 58.0 + 1.1) +
            0.20 * sin(vStickWorldPos.x * 134.0 - 0.6);
          float progress = smoothstep(0.04, 0.78, uStickWetness);
          float edgeIrreg = (clamp(grainWick, 0.0, 1.0) - 0.5) * 0.20 * (1.0 - smoothstep(0.55, 0.88, uStickWetness));
          float wickReach = progress * 1.55 + edgeIrreg;
          // Overlap generously upward past effRefY so lowerSoak + upperSoak weld at 1.000 with ZERO band!
          float distPos = max(0.0, distBelow);
          float topOverlap = smoothstep(-0.30, -0.10, distBelow);
          float lowerSoak = stickRevStep(wickReach + 0.14, wickReach - 0.18, distPos) *
                            topOverlap *
                            smoothstep(0.02, 0.18, uStickWetness);
          float lowerDamp = stickRevStep(wickReach + 0.12, wickReach - 0.16, distPos) *
                            topOverlap *
                            smoothstep(0.03, 0.20, uStickWetness);
          sSharedDampMask = clamp(max(lowerDamp, revealedUpper), 0.0, 1.0);
          float soakFront = clamp(max(lowerSoak, upperSoak), 0.0, 1.0);
          float fullSoak = clamp(max(smoothstep(0.30, 0.90, uStickWetness) * lowerSoak, upperSoak * 0.95), 0.0, 1.0);

          diffuseColor.rgb *= mix(vec3(1.0), vec3(0.82, 0.66, 0.64), collarShadow * 0.52);
          diffuseColor.rgb *= mix(vec3(1.0), vec3(0.92, 0.76, 0.74), insideIce * 0.32 * (1.0 - upperSoak));

          // Natural damp flavor-stained birch wood (dynamically tints to match mango, berry, chocolate, coconut, etc.!)
          float woodLuma = dot(diffuseColor.rgb, vec3(0.30, 0.59, 0.11));
          vec3 lightTint = mix(vec3(0.88), uStainColor, 0.58);
          vec3 dampStainedWood = mix(
            diffuseColor.rgb * lightTint,
            uStainColor * woodLuma * 1.24,
            0.52 + 0.40 * fullSoak
          );
          vec3 deepStickyTip = uStainColor * 0.90 * woodLuma * 1.18;
          vec3 targetStain = mix(dampStainedWood, deepStickyTip, wasSubmerged * (0.28 + 0.22 * revealedUpper));
          diffuseColor.rgb = mix(diffuseColor.rgb, targetStain, soakFront * (0.58 + 0.38 * fullSoak));

          // Hidden carved "MADE IN / SWEDEN" + NORAS ♥ PALETAS pill emblem concentrically at the top of the front birch shaft!
          // Single 5-tap pass shared directly with lights_fragment_end (halves uCarveMap texture bandwidth!)
          float frontFace = smoothstep(0.45, 0.78, vStickWorldNormal.z);
          sSharedFrontFace = frontFace;
          vec2 carveUv = vec2((vStickWorldPos.y + 0.5443) / 1.0560, (-vStickWorldPos.x + 0.0792) / 0.1584);
          if (frontFace > 0.01 && carveUv.x > 0.005 && carveUv.x < 0.995 && carveUv.y > 0.005 && carveUv.y < 0.995) {
            vec2 cTex = texture2D(uCarveMap, carveUv).rg;
            float depth = cTex.r * frontFace;
            float halo = cTex.g * frontFace;
            if (halo > 0.01 || depth > 0.01) {
              vec2 cStep = vec2(${y}, ${b});
              float cUp = texture2D(uCarveMap, carveUv + vec2(cStep.x, 0.0)).r;
              float cDn = texture2D(uCarveMap, carveUv - vec2(cStep.x, 0.0)).r;
              float cLt = texture2D(uCarveMap, carveUv + vec2(0.0, cStep.y)).r;
              float cRt = texture2D(uCarveMap, carveUv - vec2(0.0, cStep.y)).r;
              // Screen-space light comes from upper-left (-X, +Y): upper-left groove wall sits in shadow, lower-right catches warm rim!
              float bevelShade = ((cDn - cUp) * 0.72 + (cLt - cRt) * 0.68) * frontFace;
              sSharedCarveGx = cLt - cRt;
              sSharedCarveGy = cUp - cDn;
              sSharedGroovePool = depth;

              // Pressed/carved inner birch darkened by open wood grain + pooled flavor syrup inside the groove!
              vec3 carvedTint = mix(vec3(0.42, 0.24, 0.16), uStainColor * 0.44, soakFront);
              diffuseColor.rgb *= mix(1.0, 0.88, halo * 0.45);
              diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * carvedTint, clamp(depth * 0.88, 0.0, 0.88));
              // Subtle physical V-groove shadow & chamfer catchlight
              diffuseColor.rgb *= 1.0 + clamp(bevelShade * 0.52, -0.32, 0.24);
            }
          }
        }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        // Dry out to natural matte birch wood once all the ice has melted away
        roughnessFactor = mix(0.95, roughnessFactor, smoothstep(0.0, 0.42, uIceAmount));`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
        {
          float wetSheenAlive = smoothstep(0.0, 0.42, uIceAmount);
          if (sSharedDampMask > 0.01 && wetSheenAlive > 0.005) {
            vec3 sV = normalize(cameraPosition - vStickWorldPos);
            vec3 sN = normalize(vStickWorldNormal);
            // Reuse carved letter gradient computed in color_fragment so studio light glints on the indentation!
            if (sSharedGroovePool > 0.01) {
              sN = normalize(sN + vec3(sSharedCarveGx * 0.42, -sSharedCarveGy * 0.42, 0.0) * sSharedFrontFace);
            }
            float ndv = clamp(dot(sN, sV), 0.0, 1.0);
            // Natural damp-wood sticky satin sheen (fades out cleanly once fully melted!)
            float stickyFresnel = pow(1.0 - ndv, 4.2) * (0.08 + 0.10 * sSharedRevealedUpper);
            vec3 sCamH = stickSafeNorm(vec3(cameraPosition.x, 0.0, cameraPosition.z));
            vec3 sCamR = vec3(sCamH.z, 0.0, -sCamH.x);
            vec3 sH1 = stickSafeNorm(normalize(-0.52 * sCamR + vec3(0.0, 0.38, 0.0) + 0.76 * sCamH) + sV);
            vec3 sH2 = stickSafeNorm(normalize( 0.55 * sCamR + vec3(0.0, 0.32, 0.0) + 0.77 * sCamH) + sV);
            float wetSpec = pow(max(dot(sN, sH1), 0.0), 72.0) * (0.30 + 0.14 * sSharedRevealedUpper)
                          + pow(max(dot(sN, sH2), 0.0), 58.0) * (0.22 + 0.10 * sSharedRevealedUpper);
            // Recessed groove holds slightly darker shadowed cavity while its chamfered rim catches gloss
            reflectedLight.directSpecular += vec3(1.08, 0.94, 0.93) * (wetSpec + stickyFresnel) * sSharedDampMask * wetSheenAlive * (1.0 - sSharedGroovePool * 0.32);
          }
          // Calm residual studio env/direct specular on the bare dried wood so zero plastic shine remains once melted
          float dryCalm = mix(0.18, 1.0, wetSheenAlive);
          reflectedLight.directSpecular *= dryCalm;
          reflectedLight.indirectSpecular *= dryCalm;
        }`)};let x=op(),S=new $r(x,v);S.name=`popsicle-stick`,n.add(S),i.push(x,v);let C=xp(e,t),w=[],T=Vu(e*97+7),E=f?mp(f):null,D=f?hp(f):null,O=p?gp(p):null,k=m?bp(m):null,A=h?bp(h):null;for(let e of[E,D,O,k,A])e&&i.push(e);C.forEach((t,r)=>{let a,o=null,f,p;switch(t.kind){case`strawberry`:{if(!s||!c)return;a=ip(e*131+r*17+5,.16+T()*.04,t.variant??0);let n=sp(r%2==0?s:c);o=n.material,f=n.uBend,p=n.uThaw,i.push(o);break}case`blueberry`:{if(!l||!u)return;a=ap(e*149+r*23+11,t.variant??0);let n=cp(r%2==0?l:u);o=n.material,p=n.uThaw,i.push(o);break}case`raspberry`:{if(!d)return;a=lp(e*157+r*29+13,t.variant??0);let n=pp(d);o=n.material,p=n.uThaw,i.push(o);break}case`chocolate`:if(!E)return;a=up(e*163+r*31+17),o=E;break;case`shaved-lemon`:if(!O)return;a=dp(e*173+r*37+19),o=O;break;case`kaksmulor`:{let n=(t.variant??0)<2;if(o=(t.variant??0)%2==1?A:k,!o)return;a=fp(e*179+r*41+23,n);break}case`tajin`:return}i.push(a);let m=new $r(a,o);m.position.set(t.x,t.y,t.z),m.scale.set(t.scale[0],t.scale[1],t.scale[2]),m.rotation.set(t.rot[0],t.rot[1],t.rot[2]),m.name=`${t.kind}-${r}`,n.add(m);let h=t.baseBend?new K(t.baseBend[0],t.baseBend[1],t.baseBend[2]):new K;f&&f.value.copy(h);let g=t.kind===`chocolate`?1.55:t.kind===`blueberry`?1.12:t.kind===`raspberry`?.95:t.kind===`strawberry`?.86:t.kind===`kaksmulor`?.72:.44,_=Math.max(.001,g*t.radius*t.radius*t.radius*420);w.push({kind:t.kind,mesh:m,basePos:m.position.clone(),baseQuat:m.quaternion.clone(),baseScale:m.scale.clone(),radius:t.radius,mass:_,velocity:new K,angVel:new K,detached:!1,detachTime:0,detachOrigin:m.position.clone(),cavityDepth:0,stickCavity:0,grabbed:!1,exposure:0,wetContact:0,knockAccum:0,seatOffset:0,flowRiding:!1,flowTime:0,flowPhase:T()*Math.PI*2,flowStickiness:T(),flowSpeedBias:.35+T()**1.35*1.45,baseSignedOut0:-.05,chocMelt:0,jostlePos:new K,jostleVel:new K,bendAmt:h.x,bendVel:0,bendPhase:T()*Math.PI*2,baseBend:h,bendUniform:f,thawUniform:p})});let j=.72,M=-1,N=-1,P=0,F=new Nr,I=new K(0,0,1),L=new K,R=new K,ee=new K,te=new K,ne=new K,z=new K,re=new K,B=new K,ie=new Dt,ae=new cn,oe=new Dt,se=new K,ce=0,le=!1,ue=0;function de(e){return e.mesh.visible?e.detached||e.exposure>=j:!1}function fe(){N>=0&&N<w.length&&(w[N].grabbed=!1),N=-1,M=-1,z.set(0,0,0),le=!1,ce=0,ue=0}function pe(){fe();for(let e of w)e.mesh.position.copy(e.basePos),e.mesh.quaternion.copy(e.baseQuat),e.mesh.scale.copy(e.baseScale),e.velocity.set(0,0,0),e.angVel.set(0,0,0),e.detached=!1,e.detachTime=0,e.detachOrigin.copy(e.basePos),e.cavityDepth=0,e.stickCavity=0,e.grabbed=!1,e.exposure=0,e.wetContact=0,e.knockAccum=0,e.flowRiding=!1,e.flowTime=0,e.chocMelt=0,e.kind===`chocolate`&&E&&(e.mesh.material=E),e.jostlePos.set(0,0,0),e.jostleVel.set(0,0,0),e.bendAmt=e.baseBend.x,e.bendVel=0,e.bendUniform?.value.copy(e.baseBend),e.thawUniform&&(e.thawUniform.value=0),e.mesh.visible=!0;E&&(E.roughness=.68,E.specularIntensity=.24),me?.(),_.uIceBottomY.value=X.yBottom,_.uIceTopY.value=X.yTop,_.uIceAmount.value=1,_.uStickWetness.value=0}let me=null,he=null,ge={blueberry:{gravity:8.2,restitution:.3,wetDrag:1.35,adhesion:.24,rollGain:1.15,airDragLin:.12,airDragQuad:.038,angDrag:.45,maxSpin:9.8,flatAero:0,magnus:.055,flexGain:.58,isFlat:!1},raspberry:{gravity:7.7,restitution:.2,wetDrag:1.95,adhesion:.32,rollGain:1.25,airDragLin:.16,airDragQuad:.05,angDrag:.62,maxSpin:8.8,flatAero:0,magnus:.044,flexGain:.68,isFlat:!1},strawberry:{gravity:7.3,restitution:.14,wetDrag:2.15,adhesion:.38,rollGain:.6,airDragLin:.18,airDragQuad:.048,angDrag:.95,maxSpin:5.4,flatAero:1.05,magnus:.018,flexGain:1,isFlat:!0},chocolate:{gravity:9.4,restitution:.44,wetDrag:.95,adhesion:.14,rollGain:.9,airDragLin:.08,airDragQuad:.025,angDrag:.38,maxSpin:10.2,flatAero:.14,magnus:.028,flexGain:.16,isFlat:!1},kaksmulor:{gravity:7.8,restitution:.36,wetDrag:1.25,adhesion:.2,rollGain:1,airDragLin:.15,airDragQuad:.046,angDrag:.55,maxSpin:11,flatAero:.22,magnus:.036,flexGain:.22,isFlat:!1},"shaved-lemon":{gravity:6.2,restitution:.12,wetDrag:2.05,adhesion:.34,rollGain:.48,airDragLin:.28,airDragQuad:.085,angDrag:1.2,maxSpin:6.8,flatAero:1.4,magnus:.022,flexGain:.85,isFlat:!0},tajin:{gravity:6.8,restitution:.1,wetDrag:2.2,adhesion:.36,rollGain:.4,airDragLin:.34,airDragQuad:.12,angDrag:1.4,maxSpin:7.5,flatAero:.8,magnus:.015,flexGain:0,isFlat:!0}},_e=new cn,ve=new Dt,ye=new K,be=new Dt,V=new K,xe=new K,Se=new K,Ce=new K,we=new K,Te=new K,Ee=new K,De=new K,H=new K,Oe=new K,ke={depth:0,dx:0,dz:0,dyBot:0,dyTop:0};function Ae(e){switch(e.kind){case`strawberry`:return e.radius*.42;case`shaved-lemon`:return e.radius*.35;case`tajin`:return e.radius*.45;case`kaksmulor`:return e.radius*.5;case`chocolate`:return e.radius*.62;default:return e.radius*.84}}function U(e){return e.kind===`shaved-lemon`?!0:e.kind===`chocolate`?e.radius<=.036:e.kind===`kaksmulor`||e.kind===`raspberry`?e.radius<=.056:e.kind===`strawberry`&&e.radius<=.072}function je(e,t,n,r,i){let a=.012,o=af(e-a,t,n,r)-af(e+a,t,n,r),s=af(e,t-a,n,r)-af(e,t+a,n,r),c=af(e,t,n-a,r)-af(e,t,n+a,r),l=o*o+s*s+c*c;if(l>1e-10){let e=1/Math.sqrt(l);i.set(o*e,s*e,c*e)}else{let t=Math.abs(e)>.02?Math.sign(e):0,r=n<=.004?-1:1;i.set(t*.35,0,r).normalize()}return i}let Me=X.stickEdgeX,W=X.stickDepth*.5+X.stickBevelThickness,Ne=X.stickTopY-Me,Pe=X.stickBottomY+Me;function Fe(e,t,n,r){if(t>Ne||t<Pe){let i=t>Ne,a=t-(i?Ne:Pe),o=Math.hypot(e,a),s=o-Me,c=Math.abs(n)-W;if(s>0||c>0){let t=Math.max(0,s),l=Math.max(0,c),u=Math.hypot(t,l),d=o>1e-5?e/o:0,f=o>1e-5?a/o:i?1:-1,p=n>=0?1:-1;return u>1e-6?r.set(t*d/u,t*f/u,l*p/u):r.set(0,i?1:-1,0),u}if(c>s)return r.set(0,0,n>=0?1:-1),c;let l=o>1e-5?1/o:0;return r.set(e*l,a*l||(i?1:-1),0),s}let i=J(t,Pe,Ne),a=Math.abs(e)-Me,o=Math.abs(t-i),s=Math.abs(n)-W;if(a>0||o>0||s>0){let c=Math.max(0,a),l=Math.max(0,o),u=Math.max(0,s),d=Math.hypot(c,l,u);return d>1e-6?r.set(c*(e>=0?1:-1)/d,l*(t>=i?1:-1)/d,u*(n>=0?1:-1)/d):r.set(0,0,n>=0?1:-1),d}return s>=a?(r.set(0,0,n>=0?1:-1),s):(r.set(e>=0?1:-1,0,0),a)}function Ie(e,t,n=0){let r=rf(e.basePos.x,e.basePos.y+n,e.basePos.z,t,ke),i=Y(.6,.84,t.melt)*.06,a=Ae(e),o=r.dz+Math.abs(e.basePos.z);return Math.min(r.depth-(e.radius*.2+i),r.dx-(e.radius*.54+i*.8),o-(a*.74+i*.7),r.dz-(a*.32+i*.5),r.dyBot-(e.radius*.36+i*.5))}let Le={melt:0,time:0,seedOffset:e*13.7,pointerHeat:0,pointerX:0,pointerY:0,bottomPool:.4,bottomLobes:[1,1,1,1],pendantPull:[0,0,0,0]},Re=Fd(Le),ze={sx:0,sy:0,sz:0,nx:0,ny:0,nz:1,signedOut:0,iceGone:!1};for(let e of w){let t=Ie(e,Le,0),n=.044+e.radius*.36;e.seatOffset=Math.max(0,n-t),hf(e.basePos.x,e.basePos.y,e.basePos.z,Re,Le,ze),e.baseSignedOut0=ze.signedOut}if(o.has(`tajin`)){let t=tp?1600:3400,n=Vu(e*977+431),a=_p(e*313+71),o=vp(),s=new di(a,o,t);s.name=`tajin-coating`,s.frustumCulled=!1,i.push(a,o,s),r.add(s);let c=new Nn,l=new K,u=new K,d=new Dt,f=new Dt,p=new Dt,m=new cn,h=new K,g=new Zt,_=new K(0,0,1),v=Rd(.5,Re),y={x:0,y:0,z:0},b={x:0,y:0,z:0},x={x:0,y:0,z:0},S={...v},C={...v},w={sx:0,sy:0,sz:0,nx:0,ny:0,nz:1,signedOut:0,iceGone:!1},T=new K,E=n()*30,D=[];for(let e=0;e<t;e++){let t=.5,r=0,i=1;for(let e=0;e<24;e++){if(t=.06+n()**.72*.9,Rd(t,Re,v),n()<.84){let e=(n()*2-1)*.985;r=Math.sign(e)*Math.abs(e)**(1/v.invExpX),i=(n()<.56?1:-1)*Math.sqrt(Math.max(0,1-r*r))}else{let e=(n()*2-1)*.95;i=Math.sign(e)*Math.abs(e)**(1/v.invExpZ),r=(n()<.5?1:-1)*Math.sqrt(Math.max(0,1-i*i))}zd(r,i,Re,v,Le,y);let e=(.14+.86*Y(.08,.42,t))*(.42+.88*Y(.2,.72,Gu(y.x*2.4+E,y.y*1.8-E*.5,y.z*2.4)));if(n()<e)break}yp(n,c,l,1),s.setColorAt(e,c),Rd(t,Re,v),zd(r,i,Re,v,Le,y),hf(y.x,y.y,y.z,Re,Le,w);let a=l.z*.85+.009,o=y.x+w.nx*a,b=y.y+w.ny*a,x=y.z+w.nz*a,S=J(.075+Gu(y.x*5.2+E*1.7,y.y*1.15,y.z*5.2)*.24+n()**1.15*.3,.07,.62),C=n()*Math.PI*2;m.set((n()-.5)*.46,(n()-.5)*.46,0);let T=new Dt().setFromEuler(m);D.push({vNorm0:t,sinT0:r,cosT0:i,px:o,py:b,pz:x,vx:0,vy:0,vz:0,sx:l.x,sy:l.y,sz:l.z,rideOut:a,spin:C,tiltQuat:T,releaseMelt:S,speedBias:.32+n()**1.3*1.58,stickiness:n(),flowPhase:n()*Math.PI*2,flowTime:0,fallTime:0,state:0}),h.set(w.nx,w.ny,w.nz).normalize(),f.setFromUnitVectors(_,h),p.setFromAxisAngle(_,C),d.copy(f).multiply(p).multiply(T),u.set(o,b,x),g.compose(u,d,l),s.setMatrixAt(e,g)}s.instanceColor&&(s.instanceColor.needsUpdate=!0),s.instanceMatrix.needsUpdate=!0;let O=(e,t,n,r,i)=>{if(t.state===3){l.set(0,0,0),u.set(0,-10,0),g.compose(u,d.identity(),l),s.setMatrixAt(e,g);return}h.set(n,r,i);let a=h.length();a>1e-4?h.divideScalar(a):h.set(0,0,1),f.setFromUnitVectors(_,h),p.setFromAxisAngle(_,t.spin),d.copy(f).multiply(p).multiply(t.tiltQuat),u.set(t.px,t.py,t.pz),l.set(t.sx,t.sy,t.sz),g.compose(u,d,l),s.setMatrixAt(e,g)},k=(e,t,n,r)=>{Rd(t.vNorm0,n,v),zd(t.sinT0,t.cosT0,n,v,r,y);let i=Math.min(.998,t.vNorm0+.015),a=Math.max(.002,t.vNorm0-.015);Rd(i,n,S),Rd(a,n,C),zd(t.sinT0,t.cosT0,n,S,r,b),zd(t.sinT0,t.cosT0,n,C,r,x);let o=b.y-x.y,s=b.x-x.x,c=b.z-x.z,l=-t.sinT0*o,u=-t.sinT0*s-t.cosT0*c,d=-t.cosT0*o;l*t.sinT0+d*t.cosT0<0&&(l=-l,u=-u,d=-d);let f=Math.hypot(l,u,d)||1;l/=f,u/=f,d/=f,t.px=y.x+l*t.rideOut,t.py=y.y+u*t.rideOut,t.pz=y.z+d*t.rideOut,O(e,t,l,u,d)},A=-999;me=()=>{Fd(Le,Re),o.roughness=.86,A=Le.melt;for(let e=0;e<D.length;e++){let t=D[e];t.state=0,t.vx=t.vy=t.vz=0,t.flowTime=0,t.fallTime=0,k(e,t,Re,Le)}s.instanceMatrix.needsUpdate=!0},he=(e,t)=>{let{yBot:n,iceGone:r}=Md(e.melt);if(o.roughness=.86-Y(.06,.36,e.melt)*.46,t<=0){A=e.melt;for(let t=0;t<D.length;t++){let n=D[t];r||e.melt>n.releaseMelt+.24?(n.state=3,O(t,n,0,0,1)):(n.state=0,n.vx=n.vy=n.vz=0,n.flowTime=0,n.fallTime=0,k(t,n,Re,e))}s.instanceMatrix.needsUpdate=!0;return}let i=Math.min(.033,t),a=Math.exp(-i*1.2),c=X.halfWidthBottom+.24,l=X.halfDepth+.24,u=Dd(e),d=e.melt!==A||u||e.melt>.18;d&&(A=e.melt);let f=!1;for(let t=0;t<D.length;t++){let o=D[t];if(o.state!==3){if(o.state===0){if(r){o.state=2,o.fallTime=0,o.vy=-.06,f=!0;continue}d&&(k(t,o,Re,e),f=!0);let n=u?kd(o.px,o.py,e,o.pz):0,i=o.px-e.pointerX,a=o.py-e.pointerY,s=o.pz-(e.pointerZ??X.halfDepth),c=e.pointerHeat>.01?e.pointerHeat*Math.exp(-(i*i+a*a+s*s)/.065):0,l=e.melt+n*.55+c*.48;(e.melt>=.18||c>.12||n>.14)&&l>=o.releaseMelt&&(o.state=1,o.flowTime=0,o.vx=0,o.vy=-.008*o.speedBias,o.vz=0)}else{if(f=!0,o.state===1){if(o.flowTime+=i,o.py<=X.stickBottomY+.008&&Math.abs(o.px)<Me+.08){let n=Math.max(0,X.stickBottomY-o.py),r=Y(.05,.65,n)*.0045,a=Math.sin(n*4-e.time*1.4)*r,s=Math.cos(n*3.2-e.time*1.1)*r*.65,c=.01+.012*Math.exp(-n/.045),l=o.px-a,u=o.pz-s,d=Math.hypot(l,u),f=1-Math.exp(-i*14);if(d>c){let e=c/Math.max(1e-5,d);o.px+=(a+l*e-o.px)*Math.min(1,f*1.35),o.pz+=(s+u*e-o.pz)*Math.min(1,f*1.35)}else o.px+=(a-o.px)*f*.18,o.pz+=(s-o.pz)*f*.18;let p=(.34+.48*Y(0,.85,n))*(.72+o.speedBias*.36),m=1-Math.exp(-i*9);o.vx*=Math.exp(-i*12),o.vz*=Math.exp(-i*12),o.vy+=(-p-o.vy)*m,o.py+=o.vy*i,o.spin+=(2.4+p*3.2)*(o.flowPhase>Math.PI?1:-1)*i,o.py<-4.2&&(o.state=3),O(t,o,0,0,1);continue}if(o.py<=n+.014&&Math.abs(o.px)<Me+.024&&Math.abs(o.pz)<W+.036){let n=Fe(o.px,o.py,o.pz,T),r=.5+.45*Math.sin(o.py*6.8+o.flowPhase+o.flowTime*1.15),a=(.09+.18*Y(.14,.78,e.melt))*o.speedBias*(.26+.92*r*r),s=1-Math.exp(-i*8.5),c=Y(Pe+.14,X.stickBottomY+.008,o.py),l=J(Pe-o.py,0,Me),u=Math.sqrt(Math.max(0,Me*Me-l*l)),d=Math.max(.012,u*(1-c*.45)+o.rideOut*.6),f=Math.sin(o.py*11.5+o.flowPhase)*.01*(1-c*.9)-o.px*(.14+c*5.6)*Math.max(.14,a),p=-o.pz*(.65+c*4.8)*Math.max(.14,a);o.vx+=(f-o.vx)*s,o.vy+=(-a-o.vy)*s,o.vz+=(p-o.vz)*s,o.px+=o.vx*i,o.py+=o.vy*i,o.pz+=o.vz*i,o.py<Pe&&Math.abs(o.px)>d&&(o.px=Math.sign(o.px)*d);let m=o.rideOut-n;if(m>0)o.px+=T.x*m,o.py+=T.y*m,o.pz+=T.z*m;else{let e=1-Math.exp(-i*5.5),t=Math.max(m*e,-.22*i);o.px+=T.x*t,o.py+=T.y*t,o.pz+=T.z*t}o.spin+=a*1.4*i,O(t,o,T.x,T.y,T.z);continue}if(!r&&Math.abs(o.px)<c+.06&&Math.abs(o.pz)<l+.06&&(hf(o.px,o.py,o.pz,Re,e,w),!w.iceGone)){let r=w.nx,a=w.ny,s=w.nz;if(w.signedOut<o.rideOut){let e=o.rideOut-w.signedOut;o.px+=r*e,o.py+=a*e,o.pz+=s*e}else{let e=Math.min(w.signedOut-o.rideOut,.045)*.72;o.px-=r*e,o.py-=a*e,o.pz-=s*e}if(o.py<=n+.032||a<=-.62){let c=J((J(o.px,-Me*.88,Me*.88)-o.px)*14,-1,1),l=J(-o.pz*9,-1,1),u=.5+.42*Math.sin(o.px*12+o.flowPhase+o.flowTime*1.3),d=(.068+.125*Y(.14,.78,e.melt))*o.speedBias*(.35+.85*u*u),f=1-Math.exp(-i*7.5);o.vx+=(c*d-o.vx)*f,o.vz+=(l*d*.85-o.vz)*f;let p=Math.min(w.sy-o.rideOut*.6,n+.008);o.vy+=(J((p-o.py)*7.5,-.09,.06)-o.vy)*f,o.px+=o.vx*i,o.py+=o.vy*i,o.pz+=o.vz*i,o.spin+=d*2.2*i,O(t,o,r,a,s);continue}let c=-a,l=-c*r,u=-1-c*a,d=-c*s,f=Math.hypot(l,u,d);f>1e-4?(l/=f,u/=f,d/=f):(l=0,u=-1,d=0);let p=s,m=-r,h=Math.hypot(p,m);h>1e-4?(p/=h,m/=h):(p=1,m=0);let g=Math.sin(o.py*6.8+o.flowPhase+e.time*(.26+o.speedBias*.16))*.2+Math.cos(o.px*10.5-o.py*4.4+o.flowPhase*1.5)*.13,_=J(((o.px>=0?X.fluteX:-X.fluteX)-o.px)*1.25,-.16,.16)*(1-Y(.35,.72,e.melt)),v=Y(n+.3,n+.02,o.py),y=J((J(o.px,-Me*.85,Me*.85)-o.px)*2.8,-.82,.82)*v,b=-Math.sign(o.pz||1)*.48*v,x=(g+_*(s>=0?1:-1))*(1-v*.72),S=.08+.92*Y(0,.45+o.stickiness*.9,o.flowTime),C=J(.5+.3*Math.sin(o.py*5.2+o.flowPhase+e.time*(.35+o.speedBias*.32))+.24*Math.sin(o.flowTime*(.9+o.stickiness*.85)+o.flowPhase*2.1),0,1),T=.15+1.2*C*C,E=.42+.58*Math.abs(u),D=kd(o.px,o.py,e,o.pz),k=o.px-e.pointerX,A=o.py-e.pointerY,j=o.pz-(e.pointerZ??X.halfDepth),M=e.pointerHeat>.01?e.pointerHeat*Math.exp(-(k*k+A*A+j*j)/.075):0,N=(.085+.27*Y(.1,.78,e.melt)+D*.34+M*.45)*o.speedBias*E*S*T,P=1-Math.exp(-i*7.5);o.vx+=((l+p*x+y)*N-o.vx)*P,o.vy+=(u*N-o.vy)*P,o.vz+=((d+m*x+b)*N-o.vz)*P,o.px+=o.vx*i,o.py+=o.vy*i,o.pz+=o.vz*i,o.spin+=(o.vx*5.5+(o.flowPhase>Math.PI?1:-1)*N*1.8)*i,O(t,o,r,a,s);continue}o.state=2,o.fallTime=0,o.vx*=.28,o.vz*=.28,o.vy=Math.min(o.vy,-.07)}o.fallTime+=i,o.vy-=5.8*i,o.vx*=a,o.vz*=a,o.px+=o.vx*i,o.py+=o.vy*i,o.pz+=o.vz*i,o.spin+=4.2*i,(o.py<-5.2||o.fallTime>4.2)&&(o.state=3),O(t,o,0,0,1)}}}f&&(s.instanceMatrix.needsUpdate=!0)}}function Be(e,t,n=0){return Ie(e,t,n)+e.seatOffset*(1-Y(.52,.86,t.melt))-e.knockAccum}function Ve(e,t,n,r){let i=Ae(e),a=ge[e.kind].isFlat;if(hf(e.basePos.x,e.basePos.y+r,e.basePos.z,t,n,ze),ze.iceGone)return-1;if(!a&&ze.signedOut>=i*.46)return-.01;let o=(a?.005+e.flowStickiness*.012:i*(.24+e.flowStickiness*.2))-ze.signedOut,s=ze.signedOut-e.baseSignedOut0,c=(a?.01+e.flowStickiness*.018:i*(.3+e.flowStickiness*.26))*(1-Y(.68,.88,n.melt))-s,l=ze.signedOut>i*.12?e.knockAccum:0;return Math.max(o,c)-l}function He(e,t,n=0){if(e.exposure=J(1-Y(0,Math.max(.045,e.radius*.48),t),0,1),U(e)){e.mesh.position.set(e.basePos.x+e.jostlePos.x*.4,e.basePos.y+n+e.jostlePos.y*.4,e.basePos.z+e.jostlePos.z*.4),e.mesh.quaternion.copy(e.baseQuat),e.mesh.scale.copy(e.baseScale),e.thawUniform&&(e.thawUniform.value=Y(.15,.85,e.exposure));return}let r=Y(.28,1,e.exposure),i=r*r*(.65+.35*r),a=Math.abs(e.basePos.x)>.03?Math.sign(e.basePos.x):1,o=e.basePos.z<=.004?-1:1,s=e.basePos.y>.65,c=ge[e.kind].isFlat,l=c?i*(s?.032:.022):i*(s?.026:.016),u=c?i*(s?.016:.05):i*(s?.014:.048);e.mesh.position.set(e.basePos.x+a*i*.012+e.jostlePos.x,e.basePos.y+n-u+e.jostlePos.y,e.basePos.z+o*l+e.jostlePos.z);let d=o*i*(c?.24:.16)+e.jostlePos.z*2.4,f=-a*i*(c?.18:.2)-e.jostlePos.x*2.4;_e.set(d,0,f),ve.setFromEuler(_e),e.mesh.quaternion.copy(e.baseQuat).multiply(ve),e.mesh.scale.copy(e.baseScale);let p=Y(.18,1,e.exposure),m=e.baseBend.x>=0?1:-1;e.bendAmt=e.baseBend.x+m*p*.26,e.bendVel=0,e.bendUniform&&e.bendUniform.value.set(e.bendAmt,e.baseBend.y+p*.16,e.baseBend.z-a*p*.16),e.thawUniform&&(e.thawUniform.value=Y(.02,.38,e.exposure))}let Ue=new K,We=new K,Ge=new K,Ke=new Zt,qe=new Dt,Je={yBase:0,hNorm:.5,bodyHalfW:.5,halfW:.5,halfD:.2,capFactor:1,domeDepthFactor:1,bodyBlend:1,invExpX:.5,invExpZ:.5,fluteVerticalMask:0,botProximity:0,rimBellyMask:0,xL0:-.35,xL1:-.2,xR0:.2,xR1:.35,invSL0:10,invSL1:10,invSR0:10,invSR1:10},Ye={u:0,v:0};function Xe(e,t,n,r,i){let a=J((t-r)/Math.max(.05,i-r),0,1),o=a;for(let e=0;e<2;e++){let e=.55*o+.225*(1-Math.cos(Math.PI*o))-a,t=.55+.225*Math.PI*Math.sin(Math.PI*o);o=J(o-e/Math.max(.1,t),0,1)}Rd(a,Re,Je);let s=J(e/Math.max(.04,Je.halfW),-1,1),c=J(n/Math.max(.03,Je.halfD),-1,1),l=1/Math.max(.25,Je.invExpX),u=1/Math.max(.25,Je.invExpZ),d=Math.sign(s)*Math.abs(s)**+l,f=Math.sign(c)*Math.abs(c)**+u;return Ye.u=(Math.atan2(d,f)/(Math.PI*2)%1+1)%1,Ye.v=o,Ye}function Ze(e,t,n,r){let{yTop:i,yBot:a,slideY:o,iceAmount:s,iceGone:c}=Md(e.melt);if(Fd(e,Re),_.uIceBottomY.value=a,_.uIceTopY.value=i,_.uIceAmount.value=s,n!==void 0&&(_.uStickWetness.value=J(Math.max(n*1.1,Y(pd,.58,e.melt)*.96),0,1)),E){let t=Y(fd,.46,e.melt);E.roughness=.68-t*.44,E.specularIntensity=.24+t*.4}t===0&&N>=0&&fe();for(let n=0;n<w.length;n++){let s=w[n];if(t>0&&s.detached)continue;if(t===0)s.knockAccum=0,s.chocMelt=0,s.kind===`chocolate`&&E&&(s.mesh.material=E),s.jostlePos.set(0,0,0),s.jostleVel.set(0,0,0);else if(!s.detached&&!s.grabbed){let e=Math.min(.033,t);s.jostleVel.x+=(-s.jostlePos.x*140-s.jostleVel.x*14)*e,s.jostleVel.y+=(-s.jostlePos.y*140-s.jostleVel.y*14)*e,s.jostleVel.z+=(-s.jostlePos.z*140-s.jostleVel.z*14)*e,s.jostlePos.addScaledVector(s.jostleVel,e),s.jostlePos.lengthSq()>.002025&&s.jostlePos.setLength(.045)}let l=U(s),u=l?Ve(s,Re,e,o):Be(s,e,o),d=c||e.melt>(l?.18+.02:.195)&&u<=0;if(t===0)d?(s.detached=!0,s.flowRiding=!1,s.flowTime=0,s.mesh.visible=!1):(s.detached=!1,s.detachTime=0,s.flowRiding=!1,s.flowTime=0,s.chocMelt=0,s.detachOrigin.copy(s.basePos),s.cavityDepth=0,s.stickCavity=0,s.wetContact=0,s.grabbed=!1,s.mesh.visible=!0,He(s,u,o),s.velocity.set(0,0,0));else if(!s.detached){if(s.grabbed){s.exposure=J(1-Y(0,Math.max(.045,s.radius*.48),u),0,1),s.thawUniform&&(s.thawUniform.value=Math.max(s.thawUniform.value,Y(.02,.38,s.exposure))),d&&(s.detached=!0,s.detachTime=0,s.detachOrigin.copy(s.mesh.position),s.cavityDepth=0,s.stickCavity=0,oe.copy(s.mesh.quaternion),le=!0,ce=0,s.thawUniform&&(s.thawUniform.value=1));continue}if(He(s,u,o),s.kind===`chocolate`&&!c&&s.exposure>.42&&e.melt>.18+.02){let n=s.mesh.position,o=kd(n.x,n.y,e,n.z),c=n.x-e.pointerX,l=n.y-e.pointerY,u=n.z-(e.pointerZ??X.halfDepth),d=e.pointerHeat>.01?e.pointerHeat*Math.exp(-(c*c+l*l+u*u)/.08):0,f=Y(.42,.94,s.exposure),p=t*(.032+e.melt*.045+o*.22+d*.48)*f;if(s.chocMelt=J(s.chocMelt+p,0,.28),D&&s.chocMelt>.14&&s.mesh.material!==D&&(s.mesh.material=D),r&&p>1e-5){let e=Xe(n.x,n.y-s.radius*.45,n.z,a,i);r.depositChocolate(e.u,e.v,p*1.45,1)}if(s.chocMelt>.01){let e=1+s.chocMelt*.52,t=1-s.chocMelt*.14;s.mesh.scale.set(s.baseScale.x*t,s.baseScale.y*e,s.baseScale.z*t)}}if(n===M&&s.exposure>=j){P+=t;let e=Math.sin(P*9.5)*.0055*Y(j,.85,s.exposure);s.mesh.position.y-=Math.abs(e)*.55,_e.set(e*3,0,e*6.5),ve.setFromEuler(_e),s.mesh.quaternion.multiply(ve)}if(d){s.detached=!0,s.detachTime=0,s.detachOrigin.copy(s.mesh.position),s.flowRiding=!c&&l,s.flowTime=0;let t=Ae(s);if(s.flowRiding){s.cavityDepth=0,s.stickCavity=0,s.wetContact=1,s.velocity.set(0,-.012*s.flowSpeedBias,0),s.angVel.set(0,0,0),s.bendVel=0,s.thawUniform&&(s.thawUniform.value=1);continue}let r=c?-1:af(s.mesh.position.x,s.mesh.position.y,s.mesh.position.z,e);s.cavityDepth=c?0:Math.max(0,r+t);let i=Fe(s.mesh.position.x,s.mesh.position.y,s.mesh.position.z,Ce);s.stickCavity=Math.max(0,t-i),s.wetContact=+!c,je(s.mesh.position.x,s.mesh.position.y,s.mesh.position.z,e,V);let a=-V.y,o=-a*V.x,u=-1-a*V.y,d=-a*V.z,f=Math.hypot(o,u,d),p=.065+n%3*.012;if(f>.05&&!c)s.velocity.set(o/f*p+V.x*.028+s.jostleVel.x*.45,u/f*p+Math.min(0,V.y*.02)+s.jostleVel.y*.45,d/f*p+V.z*.032+s.jostleVel.z*.45);else{let e=Math.abs(s.basePos.x)>.04?Math.sign(s.basePos.x):n%2==0?1:-1,t=s.basePos.z<=.004?-1:1;s.velocity.set(e*.03+s.jostleVel.x*.5,-.07+s.jostleVel.y*.5,t*.03+s.jostleVel.z*.5)}Se.crossVectors(V,s.velocity);let m=ge[s.kind].rollGain/Math.max(.06,t);s.angVel.copy(Se).multiplyScalar(m*.35),s.angVel.y+=(n%2==0?1:-1)*.14;let h=s.baseBend.x>=0?1:-1;s.bendVel=ge[s.kind].isFlat?h*.75:.3,s.thawUniform&&(s.thawUniform.value=1)}}}if(t<=0){he?.(e,0);return}let l=Math.min(.05,t)/4,u=X.halfWidthBottom+.28,d=X.halfDepth+.28;for(let e=0;e<w.length;e++){let n=w[e];n.detached&&n.mesh.visible&&!n.grabbed&&(n.flowRiding?n.flowTime+=t:n.detachTime+=t)}for(let n=0;n<4;n++){for(let o=0;o<w.length;o++){let s=w[o];if(!s.detached||!s.mesh.visible||s.grabbed)continue;let f=ge[s.kind],p=Ae(s);if(s.flowRiding){let o=s.mesh.position.x,m=s.mesh.position.y,h=s.mesh.position.z;if(m<=X.stickBottomY+.008&&Math.abs(o)<Me+.08+p){let t=Math.max(0,X.stickBottomY-m),n=Y(.05,.65,t)*.0045,r=Math.sin(t*4-e.time*1.4)*n,i=Math.cos(t*3.2-e.time*1.1)*n*.65,a=Math.max(.01,p*.32)+.012*Math.exp(-t/.045),c=o-r,u=h-i,d=Math.hypot(c,u),f=1-Math.exp(-l*14);if(d>a){let e=a/Math.max(1e-5,d);s.mesh.position.x+=(r+c*e-o)*Math.min(1,f*1.35),s.mesh.position.z+=(i+u*e-h)*Math.min(1,f*1.35)}else s.mesh.position.x+=(r-o)*f*.18,s.mesh.position.z+=(i-h)*f*.18;let g=(.34+.48*Y(0,.85,t))*(.72+s.flowSpeedBias*.36),_=1-Math.exp(-l*9);s.velocity.x*=Math.exp(-l*12),s.velocity.z*=Math.exp(-l*12),s.velocity.y+=(-g-s.velocity.y)*_,s.mesh.position.y+=s.velocity.y*l;let v=s.angVel.length();v>1e-4&&(ye.copy(s.angVel).divideScalar(v),be.setFromAxisAngle(ye,v*l),s.mesh.quaternion.premultiply(be),s.mesh.quaternion.normalize()),s.wetContact+=(1-s.wetContact)*Math.min(1,l*12);continue}if(m<=a+.014&&Math.abs(o)<Me+.024+p*.8&&Math.abs(h)<W+.036+p*.8){let t=Fe(o,m,h,Ce),n=.5+.45*Math.sin(m*6.5+s.flowPhase+s.flowTime*1.1),r=(.085+.17*Y(.16,.8,e.melt))*s.flowSpeedBias*(.26+.92*n*n),i=1-Math.exp(-l*8.5),a=Y(Pe+.14,X.stickBottomY+.008,m),c=J(Pe-m,0,Me),u=Math.sqrt(Math.max(0,Me*Me-c*c)),d=Math.max(.014,u*(1-a*.45)+p*.45);s.velocity.x+=(Math.sin(m*11+s.flowPhase)*.01*(1-a*.9)-o*(.14+a*5.6)*Math.max(.14,r)-s.velocity.x)*i,s.velocity.y+=(-r-s.velocity.y)*i,s.velocity.z+=(-h*(.65+a*4.8)*Math.max(.14,r)-s.velocity.z)*i,s.mesh.position.addScaledVector(s.velocity,l),s.mesh.position.y<Pe&&Math.abs(s.mesh.position.x)>d&&(s.mesh.position.x=Math.sign(s.mesh.position.x)*d);let g=(f.isFlat?.008:p*.6)-t;if(g>0)s.mesh.position.addScaledVector(Ce,g);else{let e=1-Math.exp(-l*5.5);s.mesh.position.addScaledVector(Ce,Math.max(g*e,-.22*l))}Se.crossVectors(Ce,s.velocity).divideScalar(Math.max(.04,p)),s.angVel.lerp(Se.multiplyScalar(.32),1-Math.exp(-l*6));let _=s.angVel.length();_>1e-4&&(ye.copy(s.angVel).divideScalar(_),be.setFromAxisAngle(ye,_*l),s.mesh.quaternion.premultiply(be),s.mesh.quaternion.normalize()),s.wetContact+=(1-s.wetContact)*Math.min(1,l*12);continue}if(!c&&Math.abs(o)<u+p+.06&&Math.abs(h)<d+p+.06&&(hf(o,m,h,Re,e,ze),V.set(ze.nx,ze.ny,ze.nz),!ze.iceGone)){let c=f.isFlat?.009:p*.62;if(m<=a+.032||V.y<=-.62){let t=J((J(o,-Me*.88,Me*.88)-o)*14,-1,1),n=J(-h*9,-1,1),r=.5+.42*Math.sin(o*12+s.flowPhase+s.flowTime*1.3),i=(.068+.125*Y(.14,.78,e.melt))*s.flowSpeedBias*(.35+.85*r*r),u=1-Math.exp(-l*7.5);s.velocity.x+=(t*i-s.velocity.x)*u,s.velocity.z+=(n*i*.85-s.velocity.z)*u;let d=Math.min(ze.sy-c*.55,a+.008);s.velocity.y+=(J((d-m)*7.5,-.09,.06)-s.velocity.y)*u,s.mesh.position.addScaledVector(s.velocity,l),hf(s.mesh.position.x,s.mesh.position.y,s.mesh.position.z,Re,e,ze),V.set(ze.nx,ze.ny,ze.nz),ze.signedOut<c&&s.mesh.position.addScaledVector(V,c-ze.signedOut),s.wetContact+=(1-s.wetContact)*Math.min(1,l*12);continue}let u=-V.y,d=-u*V.x,g=-1-u*V.y,_=-u*V.z,v=Math.hypot(d,g,_);v>1e-4?(d/=v,g/=v,_/=v):(d=0,g=-1,_=0);let y=V.z,b=-V.x,x=Math.hypot(y,b);x>1e-4?(y/=x,b/=x):(y=1,b=0);let S=Math.sin(m*7.4+s.flowPhase+e.time*(.28+s.flowSpeedBias*.18))*.22+Math.cos(o*9.5-m*4.8+s.flowPhase*1.7)*.13,C=J(((o>=0?X.fluteX:-X.fluteX)-o)*1.15,-.15,.15)*(1-Y(.35,.72,e.melt)),w=Y(a+.3,a+.02,m),T=J((J(o,-Me*.85,Me*.85)-o)*2.8,-.82,.82)*w,E=-Math.sign(h||1)*.48*w,O=(S+C*(V.z>=0?1:-1))*(1-w*.72),k=.08+.92*Y(0,.55+s.flowStickiness*.95,s.flowTime),A=J(.5+.3*Math.sin(m*5+s.flowPhase+e.time*(.38+s.flowSpeedBias*.34))+.24*Math.sin(s.flowTime*(.95+s.flowStickiness*.85)+s.flowPhase*2.3),0,1),j=.16+1.18*A*A,M=J(.036/Math.max(.016,s.radius),.58,1.42),N=.42+.58*Math.abs(g),P=kd(o,m,e,h),F=o-e.pointerX,I=m-e.pointerY,L=h-(e.pointerZ??X.halfDepth),R=e.pointerHeat>.01?e.pointerHeat*Math.exp(-(F*F+I*I+L*L)/.075):0,ee=(.08+.26*Y(.14,.78,e.melt)+P*.34+R*.42)*s.flowSpeedBias*M*N*k*j,te=(d+y*O+T)*ee,ne=g*ee,z=(_+b*O+E)*ee,re=1-Math.exp(-l*7.5);if(s.velocity.x+=(te-s.velocity.x)*re,s.velocity.y+=(ne-s.velocity.y)*re,s.velocity.z+=(z-s.velocity.z)*re,s.mesh.position.addScaledVector(s.velocity,l),hf(s.mesh.position.x,s.mesh.position.y,s.mesh.position.z,Re,e,ze),V.set(ze.nx,ze.ny,ze.nz),ze.signedOut<c)s.mesh.position.addScaledVector(V,c-ze.signedOut);else{let e=Math.min(ze.signedOut-c,.045)*.7;s.mesh.position.addScaledVector(V,-e)}if(s.kind===`chocolate`){let o=l*(.16+e.melt*.26+P*.42+R*.65);if(s.chocMelt=J(s.chocMelt+o,0,1),D&&s.chocMelt>.08&&s.mesh.material!==D&&(s.mesh.material=D),r&&n===0&&s.chocMelt<.98){let e=Xe(s.mesh.position.x,s.mesh.position.y,s.mesh.position.z,a,i),n=s.radius>.025?2:1,o=(1.65+P*1.75+R*2.15)*(1-s.chocMelt*.35);r.depositChocolate(e.u,e.v,t*o,n)}let c=s.velocity.length();c>.008&&(Ge.copy(V).normalize(),We.copy(s.velocity).divideScalar(-c),We.addScaledVector(Ge,-We.dot(Ge)),We.lengthSq()>1e-5&&(We.normalize(),Ue.crossVectors(We,Ge).normalize(),Ke.makeBasis(Ue,We,Ge),qe.setFromRotationMatrix(Ke),s.mesh.quaternion.slerp(qe,1-Math.exp(-l*7.5))))}else{Se.crossVectors(V,s.velocity).divideScalar(Math.max(.04,p));let e=1-Math.exp(-l*6.5);s.angVel.lerp(Se.multiplyScalar(f.isFlat?.18:.42),e),f.isFlat&&(we.set(0,0,1).applyQuaternion(s.mesh.quaternion),we.dot(V)<0&&we.negate(),Ee.crossVectors(we,V),s.angVel.addScaledVector(Ee,5.5*l));let t=s.angVel.length();t>1e-4&&(ye.copy(s.angVel).divideScalar(t),be.setFromAxisAngle(ye,t*l),s.mesh.quaternion.premultiply(be),s.mesh.quaternion.normalize())}s.wetContact+=(1-s.wetContact)*Math.min(1,l*12);continue}s.flowRiding=!1,s.flowTime=0,s.detachTime=0,s.velocity.x*=.28,s.velocity.z*=.28,s.velocity.y=Math.min(s.velocity.y,-.06)}let m=.28+.72*Y(0,.12,s.detachTime);s.velocity.y-=f.gravity*m*l;let h=s.velocity.lengthSq();if(h>1e-6){let e=Math.sqrt(h);if(f.flatAero>.01){we.set(0,0,1).applyQuaternion(s.mesh.quaternion);let e=s.velocity.dot(we);Te.copy(s.velocity).addScaledVector(we,-e);let t=-e*(1.25+Math.abs(e)*.55)*f.flatAero;s.velocity.addScaledVector(we,t*l),s.velocity.addScaledVector(Te,-f.airDragLin*l),Ee.crossVectors(we,Te);let n=J(e*2.1*f.flatAero,-5.5,5.5);s.angVel.addScaledVector(Ee,n*l)}else{let t=Math.exp(-l*(f.airDragLin+f.airDragQuad*e));s.velocity.multiplyScalar(t),f.magnus>0&&s.angVel.lengthSq()>.04&&(De.crossVectors(s.angVel,s.velocity),s.velocity.addScaledVector(De,f.magnus*l))}}s.mesh.position.addScaledVector(s.velocity,l);let g=!1;if(!c){let t=s.mesh.position.x,n=s.mesh.position.y,r=s.mesh.position.z;if(n>a-p-.14&&n<i+p+.14&&Math.abs(t)<u+p&&Math.abs(r)<d+p){let i=af(t,n,r,e),a=0;if(s.cavityDepth>1e-4){let e=s.mesh.position.distanceToSquared(s.detachOrigin),t=Math.max(.08,s.radius*1.05);a=s.cavityDepth*Math.exp(-e/(t*t)),a<.002&&(s.cavityDepth=0,a=0)}let o=-(i+p-a),c=.058*f.adhesion;if(o<c){je(t,n,r,e,V);let i=s.velocity.dot(V);xe.copy(s.velocity).addScaledVector(V,-i);let a=xe.length();if(o<0){g=!0;let e=-o,t=s.cavityDepth>.002?.32:.68;if(s.mesh.position.addScaledVector(V,Math.min(e*t,.06)),i<0){let e=-i,t=-(1+(e>.35?f.restitution:0))*i;if(s.velocity.addScaledVector(V,t),e>.45){let t=s.baseBend.x>=0?1:-1;s.bendVel+=J(e*.95,0,2.8)*f.flexGain*(f.isFlat?t:1)}}let n=Math.exp(-l*f.wetDrag*(.75+.5*J(e/Math.max(.02,p),0,1)));xe.multiplyScalar(n);let r=s.velocity.dot(V);if(s.velocity.copy(xe).addScaledVector(V,r),a>.015){Se.crossVectors(V,xe).divideScalar(Math.max(.055,p));let e=1-Math.exp(-l*12*f.rollGain);s.angVel.lerp(Se,e)}}let u=Y(-.18,.28,V.y+.14),d=1-Y(.65,1.55,a),m=1-Y(.18,.46,s.detachTime),h=u*d*m*(1-Y(0,c,Math.max(0,o)));if(h>.01&&i<.45){g=!0;let e=f.adhesion*3*h;s.velocity.addScaledVector(V,-e*l),s.velocity.addScaledVector(xe,-f.wetDrag*.28*h*l),f.isFlat&&s.detachTime<.3&&(we.set(0,0,1).applyQuaternion(s.mesh.quaternion),we.dot(V)<0&&we.negate(),Ee.crossVectors(we,V),s.angVel.addScaledVector(Ee,4.2*h*l))}}}}s.wetContact+=(+!!g-s.wetContact)*Math.min(1,l*14);{let e=s.mesh.position.x,t=s.mesh.position.y,n=s.mesh.position.z;if(t<X.stickTopY+p+.05&&t>X.stickBottomY-p&&Math.abs(e)<Me+p+.04&&Math.abs(n)<W+p+.04){let r=Fe(e,t,n,Ce),i=0;if(s.stickCavity>1e-4){let e=s.mesh.position.distanceToSquared(s.detachOrigin),t=Math.max(.07,s.radius*.9);i=s.stickCavity*Math.exp(-e/(t*t)),i<.002&&(s.stickCavity=0,i=0)}let a=p-i-r;if(a>0){let e=s.stickCavity>.002?.28:.82;s.mesh.position.addScaledVector(Ce,Math.min(a*e,.06));let t=s.velocity.dot(Ce);if(t<0){let e=-t,n=-(1+J(f.restitution+.14,.16,.54))*t;s.velocity.addScaledVector(Ce,n),xe.copy(s.velocity).addScaledVector(Ce,-s.velocity.dot(Ce));let r=Math.min(.22*n,xe.length());if(xe.lengthSq()>1e-6&&(xe.normalize(),s.velocity.addScaledVector(xe,-r),Se.crossVectors(Ce,xe),s.angVel.addScaledVector(Se,r/Math.max(.05,p)*.95)),e>.3){let t=s.baseBend.x>=0?1:-1;s.bendVel+=J(e*1.25,0,3.4)*f.flexGain*(f.isFlat?t:1)}}}}}for(let e=0;e<w.length;e++){if(e===o)continue;let t=w[e];if(t.detached||!t.mesh.visible||t.grabbed||t.exposure<.06&&!c)continue;let n=p+Ae(t);H.subVectors(s.mesh.position,t.mesh.position);let r=H.lengthSq();if(r>=n*n||r<1e-9||s.detachTime<.05&&s.detachOrigin.distanceToSquared(t.mesh.position)<n*n*1.05)continue;let i=Math.sqrt(r);V.copy(H).divideScalar(i);let a=n-i;s.mesh.position.addScaledVector(V,Math.min(a*.78,.06));let l=s.velocity.dot(V);if(l<0){let e=-l,n=-(1+.5*(f.restitution+ge[t.kind].restitution))*l;if(s.velocity.addScaledVector(V,n),xe.copy(s.velocity).addScaledVector(V,-s.velocity.dot(V)),xe.lengthSq()>1e-6){let e=xe.length(),t=Math.min(.28*n,e*.55);xe.divideScalar(e),s.velocity.addScaledVector(xe,-t),Se.crossVectors(V,xe),s.angVel.addScaledVector(Se,t/Math.max(.05,p)*1.1)}let r=J(s.mass/Math.max(.001,t.mass),.3,2.2),i=J(e*.14*r,0,.42);if(t.jostleVel.addScaledVector(V,-i),t.jostleVel.y-=i*.45,t.exposure>.65&&e>.55&&(t.knockAccum+=J((e-.45)*.022*r*t.exposure,0,.06)),e>.3){let t=s.baseBend.x>=0?1:-1;s.bendVel+=J(e*1.15,0,3.2)*f.flexGain*(f.isFlat?t:1)}}}let _=13.5;s.velocity.lengthSq()>_*_&&s.velocity.setLength(_),s.angVel.multiplyScalar(Math.exp(-l*f.angDrag)),s.angVel.lengthSq()>f.maxSpin*f.maxSpin&&s.angVel.setLength(f.maxSpin);let v=s.angVel.length();v>1e-4&&(ye.copy(s.angVel).divideScalar(v),be.setFromAxisAngle(ye,v*l),s.mesh.quaternion.premultiply(be),s.mesh.quaternion.normalize())}for(let e=0;e<w.length;e++){let t=w[e];if(!t.detached||!t.mesh.visible||t.grabbed)continue;let n=Ae(t),r=1/t.mass;for(let i=e+1;i<w.length;i++){let e=w[i];if(!e.detached||!e.mesh.visible||e.grabbed||t.flowRiding&&e.flowRiding)continue;let a=Ae(e),o=n+a;H.subVectors(e.mesh.position,t.mesh.position);let s=H.lengthSq();if(s>=o*o||s<1e-9)continue;let c=Math.sqrt(s);V.copy(H).divideScalar(c);let l=o-c,u=1/e.mass,d=r+u,f=Math.min(l*.72,.06)/d;t.mesh.position.addScaledVector(V,-f*r),e.mesh.position.addScaledVector(V,f*u),Oe.subVectors(e.velocity,t.velocity);let p=Oe.dot(V);if(p<0){let i=ge[t.kind],o=ge[e.kind],s=-(1+.5*(i.restitution+o.restitution))*p/d;t.velocity.addScaledVector(V,-s*r),e.velocity.addScaledVector(V,s*u),xe.copy(Oe).addScaledVector(V,-p);let c=xe.length();if(c>1e-4){xe.divideScalar(c);let i=Math.min(.24*s,c*.45/d);t.velocity.addScaledVector(xe,i*r),e.velocity.addScaledVector(xe,-i*u),Se.crossVectors(V,xe),t.angVel.addScaledVector(Se,i*r/Math.max(.05,n)),e.angVel.addScaledVector(Se,i*u/Math.max(.05,a))}let l=-p;if(l>.3){let n=t.baseBend.x>=0?1:-1,r=e.baseBend.x>=0?1:-1;t.bendVel+=J(l*.9,0,2.8)*i.flexGain*(i.isFlat?n:1),e.bendVel+=J(l*.9,0,2.8)*o.flexGain*(o.isFlat?r:1)}}}}}for(let n=0;n<w.length;n++){let o=w[n];if(!o.detached||!o.mesh.visible||o.grabbed)continue;let s=ge[o.kind],l=Math.abs(o.basePos.x)>.04?Math.sign(o.basePos.x):n%2==0?1:-1,u=o.baseBend.x>=0?1:-1,d=0;s.isFlat&&(we.set(0,0,1).applyQuaternion(o.mesh.quaternion),d=J(-o.velocity.dot(we)*.085,-.22,.22));let f=((s.isFlat?o.baseBend.x+u*.14+d+.05*Math.sin(o.detachTime*8.2+o.bendPhase):0)-o.bendAmt)*28-o.bendVel*5.2;if(o.bendVel+=f*t,o.bendAmt=J(o.bendAmt+o.bendVel*t,-.56,.58),o.bendUniform){let e=Math.sin(o.detachTime*7.4+o.bendPhase)*.075+d*.45;o.bendUniform.value.set(o.bendAmt,o.baseBend.y+e,o.baseBend.z-l*Math.abs(o.bendAmt)*.3)}else if(o.kind===`chocolate`){if(o.flowRiding){o.mesh.position.y<=a+.02&&(o.chocMelt=J(o.chocMelt+t*(.16+e.melt*.22),0,1),D&&o.mesh.material!==D&&(o.mesh.material=D));let n=o.chocMelt,r=1-Y(.32,1,n)*.58,i=1+Y(0,.78,n)*1.75,s=1-Y(.06,.88,n)*.34,c=1-Y(0,.72,n)*.54;o.mesh.scale.set(o.baseScale.x*s*r,o.baseScale.y*i*r,o.baseScale.z*c*r),n>=.985&&(o.mesh.visible=!1)}else{if(o.wetContact>.2&&!c&&o.detachTime<.85&&(o.chocMelt=J(o.chocMelt+t*.42,0,.52),D&&o.chocMelt>.1&&o.mesh.material!==D&&(o.mesh.material=D),r)){let e=Xe(o.mesh.position.x,o.mesh.position.y,o.mesh.position.z,a,i);r.depositChocolate(e.u,e.v,t*.95,2)}let e=o.chocMelt,n=J(o.bendAmt*.22,-.09,.09);o.mesh.scale.set(o.baseScale.x*(1+n*.55)*(1-e*.16),o.baseScale.y*(1-n)*(1+e*.48),o.baseScale.z*(1+n*.55)*(1-e*.2))}}else{let e=J(o.bendAmt*.22,-.09,.09);o.mesh.scale.set(o.baseScale.x*(1+e*.55),o.baseScale.y*(1-e),o.baseScale.z*(1+e*.55))}(o.mesh.position.y<-5.2||!o.flowRiding&&o.detachTime>5)&&(o.mesh.visible=!1)}he?.(e,t)}let Qe=[],$e=[];function et(e,t=1/0){Qe.length=0,$e.length=0;for(let e=0;e<w.length;e++)de(w[e])&&(w[e].mesh.updateWorldMatrix(!0,!1),Qe.push(w[e].mesh),$e.push(e));if(Qe.length===0)return-1;let n=e.intersectObjects(Qe,!1);for(let e=0;e<n.length;e++){let r=n[e];if(r.distance>t+.14)break;let i=r.object;for(let e=0;e<Qe.length;e++)if(Qe[e]===i)return $e[e]}if(t<1/0)return-1;let r=-1,i=1/0,a=e.ray;for(let e=0;e<$e.length;e++){let t=$e[e],n=w[t];if(!n.detached)continue;let o=a.distanceSqToPoint(n.mesh.position),s=n.radius*1.18;if(o<=s*s){a.closestPointToPoint(n.mesh.position,se);let e=a.origin.distanceToSquared(se);e<i&&(i=e,r=t)}}return r}function tt(e){e!==M&&(M=e>=0&&e<w.length&&de(w[e])?e:-1,P=0)}function nt(e,t,n){if(e<0||e>=w.length)return!1;let r=w[e];return de(r)?(fe(),N=e,r.grabbed=!0,r.flowRiding=!1,r.velocity.set(0,0,0),r.angVel.set(0,0,0),ue=0,n.getWorldDirection(I),F.setFromNormalAndCoplanarPoint(I,r.mesh.position),L.copy(r.mesh.position),ne.copy(r.mesh.position),oe.copy(r.mesh.quaternion),z.set(0,0,0),t.ray.intersectPlane(F,te)?(R.copy(r.mesh.position).sub(te),R.lengthSq()>r.radius*r.radius*.72&&R.setLength(r.radius*.85),ee.copy(te).add(R)):(R.set(0,0,0),ee.copy(r.mesh.position)),le=r.detached&&r.mesh.position.z<.28,ce=+!le,r.detached&&(r.detachTime=0,r.thawUniform&&(r.thawUniform.value=1)),!0):!1}function rt(e,t){if(N<0||N>=w.length)return;let n=w[N];if(e.ray.intersectPlane(F,te)&&(ee.copy(te).add(R),!n.detached)){let e=.048-Y(j,.9,n.exposure)*.036;if(ee.distanceTo(L)>=e){n.detached=!0,n.detachTime=0,n.cavityDepth=0,n.stickCavity=0,oe.copy(n.mesh.quaternion);let{iceGone:e}=Md(t.melt),r=Ae(n),i=e?-1:af(n.mesh.position.x,n.mesh.position.y,n.mesh.position.z,t);le=!e&&(i>-r||n.mesh.position.z<.3),ce=+!le;let a=n.baseBend.x>=0?1:-1;n.bendVel+=n.kind===`strawberry`?a*2.4:1.4,n.thawUniform&&(n.thawUniform.value=1)}}}function it(){if(N<0||N>=w.length)return;let e=w[N];if(e.grabbed=!1,e.detached){let t=6.2;z.lengthSq()>t*t&&z.setLength(t),e.velocity.copy(z),e.velocity.lengthSq()<.08&&(e.velocity.y=Math.min(e.velocity.y,-.22)),e.angVel.set(J(e.velocity.y*.45,-2,2),J(e.velocity.x*.35,-1.8,1.8),J(-e.velocity.x*.62,-2.4,2.4)),e.detachTime=0,e.cavityDepth=0,e.stickCavity=0;let n=e.baseBend.x>=0?1:-1;e.bendVel+=J(e.velocity.length()*.55,.3,2.4)*(e.kind===`strawberry`?n:.7)}N=-1,z.set(0,0,0),le=!1,ce=0,ue=0}function at(e,t){if(N<0||N>=w.length||e<=0)return;let n=w[N];if(!n.grabbed||!n.mesh.visible){fe();return}let r=Math.min(.05,e);if(ue+=r,!n.detached){let{slideY:e}=Md(t.melt);Fd(t,Re),He(n,U(n)?Ve(n,Re,t,e):Be(n,t,e),e),L.copy(n.mesh.position),re.copy(ee).sub(L);let r=re.length(),i=Math.min(.036,r*.58);if(r>1e-4&&n.mesh.position.addScaledVector(re,i/r),ae.set(J(-re.y*2.2,-.18,.18),J(re.x*1.8,-.16,.16),J(-re.x*2.4,-.22,.22)),ie.setFromEuler(ae),n.mesh.quaternion.multiply(ie),n.bendUniform){let e=J(r*3.8,0,.16),t=n.baseBend.x>=0?1:-1;n.bendUniform.value.set(n.bendAmt+t*e,n.baseBend.y+J(re.y*2.2,-.14,.14),n.baseBend.z+J(re.x*2.6,-.18,.18))}return}n.detachTime=0,le&&ce<1&&(ce=Math.min(1,ce+r*7.5));let i=le?Y(0,1,ce)*.24:0;B.copy(ee).addScaledVector(I,-i),ne.copy(n.mesh.position);let a=1-Math.exp(-r*28);n.mesh.position.lerp(B,a);let o=(n.mesh.position.x-ne.x)/r,s=(n.mesh.position.y-ne.y)/r,c=(n.mesh.position.z-ne.z)/r,l=1-Math.exp(-r*18);z.x+=(o-z.x)*l,z.y+=(s-z.y)*l,z.z+=(c-z.z)*l;let u=J(-z.x*.14,-.42,.42),d=J(z.y*.12,-.34,.34),f=J(z.x*.09,-.28,.28);ae.set(d,f,u),ie.setFromEuler(ae),n.mesh.quaternion.copy(oe).premultiply(ie);let p=n.baseBend.x>=0?1:-1,m=J(Math.hypot(z.x,z.y)*.085,0,.24),h=((n.kind===`strawberry`?n.baseBend.x+p*(.14+m)+.03*Math.sin(ue*5.2+n.bendPhase):J(m*.45,0,.12))-n.bendAmt)*32-n.bendVel*5.8;if(n.bendVel+=h*r,n.bendAmt=J(n.bendAmt+n.bendVel*r,-.54,.56),n.bendUniform){let e=J(-z.x*.09,-.24,.24),t=J(z.y*.08,-.2,.2);n.bendUniform.value.set(n.bendAmt,n.baseBend.y+t,n.baseBend.z+e)}else{let e=J(n.bendAmt*.24,-.06,.06);n.mesh.scale.set(n.baseScale.x*(1+e*.5),n.baseScale.y*(1-e),n.baseScale.z*(1+e*.5))}}let ot={hoveredIndex:-1,grabbedIndex:-1,grabbedFreed:!1};function st(){return ot.hoveredIndex=M,ot.grabbedIndex=N,ot.grabbedFreed=N>=0&&w[N].detached,ot}function ct(){for(let e=0;e<w.length;e++){let t=w[e];if(t.detached&&!t.flowRiding&&t.mesh.visible&&(t.grabbed||t.mesh.position.y>-1.95&&t.detachTime<3.6))return!0}return!1}function lt(e){let t=ep(e);_.uStainColor.value.set(t.stainColor[0],t.stainColor[1],t.stainColor[2])}function ut(){fe();for(let e of i)e.dispose()}return{group:n,surfaceGroup:r,stickMesh:S,stickUniforms:_,fruits:w,setRecipeColors:lt,hasFallingFruitInView:ct,pickGrabbableFruit:et,setHoveredFruit:tt,beginGrab:nt,moveGrab:rt,endGrab:it,updateGrab:at,getGrabState:st,reset:pe,update:Ze,dispose:ut}}function Cp(e=1){let t=new En;t.name=`topping-debug-stage`,t.visible=!1;let n=[],r=[],i=zf(e),a=If(e),o=If(e+1),s=Lf(e),c=Lf(e+1),l=Bf(e),u=Vf(e),d=Hf(e,`dark`),f=Hf(e,`butter`),p=pp(i,1).material,m=sp(a).material,h=sp(o).material,g=cp(s);g.uThaw.value=1;let _=cp(c);_.uThaw.value=1;let v=mp(l),y=gp(u),b=bp(d),x=bp(f);n.push(p,m,h,g.material,_.material,v,y,b,x);function S(i,a,o,s,c=!1){let l,u;switch(i){case`raspberry`:l=lp(e*157+s,a),u=p;break;case`strawberry`:l=ip(e*131+s,.17,a),u=a%2==0?m:h;break;case`blueberry`:l=ap(e*149+s,a),u=a%2==0?g.material:_.material;break;case`chocolate`:l=up(e*163+s),u=v;break;case`shaved-lemon`:l=dp(e*173+s),u=y;break;case`kaksmulor`:l=fp(e*179+s,a<2),u=a%2==1?x:b;break;case`tajin`:l=_p(e*313+s),u=vp(!1),u.color.set(`#c83c0c`),n.push(u)}n.push(l);let d=new $r(l,u),f=new cn(o[0],o[1],o[2]);d.rotation.copy(f),d.visible=!1,t.add(d);let S={kind:i,variant:a,mesh:d,baseRot:f,spinPhase:s*.37,isAirHero:c};return r.push(S),S}let C=S(`raspberry`,0,[.16,.35,-.1],11,!0),w=S(`raspberry`,2,[.12,-.45,.18],23),T=S(`raspberry`,3,[.24,.52,-.22],37),E=S(`raspberry`,4,[.35,-.25,.32],51),D=S(`raspberry`,5,[.18,.42,.1],67),O=S(`strawberry`,0,[.14,-.22,-.18],19),k=S(`strawberry`,1,[-.16,.28,.22],31),A=S(`strawberry`,2,[.22,-.35,-.28],43),j=S(`strawberry`,3,[.38,.44,.18],59),M=S(`blueberry`,0,[.42,.28,-.18],13),N=S(`blueberry`,1,[.58,-.42,.25],29),P=S(`blueberry`,2,[.28,.65,-.35],47),F=S(`chocolate`,0,[.32,.48,-.22],17),I=S(`chocolate`,1,[-.45,-.32,.38],41),L=S(`shaved-lemon`,0,[.24,.42,-.26],21),R=S(`shaved-lemon`,1,[-.32,-.58,.34],53),ee=S(`kaksmulor`,0,[.28,-.36,.18],27),te=S(`kaksmulor`,1,[-.24,.52,-.28],61),ne=S(`kaksmulor`,2,[.46,.18,.4],73);function z(e,t,n,r,i){e.mesh.visible=!0,e.mesh.position.set(t,n,r),e.mesh.scale.setScalar(i)}let re=0;function B(e,n,i){for(let e of r)e.mesh.visible=!1;e===`off`||e===`inside`?i?(t.visible=!0,z(C,1.06,.22,.08,.3),z(w,1.06,-.36,.06,.22),z(D,1.06,-.76,.08,.12)):t.visible=!1:(t.visible=!0,e===`both`?n===`all`?(z(C,1.06,.44,.08,.3),z(w,1.08,-.08,.06,.22),z(D,1.46,.12,.08,.12),z(F,1.04,-.56,.04,.2),z(ee,1.46,-.44,.04,.18),z(O,-1.06,.44,.06,.28),z(A,-1.46,.08,.06,.2),z(M,-1.04,-.08,.06,.18),z(P,-1.44,-.36,.06,.17),z(L,-1.04,-.56,.06,.22)):n===`raspberry`?(z(C,1.04,.48,.08,.33),z(w,1.04,-.04,.06,.22),z(T,-1.06,.38,.06,.24),z(E,-1.06,-.14,.06,.2),z(D,-1.04,-.56,.08,.14)):n===`strawberry`?(z(O,1.08,.34,.06,.32),z(k,1.08,-.28,.06,.26),z(A,-1.08,.28,.06,.25),z(j,-1.06,-.3,.06,.2)):n===`blueberry`?(z(M,1.06,.3,.06,.24),z(N,1.06,-.28,.06,.22),z(P,-1.06,.04,.06,.24)):n===`chocolate`?(z(F,1.06,.22,.06,.26),z(I,-1.06,-.1,.06,.24)):n===`shaved-lemon`?(z(L,1.06,.22,.06,.28),z(R,-1.06,-.1,.06,.26)):n===`kaksmulor`&&(z(ee,1.06,.28,.06,.24),z(te,-1.06,.18,.06,.24),z(ne,1.06,-.3,.06,.18)):n===`all`?(z(C,-1.2,.4,.04,.31),z(w,-.54,.42,.04,.25),z(T,.04,.42,.04,.22),z(E,.5,.46,.04,.17),z(D,.5,.18,.06,.12),z(O,1.02,.38,.02,.29),z(A,-1.32,-.32,.04,.22),z(M,-.9,-.32,.04,.19),z(P,-.5,-.32,.04,.18),z(F,-.1,-.32,.04,.19),z(L,.26,-.32,.04,.2),z(ee,.6,-.32,.04,.18)):n===`raspberry`?(z(C,-.26,.04,.06,.48),z(w,.74,.42,.04,.28),z(T,.8,-.08,.04,.24),z(E,.64,-.54,.04,.21),z(D,.14,-.56,.06,.16)):n===`strawberry`?(z(O,-.56,.14,.04,.4),z(k,.34,.28,.04,.32),z(A,.36,-.32,.04,.28),z(j,-.52,-.44,.06,.22)):n===`blueberry`?(z(M,-.62,.04,.04,.32),z(N,.04,.06,.04,.3),z(P,.68,.02,.04,.3)):n===`chocolate`?(z(F,-.44,.04,.04,.34),z(I,.46,.02,.04,.32)):n===`shaved-lemon`?(z(L,-.44,.04,.04,.36),z(R,.46,.02,.04,.34)):n===`kaksmulor`&&(z(ee,-.58,.04,.04,.3),z(te,.08,.06,.04,.3),z(ne,.66,0,.04,.24)))}function ie(e,n){if(t.visible){n&&e>0&&(re+=e);for(let e of r)e.mesh.visible&&(n?e.mesh.rotation.set(e.baseRot.x+Math.sin(re*.45+e.spinPhase)*.14,e.baseRot.y+re*.55,e.baseRot.z):e.mesh.rotation.copy(e.baseRot))}}function ae(){for(let e of n)e.dispose()}return{group:t,setLayout:B,update:ie,dispose:ae}}function wp(e,t=1){let n=new En,r=[],i=(e,t,i,a,o)=>{r.push(e);let s=new $r(e,t);s.position.set(i[0],i[1],i[2]),s.rotation.set(a[0],a[1],a[2]),s.scale.setScalar(o),n.add(s)};switch(e){case`strawberry`:{let e=sp(If(t)).material;r.push(e),i(ip(t*131+19,.19,0),e,[0,-.02,0],[.24,-.34,-.22],.68);break}case`blueberry`:{let e=cp(Lf(t));e.uThaw.value=0;let n=cp(Lf(t+1));n.uThaw.value=0,r.push(e.material,n.material),i(ap(t*149+13,0),e.material,[-.14,.05,.08],[.46,.34,-.18],.44),i(ap(t*149+29,0),n.material,[.24,-.14,-.04],[.62,-.45,.24],.34);break}case`raspberry`:{let e=pp(zf(t),1).material;r.push(e),i(lp(t*157+11,0),e,[0,-.02,0],[.26,.42,-.14],.72);break}case`shaved-lemon`:{let e=gp(Vf(t));r.push(e),i(dp(t*173+21),e,[-.08,.08,.06],[.42,.34,-.38],.74),i(dp(t*173+53),e,[.16,-.14,-.02],[-.36,-.44,.52],.64),i(dp(t*173+89),e,[-.14,-.18,.12],[.22,.68,.26],.48);break}case`chocolate`:{let e=mp(Bf(t));r.push(e),i(up(t*163+17),e,[-.18,.14,.06],[.42,.36,-.18],.34),i(up(t*163+41),e,[.22,-.04,-.02],[-.38,-.44,.32],.3),i(up(t*163+73),e,[-.04,-.26,.12],[.55,-.22,.44],.24);break}case`kaksmulor`:{let e=bp(Hf(t,`dark`)),n=bp(Hf(t,`butter`));r.push(e,n),i(fp(t*179+27,!0),e,[-.16,.08,.05],[.32,-.38,.22],.44),i(fp(t*179+61,!0),n,[.2,-.1,.02],[-.26,.48,-.24],.38),i(fp(t*179+73,!1),e,[.04,-.28,.14],[.46,.18,.4],.24);break}case`tajin`:{let e=_p(t*313+17),i=vp(!1);i.roughness=.72;let a=new di(e,i,340);r.push(e,i,a);let o=Vu(t*521+89),s=new Nn,c=new K,l=new K,u=new Dt,d=new cn,f=new Zt;for(let e=0;e<340;e++){let t=e<255,n=t?o()**.58*.44:.38+o()**.85*.24,r=o()*Math.PI*2,i=Math.acos(2*o()-1),p=Math.sin(i)*Math.cos(r)*n*1.15,m=Math.cos(i)*n*.86,h=Math.sin(i)*Math.sin(r)*n*.65;yp(o,s,c,t?5.2:3.8),a.setColorAt(e,s),l.set(p,m,h),d.set(o()*Math.PI*2,o()*Math.PI*2,o()*Math.PI*2),u.setFromEuler(d),f.compose(l,u,c),a.setMatrixAt(e,f)}a.instanceColor&&(a.instanceColor.needsUpdate=!0),a.instanceMatrix.needsUpdate=!0,n.add(a);break}}return{object:n,dispose(){for(let e of r)e.dispose()}}}function Tp(e,t){return new vo({side:t,depthTest:!0,depthWrite:!0,uniforms:{uTag:{value:e}},vertexShader:`
      varying float vCamDepth;
      void main() {
        vec4 localPos = vec4(position, 1.0);
        #ifdef USE_INSTANCING
          localPos = instanceMatrix * localPos;
        #endif
        vec4 mvPos = viewMatrix * modelMatrix * localPos;
        // Signed depth relative to world origin (centered at 0 -> ~32-64x finer fp16 precision, zero contour banding!)
        vCamDepth = viewMatrix[3].z - mvPos.z;
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform float uTag;
      varying float vCamDepth;
      void main() {
        gl_FragColor = vec4(vCamDepth, uTag, 0.0, 1.0);
      }
    `})}function Ep(e,t=!1){let n=ep(e),r={uBgTex:{value:null},uBgBlur1:{value:null},uBgBlur2:{value:null},uBgBlur3:{value:null},uBubblesTex:{value:null},uFilmTex:{value:null},uRimeTex:{value:null},uChocTex:{value:null},uInteriorZ:{value:null},uBackIceZ:{value:null},uNoise3D:{value:td()},uResolution:{value:new G(1280,720)},uTime:{value:0},uMelt:{value:ud},uSlideY:{value:0},uFrost:{value:.58},uSeedOffset:{value:0},uOpacity:{value:n.opacity},uIsDual:{value:+!!n.isDual},uKiwiA:{value:n.kiwiMaskA},uKiwiB:{value:n.kiwiMaskB},uTajinCoat:{value:+!!e.toppings.includes(`tajin`)},uHasChoc:{value:+!!e.toppings.includes(`chocolate`)},uSigmaA:{value:new K(...n.sigmaA)},uCoreA:{value:new K(...n.coreA)},uMidA:{value:new K(...n.midA)},uDeepA:{value:new K(...n.deepA)},uCreamAlbA:{value:new K(...n.creamAlbedoA)},uCreamSssA:{value:new K(...n.creamSssA)},uCreamDeepA:{value:new K(...n.creamDeepA)},uSigmaB:{value:new K(...n.sigmaB)},uCoreB:{value:new K(...n.coreB)},uMidB:{value:new K(...n.midB)},uDeepB:{value:new K(...n.deepB)},uCreamAlbB:{value:new K(...n.creamAlbedoB)},uCreamSssB:{value:new K(...n.creamSssB)},uCreamDeepB:{value:new K(...n.creamDeepB)},uStainCol:{value:new K(...n.stainColor)}};return{material:new vo({glslVersion:Re,defines:t?{MOBILE_FAST:1}:{},side:0,transparent:!1,depthTest:!0,depthWrite:!0,uniforms:r,vertexShader:`
      in float aHang;
      in vec3 aMatPos;
      out vec3 vWorldPos;
      out vec3 vMatPos;
      out vec3 vWorldNormal;
      out vec2 vUv;
      out float vHang;
      out float vCamDepth;

      void main() {
        vUv = uv;
        vHang = aHang;
        vMatPos = aMatPos;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vec4 mvPos = viewMatrix * wp;
        vWorldPos = wp.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        vCamDepth = viewMatrix[3].z - mvPos.z;
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      precision highp float;
      precision highp sampler3D;

      uniform sampler2D uBgTex;
      uniform sampler2D uBgBlur1;
      uniform sampler2D uBgBlur2;
      uniform sampler2D uBgBlur3;
      uniform sampler2D uBubblesTex;
      uniform sampler2D uFilmTex;
      uniform sampler2D uRimeTex;
      uniform sampler2D uChocTex;
      uniform sampler2D uInteriorZ;
      uniform sampler2D uBackIceZ;
      uniform sampler3D uNoise3D;
      uniform vec2 uResolution;
      uniform float uTime;
      uniform float uMelt;
      uniform float uSlideY;
      uniform float uFrost;
      uniform float uSeedOffset;
      uniform float uOpacity;
      uniform float uIsDual;
      uniform float uKiwiA;
      uniform float uKiwiB;
      uniform float uTajinCoat;
      uniform float uHasChoc;
      uniform vec3 uSigmaA;
      uniform vec3 uCoreA;
      uniform vec3 uMidA;
      uniform vec3 uDeepA;
      uniform vec3 uCreamAlbA;
      uniform vec3 uCreamSssA;
      uniform vec3 uCreamDeepA;
      uniform vec3 uSigmaB;
      uniform vec3 uCoreB;
      uniform vec3 uMidB;
      uniform vec3 uDeepB;
      uniform vec3 uCreamAlbB;
      uniform vec3 uCreamSssB;
      uniform vec3 uCreamDeepB;
      uniform vec3 uStainCol;

      in vec3 vWorldPos;
      in vec3 vMatPos;
      in vec3 vWorldNormal;
      in vec2 vUv;
      in float vHang;
      in float vCamDepth;

      out vec4 fragColor;

      // Single-cycle hardware-trilinear 3D texture lookups replacing 15x 4-octave FBM & 54-iter Voronoi loops!
      // Channels: R = 2-oct FBM (period 6), G = independent 2-oct FBM (period 6),
      //           B = 3D Voronoi cell height (period 8), A = fine 2-oct detail noise (period 12)
      const float INV_P6 = 1.0 / 6.0;
      const float INV_P8 = 1.0 / 8.0;
      const float INV_P12 = 1.0 / 12.0;

      // Strict WebGL2/Metal/Adreno portable math helpers (no pow(negative,2.0), no inverted smoothstep, no zero normalize)
      float sq(float x) { return x * x; }
      float revStep(float hi, float lo, float x) { return 1.0 - smoothstep(lo, hi, x); }
      vec3 safeNorm(vec3 v) { return v * inversesqrt(max(dot(v, v), 1e-8)); }

      float fbm3Tex(vec3 p) {
        vec4 s = texture(uNoise3D, p * INV_P6);
        return s.r * 0.72 + s.a * 0.28;
      }

      float vnoiseTex(vec3 p) {
        return texture(uNoise3D, p * INV_P12).a;
      }

      // Fast deterministic 3D cell hash -> [0, 1]^3 for razor-sharp condensed-milk holes & micro-shards (zero loops!)
      vec3 hash33(vec3 p) {
        p = fract(p * vec3(0.1031, 0.1030, 0.0973));
        p += dot(p, p.yxz + 33.33);
        return fract((p.xxy + p.yxx) * p.zyx);
      }

      // Single-cell jittered 3D frozen air-pocket crater (organic chipped edges, directional cavity normal, NO cartoon white ring!)
      vec2 evalAirPocketCell(vec3 p, float invScale, float probBoost, float minR, float maxR, out vec3 outPitDir) {
        vec3 cell = floor(p);
        vec3 f = fract(p);
        vec3 h1 = hash33(cell);
        outPitDir = vec3(0.0);

        // Evaluate organic cluster density at the constant cell center so holes never half-clip across boundaries!
        vec3 cellWorld = (cell + 0.5) * invScale;
        float clusterN = texture(uNoise3D, (cellWorld * vec3(2.8, 2.4, 3.0) + vec3(uSeedOffset * 0.7, 1.3, -0.9)) * INV_P6).g;
        float fluteBias = exp(-sq((abs(cellWorld.x) - ${X.fluteX.toFixed(4)}) / 0.10));
        float cellProb = clamp(smoothstep(0.26, 0.74, clusterN) * 0.60 + fluteBias * 0.28, 0.06, 0.88) * probBoost;
        if (h1.x > cellProb) return vec2(0.0);

        vec3 h2 = hash33(cell + 19.37);
        vec3 ctr = vec3(0.28) + h2 * 0.44;
        float rad = mix(minR, maxR, h1.y * h1.y);
        vec3 d = f - ctr;
        // Organic irregular chipped-ice cavity silhouette (gentle Z-stretch yields realistic varied surface cross-sections!)
        float chipWarp = (texture(uNoise3D, (p * 0.55 + vec3(h1.z * 3.1)) * INV_P12).a - 0.5) * 0.30;
        vec3 stretched = d * vec3(1.0 + (h1.z - 0.5) * 0.40, 1.0 + (h2.y - 0.5) * 0.36, 0.68);
        float dist = length(stretched) * (1.0 + chipWarp);
        if (dist > rad * 1.32) return vec2(0.0);

        float u = dist / max(rad, 1e-4);
        // Smooth concave bowl interior -> crisp micro-cavity shadow & wall slope
        float pit = revStep(1.0, 0.32, u);
        // Soft outer shoulder slope for directional key-light catch (NOT a uniform white halo!)
        float wallSlope = smoothstep(0.28, 0.88, u) * revStep(1.28, 0.92, u);
        outPitDir = d * inversesqrt(max(dot(d, d), 1e-6));
        return vec2(pit, wallSlope);
      }

      // Single-cell jittered 3D angular ice/sugar micro-shard (crisp flaky crystal splinters in organic frost drifts!)
      vec2 evalMicroShardCell(vec3 p, float invScale, float probBoost, float minSize, float maxSize) {
        vec3 cell = floor(p);
        vec3 f = fract(p);
        vec3 h1 = hash33(cell + 7.13);

        // Organic drifting frost-shard clouds across the whole paleta face (patches of dense crystal flecks + clean zones!)
        vec3 cellWorld = (cell + 0.5) * invScale;
        vec3 driftW = cellWorld * vec3(2.4, 1.9, 2.4) + vec3(-2.1 + uSeedOffset * 0.6, 0.9, 3.7);
        vec4 dSamp = texture(uNoise3D, driftW * INV_P6);
        float driftN = dSamp.r * 0.62 + dSamp.g * 0.38;
        float cellProb = clamp(pow(smoothstep(0.20, 0.72, driftN), 1.25) * 0.92 + 0.08, 0.08, 0.96) * probBoost;
        if (h1.x > cellProb) return vec2(0.0);

        vec3 h2 = hash33(cell + 41.91);
        vec3 ctr = vec3(0.27) + h2 * 0.46;
        vec3 d = f - ctr;

        float ang = h1.y * 6.2831853;
        float ca = cos(ang);
        float sa = sin(ang);
        vec3 dr = vec3(d.x * ca - d.y * sa, d.x * sa + d.y * ca, d.z);
        float baseS = mix(minSize, maxSize, h1.z);
        // Irregular angular ice-crystal flake / splinter proportions (generous Z depth so shards populate naturally on curved faces!)
        float elong = mix(1.15, 2.15, h2.x);
        vec3 q = abs(dr) / vec3(baseS * elong, baseS, min(0.24, baseS * 2.4));
        float facetD = (q.x + q.y + q.z) * 0.66 + max(q.x, max(q.y, q.z)) * 0.40;
        float mask = revStep(1.04, 0.52, facetD);
        // Varied translucency per shard: some faintly frosted in cream, some bright crisp white crystals on top!
        float intensity = mix(0.32, 1.12, h2.z * h2.z * 0.55 + h2.y * 0.45);
        return vec2(mask, intensity);
      }

      // Single-cell jittered 3D organic teardrop/oval kiwi seed (embedded automatically inside Kiwi green zones!)
      float evalKiwiSeedCell(vec3 p, float prob, float sizeScale, float softEdge) {
        vec3 cell = floor(p);
        vec3 f = fract(p);
        vec3 h1 = hash33(cell + 13.41);
        if (h1.x > prob) return 0.0;

        vec3 h2 = hash33(cell + 57.83);
        vec3 ctr = vec3(0.24) + h2 * 0.52;
        vec3 d = f - ctr;

        // Random 3D seed axis orientation so suspended kiwi seeds tumble naturally in the frozen puree
        float angXY = h1.y * 6.2831853;
        float ca = cos(angXY);
        float sa = sin(angXY);
        vec3 dr = vec3(d.x * ca - d.y * sa, d.x * sa + d.y * ca, d.z);

        float rBase = mix(0.085, 0.135, h1.z) * sizeScale;
        // Subtle teardrop pinch toward one end of the oval kiwi seed
        float pinch = 1.0 + clamp(dr.x / max(rBase * 2.2, 0.01), -0.8, 0.8) * 0.22;
        vec3 q = dr / vec3(rBase * 1.75, rBase * pinch, rBase * 1.35);
        float dist = length(q);
        return revStep(1.0 + softEdge, max(0.08, 1.0 - softEdge * 0.85), dist);
      }

      // Tactile thawing ice micro-relief + spatially varied frozen crystal roughness + baked 3D Voronoi slush beads!
      // Uses only 7 hardware texture3D fetches instead of 128 hashes + 54 nested Voronoi loop iterations (~12x faster!)
      vec3 perturbNormal(
        vec3 N,
        vec3 p,
        float glazeCover,
        float localFreezeRough,
        float sweatMask,
        float postThirdTex,
        float latePorous,
        out float microGrain,
        out float slushBump,
        out float slushCavity,
        out float crystalRidge
      ) {
        vec3 sp = (p * vec3(9.5, 4.5, 9.5) + vec3(uSeedOffset, uTime * 0.04, 0.0)) * INV_P6;
        float eW = 0.008;
        float h0 = texture(uNoise3D, sp).r;
        float hx = texture(uNoise3D, sp + vec3(eW, 0.0, 0.0)).r;
        float hy = texture(uNoise3D, sp + vec3(0.0, eW, 0.0)).r;
        #ifdef MOBILE_FAST
        vec3 wetGrad = vec3(hx - h0, hy - h0, 0.0) / 0.048;
        #else
        float hz = texture(uNoise3D, sp + vec3(0.0, 0.0, eW)).r;
        vec3 wetGrad = vec3(hx - h0, hy - h0, hz - h0) / 0.048;
        #endif

        // Clean multi-scale wet porous ice-pebble relief emerging smoothly after 1/3 melt,
        // then sharpening into a crisp, honeycombed crystalline porous lattice once <50% ice remains!
        float earlySweat = (0.24 + 0.30 * smoothstep(0.18, 0.38, uMelt)) * sweatMask * (1.0 - glazeCover * 0.85);
        float deepSlush = postThirdTex * (0.95 - glazeCover * (0.16 - 0.10 * latePorous)) + latePorous * 0.42;
        float slushAmt = clamp(earlySweat + deepSlush, 0.0, 1.45);

        // Screen-space pixel footprint in material space: band-limit sub-pixel frequencies below Nyquist
        // so melting/zooming never causes micro-pebbles or specular glints to strobe or flicker!
        float matPx = max(length(dFdx(p)), length(dFdy(p)));
        float nyqCoarse = 1.0 - smoothstep(0.18, 0.42, matPx * 26.0);
        float nyqMed = 1.0 - smoothstep(0.15, 0.36, matPx * 44.0);

        // Subtle organic eroded melt dimples (~8mm scale) — gentle undulation without big white blotches
        vec3 coarsePert = vec3(0.0);
        float coarseDimple = 0.5;
        if (postThirdTex > 0.005 && nyqCoarse > 0.01) {
          vec3 cp = (p * 26.0 + vec3(uSeedOffset * 1.9, -2.4, 1.3)) * INV_P6;
          vec4 cd0 = texture(uNoise3D, cp);
          coarseDimple = mix(0.5, cd0.b * 0.65 + cd0.g * 0.35, nyqCoarse);
          #ifndef MOBILE_FAST
          float eD = 0.020;
          float cdX = texture(uNoise3D, cp + vec3(eD, 0.0, 0.0)).b;
          float cdY = texture(uNoise3D, cp + vec3(0.0, eD, 0.0)).b;
          float cdZ = texture(uNoise3D, cp + vec3(0.0, 0.0, eD)).b;
          coarsePert = vec3(cd0.b - cdX, cd0.b - cdY, cd0.b - cdZ) * (2.4 * nyqCoarse);
          #endif
        }

        // Primary porous icy-granita pebbles (~3mm scale — crisp tactile bumps & recessed wet pores!)
        vec3 medPert = vec3(0.0);
        float medCell = 0.5;
        if (postThirdTex > 0.005 && nyqMed > 0.01) {
          vec3 mp = (p * 44.0 + vec3(uSeedOffset * 2.7, 4.1, -1.9)) * INV_P8;
          float eM = 0.024;
          vec4 md0 = texture(uNoise3D, mp);
          float mdX = texture(uNoise3D, mp + vec3(eM, 0.0, 0.0)).b;
          float mdY = texture(uNoise3D, mp + vec3(0.0, eM, 0.0)).b;
          #ifdef MOBILE_FAST
          medPert = vec3(md0.b - mdX, md0.b - mdY, 0.0) * ((3.4 + latePorous * 1.35) * nyqMed);
          #else
          float mdZ = texture(uNoise3D, mp + vec3(0.0, 0.0, eM)).b;
          medPert = vec3(md0.b - mdX, md0.b - mdY, md0.b - mdZ) * ((3.2 + latePorous * 1.25) * nyqMed);
          #endif
          medCell = mix(0.5, md0.b, nyqMed);
        }

        // Fine wet micro-pebbles (compiled out on mobile where sub-pixel Nyquist attenuation is already ~0!)
        vec3 cellPert = vec3(0.0);
        float cellVal = 0.5;
        vec3 microFacetPert = vec3(0.0);
        float cfVal = 0.5;
        #ifndef MOBILE_FAST
        float nyqCell = 1.0 - smoothstep(0.13, 0.30, matPx * 74.0);
        float nyqMicro = 1.0 - smoothstep(0.11, 0.25, matPx * 124.0);
        if (nyqCell > 0.01) {
          vec3 cmP = (p * 74.0 + vec3(uSeedOffset * 1.3)) * INV_P8;
          float eC = 0.026;
          vec4 cm0 = texture(uNoise3D, cmP);
          float cmX = texture(uNoise3D, cmP + vec3(eC, 0.0, 0.0)).b;
          float cmY = texture(uNoise3D, cmP + vec3(0.0, eC, 0.0)).b;
          float cmZ = texture(uNoise3D, cmP + vec3(0.0, 0.0, eC)).b;
          cellPert = vec3(cm0.b - cmX, cm0.b - cmY, cm0.b - cmZ) * ((2.4 + latePorous * 1.35) * nyqCell);
          cellVal = mix(0.5, cm0.b, nyqCell);
        }

        if (nyqMicro > 0.01) {
          vec4 cf = texture(uNoise3D, (p * 124.0 + vec3(uSeedOffset * 2.9)) * INV_P12);
          microFacetPert = vec3(cf.r - 0.5, cf.g - 0.5, cf.a - 0.5) * ((0.12 + latePorous * 0.09) * slushAmt * nyqMicro);
          cfVal = mix(0.5, cf.a, nyqMicro);
        }
        #else
        cellVal = coarseDimple;
        cfVal = medCell;
        #endif
        microGrain = clamp(mix(cfVal * 0.42 + cellVal * 0.58, medCell * 0.62 + cellVal * 0.28 + cfVal * 0.10, postThirdTex), 0.0, 1.0);
        slushBump = slushAmt * smoothstep(0.30, 0.88, microGrain);
        slushCavity = (postThirdTex + latePorous * 0.48) * clamp(
          revStep(0.52 + latePorous * 0.06, 0.14, medCell) * 0.68 +
          revStep(0.48 + latePorous * 0.06, 0.14, cellVal) * 0.24 +
          revStep(0.46, 0.16, coarseDimple) * 0.20,
          0.0,
          1.0
        );
        // Sharp honeycombed crystal boundary ridges between adjacent eroded ice pores
        float medEdge = pow(clamp(1.0 - abs(medCell - 0.54) * 2.6, 0.0, 1.0), 2.4);
        float cellEdge = pow(clamp(1.0 - abs(cellVal - 0.52) * 2.8, 0.0, 1.0), 2.2);
        crystalRidge = latePorous * clamp(
          smoothstep(0.56, 0.90, medCell) * 0.52 +
          medEdge * 0.58 +
          cellEdge * 0.34,
          0.0,
          1.0
        );

        float domeFrost = 1.0 + smoothstep(0.45, 1.05, p.y) * 0.45;
        // Damp sharp Voronoi blister relief on cold opaque milk shoulders so they stay velvety matte instead of bumpy plastic!
        float milkReliefDamp = 1.0 - smoothstep(0.76, 0.98, uOpacity) * 0.68;
        float freezeCrystalRelief = (0.022 + 0.125 * localFreezeRough) * uFrost * domeFrost * (1.0 - glazeCover * 0.72) * milkReliefDamp;
        vec3 pert =
          wetGrad * (0.028 + max(0.0, uMelt - 0.18) * 0.020) * (1.0 - glazeCover * 0.65) +
          coarsePert * ((0.20 + 0.10 * latePorous) * postThirdTex) +
          medPert * ((0.34 + 0.18 * latePorous) * postThirdTex) +
          cellPert * (freezeCrystalRelief + (0.18 + 0.16 * latePorous) * slushAmt * milkReliefDamp) +
          microFacetPert;

        pert -= N * dot(pert, N);
        // Clamp tangential perturbation magnitude so wet pebbles stay crisp & glossy without scrambling normals!
        float maxPert = 0.46 + 0.14 * latePorous;
        float pertLen = length(pert);
        if (pertLen > maxPert) {
          pert *= maxPert / pertLen;
        }
        return normalize(N - pert);
      }

      vec3 sampleFrostedBg(vec2 uv, float blurAmt) {
        vec2 cUv = clamp(uv, vec2(0.002), vec2(0.998));
        if (blurAmt <= 0.001) {
          return texture(uBgTex, cUv).rgb;
        }
        float lvl = clamp(blurAmt, 0.0, 1.0) * 3.0;
        if (lvl < 1.0) {
          return mix(texture(uBgTex, cUv).rgb, texture(uBgBlur1, cUv).rgb, lvl);
        }
        if (lvl < 2.0) {
          return mix(texture(uBgBlur1, cUv).rgb, texture(uBgBlur2, cUv).rgb, lvl - 1.0);
        }
        return mix(texture(uBgBlur2, cUv).rgb, texture(uBgBlur3, cUv).rgb, lvl - 2.0);
      }

      // Crisp backlit macro studio reflections: dark front fill so coral-ruby ice stays deeply saturated!
      vec3 evalMacroStudioReflection(vec3 R, float roughness) {
        vec3 r = normalize(R);
        vec3 col = vec3(0.06, 0.03, 0.03);
        float sharp = mix(1.0, 0.20, roughness);

        // Narrow twin vertical strip-lights (silky thin reflection ribbons!)
        float stripY = smoothstep(-0.90, -0.58, r.y) * revStep(0.92, 0.62, r.y);
        float wNarrow = 0.034 + roughness * 0.13;
        float leftStrip = exp(-sq((r.x + 0.56) / wNarrow));
        float rightStrip = exp(-sq((r.x - 0.56) / wNarrow));
        float stripZ = smoothstep(-0.18, 0.45, r.z);
        col += vec3(2.1, 1.95, 1.88) * (leftStrip + rightStrip) * stripY * stripZ * (0.35 + 0.85 * sharp);

        // Crisp grazing outer wall rim strip
        float rimStrip = exp(-sq((abs(r.x) - 0.89) / (0.048 + roughness * 0.12))) * stripY;
        col += vec3(2.25, 2.06, 1.98) * rimStrip * (0.42 + 0.78 * sharp);

        // Overhead curved dome softbox highlight
        float topBox = smoothstep(0.68 - roughness * 0.18, 0.94, r.y) *
                       exp(-sq(r.x / (0.38 + roughness * 0.22)));
        col += vec3(1.15, 1.02, 0.98) * topBox * (0.28 + 0.55 * sharp);

        return col;
      }

      void main() {
        vec2 screenUv = gl_FragCoord.xy / uResolution;
        vec3 N0 = normalize(vWorldNormal);

        // Camera-aligned horizontal studio basis so 360° turntable rotates the popsicle through fixed studio lights!
        vec3 camH = safeNorm(vec3(cameraPosition.x, 0.0, cameraPosition.z));
        vec3 camR = vec3(camH.z, 0.0, -camH.x);

        // === SAMPLE CONTINUOUS 2D VISCOUS LIQUID GLAZE FILM & FREEZER HOARFROST RIME ===
        vec4 filmSample = texture(uFilmTex, vUv);
        float filmH = filmSample.r;
        vec2 filmSlope = (filmSample.gb - 0.5) * 2.0;
        float wetMem = filmSample.a;
        float rimeRaw = texture(uRimeTex, vUv).r;

        // Multi-scale crystalline hoarfrost needles & tiny snowy crystal tufts (skip 2 trilinear 3D fetches once frost clears on water!)
        vec4 rFine = vec4(0.5);
        vec4 rMicro = vec4(0.5);
        float rimeMaskPre = 0.0;
        if (rimeRaw > 0.001 || uOpacity > 0.01) {
          rFine = texture(uNoise3D, (vMatPos * 96.0 + vec3(uSeedOffset * 2.1)) * INV_P12);
          rMicro = texture(uNoise3D, (vMatPos * 235.0 + vec3(-4.2, uSeedOffset * 3.7, 2.8)) * INV_P12);
          if (rimeRaw > 0.001) {
            float rimeGrain = rFine.a * 0.48 + rMicro.a * 0.52;
            float frostScale = clamp(uFrost / 0.58, 0.25, 1.45);
            // Permanent frost clearing & surface wetness come from uRimeTex + wetMem (never transient uPointer!),
            // so lifting the pointer NEVER causes frost, gloss, or surface shading to "bounce back"!
            rimeMaskPre = smoothstep(0.10, 0.64, rimeRaw * (0.86 + 0.26 * frostScale) + (rimeGrain - 0.5) * 0.42);
          }
        }

        // Sleek bottom-edge transparency band (keeps glowing cloudy pink rim & rich backlit body above,
        // while the thinning bottom meniscus turns crystal-clear like the drops breaking away from it!)
        float hangLiquid = smoothstep(0.08, 0.55, vHang);
        float meltClearGate = smoothstep(0.18, 0.30, uMelt) * (1.0 - rimeMaskPre * 0.92);
        vec3 V = normalize(cameraPosition - vWorldPos);
        float N0dotV = clamp(dot(N0, V), 0.0, 1.0);
        float isMilkBase = smoothstep(0.76, 0.98, uOpacity);
        float bottomEdgeClear = revStep(0.145, 0.014, vUv.y) * meltClearGate;
        float hangTipClear = smoothstep(0.24, 0.72, vHang);
        // Opaque condensed milk keeps thick opaque cream right down to its melting bottom edge (zero glass clarity!)
        float hangClear = clamp(max(hangTipClear, bottomEdgeClear * 0.95), 0.0, 1.0) * (1.0 - uOpacity * 0.96) * (1.0 - isMilkBase);

        // Thick flowing sticky glaze lobes + persistent wet-trail memory + accumulated bottom-rim puddles!
        float sweatMask = (1.0 - rimeMaskPre) * (1.0 - max(hangLiquid, hangClear) * 0.94);
        float bottomPoolZone = max(
          revStep(0.16, 0.015, vUv.y) * (1.0 - smoothstep(0.62, 0.95, uMelt)) * smoothstep(0.18, 0.28, uMelt) * (1.0 - rimeMaskPre * 0.85),
          hangLiquid
        );
        float glazeWave = smoothstep(0.16, 0.52, filmH) * (1.0 - rimeMaskPre * 0.88);
        float glazeThick = smoothstep(0.30, 0.82, filmH) * (1.0 - rimeMaskPre * 0.88);
        float wetTrailGlaze = smoothstep(0.18, 0.72, wetMem) * 0.68 * (1.0 - rimeMaskPre * 0.88);
        float glazeCover = max(max(glazeWave, wetTrailGlaze), max(bottomPoolZone * 0.85, max(hangLiquid, hangClear) * 0.98));
        float lipSlope = length(filmSlope);
        float glazeEdge = smoothstep(0.06, 0.44, lipSlope) * smoothstep(0.11, 0.36, filmH) * (1.0 - rimeMaskPre * 0.82);

        // Anchor internal frozen texture, crystalline pebbles, frost grain & swirl to static material coords
        // so holding to melt never sweeps shrinking vertices across high-frequency 3D noise (zero strobe/flicker!).
        vec3 icePos = vMatPos;

        // Domain-warped spatial freeze-roughness field (2 texture fetches instead of 4x4-octave FBM!)
        vec3 volPos = icePos * vec3(2.9, 2.5, 3.4) + vec3(uSeedOffset, 0.0, 0.0);
        vec4 wSampA = texture(uNoise3D, (volPos * 1.35 + vec3(4.1, 1.7, 2.9)) * INV_P6);
        float wSampB = texture(uNoise3D, (volPos * 1.35 + vec3(2.2, -5.1, 7.3)) * INV_P6).r;
        vec3 warpOff = vec3(wSampA.r, wSampA.g, wSampB) - 0.5;
        vec3 warpedVol = volPos + warpOff * 1.25;

        float nearFluteWall = exp(-sq((abs(icePos.x) - ${X.fluteX.toFixed(4)}) / 0.052)) * revStep(0.38, 0.18, uMelt);
        vec4 patchSamp = texture(uNoise3D, (warpedVol * 1.85 + vec3(-2.7, 3.8, 1.5)) * INV_P6);
        float freezePatchRaw = patchSamp.r * 0.72 + patchSamp.a * 0.28;
        float freezeRoughBase = clamp(
          pow(smoothstep(0.28, 0.72, freezePatchRaw), 1.35) * 0.92 +
          nearFluteWall * 0.38 +
          smoothstep(0.55, 1.05, icePos.y) * 0.22,
          0.06,
          1.0
        ) * uFrost;

        // Pre-query unrefracted depth to solid emerging fruits so porous slush bumps & refraction fade cleanly
        // to zero right where a berry breaks the surface (eliminates peppery speckle halos around emerging berries!)
        // Checking bgCenter.a > 0.5 guarantees studio backdrop air pixels NEVER falsely match a shallow solid!
        vec4 bgCenter = texture(uBgTex, clamp(screenUv, vec2(0.002), vec2(0.998)));
        float dFront = vCamDepth;
        float dBackRaw = texture(uBackIceZ, screenUv).r;
        float dBack = (dBackRaw < 50.0 && dBackRaw > dFront - 0.02) ? dBackRaw : (dFront + 0.36);
        float totalThickness = clamp(dBack - dFront, 0.03, 0.56);
        vec2 rawIntSample = texture(uInteriorZ, screenUv).rg;
        bool rawHitsSolid = (bgCenter.a > 0.5) && (rawIntSample.g > 0.5) && (rawIntSample.r < dBack + 0.06) && (rawIntSample.r >= dFront - 0.05);
        float rawFrontDist = rawHitsSolid ? clamp(rawIntSample.r - dFront, 0.0, totalThickness) : totalThickness;
        float rawThinFade = rawHitsSolid ? smoothstep(0.010, 0.085, rawFrontDist) : 1.0;

        // Tactile porous wet ice-crystal texture ramps in on water ice (silky & smooth on milk/cream paletas!)
        float postThirdTex = smoothstep(0.185, 0.34, uMelt) * (1.0 - rimeMaskPre * 0.90) * (1.0 - max(hangLiquid, hangClear) * 0.94) * (1.0 - isMilkBase * 0.96) * rawThinFade;
        // Once under 50% of a water popsicle remains (uMelt > 0.45), syrup drains out of the crystal lattice leaving a
        // dramatically crisper, honeycombed, porous crystalline ice core (disabled on smooth creamy milk base!)
        float latePorous = smoothstep(0.44, 0.64, uMelt) * (1.0 - rimeMaskPre * 0.90) * (1.0 - max(hangLiquid, hangClear) * 0.94) * (1.0 - isMilkBase) * rawThinFade;

        float microGrain = 0.0;
        float slushFacet = 0.0;
        float slushCavity = 0.0;
        float crystalRidge = 0.0;
        vec3 N_ice = perturbNormal(N0, icePos, glazeCover, freezeRoughBase, sweatMask, postThirdTex, latePorous, microGrain, slushFacet, slushCavity, crystalRidge);

        // Etched 3D crystalline ice pores & honeycombed micro-cavities for late-melt (<50% remaining) water/fruit ice
        float icePorePit = 0.0;
        float icePoreWall = 0.0;
        vec3 icePoreDir = vec3(0.0);
        float lateShardSpark = 0.0;
        if (latePorous > 0.01) {
          float matPxPore = max(length(dFdx(icePos)), length(dFdy(icePos)));
          float nyqPoreA = 1.0 - smoothstep(0.24, 0.56, matPxPore * 22.0);
          if (nyqPoreA > 0.01) {
            vec3 dirPA;
            vec2 pA = evalAirPocketCell(
              icePos * 22.0 + vec3(uSeedOffset * 1.4, -2.1, 1.7),
              1.0 / 22.0,
              0.92,
              0.145,
              0.275,
              dirPA
            );
            icePorePit = pA.x * nyqPoreA;
            icePoreWall = pA.y * nyqPoreA;
            icePoreDir = dirPA;
          }
          #ifndef MOBILE_FAST
          float nyqPoreB = 1.0 - smoothstep(0.16, 0.38, matPxPore * 39.0);
          if (nyqPoreB > 0.01) {
            vec3 rotPoreB = vec3(icePos.x * 0.78 - icePos.y * 0.62, icePos.x * 0.62 + icePos.y * 0.78, icePos.z);
            vec3 dirPB;
            vec2 pB = evalAirPocketCell(
              rotPoreB * 39.0 + vec3(-3.1, uSeedOffset * 2.5, 4.2),
              1.0 / 39.0,
              0.95,
              0.135,
              0.255,
              dirPB
            );
            float pitB = pB.x * nyqPoreB * 0.92;
            float wallB = pB.y * nyqPoreB * 0.88;
            if (pitB > icePorePit) {
              icePoreDir = dirPB;
            }
            icePorePit = max(icePorePit, pitB);
            icePoreWall = max(icePoreWall, wallB);
          }
          float nyqShard = 1.0 - smoothstep(0.14, 0.32, matPxPore * 52.0);
          if (nyqShard > 0.01) {
            vec3 rotIceShard = vec3(icePos.x * 0.66 + icePos.y * 0.75, -icePos.x * 0.75 + icePos.y * 0.66, icePos.z);
            vec2 shIce = evalMicroShardCell(
              rotIceShard * 52.0 + vec3(3.4, uSeedOffset * 2.2, -1.8),
              1.0 / 52.0,
              0.92,
              0.080,
              0.165
            );
            lateShardSpark = shIce.x * shIce.y * nyqShard * latePorous;
          }
          #endif
          icePorePit *= latePorous;
          icePoreWall *= latePorous;
          if (icePorePit > 0.008 || icePoreWall > 0.008) {
            vec3 tangPore = icePoreDir - N0 * dot(icePoreDir, N0);
            N_ice = normalize(N_ice - tangPore * (icePorePit * 0.88 + icePoreWall * 0.42));
          }
        }

        vec3 refUp = abs(N0.y) > 0.94 ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 1.0, 0.0);
        vec3 T = normalize(cross(refUp, N0));
        vec3 B = normalize(cross(N0, T));
        // Distinct curved liquid meniscus normal along advancing sticky syrup wave fronts (softer & creamier on milk!)
        vec3 meniscusBend = (T * filmSlope.x + B * filmSlope.y) * (0.46 * smoothstep(0.09, 0.44, filmH) * (1.0 - rimeMaskPre * 0.80) * (1.0 - isMilkBase * 0.55));

        #ifndef MOBILE_FAST
        if (bottomPoolZone > 0.01) {
          vec3 pPool = vMatPos * vec3(24.0, 26.0, 22.0) + vec3(uSeedOffset * 1.9, 0.0, 0.0);
          float poolU = vnoiseTex(pPool + vec3(0.35, 0.0, 0.0)) - vnoiseTex(pPool - vec3(0.35, 0.0, 0.0));
          float poolV = vnoiseTex(pPool + vec3(0.0, 0.35, 0.0)) - vnoiseTex(pPool - vec3(0.0, 0.35, 0.0));
          // Keep hanging liquid pouches taut & surface-tension smooth like real clear droplets (no crinkly ripple noise!)
          meniscusBend += (T * poolU + B * poolV) * (0.24 * bottomPoolZone * (1.0 - hangClear * 0.86));
        }
        #endif
        // Smooth out meniscus noise inside crystal-clear hanging drop pouches so they curve like taut glass drops!
        meniscusBend *= (1.0 - hangClear * 0.65);
        vec3 N_glaze = normalize(N0 - meniscusBend);
        vec3 N = normalize(mix(N_ice - meniscusBend, N_glaze, max(hangLiquid, hangClear) * 0.96));

        // Physically, Snell screen displacement scales with actual ice thickness above the fruit (Δx ∝ d -> 0 at emergence!)
        float refrDepthScale = rawHitsSolid ? smoothstep(0.002, 0.115, rawFrontDist) : 1.0;

        // View-space Snell screen refraction (IOR = 1.31): accurate from front, side, and 180° back orbit!
        // Scale horizontal UV bend proportionally on the narrow 90° side profile so refraction never overshoots across the slab.
        // Opaque condensed milk does NOT refract or disperse light like clear glass (prevents orange/red chromatic fringes around crumbs!).
        float sideProfile = abs(camH.x);
        vec3 Nview = mat3(viewMatrix) * N;
        float edgeBend = mix(0.014, 0.042, pow(1.0 - N0dotV, 1.30)) * (1.0 - hangClear * 0.34);
        vec2 refrN = vec2(Nview.x * mix(1.0, 0.34, sideProfile * sideProfile), Nview.y * (1.0 - hangClear * 0.45));
        vec2 baseOffset = (-refrN * edgeBend * (0.72 + totalThickness * 1.15) - filmSlope * (0.0085 * glazeWave)) * refrDepthScale * (1.0 - isMilkBase);

        float dispScale = 1.0 - isMilkBase;
        vec2 uvR = screenUv + baseOffset * mix(1.0, 0.94, dispScale);
        vec2 uvG = screenUv + baseOffset;
        vec2 uvB = screenUv + baseOffset * mix(1.0, 1.07, dispScale);

        // Exact front ice thickness to solid embedded fruits & stick (reuse rawIntSample on opaque milk where baseOffset == 0!)
        vec2 clampedUvG = clamp(uvG, vec2(0.002), vec2(0.998));
        vec2 interiorSample = (isMilkBase > 0.99) ? rawIntSample : texture(uInteriorZ, clampedUvG).rg;
        bool refrBgIsSolid = (isMilkBase > 0.5) ? (bgCenter.a > 0.5) : (texture(uBgTex, clampedUvG).a > 0.5);
        bool hitsSolid = refrBgIsSolid && (interiorSample.g > 0.5) && (interiorSample.r < dBack + 0.06) && (interiorSample.r >= dFront - 0.04);
        float frontIceDist = hitsSolid ? clamp(interiorSample.r - dFront, 0.0, totalThickness) : totalThickness;
        if (rawHitsSolid) {
          hitsSolid = true;
          frontIceDist = min(frontIceDist, rawFrontDist);
        }
        // Where melting ice thins to zero around an emerging fruit, melt all frost/snow crystals & surface reflections
        // smoothly to zero so the ice converges seamlessly to the exact uncovered fruit surface (zero sharp cutoff step!).
        float thinIceFade = hitsSolid ? smoothstep(0.005, 0.072, frontIceDist) : 1.0;
        float edgeMeltFade = hitsSolid ? smoothstep(0.002, 0.036, frontIceDist) : 1.0;

        // === SPATIALLY VARYING 3D FREEZE-ZONE ROUGHNESS & CRYSTALLINE INTERNAL STRUCTURE ===
        vec4 cloudSamp = texture(uNoise3D, warpedVol * INV_P6);
        float cloudMacro = cloudSamp.r * 0.72 + cloudSamp.a * 0.28;
        float cloudMed = patchSamp.g * 0.70 + patchSamp.a * 0.30;
        float freezeStreaks = fbm3Tex(vec3(icePos.x * 13.5 + warpOff.x * 2.2 + uSeedOffset, icePos.y * 2.6, icePos.z * 11.0));

        // Suppress internal fruit/stick nucleation halo on opaque condensed milk so the buried wooden stick never ghosts!
        float fruitNucleation = hitsSolid ? smoothstep(0.024, 0.085, frontIceDist) * revStep(0.24, 0.095, frontIceDist) * (1.0 - isMilkBase) : 0.0;
        float freezeRoughZone = clamp(freezeRoughBase + fruitNucleation * 0.32 * uFrost, 0.06, 1.0);

        // Two-depth parallax-shifted 3D internal volume sampling (3 fetches total!)
        // On opaque condensed milk, anchor directly near the outer skin so deep buried stick depth never creates a seam!
        float parallaxDist = mix(frontIceDist, 0.025, isMilkBase);
        vec3 innerPosA = icePos - V * clamp(parallaxDist * 0.36, 0.018, 0.095);
        vec3 innerPosB = icePos - V * clamp(parallaxDist * 0.72, 0.040, 0.19);
        vec4 inSampA = texture(uNoise3D, (innerPosA * 18.0 + warpOff * 2.2 + vec3(uSeedOffset * 1.7)) * INV_P6);
        vec4 inSampB = texture(uNoise3D, (innerPosB * 24.0 + vec3(-3.1, 6.4, 2.2)) * INV_P6);
        #ifdef MOBILE_FAST
        vec4 inSampFine = vec4(inSampA.b, inSampB.g, inSampA.a, inSampB.a);
        #else
        vec4 inSampFine = texture(uNoise3D, (innerPosA * 56.0 + vec3(uSeedOffset * 3.1)) * INV_P12);
        #endif
        float innerGranuleFine = inSampFine.r;
        float innerGranuleMicro = inSampFine.a;

        float innerGranuleCoarse = inSampA.r * 0.72 + inSampA.a * 0.28;
        float deepGranule = inSampB.g * 0.72 + inSampB.a * 0.28;

        // Feathery internal freeze-fracture planes & granular snow-ice pockets
        float veinRawA = 1.0 - abs(inSampA.g - 0.5) * 2.0;
        float veinRawB = 1.0 - abs(inSampB.r - 0.5) * 2.0;
        float freezeVeins = (pow(clamp(veinRawA, 0.0, 1.0), 4.0) * 0.68 + pow(clamp(veinRawB, 0.0, 1.0), 4.8) * 0.58) * freezeRoughZone;
        float crunchyPattern = (innerGranuleCoarse * 0.42 + innerGranuleFine * 0.36 + deepGranule * 0.22);
        float crystalMod = (crunchyPattern - 0.5) * 2.0 * freezeRoughZone;

        float frostFactor = clamp(
          uFrost * (0.34 + 0.66 * freezeRoughZone + 0.24 * (cloudMacro - 0.5) + 0.18 * (freezeStreaks - 0.5)),
          0.10,
          1.0
        );

        vec2 roughJitter = vec2(innerGranuleFine - 0.5, innerGranuleMicro - 0.5) * (0.0072 * freezeRoughZone * (1.0 - glazeCover * 0.45) * thinIceFade * (1.0 - isMilkBase));
        uvR += roughJitter;
        uvG += roughJitter;
        uvB += roughJitter;

        // Fresh out of the freezer (uMelt <= 0.08), keep full continuous frost over shallow berries too;
        // once melting progresses, thinIceFade ensures emerging bare berries never wear frost, and pure
        // liquid hanging bellies (hangLiquid) are always 100% frost-free crystal-clear syrup!
        float frostThinGate = mix(1.0, thinIceFade, smoothstep(0.18, 0.28, uMelt)) * (1.0 - hangLiquid * 0.96);
        float rimeMask = rimeMaskPre * frostThinGate;
        float rimeWetEdge = smoothstep(0.02, 0.20, rimeRaw) * (1.0 - smoothstep(0.20, 0.52, rimeRaw)) * frostThinGate;

        float blurAmt = hitsSolid
          ? clamp((smoothstep(0.048, 0.24, frontIceDist) * (0.32 + 0.68 * frostFactor) + freezeRoughZone * 0.14) * thinIceFade, 0.0, 0.84)
          : clamp(0.18 + 0.64 * frostFactor + freezeRoughZone * 0.14, 0.14, 0.92);
        // Hanging liquid pouches & melting lower rim edges are 100% optically crystal-clear like real water drops!
        blurAmt = max(blurAmt * (1.0 - max(hangLiquid, hangClear)), rimeMask * 0.72);

        // Day 19 frosted sea-glass rotated 4-tap scatter disk sampling across 4-level blur pyramid!
        // Skip completely on 100% opaque condensed milk (isMilkBase >= 0.99) where creamBase overwrites iceBody!
        vec3 bgCol = bgCenter.rgb;
        if (isMilkBase < 0.99) {
          float glassScatter = (1.0 - isMilkBase) * (1.0 - hangClear * 0.92) * (1.0 - glazeCover * 0.58) * thinIceFade;
          float scatterRad = blurAmt * (0.0036 + 0.0068 * pow(1.0 - N0dotV, 1.6) + 0.0045 * totalThickness) * glassScatter;
          // Fast path when chromatic dispersion is sub-half-texel (cuts 24->8 or 6->2 texture fetches!)
          float dispPx = max(abs(baseOffset.x), abs(baseOffset.y)) * 0.07 * max(uResolution.x, uResolution.y);
          if (scatterRad > 0.0018) {
            float angJ = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) * 6.2831853;
            vec2 j0 = vec2(cos(angJ), sin(angJ)) * scatterRad;
            vec2 j1 = vec2(-j0.y, j0.x);
            if (dispPx < 0.45) {
              vec3 s0 = sampleFrostedBg(uvG + j0, blurAmt);
              vec3 s1 = sampleFrostedBg(uvG - j0, blurAmt);
              vec3 s2 = sampleFrostedBg(uvG + j1, blurAmt);
              vec3 s3 = sampleFrostedBg(uvG - j1, blurAmt);
              bgCol = (s0 + s1 + s2 + s3) * 0.25;
            } else {
              vec3 s0 = vec3(sampleFrostedBg(uvR + j0, blurAmt).r, sampleFrostedBg(uvG + j0, blurAmt).g, sampleFrostedBg(uvB + j0, blurAmt).b);
              vec3 s1 = vec3(sampleFrostedBg(uvR - j0, blurAmt).r, sampleFrostedBg(uvG - j0, blurAmt).g, sampleFrostedBg(uvB - j0, blurAmt).b);
              vec3 s2 = vec3(sampleFrostedBg(uvR + j1, blurAmt).r, sampleFrostedBg(uvG + j1, blurAmt).g, sampleFrostedBg(uvB + j1, blurAmt).b);
              vec3 s3 = vec3(sampleFrostedBg(uvR - j1, blurAmt).r, sampleFrostedBg(uvG - j1, blurAmt).g, sampleFrostedBg(uvB - j1, blurAmt).b);
              bgCol = (s0 + s1 + s2 + s3) * 0.25;
            }
          } else if (dispPx < 0.45) {
            bgCol = sampleFrostedBg(uvG, blurAmt);
          } else {
            bgCol.r = sampleFrostedBg(uvR, blurAmt).r;
            bgCol.g = sampleFrostedBg(uvG, blurAmt).g;
            bgCol.b = sampleFrostedBg(uvB, blurAmt).b;
          }
        }

        float grazingPath = 1.0 / max(0.34, N0dotV);
        float opticalDist = frontIceDist * mix(1.0, grazingPath, 0.50);

        // === DYNAMIC FLAVOR PALETTE (1 OR 2 ORGANICALLY SWIRLED TASTES) + WATER vs OPAQUE COCONUT BASE ===
        float bottomRichness = revStep(0.22, -0.98, icePos.y);
        float topRuby = smoothstep(0.70, 1.08, icePos.y);
        float edgeRichness = pow(1.0 - N0dotV, 1.32);
        float fluteOptical = smoothstep(0.10, 0.34, abs(N0.x)) * revStep(0.76, 0.38, abs(N0.x));

        // Organic dual-flavor layered swirl on Water ice vs bold hand-spooned 3D marbled distribution on Cream paletas!
        float swirlWave = (cloudMacro - 0.5) * 0.46 + (cloudMed - 0.5) * 0.24 + sin(icePos.x * 4.4 + uSeedOffset) * 0.08;
        float waterDualMix = smoothstep(-0.34, 0.34, -icePos.y + swirlWave);
        float milkDualMix = waterDualMix;
        float milkCreamPocket = 0.0;
        if (isMilkBase > 0.01) {
          vec3 swirlP = icePos * vec3(1.65, 1.32, 1.65) + vec3(uSeedOffset * 0.73, -uSeedOffset * 0.41, uSeedOffset * 0.59);
          vec4 swW = texture(uNoise3D, swirlP * INV_P6);
          vec3 swirlWarp = (swW.rgb - 0.5) * 2.25;
          vec4 swF = texture(uNoise3D, (swirlP * 1.15 + swirlWarp) * INV_P6);
          float dualField = swF.r * 0.62 + swF.g * 0.26 + swF.a * 0.12 - icePos.y * 0.07;
          milkDualMix = smoothstep(0.38, 0.60, dualField);
          // On single-flavor cream paletas, swirl 2-3 bold organic condensed-milk cream pockets right through the fruit puree!
          vec4 swP = texture(uNoise3D, (swirlP * vec3(1.12, 1.16, 1.12) + swirlWarp * 0.90 + vec3(2.4, -1.7, 3.1)) * INV_P6);
          float pocketField = swP.r * 0.60 + swP.g * 0.26 + swF.a * 0.14;
          milkCreamPocket = smoothstep(0.49, 0.585, pocketField) * isMilkBase * (1.0 - uIsDual);
        }
        float dualMix = uIsDual > 0.5 ? mix(waterDualMix, milkDualMix, isMilkBase) : 0.0;

        vec3 flvSigma = mix(uSigmaA, uSigmaB, dualMix);
        vec3 flvCore = mix(uCoreA, uCoreB, dualMix);
        vec3 flvMid = mix(uMidA, uMidB, dualMix);
        vec3 flvDeep = mix(uDeepA, uDeepB, dualMix);
        vec3 flvCreamAlb = mix(uCreamAlbA, uCreamAlbB, dualMix);
        vec3 flvCreamSss = mix(uCreamSssA, uCreamSssB, dualMix);
        vec3 flvCreamDeep = mix(uCreamDeepA, uCreamDeepB, dualMix);

        // Reuses baked G channel of cloudSamp (zero extra texture fetches!) for subtle internal sunlit pockets
        float warmPocketNoise = cloudSamp.g * 0.72 + wSampA.a * 0.28;
        float downwardWarmth = revStep(0.55, -0.82, vWorldPos.y);
        float warmNuance = clamp(
          (smoothstep(0.32, 0.76, warmPocketNoise) * 0.68 + downwardWarmth * 0.42) *
          (1.0 - edgeRichness * 0.75) *
          (1.0 - topRuby * 0.65),
          0.0,
          1.0
        );

        vec3 baseSigma = flvSigma * mix(vec3(1.0), vec3(0.92, 0.90, 1.12), warmNuance * 0.38);
        float densityRough = 1.0 - crystalMod * 0.34;
        vec3 juiceSigma = baseSigma * (0.84 + 0.44 * cloudMed) * densityRough;
        juiceSigma *= (1.0 + bottomRichness * 0.54 + topRuby * 0.46 + edgeRichness * 0.56 + fluteOptical * 0.24);

        float absorbScale = hitsSolid ? 1.48 : 1.82;
        vec3 solidTrans = exp(-juiceSigma * opticalDist * absorbScale);
        // Crystal-clear drop-like liquid transparency right across the lower pouch edge band:
        // lets bright studio light shine straight through with only a light jewel-like rose/flavor tint!
        vec3 dropLikeTrans = exp(-flvSigma * (0.055 + 0.13 * clamp(opticalDist * 1.2, 0.0, 1.0) + 0.14 * (1.0 - N0dotV)));
        vec3 transmittance = mix(solidTrans, dropLikeTrans, hangClear * 0.96);
        vec3 transmitted = bgCol * transmittance;

        // === LUMINOUS BACKLIT WATER-BASE SUBSURFACE SCATTERING ===
        float screenHoriz = dot(vWorldPos.xz, camR.xz);
        float lightboxCore = exp(-dot(vec2(screenHoriz, vWorldPos.y) * vec2(0.72, 0.48), vec2(screenHoriz, vWorldPos.y) * vec2(0.72, 0.48)));
        float openChannel = hitsSolid ? smoothstep(0.030, 0.22, frontIceDist) * 0.52 : 1.0;

        float cloudContrast = pow(clamp(cloudMacro * 1.15, 0.0, 1.0), 1.42);
        float centerGlow = clamp(lightboxCore * (0.46 + 0.76 * cloudContrast) * (1.0 - edgeRichness * 0.62), 0.0, 1.0);
        vec3 baseGlow = mix(flvMid, flvCore, centerGlow);
        baseGlow *= (1.0 + warmNuance * openChannel * 0.12);

        vec3 sssJuiceColor = mix(
          baseGlow,
          flvDeep,
          clamp(bottomRichness * 0.50 + edgeRichness * 0.64 + topRuby * 0.48, 0.0, 0.94)
        );

        float roughScatterMod = 1.0 + crystalMod * 0.32;
        float scatterStrength = (0.54 + 0.64 * lightboxCore) * (0.68 + 0.52 * cloudContrast) * (0.48 + 0.44 * frostFactor) * roughScatterMod;
        // Liquid hanging edges & pouches have virtually zero milky internal scatter -> crystal-clear transparency!
        vec3 internalScatter = sssJuiceColor * (1.0 - solidTrans) * openChannel * scatterStrength * (1.0 - hangClear * 0.97);

        // === INTERNAL FROZEN CRYSTALLINE SNOW-POCKETS, MICRO-VEINS & ROUGH FREEZE TOOTH ===
        float activeMeltFrac = max(0.0, uMelt - 0.18) / 0.82;
        float crystalZone = max(freezeRoughZone, latePorous * 0.88);
        float crystalSpeck = smoothstep(0.58, 0.94, innerGranuleMicro) * smoothstep(0.32, 0.78, crystalZone);
        float snowPocket = smoothstep(0.54, 0.90, crunchyPattern) * smoothstep(0.36, 0.82, freezeRoughZone) * (1.0 - activeMeltFrac * 0.42);
        float creviceDark = revStep(0.46, 0.14, crunchyPattern) * smoothstep(0.32, 0.80, crystalZone) * mix(1.0 - activeMeltFrac * 0.42, 1.18, latePorous);
        // Late-melt honeycombed crystal veins stay crisp & luminous even after freezer frost has melted away!
        float lateVeinLattice = (pow(clamp(veinRawA, 0.0, 1.0), 3.4) * 0.75 + pow(clamp(veinRawB, 0.0, 1.0), 4.0) * 0.65) * latePorous;

        vec3 warmFrostCol = mix(vec3(1.36, 1.30, 1.26), flvCore * 1.05 + vec3(0.45), 0.42);
        vec3 crispCrystalCol = mix(vec3(1.42, 1.38, 1.36), flvCore * 1.08 + vec3(0.32), 0.56);
        vec3 internalFreezeTex = (
          warmFrostCol * (snowPocket * 0.24 + freezeVeins * 0.28) * (hitsSolid ? 0.65 : 1.0) +
          crispCrystalCol * (lateVeinLattice * 0.12 + crystalRidge * 0.09 + lateShardSpark * 0.12) * (hitsSolid ? 0.72 : 1.0) +
          vec3(1.56, 1.48, 1.40) * crystalSpeck * (0.20 + 0.09 * latePorous) * (hitsSolid ? 0.68 : 1.0)
        ) * thinIceFade * (1.0 - uOpacity * 0.62) * (1.0 - hangLiquid * 0.92);

        float grainSparkle = smoothstep(0.56, 0.94, microGrain) * max(frostFactor * (0.55 + 0.95 * freezeRoughZone) * (1.0 - activeMeltFrac * 0.45), latePorous * 0.46);
        float domeSparkle = 1.0 + smoothstep(0.50, 1.06, vWorldPos.y) * 1.25;
        vec3 frostTooth = mix(vec3(1.32, 1.24, 1.20), flvCore + vec3(0.35), 0.48) *
                          grainSparkle * domeSparkle * (hitsSolid ? 0.09 : 0.17) * thinIceFade * (1.0 - uOpacity * 0.58) * (1.0 - hangLiquid * 0.92);

        vec3 iceBody = (transmitted + internalScatter) * (1.0 - creviceDark * 0.24 * thinIceFade * (1.0 - hangClear * 0.92)) + internalFreezeTex + frostTooth;

        // === DAY 19 FROSTED SEA-GLASS TRANSLUCENCY FOR WATER BASE (HG forward scatter + internal light-piping + silky frost veil!) ===
        float waterSeaGlass = (1.0 - isMilkBase) * (1.0 - uOpacity * 0.72) * (1.0 - hangClear * 0.94);
        if (waterSeaGlass > 0.01) {
          vec3 backSunL = normalize(-camH + vec3(0.0, 0.24, 0.0));
          float cosL = dot(-V, backSunL);
          float gHG = 0.45;
          float hgPhase = (1.0 - gHG * gHG) / (12.56637 * pow(max(0.08, 1.0 + gHG * gHG - 2.0 * gHG * cosL), 1.5));
          float backLitIce = pow(clamp(dot(-N, backSunL) * 0.5 + 0.5, 0.0, 1.0), 1.45);
          float frontWrapIce = pow(clamp(dot(N, backSunL) * 0.5 + 0.5, 0.0, 1.0), 1.35);

          // True thickness-driven side & dome backlit subsurface scattering (glows cleanly through thinner rounded flanks!)
          float sideThin = revStep(0.42, 0.05, totalThickness);
          float sideGrazing = pow(1.0 - N0dotV, 1.85) * smoothstep(0.02, 0.36, N0dotV);
          float sideBacklit = clamp(sideThin * 0.68 + sideGrazing * 0.72, 0.0, 1.0) * (1.0 - rimeMaskPre * 0.48);
          vec3 pipeTint = exp(-flvSigma * 0.28);
          vec3 warmStudioBack = vec3(1.38, 1.24, 1.14);
          vec3 sideSssCol = mix(flvCore, pipeTint * 1.32, 0.52);
          vec3 seaRimGlow = warmStudioBack * (0.38 + 0.44 * backLitIce) * sideSssCol * sideBacklit * thinIceFade;

          float pipeMask = pow(1.0 - N0dotV, 1.85) * smoothstep(0.02, 0.38, N0dotV) * thinIceFade;
          vec3 pipeGlowCol = pipeTint * warmStudioBack * (0.68 + 0.36 * sideThin);
          vec3 hgBoost = mix(flvMid, flvCore, 0.55) * warmStudioBack * (hgPhase * 0.32 + backLitIce * 0.18) * (1.0 - solidTrans) * openChannel;

          iceBody += (seaRimGlow * 0.62 + hgBoost * 0.48) * waterSeaGlass;
          iceBody = mix(iceBody, max(iceBody, pipeGlowCol * 0.94), pipeMask * 0.64 * waterSeaGlass);

          // Silky color-tinted frosted sea-glass surface veil (thickens softly at grazing curves, clears where wet/melted!)
          float seaFrostWet = 1.0 - glazeCover * 0.68;
          float seaVeil = clamp(frostFactor * seaFrostWet * (0.07 + 0.22 * pow(1.0 - N0dotV, 1.55)) * thinIceFade * waterSeaGlass, 0.0, 0.30);
          vec3 seaVeilCol = mix(vec3(0.98, 0.94, 0.91), clamp(flvCore * 0.72 + vec3(0.26), vec3(0.0), vec3(1.25)), 0.54) * (0.72 + 0.36 * frontWrapIce + 0.18 * lightboxCore);
          iceBody = mix(iceBody, seaVeilCol, seaVeil);
        }

        float innerRubyRim = revStep(0.46, 0.12, N0dotV) * smoothstep(0.02, 0.14, N0dotV) * thinIceFade * (1.0 - uOpacity * 0.82) * (1.0 - hangClear * 0.88);
        iceBody = mix(iceBody, iceBody * clamp(flvMid * 0.88, vec3(0.18), vec3(1.15)) + flvDeep * 0.32, innerRubyRim * 0.18);

        // Cache uBgBlur1 alpha once (shared by opaque milk topping-peek & Pass 6b contact-ice tag!)
        float bgBlur1A = texture(uBgBlur1, clamp(screenUv, vec2(0.002), vec2(0.998))).a;
        // === OPAQUE CONDENSED-MILK PALETA BASE (and natural pulp opacity for banana/chocolate!) ===
        vec3 milkSheenTint = vec3(1.04, 1.01, 0.97);
        float milkShardSpark = 0.0;
        if (uOpacity > 0.01) {
          vec3 cKeyL = normalize(-0.68 * camR + vec3(0.0, 0.44, 0.0) + 0.58 * camH);
          vec3 cKeyR = normalize( 0.64 * camR + vec3(0.0, 0.36, 0.0) + 0.68 * camH);
          vec3 cKeyT = normalize(-0.14 * camR + vec3(0.0, 0.82, 0.0) + 0.55 * camH);

          // Silky velvety frozen-cream normal relief (smooth & creamy when melting, subtle matte tooth only while cold!)
          float coldMilkAmt = revStep(0.54, 0.16, uMelt) * (1.0 - glazeCover * 0.62);
          vec3 milkMedUndul = (vec3(inSampA.r, inSampA.g, inSampA.a) - 0.5) * (0.065 * isMilkBase * (0.18 + 0.82 * coldMilkAmt));
          vec3 milkFineTooth = (vec3(inSampFine.r, inSampFine.g, inSampFine.a) - 0.5) * (0.095 * isMilkBase * (0.18 + 0.82 * coldMilkAmt));
          vec3 N_milk = normalize(mix(N0, N_ice, 0.12) + milkMedUndul + milkFineTooth);

          // --- 1. FROZEN AIR-POCKET HOLES, TINY PINHOLES & SHALLOW MOLD POCKMARKS ---
          float holePit = 0.0;
          float holeWall = 0.0;
          float moldDimple = 0.0;
          vec3 holeDir = vec3(0.0);
          if (isMilkBase > 0.01) {
            float holeMeltFade = revStep(0.66, 0.18, uMelt) * (1.0 - glazeCover * 0.55) * edgeMeltFade;
            if (holeMeltFade > 0.01) {
              // Broad shallow irregular mold-wall dimples (sculpt organic pockets along flutes & face without dark dots!)
              vec3 dirD;
              vec2 hd = evalAirPocketCell(
                icePos * 10.5 + vec3(-1.4, uSeedOffset * 0.9, 2.3),
                1.0 / 10.5,
                0.60,
                0.15,
                0.24,
                dirD
              );
              moldDimple = hd.x * holeMeltFade * isMilkBase;
              if (moldDimple > 0.01) {
                vec3 tangD = dirD - N0 * dot(dirD, N0);
                N_milk = normalize(N_milk - tangD * (moldDimple * 0.46));
              }

              // Medium trapped air-bubble craters (clearly legible sculpted irregular cavities!)
              vec3 dirM;
              vec2 hm = evalAirPocketCell(
                icePos * 14.5 + vec3(uSeedOffset * 1.3, 2.1, -0.7),
                1.0 / 14.5,
                0.62,
                0.125,
                0.235,
                dirM
              );
              // Rotated crisp tiny pinholes (creates natural 2-3 hole clusters along flutes & face!)
              vec3 rotIceS = vec3(icePos.x * 0.80 - icePos.y * 0.60, icePos.x * 0.60 + icePos.y * 0.80, icePos.z);
              vec3 dirS;
              vec2 hs = evalAirPocketCell(
                rotIceS * 29.0 + vec3(-3.4, uSeedOffset * 2.1, 4.7),
                1.0 / 29.0,
                0.64,
                0.115,
                0.205,
                dirS
              );
              holePit = clamp(max(hm.x, hs.x * 0.90), 0.0, 1.0) * holeMeltFade * isMilkBase;
              holeWall = clamp(max(hm.y, hs.y * 0.85), 0.0, 1.0) * holeMeltFade * isMilkBase;
              holeDir = hm.x >= hs.x ? dirM : dirS;
              if (holePit > 0.01 || holeWall > 0.01) {
                vec3 tangDir = holeDir - N0 * dot(holeDir, N0);
                // Concave crater wall normal tilts inward -> dark upper-left interior, naturally lit lower-right edge!
                N_milk = normalize(N_milk - tangDir * ((holePit * 0.95 + holeWall * 0.38)));
              }
            }
          }

          float wL = clamp((dot(N_milk, cKeyL) + 0.32) / 1.32, 0.0, 1.0);
          float wR = clamp((dot(N_milk, cKeyR) + 0.40) / 1.40, 0.0, 1.0);
          float wT = clamp((dot(N_milk, cKeyT) + 0.34) / 1.34, 0.0, 1.0);

          // Deep sculpted twin vertical flutes + organic wavy matte frost along flute shoulders (NEVER straight neon lines!)
          float fluteWarp = (warpOff.x * 0.042 + (inSampA.r - 0.5) * 0.028);
          float fluteAbsD = abs(abs(icePos.x) - ${X.fluteX.toFixed(4)});
          float fluteSpanY = smoothstep(-0.86, -0.54, icePos.y) * revStep(0.84, 0.52, icePos.y) * revStep(0.58, 0.18, uMelt);
          float fluteTrack = exp(-sq(fluteAbsD / 0.044)) * fluteSpanY;
          float fluteRidgeWavy = exp(-sq((abs(abs(icePos.x + fluteWarp) - ${X.fluteX.toFixed(4)}) - 0.064) / 0.030)) * fluteSpanY;
          float fluteAO = 1.0 - fluteTrack * (0.38 + 0.18 * (1.0 - wL));

          // Soft ambient wrap on edges + sculpted key-to-shadow gradient (kept <= 1.0 so ACES preserves deep chroma!)
          float edgeForm = 0.80 + 0.20 * smoothstep(0.06, 0.56, N0dotV);
          float creamLight = clamp((0.18 + 0.56 * wL + 0.16 * wR + 0.10 * wT) * fluteAO * edgeForm, 0.0, 1.0);

          // --- 2. RICH ORGANIC COLOR & TEXTURE VARIATION (cloudy frozen-milk mottling + fine sugary velvety grain, NO caustic webs!) ---
          vec3 grainCoord = icePos * vec3(15.0, 4.8, 14.0) + warpOff * 1.1 + vec3(uSeedOffset * 1.4, -1.2, 0.8);
          vec4 fgSamp = texture(uNoise3D, grainCoord * INV_P6);
          float verticalFreezeGrain = fgSamp.r * 0.60 + fgSamp.a * 0.40;
          float mottleCoarse = texture(uNoise3D, (icePos * vec3(5.0, 4.0, 5.0) + warpOff * 0.7 + vec3(-1.8, uSeedOffset * 1.1, 2.4)) * INV_P6).g;
          float mottleMed = texture(uNoise3D, (icePos * vec3(12.5, 9.5, 12.5) + vec3(2.3, -1.7, uSeedOffset * 1.9)) * INV_P6).r;
          float mottleFine = inSampA.g * 0.48 + inSampFine.r * 0.52;
          float velvetSugarTooth = rFine.a * 0.45 + rMicro.a * 0.55;

          // Concentrated dark fruit-pigment blotches vs soft cloudy frozen-milk marbling patches!
          float pigmentPocket = smoothstep(0.36, 0.82, mottleCoarse * 0.52 + (1.0 - cloudMacro) * 0.30 + (1.0 - mottleMed) * 0.18) * isMilkBase;
          float milkSwirlRaw = clamp(cloudMacro * 0.44 + cloudMed * 0.32 + (mottleMed - 0.5) * 0.28 + (verticalFreezeGrain - 0.5) * 0.24, 0.0, 1.0);
          float milkRibbon = smoothstep(0.46, 0.84, milkSwirlRaw) * isMilkBase;
          float microMottle = (mottleFine - 0.5) * 0.30 + (velvetSugarTooth - 0.5) * 0.24 + (verticalFreezeGrain - 0.5) * 0.14;

          // Distinct organic light/dark tonal richness + hand-swirled condensed-milk cream pockets on single-flavor paletas!
          vec3 paleMilkTint = mix(flvCreamAlb * 1.24 + vec3(0.14, 0.12, 0.11), vec3(0.94, 0.89, 0.80), 0.32);
          vec3 deepJuiceTint = mix(flvCreamDeep * 0.66, flvCreamAlb * 0.52, 0.30);
          vec3 swirledAlb = mix(flvCreamAlb, deepJuiceTint, pigmentPocket * 0.44);
          swirledAlb = mix(swirledAlb, paleMilkTint, milkRibbon * 0.34);
          vec3 swirledDeep = mix(flvCreamDeep, flvCreamDeep * 0.64, pigmentPocket * 0.36);
          swirledDeep = mix(swirledDeep, mix(flvCreamDeep, vec3(0.60, 0.50, 0.38), 0.20), milkRibbon * 0.24);
          if (milkCreamPocket > 0.005) {
            vec3 pureCreamAlb = vec3(0.95, 0.91, 0.83);
            vec3 pureCreamDeep = vec3(0.66, 0.58, 0.47);
            swirledAlb = mix(swirledAlb, pureCreamAlb, milkCreamPocket * 0.84);
            swirledDeep = mix(swirledDeep, pureCreamDeep, milkCreamPocket * 0.78);
          }
          milkSheenTint = mix(vec3(1.04, 1.00, 0.96), swirledAlb * 1.12 + vec3(0.30), 0.48);

          // Tactile velvety frozen-cream grain + shallow mold-dimple shading
          float creamGrain = clamp(0.92 + 0.18 * (crunchyPattern - 0.5) + 0.14 * (microGrain - 0.5) + microMottle * isMilkBase - creviceDark * 0.14 - moldDimple * 0.18, 0.60, 1.26);
          vec3 creamBase = mix(swirledDeep, swirledAlb, creamLight) * creamGrain;

          // Subtle, organically broken matte-velvet frost dusting across cold crests & wavy flute shoulders
          vec3 frostDustCol = mix(swirledAlb * 1.26 + vec3(0.18, 0.16, 0.15), vec3(0.95, 0.92, 0.89), 0.42);
          float wavyRidgePatch = smoothstep(0.38, 0.80, mottleMed * 0.52 + velvetSugarTooth * 0.48);
          float ridgeFrostAmt = fluteRidgeWavy * wavyRidgePatch * coldMilkAmt * isMilkBase;
          float coldVelvetDust = smoothstep(0.54, 0.90, velvetSugarTooth * 0.55 + mottleFine * 0.45) * coldMilkAmt * isMilkBase;
          creamBase = mix(creamBase, frostDustCol, clamp(ridgeFrostAmt * 0.28 + coldVelvetDust * 0.20, 0.0, 0.44));

          // Apply crisp organic air-pocket cavities (deep rich pigment pit shadow + subtle directional lit lip — zero white ring!)
          if (holePit > 0.005 || holeWall > 0.005) {
            vec3 pitDarkCol = swirledDeep * (0.18 + 0.20 * wL);
            creamBase = mix(creamBase, pitDarkCol, clamp(holePit * 0.86, 0.0, 0.88));
            float dirLip = pow(clamp(dot(-holeDir, cKeyL), 0.0, 1.0), 1.8);
            creamBase = mix(creamBase, mix(swirledAlb * 1.18, frostDustCol, 0.45), clamp(holeWall * dirLip * 0.30, 0.0, 0.32));
          }

          // --- 3. CRISP SCATTERED ICE/SUGAR MICRO-SHARDS (faceted frosty crystal flakes & organic drifts on cold milk!) ---
          if (isMilkBase > 0.01) {
            float shardMeltFade = revStep(0.56, 0.18, uMelt) * (1.0 - glazeCover * 0.72) * edgeMeltFade;
            if (shardMeltFade > 0.01) {
              // Coarse flaky frosted sugar/ice shards (visible ~2-5px irregular crystalline flecks in organic drifts!)
              vec2 shA = evalMicroShardCell(
                icePos * 24.0 + vec3(uSeedOffset * 1.7, -1.9, 3.1),
                1.0 / 24.0,
                0.86,
                0.082,
                0.175
              );
              // Medium angular micro-splinters (rotated 51 deg so shards layer into crisp frosty crystal drifts!)
              vec3 rotIceSh1 = vec3(icePos.x * 0.63 + icePos.y * 0.78, -icePos.x * 0.78 + icePos.y * 0.63, icePos.z);
              vec2 shB = evalMicroShardCell(
                rotIceSh1 * 48.0 + vec3(5.2, uSeedOffset * 2.9, -2.3),
                1.0 / 48.0,
                0.90,
                0.075,
                0.160
              );
              // Fine sparkling frozen sugar-frost micro-crystals (rotated -32 deg)
              vec3 rotIceSh2 = vec3(icePos.x * 0.85 - icePos.y * 0.53, icePos.x * 0.53 + icePos.y * 0.85, icePos.z);
              vec2 shC = evalMicroShardCell(
                rotIceSh2 * 86.0 + vec3(-4.1, 2.7, uSeedOffset * 3.3),
                1.0 / 86.0,
                0.86,
                0.070,
                0.145
              );
              float wA = shA.x * shA.y * 0.92;
              float wB = shB.x * shB.y * 0.86;
              float wC = shC.x * shC.y * 0.74;
              float shardCov = clamp(max(wA, max(wB, wC)), 0.0, 1.0) * shardMeltFade * isMilkBase;
              vec3 shardCol = mix(vec3(1.04, 1.01, 0.97), swirledAlb * 0.50 + vec3(0.66), 0.22);
              creamBase = mix(creamBase, shardCol, clamp(shardCov * 0.86, 0.0, 0.88));
              milkShardSpark = shardCov * smoothstep(0.60, 1.0, max(shA.y, shB.y));
            }
          }

          // Warm creamy subsurface scattering strictly along thin curved side bevels & dome rim (keeps velvety opaque core!)
          float milkThin = revStep(0.38, 0.05, totalThickness);
          float milkSideWrap = pow(1.0 - N0dotV, 2.2) * (0.45 + 0.55 * milkThin);
          float rimSss = clamp(milkSideWrap * 0.64 + milkThin * 0.24 * (1.0 - N0dotV * 0.55), 0.0, 1.0) * (1.0 - rimeMaskPre * 0.45);
          vec3 milkSssCol = mix(flvCreamSss, swirledAlb * vec3(1.18, 1.06, 0.96), 0.35);
          creamBase += milkSssCol * rimSss * mix(0.46, 0.34, isMilkBase);

          // Pressed-in toppings right against the outer 1-3mm mold skin integrate organically into opaque milk
          // with ZERO bright white studio-backdrop border or halo: any gather tap outside the topping silhouette
          // (s.a <= 0.5) substitutes creamBase (the actual flavored milk) instead of white lightbox air!
          if (isMilkBase > 0.01) {
            float peekMaxD = 0.066;
            float nearSolidAlpha = max(bgCenter.a, bgBlur1A);
            if (nearSolidAlpha > 0.008) {
              float milkSolidDist = (rawHitsSolid && bgCenter.a > 0.5) ? rawFrontDist : 99.0;
              if (milkSolidDist >= peekMaxD) {
                vec2 pStep = (2.4 * clamp(uResolution.y / 1000.0, 0.75, 2.0)) / uResolution;
                vec2 z0 = texture(uInteriorZ, clamp(screenUv + vec2( pStep.x, 0.0), vec2(0.002), vec2(0.998))).rg;
                vec2 z1 = texture(uInteriorZ, clamp(screenUv + vec2(-pStep.x, 0.0), vec2(0.002), vec2(0.998))).rg;
                vec2 z2 = texture(uInteriorZ, clamp(screenUv + vec2(0.0,  pStep.y), vec2(0.002), vec2(0.998))).rg;
                vec2 z3 = texture(uInteriorZ, clamp(screenUv + vec2(0.0, -pStep.y), vec2(0.002), vec2(0.998))).rg;
                if (z0.g > 0.5 && z0.r >= dFront - 0.05 && z0.r < dBack + 0.06) milkSolidDist = min(milkSolidDist, max(0.0, z0.r - dFront));
                if (z1.g > 0.5 && z1.r >= dFront - 0.05 && z1.r < dBack + 0.06) milkSolidDist = min(milkSolidDist, max(0.0, z1.r - dFront));
                if (z2.g > 0.5 && z2.r >= dFront - 0.05 && z2.r < dBack + 0.06) milkSolidDist = min(milkSolidDist, max(0.0, z2.r - dFront));
                if (z3.g > 0.5 && z3.r >= dFront - 0.05 && z3.r < dBack + 0.06) milkSolidDist = min(milkSolidDist, max(0.0, z3.r - dFront));
              }

              if (milkSolidDist < peekMaxD) {
                float creamPeek = exp(-milkSolidDist * 38.0) * revStep(peekMaxD, 0.0, milkSolidDist);
                float veilDepth = smoothstep(0.002, peekMaxD, milkSolidDist);
                float pxScale = clamp(uResolution.y / 1000.0, 0.75, 2.0);
                vec2 radUv = (mix(0.65, 3.6, veilDepth) * pxScale) / uResolution;
                vec2 dRad = radUv * 0.7071;

                vec3 c0 = bgCenter.a > 0.5 ? bgCenter.rgb : creamBase;
                vec4 t1 = texture(uBgTex, clamp(screenUv + vec2( radUv.x, 0.0), vec2(0.002), vec2(0.998)));
                vec4 t2 = texture(uBgTex, clamp(screenUv + vec2(-radUv.x, 0.0), vec2(0.002), vec2(0.998)));
                vec4 t3 = texture(uBgTex, clamp(screenUv + vec2(0.0,  radUv.y), vec2(0.002), vec2(0.998)));
                vec4 t4 = texture(uBgTex, clamp(screenUv + vec2(0.0, -radUv.y), vec2(0.002), vec2(0.998)));
                vec4 t5 = texture(uBgTex, clamp(screenUv + vec2( dRad.x,  dRad.y), vec2(0.002), vec2(0.998)));
                vec4 t6 = texture(uBgTex, clamp(screenUv + vec2(-dRad.x,  dRad.y), vec2(0.002), vec2(0.998)));
                vec4 t7 = texture(uBgTex, clamp(screenUv + vec2( dRad.x, -dRad.y), vec2(0.002), vec2(0.998)));
                vec4 t8 = texture(uBgTex, clamp(screenUv + vec2(-dRad.x, -dRad.y), vec2(0.002), vec2(0.998)));

                vec3 s1 = t1.a > 0.5 ? t1.rgb : creamBase;
                vec3 s2 = t2.a > 0.5 ? t2.rgb : creamBase;
                vec3 s3 = t3.a > 0.5 ? t3.rgb : creamBase;
                vec3 s4 = t4.a > 0.5 ? t4.rgb : creamBase;
                vec3 s5 = t5.a > 0.5 ? t5.rgb : creamBase;
                vec3 s6 = t6.a > 0.5 ? t6.rgb : creamBase;
                vec3 s7 = t7.a > 0.5 ? t7.rgb : creamBase;
                vec3 s8 = t8.a > 0.5 ? t8.rgb : creamBase;

                vec3 gathered = (c0 * 2.0 + s1 + s2 + s3 + s4 + (s5 + s6 + s7 + s8) * 0.75) / 9.0;
                vec3 peekSrc = mix(c0, gathered, smoothstep(0.0, 0.22, veilDepth));
                vec3 peekTint = mix(peekSrc, mix(peekSrc * 0.70 + swirledAlb * 0.30, creamBase, 0.40), veilDepth * 0.85);
                float emergeMix = clamp(creamPeek * mix(1.0, 0.94, veilDepth), 0.0, 1.0);
                creamBase = mix(creamBase, peekTint, emergeMix);
              }
            }
          } else if (hitsSolid) {
            float creamPeek = exp(-frontIceDist * 26.0) * revStep(0.105, 0.0, frontIceDist);
            float veilDepth = smoothstep(0.002, 0.105, frontIceDist);
            vec3 peekTint = mix(bgCol, mix(bgCol * 0.68 + swirledAlb * 0.32, creamBase, 0.42), veilDepth * 0.45);
            creamBase = mix(creamBase, peekTint, clamp(creamPeek * 0.92, 0.0, 0.96));
          }

          // Melted wet condensed milk deepens & turns lush velvety satin where liquid glaze flows
          creamBase *= mix(vec3(1.0), vec3(0.90, 0.86, 0.84), glazeCover * (0.24 + 0.16 * isMilkBase));

          // True 100% opaque coverage on condensed-milk base: creamBase already converges smoothly
          // to uncovered toppings as depth -> 0, so NEVER fall back to translucent water iceBody!
          float milkCoverage = mix(uOpacity * thinIceFade, uOpacity, isMilkBase);
          iceBody = mix(iceBody, creamBase, clamp(milkCoverage, 0.0, mix(0.96, 1.0, isMilkBase)));
        }

        // === AUTOMATIC VOLUMETRIC BLACK KIWI SEEDS SUSPENDED INSIDE KIWI GREEN ZONES ===
        // Renders at 3 true-3D parallax depths (crisp surface specks -> softly veiled deeper seeds)
        // masked strictly by the organic dual-flavor swirl boundary so Mango+Kiwi stays clean!
        if (uKiwiA + uKiwiB > 0.01) {
          float kiwiZone = smoothstep(0.18, 0.72, mix(uKiwiA, uKiwiB, dualMix)) * (1.0 - milkCreamPocket * 0.85) * (1.0 - hangClear * 0.90) * edgeMeltFade;
          if (kiwiZone > 0.01) {
            // Subtle crushed-kiwi puree fiber micro-mottling
            iceBody *= 1.0 + (inSampFine.a - 0.5) * 0.10 * kiwiZone;

            // Layer 3: deeper veiled olive-dark seeds suspended inside the green puree
            vec3 kPos3 = icePos - V * 0.048;
            vec3 kRot3 = vec3(kPos3.x * 0.62 - kPos3.y * 0.78, kPos3.x * 0.78 + kPos3.y * 0.62, kPos3.z);
            float seedDeep = evalKiwiSeedCell(kRot3 * 13.5 + vec3(uSeedOffset * 1.9, -2.6, 4.1), 0.38, 1.15, 0.85);
            vec3 deepSeedCol = mix(iceBody * 0.30, vec3(0.036, 0.032, 0.014), 0.45);
            iceBody = mix(iceBody, deepSeedCol, clamp(seedDeep * kiwiZone * mix(0.50, 0.28, isMilkBase), 0.0, 0.58));

            // Layer 2: mid-depth softly diffused dark seeds just under the skin
            vec3 kPos2 = icePos - V * 0.022;
            vec3 kRot2 = vec3(kPos2.x * 0.80 + kPos2.y * 0.60, -kPos2.x * 0.60 + kPos2.y * 0.80, kPos2.z);
            float seedMid = evalKiwiSeedCell(kRot2 * 15.0 + vec3(-3.3, uSeedOffset * 2.3, 1.7), 0.42, 1.02, 0.52);
            vec3 midSeedCol = mix(iceBody * 0.22, vec3(0.028, 0.020, 0.010), 0.72);
            iceBody = mix(iceBody, midSeedCol, clamp(seedMid * kiwiZone * mix(0.74, 0.62, isMilkBase), 0.0, 0.78));

            // Layer 1: crisp shallow espresso-black kiwi seeds right near the frozen surface
            vec3 kPos1 = icePos - V * 0.005;
            float seedSurf = evalKiwiSeedCell(kPos1 * 13.8 + vec3(uSeedOffset * 1.1, 4.7, -1.9), 0.36, 0.96, 0.24);
            vec3 surfSeedCol = vec3(0.024, 0.015, 0.009);
            iceBody = mix(iceBody, surfSeedCol, clamp(seedSurf * kiwiZone * 0.92, 0.0, 0.94));
          }
        }

        // === GLOSSY VISCOUS MELT-SYRUP GLAZE LAYERING & BOTTOM PUDDLE ABSORPTION ===
        // Thick creeping sticky syrup layers deepen flavor saturation on the body;
        // inside crystal-clear hanging drop pouches (hangClear), keep clarity crisp & luminous like real drops!
        vec3 glazeAbsorb = mix(flvSigma * 0.42, vec3(0.24), uOpacity * 0.78);
        float glazeOpticalDepth = (glazeWave * 0.56 + glazeThick * 0.42 + bottomPoolZone * 0.40) * (1.0 - hangClear * 0.92);
        vec3 glazeTint = exp(-glazeAbsorb * glazeOpticalDepth * thinIceFade);
        iceBody *= mix(vec3(1.0), glazeTint, 0.86 * (1.0 - uOpacity * 0.50));
        // Distinct darker meniscus contour right underneath the curved leading lip of an advancing syrup wave
        float lipShade = clamp(max(0.0, -filmSlope.y) * 1.65 * glazeEdge * thinIceFade, 0.0, 0.32);
        iceBody *= (1.0 - lipShade * (1.0 - uOpacity * 0.55));
        iceBody *= mix(vec3(1.0), mix(vec3(0.92), uStainCol, 0.24), wetMem * 0.24 * (1.0 - glazeCover) * thinIceFade * (1.0 - hangClear * 0.92));

        // Jewel-clear optical water-drop refractive contour rim along the transparent lower edge (matching hanging drops!)
        float hangGlassRim = revStep(0.62, 0.14, N0dotV) * hangClear;
        vec3 dropRimTint = mix(vec3(0.46, 0.22, 0.24), uStainCol * 0.48, 0.65);
        iceBody = mix(iceBody, iceBody * dropRimTint, clamp(hangGlassRim * 0.64, 0.0, 0.66));

        // Rich colored porous pebble shading after 1/3 melt (studio lights stay locked to viewer azimuth for 360° turntable!)
        vec3 keyL = normalize(-0.66 * camR + vec3(0.0, 0.46, 0.0) + 0.59 * camH);
        vec3 keyR = normalize( 0.66 * camR + vec3(0.0, 0.42, 0.0) + 0.62 * camH);
        vec3 keyTop = normalize(-0.18 * camR + vec3(0.0, 0.78, 0.0) + 0.60 * camH);
        vec3 keyFront = normalize( 0.14 * camR + vec3(0.0, 0.34, 0.0) + 0.93 * camH);

        if (postThirdTex > 0.005) {
          // Pure colored micro-bump diffuse relief: lit upper pebble bevels glow richer, shadowed troughs deepen!
          float lIce = dot(N_ice, keyL) * 0.48 + dot(N_ice, keyTop) * 0.34 + dot(N_ice, keyR) * 0.18;
          float lBase = dot(N0, keyL) * 0.48 + dot(N0, keyTop) * 0.34 + dot(N0, keyR) * 0.18;
          float bumpRelief = clamp(lIce - lBase, -0.44, 0.44);
          float reliefGain = mix(0.88 + 0.52 * latePorous, 0.06, isMilkBase);
          iceBody *= 1.0 + bumpRelief * reliefGain * postThirdTex * thinIceFade;

          // Rich saturated flavor darkening inside tiny melted ice-crystal pores
          float wetSlushDepth = slushCavity * thinIceFade * (1.0 - hangClear * 0.94);
          vec3 creviceTint = mix(flvDeep * 0.52 + vec3(0.10), vec3(0.86, 0.83, 0.81), uOpacity * 0.82);
          iceBody = mix(iceBody, iceBody * creviceTint, clamp(wetSlushDepth * (0.42 + 0.24 * latePorous), 0.0, 0.62));

          // Crisp etched porous ice cavities & glassy translucent crystal rims once <50% melted core remains!
          if (icePorePit > 0.005 || icePoreWall > 0.005) {
            vec3 poreDeepCol = mix(iceBody * (flvDeep * 0.44 + vec3(0.06)), flvDeep * 0.42, 0.48);
            iceBody = mix(iceBody, poreDeepCol, clamp(icePorePit * 0.74 * thinIceFade, 0.0, 0.76));
            float poreLipLit = pow(clamp(dot(-icePoreDir, keyL) * 0.65 + dot(-icePoreDir, keyTop) * 0.35, 0.0, 1.0), 1.7);
            vec3 poreCrystalRim = mix(vec3(1.48, 1.44, 1.40), flvCore * 1.10 + vec3(0.36), 0.52);
            iceBody += poreCrystalRim * clamp(icePoreWall * (0.12 + 0.88 * poreLipLit) * 0.24 * thinIceFade, 0.0, 0.26);
          }
          // Subtle glassy translucent crystal highlight on raised honeycomb ridges (preserves deep jewel color!)
          if (crystalRidge > 0.005) {
            vec3 ridgeCol = mix(vec3(1.36, 1.32, 1.30), flvCore * 1.05 + vec3(0.32), 0.58);
            iceBody = mix(iceBody, max(iceBody, ridgeCol * 0.82), clamp(crystalRidge * 0.11 * thinIceFade * (1.0 - uOpacity * 0.75), 0.0, 0.14));
          }
        }

        // === INTERNAL TRAPPED AIR MICRO-BUBBLES (skip texture fetch on opaque coconut & clear hanging liquid!) ===
        if (uOpacity < 0.96 && hangLiquid < 0.99) {
          vec4 bub = texture(uBubblesTex, clamp(uvG, vec2(0.002), vec2(0.998)));
          float bubVis = clamp(bub.a * 0.92 * thinIceFade * (1.0 - uOpacity * 0.92) * (1.0 - hangLiquid * 0.94), 0.0, 0.92);
          iceBody = mix(iceBody, bub.rgb, bubVis);
        }

        // === WET GLAZE FRESNEL, SOFT SYRUPY SHEEN & SPARSE CRISP WET CRYSTAL PINPOINTS ===
        // Gently ripple glaze reflections over wet porous water-ice pebbles; keep milk/cream reflections sleek & silky!
        vec3 N_refl = normalize(mix(N_glaze, N_ice, clamp((postThirdTex * 0.36 + latePorous * 0.28) * (1.0 - isMilkBase), 0.0, 0.64)));
        vec3 R_glaze = reflect(-V, N_refl);
        vec3 R_smooth = reflect(-V, N0);
        vec3 R_glazeStudio = vec3(dot(R_glaze, camR), R_glaze.y, dot(R_glaze, camH));
        vec3 R_smoothStudio = vec3(dot(R_smooth, camR), R_smooth.y, dot(R_smooth, camH));

        float fresnel = (0.02 + 0.98 * pow(1.0 - clamp(dot(N_glaze, V), 0.0, 1.0), 4.8)) * edgeMeltFade * (0.35 + 0.65 * thinIceFade);
        float shoulderGlareTame = mix(1.0, 0.48, smoothstep(0.55, 0.95, vWorldPos.y));
        float dryFrostMatte = 1.0 - rimeMask * 0.84;
        // Keep cold condensed milk velvety matte, turning permanently glistening wet where warmed (wetMem) or as it melts!
        float milkWetness = clamp(
          max(
            smoothstep(0.18, 0.48, uMelt) * 0.74 + glazeCover * smoothstep(0.18, 0.36, uMelt) * 0.26,
            smoothstep(0.16, 0.75, wetMem) * 0.86
          ),
          0.0,
          1.0
        );
        float filmRough = mix(mix(0.10, 0.045, glazeCover) + postThirdTex * 0.155 * (1.0 - glazeCover * 0.58), 0.42 - 0.16 * milkWetness, isMilkBase);
        vec3 specWet = evalMacroStudioReflection(R_glazeStudio, filmRough) * shoulderGlareTame;
        vec3 specSatin = evalMacroStudioReflection(R_smoothStudio, 0.32) * shoulderGlareTame;

        // Dry powdery hoarfrost damps mirror-glossy studio reflections; cold condensed milk is velvety matte,
        // warming gently into a soft, micro-grain-broken wet-cream satin sheen as it melts (never plastic wrap!)
        float milkSpecScale = mix(1.0, 0.025 + 0.16 * milkWetness, isMilkBase);
        float glazeSpecBoost = (1.0 + glazeCover * 0.55 + wetMem * 0.18) * (1.0 - postThirdTex * 0.30 * (1.0 - glazeCover * 0.62)) * dryFrostMatte * milkSpecScale;
        vec3 color =
          iceBody * (1.0 - fresnel * 0.38 * dryFrostMatte * mix(1.0, 0.08, isMilkBase)) +
          specWet * (fresnel * 0.70 * glazeSpecBoost) +
          specSatin * (fresnel * 0.14 * frostFactor * (1.0 - glazeCover * 0.75) * thinIceFade * dryFrostMatte * mix(1.0, 0.18, isMilkBase));

        // Soft, slightly granular wet-cream sheen when condensed milk melts + sparse crisp micro-shard twinkle
        if (isMilkBase > 0.01) {
          float milkGrainBreak = 0.72 + 0.56 * innerGranuleFine;
          float milkBroadSheen =
            (pow(max(dot(N_glaze, safeNorm(keyL + V)), 0.0), 34.0) * 0.11 +
             pow(max(dot(N_glaze, safeNorm(keyR + V)), 0.0), 42.0) * 0.06 +
             pow(1.0 - N0dotV, 3.2) * 0.07) * milkGrainBreak;
          color += milkSheenTint * milkBroadSheen * milkWetness * isMilkBase * dryFrostMatte * edgeMeltFade;
          color += vec3(1.36, 1.32, 1.28) * milkShardSpark * 0.24 * dryFrostMatte * edgeMeltFade;
        }

        // Organic, crystal-broken frosted specular ridges along the twin molded flutes (suppressed on matte milk!)
        float fluteFade = revStep(0.40, 0.18, uMelt) * (1.0 - isMilkBase * 0.96);
        if (fluteFade > 0.002) {
          vec3 R_flute = reflect(-V, normalize(mix(N0, N_ice, 0.55)));
          float nearFluteTrack = exp(-sq((abs(vWorldPos.x) - ${X.fluteX.toFixed(4)}) / 0.064));
          float fluteBreakup = smoothstep(0.18, 0.82, innerGranuleCoarse);
          float fluteCrystalSpark = smoothstep(0.45, 0.95, innerGranuleMicro) * 0.85;
          float fluteBand = exp(-sq((abs(R_flute.x) - 0.34) / 0.056)) *
                            smoothstep(0.08, 0.24, abs(N0.x)) *
                            revStep(0.54, 0.24, abs(N0.x)) *
                            smoothstep(-0.86, -0.60, vWorldPos.y) *
                            revStep(0.88, 0.62, vWorldPos.y) *
                            nearFluteTrack * fluteFade;
          float fluteLine = fluteBand * (0.28 + 0.82 * fluteBreakup + fluteCrystalSpark + freezeVeins * 0.45);
          color += mix(vec3(1.56, 1.38, 1.34), vec3(1.68, 1.48, 1.24), warmNuance * 0.45) * fluteLine * 0.34 * edgeMeltFade * dryFrostMatte;
        }

        // Crisp sparse sparkling wet micro-crystal pinpoints across porous thawing sugar-ice
        vec3 hL = safeNorm(keyL + V);
        vec3 hR = safeNorm(keyR + V);
        vec3 hT = safeNorm(keyTop + V);
        vec3 hF = safeNorm(keyFront + V);

        float creamSmoothSpec = (1.0 - uOpacity * 0.78) * (1.0 - isMilkBase * 0.96);
        float solidIceSpec = 1.0 - hangLiquid * 0.88;
        float solidSpecScale = creamSmoothSpec * solidIceSpec;

        // Screen-space normal-variance specular AA (Toksvig / Kaplanyan): softens highlight energy
        // where curved ice pebbles vary rapidly across a pixel — crisp & juicy, never chalky or strobing!
        vec3 dNdx = dFdx(N_ice);
        vec3 dNdy = dFdy(N_ice);
        float iceNormalVar = clamp(dot(dNdx, dNdx) + dot(dNdy, dNdy), 0.0, 1.0);
        float aaExp = mix(240.0, 88.0, clamp(iceNormalVar * 3.0, 0.0, 1.0));
        float aaGain = pow(clamp(aaExp / 240.0, 0.20, 1.0), 1.45);

        float crystalGlint = 0.0;
        if (solidSpecScale > 0.002) {
          vec3 dN0x = dFdx(N);
          vec3 dN0y = dFdy(N);
          float nVar = clamp(dot(dN0x, dN0x) + dot(dN0y, dN0y), 0.0, 1.0);
          float cExp = mix(280.0, 105.0, clamp(nVar * 2.8, 0.0, 1.0));
          float cGain = pow(clamp(cExp / 280.0, 0.22, 1.0), 1.45);
          crystalGlint = (
            pow(max(dot(N, hL), 0.0), cExp) * 0.72 +
            pow(max(dot(N, hR), 0.0), cExp) * 0.62 +
            pow(max(dot(N, hT), 0.0), cExp * 1.12) * 0.68
          ) * cGain;
        }

        float ndhL_g = max(dot(N_glaze, hL), 0.0);
        float ndhR_g = max(dot(N_glaze, hR), 0.0);
        float ndhT_g = max(dot(N_glaze, hT), 0.0);

        float softGlazeW = clamp(glazeCover * 0.72 + glazeEdge * 1.25, 0.0, 1.45);
        float softGlazeSheen = softGlazeW > 0.002
          ? (pow(ndhL_g, 135.0) * 0.76 + pow(ndhR_g, 135.0) * 0.64 + pow(ndhT_g, 170.0) * 0.58) * softGlazeW * (1.0 - postThirdTex * 0.24)
          : 0.0;
        // Crisp glossy curved liquid gleam riding along the advancing lip of each creeping sticky syrup wave!
        float glazeLipGlint = glazeEdge > 0.002
          ? (pow(ndhL_g, 210.0) * 1.28 + pow(ndhR_g, 210.0) * 1.12 + pow(ndhT_g, 240.0) * 1.20) * glazeEdge * (1.0 - postThirdTex * 0.20)
          : 0.0;
        float bottomStickyGlint = bottomPoolZone > 0.002
          ? (pow(ndhL_g, 185.0) * 1.02 + pow(ndhR_g, 185.0) * 0.92 + pow(ndhT_g, 165.0) * 0.78) * bottomPoolZone
          : 0.0;

        // Crisp, flicker-free wet specular highlights on porous pebble bevels (rich color preserved, never chalky!)
        float ndhL_i = max(dot(N_ice, hL), 0.0);
        float ndhR_i = max(dot(N_ice, hR), 0.0);
        float ndhT_i = max(dot(N_ice, hT), 0.0);
        float ndhF_i = max(dot(N_ice, hF), 0.0);
        float pebbleCrest = smoothstep(0.52 - 0.08 * latePorous, 0.90 - 0.06 * latePorous, microGrain);
        float slushPinpoints = (slushFacet > 0.002 && solidSpecScale > 0.002)
          ? (pow(ndhL_i, aaExp) * 1.25 +
             pow(ndhR_i, aaExp) * 1.10 +
             pow(ndhT_i, aaExp * 1.12) * 1.15 +
             pow(ndhF_i, aaExp * 0.92) * 0.85 * postThirdTex) * aaGain * slushFacet * (0.28 + 0.72 * pebbleCrest) * (1.0 + 0.42 * latePorous)
          : 0.0;
        float crystalEdgeSparkle = (crystalRidge * 0.44 + lateShardSpark * 0.78 + icePoreWall * 0.56) *
          (pow(ndhL_i, aaExp * 0.92) * 0.95 + pow(ndhT_i, aaExp * 1.02) * 0.85 + pow(ndhR_i, aaExp * 0.92) * 0.65) * aaGain * solidSpecScale;

        // Suppress hard glossy plastic glaze bands on velvety matte condensed milk (keep subtle soft wet luster when melting!)
        float milkGlazeSpec = mix(1.0, 0.02 + 0.14 * milkWetness, isMilkBase);
        color *= 1.0 + (microGrain - 0.50) * (0.18 + 0.14 * postThirdTex + 0.14 * latePorous) * slushFacet * thinIceFade * solidSpecScale * dryFrostMatte;
        color += vec3(1.96, 1.85, 1.80) * (crystalGlint * solidSpecScale + (slushPinpoints * 1.35 + crystalEdgeSparkle * 1.45) * thinIceFade * solidSpecScale + (glazeLipGlint * 1.05 + bottomStickyGlint * 0.95) * milkGlazeSpec) * edgeMeltFade * (0.38 + 0.62 * thinIceFade) * dryFrostMatte;
        color += vec3(1.72, 1.60, 1.56) * softGlazeSheen * milkGlazeSpec * edgeMeltFade * (0.42 + 0.58 * thinIceFade) * dryFrostMatte;

        // Luminous clear glass bottom caustic crescent & crisp droplet-style pinpoint catchlights on hanging pouches!
        float hangCaustic = revStep(0.16, -0.78, N_glaze.y) * smoothstep(0.12, 0.72, N0dotV) * max(hangLiquid, hangClear) * (1.0 - uOpacity * 0.68);
        color += mix(vec3(0.82, 0.72, 0.68), uStainCol * 0.82 + vec3(0.26), 0.52) * hangCaustic * 0.62;
        if (hangClear > 0.002) {
          float hangPinSpec = (pow(ndhL_g, 220.0) * 1.15 + pow(ndhR_g, 180.0) * 0.82) * hangClear;
          color += vec3(2.4, 2.3, 2.24) * hangPinSpec * edgeMeltFade;
        }

        // Keep the luminous cloudy pink rim glow alive across translucent water ice (suppressed on opaque condensed milk!)
        float silhouetteRim = pow(1.0 - N0dotV, 5.4) * thinIceFade * (1.0 - hangClear * 0.28) * (1.0 - isMilkBase * 0.88);
        color += vec3(1.36, 0.98, 0.94) * silhouetteRim * 0.48 * dryFrostMatte;

        // === FREEZER-FRESH POWDERY HOARFROST RIME LAYER (instant melt under pointer!) ===
        if (rimeMask > 0.005 || rimeWetEdge > 0.005) {
          vec4 rTuft = texture(uNoise3D, (vMatPos * 32.0 + vec3(uSeedOffset * 1.1, 3.3, -1.7)) * INV_P8);
          float rimEdgeFuzz = pow(1.0 - N0dotV, 1.48);
          float topSnow = smoothstep(0.62, 1.04, vWorldPos.y) * 0.22;

          // Crisp spiky crystalline frost needles & high-contrast micro-fuzz (vivid popsicle glows richly underneath!)
          float needleRaw = rMicro.a * 0.58 + rFine.b * 0.42;
          float needleSpikes = pow(smoothstep(0.38, 0.92, needleRaw), 1.65);
          float microFuzz = smoothstep(0.46, 0.94, rMicro.b * 0.65 + rFine.a * 0.35);

          // Scattered crisp bright snow-crystal star-tufts heaviest along cold grazing right/left edges & shoulders!
          float tuftRaw = rTuft.b * 0.55 + rFine.b * 0.45;
          float frostTuft = pow(smoothstep(0.60, 0.91, tuftRaw), 2.35) *
                            (0.42 + 1.85 * rimEdgeFuzz + topSnow * 1.8);
          // Occasional tiny bright crisp snowflake specks across the face (matches macro hoarfrost photo!)
          float snowFlakeSpeck = pow(smoothstep(0.76, 0.96, rTuft.a * 0.52 + rFine.a * 0.48), 2.8) * rimeMask;

          // Warm backlit icy-white micro-crystals on face -> pure luminous snowy white along fuzzy grazing silhouette!
          vec3 frostSnowCol = mix(
            vec3(1.26, 1.14, 1.11),
            vec3(1.56, 1.52, 1.48),
            clamp(rimEdgeFuzz * 1.20 + needleSpikes * 0.45 + topSnow, 0.0, 1.0)
          );

          // Delicate translucent frosty base (lets vibrant strawberry-coral & berries shine vividly through!)
          // + crisp dense white needle fibers + thick snowy fuzzy rim halo!
          float faceCov = rimeMask * (0.11 + 0.36 * needleSpikes + 0.16 * microFuzz + topSnow * 0.38);
          float rimCov = rimeMask * rimEdgeFuzz * (0.58 + 0.50 * needleSpikes + 0.25 * microFuzz);
          float totalFrostCov = clamp(max(faceCov, rimCov), 0.0, 0.92);

          // Crisp twinkling dry micro-crystal pinpoints across the hoarfrost needles
          float frostSparkle = pow(smoothstep(0.76, 0.98, rMicro.a * rFine.b * 1.64), 1.9) * rimeMask;

          // Subtle wet dark-meniscus transition border right along an active melted frost shoreline.
          // On opaque condensed milk, damp the straight flute-valley rime stripe so milk's own micro-shards & frost shine!
          float milkRimeCalm = mix(1.0, 0.08, isMilkBase);
          color *= mix(1.0, 0.85, rimeWetEdge * 0.55 * milkRimeCalm);
          color = mix(color, frostSnowCol, totalFrostCov * milkRimeCalm);
          color += vec3(1.75, 1.70, 1.66) * (frostTuft * rimeMask * 0.62 + snowFlakeSpeck * 0.85 + frostSparkle * 0.58) * milkRimeCalm;
        }

        // === MELTED DARK-CHOCOLATE SYRUP STREAKS (crisp raised glossy rivulets dripping from melting chips!) ===
        if (uHasChoc > 0.5) {
          float chocRaw = texture(uChocTex, vUv).r;
          if (chocRaw > 0.015) {
            // Sample 128x128 gradient to give each melted chocolate drip a raised 3D liquid meniscus highlight!
            const float cStep = 1.0 / 128.0;
            float cL = texture(uChocTex, vUv + vec2(-cStep, 0.0)).r;
            float cR = texture(uChocTex, vUv + vec2(cStep, 0.0)).r;
            float cD = texture(uChocTex, vUv + vec2(0.0, -cStep)).r;
            float cU = texture(uChocTex, vUv + vec2(0.0, cStep)).r;
            float cNoise = texture(uNoise3D, (vMatPos * 16.0 + vec3(uSeedOffset * 0.7, -uTime * 0.02, 2.3)) * INV_P8).r;
            float cCov = smoothstep(0.032, 0.19, chocRaw + (cNoise - 0.5) * 0.024 * smoothstep(0.015, 0.12, chocRaw));
            float cThick = smoothstep(0.08, 0.42, chocRaw);

            // Subtle raised-rivulet normal tilt so thin glossy streaks catch crisp studio highlights
            vec3 cUp = safeNorm(vec3(0.0, 1.0, 0.0) - N_glaze * N_glaze.y);
            vec3 cSide = safeNorm(cross(cUp, N_glaze));
            vec3 N_choc = safeNorm(N_glaze - (cSide * (cR - cL) + cUp * (cU - cD)) * 0.65 * cCov);
            vec3 R_choc = reflect(-V, N_choc);

            // Rich translucent dark-cocoa thinning meniscus -> deep glossy dark-fudge core!
            vec3 chocThinCol = vec3(0.16, 0.050, 0.015);
            vec3 chocCoreCol = vec3(0.030, 0.009, 0.003);
            vec3 chocAlb = mix(chocThinCol, chocCoreCol, cThick);
            float cFres = 0.04 + 0.96 * pow(1.0 - clamp(dot(N_choc, V), 0.0, 1.0), 4.6);
            float cKey = clamp(dot(N_choc, safeNorm(keyL + V)), 0.0, 1.0);
            float cKeyR = clamp(dot(N_choc, safeNorm(keyR + V)), 0.0, 1.0);
            vec3 chocSpec = evalMacroStudioReflection(R_choc, 0.065) * (0.24 + 0.62 * cFres)
              + vec3(1.55, 1.38, 1.22) * (pow(cKey, 76.0) * 0.72 + pow(cKeyR, 54.0) * 0.28);
            vec3 chocLit = chocAlb * (0.76 + 0.44 * max(0.0, dot(N_choc, keyL)) + 0.20 * (1.0 - N0dotV)) + chocSpec;
            color = mix(color, chocLit, clamp(cCov * (0.92 - rimeMask * 0.35), 0.0, 0.95));
          }
        }

        // === SUPERFICIAL TAJÍN CHILI-PAPRIKA POWDER DUSTING TINT (washes away in organic vertical streaks as it melts!) ===
        if (uTajinCoat > 0.5) {
          float tajinUpper = smoothstep(0.05, 0.44, vUv.y);
          vec3 tCoord = vMatPos * vec3(2.8, 2.0, 2.8) + vec3(uSeedOffset * 0.7, -uSeedOffset * 0.35, 1.4);
          float tClump = texture(uNoise3D, tCoord * INV_P8).r;
          float tFine = texture(uNoise3D, (vMatPos * 38.0 + vec3(uSeedOffset * 1.3, 4.1, -2.3)) * INV_P8).a;
          float tMicro = texture(uNoise3D, (vMatPos * 88.0 + vec3(-2.1, uSeedOffset * 0.9, 5.7)) * INV_P8).b;
          // Coherent vertical melt streaks + wet liquid film wash the chili-powder dusting away organically!
          float tStreak = texture(uNoise3D, (vMatPos * vec3(5.6, 1.25, 5.6) + vec3(uSeedOffset * 1.1, 0.0, 2.2)) * INV_P8).g;
          float meltWash = 1.0 - smoothstep(0.18 + tStreak * 0.24, 0.42 + tStreak * 0.36, uMelt + wetMem * 0.22);
          float filmWash = 1.0 - smoothstep(0.06, 0.42, filmH) * 0.70;
          float powderMask = tajinUpper * smoothstep(0.16, 0.70, tClump * 0.70 + tFine * 0.30) * meltWash * filmWash;

          // Rich powdery guajillo-paprika chili dust with fine granular contrast & tiny warm salt-lime sparkle
          vec3 chiliDust = mix(
            vec3(0.72, 0.19, 0.018),
            vec3(0.95, 0.40, 0.045),
            clamp(tFine * 0.52 + tMicro * 0.48, 0.0, 1.0)
          );
          float dustGrain = 0.76 + 0.46 * smoothstep(0.24, 0.84, tMicro);
          float coatAlpha = clamp(powderMask * (0.36 + 0.38 * smoothstep(0.28, 0.82, tFine * 0.5 + tMicro * 0.5)), 0.0, 0.68);
          color = mix(color, chiliDust * dustGrain, coatAlpha);
        }

        // Tag postIceRT.a so Pass 6b can apply a continuous capillary surface-tension blur & contact shadow
        // strictly where uncovered berries/strawberries physically emerge from melting ice (zero effect on
        // mid-air falling fruits or studio silhouettes!):
        //   0.00 = backdrop air, 0.25 = open ice, 0.55 = contact-zone ice hugging an emerging fruit, 1.00 = solid
        float isContactIce = ((hitsSolid && frontIceDist < 0.15) || bgBlur1A > 0.02) ? 0.55 : 0.25;
        fragColor = vec4(color, isContactIce);
      }
    `}),uniforms:r}}function Dp(e,t=!1){let n=t?320:760,r=Vu(e*251+89),i=new co(1,t?8:14,t?6:10),a=new vo({transparent:!0,depthWrite:!1,depthTest:!0,vertexShader:`
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      varying float vDepthFront;

      void main() {
        vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
        vec4 mvPos = viewMatrix * wp;
        vNormalView = normalize(normalMatrix * mat3(instanceMatrix) * normal);
        vViewDir = normalize(-mvPos.xyz);
        // Camera-relative frontness (works from front, side, and 180° back orbit!)
        float centerDepth = -(viewMatrix * vec4(0.0, wp.y, 0.0, 1.0)).z;
        float relFront = centerDepth - (-mvPos.z);
        vDepthFront = clamp((relFront + 0.14) / 0.34, 0.0, 1.0);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      precision highp float;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      varying float vDepthFront;

      float revStep(float hi, float lo, float x) { return 1.0 - smoothstep(lo, hi, x); }

      void main() {
        vec3 N = normalize(vNormalView);
        vec3 V = normalize(vViewDir);
        float ndv = clamp(dot(N, V), 0.0, 1.0);

        // Air bubble inside crimson-coral ice:
        // 1) Crisp dark ruby-espresso TIR contour ring around the rim
        float darkRing = revStep(0.68, 0.36, ndv) * smoothstep(0.05, 0.30, ndv);
        // 2) Subtle bright coral-peach inner caustic on lower hemisphere
        float innerCaustic = revStep(0.2, -0.75, N.y) * smoothstep(0.22, 0.72, ndv);
        // 3) Tiny razor-sharp white studio pinpoint catchlight on upper curve
        float spec = pow(max(dot(N, normalize(vec3(-0.46, 0.62, 0.63))), 0.0), 72.0);
        float spec2 = pow(max(dot(N, normalize(vec3(0.52, 0.44, 0.73))), 0.0), 90.0);

        // Rich dark crimson-maroon TIR ring + glowing apricot-peach caustic + crisp white sparkle!
        vec3 ringCol = vec3(0.24, 0.02, 0.035);
        vec3 causticCol = vec3(1.55, 0.88, 0.68);
        vec3 specCol = vec3(2.2, 2.05, 1.95);

        float ringW = darkRing * (0.58 + 0.36 * vDepthFront);
        float causW = innerCaustic * 0.32;
        float specW = (spec * 1.15 + spec2 * 0.65) * (0.55 + 0.45 * vDepthFront);

        float alpha = clamp(ringW + causW + specW, 0.0, 0.94);
        if (alpha < 0.01) discard;

        vec3 col = (ringCol * ringW + causticCol * causW + specCol * specW) / max(0.001, ringW + causW + specW);
        gl_FragColor = vec4(col, alpha);
      }
    `}),o=new di(i,a,n);o.frustumCulled=!1;let s=[],c={melt:ud,time:0,seedOffset:e*13.7,pointerHeat:0,pointerX:0,pointerY:0},l=0,u=0;for(;l<n&&u<n*14;){u++;let e=X.yBottom+.06+r()*(X.yTop-X.yBottom-.12),t=(r()*2-1)*(X.halfWidthBottom-.035),n=-.06+r()**.68*.245;if(af(t,e,n,c)<.022)continue;let i=.0028+r()**3.6*.0155,a=1+r()*.32,o=(r()-.5)*.45;s.push({pos:new K(t,e,n),radius:i,stretchY:a,cosR:Math.cos(o),sinR:Math.sin(o)}),l++}return{mesh:o,data:s,dispose(){o.dispose(),i.dispose(),a.dispose()}}}function Op(e,t=!1,n=Jf){let r=t?68:112,i=t?48:96,a=(r+1)*(i+1),o=new Float32Array(a*3),s=new Float32Array(a*3),c=new Float32Array(a),l=new Float32Array(a*2),u=[];for(let e=0;e<=i;e++){let t=e/i;for(let n=0;n<=r;n++){let i=n/r,a=e*(r+1)+n;l[a*2]=i,l[a*2+1]=t}}for(let e=0;e<i;e++)for(let t=0;t<r;t++){let n=e*(r+1)+t,i=n+1,a=n+(r+1),o=a+1;u.push(n,i,o),u.push(n,o,a)}let d=new kr,f=new mr(o,3),p=new mr(s,3),m=new mr(c,1);f.setUsage(Le),p.setUsage(Le),m.setUsage(Le),d.setAttribute(`position`,f),d.setAttribute(`normal`,p),d.setAttribute(`aHang`,m),d.setAttribute(`uv`,new mr(l,2)),d.setIndex(u);let{material:h,uniforms:g}=Ep(n,t);function _(e){let t=ep(e);g.uOpacity.value=t.opacity,g.uIsDual.value=+!!t.isDual,g.uKiwiA.value=t.kiwiMaskA,g.uKiwiB.value=t.kiwiMaskB,g.uTajinCoat.value=+!!e.toppings.includes(`tajin`),g.uHasChoc.value=+!!e.toppings.includes(`chocolate`),g.uSigmaA.value.set(...t.sigmaA),g.uCoreA.value.set(...t.coreA),g.uMidA.value.set(...t.midA),g.uDeepA.value.set(...t.deepA),g.uCreamAlbA.value.set(...t.creamAlbedoA),g.uCreamSssA.value.set(...t.creamSssA),g.uCreamDeepA.value.set(...t.creamDeepA),g.uSigmaB.value.set(...t.sigmaB),g.uCoreB.value.set(...t.coreB),g.uMidB.value.set(...t.midB),g.uDeepB.value.set(...t.deepB),g.uCreamAlbB.value.set(...t.creamAlbedoB),g.uCreamSssB.value.set(...t.creamSssB),g.uCreamDeepB.value.set(...t.creamDeepB),g.uStainCol.value.set(...t.stainColor),R=-999}let v=new $r(d,h);v.name=`popsicle-ice`,v.frustumCulled=!1;let y=Tp(0,1),b=new $r(d,y);b.name=`popsicle-ice-back-z`,b.frustumCulled=!1;let x=Tp(1,2),S=Dp(e,t);S.mesh.frustumCulled=!1;let C={x:0,y:0,z:0,hang:0},w=new Float32Array(i+1);for(let e=0;e<=i;e++)w[e]=hd(e/i);let T=new Uint16Array(257);{let e=0;for(let t=0;t<=256;t++){let n=t/256;for(;e+1<i&&w[e+1]<=n;)e++;T[t]=e}}let E=new Float32Array(r+1),D=new Float32Array(r+1);for(let e=0;e<=r;e++){let t=e===r?0:e/r*Math.PI*2;E[e]=Math.sin(t),D[e]=Math.cos(t)}let O=new Float32Array(a*3);{let t={melt:0,time:0,seedOffset:e*13.7,pointerHeat:0,pointerX:0,pointerY:0},n=Fd(t),a=r+1;for(let e=0;e<=i;e++){let i=Rd(w[e],n),o=e*a;for(let e=0;e<r;e++){zd(E[e],D[e],n,i,t,C);let r=(o+e)*3;O[r]=C.x,O[r+1]=C.y,O[r+2]=C.z}let s=o*3,c=(o+r)*3;O[c]=O[s],O[c+1]=O[s+1],O[c+2]=O[s+2]}}d.setAttribute(`aMatPos`,new mr(O,3));let k=-999,A=-999,j=-999,M=-999,N=-1,P=-999,F=-999,I=-999,L=-999,R=-999,ee=-999,te=-999,ne=0,z=0,re=t||typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(pointer: coarse)`).matches,B=re?.04:.018,ie=re?.064:.032;function ae(e,t,n=!1){g.uTime.value=e.time,g.uMelt.value=e.melt,g.uSeedOffset.value=e.seedOffset;let{slideY:a,iceGone:l}=Md(e.melt);if(g.uSlideY.value=a,l){v.visible=!1,b.visible=!1,S.mesh.visible=!1;return}v.visible=!0,b.visible=!0;let u=e.pendantPull?e.pendantPull[0]:0,h=e.pendantPull?e.pendantPull[1]:0,_=e.pendantPull?e.pendantPull[2]:0,y=e.pendantPull?e.pendantPull[3]:0,x=e.bottomPool??1.05,T=Math.abs(e.time-A),O=e.heatGrid?e.heatGrid.version:0,re=e.melt>.18||Dd(e),ae=Math.abs(e.melt-k)>25e-5||O!==N||Math.abs(x-M)>.005||Math.abs(u-P)>.004||Math.abs(h-F)>.004||Math.abs(_-I)>.004||Math.abs(y-L)>.004||re&&(T>.034||e.pointerHeat>.015);if(n||e.seedOffset!==j||ae&&T>=B){z++,k=e.melt,A=e.time,j=e.seedOffset,M=x,N=O,P=u,F=h,I=_,L=y;let t=r+1,a=Fd(e);for(let n=0;n<=i;n++){let i=Rd(w[n],a),s=n*t;for(let t=0;t<r;t++){zd(E[t],D[t],a,i,e,C);let n=s+t,r=n*3;o[r]=C.x,o[r+1]=C.y,o[r+2]=C.z,c[n]=C.hang??0}let l=s*3,u=(s+r)*3;o[u]=o[l],o[u+1]=o[l+1],o[u+2]=o[l+2],c[s+r]=c[s]}for(let e=0;e<=i;e++){let n=e*t;if(e===0)for(let e=0;e<r;e++){let t=(n+e)*3,i=e===0?r-1:e-1,a=e+1,c=(n+i)*3,l=(n+a)*3,u=o[l]-o[c],d=o[l+1]-o[c+1],f=Math.abs(u)>1e-4?J(d/u,-1.65,1.65):0,p=1/Math.hypot(f,1);s[t]=f*p,s[t+1]=-p,s[t+2]=0}else if(e===i)for(let e=0;e<r;e++){let t=(n+e)*3;s[t]=0,s[t+1]=1,s[t+2]=0}else{let i=(e-1)*t,a=(e+1)*t;for(let e=0;e<r;e++){let t=(n+e)*3,c=e===0?r-1:e-1,l=e+1,u=(n+c)*3,d=(n+l)*3,f=(i+e)*3,p=(a+e)*3,m=o[d]-o[u],h=o[d+1]-o[u+1],g=o[d+2]-o[u+2],_=o[p]-o[f],v=o[p+1]-o[f+1],y=o[p+2]-o[f+2],b=h*y-g*v,x=g*_-m*y,S=m*v-h*_,C=Math.hypot(b,x,S);if(C>1e-7){let e=1/C;b*=e,x*=e,S*=e}else b=0,x=0,S=1;s[t]=b,s[t+1]=x,s[t+2]=S}}let a=n*3,c=(n+r)*3;s[c]=s[a],s[c+1]=s[a+1],s[c+2]=s[a+2]}f.needsUpdate=!0,p.needsUpdate=!0,m.needsUpdate=!0,(n||R<-100)&&d.computeBoundingSphere()}let oe=Math.abs(e.time-ee);if(g.uOpacity.value<.96&&(n||t!==te||oe>=ie&&(Math.abs(e.melt-R)>.0018||e.pointerHeat>.02))){R=e.melt,ee=e.time,te=t;let n=Math.floor(S.data.length*J(t,0,1)),r=S.mesh.instanceMatrix.array,i=0;for(let t=0;t<n;t++){let n=S.data[t],o=n.pos.y+a,s=Y(.01,.045,af(n.pos.x,o,n.pos.z,e));if(s<=.001)continue;let c=n.radius*s,l=c*n.stretchY,u=i*16;r[u]=n.cosR*c,r[u+1]=n.sinR*c,r[u+2]=0,r[u+3]=0,r[u+4]=-n.sinR*l,r[u+5]=n.cosR*l,r[u+6]=0,r[u+7]=0,r[u+8]=0,r[u+9]=0,r[u+10]=c,r[u+11]=0,r[u+12]=n.pos.x,r[u+13]=o,r[u+14]=n.pos.z,r[u+15]=1,i++}ne=i,S.mesh.count=i,S.mesh.instanceMatrix.needsUpdate=!0}S.mesh.visible=ne>0&&g.uOpacity.value<.96}function oe(e,t,n,a){let c=(e%1+1)%1,l=J(t,0,1),u=c*r,d=Math.floor(u),f=Math.min(r,d+1),p=u-d,m=T[l*256|0];for(;m+1<i&&w[m+1]<=l;)m++;for(;m>0&&w[m]>l;)m--;let h=m+1,g=Math.max(1e-5,w[h]-w[m]),_=J((l-w[m])/g,0,1),v=r+1,y=(m*v+d)*3,b=(m*v+f)*3,x=(h*v+d)*3,S=(h*v+f)*3,C=(1-p)*(1-_),E=p*(1-_),D=(1-p)*_,O=p*_;n.set(o[y]*C+o[b]*E+o[x]*D+o[S]*O,o[y+1]*C+o[b+1]*E+o[x+1]*D+o[S+1]*O,o[y+2]*C+o[b+2]*E+o[x+2]*D+o[S+2]*O),a.set(s[y]*C+s[b]*E+s[x]*D+s[S]*O,s[y+1]*C+s[b+1]*E+s[x+1]*D+s[S+1]*O,s[y+2]*C+s[b+2]*E+s[x+2]*D+s[S+2]*O).normalize()}function se(){d.dispose(),h.dispose(),y.dispose(),x.dispose(),S.dispose()}return{iceMesh:v,backZMesh:b,bubblesMesh:S.mesh,solidWorldZMat:x,uniforms:g,get meshVersion(){return z},setRecipe:_,update:ae,sampleLiveSurface:oe,dispose:se}}var kp=64,Ap=63,jp=128,Mp=128,Np=127;function Pp(n){let r=4096,i=16384,a=new Float32Array(r),s=new Float32Array(r),c=new Float32Array(r),u=new Float32Array(r),d=new Float32Array(i),f=new Float32Array(i),p=new Float32Array(r),m=new Float32Array(r),h=new Float32Array(64),g=!1,_=!1,v=new Uint8Array(r*4),y=new ni(v,64,kp,w,l);y.wrapS=e,y.wrapT=t;let b=new Uint8Array(i),x=new ni(b,128,128,D,l);x.wrapS=e,x.wrapT=t,x.minFilter=o,x.magFilter=o,x.generateMipmaps=!1,x.unpackAlignment=1,x.needsUpdate=!0,y.minFilter=o,y.magFilter=o,y.generateMipmaps=!1;let S=16384,C=new Float32Array(S),T=new Float32Array(S),E=new Float32Array(S),O=new Float32Array(S),k=new Float32Array(S),A=new Uint8Array(S),j=new ni(A,jp,Mp,D,l);j.wrapS=e,j.wrapT=t,j.minFilter=o,j.magFilter=o,j.generateMipmaps=!1,j.unpackAlignment=1;let M=new Float32Array(64),N=new Float32Array(64),P=new Float32Array(64);for(let e=0;e<64;e++){let t=e/64*Math.PI*2;M[e]=t,N[e]=Math.sin(t),P[e]=Math.cos(t)}let F=n*19.7;for(let e=0;e<kp;e++){let t=e/63;for(let n=0;n<64;n++){let r=N[n],i=P[n],a=Gu(r*3.4+F,t*4.2,i*3.4,3),o=Gu(r*9.5+F*1.6,t*11.5,i*9.5,2);p[e*64+n]=a*.68+o*.32}}for(let e=0;e<Mp;e++){let t=hd(e/127),n=Math.max(.05,gd(t)),r=Y(.8,.99,t),i=Y(.12,.012,t),a=Y(.06,.14,t)*Y(.93,.8,t);for(let o=0;o<jp;o++){let s=e*jp+o,c=o/jp*Math.PI*2,l=Math.sin(c),u=Math.cos(c),d=Math.abs(l),f=Y(.24,.58,Math.abs(u)),p=Gu(l*4.5+F*1.3,t*5.4,u*4.5,3),m=Gu(l*14.5+F*2.1,t*16.5,u*14.5,2),h=J(p*.58+m*.42,0,1);E[s]=h;let g=Y(.56,.94,d),_=Math.max(g,r,i*(.62+.38*d)),v=Math.sign(l)*d**(2/3.15)*n,y=(p-.5)*.034,b=Math.abs(v+y),x=Math.abs(b-X.fluteX),S=Math.exp(-((x/.035)**2))*a*f,C=Math.exp(-((Math.abs(v+y)/.118)**3)),w=Y(.195,.255,b),T=J(Math.max(C,w)*(1-S*.96),0,1)*f,D=J(Math.max(_,T*.88)*(1-S*.92),0,1);O[s]=D,k[s]=J(.86-D*.64+S*.24-(1-h)*.28,0,1)}}for(let e=0;e<kp;e++)for(let t=0;t<64;t++){let n=(t-1+64)%64,r=(t+1)%64;m[e*64+t]=p[e*64+r]-p[e*64+n]}let I=0,L=.92;function R(){let e=0;for(let t=0;t<S;t++){let n=J(C[t],0,1);A[t]=Math.round(n*255),e+=n}L=e/S,j.needsUpdate=!0}function ee(e,t,n,r,i){let a=t-1,o=(r%1+1)%1,s=J(i,0,1),c=o*t,l=s*(n-1),u=Math.floor(c),d=u&a,f=d+1&a,p=Math.min(n-1,Math.floor(l)),m=Math.min(n-1,p+1),h=c-u,g=l-p,_=p*t,v=m*t,y=e[_+d]*(1-h)+e[_+f]*h,b=e[v+d]*(1-h)+e[v+f]*h;return y*(1-g)+b*g}function te(e,t){return ee(C,jp,Mp,e,t)}function ne(){for(let e=0;e<kp;e++){let t=Math.min(127,e*2);for(let n=0;n<64;n++){let r=e*64+n,i=t*jp+(n*2&Np),o=p[r],s=J(1-C[i],0,1),c=.014+.02*(1-o);a[r]=c+s*.11,u[r]=J(c*.8+s*.42,0,.55)}}}function z(e){if(e>=.18)C.fill(0);else{let t=.22+J((e-ud)/(fd-ud),0,1)*.98;for(let e=0;e<S;e++){let n=(k[e]-t)/.44+.56;C[e]=J(n,0,1)}}if(R(),I=e<=.215?0:J(Y(pd,.62,e),0,1),e>.18){let t=J((e-fd)/.44,0,1),r=Y(fd,pd+.08,e);for(let e=0;e<kp;e++){let i=e/63,o=Y(.18,.01,i)*t*.55;for(let s=0;s<64;s++){let c=e*64+s,l=M[s],d=p[c],f=.5+.5*Math.sin(l*2+n*1.7+d*3.2),m=.5+.5*Math.cos(l*3-n*2.3+i*2.5),h=J(.86-t*(.58+.34*f+.16*m),.04,.94),g=Y(h-.07,h+.09,i),_=(i-h)/.065,v=Math.exp(-_*_)*(.45+.55*f),y=(g*(.34+.28*m)+v*.42+o)*r;a[c]=J(.03+y*(.82+.32*(1-d)),0,1.35),u[c]=J(g*.78+v*.85+o,0,.95)}}}else ne(),g&&=(d.fill(0),f.fill(0),b.fill(0),x.needsUpdate=!0,!1);h.fill(0),le()}function re(e,t,n,r){let i=(e%1+1)%1,a=J(t,0,1),o=r*.72,s=r*1.12,c=Math.ceil(o*jp)+1,l=Math.ceil(s*Mp)+1,u=Math.floor(i*jp)%jp,d=Math.min(127,Math.floor(a*127)),f=0,p=0;for(let e=-l;e<=l;e++){let t=d+e;if(t<0||t>=Mp)continue;let r=e/(s*Mp),i=r*r;if(!(i>1.35))for(let e=-c;e<=c;e++){let r=e/(o*jp),a=r*r+i;if(a>1.35)continue;let s=(u+e+jp)%jp,c=t*jp+s,l=C[c];if(l<=.002)continue;let d=(E[c]-.5)*.36,m=Math.sqrt(a)+d*.42;if(m>=1)continue;let h=1-m*m,g=h*h,_=Math.min(l,g*n);_>.001&&(C[c]=l-_,f+=_,p++)}}return f>.004&&ae(i,a,Math.min(.34,f/Math.max(8,p*.35)*.32),2),p>0?f/Math.max(10,Math.sqrt(p)*3.2):0}function B(e,t,n,r,i=.92,a=.068,o=!0){let s=n-e;s>.5&&--s,s<-.5&&(s+=1);let c=r-t,l=Math.hypot(s*1.4,c),u=J(Math.ceil(l/.018),1,10),d=[],f=!1;for(let n=1;n<=u;n++){let r=n/u,o=(e+s*r+1)%1,l=J(t+c*r,.01,.99),p=re(o,l,i,a);p>.008&&(f=!0,d.push({u:o,v:l,melted:p}))}return f&&(R(),o&&le()),d}function ie(e,t){return ee(a,64,kp,e,t)}function ae(e,t,n,r=2){let i=(e%1+1)%1,o=J(t,0,1),s=Math.floor(i*64)%64,c=Math.min(63,Math.floor(o*63)),l=r*r+.5;for(let e=-r;e<=r;e++){let t=c+e;if(!(t<0||t>=kp))for(let i=-r;i<=r;i++){let o=i*i+e*e;if(o>l)continue;let c=Math.exp(-o/(r*.9+.5)),d=(s+i+64)%64,f=t*64+d;a[f]=Math.min(1.4,a[f]+n*c),u[f]=Math.min(1,u[f]+n*c*1.4)}}_=!0}function oe(){g&&=(d.fill(0),f.fill(0),b.fill(0),x.needsUpdate=!0,!1)}function se(e,t,n,r=1){if(n<=1e-5)return;let i=(e%1+1)%1,o=J(t,0,1),s=i*128,c=o*127,l=Math.floor(s)&127,f=Math.min(127,Math.floor(c)),p=Math.max(1,r),m=1/(p*p*.52+.28);for(let e=-p;e<=p;e++){let t=f+e;if(t<0||t>=128)continue;let r=t-c;for(let e=-p;e<=p;e++){let i=l+e+128&127,a=i-s;a>64&&(a-=128),a<-64&&(a+=128);let o=a*a*1.45+r*r*.85;if(o>p*p+.65)continue;let c=Math.exp(-o*m),u=t*128+i;d[u]=Math.min(1.15,d[u]+n*c)}}let h=Math.floor(i*64)&Ap,v=Math.min(63,Math.floor(o*63))*64+h;a[v]=Math.min(1.4,a[v]+n*.12),u[v]=Math.min(1,u[v]+n*.45),g=!0,_=!0}function ce(e,t){for(let n=0;n<kp;n++){let r=n>0?n-1:0,i=n<63?n+1:63,a=n*64,o=r*64,s=i*64;for(let n=0;n<64;n++){let r=n-1&Ap,i=n+1&Ap,c=e[a+n],l=e[s+n],u=e[o+n],d=e[a+r],f=e[a+i];t[a+n]=c*.4+(l+u+d+f)*.15}}}function le(){ce(a,c);for(let e=0;e<kp;e++){let t=e>0?e-1:0,n=e<63?e+1:63,r=e*64,i=t*64,a=n*64;for(let e=0;e<64;e++){let t=e-1&Ap,n=e+1&Ap,o=r+e,s=c[o],l=c[a+t],d=c[a+e],f=c[a+n],p=c[r+t],m=c[r+n],h=c[i+t],g=c[i+e],_=c[i+n],y=(f+2*m+_-(l+2*p+h))*.125,b=(l+2*d+f-(h+2*g+_))*.125,x=o*4;v[x]=J(Math.round(s*255),0,255),v[x+1]=J(Math.round((.5+J(y*3.4,-.5,.5))*255),0,255),v[x+2]=J(Math.round((.5+J(b*3.4,-.5,.5))*255),0,255),v[x+3]=J(Math.round(u[o]*255),0,255)}}y.needsUpdate=!0}function ue(){a.fill(0),u.fill(0),d.fill(0),f.fill(0),b.fill(0),x.needsUpdate=!0,g=!1,h.fill(0),I=0,z(ud)}function de(){ue()}function fe(e,t,n){if(h.fill(0),t<=0)return;let{yTop:o,yBot:c,iceGone:l}=Md(e.melt);if(l){I=1;return}let v=(1+e.melt*2.4)*n,y=Math.min(.033,t),w=X.halfWidthBottom*(1-J(e.melt,0,1)*.45),D=e.pointerHeat>.01,k=e.heatGrid,F=k!==void 0&&k.hasHeat,R=e.melt>=fd;if(R){let t=F&&k?k.minX:99,l=F&&k?k.maxX:-99,_=F&&k?k.minY:99,S=F&&k?k.maxY:-99,C=e.time*.42,T=.08+.92*Y(fd-.015,pd+.04,e.melt);for(let r=0;r<kp;r++){let i=r/63,d=c+(o-c)*i,f=Y(.42,.95,i),m=r*64,h=D&&Math.abs(d-e.pointerY)<.5,g=F&&d>=_&&d<=S;for(let r=0;r<64;r++){let o=m+r,c=.0045;if(f>0){let e=M[r],t=.5+.5*Math.sin(C+e*2+p[o]*4.8),n=.5+.5*Math.cos(C*.68-e*3+i*3.6),a=(t*.62+n*.38)**1.55;c+=f*(.016+.036*a)}let _=c*T*v*(.68+.64*(1-p[o]));if(h||g){let i=N[r]*w;if(h&&(e.pointerZ!==void 0&&Math.abs(e.pointerZ)>.02?P[r]*e.pointerZ>-.04:P[r]>-.15)){let t=i-e.pointerX,r=d-e.pointerY,a=t*t+r*r;if(a<.24){let t=Math.exp(-a/.056)*e.pointerHeat;_+=t*.56*n,u[o]=Math.min(1,u[o]+t*1.6*y)}}if(g&&i>=t&&i<=l){let t=kd(i,d,e,P[r]*X.halfDepth);t>.02&&(_+=t*.095*n,u[o]=Math.min(1,u[o]+t*.48*y))}}let b=Math.min(1.48,a[o]+_*y);a[o]=b,s[o]=b}}let E=3.25*(.85+e.melt*.78);for(let e=0;e<kp;e++){let t=.45+.55*Y(1,.76,e/63),n=e*64,r=(e-1)*64,i=(e<63?e+1:e)*64;for(let o=0;o<64;o++){let c=n+o,l=a[c];if(l<=.002)continue;let d=o-1&Ap,f=o+1&Ap,g=u[c],_=l-.21*(.72+.52*p[c])*(1-g*.45);if(_>0){let n=Math.min(_,1.2)**2.15*(.54+.96*(1-p[c]))*(1+g*.88),i=E*t*n*y,a=Math.min(l*.24,_*.34);if(i>a&&(i=a),s[c]-=i,e>0){let e=r+d,t=r+o,n=r+f,a=J((u[n]-u[e])*.35+-m[c]*.68,-.34,.34),l=Math.max(.06,.14+a*.42),p=Math.max(.06,.14-a*.42),h=1-p-l;s[e]+=i*p,s[t]+=i*h,s[n]+=i*l}else h[o]+=i}let v=a[n+d]+a[n+f]-2*l,b=e>0?a[r+o]:l,x=a[i+o]+b-2*l,S=Y(.06,.32,l),C=J((.3*v+.04*x)*S*y,-l*.12,.12);s[c]+=C}}let O=Math.exp(-y*.045);for(let e=0;e<r;e++){let t=J(s[e],0,1.45);a[e]=t,u[e]=Math.max(u[e]*O,Y(.1,.42,t))}if(g){f.set(d);let t=(2.45+e.melt*2.85)*n;for(let e=0;e<128;e++){let n=.5+.5*Y(1,.78,e/127),r=e*128,i=(e-1)*128,o=(e>>1)*64;for(let s=0;s<128;s++){let c=r+s,l=d[c];if(l<=.042)continue;let p=s>>1,h=o+p,g=Y(.042,.38,l),_=.55+1.25*Y(.06,.5,a[h]),v=Math.min(l*.42,t*n*_*l*g*y);if(f[c]-=v,e>0){let e=s-1&127,t=s+1&127,n=p-1&Ap,r=p+1&Ap,a=J((u[o+r]-u[o+n])*.22+-m[h]*.36,-.25,.25),c=J(.02+a*.14,0,.13),l=J(.02-a*.14,0,.13),d=1-l-c,g=v*.988;f[i+e]+=g*l,f[i+s]+=g*d,f[i+t]+=g*c}}}let r=Math.exp(-y*.01),o=!1;for(let e=0;e<i;e++){let t=J(f[e]*r,0,1.15);d[e]=t,t>.006&&(o=!0),b[e]=t>=1?255:Math.round(t*255)}g=o,x.needsUpdate=!0}}if(L>0){T.set(C);let r=.24*(1+J(e.pointerHeat,0,1)*2.2)*n*t,i=0;for(let e=0;e<Mp;e++){let n=e>0?e-1:0,o=e<127?e+1:127,s=e*jp,c=n*jp,l=o*jp,u=Math.min(63,e>>1)*64;for(let e=0;e<jp;e++){let n=s+e,o=T[n];if(o<=0)continue;let d=e-1&Np,f=e+1&Np,p=(+(T[s+d]<.35)+ +(T[s+f]<.35)+ +(T[c+e]<.35)+ +(T[l+e]<.35))*.42,m=.58+1.05*O[n]+p*.8,h=R?a[u+(e>>1)]:0,g=R?Y(.14,.38,h)*.48*t:0,_=1.18-.36*E[n],v=o-(r*m*_+g);if(v>.008){let e=v<1?v:1;C[n]=e,A[n]=Math.round(e*255),i+=e}else C[n]=0,A[n]=0}}L=i/S,L<.006&&(C.fill(0),A.fill(0),L=0),j.needsUpdate=!0}if(R){let n=0;for(let e=0;e<64;e++)n+=h[e];let r=Y(.08,.005,L)*Y(pd-.015,pd+.06,e.melt);I=J(I+(n*.018+t*.0025*v)*r,0,1),le(),_=!1}else _&&=(le(),!1)}function pe(){y.dispose(),j.dispose(),x.dispose()}return ue(),{texture:y,rimeTexture:j,chocTexture:x,bottomFlux:h,get stickWetness(){return I},get avgRime(){return L},sampleThickness:ie,sampleRime:te,meltFrostSegment:B,syncRimeToMelt:z,deposit:ae,depositChocolate:se,clearChocolate:oe,reset:de,update:fe,dispose:pe}}var Fp=`
  float sq(float x) { return x * x; }
  float revStep(float hi, float lo, float x) { return 1.0 - smoothstep(lo, hi, x); }
  vec3 safeNorm(vec3 v) { return v * inversesqrt(max(dot(v, v), 1e-8)); }
`,Ip={sag:.54,stretch:1.51,edgeBlur:1.2,shadow:.44,shadowBlur:1.05,rimDark:.48,size:1,bottomPool:dd,dripRate:.76,bottomDrops:10},Lp=520,Rp=1200,zp=180,Bp=96,Vp=96;function Hp(e){return new vo({transparent:!0,blending:5,blendEquation:100,blendSrc:201,blendDst:201,blendEquationAlpha:100,blendSrcAlpha:201,blendDstAlpha:201,depthTest:!0,depthWrite:!1,side:2,uniforms:{uResolution:e.uResolution,uDropSag:e.uDropSag,uDropStretch:e.uDropStretch,uDropSize:e.uDropSize},vertexShader:`
      // aCenter = xyz world position on live ice surface
      // aNormal = xyz outward ice surface normal
      // aParams = (worldRadius, aspectY, plumpness, juiceTint)
      // aMotion = (tiltAngleRad, wobbleAmt, gravitySag)
      attribute vec3 aCenter;
      attribute vec3 aNormal;
      attribute vec4 aParams;
      attribute vec3 aMotion;

      uniform vec2 uResolution;
      uniform float uDropSag;
      uniform float uDropStretch;
      uniform float uDropSize;

      varying vec2 vLocal;
      varying float vRadiusPx;
      varying float vPlumpness;
      varying float vJuiceTint;
      varying float vVisibility;
      varying float vSag;

      void main() {
        float r = aParams.x * uDropSize;
        float baseAspectY = aParams.y;
        float plumpness = aParams.z;
        float juiceTint = aParams.w;
        float tilt = aMotion.x;
        float wobble = aMotion.y;
        float rawSag = aMotion.z;

        vLocal = position.xy * 2.0; // [-1, 1]
        vPlumpness = plumpness;
        vJuiceTint = juiceTint;
        vSag = clamp(rawSag * uDropSag, 0.0, 1.65);

        if (r < 0.0004) {
          vVisibility = 0.0;
          vRadiusPx = 0.0;
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          return;
        }

        vec3 V = normalize(cameraPosition - aCenter);
        float ndv = dot(normalize(aNormal), V);

        vVisibility = smoothstep(-0.22, 0.06, ndv);
        if (vVisibility <= 0.001) {
          vRadiusPx = 0.0;
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          return;
        }

        // Grazing silhouette drops clear the curved ice shoulder smoothly without hard vertical depth slicing
        float rimBias = mix(r * 3.4, r * 0.68, smoothstep(-0.08, 0.48, ndv));
        vec3 worldCenter = aCenter + aNormal * (r * 0.20) + V * rimBias;
        vec4 mvCenter = viewMatrix * vec4(worldCenter, 1.0);

        float projScaleY = projectionMatrix[1][1];
        vRadiusPx = max(1.4, (r * projScaleY * (0.5 * uResolution.y)) / max(0.25, -mvCenter.z));

        // Gravity-heavy teardrop vertical elongation scales smoothly with uDropStretch & per-drop sag weight!
        float stretchWeight = 0.28 + 0.72 * clamp(rawSag, 0.0, 1.25);
        float aspectY = max(0.92, baseAspectY * (1.0 + (uDropStretch - 1.0) * stretchWeight));

        // Generous quad padding guarantees bottom-heavy teardrop bellies NEVER clip at quad bounds
        float rx = r * 1.64 * (1.0 - wobble * 0.14);
        float ry = r * 1.60 * aspectY * (1.0 + wobble * 0.14);

        vec2 localOff = vec2(position.x * 2.0 * rx, position.y * 2.0 * ry);
        // Align elongated sliding droplet & rivulet trail along its actual meandering flow direction!
        float ct = cos(tilt);
        float st = sin(tilt);
        vec2 rotOff = vec2(localOff.x * ct - localOff.y * st, localOff.x * st + localOff.y * ct);
        rotOff.y -= r * (aspectY - 1.0) * 0.24;

        mvCenter.xy += rotOff;
        gl_Position = projectionMatrix * mvCenter;
      }
    `,fragmentShader:`
      precision highp float;

      varying vec2 vLocal;
      varying float vRadiusPx;
      varying float vPlumpness;
      varying float vJuiceTint;
      varying float vVisibility;
      varying float vSag;

      void main() {
        vec2 p = vLocal;
        float s = vSag;

        // C-infinity boundary-preserving Mobius gravity warp on [-1, 1]:
        // Shifts the dome peak & center of mass LOWER into a heavy hanging belly while lengthening the upper taper!
        float shift = clamp(0.28 * s, 0.0, 0.44);
        float py = (p.y + shift) / (1.0 + shift * p.y);

        // Teardrop width profile: narrower clinging upper shoulder/tail, fuller heavier lower belly
        float topT = clamp(py, 0.0, 1.0);
        float botT = clamp(-py, 0.0, 1.0);
        float taperX = 1.0 + s * (0.48 * topT + 0.28 * topT * topT) - s * 0.15 * botT * (1.0 - 0.35 * botT);

        // 1.12 horizontal pad scale guarantees d2 >= 1 before |vLocal.x| = 1 even at max sag
        vec2 q = vec2(p.x * 1.12 * taperX, py);
        float d2 = dot(q, q);
        if (d2 >= 1.0) discard;

        // C1-smooth cubic metaball kernel -> continuous liquid bridges & smooth gravity-weighted domes!
        float m = 1.0 - d2;
        float phi = m * m * m * vVisibility;

        gl_FragColor = vec4(phi, phi * vRadiusPx, phi * vPlumpness, phi * vJuiceTint);
      }
    `})}function Up(e,t=!1){return new vo({defines:t?{MOBILE_FAST:1}:{},depthTest:!1,depthWrite:!1,uniforms:{uSceneTex:e.uSceneTex,uDropFieldTex:e.uDropFieldTex,uHasDropField:{value:0},uResolution:e.uResolution,uEdgeSoftness:e.uEdgeSoftness,uShadowStrength:e.uShadowStrength,uShadowBlur:e.uShadowBlur,uRimDark:e.uRimDark,uDropSigma:e.uDropSigma,uDropCreamColor:e.uDropCreamColor,uDropOpacity:e.uDropOpacity,uShadowTint:e.uShadowTint,uStainColor:e.uStainColor},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,fragmentShader:`
      precision highp float;

      uniform sampler2D uSceneTex;
      uniform sampler2D uDropFieldTex;
      uniform float uHasDropField;
      uniform vec2 uResolution;
      uniform float uEdgeSoftness;
      uniform float uShadowStrength;
      uniform float uShadowBlur;
      uniform float uRimDark;
      uniform vec3 uDropSigma;
      uniform vec3 uDropCreamColor;
      uniform float uDropOpacity;
      uniform vec3 uShadowTint;
      uniform vec3 uStainColor;

      varying vec2 vUv;

      const float ISO_THRESH = 0.34;
      ${Fp}

      float evalDomeHeightPx(vec4 f) {
        float phi = f.r;
        float e = max(0.0, phi - ISO_THRESH);
        if (e <= 0.0) return 0.0;
        float invPhi = 1.0 / max(phi, 0.0001);
        float rEff = f.g * invPhi;
        float plump = clamp(f.b * invPhi, 0.22, 1.0);
        // Tall convex dome for plump drops; delicate lower-profile wet meniscus for thin rivulet trails!
        float dome = sqrt(e / (e + 0.42));
        return rEff * dome * (0.26 + 0.62 * plump);
      }

      void main() {
        vec4 baseSample = texture2D(uSceneTex, vUv);
        vec3 baseScene = baseSample.rgb;
        float baseTag = baseSample.a;

        vec2 tx = 1.0 / uResolution;
        float pxScale = clamp(uResolution.y / 1000.0, 0.65, 2.4);

        // === CAPILLARY SURFACE-TENSION MENISCUS WHERE UNCOVERED BERRY/FRUIT MEETS MELTING ICE ===
        // postIceRT.a tags: 0.00 = studio air, 0.25 = open ice, 0.55 = contact-zone ice, 1.00 = uncovered solid.
        // Fast probe skips >94% of pixels; seam pixels use a symmetric C∞ Gaussian bell (4 * sFrac * iFrac)
        // with zero discontinuity across the 1px boundary and zero studio-air bleed!
        if (baseTag > 0.42) {
          bool isSolidPx = baseTag > 0.78;
          vec2 r1 = (2.0 * pxScale) * tx;
          vec2 pR = (6.2 * pxScale) * tx;

          vec4 c0 = texture2D(uSceneTex, vUv + vec2( r1.x,  r1.y));
          vec4 c1 = texture2D(uSceneTex, vUv + vec2(-r1.x,  r1.y));
          vec4 c2 = texture2D(uSceneTex, vUv + vec2( r1.x, -r1.y));
          vec4 c3 = texture2D(uSceneTex, vUv + vec2(-r1.x, -r1.y));

          #ifdef MOBILE_FAST
          float oppProbe = 0.0;
          if (isSolidPx) {
            oppProbe += ((c0.a > 0.40 && c0.a < 0.72) ? 1.0 : 0.0) + ((c1.a > 0.40 && c1.a < 0.72) ? 1.0 : 0.0)
                      + ((c2.a > 0.40 && c2.a < 0.72) ? 1.0 : 0.0) + ((c3.a > 0.40 && c3.a < 0.72) ? 1.0 : 0.0);
          } else {
            oppProbe += ((c0.a > 0.78) ? 1.0 : 0.0) + ((c1.a > 0.78) ? 1.0 : 0.0)
                      + ((c2.a > 0.78) ? 1.0 : 0.0) + ((c3.a > 0.78) ? 1.0 : 0.0);
          }
          if (oppProbe > 0.01) {
            vec4 p0 = texture2D(uSceneTex, vUv + vec2( pR.x,   0.0));
            vec4 p1 = texture2D(uSceneTex, vUv + vec2(-pR.x,   0.0));
            vec4 p2 = texture2D(uSceneTex, vUv + vec2(  0.0,  pR.y));
            vec4 p3 = texture2D(uSceneTex, vUv + vec2(  0.0, -pR.y));

            vec3 blurSum = baseScene * 1.15;
            float wSum = 1.15;
            float sSum = isSolidPx ? 1.15 : 0.0;
            float iSum = isSolidPx ? 0.0 : 1.15;

            if (c0.a > 0.15) { blurSum += c0.rgb * 1.00; wSum += 1.00; if (c0.a > 0.78) sSum += 1.00; else if (c0.a > 0.40) iSum += 1.00; }
            if (c1.a > 0.15) { blurSum += c1.rgb * 1.00; wSum += 1.00; if (c1.a > 0.78) sSum += 1.00; else if (c1.a > 0.40) iSum += 1.00; }
            if (c2.a > 0.15) { blurSum += c2.rgb * 1.00; wSum += 1.00; if (c2.a > 0.78) sSum += 1.00; else if (c2.a > 0.40) iSum += 1.00; }
            if (c3.a > 0.15) { blurSum += c3.rgb * 1.00; wSum += 1.00; if (c3.a > 0.78) sSum += 1.00; else if (c3.a > 0.40) iSum += 1.00; }

            if (p0.a > 0.15) { blurSum += p0.rgb * 0.56; wSum += 0.56; if (p0.a > 0.78) sSum += 0.56; else if (p0.a > 0.40) iSum += 0.56; }
            if (p1.a > 0.15) { blurSum += p1.rgb * 0.56; wSum += 0.56; if (p1.a > 0.78) sSum += 0.56; else if (p1.a > 0.40) iSum += 0.56; }
            if (p2.a > 0.15) { blurSum += p2.rgb * 0.56; wSum += 0.56; if (p2.a > 0.78) sSum += 0.56; else if (p2.a > 0.40) iSum += 0.56; }
            if (p3.a > 0.15) { blurSum += p3.rgb * 0.56; wSum += 0.56; if (p3.a > 0.78) sSum += 0.56; else if (p3.a > 0.40) iSum += 0.56; }

            vec3 seamBlur = blurSum / wSum;
            float sFrac = sSum / wSum;
            float iFrac = iSum / wSum;
            float seamBell = clamp(4.0 * sFrac * iFrac, 0.0, 1.0);
            baseScene = mix(baseScene, seamBlur, smoothstep(0.0, 0.92, seamBell) * 0.95);
            float shadowBell = pow(seamBell, 1.45);
            vec3 creaseTint = mix(vec3(0.36, 0.34, 0.34), uShadowTint, 0.78);
            baseScene = mix(baseScene, baseScene * creaseTint, shadowBell * 0.46);
          }
          #else
          vec2 r2 = (4.2 * pxScale) * tx;
          vec4 p0 = texture2D(uSceneTex, vUv + vec2( pR.x,   0.0));
          vec4 p1 = texture2D(uSceneTex, vUv + vec2(-pR.x,   0.0));
          vec4 p2 = texture2D(uSceneTex, vUv + vec2(  0.0,  pR.y));
          vec4 p3 = texture2D(uSceneTex, vUv + vec2(  0.0, -pR.y));

          float oppProbe = 0.0;
          if (isSolidPx) {
            oppProbe += ((p0.a > 0.40 && p0.a < 0.72) ? 1.0 : 0.0) + ((p1.a > 0.40 && p1.a < 0.72) ? 1.0 : 0.0)
                      + ((p2.a > 0.40 && p2.a < 0.72) ? 1.0 : 0.0) + ((p3.a > 0.40 && p3.a < 0.72) ? 1.0 : 0.0)
                      + ((c0.a > 0.40 && c0.a < 0.72) ? 1.0 : 0.0) + ((c1.a > 0.40 && c1.a < 0.72) ? 1.0 : 0.0)
                      + ((c2.a > 0.40 && c2.a < 0.72) ? 1.0 : 0.0) + ((c3.a > 0.40 && c3.a < 0.72) ? 1.0 : 0.0);
          } else {
            oppProbe += ((p0.a > 0.78) ? 1.0 : 0.0) + ((p1.a > 0.78) ? 1.0 : 0.0)
                      + ((p2.a > 0.78) ? 1.0 : 0.0) + ((p3.a > 0.78) ? 1.0 : 0.0)
                      + ((c0.a > 0.78) ? 1.0 : 0.0) + ((c1.a > 0.78) ? 1.0 : 0.0)
                      + ((c2.a > 0.78) ? 1.0 : 0.0) + ((c3.a > 0.78) ? 1.0 : 0.0);
          }

          if (oppProbe > 0.01) {
            vec4 m0 = texture2D(uSceneTex, vUv + vec2( r2.x,   0.0));
            vec4 m1 = texture2D(uSceneTex, vUv + vec2(-r2.x,   0.0));
            vec4 m2 = texture2D(uSceneTex, vUv + vec2(  0.0,  r2.y));
            vec4 m3 = texture2D(uSceneTex, vUv + vec2(  0.0, -r2.y));
            vec4 f0 = texture2D(uSceneTex, vUv + vec2( pR.x * 0.75,  pR.y * 0.75));
            vec4 f1 = texture2D(uSceneTex, vUv + vec2(-pR.x * 0.75,  pR.y * 0.75));
            vec4 f2 = texture2D(uSceneTex, vUv + vec2( pR.x * 0.75, -pR.y * 0.75));
            vec4 f3 = texture2D(uSceneTex, vUv + vec2(-pR.x * 0.75, -pR.y * 0.75));

            // Accumulate symmetric Gaussian blur + smooth solid/contact-ice fractions (strictly excluding studio air!)
            vec3 blurSum = baseScene * 1.15;
            float wSum = 1.15;
            float sSum = isSolidPx ? 1.15 : 0.0;
            float iSum = isSolidPx ? 0.0 : 1.15;

            if (c0.a > 0.15) { blurSum += c0.rgb * 1.00; wSum += 1.00; if (c0.a > 0.78) sSum += 1.00; else if (c0.a > 0.40) iSum += 1.00; }
            if (c1.a > 0.15) { blurSum += c1.rgb * 1.00; wSum += 1.00; if (c1.a > 0.78) sSum += 1.00; else if (c1.a > 0.40) iSum += 1.00; }
            if (c2.a > 0.15) { blurSum += c2.rgb * 1.00; wSum += 1.00; if (c2.a > 0.78) sSum += 1.00; else if (c2.a > 0.40) iSum += 1.00; }
            if (c3.a > 0.15) { blurSum += c3.rgb * 1.00; wSum += 1.00; if (c3.a > 0.78) sSum += 1.00; else if (c3.a > 0.40) iSum += 1.00; }

            if (m0.a > 0.15) { blurSum += m0.rgb * 0.78; wSum += 0.78; if (m0.a > 0.78) sSum += 0.78; else if (m0.a > 0.40) iSum += 0.78; }
            if (m1.a > 0.15) { blurSum += m1.rgb * 0.78; wSum += 0.78; if (m1.a > 0.78) sSum += 0.78; else if (m1.a > 0.40) iSum += 0.78; }
            if (m2.a > 0.15) { blurSum += m2.rgb * 0.78; wSum += 0.78; if (m2.a > 0.78) sSum += 0.78; else if (m2.a > 0.40) iSum += 0.78; }
            if (m3.a > 0.15) { blurSum += m3.rgb * 0.78; wSum += 0.78; if (m3.a > 0.78) sSum += 0.78; else if (m3.a > 0.40) iSum += 0.78; }

            if (p0.a > 0.15) { blurSum += p0.rgb * 0.48; wSum += 0.48; if (p0.a > 0.78) sSum += 0.48; else if (p0.a > 0.40) iSum += 0.48; }
            if (p1.a > 0.15) { blurSum += p1.rgb * 0.48; wSum += 0.48; if (p1.a > 0.78) sSum += 0.48; else if (p1.a > 0.40) iSum += 0.48; }
            if (p2.a > 0.15) { blurSum += p2.rgb * 0.48; wSum += 0.48; if (p2.a > 0.78) sSum += 0.48; else if (p2.a > 0.40) iSum += 0.48; }
            if (p3.a > 0.15) { blurSum += p3.rgb * 0.48; wSum += 0.48; if (p3.a > 0.78) sSum += 0.48; else if (p3.a > 0.40) iSum += 0.48; }

            if (f0.a > 0.15) { blurSum += f0.rgb * 0.42; wSum += 0.42; if (f0.a > 0.78) sSum += 0.42; else if (f0.a > 0.40) iSum += 0.42; }
            if (f1.a > 0.15) { blurSum += f1.rgb * 0.42; wSum += 0.42; if (f1.a > 0.78) sSum += 0.42; else if (f1.a > 0.40) iSum += 0.42; }
            if (f2.a > 0.15) { blurSum += f2.rgb * 0.42; wSum += 0.42; if (f2.a > 0.78) sSum += 0.42; else if (f2.a > 0.40) iSum += 0.42; }
            if (f3.a > 0.15) { blurSum += f3.rgb * 0.42; wSum += 0.42; if (f3.a > 0.78) sSum += 0.42; else if (f3.a > 0.40) iSum += 0.42; }

            vec3 seamBlur = blurSum / wSum;

            // Symmetric C∞ bell curve: peaks at 1.00 right on the exact boundary (sFrac = iFrac = 0.5),
            // identical on both sides of the 1px seam, and decays smoothly to 0.0 away from the waterline!
            float sFrac = sSum / wSum;
            float iFrac = iSum / wSum;
            float seamBell = clamp(4.0 * sFrac * iFrac, 0.0, 1.0);

            // 1. Continuous optical surface-tension blur dissolving the depth-buffer seam seamlessly
            baseScene = mix(baseScene, seamBlur, smoothstep(0.0, 0.92, seamBell) * 0.95);

            // 2. Soft concave capillary contact shadow where wet syrup pools in the berry-ice crease
            float shadowBell = pow(seamBell, 1.45);
            vec3 creaseTint = mix(vec3(0.36, 0.34, 0.34), uShadowTint, 0.78);
            baseScene = mix(baseScene, baseScene * creaseTint, shadowBell * 0.46);
          }
          #endif
        }

        // Skip all drop-field fetches when Pass 6a had zero active splats (still keeps berry-ice seam blur above!)
        if (uHasDropField < 0.5) {
          gl_FragColor = vec4(baseScene, baseTag);
          return;
        }

        vec4 fC = texture2D(uDropFieldTex, vUv);
        float phi = fC.r;

        // Quick directional shadow probe slightly above & left of pixel (key light casts shadow down & right!)
        vec2 shDir = vec2(-0.22, 1.0);
        vec2 shProbeUv = vUv + shDir * (2.6 * uShadowBlur * pxScale) * tx;
        vec4 fShProbe = texture2D(uDropFieldTex, shProbeUv);

        // Ultra-fast early exit on ~90% of pixels with zero nearby droplet or cast shadow!
        if (phi <= 0.008 && fShProbe.r <= 0.025) {
          gl_FragColor = vec4(baseScene, baseTag);
          return;
        }

        // Exact popsicle/solid vs backdrop-air mask from postIceRT.a (works identically on Pure Coconut & dark berries!)
        float onIceMask = smoothstep(0.05, 0.20, baseTag);

        // Soft directional cast shadow + subtle meniscus contact occlusion around/beneath each drop
        vec3 shadowedBase = baseScene;
        if (uShadowStrength > 0.005 && onIceMask > 0.01) {
          float shR = fShProbe.r > 0.01 ? clamp(fShProbe.g / fShProbe.r, 2.0, 26.0) : 5.0;
          float shOffsetPx = (1.1 + shR * 0.16) * (0.65 + 0.55 * uShadowBlur) * pxScale;
          vec2 shCenterUv = vUv + shDir * shOffsetPx * tx;
          vec2 sp = (1.55 + 2.35 * uShadowBlur) * pxScale * tx;

          vec4 s0 = texture2D(uDropFieldTex, shCenterUv);
          vec4 s1 = texture2D(uDropFieldTex, shCenterUv + vec2(-sp.x,  sp.y));
          vec4 s2 = texture2D(uDropFieldTex, shCenterUv + vec2( sp.x,  sp.y));
          vec4 s3 = texture2D(uDropFieldTex, shCenterUv + vec2(-sp.x, -sp.y));
          vec4 s4 = texture2D(uDropFieldTex, shCenterUv + vec2( sp.x, -sp.y));
          vec4 shAvg = (s0 * 2.0 + s1 + s2 + s3 + s4) * (1.0 / 6.0);

          float shPhi = shAvg.r;
          float shInvPhi = 1.0 / max(shPhi, 0.0001);
          float shPlump = clamp(shAvg.b * shInvPhi, 0.25, 1.0);
          float shJuice = clamp(shAvg.a * shInvPhi, 0.0, 1.0);

          float castSh = smoothstep(0.05, ISO_THRESH + 0.16, shPhi);
          // Delicate omnidirectional contact halo hugging the outer wet meniscus ring
          float haloSpan = 0.09 + 0.08 * uShadowBlur;
          float haloSh = smoothstep(ISO_THRESH - haloSpan, ISO_THRESH + 0.02, phi) *
                         (1.0 - smoothstep(ISO_THRESH - 0.01, ISO_THRESH + 0.07, phi));
          float shAmt = clamp((castSh * 0.72 + haloSh * 0.42) * uShadowStrength * onIceMask * (0.42 + 0.58 * shPlump), 0.0, 0.76);
          vec3 shadowTint = mix(uShadowTint, uShadowTint * 0.76, shJuice);
          shadowedBase = mix(baseScene, baseScene * shadowTint, shAmt);
        }

        // Pure shadow pixel outside the feathered drop boundary -> skip expensive Sobel & refraction!
        float outerMargin = max(0.032, 0.095 * uEdgeSoftness + 0.024);
        if (phi <= ISO_THRESH - outerMargin) {
          gl_FragColor = vec4(shadowedBase, baseTag);
          return;
        }

        vec4 fTL = texture2D(uDropFieldTex, vUv + vec2(-tx.x,  tx.y));
        vec4 fT  = texture2D(uDropFieldTex, vUv + vec2(  0.0,  tx.y));
        vec4 fTR = texture2D(uDropFieldTex, vUv + vec2( tx.x,  tx.y));
        vec4 fL  = texture2D(uDropFieldTex, vUv + vec2(-tx.x,   0.0));
        vec4 fR  = texture2D(uDropFieldTex, vUv + vec2( tx.x,   0.0));
        vec4 fBL = texture2D(uDropFieldTex, vUv + vec2(-tx.x, -tx.y));
        vec4 fB  = texture2D(uDropFieldTex, vUv + vec2(  0.0, -tx.y));
        vec4 fBR = texture2D(uDropFieldTex, vUv + vec2( tx.x, -tx.y));

        float hTL = evalDomeHeightPx(fTL);
        float hT  = evalDomeHeightPx(fT);
        float hTR = evalDomeHeightPx(fTR);
        float hL  = evalDomeHeightPx(fL);
        float hR  = evalDomeHeightPx(fR);
        float hBL = evalDomeHeightPx(fBL);
        float hB  = evalDomeHeightPx(fB);
        float hBR = evalDomeHeightPx(fBR);

        float gradPhi = length(vec2(fR.r - fL.r, fT.r - fB.r)) * 0.5;

        float dhdx = ((hTR + 2.0 * hR + hBR) - (hTL + 2.0 * hL + hBL)) * 0.125;
        float dhdy = ((hTL + 2.0 * hT + hTR) - (hBL + 2.0 * hB + hBR)) * 0.125;

        vec2 slope = vec2(dhdx, dhdy);
        float slopeCap = mix(3.6, 2.35, clamp(uEdgeSoftness * 0.60, 0.0, 0.85));
        float slopeLen = length(slope);
        if (slopeLen > slopeCap) {
          slope *= slopeCap / slopeLen;
        }
        vec3 N = normalize(vec3(-slope.x * 1.15, -slope.y * 1.15, 1.0));
        vec3 V = vec3(0.0, 0.0, 1.0);
        float ndv = clamp(N.z, 0.0, 1.0);

        float invPhi = 1.0 / max(phi, 0.0001);
        float rEff = fC.g * invPhi;
        float plump = clamp(fC.b * invPhi, 0.22, 1.0);
        float juiceTint = clamp(fC.a * invPhi, 0.0, 1.0);

        // Refraction bends strongly in tall droplets and gently in flat glistening wet trails!
        float refrPx = clamp(rEff * (0.45 + 0.72 * plump), 2.0, 34.0);
        vec2 refrOffset = -N.xy * refrPx * tx * (0.72 + 0.55 * (1.0 - ndv));

        vec2 uvR = clamp(vUv + refrOffset * 0.94, vec2(0.002), vec2(0.998));
        vec2 uvG = clamp(vUv + refrOffset * 1.00, vec2(0.002), vec2(0.998));
        vec2 uvB = clamp(vUv + refrOffset * 1.07, vec2(0.002), vec2(0.998));

        vec3 refrCol;
        refrCol.r = texture2D(uSceneTex, uvR).r;
        refrCol.g = texture2D(uSceneTex, uvG).g;
        refrCol.b = texture2D(uSceneTex, uvB).b;

        // Subtle optical rim blur near the outer drop border so meniscus melts organically into the wet ice
        float edgeProx = 1.0 - smoothstep(ISO_THRESH, ISO_THRESH + 0.07 + 0.18 * uEdgeSoftness, phi);
        if (uEdgeSoftness > 0.02 && edgeProx > 0.02) {
          vec2 bStep = (0.65 + 1.35 * uEdgeSoftness) * pxScale * tx;
          vec3 refrBlur = (
            texture2D(uSceneTex, clamp(uvG + vec2(-bStep.x,  bStep.y), vec2(0.002), vec2(0.998))).rgb +
            texture2D(uSceneTex, clamp(uvG + vec2( bStep.x,  bStep.y), vec2(0.002), vec2(0.998))).rgb +
            texture2D(uSceneTex, clamp(uvG + vec2(-bStep.x, -bStep.y), vec2(0.002), vec2(0.998))).rgb +
            texture2D(uSceneTex, clamp(uvG + vec2( bStep.x, -bStep.y), vec2(0.002), vec2(0.998))).rgb
          ) * 0.25;
          refrCol = mix(refrCol, refrBlur, edgeProx * clamp(uEdgeSoftness * 0.56, 0.0, 0.72));
        }

        vec3 juiceTrans = exp(-uDropSigma * (0.14 + 0.30 * clamp(juiceTint * 1.4, 0.0, 1.0) * (0.35 + 0.45 * plump)));
        float poolSyrup = smoothstep(0.46, 0.84, juiceTint);
        float topJoin = smoothstep(-0.30, 0.65, N.y);
        vec3 syrupAbsorb = exp(-uDropSigma * (0.35 + 0.45 * (topJoin * 0.68 + (1.0 - ndv) * 0.32)));
        refrCol *= mix(juiceTrans, syrupAbsorb, poolSyrup);

        // Creamy coconut / milky-base surface droplets look glossy & softly milky rather than pure clear water!
        vec3 l1 = normalize(vec3(-0.48, 0.58, 0.66));
        vec3 l2 = normalize(vec3(0.54, 0.44, 0.71));
        if (uDropOpacity > 0.15) {
          float cWrap = 0.64 + 0.38 * clamp((dot(N, l1) + 0.4) / 1.4, 0.0, 1.0) + 0.22 * clamp((dot(N, l2) + 0.4) / 1.4, 0.0, 1.0);
          vec3 creamyDrop = uDropCreamColor * cWrap;
          refrCol = mix(refrCol, creamyDrop, clamp(uDropOpacity * (0.48 + 0.34 * plump), 0.0, 0.82));
        }

        // Softened optical glass contour: controlled by uRimDark & gently pulled inward from razor alpha edge
        float innerEdgeLift = 0.04 + 0.09 * clamp(uEdgeSoftness, 0.0, 1.2);
        float darkContour = revStep(0.76, 0.34, ndv) * smoothstep(innerEdgeLift, 0.32 + innerEdgeLift * 0.5, ndv);
        vec3 darkRimTint = mix(uShadowTint * 0.65, uStainColor * 0.45, clamp(juiceTint * 1.15, 0.0, 1.0));
        vec3 col = mix(refrCol, refrCol * darkRimTint, clamp(darkContour * (0.36 + 0.46 * plump) * uRimDark * (1.0 - uDropOpacity * 0.42), 0.0, 0.92));

        // Luminous bottom caustic crescent (warm translucent flavor glow on water drops, softer on cream drops)
        float bottomCaustic = revStep(0.14, -0.76, N.y) * smoothstep(0.14, 0.72, ndv);
        vec3 causticTint = mix(vec3(0.72, 0.66, 0.62), uStainColor * 0.88 + vec3(0.14), 0.45 + 0.45 * poolSyrup);
        col += causticTint * bottomCaustic * (0.28 + 0.52 * plump) * (1.0 - 0.35 * poolSyrup) * (1.0 - uDropOpacity * 0.55);

        // Glassy Fresnel studio sheen (makes thin wet trails glisten crisply when light grazes their edges!)
        float fresnel = 0.02 + 0.98 * pow(1.0 - ndv, 4.2);
        vec3 R = reflect(-V, N);
        float stripRefl = exp(-sq((abs(R.x) - 0.62) / 0.18)) * smoothstep(-0.85, 0.85, R.y);
        float topRefl = smoothstep(0.50, 0.92, R.y);
        vec3 envSpec = mix(vec3(1.22, 1.16, 1.12), uStainColor * 0.72 + vec3(0.52), poolSyrup * 0.65) * (0.30 + 1.45 * stripRefl + 0.80 * topRefl);
        col = mix(col, envSpec, clamp(fresnel * (0.50 + 0.16 * plump) * (1.0 - 0.28 * poolSyrup), 0.0, 0.70));

        // Razor-sharp studio pinpoint catchlights
        vec3 h1 = safeNorm(l1 + V);
        vec3 h2 = safeNorm(l2 + V);
        float spec1 = pow(max(dot(N, h1), 0.0), 200.0);
        float spec2 = pow(max(dot(N, h2), 0.0), 155.0);
        col += vec3(2.8, 2.68, 2.62) * (spec1 * 1.22 + spec2 * 0.78) * (0.55 + 0.45 * plump);

        // Feathered wet meniscus blend (smoothly responds to uEdgeSoftness on BOTH face & side silhouette drops!)
        float softFaceMul = mix(0.68, 1.0, onIceMask);
        float aaWidth = max(0.011, gradPhi * (1.15 + uEdgeSoftness * 2.25 * softFaceMul)) + uEdgeSoftness * 0.052 * softFaceMul;
        float mask = smoothstep(ISO_THRESH - aaWidth * 0.68, ISO_THRESH + aaWidth * 0.85, phi);

        vec3 outCol = mix(shadowedBase, col, mask);
        gl_FragColor = vec4(outCol, max(baseTag, mask));
      }
    `})}function Wp(e,t,n,r=!0,i=!1){return new vo({transparent:!0,depthTest:!0,depthWrite:!r,side:0,uniforms:{uSceneTex:e.uSceneTex,uResolution:e.uResolution,uLensPower:{value:t},uJuiceTint:{value:n},uDropSigma:e.uDropSigma,uDropCreamColor:e.uDropCreamColor,uDropOpacity:e.uDropOpacity,uShadowTint:e.uShadowTint,uStainColor:e.uStainColor},vertexShader:`
      ${r?`attribute float aCollarFade;
      attribute float aFilletFade;`:``}
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec3 vViewNormal;
      varying float vLocalY;
      varying float vCollarFade;
      varying float vFilletFade;

      void main() {
        #ifdef USE_INSTANCING
          mat4 instModel = modelMatrix * instanceMatrix;
        #else
          mat4 instModel = modelMatrix;
        #endif
        vec4 wp = instModel * vec4(position, 1.0);
        vLocalY = wp.y - instModel[3].y;
        vWorldPos = wp.xyz;
        vCollarFade = ${r?`aCollarFade`:`1.0`};
        vFilletFade = ${r?`aFilletFade`:`1.0`};
        vec3 invScale = vec3(
          1.0 / max(1e-5, length(instModel[0].xyz)),
          1.0 / max(1e-5, length(instModel[1].xyz)),
          1.0 / max(1e-5, length(instModel[2].xyz))
        );
        vec3 worldN = normalize(mat3(instModel) * (normal * invScale * invScale));
        vWorldNormal = worldN;
        vViewNormal = normalize(mat3(viewMatrix) * worldN);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      precision highp float;

      uniform sampler2D uSceneTex;
      uniform vec2 uResolution;
      uniform float uLensPower;
      uniform float uJuiceTint;
      uniform vec3 uDropSigma;
      uniform vec3 uDropCreamColor;
      uniform float uDropOpacity;
      uniform vec3 uShadowTint;
      uniform vec3 uStainColor;

      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec3 vViewNormal;
      varying float vLocalY;
      varying float vCollarFade;
      varying float vFilletFade;

      ${Fp}

      void main() {
        if (vCollarFade < 0.004) discard;
        vec2 screenUv = gl_FragCoord.xy / uResolution;
        vec3 N = normalize(vWorldNormal);
        vec3 Nv = normalize(vViewNormal);
        vec3 V = normalize(cameraPosition - vWorldPos);

        float ndv = clamp(dot(N, V), 0.0, 1.0);

        // Calm lens refraction to 0 right at the underside join (vFilletFade -> 0) so the overlapping upper
        // wetting skirt matches uSceneTex invisibly (ZERO semicircle halo or horizontal seam on tiny drops!),
        // ramping smoothly to crisp jewel refraction across the hanging drop belly!
        vec2 refrVec = -Nv.xy * uLensPower * (0.62 + 0.72 * pow(1.0 - ndv, 0.8)) * vFilletFade;
        vec2 uvR = clamp(screenUv + refrVec * 0.94, vec2(0.002), vec2(0.998));
        vec2 uvG = clamp(screenUv + refrVec * 1.00, vec2(0.002), vec2(0.998));
        vec2 uvB = clamp(screenUv + refrVec * 1.07, vec2(0.002), vec2(0.998));

        vec3 refrCol;
        refrCol.r = texture2D(uSceneTex, uvR).r;
        refrCol.g = texture2D(uSceneTex, uvG).g;
        refrCol.b = texture2D(uSceneTex, uvB).b;

        float topJuice = smoothstep(-0.085, 0.006, vLocalY);
        float effTint = uJuiceTint * (0.38 + 0.30 * topJuice);
        vec3 flavorTrans = exp(-uDropSigma * (0.13 + 0.28 * effTint) * (0.24 + 0.76 * vFilletFade));
        refrCol *= flavorTrans;
        vec3 collarColor = mix(uStainColor, uDropCreamColor, uDropOpacity);
        refrCol = mix(refrCol, collarColor, (1.0 - vFilletFade) * (0.04 + 0.22 * uDropOpacity));

        vec3 camH = safeNorm(vec3(cameraPosition.x, 0.0, cameraPosition.z));
        vec3 camR = vec3(camH.z, 0.0, -camH.x);
        vec3 l1 = normalize(-0.50 * camR + vec3(0.0, 0.56, 0.0) + 0.66 * camH);
        vec3 l2 = normalize( 0.56 * camR + vec3(0.0, 0.42, 0.0) + 0.71 * camH);
        // Smoothly match creamy & opaque condensed-milk recipes with rich thick opaque cream drops!
        float creamMix = smoothstep(0.04, 0.86, uDropOpacity) * 0.98;
        if (creamMix > 0.005) {
          float cWrap = 0.52 + 0.42 * clamp((dot(N, l1) + 0.38) / 1.38, 0.0, 1.0) + 0.18 * clamp((dot(N, l2) + 0.40) / 1.40, 0.0, 1.0);
          vec3 creamyPendant = uDropCreamColor * cWrap;
          refrCol = mix(refrCol, creamyPendant, creamMix);
        }

        // Delicate refractive silhouette contour — fades cleanly to 0 at yEdge so ZERO dark arc prints on the ice!
        float darkContour = revStep(0.66, 0.28, ndv) * smoothstep(0.02, 0.22, ndv);
        vec3 darkRimTint = mix(uShadowTint * 0.64, uStainColor * 0.46, effTint);
        vec3 col = mix(refrCol, refrCol * darkRimTint, darkContour * (0.68 * vFilletFade) * (1.0 - uDropOpacity * 0.50));

        float bottomCaustic = revStep(0.16, -0.78, Nv.y) * smoothstep(0.12, 0.70, ndv) * vFilletFade;
        col += mix(vec3(0.78, 0.68, 0.64), uStainColor * 0.80 + vec3(0.20), 0.50) * bottomCaustic * 0.74 * (1.0 - uDropOpacity * 0.65);

        float fresnel = 0.02 + 0.98 * pow(1.0 - ndv, 4.4);
        vec3 R = reflect(-V, N);
        float rxStudio = dot(R, camR);
        float stripRefl = exp(-sq((abs(rxStudio) - 0.64) / 0.16)) * smoothstep(-0.85, 0.85, R.y);
        float topRefl = smoothstep(0.52, 0.92, R.y);
        vec3 envSpec = vec3(1.18, 1.12, 1.08) * (0.24 + ${i?`0.46`:`1.45`} * stripRefl + ${i?`0.42`:`0.82`} * topRefl);
        col = mix(col, envSpec, clamp(fresnel * (${i?`0.38`:`0.60`} - 0.18 * uDropOpacity) * vFilletFade, 0.0, ${i?`0.42`:`0.65`}));

        vec3 h1 = safeNorm(l1 + V);
        vec3 h2 = safeNorm(l2 + V);
        float spec1 = pow(max(dot(N, h1), 0.0), ${i?`280.0`:`220.0`});
        float spec2 = pow(max(dot(N, h2), 0.0), ${i?`220.0`:`170.0`});
        col += vec3(2.7, 2.6, 2.52) * (spec1 * ${i?`0.72`:`1.10`} + spec2 * ${i?`0.48`:`0.72`}) * vFilletFade;

        float alpha = smoothstep(0.0, 0.06, ndv) * vCollarFade;
        gl_FragColor = vec4(col, clamp(alpha * 0.99, 0.0, 1.0));
      }
    `})}function Gp(e,t){let n=6321,r=new Float32Array(n*3),i=new Float32Array(n*3),a=[],o=X.stickEdgeX+.0014,s=X.stickDepth*.5+.0016,c=X.stickTopY-X.stickWidth*.5,l=X.stickBottomY+X.stickWidth*.5,u=o;for(let e=0;e<=128;e++){let t,n=1,a=1,d=0,f=1,p=0;if(e<=20){let r=(e/20)**1.15*Math.PI*.5;d=Math.cos(r),f=1,t=c+d*u,n=e===0?0:Math.sin(r),p=Y(.945,1,d),a=e===0?0:Math.sqrt(Math.max(.02,1-p*p))}else if(e<=112)t=c-(e-20)/92*(c-l);else{let r=e-112,i=Math.max(0,1-r/16)**1.15*Math.PI*.5;d=Math.cos(i),f=-1,t=l-d*u,n=e===128?0:Math.sin(i),p=Y(.945,1,d),a=e===128?0:Math.sqrt(Math.max(.02,1-p*p))}for(let c=0;c<=48;c++){let l=c/48,u=c===48?0:l*Math.PI*2,m=Math.sin(u),h=Math.cos(u),g=m>=0?1:-1,_=h>=0?1:-1,v=g*Math.abs(m)**.34*o*n,y=_*Math.abs(h)**.38*s*a,b,x,S;if(e===0)b=0,x=1,S=0;else if(e===128)b=0,x=-1,S=0;else{let e=g*Math.max(1e-4,Math.abs(m))**1.66/o,t=_*Math.max(1e-4,Math.abs(h))**1.62/s,n=Math.hypot(e,t)||1;if(e/=n,t/=n,d>.001){b=e*(1-d*.55),x=f*(d*Math.abs(m)*.92+p*.88),S=t*(1-p*.6);let n=Math.hypot(b,x,S)||1;b/=n,x/=n,S/=n}else b=e,x=0,S=t}let C=e*49+c;r[C*3]=v,r[C*3+1]=t,r[C*3+2]=y,i[C*3]=b,i[C*3+1]=x,i[C*3+2]=S}}for(let e=0;e<128;e++)for(let t=0;t<48;t++){let n=e*49+t,r=n+1,i=n+49,o=i+1;a.push(n,i,r),a.push(r,i,o)}let d=new kr;d.setAttribute(`position`,new mr(r,3)),d.setAttribute(`normal`,new mr(i,3)),d.setIndex(a);let f={uIceBottomY:{value:X.yBottom},uIceTopY:{value:X.yTop},uIceAmount:{value:1},uStickWetness:{value:0},uMelt:{value:0}},p=`
    ${Fp}

    float evalLiquidLayer(float x, float dSmooth, float reach, float speed, float phase, float xCenter, float xWidth) {
      // Constant wrap period guarantees d(front)/dt = +speed > 0 ALWAYS (never reverses upward while reach grows!)
      const float CYCLE = 1.65;
      float front = mod(uTime * speed + phase * CYCLE, CYCLE);
      float dx = (x - xCenter) / xWidth;
      float lobeShape = exp(-dx * dx * 1.15);
      float grainRipple = sin(x * 11.5 + phase * 4.3 + uSeed) * 0.018 + cos(x * 23.0 - uSeed) * 0.008;
      float frontY = front * (0.38 + 0.78 * lobeShape) + grainRipple;

      float reachMax = max(0.04, reach * 1.25);
      float reachClip = revStep(reachMax + 0.08, reachMax - 0.14, dSmooth);
      float frontInReach = revStep(reachMax + 0.14, reachMax - 0.06, frontY);
      float fadeEnd = revStep(CYCLE, CYCLE - 0.14, front);

      float sheet = revStep(frontY + 0.016, frontY - 0.030, dSmooth) * smoothstep(0.02, 0.10, front) * (0.35 + 0.65 * lobeShape) * reachClip * fadeEnd;
      float softLip = exp(-sq((dSmooth - frontY) / 0.014)) * lobeShape * smoothstep(0.03, 0.12, front) * fadeEnd * frontInReach;
      return sheet * 0.28 + softLip * 0.20;
    }

    float evalEdgeWave(float dSmooth, float reach, float speed, float phase, float bulbLen) {
      // Constant wrap period guarantees every edge wave strictly travels DOWNWARD (d(front)/dt = +speed > 0)!
      const float CYCLE = 1.65;
      float front = mod(uTime * speed + phase * CYCLE, CYCLE);
      float fadeEnds = smoothstep(0.015, 0.09, front) * revStep(CYCLE, CYCLE - 0.14, front) * revStep(reach + 0.10, reach - 0.08, front);
      float head = exp(-sq((dSmooth - front) / bulbLen)) * 0.78;
      float tail = revStep(front + bulbLen * 0.6, front - bulbLen * 2.8, dSmooth) * smoothstep(-0.01, 0.025, dSmooth) * 0.34;
      return (head + tail) * fadeEnds;
    }

    // Subtle organic wet side-edge trickle film along BOTH left & right stick edges while ice is actively melting
    float evalSideEdgeRunoff(vec2 xzNorm, float wy) {
      // Fade active mid-stick runoff cleanly as the final ice bead disappears (no phantom drips starting mid-stick!)
      float edgeWet = smoothstep(0.055, 0.24, uMelt) * smoothstep(0.08, 0.42, uStickWetness) * smoothstep(0.04, 0.36, uIceAmount);
      if (edgeWet < 0.005) return 0.0;
      float sideMask = smoothstep(0.66, 0.96, abs(xzNorm.x));
      if (sideMask < 0.005) return 0.0;

      float distBelow = uIceBottomY - wy;
      float dSmooth = 0.5 * (distBelow + sqrt(distBelow * distBelow + 0.0005));
      float topCut = smoothstep(0.002, 0.036, distBelow);
      float reach = 0.14 + smoothstep(0.055, 0.58, uMelt) * 1.25;
      float trackMask = revStep(reach + 0.08, reach - 0.14, dSmooth) * topCut;

      float sidePhase = xzNorm.x >= 0.0 ? 0.43 : 0.0;
      float w1 = evalEdgeWave(dSmooth, reach, 0.026, 0.11 + sidePhase, 0.055);
      float w2 = evalEdgeWave(dSmooth, reach, 0.044, 0.57 + sidePhase * 1.3, 0.042);
      float w3 = evalEdgeWave(dSmooth, reach, 0.064, 0.89 + sidePhase * 0.7, 0.034);
      float organicRipple = 0.72 + 0.28 * sin(wy * 24.0 + uTime * 0.24 + sidePhase * 8.0 + uSeed);

      float ribbon = (0.14 * trackMask * organicRipple + clamp(w1 + w2 * 0.85 + w3 * 0.70, 0.0, 1.05) * topCut);
      return clamp(ribbon * sideMask * edgeWet, 0.0, 1.05);
    }

    // Lush, cohesive sticky melted-popsicle glaze coating the entire upper stick where the ice cream actually sat
    // (wrapping cleanly over the rounded top cap down through the submerged zone & tapering down the handle!)
    float evalStickyResidue(vec2 xzNorm, float wy) {
      float x = xzNorm.x;
      float creepT = uTime * 0.0065;
      // Organic slow-creeping syrup waves & viscous pooling ridges across the entire upper ice-contact zone
      float grain1 = 0.5 + 0.5 * sin(x * 6.8 + (wy + creepT) * 7.2 + uSeed);
      float grain2 = 0.5 + 0.5 * cos(x * 13.5 - (wy + creepT * 1.4) * 11.0 + uSeed * 1.7);
      float verticalStreaks = smoothstep(0.18, 0.88, grain1 * 0.62 + grain2 * 0.38);

      // Thickest glossy pools sitting right on the upper rounded cap & carved text zone where the popsicle sat
      float capPool = exp(-sq((wy - ${(X.stickTopY-.1).toFixed(3)}) / 0.22)) * (0.28 + 0.18 * cos(x * 4.2 + uSeed));
      float d1 = exp(-sq((x + 0.26) / 0.34) - sq((wy - ${(X.stickTopY-.26).toFixed(3)}) / 0.24)) * 0.36;
      float d2 = exp(-sq((x - 0.24) / 0.32) - sq((wy - ${(X.stickTopY-.58).toFixed(3)}) / 0.26)) * 0.34;
      float d3 = exp(-sq((x + 0.04) / 0.38) - sq((wy - ${(X.stickTopY-.96).toFixed(3)}) / 0.28)) * 0.28;
      // Subtle lower trailing drip tongues extending softly down the handle from the wet upper coat
      float trail1 = exp(-sq((x + 0.22) / 0.32)) * smoothstep(-1.75, -0.92, wy) * (0.14 + 0.12 * sin(wy * 9.0 + uTime * 0.18 + uSeed));
      float trail2 = exp(-sq((x - 0.20) / 0.30)) * smoothstep(-1.62, -0.88, wy) * (0.14 + 0.12 * cos(wy * 8.2 + uTime * 0.15 - uSeed));

      // Strong, unmistakable glossy coat across the ENTIRE upper ice-contact zone (y > -1.04 up to the rounded tip!)
      float iceSeatZone = smoothstep(-1.26, -0.78, wy);
      float baseCoat = mix(0.16, 0.46, iceSeatZone);
      float streaks = verticalStreaks * mix(0.16, 0.28, iceSeatZone);
      return clamp(baseCoat + streaks + capPool + d1 + d2 + d3 + trail1 + trail2, 0.0, 0.94);
    }

    float evalSyrupField(vec2 xzNorm, float wy) {
      float wet = clamp(uStickWetness, 0.0, 1.0);
      if (wet < 0.08 && uIceAmount > 0.95) return 0.0;

      float x = xzNorm.x;
      float z = xzNorm.y;
      float faceMask = smoothstep(0.28, 0.72, abs(z));

      float iceFlow = 0.0;
      float layerAmt = smoothstep(0.20, 0.80, wet);
      float iceBlend = smoothstep(0.0, 0.60, uIceAmount);
      if (layerAmt > 0.005 && iceBlend > 0.005) {
        float distBelow = uIceBottomY - wy;
        float dSmooth = 0.5 * (distBelow + sqrt(distBelow * distBelow + 0.0006));
        float reach = smoothstep(0.15, 0.90, wet);

        float l1 = evalLiquidLayer(x, dSmooth, reach, 0.022, 0.12, -0.34, 0.62);
        float l2 = evalLiquidLayer(x, dSmooth, reach, 0.030, 0.44,  0.30, 0.58);
        float l3 = evalLiquidLayer(x, dSmooth, reach, 0.018, 0.72, -0.04, 0.78);
        float l4 = evalLiquidLayer(x, dSmooth, reach, 0.036, 0.91,  0.42, 0.52);

        float collar = exp(-dSmooth / max(0.036, 0.075 * (0.5 + 0.7 * reach))) * 0.30 * iceBlend;
        float layered = (l1 + l2 + l3 + l4) * layerAmt * 1.20;
        float topFade = smoothstep(-0.075, 0.014, distBelow);
        iceFlow = clamp((collar * smoothstep(0.10, 0.36, wet) + layered) * faceMask * topFade, 0.0, 0.95);
      }

      // Smoothly coat the revealed upper stick while ice is still actively melting, then let the
      // glossy glaze drain/dry away cleanly to zero once the popsicle finishes melting!
      float wetAlive = smoothstep(0.0, 0.45, uIceAmount);
      float bareWeight = clamp(max(1.0 - iceBlend, smoothstep(uIceTopY - 0.14, uIceTopY + 0.08, wy) * smoothstep(-1.45, -1.05, wy)), 0.0, 1.0) * wetAlive;
      float bareSticky = 0.0;
      if (bareWeight > 0.005) {
        float sticky = evalStickyResidue(xzNorm, wy);
        // Coat both the broad front/back faces AND softly wrap around the beveled edges & rounded top cap!
        float capWrap = smoothstep(${(X.stickTopY-.16).toFixed(3)}, ${(X.stickTopY-.02).toFixed(3)}, wy);
        float bareMask = mix(0.42 + 0.58 * faceMask, 0.88 + 0.12 * faceMask, capWrap);
        bareSticky = clamp(sticky * bareMask, 0.0, 0.92);
      }

      return clamp(max(iceFlow * iceBlend, bareSticky * bareWeight) * wetAlive, 0.0, 0.94);
    }
  `,m=new vo({transparent:!0,depthTest:!0,depthWrite:!1,side:0,uniforms:{uSceneTex:e.uSceneTex,uResolution:e.uResolution,uTime:e.uTime,uIceBottomY:f.uIceBottomY,uIceTopY:f.uIceTopY,uIceAmount:f.uIceAmount,uStickWetness:f.uStickWetness,uMelt:f.uMelt,uSeed:{value:t*3.17},uDropSigma:e.uDropSigma,uDropCreamColor:e.uDropCreamColor,uDropOpacity:e.uDropOpacity},vertexShader:`
      uniform float uTime;
      uniform float uIceBottomY;
      uniform float uIceTopY;
      uniform float uIceAmount;
      uniform float uStickWetness;
      uniform float uMelt;
      uniform float uSeed;

      varying vec3 vWorldPos;
      varying vec3 vBaseNormal;
      varying vec2 vLocalXZ;
      varying float vWorldY;

      ${p}

      void main() {
        vWorldY = position.y;
        vec2 xzNorm = vec2(position.x / ${o.toFixed(6)}, position.z / ${s.toFixed(6)});
        vLocalXZ = xzNorm;

        float thick = evalSyrupField(xzNorm, position.y);
        float edgeRun = evalSideEdgeRunoff(xzNorm, position.y);

        float distBelow = uIceBottomY - position.y;
        float dSmooth = 0.5 * (distBelow + sqrt(distBelow * distBelow + 0.0006));

        float tinyMeniscus = exp(-dSmooth * 36.0) * smoothstep(-0.04, 0.015, distBelow) * smoothstep(0.10, 0.45, uStickWetness) * uIceAmount * 0.0011;
        float layerBulge = smoothstep(0.06, 0.90, thick) * (0.0010 + 0.0018 * max(uStickWetness, 1.0 - uIceAmount));
        // Ultra-subtle damp surface film on the wood edge (zero hollow rail — real 3D teardrops carry the side dripping silhouette!)
        float edgeBulge = edgeRun * 0.0016;
        vec3 displaced = position + normal * (tinyMeniscus + layerBulge + edgeBulge);

        vec4 wp = modelMatrix * vec4(displaced, 1.0);
        vWorldPos = wp.xyz;
        vBaseNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      precision highp float;

      uniform sampler2D uSceneTex;
      uniform vec2 uResolution;
      uniform float uTime;
      uniform float uIceBottomY;
      uniform float uIceTopY;
      uniform float uIceAmount;
      uniform float uStickWetness;
      uniform float uMelt;
      uniform float uSeed;
      uniform vec3 uDropSigma;
      uniform vec3 uDropCreamColor;
      uniform float uDropOpacity;

      varying vec3 vWorldPos;
      varying vec3 vBaseNormal;
      varying vec2 vLocalXZ;
      varying float vWorldY;

      ${p}

      void main() {
        float fFace = evalSyrupField(vLocalXZ, vWorldY);
        float fEdge = evalSideEdgeRunoff(vLocalXZ, vWorldY);
        float fC = max(fFace, fEdge);
        if (fC < 0.04) discard;

        vec3 N0 = normalize(vBaseNormal);
        vec3 rawT = cross(vec3(0.0, 1.0, 0.0), N0);
        vec3 T = length(rawT) > 0.001 ? normalize(rawT) : vec3(1.0, 0.0, 0.0);
        vec3 B = normalize(cross(N0, T));

        float epsS = 0.028;
        vec2 stepXZ = vec2(T.x * epsS, T.z * epsS * (${(o/s).toFixed(4)}));
        float dv = 0.010;
        // Skip redundant field evaluations when only face or only side-edge runoff is active (~45% fewer ops!)
        float fR = 0.0, fL = 0.0, fD = 0.0, fU = 0.0;
        if (fFace > 0.001) {
          fR = evalSyrupField(vLocalXZ + stepXZ, vWorldY);
          fL = evalSyrupField(vLocalXZ - stepXZ, vWorldY);
          fD = evalSyrupField(vLocalXZ, vWorldY - dv);
          fU = evalSyrupField(vLocalXZ, vWorldY + dv);
        }
        if (fEdge > 0.001) {
          fR = max(fR, evalSideEdgeRunoff(vLocalXZ + stepXZ, vWorldY));
          fL = max(fL, evalSideEdgeRunoff(vLocalXZ - stepXZ, vWorldY));
          fD = max(fD, evalSideEdgeRunoff(vLocalXZ, vWorldY - dv));
          fU = max(fU, evalSideEdgeRunoff(vLocalXZ, vWorldY + dv));
        }

        float gradT = (fR - fL) / (2.0 * epsS);
        float gradV = (fD - fU) / (2.0 * dv);

        float sideZone = smoothstep(0.56, 0.92, abs(vLocalXZ.x));
        float edgeFactor = smoothstep(0.06, 0.34, fEdge) * sideZone;

        // Keep glossy liquid meniscus normals alive across the entire rounded top cap where the ice cream sat,
        // only gently softening right at the very grazing top apex edge (zero hard specular pinching!).
        float distBelow = uIceBottomY - vWorldY;
        float tipDamp = mix(0.42, 1.0, revStep(${X.stickTopY.toFixed(3)}, ${(X.stickTopY-.032).toFixed(3)}, vWorldY));
        float topDamp = max(1.0 - uIceAmount, smoothstep(-0.01, 0.035, distBelow)) * tipDamp;
        vec3 N = normalize(
          N0 - T * clamp(gradT * (0.16 + 0.14 * edgeFactor) * tipDamp, -0.45, 0.45) +
          B * clamp(gradV * (0.085 + 0.09 * edgeFactor) * topDamp, -0.45, 0.45)
        );
        vec3 V = normalize(cameraPosition - vWorldPos);
        float ndv = clamp(dot(N, V), 0.0, 1.0);

        vec2 screenUv = gl_FragCoord.xy / uResolution;
        // Keep side-edge refraction tight (0.0038 max) so the wood edge never pulls a hollow white stripe off the backdrop!
        float refrAmp = mix(0.0018 + 0.0040 * smoothstep(0.06, 0.88, fC), 0.0038, edgeFactor);
        vec2 refrOff = -N.xy * refrAmp;
        vec3 bgWood = texture2D(uSceneTex, clamp(screenUv + refrOff, vec2(0.002), vec2(0.998))).rgb;

        float optDepth = smoothstep(0.04, 0.88, fC);
        float bareSeatBoost = (1.0 - uIceAmount) * smoothstep(-1.15, -0.60, vWorldY);
        vec3 syrupTrans = exp(-uDropSigma * mix(0.26 + 0.12 * bareSeatBoost, 0.21, edgeFactor) * (0.20 + 0.66 * optDepth));
        vec3 col = bgWood * syrupTrans;
        vec3 camH = safeNorm(vec3(cameraPosition.x, 0.0, cameraPosition.z));
        vec3 camR = vec3(camH.z, 0.0, -camH.x);
        float isMilkDrop = smoothstep(0.76, 0.98, uDropOpacity);
        float creamMix = smoothstep(0.04, 0.86, uDropOpacity) * clamp(0.45 + 0.45 * optDepth + 0.22 * isMilkDrop, 0.0, mix(0.86, 0.98, isMilkDrop)) * mix(0.44, 1.0, smoothstep(0.0, 0.55, uIceAmount));
        if (creamMix > 0.005) {
          vec3 cL1 = normalize(-0.48 * camR + vec3(0.0, 0.54, 0.0) + 0.68 * camH);
          vec3 cL2 = normalize( 0.52 * camR + vec3(0.0, 0.42, 0.0) + 0.74 * camH);
          float cWrap = mix(0.62, 0.44, isMilkDrop) + 0.36 * clamp((dot(N, cL1) + 0.45) / 1.45, 0.0, 1.0) + 0.18 * clamp((dot(N, cL2) + 0.45) / 1.45, 0.0, 1.0);
          col = mix(col, uDropCreamColor * cWrap, creamMix);
        }

        // Delicate optical meniscus contour — subtle & organic (never a heavy dark pipe outline!)
        float lipContour = clamp(-gradV * 0.052 * topDamp, 0.0, 0.22);
        col *= (1.0 - lipContour);

        // Damp harsh specular streaks along the curved wood side bevels while keeping silky glossy coat across the upper cap!
        float bevelCalm = (1.0 - sideZone * 0.76) * smoothstep(0.05, 0.28, ndv);
        float fresnel = 0.016 + 0.984 * pow(1.0 - ndv, 4.5);
        vec3 l1 = normalize(-0.46 * camR + vec3(0.0, 0.54, 0.0) + 0.70 * camH);
        vec3 l2 = normalize( 0.52 * camR + vec3(0.0, 0.42, 0.0) + 0.74 * camH);
        vec3 h1 = safeNorm(l1 + V);
        vec3 h2 = safeNorm(l2 + V);
        float spec1 = pow(max(dot(N, h1), 0.0), 175.0);
        float spec2 = pow(max(dot(N, h2), 0.0), 140.0);
        // Subtle broad wet clearcoat sheen so the coated top of the stick unmistakably reads as wet glazed syrup
        float broadSheen = pow(max(dot(N, h1), 0.0), 28.0) * 0.12 + pow(max(dot(N, h2), 0.0), 24.0) * 0.085;
        float milkSpecCalm = 1.0 - isMilkDrop * 0.48;
        col = mix(col, vec3(1.04, 0.96, 0.94), clamp(fresnel * (0.14 + 0.09 * bareSeatBoost) * bevelCalm * milkSpecCalm, 0.0, 0.22));
        col += vec3(1.75, 1.64, 1.58) * (spec1 * 0.66 + spec2 * 0.45 + broadSheen * (0.35 + 0.62 * bareSeatBoost)) * bevelCalm * milkSpecCalm;

        float baseAlpha = mix(0.80, 0.52, edgeFactor);
        float alpha = smoothstep(0.05, 0.22, fC) * mix(baseAlpha, 0.95, isMilkDrop * smoothstep(0.10, 0.48, fC)) * smoothstep(0.02, 0.14, ndv);
        gl_FragColor = vec4(col, alpha);
      }
    `}),h=new $r(d,m);return h.name=`stick-melt-glaze`,{mesh:h,uniforms:f,dispose(){d.dispose(),m.dispose()}}}function Kp(e,t){let n=new Float32Array(6693),r=[];for(let e=0;e<=96;e++){let t=e/96;for(let r=0;r<=22;r++){let i=r/22,a=e*23+r;n[a*3]=i,n[a*3+1]=t,n[a*3+2]=0}}for(let e=0;e<96;e++)for(let t=0;t<22;t++){let n=e*23+t,i=n+1,a=n+23,o=a+1;r.push(n,i,a),r.push(i,o,a)}let i=new kr;i.setAttribute(`position`,new mr(n,3)),i.setIndex(r),i.boundingSphere=new xr(new K(0,-1.2,0),2.5);let a=X.stickEdgeX,o=X.stickDepth*.5,s={uIceBottomY:{value:X.yBottom},uIceAmount:{value:1},uMelt:{value:0},uFlowRate:{value:1},uLeftFunnelY:{value:X.yBottom},uRightFunnelY:{value:X.yBottom},uLeftFunnelW:{value:0},uRightFunnelW:{value:0}};function c(n,r,i,c){return new vo({transparent:!0,depthTest:!0,depthWrite:!1,side:0,uniforms:{uSceneTex:e.uSceneTex,uResolution:e.uResolution,uTime:e.uTime,uIceBottomY:s.uIceBottomY,uIceAmount:s.uIceAmount,uMelt:s.uMelt,uFlowRate:s.uFlowRate,uFunnelY:i,uFunnelW:c,uPhase:{value:n+t*2.13},uSideGain:{value:r},uDropSigma:e.uDropSigma,uDropCreamColor:e.uDropCreamColor,uDropOpacity:e.uDropOpacity,uShadowTint:e.uShadowTint,uStainColor:e.uStainColor},vertexShader:`
        uniform float uTime;
        uniform float uIceBottomY;
        uniform float uIceAmount;
        uniform float uMelt;
        uniform float uFlowRate;
        uniform float uFunnelY;
        uniform float uFunnelW;
        uniform float uPhase;
        uniform float uSideGain;

        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;
        varying vec3 vViewNormal;
        varying float vWorldY;
        varying float vCa;
        varying float vThickNorm;
        varying float vFlowMask;
        varying float vMeniscus;

        ${Fp}

        // Skewed gravity-driven falling liquid wave (plump downward-leading crest + smooth tapering tail)
        // Uses monotonically integrated uFlowPhase so even live speed-slider changes never reverse wave motion!
        float surgeWave(float d, float speed, float freq, float phase, float pwr) {
          float ph = d * freq - uFlowRate * speed * freq + phase;
          float skew = sin(ph - 0.46 * sin(ph));
          return pow(clamp(0.5 + 0.5 * skew, 0.0, 1.0), pwr);
        }

        // Evaluates continuous outward liquid stream thickness (world units) at height y
        float evalStreamThick(float y, float flowStrength, float meniscusStrength, out float outMeniscus) {
          float d = uIceBottomY - y;
          float dPos = max(0.0, d);
          // Smooth advancing wetness front early on -> full continuous drainage down the whole stick once melting builds!
          float reach = 0.06 + smoothstep(0.08, 0.34, uMelt) * 1.48;
          float reachMask = revStep(reach + 0.07, reach - 0.14, dPos);

          // Subtle two-scale tangential capillary meniscus kissing the underside translucent pouch smoothly
          // before curving gracefully inward onto the vertical wooden stick stream!
          float dFunnel = max(0.0, uFunnelY - y);
          float meniscusCurve = 0.54 * exp(-dFunnel / 0.064) + 0.46 * exp(-dFunnel / 0.017);
          float icePresence = smoothstep(0.0, 0.26, uIceAmount);
          float meniscus = uFunnelW * meniscusCurve * meniscusStrength * icePresence;
          outMeniscus = meniscusCurve * smoothstep(0.004, 0.022, uFunnelW) * meniscusStrength * icePresence;

          // Constant liquid core (never disconnects once melt is heavy) + calm viscous downward-advecting roll-waves!
          float slowSwell = 0.76 + 0.24 * sin(dPos * 5.8 - uFlowRate * 0.34 + uPhase * 0.9);
          float baseCore = (0.0044 + 0.0060 * flowStrength) * slowSwell;

          float w1 = surgeWave(dPos, 0.115, 9.8,  uPhase * 1.1 + 0.3, 2.2);
          float w2 = surgeWave(dPos, 0.175, 16.5, uPhase * 2.4 + 2.1, 2.6);
          float w3 = surgeWave(dPos, 0.072, 6.2,  uPhase * 0.7 + 4.3, 1.9);
          float w4 = surgeWave(dPos, 0.215, 24.0, uPhase * 3.1 + 0.8, 2.4);
          float waves = (w1 * 0.0115 + w2 * 0.0080 + w3 * 0.0068 + w4 * 0.0030) * (0.42 + 0.58 * flowStrength);
          float waveCalm = 1.0 - meniscusCurve * 0.55;

          return meniscus + (baseCore + waves * waveCalm) * reachMask * flowStrength * uSideGain;
        }

        vec3 evalStreamPos(
          float ca,
          float sa,
          float v,
          float flowStrength,
          float meniscusStrength,
          out float outThick,
          out float outMeniscus
        ) {
          float yStart = min(${(X.stickTopY-.04).toFixed(4)}, max(uIceBottomY + 0.020, uFunnelY + 0.046));
          float yBotArch = ${(X.stickBottomY+X.stickWidth*.5).toFixed(4)};
          float yEnd = ${(X.stickBottomY+.012).toFixed(4)};
          // Concentrate vertical resolution near the upper concave meniscus bridge for silky smooth normals & silhouette
          float vCurve = v * 0.65 + v * v * 0.35;
          float y = mix(yStart, yEnd, vCurve);

          float tipTaper = smoothstep(yEnd, yBotArch, y);
          float thick = evalStreamThick(y, flowStrength, meniscusStrength, outMeniscus) * (0.20 + 0.80 * tipTaper);
          outThick = thick;

          // Follow the semicircular rounded bottom curve of the wooden stick so liquid hugs the tip cleanly!
          float rStick = ${(a-.0025).toFixed(5)};
          float dyBot = max(0.0, yBotArch - y);
          float woodEdgeX = sqrt(max(0.0001, rStick * rStick - dyBot * dyBot));

          float innerLap = (0.011 + min(thick, 0.028) * 0.72) * (0.35 + 0.65 * tipTaper);
          float xOut = (ca >= 0.0) ? (ca * thick) : (ca * innerLap);
          float zSwell = min(thick, 0.028) * 0.42 + max(0.0, thick - 0.028) * 0.24;
          float zHalf = ${o.toFixed(5)} + 0.0012 + zSwell * smoothstep(-0.65, 0.45, ca);

          float zPos = sa * zHalf;
          float xPos = woodEdgeX + xOut;
          return vec3(xPos, y, zPos);
        }

        void main() {
          float u = position.x;
          float v = position.y;

          // Completely dry while freezer frost is thawing (melt < 0.16); peaks at mid-melt and subsides cleanly at endgame!
          float flowStrength = smoothstep(0.16, 0.44, uMelt) * (1.0 - smoothstep(0.64, 0.90, uMelt));
          float meniscusStrength = smoothstep(0.16, 0.30, uMelt) * (1.0 - smoothstep(0.64, 0.88, uMelt));
          vFlowMask = max(flowStrength, meniscusStrength);

          // Open curved D-cross-section hugging the vertical wooden edge from back bevel (-128 deg)
          // around outer liquid crest (0 deg, +X) to front bevel (+128 deg)
          float ang = (u - 0.5) * 4.46;
          float caC = cos(ang);
          float saC = sin(ang);

          float thickC;
          float meniscusC;
          vec3 P = evalStreamPos(caC, saC, v, flowStrength, meniscusStrength, thickC, meniscusC);

          // Analytical circumferential tangent tu (since thickness is independent of u -> cuts evalStreamPos from 5 to 3!)
          float innerLap = 0.011 + min(thickC, 0.028) * 0.72;
          float rOut = mix(innerLap, thickC, smoothstep(-0.08, 0.08, caC));
          float sCa = smoothstep(-0.65, 0.45, caC);
          float tCa = clamp((caC + 0.65) / 1.10, 0.0, 1.0);
          float dsDca = (caC > -0.65 && caC < 0.45) ? (6.0 * tCa * (1.0 - tCa) / 1.10) : 0.0;
          float zSwell = min(thickC, 0.028) * 0.42 + max(0.0, thickC - 0.028) * 0.24;
          float zHalf = ${o.toFixed(5)} + 0.0012 + zSwell * sCa;
          vec3 tu = vec3(-saC * rOut, 0.0, caC * zHalf - saC * saC * zSwell * dsDca);

          float epsV = 0.004;
          float dummyThick;
          float dummyMen;
          vec3 PvP = evalStreamPos(caC, saC, min(1.0, v + epsV), flowStrength, meniscusStrength, dummyThick, dummyMen);
          vec3 PvM = evalStreamPos(caC, saC, max(0.0, v - epsV), flowStrength, meniscusStrength, dummyThick, dummyMen);
          vec3 tv = PvP - PvM;
          vec3 localN = safeNorm(cross(tu, tv));

          vCa = caC;
          vThickNorm = clamp(thickC / 0.026, 0.0, 1.35);
          vMeniscus = meniscusC;

          vec4 wp = modelMatrix * vec4(P, 1.0);
          vWorldPos = wp.xyz;
          vWorldY = wp.y;
          vWorldNormal = normalize(mat3(modelMatrix) * localN);
          vViewNormal = normalize(normalMatrix * localN);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        precision highp float;

        uniform sampler2D uSceneTex;
        uniform vec2 uResolution;
        uniform float uIceBottomY;
        uniform float uFunnelY;
        uniform vec3 uDropSigma;
        uniform vec3 uDropCreamColor;
        uniform float uDropOpacity;
        uniform vec3 uShadowTint;
        uniform vec3 uStainColor;

        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;
        varying vec3 vViewNormal;
        varying float vWorldY;
        varying float vCa;
        varying float vThickNorm;
        varying float vFlowMask;
        varying float vMeniscus;

        ${Fp}

        void main() {
          if (vFlowMask < 0.008 || vThickNorm < 0.03) discard;

          // Keep meniscus continuous all the way up behind the pouch silhouette (where hardware depth clips it seamlessly!)
          float topStart = max(uIceBottomY + 0.016, uFunnelY + 0.040);
          float topFull = max(uIceBottomY - 0.006, uFunnelY + 0.010);
          float topFade = revStep(topStart, topFull, vWorldY);
          float meniscusBlend = clamp(vMeniscus, 0.0, 1.0);
          float funnelClarity = clamp((1.0 - meniscusBlend * 0.85) * revStep(uFunnelY + 0.014, uFunnelY - 0.085, vWorldY), 0.0, 1.0);
          float innerFade = smoothstep(-0.60, 0.08, vCa);
          float thickFade = smoothstep(0.03, 0.18, vThickNorm);
          float alphaMask = topFade * innerFade * thickFade;
          if (alphaMask < 0.005) discard;

          vec2 screenUv = gl_FragCoord.xy / uResolution;
          vec3 N = normalize(vWorldNormal);
          vec3 Nv = normalize(vViewNormal);
          vec3 V = normalize(cameraPosition - vWorldPos);
          float ndv = clamp(dot(N, V), 0.0, 1.0);

          // Realistic thin-stream Snell refraction (gentler inside the pale concave meniscus so wood never bleeds into it!)
          float outerMask = smoothstep(-0.10, 0.32, vCa) * topFade;
          float refrAmp = mix(0.0016, 0.0052 * (0.70 + 0.36 * vThickNorm), outerMask) * mix(1.0, 0.68, meniscusBlend);
          vec2 refrVec = -Nv.xy * refrAmp * (0.65 + 0.55 * pow(1.0 - ndv, 0.85));

          vec3 refrCol;
          refrCol.r = texture2D(uSceneTex, clamp(screenUv + refrVec * 0.94, vec2(0.002), vec2(0.998))).r;
          refrCol.g = texture2D(uSceneTex, clamp(screenUv + refrVec * 1.00, vec2(0.002), vec2(0.998))).g;
          refrCol.b = texture2D(uSceneTex, clamp(screenUv + refrVec * 1.07, vec2(0.002), vec2(0.998))).b;

          // Match crystal-clear pale translucency of the bottom pouch across the meniscus bridge,
          // deepening smoothly into luminous juicy syrup crests as the stream pours down the wooden stick!
          float depthAmt = (0.105 + 0.23 * clamp(vThickNorm, 0.0, 1.15)) * (0.44 + 0.56 * funnelClarity);
          vec3 flavorTrans = exp(-uDropSigma * depthAmt);
          refrCol *= flavorTrans;
          // Soft translucent blush matching the crystal bottom pouch right at the top meniscus weld (zero tone step!)
          float pouchBlush = meniscusBlend * (1.0 - uDropOpacity * 0.85) * 0.24;
          refrCol = mix(refrCol, refrCol * mix(vec3(1.0), uStainColor * 0.72 + vec3(0.46), 0.78), pouchBlush);
          float woodWeld = revStep(0.55, -0.10, vCa) * (1.0 - uDropOpacity * 0.70) * smoothstep(0.24, 0.90, funnelClarity);
          refrCol = mix(refrCol, refrCol * mix(vec3(1.0), uStainColor * 1.02 + vec3(0.10), 0.42), woodWeld * 0.55);

          // Smooth creamy & pulpy recipe support (Coconut, Mango, Chocolate, Banana!)
          vec3 camH = safeNorm(vec3(cameraPosition.x, 0.0, cameraPosition.z));
          vec3 camR = vec3(camH.z, 0.0, -camH.x);
          vec3 l1 = normalize(-0.48 * camR + vec3(0.0, 0.56, 0.0) + 0.68 * camH);
          vec3 l2 = normalize( 0.54 * camR + vec3(0.0, 0.42, 0.0) + 0.72 * camH);
          float isMilkDrop = smoothstep(0.76, 0.98, uDropOpacity);
          float creamMix = smoothstep(0.04, 0.86, uDropOpacity) * mix(0.88, 0.98, isMilkDrop);
          if (creamMix > 0.005) {
            float cWrap = mix(0.62, 0.44, isMilkDrop) + 0.36 * clamp((dot(N, l1) + 0.45) / 1.45, 0.0, 1.0) + 0.20 * clamp((dot(N, l2) + 0.45) / 1.45, 0.0, 1.0);
            refrCol = mix(refrCol, uDropCreamColor * cWrap, creamMix);
          }

          // Delicate optical glass rim matching the translucent bottom pouch edge across the concave meniscus,
          // sharpening naturally into the crisp vertical stick-stream silhouette below!
          float darkContour = revStep(0.64, 0.20, ndv) * smoothstep(0.01, 0.18, ndv) * outerMask;
          vec3 streamRimTint = mix(uShadowTint * 0.64, uStainColor * 0.48, 0.52);
          vec3 pouchRimTint = mix(uShadowTint * 0.82, uStainColor * 0.74 + vec3(0.18), 0.45);
          vec3 darkRimTint = mix(streamRimTint, pouchRimTint, meniscusBlend * 0.85);
          float rimStrength = mix(0.62, 0.36, meniscusBlend) * (1.0 - uDropOpacity * 0.52);
          vec3 col = mix(refrCol, refrCol * darkRimTint, darkContour * rimStrength);

          // Subtle internal caustic brighten along downward-facing swelling wave bellies
          float waveCaustic = revStep(0.18, -0.68, Nv.y) * smoothstep(0.14, 0.72, ndv) * outerMask;
          col += mix(vec3(0.76, 0.68, 0.64), uStainColor * 0.78 + vec3(0.22), 0.50) * waveCaustic * 0.46 * (1.0 - uDropOpacity * 0.65);

          // Restrained silky studio Fresnel & gliding specular sparkles rippling down every surging wave crest!
          float fresnel = 0.018 + 0.982 * pow(1.0 - ndv, 4.6);
          vec3 R = reflect(-V, N);
          float rxStudio = dot(R, camR);
          float stripRefl = exp(-sq((abs(rxStudio) - 0.62) / 0.18)) * smoothstep(-0.85, 0.85, R.y);
          vec3 envSpec = vec3(1.16, 1.10, 1.06) * (0.24 + 0.42 * stripRefl);
          col = mix(col, envSpec, clamp(fresnel * (0.34 - 0.14 * uDropOpacity) * outerMask, 0.0, 0.36));

          vec3 h1 = safeNorm(l1 + V);
          vec3 h2 = safeNorm(l2 + V);
          float spec1 = pow(max(dot(N, h1), 0.0), 250.0);
          float spec2 = pow(max(dot(N, h2), 0.0), 200.0);
          col += vec3(2.4, 2.32, 2.25) * (spec1 * 0.68 + spec2 * 0.44) * outerMask;

          float alpha = smoothstep(0.0, 0.06, ndv) * alphaMask;
          gl_FragColor = vec4(col, clamp(alpha * 0.97, 0.0, 1.0));
        }
      `})}let l=c(0,1,s.uRightFunnelY,s.uRightFunnelW),u=c(3.7,1.06,s.uLeftFunnelY,s.uLeftFunnelW),d=new $r(i,l);d.name=`stick-flow-right`,d.frustumCulled=!1;let f=new $r(i,u);f.name=`stick-flow-left`,f.rotation.y=Math.PI,f.frustumCulled=!1;let p=new En;return p.add(d,f),{group:p,uniforms:s,dispose(){i.dispose(),l.dispose(),u.dispose()}}}function qp(e,t){let n=new Float32Array(6141),r=[];for(let e=0;e<=88;e++){let t=e/88;for(let r=0;r<=22;r++){let i=r/22,a=e*23+r;n[a*3]=i,n[a*3+1]=t,n[a*3+2]=0}}for(let e=0;e<88;e++)for(let t=0;t<22;t++){let n=e*23+t,i=n+1,a=n+23,o=a+1;r.push(n,i,a),r.push(i,o,a)}let i=new kr;i.setAttribute(`position`,new mr(n,3)),i.setIndex(r);let a=X.stickBottomY,o=X.stickWidth*.5,s=X.stickDepth*.5,c=a+o,l={uFlowPhase:{value:0},uReach:{value:0},uThickness:{value:0},uTailDrop:{value:0},uCollarAmt:{value:0}},u=new vo({transparent:!0,depthTest:!0,depthWrite:!1,side:0,uniforms:{uSceneTex:t.uSceneTex,uResolution:t.uResolution,uTime:t.uTime,uDropSigma:t.uDropSigma,uDropCreamColor:t.uDropCreamColor,uDropOpacity:t.uDropOpacity,uShadowTint:t.uShadowTint,uStainColor:t.uStainColor,uFlowPhase:l.uFlowPhase,uReach:l.uReach,uThickness:l.uThickness,uTailDrop:l.uTailDrop,uCollarAmt:l.uCollarAmt,uPhase:{value:e*3.17+1.1}},vertexShader:`
      uniform float uFlowPhase;
      uniform float uReach;
      uniform float uThickness;
      uniform float uTailDrop;
      uniform float uCollarAmt;
      uniform float uPhase;
      uniform float uDropOpacity;

      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec3 vViewNormal;
      varying float vV;
      varying float vRadNorm;
      varying float vAlphaMask;

      ${Fp}

      float filamentWave(float d, float speed, float freq, float ph, float pwr) {
        float a = d * freq - uFlowPhase * speed * freq + ph;
        float skew = sin(a - 0.44 * sin(a));
        return pow(clamp(0.5 + 0.5 * skew, 0.0, 1.0), pwr);
      }

      float smaxFil(float a, float b, float k) {
        float h = clamp(0.5 + 0.5 * (b - a) / max(1e-5, k), 0.0, 1.0);
        return mix(a, b, h) + k * h * (1.0 - h);
      }

      void evalFilament(float v, out float outY, out float outRx, out float outRz, out float outCx, out float outCz, out float outMask) {
        const float tipY = ${a.toFixed(4)};
        const float stickHalfW = ${o.toFixed(4)};
        const float stickHalfD = ${s.toFixed(4)};
        const float yArcCenter = ${c.toFixed(4)};
        const float collarOverlap = 0.064;

        float yTop = tipY + collarOverlap;
        float totalLen = max(0.08, uReach + collarOverlap);
        // Concentrate vertex density near the top V-meniscus collar & rounded tip!
        float vCurve = v * 0.42 + v * v * 0.58;
        float d = vCurve * totalLen;

        // When pinching off (uTailDrop > 0), lower filament detaches cleanly below pinch neck and accelerates off-screen!
        float tailMask = smoothstep(0.085, 0.175, d);
        float y = yTop - d - uTailDrop * tailMask * 1.75;
        outY = y;

        // Continuous distance downward from the upper wood-flank attachment (yTop) and below the stick tip (tipY)
        float sTop = max(0.0, yTop - y);
        float dBelow = max(0.0, tipY - y);
        float viscousMul = mix(1.0, 1.28, smoothstep(0.25, 0.90, uDropOpacity));

        // 1. TRUE WOOD-ARC-TANGENT CONCAVE V-MENISCUS COLLAR (ZERO horizontal shelf, ZERO step!)
        // Along the curved lower flanks of the rounded stick tip (y > tipY), hug the semicircular birch contour
        // smoothly and then sweep tangentially inward into a concave V-funnel converging beneath the tip!
        float dyArc = clamp(yArcCenter - y, 0.0, stickHalfW);
        float woodHalfW = sqrt(max(0.0, stickHalfW * stickHalfW - dyArc * dyArc));
        float vFunnel = (0.092 * exp(-sTop / 0.056) + 0.018 * exp(-sTop / 0.135)) * uCollarAmt * viscousMul;
        // Clamp collar width smoothly inside the wet wood flank near yTop so it tucks invisibly onto the glazed stick!
        float topWoodClamp = mix(min(vFunnel, woodHalfW + 0.005 * uCollarAmt), vFunnel, smoothstep(0.012, 0.046, sTop));
        float collarRx = topWoodClamp;
        // Keep front-to-back depth flush against the flat wooden stick face above tipY, tapering smoothly into circular below!
        float collarRz = (stickHalfD + 0.003) * exp(-dBelow / 0.052) * uCollarAmt;

        // 2. Continuous syrupy flowing thread with gentle gravity-accelerated taper + gliding Rayleigh-Plateau pulses!
        float gravityTaper = 1.0 / pow(1.0 + dBelow * 1.15, 0.22);
        float w1 = filamentWave(dBelow, 0.62, 11.5, uPhase, 1.9);
        float w2 = filamentWave(dBelow, 0.92, 19.5, uPhase * 1.7 + 2.1, 2.3);
        float pulse = 1.0 + (w1 * 0.34 + w2 * 0.18) * smoothstep(0.03, 0.26, dBelow);

        // Rounded leading droplet bead while the filament is first overflowing & stretching down off the tip!
        float distFromTip = max(0.0, (1.0 - vCurve) * totalLen);
        float extendingMask = 1.0 - smoothstep(1.35, 2.15, uReach);
        float leadHead = exp(-sq((distFromTip - 0.036) / 0.038)) * 0.018 * extendingMask * smoothstep(0.02, 0.16, uReach);
        float tipClose = smoothstep(0.0, 0.028, distFromTip);

        // Smooth hourglass pinch-off right below the meniscus when transitioning from continuous stream -> final drops!
        float pinchZone = exp(-sq((dBelow - 0.082) / 0.052));
        float pinchAtten = 1.0 - smoothstep(0.0, 0.48, uTailDrop) * pinchZone;
        float tailFade = 1.0 - smoothstep(0.45, 1.35, uTailDrop) * tailMask;
        // Soften residual upper cone during pinch so it rounds gracefully into the first final drop instead of a sharp needle
        float collarPinchRound = 1.0 - smoothstep(0.15, 0.85, uTailDrop) * smoothstep(0.015, 0.090, dBelow);

        float bodyR = (0.0172 * gravityTaper * pulse * uThickness + leadHead) * viscousMul * pinchAtten * tailFade * tipClose;
        // C-infinity smooth blend from the tangent V-meniscus collar into the cylindrical liquid filament!
        float rx = smaxFil(bodyR, collarRx * collarPinchRound, 0.0085) * tipClose;
        float rz = smaxFil(bodyR, collarRz * collarPinchRound, 0.0075) * tipClose;

        // Close bottom pole cleanly to zero; keep top edge tucked flush on the curved stick contour!
        float botPole = smoothstep(1.0, 0.985, v);
        outRx = rx * botPole;
        outRz = rz * botPole;

        // Whisper-subtle organic capillary sway as the syrupy thread streams downward
        float swayAmp = smoothstep(0.05, 0.65, dBelow) * 0.0062 * (1.0 - uDropOpacity * 0.32);
        outCx = sin(dBelow * 4.0 - uFlowPhase * 2.2 + uPhase) * swayAmp;
        outCz = cos(dBelow * 3.2 - uFlowPhase * 1.8 + uPhase * 0.7) * swayAmp * 0.65;

        // Feather alpha invisibly onto the glazed curved wood flanks across the top 0.036 of overlap
        float topFeather = smoothstep(0.004, 0.038, sTop);
        outMask = topFeather * smoothstep(1.0, 0.965, v) * smoothstep(0.0018, 0.0070, max(rx, rz));
      }

      void main() {
        float u = position.x;
        float v = position.y;
        float ang = u * 6.2831853;
        float ca = cos(ang);
        float sa = sin(ang);

        float yC, rxC, rzC, cxC, czC, mC;
        evalFilament(v, yC, rxC, rzC, cxC, czC, mC);
        vec3 P = vec3(cxC + ca * rxC, yC, czC + sa * rzC);

        float epsV = 0.005;
        float yP, rxP, rzP, cxP, czP, mP;
        float yM, rxM, rzM, cxM, czM, mM;
        evalFilament(min(1.0, v + epsV), yP, rxP, rzP, cxP, czP, mP);
        evalFilament(max(0.0, v - epsV), yM, rxM, rzM, cxM, czM, mM);

        vec3 tu = vec3(-sa * max(rxC, 1e-4), 0.0, ca * max(rzC, 1e-4));
        vec3 tv = vec3(cxP + ca * rxP - (cxM + ca * rxM), yP - yM, czP + sa * rzP - (czM + sa * rzM));
        vec3 localN = safeNorm(cross(tu, tv));

        vV = v;
        vRadNorm = clamp(max(rxC, rzC) / 0.024, 0.0, 1.4);
        vAlphaMask = mC;

        vec4 wp = modelMatrix * vec4(P, 1.0);
        vWorldPos = wp.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * localN);
        vViewNormal = normalize(normalMatrix * localN);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      precision highp float;

      uniform sampler2D uSceneTex;
      uniform vec2 uResolution;
      uniform vec3 uDropSigma;
      uniform vec3 uDropCreamColor;
      uniform float uDropOpacity;
      uniform vec3 uShadowTint;
      uniform vec3 uStainColor;

      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec3 vViewNormal;
      varying float vV;
      varying float vRadNorm;
      varying float vAlphaMask;

      ${Fp}

      void main() {
        if (vAlphaMask < 0.01) discard;

        vec2 screenUv = gl_FragCoord.xy / uResolution;
        vec3 N = normalize(vWorldNormal);
        vec3 Nv = normalize(vViewNormal);
        vec3 V = normalize(cameraPosition - vWorldPos);
        float ndv = clamp(dot(N, V), 0.0, 1.0);

        // Crisp cylindrical liquid lens refraction (bends the warm studio backdrop cleanly through the thin syrup filament!)
        float refrAmp = 0.0052 * (0.70 + 0.55 * vRadNorm);
        vec2 refrVec = -Nv.xy * refrAmp * (0.62 + 0.65 * pow(1.0 - ndv, 0.78));

        vec3 refrCol;
        refrCol.r = texture2D(uSceneTex, clamp(screenUv + refrVec * 0.94, vec2(0.002), vec2(0.998))).r;
        refrCol.g = texture2D(uSceneTex, clamp(screenUv + refrVec * 1.00, vec2(0.002), vec2(0.998))).g;
        refrCol.b = texture2D(uSceneTex, clamp(screenUv + refrVec * 1.07, vec2(0.002), vec2(0.998))).b;

        // Rich juicy flavor Beer-Lambert tint (matches the wet stick runoff & hanging drops seamlessly!)
        float depthAmt = 0.42 + 0.46 * vRadNorm;
        refrCol *= exp(-uDropSigma * depthAmt);
        refrCol = mix(refrCol, refrCol * mix(vec3(1.0), uStainColor * 0.92 + vec3(0.10), 0.80), 0.44 * (1.0 - uDropOpacity * 0.85));

        vec3 camH = safeNorm(vec3(cameraPosition.x, 0.0, cameraPosition.z));
        vec3 camR = vec3(camH.z, 0.0, -camH.x);
        vec3 l1 = normalize(-0.48 * camR + vec3(0.0, 0.56, 0.0) + 0.68 * camH);
        vec3 l2 = normalize( 0.54 * camR + vec3(0.0, 0.42, 0.0) + 0.72 * camH);

        // Opaque creamy / chocolate / coconut milk filament support!
        float isMilkDrop = smoothstep(0.76, 0.98, uDropOpacity);
        float creamMix = smoothstep(0.04, 0.86, uDropOpacity) * mix(0.90, 0.98, isMilkDrop);
        if (creamMix > 0.005) {
          float cWrap = mix(0.62, 0.44, isMilkDrop) + 0.36 * clamp((dot(N, l1) + 0.45) / 1.45, 0.0, 1.0) + 0.20 * clamp((dot(N, l2) + 0.45) / 1.45, 0.0, 1.0);
          refrCol = mix(refrCol, uDropCreamColor * cWrap, creamMix);
        }

        // Crisp dark optical liquid edge contour so the thin glistening filament reads vividly against the bright studio backdrop!
        float darkContour = revStep(0.72, 0.14, ndv) * smoothstep(0.01, 0.15, ndv);
        vec3 darkRimTint = mix(uShadowTint * 0.48, uStainColor * 0.36, 0.58);
        vec3 col = mix(refrCol, refrCol * darkRimTint, darkContour * (0.82 - 0.38 * uDropOpacity));

        // Internal warm backlit caustic glow down the core of the liquid thread
        float coreGlow = pow(ndv, 1.5) * (1.0 - uDropOpacity * 0.80);
        col += (uStainColor * 0.45 + vec3(0.16, 0.10, 0.10)) * coreGlow * 0.26;

        // Crisp gliding vertical studio highlight stripe running down the glossy filament!
        float fresnel = 0.02 + 0.98 * pow(1.0 - ndv, 4.0);
        vec3 R = reflect(-V, N);
        float rxStudio = dot(R, camR);
        float stripRefl = exp(-sq((abs(rxStudio) - 0.56) / 0.17));
        vec3 envSpec = vec3(1.25, 1.18, 1.14) * (0.30 + 0.52 * stripRefl);
        col = mix(col, envSpec, clamp(fresnel * (0.44 - 0.18 * uDropOpacity), 0.0, 0.46));

        vec3 h1 = safeNorm(l1 + V);
        vec3 h2 = safeNorm(l2 + V);
        float spec1 = pow(max(dot(N, h1), 0.0), 210.0);
        float spec2 = pow(max(dot(N, h2), 0.0), 160.0);
        col += vec3(2.8, 2.70, 2.62) * (spec1 * 0.85 + spec2 * 0.52);

        float alpha = smoothstep(0.0, 0.06, ndv) * vAlphaMask;
        gl_FragColor = vec4(col, clamp(alpha * 0.99, 0.0, 1.0));
      }
    `}),d=new $r(i,u);return d.name=`stick-tip-filament`,d.frustumCulled=!1,d.visible=!1,{mesh:d,uniforms:l,dispose(){i.dispose(),u.dispose()}}}function Jp(){let e=new Float32Array(2001),t=new Float32Array(2001),n=new Float32Array(667),r=new Float32Array(667),i=[];for(let t=0;t<=28;t++){let i=t/28,a=1-2*i,o=i*Math.PI,s=Math.sin(o*.5)**1.65*Math.sin(o)/.654,c=Y(0,.16,i),l=Y(.02,.24,i);for(let i=0;i<=22;i++){let o=i===22?0:i/22*Math.PI*2,u=Math.cos(o),d=Math.sin(o),f=(u>=0?u*s:u*s*.3)-.04*s,p=d*s*.86,m=t*23+i;e[m*3]=f,e[m*3+1]=a,e[m*3+2]=p,n[m]=c*Y(-.22,.16,u),r[m]=l*Y(-.14,.24,u)}}for(let n=0;n<=28;n++)for(let r=0;r<=22;r++){let i=(n*23+r)*3;if(n===0){t[i]=.2,t[i+1]=.98,t[i+2]=0;continue}if(n===28){t[i]=0,t[i+1]=-1,t[i+2]=0;continue}let a=r===0?21:r-1,o=r===22?1:r+1,s=Math.max(0,n-1),c=Math.min(28,n+1),l=(n*23+o)*3,u=(n*23+a)*3,d=(c*23+r)*3,f=(s*23+r)*3,p=e[l]-e[u],m=e[l+1]-e[u+1],h=e[l+2]-e[u+2],g=e[d]-e[f],_=e[d+1]-e[f+1],v=e[d+2]-e[f+2],y=m*v-h*_,b=h*g-p*v,x=p*_-m*g,S=Math.hypot(y,b,x)||1;t[i]=y/S,t[i+1]=b/S,t[i+2]=x/S}for(let e=0;e<28;e++)for(let t=0;t<22;t++){let n=e*23+t,r=n+1,a=n+23,o=a+1;i.push(n,r,a),i.push(r,o,a)}let a=new kr;return a.setAttribute(`position`,new mr(e,3)),a.setAttribute(`normal`,new mr(t,3)),a.setAttribute(`aCollarFade`,new mr(n,1)),a.setAttribute(`aFilletFade`,new mr(r,1)),a.setIndex(i),a}var Yp=28,Xp=40,Zp=new Float32Array(41),Qp=new Float32Array(41),$p=new Float32Array(29),em=new Float32Array(29);for(let e=0;e<=Yp;e++){let t=e===Yp?0:e/Yp*Math.PI*2;$p[e]=Math.cos(t),em[e]=Math.sin(t)}function tm(){let e=1189,t=new Float32Array(e*3),n=new Float32Array(e*3),r=new Float32Array(e),i=new Float32Array(e),a=[];for(let e=0;e<Xp;e++)for(let t=0;t<Yp;t++){let n=e*29+t,r=n+1,i=n+29,o=i+1;a.push(n,r,i),a.push(r,o,i)}let o=new kr,s=new mr(t,3),c=new mr(n,3),l=new mr(r,1),u=new mr(i,1);return s.setUsage(Le),c.setUsage(Le),l.setUsage(Le),u.setUsage(Le),o.setAttribute(`position`,s),o.setAttribute(`normal`,c),o.setAttribute(`aCollarFade`,l),o.setAttribute(`aFilletFade`,u),o.setIndex(a),o}function nm(e,t,n,r,i,a){let o=.036*i;if(o<.002||t===`dormant`||t===`growing`&&n<.008)return{visible:!1,yBulbCenter:0,bulbR:0,pinchY:0};let s=e.attributes.position,c=e.attributes.normal,l=e.attributes.aCollarFade,u=e.attributes.aFilletFade,d=s.array,f=c.array,p=l.array,m=u.array,h=Zp,g=Qp,_=(e,t,n)=>{let r=J(.5+.5*(t-e)/Math.max(1e-5,n),0,1);return e+(t-e)*r+n*r*(1-r)},v=-.001,y=.0028*i,b=.009*i*(t===`growing`?.65+.35*J(n,0,1):1),x=-.011,S=o,C=-o;if(t===`recoiling`){let e=J(r,0,1),t=Math.exp(-e*4.8)*Math.cos(e*Math.PI*1.15),n=Math.min(-.002,a*Math.max(-.04,t)),i=Math.max(.0012,o*(.2+.14*Math.sin(e*Math.PI))*(1-.68*e)),s=o*(1.42-.52*e);if(n>=-.003)return{visible:!1,yBulbCenter:0,bulbR:0,pinchY:0};let c=n+i;for(let e=0;e<=Xp;e++){let t=e/Xp,r=t<.72?t:.72+.28*Math.sin((t-.72)/.28*Math.PI*.5),a=b+(n-b)*r;if(g[e]=a,e===Xp)h[e]=0;else if(a<=c){let t=J((c-a)/Math.max(1e-4,i),0,1);h[e]=i*Math.sqrt(Math.max(0,1-t*t))}else{let t=J((y-a)/Math.max(1e-4,y-c),0,1),n=s*Math.exp(-t*2.5);h[e]=_(n,i*(.72+.28*t),i*.48)}}S=i,x=c}else{let e,i,a,s,c,l,u;if(t===`growing`){let t=J(n,0,1);S=o*t**.72,e=S*(.76+.44*Y(.25,1,t)),x=-o*(.85*t**.65+2*t**1.25)+e,i=Math.max(o*.7,S*(2.32-.52*t)),u=Y(.48,1,t),a=S*(1-.44*u),s=1.95,c=1.15,l=.48}else{let t=J(r,0,1);S=o*(1-.07*Math.sin(t*Math.PI*.85)),e=o*(1.2+.22*Math.sin(t*Math.PI*.8)+.04*t);let n=3.55*o*t**2.05;x=-1.65*o-n,i=o*(1.8-.26*t),a=Math.max(.004*o,o*.56*Math.max(0,1-t)**1.08),s=1.95+.35*t,c=1.15+.32*t,l=.48+.04*t,u=1}let d=x-e,f=Math.min(y-.002,Math.max(x+.002,y+(x-y)*l));if(C=f,d>=-.002)return{visible:!1,yBulbCenter:x,bulbR:S,pinchY:C};let p=Math.max(1e-4,y-x),m=Math.max(1e-4,y-f),_=Math.max(1e-4,f-x),v=Math.max(1e-4,b-y);for(let t=0;t<=Xp;t++){let n=t/Xp,r=n<.72?n:.72+.28*Math.sin((n-.72)/.28*Math.PI*.5),o=b+(d-b)*r;if(g[t]=o,t===Xp)h[t]=0;else if(o<=x){let n=J((x-o)/Math.max(1e-4,e),0,1);h[t]=S*Math.sqrt(Math.max(0,1-n*n))}else{let e;if(o<=y){let t=J((o-x)/p,0,1);e=S+(i-S)*t**1.75}else{let t=J((o-y)/v,0,1);e=i*(1+.22*t)}let n;if(o<=f){let e=J((f-o)/_,0,1)**+c,t=e*e*(3-2*e);n=a+(S-a)*t}else if(o<=y){let e=J((o-f)/m,0,1);n=a+(i-a)*e**+s}else{let e=J((o-y)/v,0,1);n=i*(1+.22*e)}h[t]=e+(n-e)*u}}}let w=Math.max(.006,Math.min(.018,Math.max(.005,v-x)*.72)),T=0;for(let e=0;e<=Xp;e++){let t=h[e];t>T&&(T=t);let n=g[e],r=e>0?e-1:0,i=e<Xp?e+1:Xp,a=h[i]-h[r],o=g[i]-g[r],s=1/(Math.hypot(-o,a)||1),c=-o*s,l=a*s,u=1-Y(v,b-.001,n),_=Y(v,v-w,n),y=e*29;if(e===Xp)for(let e=0;e<=Yp;e++){let t=y+e,r=t*3;d[r]=0,d[r+1]=n,d[r+2]=0,f[r]=0,f[r+1]=-1,f[r+2]=0,p[t]=u,m[t]=_}else for(let e=0;e<=Yp;e++){let r=$p[e],i=em[e],a=y+e,o=a*3;d[o]=r*t,d[o+1]=n,d[o+2]=i*t,f[o]=r*c,f[o+1]=l,f[o+2]=i*c,p[a]=u,m[a]=_}}s.needsUpdate=!0,c.needsUpdate=!0,l.needsUpdate=!0,u.needsUpdate=!0;let E=g[Xp],D=.5*(b+E),O=.5*Math.abs(b-E);return e.boundingSphere||=new xr,e.boundingSphere.center.set(0,D,0),e.boundingSphere.radius=Math.hypot(T,O)+.005,{visible:!0,yBulbCenter:x,bulbR:S,pinchY:C}}function rm(e,t=`off`,n=Jf,r=!1){let i=[],a=t,o={...Ip},s=ep(n),c=r?260:Lp,l=r?600:Rp,u=r?96:zp,d=c+l+u,f={uSceneTex:{value:null},uDropFieldTex:{value:null},uResolution:{value:new G(1280,720)},uTime:{value:0},uDropSag:{value:o.sag},uDropStretch:{value:o.stretch},uDropSize:{value:o.size},uEdgeSoftness:{value:o.edgeBlur},uShadowStrength:{value:o.shadow},uShadowBlur:{value:o.shadowBlur},uRimDark:{value:o.rimDark},uDropSigma:{value:new K(...s.dropSigma)},uDropCreamColor:{value:new K(...s.dropCreamColor)},uDropOpacity:{value:0},uShadowTint:{value:new K(...s.shadowTint)},uStainColor:{value:new K(...s.stainColor)}};function p(e){let t=ep(e);f.uDropSigma.value.set(...t.dropSigma),f.uDropCreamColor.value.set(...t.dropCreamColor),f.uDropOpacity.value=0,f.uShadowTint.value.set(...t.shadowTint),f.uStainColor.value.set(...t.stainColor)}let m=new so(1,1),h=new ss;h.index=m.index,h.attributes.position=m.attributes.position;let g=new Float32Array(d*3),_=new Float32Array(d*3),v=new Float32Array(d*4),y=new Float32Array(d*3),b=new ri(g,3),x=new ri(_,3),S=new ri(v,4),C=new ri(y,3);b.setUsage(Le),x.setUsage(Le),S.setUsage(Le),C.setUsage(Le),h.setAttribute(`aCenter`,b),h.setAttribute(`aNormal`,x),h.setAttribute(`aParams`,S),h.setAttribute(`aMotion`,C),h.instanceCount=d;let w=Hp(f),T=new $r(h,w);T.frustumCulled=!1,T.name=`water-metaball-splats`;let E=new Fn;E.add(T),i.push(m,h,w);let D=new so(2,2),O=Up(f,r),k=new Fn;k.add(new $r(D,O)),i.push(D,O);let A=new En,j=Gp(f,e);A.add(j.mesh);let M=Kp(f,e);A.add(M.group);let N=0;i.push(j,M);let P=Wp(f,.044,.56,!0,!1),F=Wp(f,.046,.56,!1,!1),I=Wp(f,.028,.58,!0,!0),L=new co(1,r?14:24,r?10:18),R=Jp();i.push(P,F,I,L,R);let ee=X.stickEdgeX,te=[{side:-1,maxR:.024,dormantDur:.3,spawnDropY:.018,phase:.4},{side:-1,maxR:.015,dormantDur:2,spawnDropY:.052,phase:2.1},{side:-1,maxR:.02,dormantDur:3.8,spawnDropY:.024,phase:3.9},{side:-1,maxR:.013,dormantDur:5.5,spawnDropY:.078,phase:5.5},{side:1,maxR:.023,dormantDur:1,spawnDropY:.02,phase:1.3},{side:1,maxR:.014,dormantDur:2.8,spawnDropY:.062,phase:3.1},{side:1,maxR:.019,dormantDur:4.6,spawnDropY:.026,phase:4.8},{side:1,maxR:.013,dormantDur:6.3,spawnDropY:.088,phase:.9}].map((e,t)=>{let n=new $r(R,I);return n.visible=!1,n.name=`stick-edge-drop-${t}`,e.side<0&&(n.rotation.y=Math.PI),A.add(n),{side:e.side,stage:`dormant`,y:X.yBottom-e.spawnDropY,radius:0,maxR:e.maxR,velY:0,stageTime:0,dormantDur:e.dormantDur,initDormantDur:e.dormantDur,spawnDropY:e.spawnDropY,phase:e.phase,mesh:n}}),ne=new Float32Array(9216),z=new Float32Array(9216),re=!1,B=0,ie=new Float32Array(4),ae=e*17.3;for(let e=0;e<Vp;e++){let t=e/95;for(let n=0;n<Bp;n++){let r=n/Bp*Math.PI*2,i=Math.sin(r),a=Math.cos(r),o=Gu(i*3.8+ae,t*5.2,a*3.8,3),s=Gu(i*11+ae*1.7,t*14,a*11,2);z[e*Bp+n]=o*.65+s*.35}}function oe(e,t,n){let r=(t%1+1)%1,i=J(n,0,1),a=r*Bp,o=i*95,s=Math.floor(a)%Bp,c=(s+1)%Bp,l=Math.min(95,Math.floor(o)),u=Math.min(95,l+1),d=a-Math.floor(a),f=o-l,p=e[l*Bp+s]*(1-d)+e[l*Bp+c]*d,m=e[u*Bp+s]*(1-d)+e[u*Bp+c]*d;return p*(1-f)+m*f}function se(e,t,n){if(n<=0)return;re=!0;let r=(e%1+1)%1,i=J(t,0,1),a=Math.floor(r*Bp)%Bp,o=Math.min(95,Math.floor(i*95));for(let e=-1;e<=1;e++){let t=o+e;if(!(t<0||t>=Vp))for(let r=-1;r<=1;r++){let i=(a+r+Bp)%Bp,o=r===0&&e===0?1:r===0||e===0?.55:.25,s=t*Bp+i;ne[s]=Math.min(1,ne[s]+n*o)}}}let ce=Vu(e*409+19),le=[];for(let e=0;e<c;e++){let t=e<Math.floor(c*.52),n,r,i;if(t){let t=e%2==0?.25:.75;n=(t+(t===.25?-.018:.018)+(ce()-.5)*.082+1)%1,r=.06+ce()*.88,i=.0048+ce()**2.2*.0145}else n=ce()<.88?((ce()-.5)*.44+1)%1:.5+(ce()-.5)*.36,r=.07+ce()*.87,i=.0044+ce()**2.35*.0125;le.push({uNorm:n,vNorm:r,initU:n,initV:r,radius:i,initRadius:i,maxRadius:.052+ce()*.014,growRate:45e-5+ce()**1.55*.00145,velV:0,velU:0,sliding:!1,pinBias:.92+ce()*.36,trailDistAccum:0,runArcLen:0,wobble:0,wobblePhase:ce()*Math.PI*2,isRim:t,pos:new K,normal:new K(0,0,1),alive:!0,respawnDelay:0})}let ue=Array.from({length:l},()=>({uNorm:0,vNorm:0,baseRadius:0,life:0,maxLife:1,arcPhase:0,plumpness:.42,juiceTint:.26,pos:new K,normal:new K(0,0,1)})),de=0;function fe(e,t,n,r,i,a,o){let s=ue[de];de=(de+1)%l,s.uNorm=e,s.vNorm=t,s.baseRadius=n,s.life=1,s.maxLife=o,s.arcPhase=r,s.plumpness=i,s.juiceTint=a}let pe=[{side:-1,slotFrac:.94,minSpan:0,lobeIndex:0,anchorU:.855,anchorV:.01,initStage:`dormant`,initGrow:0,growRate:.036,scale:.84,dormantDur:2.6},{side:-1,slotFrac:.5,minSpan:.15,lobeIndex:0,anchorU:.895,anchorV:.01,initStage:`dormant`,initGrow:0,growRate:.031,scale:.56,dormantDur:5.2},{side:-1,slotFrac:.06,minSpan:.07,lobeIndex:1,anchorU:.935,anchorV:.01,initStage:`dormant`,initGrow:0,growRate:.029,scale:.7,dormantDur:7.8},{side:1,slotFrac:.06,minSpan:0,lobeIndex:2,anchorU:.065,anchorV:.01,initStage:`dormant`,initGrow:0,growRate:.034,scale:.82,dormantDur:3.8},{side:1,slotFrac:.5,minSpan:.15,lobeIndex:2,anchorU:.105,anchorV:.01,initStage:`dormant`,initGrow:0,growRate:.03,scale:.54,dormantDur:6.4},{side:1,slotFrac:.94,minSpan:.07,lobeIndex:3,anchorU:.145,anchorV:.01,initStage:`dormant`,initGrow:0,growRate:.028,scale:.68,dormantDur:9}],me=Vu(e*613+41),he=pe.map((t,n)=>{let r=e===1?0:(me()-.5)*.012,a=t.initStage,o=t.initGrow,s=tm(),c=new $r(s,P);c.name=`pendant-neck-${n}`,A.add(c);let l=new $r(L,F);l.visible=!1,l.name=`pendant-fall-${n}`,A.add(l),i.push(s);let u=(t.anchorU+r+1)%1;return{side:t.side,slotFrac:t.slotFrac,minSpan:t.minSpan,lobeIndex:t.lobeIndex,anchorU:u,initAnchorU:u,anchorV:t.anchorV,stage:a,initStage:a,grow:o,initGrow:o,stageTime:0,dormantDuration:t.dormantDur,pinchDuration:.85,recoilDuration:.42,growRate:t.growRate,scale:t.scale,neckGeo:s,neckMesh:c,fallMesh:l,fallActive:!1,fallTime:0,fallPos:new K,fallVelY:0,fallR:.036*t.scale,recoilStartY:-.07*t.scale,slotFits:!0,minSafeAbsX:X.stickEdgeX+.074,maxSafeAbsX:.5}}),ge=tm();nm(ge,`growing`,.72,0,1,0),i.push(ge);let _e=[];{let t=Vu(e*919+173),n=[[],[]];for(let e=0;e<2;e++){let r=e===0?-1:1,i=t(),a=[];for(let o=0;o<40;o++){let s=o<16||o%3!=2,c=.03+((o+.5)*.6180339887498949+i)%1*.94,l=t(),u=Y(14,39,o),d=s?(.28+l**1.42*.56)*(1-u*.34):(.24+l**1.55*.34)*(1-u*.25),f=J(c+(t()-.5)*(s?.045:.1),.02,.98),p=s?(t()-.45)*.38:o%2==0?.34+t()*.22:-.46+t()*.22,m=.024*(1-u*.45);for(let e=0;e<12;e++){let e=!1;for(let t=0;t<a.length;t++){let n=a[t],r=(f-n.s)*.34,i=(p-n.z)*.08,o=(d+n.r)*m+.005;if(r*r+i*i<o*o){e=!0;break}}if(!e)break;f=J(c+(t()-.5)*.11,.02,.98),p=s?(t()-.45)*.46:o%2==0?.3+t()*.26:-.5+t()*.26}a.push({s:f,z:p,r:d});let h=o%4,g=h===0?0:h===1?.06:h===2?.14:.22;n[e].push({side:r,slotFrac:f,zFrac:p,baseScale:d,elong:.84+Math.min(1,d)*.24+(t()-.5)*.08,minSpan:g,appearAt:.02+t()*.42,freq:.45+t()*.65,phase:t()*Math.PI*2})}}for(let e=0;e<40;e++)_e.push(n[0][e],n[1][e])}let ve=new di(ge,P,_e.length);ve.name=`bottom-rim-pearls`,ve.frustumCulled=!1,ve.count=0,ve.visible=!1,A.add(ve),i.push(ve);let ye=qp(e,{uSceneTex:f.uSceneTex,uResolution:f.uResolution,uTime:f.uTime,uDropSigma:f.uDropSigma,uDropCreamColor:f.uDropCreamColor,uDropOpacity:f.uDropOpacity,uShadowTint:f.uShadowTint,uStainColor:f.uStainColor});A.add(ye.mesh),i.push(ye);let be=tm();nm(be,`growing`,.5,0,1,0);let V=new $r(be,P);V.name=`stick-tip-final-neck`,V.frustumCulled=!1,V.visible=!1,A.add(V),i.push(be);let xe=Array.from({length:4},(e,t)=>{let n=new $r(L,F);return n.name=`stick-tip-final-drop-${t}`,n.frustumCulled=!1,n.visible=!1,A.add(n),{mesh:n,active:!1,y:X.stickBottomY,velY:0,radius:.025,time:0}}),Se=0,Ce=0,we=0,Te=`idle`,Ee=0,De=0,H=0,Oe=0;function ke(e,t,n){if(!e.bottomLobes)return;let r;r=t<-.26?0:t<0?1:t<.26?2:3,e.bottomLobes[r]=Math.min(1.55,e.bottomLobes[r]+n*1.4)}let Ae=new K,U=new K;function je(){return{u:new Float32Array(45),x0:new Float32Array(45),y0:new Float32Array(45),ny0:new Float32Array(45),flatEdgeAbsX:0,innerPouchY:1/0,maxRimAbsX:0,hasSmooth:!1}}let Me=je(),W=je(),Ne={found:!1,u:0,y:0,ny:0},Pe={found:!1,u:0,v:.008,minSafeAbsX:0,maxSafeAbsX:0,availSpan:0};function Fe(e,t,n,r,i=0){let a=t<0?.985:.015,o=t<0?.752:.248,s=1/0,c=1/0,l=0,u=-1,d=0;for(let t=0;t<=44;t++){let i=a+(o-a)*(t/44);r.u[t]=i,e.sampleLiveSurface(i,.008,Ae,U),r.x0[t]=Ae.x,r.y0[t]=Ae.y,r.ny0[t]=U.y;let f=Math.abs(Ae.x),p=-.5-U.y;if(p>=0)f>l&&(l=f);else if(t>0&&u>=0){let e=u-p,t=e>1e-6?J(u/e,0,1):0,n=d+(f-d)*t;n>l&&(l=n)}u=p,d=f,f>=X.stickEdgeX+.012&&f<=X.stickEdgeX+.072&&U.y<=-.45&&Ae.y<c&&(c=Ae.y),f>=n&&U.y<=-.72&&Ae.y<s&&(s=Ae.y)}let f=n,p=-1,m=n;for(let e=0;e<=44;e++){let t=Math.abs(r.x0[e]),i=Math.min(-.74-r.ny0[e],s+.014-r.y0[e]);if(t>=n){if(i>=0)t>f&&(f=t);else if(e>0&&p>=0){let e=p-i,n=e>1e-6?J(p/e,0,1):0,r=m+(t-m)*n;r>f&&(f=r)}}p=i,m=t}if(r.innerPouchY=c,i>0&&r.hasSmooth){let e=1-Math.exp(-i*16);r.flatEdgeAbsX+=(f-r.flatEdgeAbsX)*e,r.maxRimAbsX+=(l-r.maxRimAbsX)*e}else r.flatEdgeAbsX=f,r.maxRimAbsX=l,r.hasSmooth=!0}function Ie(e,t){for(let n=0;n<44;n++){let r=Math.abs(e.x0[n]),i=Math.abs(e.x0[n+1]);if(t>=(r<=i?r:i)&&t<=(r<=i?i:r)&&(e.ny0[n]<=-.6||e.ny0[n+1]<=-.6)){let a=i-r,o=Math.abs(a)>1e-6?J((t-r)/a,0,1):0;return Ne.found=!0,Ne.u=e.u[n]+(e.u[n+1]-e.u[n])*o,Ne.y=e.y0[n]+(e.y0[n+1]-e.y0[n])*o,Ne.ny=e.ny0[n]+(e.ny0[n+1]-e.ny0[n])*o,Ne}}let n=-1,r=1/0;for(let i=0;i<=44;i++){if(e.ny0[i]>-.66)continue;let a=Math.abs(Math.abs(e.x0[i])-t);a<r&&(r=a,n=i)}return n<0||r>.05?(Ne.found=!1,Ne.u=0,Ne.y=0,Ne.ny=0,Ne):(Ne.found=!0,Ne.u=e.u[n],Ne.y=e.y0[n],Ne.ny=e.ny0[n],Ne)}function Re(e,t,n,r,i){let a=t<0?.8685:.1315,o=.036*Math.max(.76,r)*1.92,s=i+.022,c=e.flatEdgeAbsX-o*1.05-.014,l=c-s;if(Pe.v=.008,Pe.minSafeAbsX=s,Pe.maxSafeAbsX=c,Pe.availSpan=l,l<-.018)return Pe.found=!1,Pe.u=a,Pe;let u=Math.max(s,c),d=Ie(e,J(l<=0?(s+c)*.5:s+l*n,s,u));return d.found?(Pe.found=!0,Pe.u=d.u,Pe):(Pe.found=!1,Pe.u=a,Pe)}function ze(e,t){let n=o.dripRate;if(n<=.001)return;let r=he[0],i=999;for(let t=0;t<he.length;t++){let n=Math.abs(Be(e,he[t].anchorU));n<i&&(i=n,r=he[t])}if(!r)return;let a=t*n;r.stage===`growing`?r.grow=Math.min(1,r.grow+a):r.stage===`dormant`&&(r.stageTime+=a*14,r.stageTime>=r.dormantDuration&&(r.stage=`growing`,r.grow=0,r.stageTime=0))}function Be(e,t){let n=t-e;return n>.5&&--n,n<-.5&&(n+=1),n}function Ve(e,t,n){for(let t=0;t<le.length;t++){let n=le[t];n.alive&&e.sampleLiveSurface(n.uNorm,n.vNorm,n.pos,n.normal)}let r=n?.8:.82;for(let i=0;i<le.length;i++){let a=le[i];if(a.alive)for(let o=i+1;o<le.length;o++){let i=le[o];if(!i.alive)continue;let s=a.radius+i.radius,c=s*1.45,l=i.pos.x-a.pos.x;if(Math.abs(l)>c)continue;let u=i.pos.y-a.pos.y;if(Math.abs(u)>c)continue;let d=i.pos.z-a.pos.z;if(Math.abs(d)>c)continue;let f=l*l+u*u+d*d,p=s*r;if(f<p*p){let t=a.radius>=i.radius?a:i,r=a.radius>=i.radius?i:a,s=t.radius*t.radius*t.radius,c=r.radius*r.radius*r.radius,l=s+c,u=c/l,d=Be(t.uNorm,r.uNorm);if(t.uNorm=(t.uNorm+d*u*.68+1)%1,t.vNorm=J(t.vNorm+(r.vNorm-t.vNorm)*u*.68,.024,.95),t.radius=Math.min(t.maxRadius,Math.cbrt(l)),n||(a.sliding||i.sliding?(t.velV=Math.max(t.velV,r.velV)+(.06+u*.14),t.velU=J(t.velU*(1-u)+r.velU*u+d*.08,-.025,.025),t.sliding=!0):t.radius>=.034*t.pinBias&&(t.sliding=!0,t.velV=.12+u*.08,t.velU=0),t.wobble=Math.min(1,t.wobble+.55+u*.65),se(t.uNorm,t.vNorm,.45)),e.sampleLiveSurface(t.uNorm,t.vNorm,t.pos,t.normal),r.alive=!1,r.radius=0,r.velV=0,r.velU=0,r.sliding=!1,r.respawnDelay=n?1.8+o*.37%5:2.5+o*.53%6.5,t===i)break}else if(!n&&t>0&&f<c*c){let e=Y(c,p,Math.sqrt(f)||1e-4);if(a.sliding&&!i.sliding&&i.vNorm<a.vNorm+.02){let n=Be(a.uNorm,i.uNorm);a.velU+=J(n,-.03,.03)*e*t*1.4}else if(i.sliding&&!a.sliding&&a.vNorm<i.vNorm+.02){let n=Be(i.uNorm,a.uNorm);i.velU+=J(n,-.03,.03)*e*t*1.4}else{let n=a.radius>=i.radius?a:i,r=a.radius>=i.radius?i:a,o=Be(r.uNorm,n.uNorm);r.uNorm=(r.uNorm+o*e*t*.42+1)%1,r.vNorm=J(r.vNorm+(n.vNorm-r.vNorm)*e*t*.42,.025,.95)}}}}}let He=!1,Ue=Vu(e*911+73),We=new K,Ge=new K;function Ke(){ne.fill(0),re=!1,B=0,ct=-999,lt=-1,Me.hasSmooth=!1,W.hasSmooth=!1,Ue=Vu(e*911+73);for(let e of le)e.uNorm=e.initU,e.vNorm=e.initV,e.radius=e.initRadius,e.velV=0,e.velU=0,e.sliding=!1,e.trailDistAccum=0,e.runArcLen=0,e.wobble=0,e.alive=!0,e.respawnDelay=0;for(let e of ue)e.life=0,e.baseRadius=0;for(let e of he)e.anchorU=e.initAnchorU,e.stage=e.initStage,e.grow=e.initGrow,e.stageTime=0,e.fallActive=!1,e.fallTime=0,e.fallVelY=0,e.fallMesh.visible=!1,e.neckMesh.visible=!1,e.slotFits=!0;for(let e of te)e.stage=`dormant`,e.y=X.yBottom-e.spawnDropY,e.radius=0,e.velY=0,e.stageTime=0,e.dormantDur=e.initDormantDur,e.mesh.visible=!1;et(),it(),h.instanceCount=0,O.uniforms.uHasDropField.value=0,j.uniforms.uIceBottomY.value=X.yBottom,j.uniforms.uIceTopY.value=X.yTop,j.uniforms.uIceAmount.value=1,j.uniforms.uStickWetness.value=0,j.uniforms.uMelt.value=0,j.mesh.visible=!1,M.uniforms.uIceBottomY.value=X.yBottom,M.uniforms.uIceAmount.value=1,M.uniforms.uLeftFunnelY.value=X.yBottom,M.uniforms.uRightFunnelY.value=X.yBottom,M.uniforms.uLeftFunnelW.value=0,M.uniforms.uRightFunnelW.value=0,M.uniforms.uMelt.value=0,N=0,M.uniforms.uFlowRate.value=0,M.group.visible=!1,ye.mesh.visible=!1,ye.uniforms.uFlowPhase.value=0,ye.uniforms.uReach.value=0,ye.uniforms.uThickness.value=0,ye.uniforms.uTailDrop.value=0,ye.uniforms.uCollarAmt.value=0,Se=0,Ce=0,we=0,Te=`idle`,Ee=0,De=0,H=0,Oe=0,V.visible=!1;for(let e of xe)e.active=!1,e.mesh.visible=!1;ve.count=0,ve.visible=!1,He=!1}function qe(e,t,n,r,i){let a=(1+e.melt*2.1)*i,o=Y(fd-.02,pd+.04,e.melt);if(o<=.005)return;if(re){let e=Math.exp(-r*.085),t=!1;for(let n=0;n<ne.length;n++)ne[n]>.001?(ne[n]*=e,t=!0):ne[n]=0;re=t}let s=1/Bp;for(let i=0;i<le.length;i++){let c=le[i];if(!c.alive){if(c.respawnDelay-=r*a,c.respawnDelay<=0&&e.melt<.58){if(c.isRim){let e=i%2==0?.25:.75;c.uNorm=(e+(e===.25?-.018:.018)+(Ue()-.5)*.08+1)%1}else c.uNorm=((Ue()-.5)*.44+1)%1;c.vNorm=.2+Ue()*.74,c.radius=.0014,c.velV=0,c.velU=0,c.sliding=!1,c.trailDistAccum=0,c.runArcLen=0,c.wobble=0,c.alive=!0}continue}t.sampleLiveSurface(c.uNorm,c.vNorm,c.pos,c.normal);let l=kd(c.pos.x,c.pos.y,e),u=e.pointerHeat>.001?e.pointerHeat*Math.exp(-((c.pos.x-e.pointerX)**2+(c.pos.y-e.pointerY)**2)/.14):0,d=1+l*3.5+u*6.5,f=n.sampleThickness(c.uNorm,c.vNorm);if(f>.36&&!c.isRim){let e=Y(.36,.72,f)*r*.55,t=Math.min(c.radius,e*.032);if(c.radius-=t,n.deposit(c.uNorm,c.vNorm,t*4.2,1),c.vNorm=Math.max(.028,c.vNorm-Y(.32,.85,f)*.022*r),c.radius<.0038){c.alive=!1,c.radius=0,c.sliding=!1,c.respawnDelay=4.5+Ue()*6;continue}}let p=Math.max(oe(ne,c.uNorm,c.vNorm),Y(.18,.55,f)),m=oe(ne,c.uNorm,Math.max(.02,c.vNorm-.025)),h=Math.max(p,m*.85),g=oe(ne,c.uNorm-s*1.8,Math.max(.02,c.vNorm-.015)),_=oe(ne,c.uNorm+s*1.8,Math.max(.02,c.vNorm-.015))-g,v=oe(z,c.uNorm,c.vNorm),y=oe(z,c.uNorm-s*1.5,c.vNorm),b=oe(z,c.uNorm+s*1.5,c.vNorm)-y,x=1-Y(.24,.68,n.sampleRime(c.uNorm,c.vNorm));c.radius=Math.min(c.maxRadius,c.radius+c.growRate*.72*r*a*d*o*x);let S=.88+v*.34,C=1-h*.35,w=1/(1+u*.5+l*.25),T=.036*c.pinBias*S*C*w;if(!c.sliding)c.radius>=T&&x>.25&&e.melt>=.195&&n.avgRime<.06&&(c.sliding=!0,c.velV=.12+(c.radius-T)*5,c.velU=0,c.runArcLen=0,c.trailDistAccum=0);else{let e=1.65+Math.max(0,c.radius-.024)*75*(1+h*.8)*(1+u*.9),t=1.9+v*.65*(1-h*.55);c.velV+=(e-c.velV*t)*r,c.velV=J(c.velV,.11,.74*(1+u*.55));let a=_*(.035+c.velV*.55),o=-b*(.015+c.velV*.24),s=0,l=c.uNorm>.5?c.uNorm-1:c.uNorm;if(Math.abs(l)<.16){let e=(l>0?.044:-.044)-l;Math.abs(e)<.032&&(s=e*.12)}c.velU+=(a+o+s-c.velU*6.5)*r;let d=Math.min(.02,c.velV*.24);c.velU=J(c.velU,-d,d);let f=c.uNorm,p=c.vNorm,m=.14+.86*Y(-.72,-.15,c.normal.y),g=c.velV*r*m,y=c.velU*r*m;c.vNorm-=g,c.uNorm=(c.uNorm+y+1)%1,se(c.uNorm,c.vNorm,J(g*14,.06,.45)),n.deposit(c.uNorm,c.vNorm,J(g*2.2,.008,.08),1);let x=Math.hypot(y*3.2,g*2.1);c.trailDistAccum+=x,c.runArcLen+=x;let S=J(c.radius*(.3+J(c.velV*1.1,0,.1)),.005,.0125),C=S*.48;if(c.trailDistAccum>=C){let e=Math.min(5,Math.floor(c.trailDistAccum/C));for(let t=1;t<=e;t++){let n=t/e;fe((f+Be(f,c.uNorm)*n+1)%1,p+(c.vNorm-p)*n+c.radius*.34,S,c.runArcLen*28+t*.5,.38,c.isRim?.32:.26,9.5+i%7*.85)}c.trailDistAccum-=e*C;let t=1-h*.72,n=e*S*S*S*.045*t;c.radius=Math.max(.024,Math.cbrt(Math.max(1e-8,c.radius**3-n)))}}if(c.wobble>.001&&(c.wobble*=Math.exp(-r*5),c.wobblePhase+=r*24),c.normal.y<-.44||c.vNorm<.048){let t=999;for(let e=0;e<he.length;e++){let n=Be(c.uNorm,he[e].anchorU);Math.abs(n)<Math.abs(t)&&(t=n)}Math.abs(t)<.036&&(c.uNorm=(c.uNorm+J(t,-.008,.008)*Math.min(1,r*.65)+1)%1);let n=Y(-.78,-.25,c.normal.y);c.vNorm=Math.max(.018,c.vNorm-r*.006*n),c.velV*=Math.exp(-r*6),c.velU*=Math.exp(-r*8);let i=c.radius,a=Math.min(c.radius,r*(.034+c.radius*.65));if(c.radius=Math.max(0,c.radius-a),i>c.radius){let t=(i**3-c.radius**3)/.042**3;ke(e,c.pos.x,J(t*.75,0,.055)),ze(c.uNorm,J(t*.16,0,.045))}c.radius<.0018&&(c.alive=!1,c.radius=0,c.velV=0,c.velU=0,c.sliding=!1,c.respawnDelay=3.5+Ue()*5.5)}}Ve(t,r,!1);for(let e=0;e<ue.length;e++){let t=ue[e];t.life>0&&(t.life=Math.max(0,t.life-r/t.maxLife))}}let Je=Vu(e*733+109),Ye=[];for(let e=0;e<10;e++){let t=e<6,n,r,i;if(t){let t=e%2==0?.25:.75;n=(t+(t===.25?-.022:.022)+(Je()-.5)*.075+1)%1,r=.08+Je()*.4,i=.003+Je()**2*.0044}else n=((Je()-.5)*.4+1)%1,r=.1+Je()*.34,i=.0028+Je()**2*.0042;let a=7e-5+Je()**1.95*24e-5,o=.0285+Je()*.007;Ye.push({uNorm:n,vNorm:r,initU:n,initV:r,radius:i,initRadius:i,maxRadius:.036,growRate:a,breakFreeR:o,isRim:t,alive:!0,absorbing:!1,respawnDelay:0,slipping:!1,velV:0,velU:0,wobble:0,wobblePhase:Je()*Math.PI*2,pos:new K,normal:new K(0,0,1)})}function Xe(e){a=e}function Ze(){return a}function Qe(e){e.sag!==void 0&&(o.sag=J(e.sag,0,1.6),f.uDropSag.value=o.sag),e.stretch!==void 0&&(o.stretch=J(e.stretch,.85,1.8),f.uDropStretch.value=o.stretch),e.edgeBlur!==void 0&&(o.edgeBlur=J(e.edgeBlur,0,1.5),f.uEdgeSoftness.value=o.edgeBlur),e.shadow!==void 0&&(o.shadow=J(e.shadow,0,1.5),f.uShadowStrength.value=o.shadow),e.shadowBlur!==void 0&&(o.shadowBlur=J(e.shadowBlur,.2,2),f.uShadowBlur.value=o.shadowBlur),e.rimDark!==void 0&&(o.rimDark=J(e.rimDark,0,1.5),f.uRimDark.value=o.rimDark),e.size!==void 0&&(o.size=J(e.size,.5,1.8),f.uDropSize.value=o.size),e.bottomPool!==void 0&&(o.bottomPool=J(e.bottomPool,0,2)),e.dripRate!==void 0&&(o.dripRate=J(e.dripRate,0,2)),e.bottomDrops!==void 0&&(o.bottomDrops=Math.round(J(e.bottomDrops,0,80)))}function $e(){return{...o}}function et(){for(let e of Ye)e.uNorm=e.initU,e.vNorm=e.initV,e.radius=e.initRadius,e.alive=!0,e.absorbing=!1,e.respawnDelay=0,e.slipping=!1,e.velV=0,e.velU=0,e.wobble=0}let tt=Vu(e*1217+53),nt=Array.from({length:u},()=>({uNorm:0,vNorm:0,radius:0,targetRadius:0,velV:0,velU:0,slipping:!1,wobble:0,wobblePhase:0,alive:!1,pos:new K,normal:new K(0,0,1)})),rt=0;function it(){for(let e=0;e<nt.length;e++){let t=nt[e];t.alive=!1,t.radius=0,t.targetRadius=0,t.slipping=!1,t.velV=0,t.velU=0,t.wobble=0}rt=0}function at(e,t,n,r){if(a===`off`||n<=.008)return;let i=J(Math.round(.6+n*1.8),1,2);for(let n=0;n<i;n++){let n=tt()*Math.PI*2,i=Math.sqrt(tt())*.026,a=(e+Math.cos(n)*i*.72+1)%1,o=J(t+Math.sin(n)*i*1.15,.055,.945);if(r.sampleRime(a,o)>.68)continue;let s=.003+tt()**1.95*.0052,c=!1;for(let e=0;e<nt.length;e++){let t=nt[e];if(!t.alive)continue;let n=Be(t.uNorm,a),r=t.vNorm-o;if(n*n*2+r*r<22e-5){t.targetRadius=Math.min(.03,Math.cbrt(t.targetRadius**3+s**3*.72)),t.wobble=Math.min(.85,t.wobble+.45),c=!0;break}}if(c)continue;let l=-1;for(let e=0;e<nt.length;e++){let t=(rt+e)%nt.length;if(!nt[t].alive){l=t,rt=(t+1)%nt.length;break}}l<0&&(l=rt,rt=(rt+1)%nt.length);let u=nt[l];u.uNorm=a,u.vNorm=o,u.targetRadius=s,u.radius=s*.62,u.velV=0,u.velU=0,u.slipping=!1,u.wobble=.55,u.wobblePhase=tt()*Math.PI*2,u.alive=!0}}function ot(e,t,n,r,i){let a=1/Bp,o=1-Math.exp(-r*14),s=(.9+e.melt*1.4)*i;for(let i=0;i<nt.length;i++){let c=nt[i];if(c.alive){if(c.radius<c.targetRadius&&(c.radius+=(c.targetRadius-c.radius)*o),c.wobble>.001&&(c.wobble*=Math.exp(-r*6.5),c.wobblePhase+=r*24),e.melt>.62&&(c.targetRadius=Math.max(0,c.targetRadius-r*.006),c.radius=Math.min(c.radius,c.targetRadius),c.radius<.0014))c.alive=!1;else if(c.slipping){t.sampleLiveSurface(c.uNorm,c.vNorm,c.pos,c.normal);let i=.14+.86*Y(-.72,-.15,c.normal.y),o=oe(z,c.uNorm-a*1.5,c.vNorm),s=-(oe(z,c.uNorm+a*1.5,c.vNorm)-o)*.016,l=1.75+Math.max(0,c.radius-.018)*85;c.velV+=(l-c.velV*1.95)*r,c.velV=J(c.velV,.11,.74),c.velU+=(s-c.velU*5)*r,c.velU=J(c.velU,-c.velV*.14,c.velV*.14);let u=c.velV*r*i;if(c.vNorm=Math.max(.018,c.vNorm-u),c.uNorm=(c.uNorm+c.velU*r*i+1)%1,n.deposit(c.uNorm,c.vNorm,u*.65,1),c.normal.y<-.44||c.vNorm<=.05){let t=c.radius;c.targetRadius=Math.max(0,c.targetRadius-r*.026),c.radius=Math.max(0,c.radius-r*.026),c.velV*=Math.exp(-r*6),c.velU*=Math.exp(-r*8),t>c.radius&&ke(e,c.pos.x,J((t**3-c.radius**3)/.042**3*.75,0,.04)),c.radius<.0014&&(c.alive=!1,c.radius=0)}}else{let t=Y(fd-.02,pd+.04,e.melt);t>.02&&c.targetRadius<.0235&&(c.targetRadius+=26e-5*r*s*t),c.radius>=.0205&&e.melt>=.195&&n.avgRime<.06&&(c.slipping=!0,c.velV=.12+(c.radius-.0205)*6,c.velU=0)}}}}function st(e,t,n){for(let t=0;t<Ye.length;t++){let n=Ye[t];!n.alive||n.radius<.0014||e.sampleLiveSurface(n.uNorm,n.vNorm,n.pos,n.normal)}let r=n?.72:.74;for(let i=0;i<Ye.length;i++){let a=Ye[i];if(!(!a.alive||a.absorbing||a.radius<.002))for(let o=i+1;o<Ye.length;o++){let i=Ye[o];if(!i.alive||i.absorbing||i.radius<.002)continue;let s=a.radius+i.radius,c=s*1.38,l=i.pos.x-a.pos.x;if(Math.abs(l)>c)continue;let u=i.pos.y-a.pos.y;if(Math.abs(u)>c)continue;let d=i.pos.z-a.pos.z;if(Math.abs(d)>c)continue;let f=l*l+u*u+d*d,p=s*r;if(f<p*p){let t,r;Math.abs(a.radius-i.radius)>.0015?(t=a.radius>=i.radius?a:i,r=a.radius>=i.radius?i:a):(t=a.vNorm<=i.vNorm?a:i,r=a.vNorm<=i.vNorm?i:a);let s=t.radius**3,c=r.radius**3,l=s+c,u=c/Math.max(1e-10,l),d=Math.cbrt(l),f=Be(t.uNorm,r.uNorm);if(t.uNorm=(t.uNorm+f*u*.42+1)%1,t.vNorm=J(t.vNorm+(r.vNorm-t.vNorm)*u*.42,.006,.95),t.radius=Math.min(t.maxRadius,d),n||(t.wobble=Math.min(.85,t.wobble+.4+u*.45),a.slipping||i.slipping?(t.slipping=!0,t.velV=Math.max(t.velV,r.velV)+.055+u*.14,t.velU=J(t.velU*(1-u)+r.velU*u+f*.04,-.022,.022)):t.radius>=t.breakFreeR&&(t.slipping=!0,t.velV=.12+(t.radius-t.breakFreeR)*5,t.velU=0)),e.sampleLiveSurface(t.uNorm,t.vNorm,t.pos,t.normal),r.alive=!1,r.absorbing=!1,r.radius=0,r.slipping=!1,r.velV=0,r.velU=0,r.wobble=0,r.respawnDelay=n?4+o*.73%10:7+o*1.13%18,t===i)break}else if(!n&&t>0&&f<c*c){let e=Y(c,p,Math.sqrt(f)||1e-4);if(a.slipping&&!i.slipping&&i.vNorm<a.vNorm+.025){let n=Be(a.uNorm,i.uNorm);a.velU+=J(n,-.025,.025)*e*t*2.2}else if(i.slipping&&!a.slipping&&a.vNorm<i.vNorm+.025){let n=Be(i.uNorm,a.uNorm);i.velU+=J(n,-.025,.025)*e*t*2.2}}}}}let ct=-999,lt=-1;function ut(e,t,n,r,i){let a=Y(fd-.02,pd+.04,e.melt);if(a<=.005)return;let o=1/Bp,s=1-Y(.42,.7,e.melt),c=(.65+e.melt*.85)*s*i;for(let i=0;i<Ye.length;i++){let s=Ye[i];if(!s.alive){s.respawnDelay-=r*c,s.respawnDelay<=0&&e.melt<.48&&(s.uNorm=(s.initU+(Ue()-.5)*.08+1)%1,s.vNorm=.14+Ue()*.36,s.radius=.0014,s.alive=!0,s.absorbing=!1,s.slipping=!1,s.velV=0,s.velU=0,s.wobble=0);continue}if(s.wobble>.001&&(s.wobble*=Math.exp(-r*5.2),s.wobblePhase+=r*22),s.absorbing){t.sampleLiveSurface(s.uNorm,s.vNorm,s.pos,s.normal);let n=999;for(let e=0;e<he.length;e++){let t=Be(s.uNorm,he[e].anchorU);Math.abs(t)<Math.abs(n)&&(n=t)}Math.abs(n)<.036&&(s.uNorm=(s.uNorm+J(n,-.008,.008)*Math.min(1,r*.65)+1)%1);let i=Y(-.78,-.25,s.normal.y);s.vNorm=Math.max(.018,s.vNorm-r*.005*i);let a=s.radius,o=Math.min(s.radius,r*.022);if(s.radius=Math.max(0,s.radius-o),a>s.radius){let t=(a**3-s.radius**3)/.042**3;ke(e,s.pos.x,J(t*.85,0,.06)),ze(s.uNorm,J(t*.22,0,.028))}s.radius<.0014&&(s.alive=!1,s.absorbing=!1,s.radius=0,s.slipping=!1,s.velV=0,s.velU=0,s.respawnDelay=8+Ue()*18);continue}t.sampleLiveSurface(s.uNorm,s.vNorm,s.pos,s.normal);let l=e.pointerHeat>.001?e.pointerHeat*Math.exp(-((s.pos.x-e.pointerX)**2+(s.pos.y-e.pointerY)**2)/.14):0,u=1+l*6.5,d=1-Y(.24,.68,n.sampleRime(s.uNorm,s.vNorm)),f=s.breakFreeR*1.08;if(s.radius<f&&d>.12&&(s.radius=Math.min(f,s.radius+s.growRate*r*c*u*a*d)),s.slipping){let e=oe(z,s.uNorm-o*1.5,s.vNorm),t=-(oe(z,s.uNorm+o*1.5,s.vNorm)-e)*.018,i=.14+.86*Y(-.72,-.15,s.normal.y),a=1.75+Math.max(0,s.radius-.018)*95;s.velV+=(a-s.velV*1.85)*r,s.velV=J(s.velV,.1,.78*(1+l*.55)),s.velU+=(t-s.velU*5.2)*r;let c=s.velV*.14;s.velU=J(s.velU,-c,c);let u=s.velV*r*(1+l*.6)*i;s.vNorm=Math.max(.018,s.vNorm-u),s.uNorm=(s.uNorm+s.velU*r*i+1)%1,n.deposit(s.uNorm,s.vNorm,J(u*1.35,.004,.045),1),(s.normal.y<-.44||s.vNorm<=.048)&&(s.absorbing=!0,s.slipping=!1)}else{if(s.normal.y<-.5||s.vNorm<=.044){s.absorbing=!0;continue}let e=s.breakFreeR/(1+l*.32);s.radius>=e&&d>.25&&(s.slipping=!0,s.velV=.12+(s.radius-e)*6,s.velU=0)}}st(t,r,!1)}function dt(e,t,n,r,i){f.uTime.value=e.time;let s=X.stickEdgeX+.052,{yTop:c,yBot:l,iceAmount:u,iceGone:p}=Md(e.melt);if(!He){Fe(t,-1,s,Me),Fe(t,1,s,W);for(let e=0;e<he.length;e++){let t=he[e],n=Re(t.side<0?Me:W,t.side,t.slotFrac,t.scale,s);t.minSafeAbsX=n.minSafeAbsX,t.maxSafeAbsX=n.maxSafeAbsX,t.slotFits=n.found&&n.availSpan>=t.minSpan,n.found&&(t.anchorU=n.u,t.anchorV=n.v,t.initAnchorU=n.u)}Ve(t,0,!0),st(t,0,!0),He=!0}let m=md(e.melt),w=1-Y(.45,.72,m),T=(.72+Math.sin(J(m,0,.82)*Math.PI*1.22)*.42)*w*i,E=p?0:J(1-Y(.5,.76,m),0,1);if(r>0&&!p){a===`full`?qe(e,t,n,r,i):a===`minimal`&&ut(e,t,n,r,i),a!==`off`&&ot(e,t,n,r,i);let o=Y(.08,.005,n.avgRime),s=Y(pd-.02,pd+.05,e.melt)*o;if(ie.fill(0),s>.01){let t=X.halfWidthBottom*(1-m*.44);for(let i=0;i<64;i++){let a=n.bottomFlux[i]*s;if(a<=1e-4)continue;let o=(i+.5)/64,c=Math.sin(o*Math.PI*2)*t;ke(e,c,Math.min(.045*r,a*.075));let l=c<-.26?0:c<0?1:c<.26?2:3;ie[l]+=a}if(w>.05)for(let e=0;e<he.length;e++){let t=ie[he[e].lobeIndex];t>0&&ze(he[e].anchorU,Math.min(.012*r,t*.01*w))}}}let D=Y(.08,.005,n.avgRime),k=J(Math.max(n.stickWetness*1.15,Y(pd,.6,e.melt)*.98*D),0,1);j.uniforms.uIceBottomY.value=l,j.uniforms.uIceTopY.value=c,j.uniforms.uIceAmount.value=u,j.uniforms.uStickWetness.value=k,j.uniforms.uMelt.value=e.melt,j.mesh.visible=!p&&u>.002&&!(k<.08&&u>.95&&e.melt<.215),M.uniforms.uIceBottomY.value=l,M.uniforms.uIceAmount.value=u,M.uniforms.uMelt.value=e.melt,r>0&&(N+=r*J(.38+i*.24,.24,1.15)),M.uniforms.uFlowRate.value=N,M.group.visible=e.melt>.225&&e.melt<.9&&D>.25;{let t=e.melt,n=r===0||Math.abs(t-Oe)>.04;Oe=t;let a=Y(.16,.44,k),o=Y(pd+.045,pd+.18,t)*a,s=Y(.66,.74,t),c=1-Y(.84,.89,t);if(r>0&&(Se+=r*J(.68+i*.42,.35,1.9)),t<.25||a<.04){Ce=0,we=0,Te=`idle`,Ee=0,De=0,H=0,ye.mesh.visible=!1,V.visible=!1;for(let e of xe)e.active=!1,e.mesh.visible=!1}else{let e=o*2.45;if(n)Ce=e,we=s*1.55;else{let t=e>Ce?1.55:3;Ce+=(e-Ce)*Math.min(1,r*t),we=s>.01?Math.min(1.65,Math.max(we+r*(1.35+s*2.5),s*1.55)):0}let l=Y(pd+.05,pd+.17,t)*a*(1-Y(.6,.72,t)*.55)*(1-Y(.71,.75,t)),u=Y(pd+.035,pd+.135,t)*a*(1-Y(.67,.74,t));ye.uniforms.uFlowPhase.value=Se,ye.uniforms.uReach.value=Ce,ye.uniforms.uThickness.value=l,ye.uniforms.uTailDrop.value=we,ye.uniforms.uCollarAmt.value=u,ye.mesh.visible=l>.015&&we<1.48||u>.02;let d=t>=.71&&t<.875&&c>.02;if(n){for(let e of xe)e.active=!1,e.mesh.visible=!1;if(d){let e=J((t-.71)/.165,0,1);H=Math.min(3,Math.floor(e*4)),Te=`growing`,Ee=.82,De=0;let n=xe[0];n.active=!0,n.y=X.stickBottomY-.16-e*.36%.18,n.velY=1.4,n.radius=.032*(1-e*.32),n.time=.18}else Te=t>=.875?`done`:`idle`,Ee=0,De=0,H=t>=.875?4:0}else if(r>0){d&&Te===`idle`&&H<4&&(Te=`growing`,Ee=.22,De=0);let e=1-H/4*.48;if(Te===`growing`)!d&&Ee<.75?(Ee=Math.max(0,Ee-r*.45),Ee<=.01&&(Te=`done`)):(Ee+=r*(.28+.2*e)*i,Ee>=1&&(Ee=1,Te=`pinching`,De=0));else if(Te===`pinching`){if(De+=r*(.95+.25*i),De>=.72){let e=1.08-H/4*.44,t=xe.find(e=>!e.active)??xe[0];t.active=!0,t.y=X.stickBottomY-.088*e,t.velY=.34,t.radius=.033*e,t.time=0,H++,Te=`recoiling`,De=0}}else Te===`recoiling`&&(De+=r*1.1,De>=.55&&(d&&H<4?(Te=`growing`,Ee=.05,De=0):(Te=`done`,Ee=0)))}if(Te===`growing`||Te===`pinching`||Te===`recoiling`){let e=(1.1-Math.min(H,3)/4*.42)*(.5+.5*c),t=Te===`pinching`?J(De/.72,0,1):0,n=Te===`recoiling`?J(De/.55,0,1):0;nm(be,Te,Ee,Te===`pinching`?t:n,1,-.058),V.position.set(0,X.stickBottomY+.008,0),V.scale.setScalar(e),V.visible=e>.14&&(Te!==`growing`||Ee>.04)}else V.visible=!1;for(let e of xe){if(!e.active){e.mesh.visible=!1;continue}if(r>0&&(e.time+=r,e.velY+=5.4*r,e.y-=e.velY*r,e.y<X.stickBottomY-2.4||e.time>1.8)){e.active=!1,e.mesh.visible=!1;continue}let t=1.15+J(e.velY*.22,0,.75),n=1/Math.sqrt(t);e.mesh.position.set(0,e.y,0),e.mesh.scale.set(e.radius*n,e.radius*t,e.radius*n),e.mesh.visible=!0}}}let A=Y(pd,pd+.08,e.melt)*D,P=A*(1-Y(pd+.14,pd+.3,e.melt)),F=Math.max(.25,o.dripRate);for(let t=0;t<te.length;t++){let n=te[t];if(P<=.01||p&&n.stage!==`sliding`){n.mesh.visible=!1;continue}if(r>0){if(n.stage===`dormant`)!p&&u>.08&&(n.stageTime+=r*(.62+e.melt*1.1)*i*F*A,n.stageTime>=n.dormantDur&&(n.stage=`swelling`,n.stageTime=0,n.radius=.001,n.velY=0,n.y=Math.min(X.stickTopY-.1,l-n.spawnDropY)));else if(n.stage===`swelling`){let t=(.0058+e.melt*.0072)*i*F;n.radius=Math.min(n.maxR,n.radius+t*r);let a=Math.min(X.stickTopY-.1,l-n.spawnDropY);n.y+=(a-n.y)*Math.min(1,r*2.2),n.y-=n.radius*.28*r*i,n.radius>=n.maxR*.84&&(n.stage=`sliding`,n.velY=.018)}else if(n.stage===`sliding`){if(X.stickBottomY+X.stickWidth*.5,n.y>=X.stickBottomY-.015){let t=.56+.44*Math.sin(n.y*19+n.phase),a=(.026+n.radius/.025*.038)*(.72+e.melt*.5)*i*t;n.velY+=(a-n.velY)*Math.min(1,r*3),n.y-=n.velY*r,n.radius=Math.max(n.maxR*.68,n.radius-45e-5*r)}else n.velY+=4.6*r,n.y-=n.velY*r;n.y<X.stickBottomY-.85&&(n.stage=`dormant`,n.stageTime=0,n.radius=0,n.velY=0,n.dormantDur=2.2+(t*1.35+e.time*.43)%2.8)}}let a=n.radius*P;if(n.stage===`dormant`||a<.0018||n.y>l+.015)n.mesh.visible=!1;else{let e=X.stickBottomY+X.stickWidth*.5,t=n.y<X.stickBottomY-.015,r=n.stage===`sliding`?J(n.velY/.085,0,1):0,i=a*(t?.96:1.14-r*.1),o=a*(t?1.85+J(n.velY*.35,0,.8):2.05+r*1.15),s=a*.96,c;if(n.y>=e)c=n.side*(ee+.0025);else if(t)c=n.side*.012;else{let t=Math.min(ee,Math.max(0,e-n.y)),r=Math.sqrt(Math.max(0,ee*ee-t*t));c=n.side*(r+.002)}n.mesh.position.set(c,n.y,0),n.mesh.scale.set(i,o,s),n.mesh.visible=!0}}let I=Y(.044,.16,e.melt),L=0;if(a===`minimal`&&I>.005){let r=J(1-Y(.46,.72,e.melt),0,1);for(let e=0;e<Ye.length;e++){let i=Ye[e];if(!i.alive)continue;let a=Y(.026,.07,i.vNorm),o=1-Y(.24,.68,n.sampleRime(i.uNorm,i.vNorm));if(i.radius*E*I*r*a*o<.0014)continue;t.sampleLiveSurface(i.uNorm,i.vNorm,i.pos,i.normal);let s=Y(-.88,-.46,i.normal.y),c=i.radius*E*I*r*a*s*o;if(c<.0014)continue;let l=L*3,u=L*4;L++;let d=i.slipping?J(i.velV*1.85,0,1):0,f=Y(.0052,.026,i.radius),p,m;i.isRim?(p=1.12+f*.24+d*.48,m=.58+f*.48+d*.6):(p=1.04+f*.18+d*.46,m=.26+f*.46+d*.6);let h=i.slipping?J(Math.atan2(i.velU*1.4,Math.max(.02,i.velV)),-.35,.35):0,b=i.wobble*Math.sin(i.wobblePhase);g[l]=i.pos.x,g[l+1]=i.pos.y,g[l+2]=i.pos.z,_[l]=i.normal.x,_[l+1]=i.normal.y,_[l+2]=i.normal.z,v[u]=c,v[u+1]=p,v[u+2]=i.slipping?.88:.72,v[u+3]=i.isRim?.42:.34,y[l]=h,y[l+1]=b,y[l+2]=m}}else if(a===`full`&&I>.005){for(let e=0;e<le.length;e++){let r=le[e];if(!r.alive)continue;let i=Y(.026,.068,r.vNorm),a=1-Y(.24,.68,n.sampleRime(r.uNorm,r.vNorm));if(r.radius*E*I*i*a<.001)continue;t.sampleLiveSurface(r.uNorm,r.vNorm,r.pos,r.normal);let o=Y(-.88,-.46,r.normal.y),s=r.radius*E*I*i*o*a;if(s<.001)continue;let c=L*3,l=L*4;L++;let u=J(r.velV*1.85,0,1),d=Y(.012,.042,s),f=(r.isRim?1.12:1.05)+d*.22+u*.48,p=(r.isRim?.62:.3)+d*.46+u*.6,m=r.sliding?J(Math.atan2(r.velU*1.4,Math.max(.02,r.velV)),-.45,.45):0,h=r.wobble*Math.sin(r.wobblePhase);g[c]=r.pos.x,g[c+1]=r.pos.y,g[c+2]=r.pos.z,_[c]=r.normal.x,_[c+1]=r.normal.y,_[c+2]=r.normal.z,v[l]=s,v[l+1]=f,v[l+2]=1,v[l+3]=r.isRim?.34:.24,y[c]=m,y[c+1]=h,y[c+2]=p}if(E>=.05)for(let e=0;e<ue.length;e++){let n=ue[e];if(n.life<=.01)continue;let r=Y(.025,.065,n.vNorm);if(r<.02)continue;let i=Y(.28,.72,1-n.life),a=Math.sin(n.arcPhase*.85),o=1-i*(.45-.55*a),s=Y(0,.22,n.life),c=n.baseRadius*J(o,0,1.15)*s*E*r;if(c<.0018)continue;t.sampleLiveSurface(n.uNorm,n.vNorm,n.pos,n.normal);let l=n.plumpness+i*Math.max(0,a)*.42,u=L*3,d=L*4;L++,g[u]=n.pos.x,g[u+1]=n.pos.y,g[u+2]=n.pos.z,_[u]=n.normal.x,_[u+1]=n.normal.y,_[u+2]=n.normal.z,v[d]=c,v[d+1]=1.18-i*.14,v[d+2]=J(l,.3,.88),v[d+3]=n.juiceTint,y[u]=0,y[u+1]=0,y[u+2]=.2}}else L=0;if(a!==`off`&&!p&&E>.05)for(let e=0;e<nt.length&&L<d;e++){let n=nt[e];if(!n.alive)continue;let r=Y(.026,.07,n.vNorm);if(n.radius*E*r<.0014)continue;t.sampleLiveSurface(n.uNorm,n.vNorm,n.pos,n.normal);let i=Y(-.88,-.46,n.normal.y),a=n.radius*E*r*i;if(a<.0014)continue;let o=L*3,s=L*4;L++;let c=n.slipping?J(n.velV*1.85,0,1):0,l=Y(.0048,.022,n.radius),u=1.04+l*.16+c*.46,d=.24+l*.44+c*.6,f=n.slipping?J(Math.atan2(n.velU*1.4,Math.max(.02,n.velV)),-.35,.35):0,p=n.wobble*Math.sin(n.wobblePhase);g[o]=n.pos.x,g[o+1]=n.pos.y,g[o+2]=n.pos.z,_[o]=n.normal.x,_[o+1]=n.normal.y,_[o+2]=n.normal.z,v[s]=a,v[s+1]=u,v[s+2]=n.slipping?.86:.68,v[s+3]=.32,y[o]=f,y[o+1]=p,y[o+2]=d}B=L,h.instanceCount=L,O.uniforms.uHasDropField.value=+(L>0),L>0&&(b.clearUpdateRanges(),x.clearUpdateRanges(),S.clearUpdateRanges(),C.clearUpdateRanges(),b.addUpdateRange(0,L*3),x.addUpdateRange(0,L*3),S.addUpdateRange(0,L*4),C.addUpdateRange(0,L*3),b.needsUpdate=!0,x.needsUpdate=!0,S.needsUpdate=!0,C.needsUpdate=!0);let R=J(Y(pd,pd+.09,e.melt)*Y(.08,.005,n.avgRime),0,1),ne=!Me.hasSmooth||t.meshVersion!==lt||Math.abs(e.melt-ct)>1e-6;if(ne&&!p&&E>.05&&(ct=e.melt,lt=t.meshVersion,Fe(t,-1,s,Me,r),Fe(t,1,s,W,r)),!p&&E>.05){let e=Math.max(0,Me.maxRimAbsX-X.stickEdgeX),t=Math.max(0,W.maxRimAbsX-X.stickEdgeX);M.uniforms.uLeftFunnelW.value=J((e-.045)*.19,0,.056),M.uniforms.uRightFunnelW.value=J((t-.045)*.19,0,.056),M.uniforms.uLeftFunnelY.value=Number.isFinite(Me.innerPouchY)?J(Me.innerPouchY+.004,l-.095,l):l,M.uniforms.uRightFunnelY.value=Number.isFinite(W.innerPouchY)?J(W.innerPouchY+.004,l-.095,l):l}else M.uniforms.uLeftFunnelW.value=0,M.uniforms.uRightFunnelW.value=0,M.uniforms.uLeftFunnelY.value=l,M.uniforms.uRightFunnelY.value=l;!e.pendantPull||e.pendantPull.length<4?e.pendantPull=[0,0,0,0]:(e.pendantPull[0]=0,e.pendantPull[1]=0,e.pendantPull[2]=0,e.pendantPull[3]=0);for(let n=0;n<he.length;n++){let a=he[n];if(!p&&E>.05){if(ne){let e=a.scale*E,n=Re(a.side<0?Me:W,a.side,a.slotFrac,e,s);if(a.maxSafeAbsX=n.maxSafeAbsX,a.minSafeAbsX=n.minSafeAbsX,a.slotFits=n.found&&n.availSpan>=a.minSpan,n.found){if(r===0||a.stage===`dormant`)a.anchorU=n.u,a.anchorV=n.v;else{t.sampleLiveSurface(a.anchorU,a.anchorV,We,Ge);let e=Math.abs(We.x);if(e>a.maxSafeAbsX||e<a.minSafeAbsX||Ge.y>-.68){let t=Be(a.anchorU,n.u),i=e>a.maxSafeAbsX+.035?1-Math.exp(-r*24):1-Math.exp(-r*12);a.anchorU=(a.anchorU+t*i+1)%1,a.anchorV+=(n.v-a.anchorV)*i}else if(a.stage===`growing`&&a.grow<.45){let e=Be(a.anchorU,n.u),t=1-Math.exp(-r*2.4);a.anchorU=(a.anchorU+J(e,-.012,.012)*t+1)%1,a.anchorV+=(n.v-a.anchorV)*t}}}}}else a.slotFits=!1;t.sampleLiveSurface(a.anchorU,a.anchorV,We,Ge);let c=Math.abs(We.x),l=c>=a.minSafeAbsX-.008&&c<=a.maxSafeAbsX+.01&&Ge.y<=-.64;a.neckMesh.position.set(We.x,We.y-.003*E,We.z*.12);let u=a.scale*E*R,d=.036*u;if(r>0&&E>.06&&l){let t=kd(We.x,We.y,e),s=e.pointerHeat>.001?e.pointerHeat*Math.exp(-((We.x-e.pointerX)**2+(We.y-e.pointerY)**2)/.35):0,c=1+t*3.2+s*6.5,l=o.dripRate;if(a.stage===`dormant`)a.slotFits&&w>.08&&(a.stageTime+=r*(.72+e.melt*.55)*w*i*c*l*R,a.stageTime>=a.dormantDuration&&(a.stage=`growing`,a.grow=0,a.stageTime=0));else if(a.stage===`growing`){let e=Math.max(s*.9,T),t=Math.min(.085*Math.max(1,i)*r,a.growRate*e*c*l*r);a.grow+=t,l<=.001?a.grow=Math.min(a.grow,.94):a.grow>=1&&(a.grow=1,a.stage=`pinching`,a.stageTime=0)}else if(a.stage===`pinching`){if(a.stageTime+=r,a.stageTime>=a.pinchDuration){let t=nm(a.neckGeo,`pinching`,1,1,u,a.recoilStartY);a.fallActive=!0,a.fallTime=0,a.fallR=d,a.fallPos.set(a.neckMesh.position.x,a.neckMesh.position.y+t.yBulbCenter,a.neckMesh.position.z),a.fallVelY=2.05*3.55*d/a.pinchDuration,a.recoilStartY=t.pinchY,a.fallMesh.visible=!0,a.stage=`recoiling`,a.stageTime=0,e.bottomLobes&&(e.bottomLobes[a.lobeIndex]=Math.max(.68,e.bottomLobes[a.lobeIndex]*.8))}}else a.stage===`recoiling`&&(a.stageTime+=r,a.stageTime>=a.recoilDuration&&(a.stage=`dormant`,a.stageTime=0,a.grow=0,a.dormantDuration=5.2+(n*2.3+e.time*.41)%5.4))}let f=a.stage===`pinching`?J(a.stageTime/a.pinchDuration,0,1):a.stage===`recoiling`?J(a.stageTime/a.recoilDuration,0,1):0,m=0;E>.05&&l&&R>.01&&(a.stage===`growing`?m=Y(0,.7,a.grow):a.stage===`pinching`?m=1+.16*Math.sin(f*Math.PI*.72):a.stage===`recoiling`&&(m=Math.exp(-f*5.2)*Math.cos(f*Math.PI*1.55)));let h=m*R*E;if(Math.abs(h)>Math.abs(e.pendantPull[a.lobeIndex])&&(e.pendantPull[a.lobeIndex]=h),E<=.05||u<=.04||!l||a.stage===`dormant`||a.stage===`growing`&&a.grow<.01)a.neckMesh.visible=!1;else{let e=nm(a.neckGeo,a.stage,a.grow,f,u,a.recoilStartY);a.neckMesh.visible=e.visible}if(a.fallActive&&a.fallMesh.visible){a.fallTime+=r;let e=a.fallVelY*a.fallTime+4.1*a.fallTime*a.fallTime;a.fallMesh.position.set(a.fallPos.x,a.fallPos.y-e,a.fallPos.z);let t=1+Math.exp(-a.fallTime*5.2)*Math.cos(a.fallTime*15)*.26,n=1/Math.sqrt(Math.max(.5,t));a.fallMesh.scale.set(a.fallR*n,a.fallR*t,a.fallR*n),a.fallMesh.position.y<-3.6&&(a.fallActive=!1,a.fallMesh.visible=!1)}}let z=Math.round(J(o.bottomDrops,0,_e.length));if(z<=0||p||E<=.05||R<=.01)ve.count=0,ve.visible=!1;else{let t=Y(.4,.975,m),n=X.halfDepth*(1-m*.34)*(1-t**1.5*.88),r=ve.instanceMatrix.array,i=0;for(let t=0;t<z;t++){let a=_e[t],o=a.side<0?Me:W,s=Y(a.appearAt*.4,Math.min(1,a.appearAt*.4+.36),R);if(s<=.02)continue;let c=.9+.1*Math.sin(e.time*a.freq+a.phase),l=a.baseScale*(.45+.55*E)*s*c;if(l<.02)continue;let u=.028*l*1.48,d=X.stickEdgeX+u+.024,f=o.flatEdgeAbsX-u*1.12-.012-d,p=Y(a.minSpan-.015,a.minSpan+.045,f);if(f<=.002||p<=.01)continue;l*=p;let m=d+a.slotFrac*f,h=Ie(o,m);if(!h.found)continue;let g=a.side*m,_=a.zFrac*Math.max(.016,n*.34),v=h.y-.0036*E,y=1,b=.028*l;for(let e=0;e<he.length;e++){let t=he[e];if(t.side!==a.side||!t.neckMesh.visible||t.stage===`dormant`)continue;let n=.036*t.scale*E*R*(t.stage===`growing`?.35+.65*t.grow:1),r=Math.hypot(g-t.neckMesh.position.x,_-t.neckMesh.position.z),i=n*.92+b*.85;r<i&&(y=Math.min(y,Y(.4,1,r/Math.max(1e-4,i))))}if(l*=y,l*=Y(.03,.14,l),l<.015)continue;let x=l,S=l*a.elong,C=i*16;r[C]=x,r[C+1]=0,r[C+2]=0,r[C+3]=0,r[C+4]=0,r[C+5]=S,r[C+6]=0,r[C+7]=0,r[C+8]=0,r[C+9]=0,r[C+10]=x,r[C+11]=0,r[C+12]=g,r[C+13]=v,r[C+14]=_,r[C+15]=1,i++}ve.count=i,ve.visible=i>0,i>0&&(ve.instanceMatrix.needsUpdate=!0)}if(r>0&&e.bottomLobes){let t=1-Math.exp(-r*.28);for(let n=0;n<4;n++)e.bottomLobes[n]+=(1-e.bottomLobes[n])*t}}function ft(){let e=A.children;for(let t=0;t<e.length;t++)if(e[t].visible)return!0;return!1}function pt(){for(let e of i)e.dispose()}return{fieldScene:E,resolveScene:k,pendantGroup:A,uniforms:f,setMode:Xe,getMode:Ze,setDebugParams:Qe,getDebugParams:$e,hasDropField:()=>B>0,hasVisiblePendants:ft,setRecipe:p,spawnFrostMeltDrops:at,clearFrostDrops:it,reset:Ke,update:dt,dispose:pt}}function im(e=22){let t=new Ii(1,1,1,e,e,e),n=t.attributes.position,r=new K,i=.24,a=.26;for(let e=0;e<n.count;e++){r.fromBufferAttribute(n,e);let t=Math.max(-.26,Math.min(a,r.x)),o=Math.max(-.26,Math.min(a,r.y)),s=Math.max(-.26,Math.min(a,r.z)),c=r.x-t,l=r.y-o,u=r.z-s,d=Math.hypot(c,l,u)||1e-6,f=c/d,p=l/d,m=u/d,h=t+f*i,g=o+p*i,_=s+m*i,v=.012*Math.sin(h*5.8+g*3.2)*Math.cos(_*5.1)+.008*Math.cos(g*7.4-_*4.6);h+=f*v,g+=p*v,_+=m*v,n.setXYZ(e,h*1.18,g*1.14,_*1.18)}return t.computeVertexNormals(),t}var am=`
  float hash31(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }
  float noise3(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float n000 = hash31(i + vec3(0,0,0));
    float n100 = hash31(i + vec3(1,0,0));
    float n010 = hash31(i + vec3(0,1,0));
    float n110 = hash31(i + vec3(1,1,0));
    float n001 = hash31(i + vec3(0,0,1));
    float n101 = hash31(i + vec3(1,0,1));
    float n011 = hash31(i + vec3(0,1,1));
    float n111 = hash31(i + vec3(1,1,1));
    return mix(
      mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y),
      mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y),
      f.z
    );
  }
  float fbm3(vec3 p) {
    float v = 0.0;
    float a = 0.52;
    for (int i = 0; i < 3; i++) {
      v += a * noise3(p);
      p = p * 2.07 + vec3(13.1, -7.4, 5.9);
      a *= 0.5;
    }
    return v;
  }
`;function om(){return new vo({transparent:!0,depthWrite:!0,side:0,vertexShader:`
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec3 vLocalPos;
      void main() {
        vLocalPos = position;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      precision highp float;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec3 vLocalPos;
      ${am}

      void main() {
        vec3 N = normalize(vWorldNormal);
        vec3 V = normalize(cameraPosition - vWorldPos);
        float ndv = clamp(dot(N, V), 0.0, 1.0);
        float fresnel = 0.05 + 0.95 * pow(1.0 - ndv, 3.0);

        vec3 pIn = vLocalPos * 4.4 - V * 0.35;
        float frost1 = noise3(pIn * 1.4);
        float frost2 = noise3(pIn * 3.2 + vec3(2.3, -1.7, 0.8));
        float internalCore = smoothstep(0.70, 0.14, length(vLocalPos));
        float frostCloud = smoothstep(0.40, 0.76, frost1 * 0.65 + frost2 * 0.35) * internalCore;
        float bubbles = smoothstep(0.76, 0.88, noise3(vLocalPos * 16.0 + vec3(4.1, 1.2, -3.5))) * internalCore;

        vec3 iceDeep   = vec3(0.66, 0.84, 0.95);
        vec3 iceGlass  = vec3(0.90, 0.96, 1.00);
        vec3 iceWhite  = vec3(1.00, 1.00, 1.00);

        vec3 lKey = normalize(vec3(-0.54, 0.78, 0.62));
        vec3 lRim = normalize(vec3(0.76, 0.46, -0.28));
        vec3 lBot = normalize(vec3(0.18, -0.82, 0.50));

        float wrapKey = clamp((dot(N, lKey) + 0.58) / 1.58, 0.0, 1.0);
        float botCaustic = pow(max(dot(N, lBot), 0.0), 1.8) * 0.75;
        float topFacet = smoothstep(0.42, 0.90, N.y);
        float refractStreak = pow(clamp(sin((vLocalPos.x * 4.6 - vLocalPos.y * 3.8 + vLocalPos.z * 2.4)) * 0.5 + 0.5, 0.0, 1.0), 3.0) * internalCore;

        vec3 col = mix(iceDeep, iceGlass, wrapKey * 0.66 + 0.34);
        col = mix(col, iceWhite, clamp(frostCloud * 0.62 + botCaustic * 0.86 + topFacet * 0.48 + refractStreak * 0.42 + bubbles * 0.95, 0.0, 0.97));

        float darkContour = smoothstep(0.48, 0.15, ndv) * smoothstep(0.02, 0.18, ndv);
        col = mix(col, vec3(0.42, 0.66, 0.82), darkContour * 0.42);
        col = mix(col, vec3(1.0, 1.0, 1.0), fresnel * 0.92);

        vec3 h1 = normalize(lKey + V);
        vec3 h2 = normalize(lRim + V);
        float spec1 = pow(max(dot(N, h1), 0.0), 105.0);
        float spec2 = pow(max(dot(N, h2), 0.0), 40.0);
        float windowGlint = smoothstep(0.72, 0.94, dot(reflect(-V, N), lKey));
        col += vec3(1.9, 1.96, 2.0) * (spec1 + windowGlint * 0.45) + vec3(0.95, 1.0, 1.08) * spec2 * 0.60;

        float alpha = clamp(0.42 + fresnel * 0.52 + frostCloud * 0.25 + botCaustic * 0.26 + bubbles * 0.38 + spec1 * 0.55 + windowGlint * 0.30, 0.0, 0.98);
        gl_FragColor = vec4(col, alpha);
      }
    `})}function sm(){return new vo({transparent:!0,depthWrite:!0,side:0,vertexShader:`
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec3 vLocalPos;
      void main() {
        vLocalPos = position;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      precision highp float;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec3 vLocalPos;
      ${am}

      void main() {
        vec3 N = normalize(vWorldNormal);
        vec3 V = normalize(cameraPosition - vWorldPos);
        float ndv = clamp(dot(N, V), 0.0, 1.0);
        float fresnel = pow(1.0 - ndv, 3.0);

        vec3 milkShadow = vec3(0.73, 0.64, 0.52);
        vec3 milkMid    = vec3(0.95, 0.89, 0.78);
        vec3 milkLit    = vec3(1.00, 0.97, 0.90);
        vec3 milkSss    = vec3(1.05, 0.93, 0.74);

        vec3 lKey = normalize(vec3(-0.52, 0.76, 0.62));
        vec3 lFill = normalize(vec3(0.66, 0.25, 0.55));
        vec3 lRim = normalize(vec3(0.45, -0.40, -0.70));

        float nKey = clamp((dot(N, lKey) + 0.42) / 1.42, 0.0, 1.0);
        float nFill = clamp((dot(N, lFill) + 0.35) / 1.35, 0.0, 1.0);
        float sssWrap = pow(clamp(1.0 - abs(dot(N, lKey)), 0.0, 1.0), 1.6) * 0.28 + fresnel * 0.34;
        float grain = (noise3(vLocalPos * 14.0) - 0.5) * 0.035;

        vec3 col = mix(milkShadow, milkMid, smoothstep(0.05, 0.78, nKey * 0.78 + nFill * 0.28));
        col = mix(col, milkLit, smoothstep(0.62, 1.0, nKey) * 0.65);
        col += milkSss * sssWrap * 0.22 + vec3(grain);

        vec3 h1 = normalize(lKey + V);
        vec3 h2 = normalize(lRim + V);
        float spec1 = pow(max(dot(N, h1), 0.0), 34.0);
        float spec2 = pow(max(dot(N, h2), 0.0), 22.0);
        col += vec3(1.0, 0.98, 0.94) * (spec1 * 0.42 + spec2 * 0.16);

        float edgeShade = smoothstep(0.32, 0.02, ndv);
        col = mix(col, vec3(0.68, 0.58, 0.46), edgeShade * 0.28);

        gl_FragColor = vec4(col, 0.99);
      }
    `})}function cm(){return new vo({transparent:!0,depthWrite:!0,side:0,uniforms:{uIsMilk:{value:0},uCore:{value:new K(1.4,.5,.4)},uMid:{value:new K(1.1,.2,.2)},uDeep:{value:new K(.7,.04,.08)},uCreamAlb:{value:new K(.8,.12,.15)},uCreamSss:{value:new K(1,.22,.25)},uCreamDeep:{value:new K(.35,.03,.05)},uCloudiness:{value:.1},uSeeds:{value:0},uSeed:{value:1}},vertexShader:`
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec3 vLocalPos;
      void main() {
        vLocalPos = position;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      precision highp float;
      uniform float uIsMilk;
      uniform vec3 uCore;
      uniform vec3 uMid;
      uniform vec3 uDeep;
      uniform vec3 uCreamAlb;
      uniform vec3 uCreamSss;
      uniform vec3 uCreamDeep;
      uniform float uCloudiness;
      uniform float uSeeds;
      uniform float uSeed;

      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec3 vLocalPos;
      ${am}

      void main() {
        vec3 N = normalize(vWorldNormal);
        vec3 V = normalize(cameraPosition - vWorldPos);
        float ndv = clamp(dot(N, V), 0.0, 1.0);
        float fresnel = pow(1.0 - ndv, 3.0);

        vec3 lKey = normalize(vec3(-0.56, 0.72, 0.64));
        vec3 lFill = normalize(vec3(0.68, 0.24, 0.56));
        vec3 lBot = normalize(vec3(0.24, -0.78, 0.56));
        float nKey = clamp((dot(N, lKey) + 0.45) / 1.45, 0.0, 1.0);
        float nFill = clamp((dot(N, lFill) + 0.35) / 1.35, 0.0, 1.0);

        vec3 pSeed = vLocalPos + vec3(uSeed * 2.1, -uSeed * 1.3, uSeed * 0.9);
        vec3 col;

        if (uIsMilk < 0.5) {
          // === WATER ICE TEXTURED CIRCLE: translucent backlit fruit ice + crystalline grain + micro-bubbles ===
          float radialDepth = pow(ndv, 0.85);
          float crystalGrain = fbm3(pSeed * 4.8 - V * 0.25);
          float iceFrost = smoothstep(0.36, 0.82, crystalGrain) * (0.32 + uCloudiness * 0.55);
          float microIce = (noise3(pSeed * 16.0) - 0.5) * 0.10;
          float bubbles = smoothstep(0.75, 0.87, noise3(pSeed * 12.5 + vec3(3.1, -2.2, 4.7))) * smoothstep(0.18, 0.75, ndv);

          // Rich sunlit translucent fruit gradient: deep saturated outer lens -> luminous glowing backlit core!
          vec3 iceCol = mix(uDeep, uMid, smoothstep(0.06, 0.52, radialDepth));
          iceCol = mix(iceCol, uCore, smoothstep(0.38, 0.95, radialDepth) * (0.72 + 0.28 * nKey));

          // Lower backlit caustic lens glow + delicate frosty ice-crystal clouds
          float caustic = pow(clamp(dot(N, lBot) * 0.75 + 0.35, 0.0, 1.0), 2.4) * smoothstep(0.14, 0.72, ndv) * (1.0 - uCloudiness * 0.55);
          iceCol += uCore * caustic * 0.30;
          iceCol = mix(iceCol, mix(uCore * 1.12, vec3(1.12, 1.09, 1.05), 0.32), iceFrost * 0.30);
          iceCol += vec3(microIce) * (0.55 + uCloudiness * 0.5);
          iceCol = mix(iceCol, vec3(1.32, 1.29, 1.25), bubbles * 0.78);

          // Crisp glass-ice contour & studio window specular catchlight (extra definition for pale citrus/vanilla orbs!)
          float contour = smoothstep(0.50, 0.06, ndv);
          iceCol = mix(iceCol, uDeep * 0.66, contour * 0.44);

          vec3 h1 = normalize(lKey + V);
          vec3 h2 = normalize(lFill + V);
          float spec1 = pow(max(dot(N, h1), 0.0), 96.0);
          float spec2 = pow(max(dot(N, h2), 0.0), 34.0);
          float glint = smoothstep(0.78, 0.95, dot(reflect(-V, N), lKey));
          iceCol += vec3(1.52, 1.49, 1.45) * (spec1 * 0.92 + glint * 0.28) + uCore * spec2 * 0.16;
          iceCol += mix(uCore, vec3(1.02), 0.42) * fresnel * 0.26;
          col = iceCol;
        } else {
          // === CONCENTRATED MILK TEXTURED CIRCLE: velvety creamy marbled paleta swirl + matte satin sheen ===
          vec3 warp = vec3(
            fbm3(pSeed * 2.2 + vec3(1.7, 3.2, -1.1)),
            fbm3(pSeed * 2.2 + vec3(-2.4, 1.1, 4.3)),
            0.0
          ) - 0.5;
          float swirlVal = fbm3((pSeed + warp * 0.85) * 2.45 + vec3(0.0, 1.2, 0.0));
          // Organic condensed-milk cream pockets swirled into rich fruit cream!
          float creamPocket = smoothstep(0.56, 0.74, swirlVal);
          float microCream = (noise3(pSeed * 18.0) - 0.5) * 0.045;

          vec3 creamWhiteAlb = vec3(0.92, 0.85, 0.72);
          vec3 creamWhiteDeep = vec3(0.66, 0.56, 0.42);
          vec3 alb = mix(uCreamAlb, creamWhiteAlb, creamPocket * 0.82);
          vec3 dp = mix(uCreamDeep, creamWhiteDeep, creamPocket * 0.78);

          vec3 milkCol = mix(dp, alb, smoothstep(0.06, 0.82, nKey * 0.76 + nFill * 0.28));
          milkCol = mix(milkCol, mix(uCreamSss, vec3(1.04, 0.96, 0.82), creamPocket * 0.78), smoothstep(0.55, 1.0, nKey) * 0.42);
          // Warm velvety subsurface scatter + delicate creamy ice-crystal micro-grain
          float sss = pow(clamp(1.0 - abs(dot(N, lKey)), 0.0, 1.0), 1.7) * 0.22 + fresnel * 0.22;
          milkCol += mix(uCreamSss, vec3(1.02, 0.93, 0.76), creamPocket * 0.65) * sss * 0.26 + vec3(microCream);

          // Soft matte-satin milk sheen (zero harsh glassy highlights!)
          vec3 h1 = normalize(lKey + V);
          float satin = pow(max(dot(N, h1), 0.0), 26.0);
          milkCol += vec3(1.0, 0.97, 0.92) * satin * 0.24;
          milkCol = mix(milkCol, dp * 0.82, smoothstep(0.32, 0.02, ndv) * 0.28);
          col = milkCol;
        }

        // Embedded crisp black kiwi seeds inside green Kiwi orbs (both water & milk bases!)
        if (uSeeds > 0.5) {
          vec3 sp = vLocalPos * 4.9 + vec3(uSeed * 1.4, 0.6, -0.8);
          vec3 cell = floor(sp);
          vec3 f = fract(sp);
          float h = hash31(cell);
          if (h > 0.42) {
            vec3 jitter = vec3(
              hash31(cell + vec3(11.3, 4.7, 2.1)),
              hash31(cell + vec3(3.1, 17.9, 8.3)),
              hash31(cell + vec3(7.7, 2.3, 13.7))
            );
            vec3 d = f - (0.24 + 0.52 * jitter);
            d.y *= 0.72;
            float r = length(d.xy);
            float seedDot = (1.0 - smoothstep(0.085, 0.145, r)) * smoothstep(0.18, 0.55, ndv);
            col = mix(col, vec3(0.014, 0.011, 0.008), seedDot * 0.92);
          }
        }

        // Crisp anti-aliased circular silhouette edge
        float edgeAlpha = smoothstep(0.02, 0.14, ndv);
        gl_FragColor = vec4(col, edgeAlpha);
      }
    `})}function lm(e,t,n,r,i,a,o,s){e.readRenderTargetPixels(t,0,0,n,n,r);let c=o.data;for(let e=0;e<n;e++){let t=(n-1-e)*n*4,i=e*n*4;for(let e=0;e<n;e++){let n=t+e*4,a=i+e*4,o=r[n+3];if(o===0)c[a]=0,c[a+1]=0,c[a+2]=0,c[a+3]=0;else{if(s)for(let e=0;e<3;e++){let t=r[n+e]/255,i=t<=.0031308?t*12.92:1.055*t**(1/2.4)-.055;c[a+e]=Math.max(0,Math.min(255,Math.round(i*255)))}else c[a]=r[n],c[a+1]=r[n+1],c[a+2]=r[n+2];c[a+3]=o}}}return a.putImageData(o,0,0),i.toDataURL(`image/png`)}var um=null;function dm(e,t){if(um)return um;let n=new Jt(128,128,{type:l,format:w,samples:0,depthBuffer:!0,stencilBuffer:!1}),r=new Fn;t&&(r.environment=t);let i=new rs(28,1,.1,20);i.position.set(0,.16,3.65),i.lookAt(0,0,0);let a=new os(16774891,2.55);a.position.set(-2.4,3.2,2.8);let o=new os(16771030,1.15);o.position.set(2.8,1,2.4);let s=new os(16777215,1.45);s.position.set(.4,2,-3.2);let c=new Go(16775408,14205876,.95);r.add(a,o,s,c);let u=e.getRenderTarget(),d=new Nn;e.getClearColor(d);let f=e.getClearAlpha(),p=e.autoClear,m=e.toneMapping,h=e.toneMappingExposure,g=new Uint8Array(65536),_=document.createElement(`canvas`);_.width=128,_.height=128;let v=_.getContext(`2d`),y=v.createImageData(128,128),b={},x={},S={},C={};try{e.autoClear=!0,e.setRenderTarget(n),e.setClearColor(0,0);let t=im(22),a=om(),o=sm(),s=new $r(t,a);s.rotation.set(.42,-.62,.14),r.add(s),e.toneMapping=0,e.clear(!0,!0,!1),e.render(r,i),b.water=lm(e,n,128,g,_,v,y,!1),s.material=o,s.rotation.set(.42,-.58,.12),e.clear(!0,!0,!1),e.render(r,i),b.coconut=lm(e,n,128,g,_,v,y,!1),r.remove(s),t.dispose(),a.dispose(),o.dispose();let c=new co(.68,36,28),l=cm(),u=new $r(c,l);r.add(u),e.toneMapping=4,e.toneMappingExposure=1.08,i.position.set(0,0,3.25),i.lookAt(0,0,0);for(let t=0;t<Gf.length;t++){let a=Gf[t],o=Kf[a.id];l.uniforms.uCore.value.set(...o.core),l.uniforms.uMid.value.set(...o.mid),l.uniforms.uDeep.value.set(...o.deep),l.uniforms.uCreamAlb.value.set(...o.creamAlbedo),l.uniforms.uCreamSss.value.set(...o.creamSss),l.uniforms.uCreamDeep.value.set(...o.creamDeep),l.uniforms.uCloudiness.value=o.waterCloudiness,l.uniforms.uSeeds.value=+(a.id===`kiwi`),l.uniforms.uSeed.value=t*3.17+1.1,l.uniforms.uIsMilk.value=0,e.clear(!0,!0,!1),e.render(r,i),x[a.id]=lm(e,n,128,g,_,v,y,!0),l.uniforms.uIsMilk.value=1,e.clear(!0,!0,!1),e.render(r,i),S[a.id]=lm(e,n,128,g,_,v,y,!0)}r.remove(u),c.dispose(),l.dispose(),e.toneMappingExposure=1.18,i.position.set(0,.08,3.25),i.lookAt(0,0,0);for(let t of qf){let a=wp(t.id,1);r.add(a.object),e.clear(!0,!0,!1),e.render(r,i),C[t.id]=lm(e,n,128,g,_,v,y,!0),r.remove(a.object),a.dispose()}}finally{e.setRenderTarget(u),e.setClearColor(d,f),e.autoClear=p,e.toneMapping=m,e.toneMappingExposure=h,n.dispose()}return um={bases:b,flavors:{water:x,coconut:S},toppings:C},um}var fm=new URLSearchParams(window.location.search);fm.has(`clean`)&&document.documentElement.classList.add(`clean`);var pm=Number(fm.get(`seed`)),mm=Number.isFinite(pm)&&pm>=1?Math.floor(pm):1,hm=fm.has(`melt`)?Number(fm.get(`melt`)):ud,gm=J(Number.isFinite(hm)?hm:ud,0,1),_m=fm.has(`paused`),vm=`codevember-03-melt-settings-v2`,ym=`codevember-03-melt-settings-v1`,bm={speed:1,turntable:0,frost:.8,bubbles:.55},xm=`off`,Sm=`off`;function Cm(e,t,n,r){return typeof e==`number`&&Number.isFinite(e)?J(e,n,r):t}function wm(){try{let e=window.localStorage.getItem(vm),t=!1;if(e||(e=window.localStorage.getItem(ym),t=!!e),!e)return null;let n=JSON.parse(e);if(!n||typeof n!=`object`)return null;let r={speed:Cm(n.speed,bm.speed,.2,6),turntable:t?bm.turntable:Cm(n.turntable,bm.turntable,0,1),frost:Cm(n.frost,bm.frost,.1,1),bubbles:Cm(n.bubbles,bm.bubbles,0,1)};(n.drops===`minimal`||n.drops===`full`||n.drops===`off`)&&(r.drops=n.drops),(n.onFall===`pause`||n.onFall===`slow`||n.onFall===`off`)&&(r.onFall=n.onFall);let i=n.dropDebug;return i&&typeof i==`object`&&(r.dropDebug={sag:Cm(i.sag,Ip.sag,0,1.6),stretch:Cm(i.stretch,Ip.stretch,.85,1.8),edgeBlur:Cm(i.edgeBlur,Ip.edgeBlur,0,1.5),shadow:Cm(i.shadow,Ip.shadow,0,1.5),shadowBlur:Cm(i.shadowBlur,Ip.shadowBlur,.2,2),rimDark:Cm(i.rimDark,Ip.rimDark,0,1.5),size:Cm(i.size,Ip.size,.5,1.8),bottomPool:Cm(i.bottomPool,Ip.bottomPool,0,2),dripRate:Cm(i.dripRate,Ip.dripRate,0,2),bottomDrops:Math.round(Cm(i.bottomDrops,Ip.bottomDrops,0,80))}),r}catch{return null}}var Tm=wm(),Em=fm.get(`drops`),Dm=Em===`full`||Em===`off`||Em===`minimal`?Em:Tm?.drops??xm,Om=fm.get(`fall`),km=Om===`pause`||Om===`slow`||Om===`off`?Om:Tm?.onFall??Sm,Am=0,jm=typeof window.matchMedia==`function`&&window.matchMedia(`(pointer: coarse)`).matches||/Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent);function Mm(){return Math.min(window.devicePixelRatio||1,jm?1.15:2)}var Nm={w:Math.max(1,window.innerWidth),h:Math.max(1,window.innerHeight)};function Pm(){return Nm.w=Math.max(1,window.innerWidth),Nm.h=Math.max(1,window.innerHeight),Nm}function Fm(){return Nm}var Im=document.getElementById(`c`),Z=new Bu({canvas:Im,antialias:!1,powerPreference:`high-performance`,alpha:!1}),Lm=Fm();Z.setPixelRatio(Mm()),Z.setSize(Lm.w,Lm.h),Z.toneMapping=0,Z.outputColorSpace=Me,Z.autoClear=!1;var Rm=!1,zm=!0,Bm=!0;Im.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),Rm=!0}),Im.addEventListener(`webglcontextrestored`,()=>{Rm=!1,sh&&(sh.dispose(),sh=null,ch()),Bh(),J_(),zm=!0});var Vm=new rs(27,Lm.w/Lm.h,.1,30),Hm=new K(0,-1.56,7.09),Um=new K(0,-.22,0),Wm=new K(0,-1.58,6.52),Gm=new K(0,-.35,0),Km=new K,qm=new K,Jm=!1;function Ym(e){let t=e.w<=860&&e.h>e.w;return Km.copy(t?Wm:Hm),qm.copy(t?Gm:Um),t}Jm=Ym(Lm),Vm.position.copy(Km),Vm.lookAt(qm);var Xm=.2,Zm=.095,Qm=0,$m=0,eh=0,th=0,nh=0,rh=new K().subVectors(Km,qm),ih=new K;function ah(e=!1){let t=rh.x,n=rh.y,r=rh.z,i=Math.cos(nh),a=Math.sin(nh),o=n*i+r*a,s=-n*a+r*i,c=Qm+th,l=Math.cos(c),u=Math.sin(c);ih.set(t*l+s*u,o,-t*u+s*l),Vm.position.copy(qm).add(ih),Vm.lookAt(qm),Vm.updateMatrixWorld(),e&&(zm=!0)}function oh(e){let t=$m*Xm,n=eh*Zm,r=t-th,i=n-nh;if(Math.abs(r)<1e-4&&Math.abs(i)<1e-4){th=t,nh=n;return}let a=1-Math.exp(-Math.min(.05,e)*5.2);th+=r*a,nh+=i*a,ah(!0)}var sh=null;function ch(){return sh||(sh=Wf(Z),Vh.environment=sh,qh.environment=sh),sh}function lh(){let e=new En,t=new Go(16774379,14202539,.95);e.add(t);let n=new os(16775667,1.45);n.position.set(-2.6,2.2,3.2),e.add(n);let r=new os(16774124,1.15);r.position.set(2.8,1.4,2.4),e.add(r);let i=new os(16774890,2.4);return i.position.set(0,.4,-4),e.add(i),e}var uh=new is(-1,1,1,-1,0,1),dh=new so(2,2),fh={uHaloCenter:{value:new G(.5,.54)},uAspect:{value:Lm.w/Lm.h}},ph=new vo({depthTest:!1,depthWrite:!1,uniforms:fh,vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = vec4(position.xy, 0.0, 1.0);
    }
  `,fragmentShader:`
    precision highp float;
    uniform vec2 uHaloCenter;
    uniform float uAspect;
    varying vec2 vUv;

    void main() {
      // Aspect-corrected oval studio lightbox halo sitting directly behind & wrapping the popsicle!
      vec2 d = vUv - uHaloCenter;
      d.x *= uAspect * 1.24;
      d.y *= 0.88;
      float r = length(d);

      // Luminous warm creamy-ivory studio lightbox peak right behind the translucent ice (linear HDR!)
      vec3 centerGlow = vec3(1.62, 1.44, 1.22);
      // Warm peach-cream halo aura visibly hugging the popsicle silhouette
      vec3 haloWarm = vec3(0.96, 0.82, 0.70);
      // Warm muted taupe-blush studio sweep toward edges & corners (matches reference photo!)
      vec3 edgeTaupe = vec3(0.41, 0.31, 0.28);
      vec3 cornerDeep = vec3(0.30, 0.22, 0.20);

      float coreMask = exp(-r * r * 5.8);
      float haloMask = exp(-r * r * 2.15);
      float vig = smoothstep(0.48, 1.32, r);

      vec3 col = mix(edgeTaupe, haloWarm, haloMask);
      col = mix(col, centerGlow, coreMask);
      col = mix(col, cornerDeep, vig * 0.72);

      // Alpha = 0.0 tags studio backdrop air (solids write 1.0, ice writes 0.25 / 0.55 near fruit contact)
      gl_FragColor = vec4(col, 0.0);
    }
  `}),mh=new Fn;mh.add(new $r(dh,ph));var hh={uTex:{value:null},uDir:{value:new G(1,0)},uTexelSize:{value:new G(1/640,1/360)}},gh=new vo({depthTest:!1,depthWrite:!1,uniforms:hh,vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = vec4(position.xy, 0.0, 1.0);
    }
  `,fragmentShader:`
    precision highp float;
    uniform sampler2D uTex;
    uniform vec2 uDir;
    uniform vec2 uTexelSize;
    varying vec2 vUv;

    void main() {
      vec2 stepUv = uDir * uTexelSize;
      vec4 sum = texture2D(uTex, vUv) * 0.227027;
      sum += texture2D(uTex, clamp(vUv + stepUv * 1.3846, vec2(0.002), vec2(0.998))) * 0.316216;
      sum += texture2D(uTex, clamp(vUv - stepUv * 1.3846, vec2(0.002), vec2(0.998))) * 0.316216;
      sum += texture2D(uTex, clamp(vUv + stepUv * 3.2307, vec2(0.002), vec2(0.998))) * 0.070270;
      sum += texture2D(uTex, clamp(vUv - stepUv * 3.2307, vec2(0.002), vec2(0.998))) * 0.070270;
      gl_FragColor = sum;
    }
  `}),_h=new Fn;_h.add(new $r(dh,gh));var vh=new Vr({colorWrite:!1,depthWrite:!0,depthTest:!0,side:2}),yh={uTex:{value:null},uWireTex:{value:null},uReveal:{value:0},uBg:{value:new K(213,197,188).divideScalar(255)},uInk:{value:new K(28,28,28).divideScalar(255)},uTime:{value:0},uMaskOnly:{value:0}},bh=new vo({depthTest:!1,depthWrite:!1,uniforms:yh,vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = vec4(position.xy, 0.0, 1.0);
    }
  `,fragmentShader:`
    precision highp float;
    uniform sampler2D uTex;
    uniform sampler2D uWireTex;
    uniform float uReveal;
    uniform vec3 uBg;
    uniform vec3 uInk;
    uniform float uTime;
    uniform float uMaskOnly;
    varying vec2 vUv;

    // Clean ACES-fitted filmic curve preserving warm coral-reds and silky highlight desaturation!
    vec3 acesFilmic(vec3 x) {
      const float a = 2.51;
      const float b = 0.03;
      const float c = 2.43;
      const float d = 0.59;
      const float e = 0.14;
      return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
    }

    float hash12(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }

    void main() {
      if (uReveal <= 0.0001 && uMaskOnly <= 0.5) {
        vec3 drawing = mix(uBg, uInk, texture2D(uWireTex, vUv).a * 0.38);
        gl_FragColor = vec4(drawing, 1.0);
        return;
      }

      vec4 tex = texture2D(uTex, vUv);
      if (uMaskOnly > 0.5) {
        float m = smoothstep(0.015, 0.22, tex.a);
        gl_FragColor = vec4(vec3(m), 1.0);
        return;
      }
      vec3 hdr = tex.rgb;

      // Photographic exposure calibration
      hdr *= 1.08;

      // Filmic tone-mapping
      vec3 col = acesFilmic(hdr);

      // Gentle photographic micro-contrast S-curve
      col = mix(col, col * col * (3.0 - 2.0 * col), 0.14);

      // Linear -> sRGB encoding
      col = pow(max(col, vec3(0.0)), vec3(1.0 / 2.2));

      // Ultra-subtle macro studio sensor grain (eliminates gradient banding on soft studio halo)
      float grain = (hash12(gl_FragCoord.xy + fract(uTime) * 37.0) - 0.5) * 0.011;
      col = clamp(col + grain, 0.0, 1.0);

      if (uReveal < 1.0) {
        vec3 drawing = mix(uBg, uInk, texture2D(uWireTex, vUv).a * 0.38);
        col = mix(drawing, col, uReveal);
      }

      gl_FragColor = vec4(col, 1.0);
    }
  `}),xh=new Fn;xh.add(new $r(dh,bh));function Sh(e,t,n,i=!0,a=g){return new Jt(Math.max(2,e),Math.max(2,t),{type:a,format:w,minFilter:i?o:r,magFilter:i?o:r,depthBuffer:n,stencilBuffer:!1})}var Ch=2,wh=2,Th,Eh,Dh,Oh,kh,Ah,jh,Mh,Nh,Ph,Fh,Ih,Lh,Rh=null,zh=!1;function Bh(){let e=Z.getPixelRatio(),t=Fm();Ch=Math.max(2,Math.floor(t.w*e)),wh=Math.max(2,Math.floor(t.h*e));let n=jm?Math.max(2,Math.floor(Ch*.36)):Math.max(2,Ch>>1),r=jm?Math.max(2,Math.floor(wh*.36)):Math.max(2,wh>>1),i=jm?Math.max(2,Math.floor(Ch*.18)):Math.max(2,Ch>>2),a=jm?Math.max(2,Math.floor(wh*.18)):Math.max(2,wh>>2),o=jm?Math.max(2,Math.floor(Ch*.09)):Math.max(2,Ch>>3),s=jm?Math.max(2,Math.floor(wh*.09)):Math.max(2,wh>>3),c=jm?Math.max(2,Math.floor(Ch*.38)):Math.max(2,Ch>>1),u=jm?Math.max(2,Math.floor(wh*.38)):Math.max(2,wh>>1),d=jm?Math.max(2,Math.floor(Ch*.65)):Ch,f=jm?Math.max(2,Math.floor(wh*.65)):wh,p=d,m=f;Th?.dispose(),Eh?.dispose(),Dh?.dispose(),Oh?.dispose(),kh?.dispose(),Ah?.dispose(),jh?.dispose(),Mh?.dispose(),Nh?.dispose(),Ph?.dispose(),Fh?.dispose(),Ih?.dispose(),Lh?.dispose(),Rh?.dispose(),Th=Sh(c,u,!0,!1),Eh=Sh(d,f,!0,!1),Dh=Sh(Ch,wh,!0,!0),Oh=Sh(p,m,!0,!0,jm?l:g),kh=Sh(n,r,!1,!0),Ah=Sh(n,r,!1,!0),jh=Sh(i,a,!1,!0),Mh=Sh(i,a,!1,!0),Nh=Sh(o,s,!1,!0),Ph=Sh(o,s,!1,!0),Fh=Sh(Ch,wh,!0,!0),Ih=Sh(Ch,wh,!0,!0),Lh=Sh(Ch,wh,!0,!0),zh?(Rh=null,yh.uWireTex.value=null):(Rh=new Jt(Ch,wh,{samples:Z.capabilities.isWebGL2?jm?2:4:0,depthBuffer:!0,stencilBuffer:!1}),yh.uWireTex.value=Rh.texture),fh.uAspect.value=Ch/wh,Bm=!0}Bh();var Vh=new Fn,Hh=lh();Vh.add(Hh);var Uh=new os(16773604,1.35);Uh.position.set(-3.5,.9,-1.6),Vh.add(Uh);var Wh=new Fn,Gh=new Fn,Kh=new Fn,qh=new Fn;qh.add(lh());var Jh=new Fn,Yh=null,Q=null,Xh=null,Zh=null,Qh=null,$h=fm.get(`toppings`),eg=$h===`outside`||$h===`both`||$h===`inside`?$h:fm.has(`toppings`)?`both`:`off`,tg=fm.get(`topping`),ng=tg&&qf.some(e=>e.id===tg)?tg:`all`,rg=fm.has(`air_raspberry`),ig=-112,ag=!1,og=null,sg=fm.has(`turntable`)?Number(fm.get(`turntable`)):NaN,cg={speed:Tm?.speed??bm.speed,turntable:Number.isFinite(sg)?J(sg,0,1):Tm?.turntable??bm.turntable,frost:Tm?.frost??bm.frost,bubbles:Tm?.bubbles??bm.bubbles},lg={...Ip,...Tm?.dropDebug??{}};function ug(){return{speed:Number(cg.speed.toFixed(2)),turntable:Number(cg.turntable.toFixed(2)),frost:Number(cg.frost.toFixed(2)),bubbles:Number(cg.bubbles.toFixed(2)),drops:Dm,onFall:km,dropDebug:{sag:Number(lg.sag.toFixed(2)),stretch:Number(lg.stretch.toFixed(2)),edgeBlur:Number(lg.edgeBlur.toFixed(2)),shadow:Number(lg.shadow.toFixed(2)),shadowBlur:Number(lg.shadowBlur.toFixed(2)),rimDark:Number(lg.rimDark.toFixed(2)),size:Number(lg.size.toFixed(2)),bottomPool:Number(lg.bottomPool.toFixed(2)),bottomDrops:Math.round(lg.bottomDrops),dripRate:Number(lg.dripRate.toFixed(2))}}}function dg(){try{window.localStorage.setItem(vm,JSON.stringify(ug()))}catch{}}var $={melt:gm,time:0,seedOffset:mm*13.7,heatGrid:Td(),pointerHeat:0,pointerX:0,pointerY:0,pointerZ:X.halfDepth,bottomPool:lg.bottomPool,bottomLobes:[1,1,1,1],pendantPull:[0,0,0,0]},fg={base:Jf.base,flavors:[...Jf.flavors],toppings:[...Jf.toppings]},pg=!1,mg=!1,hg=null,gg=null,_g=new Set,vg=null,yg=null,bg=null,xg=null,Sg=0,Cg=!1,wg=0,Tg=0,Eg=`mouse`,Dg=.105;function Og(e,t=!1){Kg(),$.melt=J(Number.isFinite(e)?e:ud,0,1),Am=0,(t||$.melt<=.04)&&($.heatGrid&&Ed($.heatGrid),$.pointerHeat=0,$.bottomLobes=[1,1,1,1],$.pendantPull=[0,0,0,0],Yh?.reset(),Xh?.reset()),Q&&Yh&&Xh&&Zh&&(Zh.syncRimeToMelt($.melt),Xh.clearFrostDrops(),Q.update($,cg.bubbles,!0),Yh.update($,0,Zh.stickWetness),Xh.update($,Q,Zh,0,cg.speed)),zm=!0}function kg(e,t=gm){gg!==null&&Kg(),e!==mm&&(Qh&&=(Vh.remove(Qh.group),Qh.dispose(),null),Uf()),mm=e,Yh&&(Vh.remove(Yh.group),qh.remove(Yh.surfaceGroup),Yh.dispose()),Q&&(Kh.remove(Q.iceMesh),Wh.remove(Q.backZMesh),Gh.remove(Q.bubblesMesh),Q.dispose()),Xh&&(Jh.remove(Xh.pendantGroup),Xh.dispose()),Zh&&Zh.dispose(),$.melt=J(t,0,1),$.time=0,$.seedOffset=e*13.7,$.heatGrid&&Ed($.heatGrid),$.pointerHeat=0,$.bottomPool=lg.bottomPool,$.bottomLobes=[1,1,1,1],$.pendantPull=[0,0,0,0],$.creamy=fg.base===`coconut`,Am=0,ch(),Yh=Sp(e,fg),Vh.add(Yh.group),qh.add(Yh.surfaceGroup),Q=Op(e,jm,fg),Kh.add(Q.iceMesh),Wh.add(Q.backZMesh),Gh.add(Q.bubblesMesh),Zh=Pp(e),Math.abs($.melt-.035)>.001&&Zh.syncRimeToMelt($.melt),Q.uniforms.uFilmTex.value=Zh.texture,Q.uniforms.uRimeTex.value=Zh.rimeTexture,Q.uniforms.uChocTex.value=Zh.chocTexture,Xh=rm(e,Dm,fg,jm),Xh.setDebugParams(lg),Jh.add(Xh.pendantGroup),Q.uniforms.uFrost.value=cg.frost,Q.update($,cg.bubbles,!0),Yh.update($,0,Zh.stickWetness),Xh.update($,Q,Zh,0,cg.speed),iv(),(eg!==`off`||rg)&&ov(),zm=!0}function Ag(e,t=!0){let n=fg.base,r=fg.flavors.join(`,`),i=fg.toppings.join(`,`),a=$f(e);fg=a,$.creamy=fg.base===`coconut`;let o=a.base!==n,s=a.flavors.join(`,`)!==r,c=a.toppings.join(`,`)!==i;t&&(o||s||$.melt>.78)?kg(mm,g_===null?ud:Dg):(o||c?(gg!==null&&Kg(),Yh&&(Vh.remove(Yh.group),qh.remove(Yh.surfaceGroup),Yh.dispose()),Yh=Sp(mm,fg),Vh.add(Yh.group),qh.add(Yh.surfaceGroup),Zh&&(fg.toppings.includes(`chocolate`)||Zh.clearChocolate(),Yh.update($,0,Zh.stickWetness))):Yh?.setRecipeColors(fg),Q?.setRecipe(fg),Xh?.setRecipe(fg),Q&&Q.update($,cg.bubbles),iv(),zm=!0)}function jg(){Kg(),$.melt=ud,$.time=0,$.heatGrid&&Ed($.heatGrid),$.pointerHeat=0,$.bottomPool=lg.bottomPool,$.bottomLobes=[1,1,1,1],$.pendantPull=[0,0,0,0],$.creamy=fg.base===`coconut`,Am=0,Yh?.reset(),Zh?.reset(),Xh?.reset(),Q&&Yh&&Xh&&Zh&&(Q.update($,cg.bubbles,!0),Yh.update($,0,Zh.stickWetness),Xh.update($,Q,Zh,0,cg.speed)),zm=!0}var Mg=new Ts,Ng=new G,Pg=new Nr(new K(0,0,1),0),Fg=new K;function Ig(){let e=Yh?.getGrabState();e&&e.grabbedIndex>=0?Im.style.cursor=`grabbing`:e&&e.hoveredIndex>=0?Im.style.cursor=`grab`:Im.style.cursor=``}function Lg(e,t){let n=Fm();Ng.x=e/n.w*2-1,Ng.y=-(t/n.h)*2+1,Mg.setFromCamera(Ng,Vm)}var Rg=new K(0,0,1),zg=new K(1,0,0),Bg=.34,Vg=.34;function Hg(){Rg.set(Vm.position.x-qm.x,0,Vm.position.z-qm.z),Rg.lengthSq()>1e-6?Rg.normalize():Rg.set(0,0,1),zg.set(Rg.z,0,-Rg.x),Pg.set(Rg,0)}function Ug(e){if(yv<.85||eg===`outside`)return!1;let{yBot:t,yTop:n,iceGone:r}=Md($.melt);if(r)return!1;Hg();let i=e??Fg;if(!Mg.ray.intersectPlane(Pg,i))return!1;let a=md($.melt),o=X.halfWidthBottom*(1-a*.42),s=X.halfDepth*(1-a*.42),c=Math.hypot(zg.x*o,zg.z*s);return Math.abs(i.x*zg.x+i.z*zg.z)<=c+Bg&&i.y>=t-.015&&i.y<=n+Vg}function Wg(e,t){if(Lg(e,t),gg!==null&&Yh){Yh.moveGrab(Mg,$),pg=!1,$m=0,eh=0,Ig();return}if(yv<.85||eg===`outside`){pg=!1,vg=null,yg=null,!mg&&_g.size===0&&Ig();return}let n=Ug(Fg),r=n&&Q&&Q.iceMesh.visible?Mg.intersectObject(Q.iceMesh,!1):[],i=r.length>0?r[0].distance:1/0,a=!1;if(Yh&&!mg&&hg===null){let e=Yh.pickGrabbableFruit(Mg,i);Yh.setHoveredFruit(e),a=e>=0}else Yh&&Yh.setHoveredFruit(-1);if(!mg&&_g.size===0&&Ig(),r.length>0&&r[0].uv?(bg=r[0].uv.x,xg=r[0].uv.y):(bg=null,xg=null),Q&&Zh&&Xh&&!a&&Zh.avgRime>.002){if(bg!==null&&xg!==null){let e=bg,t=xg,n=vg!==null&&Math.abs(e-vg)>.35,r=vg!==null&&!n?vg:e,i=yg!==null&&!n?yg:t,a=mg?.082:.056,o=mg?1:.94,s=Zh.meltFrostSegment(r,i,e,t,o,a);if(s.length>0){for(let e=0;e<s.length;e++){let t=s[e];Xh.spawnFrostMeltDrops(t.u,t.v,t.melted,Zh)}_m&&Xh.update($,Q,Zh,0,cg.speed),zm=!0}vg=e,yg=t}else vg=null,yg=null}else vg=null,yg=null;r.length>0?($.pointerX=r[0].point.x,$.pointerY=r[0].point.y,$.pointerZ=r[0].point.z,pg=!0,$m=0,eh=0):n?($.pointerX=Fg.x,$.pointerY=Fg.y,$.pointerZ=Rg.z*X.halfDepth,pg=!0,$m=0,eh=0):(pg=!1,Eg!==`touch`&&!mg?Jg(e,t):($m=0,eh=0))}function Gg(e,t,n,r){Od($,e,t,n,r??X.halfDepth)}function Kg(){if(gg!==null){try{Im.releasePointerCapture(gg)}catch{}gg=null}Yh?.endGrab(),Ig(),zm=!0}function qg(){gg!==null&&Kg(),_g.clear(),hg=null,mg=!1,pg=!1,$m=0,eh=0,vg=null,yg=null,bg=null,xg=null,Cg=!1,Yh?.setHoveredFruit(-1),Ig()}function Jg(e,t){let n=Fm();$m=J(e/Math.max(1,n.w)*2-1,-1,1),eh=J(-(t/Math.max(1,n.h))*2+1,-1,1)}Im.addEventListener(`pointermove`,e=>{Eg=e.pointerType,gg!==null&&e.pointerId!==gg||hg!==null&&e.pointerId!==hg||(wg=e.clientX,Tg=e.clientY,Cg=!0)}),Im.addEventListener(`pointerdown`,e=>{if(Eg=e.pointerType,e.pointerType===`touch`){if(_g.add(e.pointerId),gg!==null)return;if(hg===null&&!mg&&(Lg(e.clientX,e.clientY),Yh)){let t=Q&&Q.iceMesh.visible?Mg.intersectObject(Q.iceMesh,!1)[0]?.distance??1/0:1/0,n=Yh.pickGrabbableFruit(Mg,t);if(n>=0&&Yh.beginGrab(n,Mg,Vm)){gg=e.pointerId;try{Im.setPointerCapture(e.pointerId)}catch{}mg=!1,pg=!1,vg=null,yg=null,Ig(),zm=!0;return}}mg=!0,hg===null&&(hg=e.pointerId),wg=e.clientX,Tg=e.clientY,vg=null,yg=null,Wg(e.clientX,e.clientY),zm=!0}else if(e.button===0){if(gg!==null)return;if($m=0,eh=0,Lg(e.clientX,e.clientY),Yh&&hg===null&&!mg){let t=Q&&Q.iceMesh.visible?Mg.intersectObject(Q.iceMesh,!1)[0]?.distance??1/0:1/0,n=Yh.pickGrabbableFruit(Mg,t);if(n>=0&&Yh.beginGrab(n,Mg,Vm)){gg=e.pointerId;try{Im.setPointerCapture(e.pointerId)}catch{}mg=!1,pg=!1,vg=null,yg=null,Ig(),zm=!0;return}}hg=e.pointerId,mg=!0,wg=e.clientX,Tg=e.clientY,vg=null,yg=null,Wg(e.clientX,e.clientY),Ig(),zm=!0}},{capture:!0}),window.addEventListener(`pointerup`,e=>{e.pointerType===`touch`&&_g.delete(e.pointerId),gg!==null&&(e.pointerId===gg||e.pointerId===0)&&Kg(),hg!==null&&(e.pointerId===hg||e.pointerId===0)&&(hg=null),e.pointerType===`touch`?_g.size===0&&(mg=!1,pg=!1):mg=!1,vg=null,yg=null,bg=null,xg=null,Ig()}),window.addEventListener(`pointercancel`,qg),window.addEventListener(`blur`,qg),Im.addEventListener(`pointerleave`,()=>{$m=0,eh=0,gg===null&&hg===null&&(pg=!1,mg=!1,vg=null,yg=null,bg=null,xg=null,Cg=!1,Yh?.setHoveredFruit(-1),Ig())}),Im.addEventListener(`contextmenu`,e=>e.preventDefault());var Yg=document.getElementById(`preset-dock`),Xg=`./`,Zg=new Map,Qg=document.createElement(`div`);Qg.className=`preset-strip`;function $g(e){let t=document.createElement(`button`);t.type=`button`,t.className=`preset-arrow ${e<0?`preset-arrow-prev`:`preset-arrow-next`}`,t.setAttribute(`aria-label`,e<0?`Previous flavors`:`Next flavors`);let n=`http://www.w3.org/2000/svg`,r=document.createElementNS(n,`svg`);r.setAttribute(`viewBox`,`0 0 16 16`),r.setAttribute(`width`,`14`),r.setAttribute(`height`,`14`),r.setAttribute(`fill`,`none`),r.setAttribute(`aria-hidden`,`true`);let i=document.createElementNS(n,`path`);return i.setAttribute(`d`,e<0?`M10 3.25L5.25 8L10 12.75`:`M6 3.25L10.75 8L6 12.75`),i.setAttribute(`stroke`,`currentColor`),i.setAttribute(`stroke-width`,`1.9`),i.setAttribute(`stroke-linecap`,`round`),i.setAttribute(`stroke-linejoin`,`round`),r.appendChild(i),t.appendChild(r),t}var e_=$g(-1),t_=$g(1),n_=document.createElement(`div`);n_.className=`preset-viewport`;var r_=document.createElement(`div`);r_.className=`preset-track`,n_.appendChild(r_),Qg.append(e_,n_,t_),Yg.appendChild(Qg);var i_=Yf.length,a_=0,o_=0;function s_(e){return e<=600?3:e<=740?5:Yf.length}function c_(){for(let e=0;e<Yf.length;e++)if(Xf(fg,Yf[e].recipe))return e;return-1}function l_(){let e=Yf.length,t=Math.max(0,e-i_);a_=J(a_,0,t);let n=i_<e;Qg.classList.toggle(`is-paginated`,n),Qg.style.setProperty(`--preset-visible`,String(i_)),Qg.style.setProperty(`--preset-offset`,String(a_)),e_.disabled=!n||a_<=0,t_.disabled=!n||a_>=t;for(let t=0;t<e;t++){let e=Zg.get(Yf[t].id);if(!e)continue;let r=!n||t>=a_&&t<a_+i_;e.classList.toggle(`is-offscreen`,!r)}}function u_(e){if(e<0)return;let t=Yf.length;if(i_>=t)a_=0,l_();else{if(e<a_||e>=a_+i_){let n=Math.max(0,t-i_);a_=J(Math.floor(e/i_)*i_,0,n)}l_()}}function d_(e){let t=Yf.length,n=Math.max(0,t-i_);n<=0||(a_=J(a_+e*i_,0,n),l_(),!I_&&g_===null&&ev(2200))}function f_(){let e=s_(window.innerWidth),t=e!==i_;if(i_=e,t){let e=c_();e>=0?u_(e):l_()}else l_()}e_.addEventListener(`click`,e=>{e.stopPropagation(),d_(-1)}),t_.addEventListener(`click`,e=>{e.stopPropagation(),d_(1)});var p_=null;n_.addEventListener(`pointerdown`,e=>{!e.isPrimary||i_>=Yf.length||(p_={id:e.pointerId,startX:e.clientX,startY:e.clientY,handled:!1})}),n_.addEventListener(`pointermove`,e=>{if(!p_||e.pointerId!==p_.id||p_.handled)return;let t=e.clientX-p_.startX,n=e.clientY-p_.startY;Math.abs(t)>=26&&Math.abs(t)>Math.abs(n)*1.2&&(p_.handled=!0,o_=performance.now()+320,d_(t<0?1:-1))});var m_=e=>{p_&&e.pointerId===p_.id&&(p_=null)};n_.addEventListener(`pointerup`,m_),n_.addEventListener(`pointercancel`,m_);for(let e=0;e<Yf.length;e++){let t=Yf[e],n=document.createElement(`button`);n.type=`button`,n.className=`preset-btn`,n.dataset.preset=t.id,n.dataset.label=t.name,n.title=`${t.name} (${e+1})`,n.setAttribute(`aria-label`,t.name),n.setAttribute(`aria-pressed`,`false`);let r=document.createElement(`img`);r.src=`${Xg}presets/${t.id}.webp`,r.alt=``,r.width=80,r.height=112,r.draggable=!1,r.decoding=`async`,n.appendChild(r),n.addEventListener(`click`,e=>{performance.now()<o_?e.preventDefault():Yg.classList.contains(`is-peeking`)&&Xf(fg,t.recipe)?(e.preventDefault(),ev(2800)):(nv(t),!I_&&g_===null&&ev(1800))}),n.addEventListener(`focus`,()=>{u_(e)}),r_.appendChild(n),Zg.set(t.id,n)}f_();var h_=document.createElement(`span`);h_.className=`preset-sep`,h_.setAttribute(`aria-hidden`,`true`),Yg.appendChild(h_);var g_=null,__=document.createElement(`div`);__.className=`recipe-slots`,Yg.appendChild(__);function v_(e,t,n){let r=document.createElement(`div`);r.className=`recipe-slot-wrap`;let i=document.createElement(`button`);i.id=`btn-slot-${e}`,i.type=`button`,i.className=`recipe-slot-btn recipe-slot-${e}`,i.dataset.slot=e,i.dataset.label=t,i.setAttribute(`aria-label`,t),i.setAttribute(`aria-expanded`,`false`),i.setAttribute(`aria-haspopup`,`dialog`);let a=document.createElement(`span`);a.className=`slot-visual slot-${e===`taste`?`tastes`:e}`,i.appendChild(a);let o=document.createElement(`div`);o.className=`dock-popover`,o.dataset.popover=e,o.setAttribute(`role`,`dialog`),o.setAttribute(`aria-label`,n),o.hidden=!0;let s=document.createElement(`div`);return s.className=`pop-grid pop-grid-${e}`,o.appendChild(s),i.addEventListener(`click`,t=>{t.stopPropagation(),Yg.classList.contains(`is-peeking`)&&Q_(!1),K_(g_===e?null:e)}),r.appendChild(i),document.body.appendChild(o),__.appendChild(r),{wrap:r,btn:i,visual:a,popover:o,grid:s,closeTimer:null}}var y_=v_(`base`,`Ingredient`,`Main Ingredient`),b_=v_(`taste`,`Tastes`,`Tastes`),x_=v_(`toppings`,`Toppings`,`Toppings`),S_={base:y_,taste:b_,toppings:x_};function C_(e,t){let n=document.createElement(`button`);n.type=`button`,n.className=`pop-item`,n.dataset.tip=e,n.setAttribute(`aria-label`,e),n.setAttribute(`aria-pressed`,`false`),n.style.setProperty(`--stack-x`,`${t.stackX.toFixed(1)}px`),n.style.setProperty(`--stack-rot`,`${t.stackRot.toFixed(1)}deg`),n.style.setProperty(`--rise-from`,`${t.riseFrom.toFixed(0)}px`),n.style.setProperty(`--rise-rot`,`${t.riseRot.toFixed(1)}deg`),n.style.setProperty(`--fall-dist`,`${t.fallDist.toFixed(0)}px`),n.style.setProperty(`--fall-drift`,`${t.fallDrift.toFixed(1)}px`),n.style.setProperty(`--fall-rot`,`${t.fallRot.toFixed(1)}deg`),n.style.setProperty(`--stagger-in`,`${t.staggerInMs.toFixed(0)}ms`),n.style.setProperty(`--stagger-out`,`${t.staggerOutMs.toFixed(0)}ms`),n.style.setProperty(`--float-dur`,`${t.floatDur.toFixed(2)}s`),n.style.setProperty(`--float-delay`,`${t.floatDelay.toFixed(2)}s`);let r=document.createElement(`span`);r.className=`pop-item-float`;let i=document.createElement(`img`);return i.alt=``,i.draggable=!1,r.appendChild(i),n.appendChild(r),{btn:n,img:i}}var w_=new Map,T_=new Map,E_=[{id:`water`,label:`Water`},{id:`coconut`,label:`Concentrated Milk`}];for(let e=0;e<E_.length;e++){let t=E_[e],n=E_.length-1-e,r=e%2==0?-1:1,{btn:i,img:a}=C_(t.label,{rowFromBottom:n,stackX:r*3,stackRot:r*-3,riseFrom:70+n*62,riseRot:r*-12,fallDist:160+n*85,fallDrift:r*12,fallRot:r*18,staggerInMs:n*55,staggerOutMs:n*38,floatDur:3.4+e*.45,floatDelay:-.6-e*1.1});i.dataset.base=t.id,i.addEventListener(`click`,()=>{t.id!==fg.base&&Ag({...fg,base:t.id})}),y_.grid.appendChild(i),w_.set(t.id,i),T_.set(t.id,a)}var D_=new Map,O_=new Map,k_=2,A_=Math.ceil(Gf.length/k_);for(let e=0;e<Gf.length;e++){let t=Gf[e],n=e%k_,r=Math.floor(e/k_),i=A_-1-r,a=n===0?-1:1,{btn:o,img:s}=C_(t.label,{rowFromBottom:i,stackX:(r%2==0?1:-1)*2.5,stackRot:0,riseFrom:65+i*54,riseRot:a*-10,fallDist:150+i*66,fallDrift:a*(8+r%3*4),fallRot:a*(12+r%3*6),staggerInMs:i*34+n*18,staggerOutMs:i*24+n*14,floatDur:3.1+e*37%10*.11,floatDelay:-(e*53%30)*.1});o.dataset.flavor=t.id,o.dataset.col=String(n),o.addEventListener(`click`,()=>{let e=[...fg.flavors],n=e.indexOf(t.id);n>=0?(fg.base===`coconut`||e.length>1)&&e.splice(n,1):(e.length>=2&&e.shift(),e.push(t.id)),Ag({...fg,flavors:e})}),b_.grid.appendChild(o),D_.set(t.id,o),O_.set(t.id,s)}var j_=new Map,M_=new Map,N_=[-4,5,-3,4,-5,3,-2],P_=[-5,6,-4,5,-6,4,-3];for(let e=0;e<qf.length;e++){let t=qf[e],n=qf.length-1-e,r=e%2==0?-1:1,{btn:i,img:a}=C_(t.label,{rowFromBottom:n,stackX:N_[e%N_.length],stackRot:P_[e%P_.length],riseFrom:75+n*58,riseRot:r*18,fallDist:230+n*82,fallDrift:r*(11+e%3*6),fallRot:r*(24+e%4*9),staggerInMs:n*34,staggerOutMs:n*18,floatDur:3+e*41%11*.11,floatDelay:-(e*61%32)*.1});i.dataset.topping=t.id,i.addEventListener(`click`,()=>{let e=[...fg.toppings],n=e.indexOf(t.id);n>=0?e.splice(n,1):e.push(t.id),Ag({...fg,toppings:e})}),x_.grid.appendChild(i),j_.set(t.id,i),M_.set(t.id,a)}var F_=null,I_=!1,L_=null;function R_(){if(L_)return L_;L_=dm(Z,ch()),T_.get(`water`).src=L_.bases.water,T_.get(`coconut`).src=L_.bases.coconut;for(let[e,t]of M_)t.src=L_.toppings[e];return z_(),B_(),L_}function z_(){if(!L_)return;let e=L_.flavors[fg.base];for(let[t,n]of O_)n.src=e[t]}function B_(){if(!L_)return;y_.visual.dataset.count=`1`,y_.visual.innerHTML=``;let e=document.createElement(`img`);e.className=`slot-thumb`,e.src=L_.bases[fg.base],e.alt=``,e.draggable=!1,y_.visual.appendChild(e),y_.btn.dataset.label=fg.base===`water`?`Water`:`Milk`;let t=L_.flavors[fg.base],n=fg.flavors;if(b_.visual.innerHTML=``,n.length===0){b_.visual.dataset.count=`0`;let e=document.createElement(`span`);e.className=fg.base===`coconut`?`slot-empty-milk`:`slot-empty-ring`,fg.base!==`coconut`&&(e.textContent=`+`),b_.visual.appendChild(e),b_.btn.dataset.label=fg.base===`coconut`?`Pure Milk`:`Tastes`}else{b_.visual.dataset.count=String(Math.min(2,n.length));for(let e=0;e<Math.min(2,n.length);e++){let r=document.createElement(`img`);r.className=`slot-thumb`,r.src=t[n[e]],r.alt=``,r.draggable=!1,b_.visual.appendChild(r)}let e=n.map(e=>Gf.find(t=>t.id===e)?.label??e);b_.btn.dataset.label=e.join(` + `)}let r=fg.toppings;if(x_.visual.innerHTML=``,r.length===0){x_.visual.dataset.count=`0`;let e=document.createElement(`span`);e.className=`slot-empty-ring`,e.textContent=`+`,x_.visual.appendChild(e),x_.btn.dataset.label=`Toppings`}else{let e=Math.min(4,r.length);x_.visual.dataset.count=String(e);for(let t=0;t<e;t++){let e=document.createElement(`img`);e.className=`slot-thumb`,e.src=L_.toppings[r[t]],e.alt=``,e.draggable=!1,x_.visual.appendChild(e)}if(r.length>4){let e=document.createElement(`span`);e.className=`slot-more-badge`,e.textContent=`+${r.length-4}`,x_.visual.appendChild(e)}let t=r.map(e=>qf.find(t=>t.id===e)?.label??e);x_.btn.dataset.label=t.length<=2?t.join(` + `):`${t.length} Toppings`}}function V_(e){let t=S_[e],n=t.popover;if(n.hidden)return;let r=window.innerWidth,i=window.innerHeight,a=Yg.getBoundingClientRect(),o=t.btn.getBoundingClientRect(),s=n.offsetWidth,c=Math.max(72,Math.round(i-a.top+14)),l=o.left+o.width*.5-s*.5,u=Math.max(10,Math.min(r-s-10,Math.round(l)));n.style.bottom=`${c}px`,n.style.left=`${u}px`}function H_(){g_!==null&&V_(g_)}var U_=620;function W_(e){let t=S_[e],n=t.popover;t.closeTimer!==null&&(window.clearTimeout(t.closeTimer),t.closeTimer=null),!n.hidden&&n.classList.contains(`is-open`)&&!n.classList.contains(`is-closing`)?V_(e):(n.classList.remove(`is-closing`,`is-open`),n.hidden=!1,V_(e),n.offsetWidth,n.classList.add(`is-open`))}function G_(e){let t=S_[e],n=t.popover;n.hidden||n.classList.contains(`is-closing`)||(t.closeTimer!==null&&(window.clearTimeout(t.closeTimer),t.closeTimer=null),n.classList.remove(`is-open`),n.offsetWidth,n.classList.add(`is-closing`),t.closeTimer=window.setTimeout(()=>{t.closeTimer=null,n.classList.remove(`is-closing`),n.hidden=!0},U_))}function K_(e){let t=g_!==null;g_=e;let n=g_!==null;n&&(R_(),Y_(),Q_(!1),!t&&$.melt<Dg&&Og(Dg,!0)),Yg.classList.toggle(`has-popover`,n);for(let e of[`base`,`taste`,`toppings`]){let t=S_[e],n=g_===e;t.btn.setAttribute(`aria-expanded`,String(n)),n?W_(e):G_(e)}n&&requestAnimationFrame(H_),n||I_||_m||$_(1100)}window.addEventListener(`resize`,()=>{f_(),H_()},{passive:!0}),Yg.addEventListener(`scroll`,H_,{passive:!0});function q_(e){K_(e?g_??`taste`:null)}function J_(){let e=Yg.querySelector(`.preset-btn[aria-pressed="true"]`);if(!e||Yg.clientWidth<=0){Yg.style.setProperty(`--peek-shift`,`0px`);return}let t=Yg.getBoundingClientRect(),n=e.getBoundingClientRect(),r=n.left-t.left+n.width*.5,i=t.width*.5;Yg.style.setProperty(`--peek-shift`,`${(i-r).toFixed(1)}px`)}function Y_(){F_!==null&&(window.clearTimeout(F_),F_=null)}var X_=window.matchMedia(`(max-width: 860px), (hover: none) and (pointer: coarse)`);function Z_(){return X_.matches}function Q_(e){Y_(),e&&g_===null&&!Z_()?(J_(),Yg.classList.add(`is-peeking`)):Yg.classList.remove(`is-peeking`)}function $_(e=1150){_m||I_||g_!==null||Z_()||(Y_(),F_=window.setTimeout(()=>{F_=null,I_||g_!==null||Z_()||Yg.matches(`:focus-within`)||Q_(!0)},e))}X_.addEventListener(`change`,()=>{Z_()?Q_(!1):!I_&&g_===null&&!_m&&$_(1100)});function ev(e){Q_(!1),e!==void 0&&g_===null&&$_(e)}Yg.addEventListener(`pointerenter`,()=>{I_=!0,Y_(),Q_(!1)}),Yg.addEventListener(`pointerleave`,()=>{I_=!1,$_(1100)}),Yg.addEventListener(`focusin`,()=>{Y_(),Q_(!1)}),Yg.addEventListener(`focusout`,()=>{$_(1100)}),Im.addEventListener(`pointerdown`,()=>{I_||_m||g_!==null||Yg.classList.contains(`is-peeking`)||Q_(!0)},{passive:!0});var tv=null;window.addEventListener(`pointerdown`,e=>{tv=g_===null||!e.isPrimary||(e.target instanceof Element?e.target:null)?.closest(`#preset-dock, .dock-popover, .plate a`)?null:{id:e.pointerId,x:e.clientX,y:e.clientY}},{passive:!0}),window.addEventListener(`pointerup`,e=>{if(!tv||e.pointerId!==tv.id)return;let t=Math.hypot(e.clientX-tv.x,e.clientY-tv.y);tv=null,t<8&&g_!==null&&K_(null)},{passive:!0}),window.addEventListener(`pointercancel`,()=>{tv=null},{passive:!0});function nv(e){let t=Xf(fg,e.recipe);g_!==null&&K_(null),fg=$f(e.recipe),kg(t?mm+1:e.seed,ud)}function rv(){let e=-1;for(let t=0;t<Yf.length;t++){let n=Yf[t],r=Zg.get(n.id);if(!r)continue;let i=Xf(fg,n.recipe);i&&(e=t),r.setAttribute(`aria-pressed`,String(i)),r.title=i?`${n.name} — click for new mix (${t+1})`:`${n.name} (${t+1})`}e>=0?u_(e):l_(),J_()}function iv(){for(let[e,t]of w_)t.setAttribute(`aria-pressed`,String(e===fg.base));for(let[e,t]of D_)t.setAttribute(`aria-pressed`,String(fg.flavors.includes(e)));for(let[e,t]of j_)t.setAttribute(`aria-pressed`,String(fg.toppings.includes(e)));z_(),B_(),rv()}function av(){return Qh||(Qh=Cp(mm),Vh.add(Qh.group)),Qh}function ov(){eg!==`off`||rg?av().setLayout(eg,ng,rg):Qh&&Qh.setLayout(`off`,ng,!1);let e=eg===`outside`;Yh&&(Yh.group.visible=!e),Q&&(Q.iceMesh.visible=!e,Q.backZMesh.visible=!e),Xh&&(Xh.pendantGroup.visible=!e)}function sv(e=!0){if(e){if(eg===`both`||eg===`inside`){og||={base:fg.base,flavors:[...fg.flavors],toppings:[...fg.toppings]};let e=ng===`all`?qf.map(e=>e.id):[ng],t=ng===`raspberry`?[`raspberry`]:ng===`blueberry`?[`blueberry`]:ng===`shaved-lemon`?[`lemon`]:fg.flavors.length>0?fg.flavors:[`strawberry`];Ag({base:fg.base,flavors:t,toppings:e},!1)}else if(eg===`off`&&og){let e=og;og=null,Ag(e,!1)}}ov(),zm=!0}function cv(e,t=!1,n=!0){Object.assign(lg,e),e.bottomPool!==void 0&&($.bottomPool=lg.bottomPool),Xh?.setDebugParams(e),Xh&&Object.assign(lg,Xh.getDebugParams()),(t||e.bottomDrops!==void 0)&&Q&&Xh&&Zh&&(e.bottomPool!==void 0&&Q.update($,cg.bubbles,!0),Xh.update($,Q,Zh,0,cg.speed)),n&&dg(),zm=!0}window.addEventListener(`keydown`,e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;let t=e.target;if(!(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement||t instanceof HTMLElement&&t.isContentEditable)){if(e.key===`Escape`)g_!==null&&K_(null);else if(e.code===`Space`){if(t instanceof HTMLElement&&t.closest(`button, summary, a`))return;e.preventDefault(),_m=!_m,zm=!0}else if(!bv)return;else if(e.key===`r`||e.key===`R`)jg();else if(e.key===`n`||e.key===`N`)kg(mm+1,ud);else if(e.key===`c`||e.key===`C`)q_(g_===null);else if(e.key===`ArrowLeft`||e.key===`ArrowRight`){e.preventDefault();let t=Yf.length,n=c_(),r=e.key===`ArrowRight`?1:-1,i=Yf[n>=0?(n+r+t)%t:r>0?0:t-1];i&&(nv(i),ev(1800))}else if(e.key>=`1`&&e.key<=`9`){let t=Yf[Number(e.key)-1];t&&(nv(t),ev(1800))}}});var lv=new Nn(0),uv=new Nn(100,0,0),dv=new K,fv={meltScale:1,fluidScale:1,fruitScale:1},pv=Z.capabilities.isWebGL2,mv=!1;function hv(e,t,n){if(!pv||e.width!==t.width||e.height!==t.height)return!1;let r=Z.getContext();Z.setRenderTarget(t);let i=Z.properties.get(e)?.__webglFramebuffer,a=Z.properties.get(t)?.__webglFramebuffer;if(!i||!a)return!1;let o=e.width,s=e.height;return r.bindFramebuffer(r.READ_FRAMEBUFFER,i),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,a),r.disable(r.SCISSOR_TEST),r.blitFramebuffer(0,0,o,s,0,0,o,s,n,r.NEAREST),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,a),!mv&&(mv=!0,r.getError()!==r.NO_ERROR)?(pv=!1,!1):!0}function gv(e,t,n,r){hh.uTexelSize.value.set(r/n.width,r/n.height),hh.uTex.value=e,hh.uDir.value.set(1,0),Z.setRenderTarget(t),Z.clear(!0,!1,!1),Z.render(_h,uh),hh.uTex.value=t.texture,hh.uDir.value.set(0,1),Z.setRenderTarget(n),Z.clear(!0,!1,!1),Z.render(_h,uh)}var _v=jm?1:1.45,vv=fm.has(`loader`),yv=0,bv=!1;function xv(e,t){let n=new Float32Array(3321),r=[],i=[],a={melt:J(t,0,1),time:0,seedOffset:e*13.7,pointerHeat:0,pointerX:0,pointerY:0,bottomPool:lg.bottomPool,bottomLobes:[1,1,1,1],pendantPull:[0,0,0,0]},o=Fd(a),s={x:0,y:0,z:0};for(let e=0;e<=26;e++){let t=Rd(hd(e/26),o);for(let r=0;r<=40;r++){let i=r===40?0:r/40*Math.PI*2;zd(Math.sin(i),Math.cos(i),o,t,a,s);let c=e*41+r;n[c*3]=s.x,n[c*3+1]=s.y,n[c*3+2]=s.z}}for(let e=0;e<26;e++)for(let t=0;t<40;t++){let a=e*41+t,o=a+1,s=a+41,c=s+1;r.push(a,o,c,a,c,s),i.push(n[a*3],n[a*3+1],n[a*3+2],n[o*3],n[o*3+1],n[o*3+2]),i.push(n[a*3],n[a*3+1],n[a*3+2],n[s*3],n[s*3+1],n[s*3+2])}let c=new kr;c.setAttribute(`position`,new mr(n,3)),c.setIndex(r);let l=new kr;l.setAttribute(`position`,new _r(i,3));let u=X.stickWidth*.5,d=X.stickTopY,f=X.stickBottomY,p=new ya;p.absarc(0,f+u,u,Math.PI,Math.PI*2,!1),p.lineTo(u,d-u),p.absarc(0,d-u,u,0,Math.PI,!1),p.closePath();let m=X.stickDepth*.62,h=new ro(p,{depth:m,bevelEnabled:!0,bevelThickness:X.stickBevelThickness,bevelSize:X.stickBevelSize,bevelSegments:2,curveSegments:14});h.translate(0,0,-m*.5);let g=new Hi(h,24),_=new Vr({colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),v=new vi({color:16777215}),y=new vi({color:16777215,transparent:!0,opacity:.68,depthWrite:!1}),b=new Fn;b.add(new $r(c,_),new $r(h,_));let x=new Fn;x.add(new Ai(l,v),new Ai(g,v));let S=new Fn;S.add(new $r(h,_));let C=new Fn;return C.add(new Ai(g,y)),{draw(e){Rh&&(Z.setRenderTarget(Rh),Z.setClearColor(lv,0),Z.clear(!0,!0,!1),Z.render(b,e),Z.render(x,e),Z.clear(!1,!0,!1),Z.render(S,e),Z.render(C,e))},dispose(){c.dispose(),l.dispose(),h.dispose(),g.dispose(),_.dispose(),v.dispose(),y.dispose()}}}var Sv=xv(mm,gm);function Cv(){zh||(zh=!0,Sv?.dispose(),Sv=null,Rh?.dispose(),Rh=null,yh.uWireTex.value=null)}function wv(){if(Rm||!Yh||!Q||!Xh)return;let e=Z.getContext(),t=Math.atan2(Vm.position.x-qm.x,Vm.position.z-qm.z);Hh.rotation.y=t;let n=eg!==`off`||rg?ig*Math.PI/180:t+-112*Math.PI/180;if(np.uSideLightDir.value.set(Math.sin(n),.24,Math.cos(n)).normalize(),Uh.position.copy(np.uSideLightDir.value).multiplyScalar(4),Uh.intensity=eg===`off`?1.25:1.75,Vm.updateMatrixWorld(),dv.set(0,.08,0).project(Vm),fh.uHaloCenter.value.set(dv.x*.5+.5,dv.y*.5+.5),eg===`outside`){Z.setRenderTarget(Lh),Z.setClearColor(lv,1),Z.clear(!0,!0,!1),Z.render(mh,uh),Z.render(Vh,Vm);return}let r=Q.iceMesh.visible,i=Q.uniforms.uOpacity.value>=.98;r&&(Z.setRenderTarget(Th),Z.setClearColor(uv,1),Z.clear(!0,!0,!1),Z.render(Wh,Vm),Z.setRenderTarget(Eh),Z.setClearColor(uv,1),Z.clear(!0,!0,!1),Vh.overrideMaterial=Q.solidWorldZMat,Z.render(Vh,Vm),Vh.overrideMaterial=null),Z.setRenderTarget(Dh),Z.setClearColor(lv,1),Z.clear(!0,!0,!1),Z.render(mh,uh),Z.render(Vh,Vm),r&&Q.bubblesMesh.visible?(Z.setRenderTarget(Oh),Z.setClearColor(lv,0),hv(Eh,Oh,e.DEPTH_BUFFER_BIT)||hv(Dh,Oh,e.DEPTH_BUFFER_BIT)?Z.clear(!0,!1,!1):(Z.clear(!0,!0,!1),Vh.overrideMaterial=vh,Z.render(Vh,Vm),Vh.overrideMaterial=null),Z.render(Gh,Vm),Bm=!0):Bm&&=(Z.setRenderTarget(Oh),Z.setClearColor(lv,0),Z.clear(!0,!1,!1),!1),r&&(gv(Dh.texture,kh,Ah,1.45),i||(gv(Ah.texture,jh,Mh,2.25),gv(Mh.texture,Nh,Ph,2.85))),hv(Dh,Fh,e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT)||(Z.setRenderTarget(Fh),Z.clear(!0,!0,!1),Z.render(mh,uh),Z.render(Vh,Vm)),r&&(Q.uniforms.uBgTex.value=Dh.texture,Q.uniforms.uBgBlur1.value=Ah.texture,Q.uniforms.uBgBlur2.value=Mh.texture,Q.uniforms.uBgBlur3.value=Ph.texture,Q.uniforms.uBubblesTex.value=Oh.texture,Q.uniforms.uInteriorZ.value=Eh.texture,Q.uniforms.uBackIceZ.value=Th.texture,Q.uniforms.uResolution.value.set(Ch,wh),Z.render(Kh,Vm)),Yh.surfaceGroup.children.length>0&&Z.render(qh,Vm),Xh.uniforms.uSceneTex.value=Fh.texture,Xh.uniforms.uDropFieldTex.value=Ih.texture,Xh.uniforms.uResolution.value.set(Ch,wh),Xh.hasDropField()&&(Z.setRenderTarget(Ih),Z.setClearColor(lv,0),hv(Fh,Ih,e.DEPTH_BUFFER_BIT)?Z.clear(!0,!1,!1):(Z.clear(!0,!0,!1),Vh.overrideMaterial=vh,r&&(Kh.overrideMaterial=vh),Z.render(Vh,Vm),r&&Z.render(Kh,Vm),Vh.overrideMaterial=null,r&&(Kh.overrideMaterial=null)),Z.render(Xh.fieldScene,Vm));let a=r||Xh.hasDropField(),o=!1;a?(Z.setRenderTarget(Lh),Z.clear(!0,!1,!1),Z.render(Xh.resolveScene,uh)):hv(Fh,Lh,e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT)?o=!0:(Z.setRenderTarget(Lh),Z.clear(!0,!1,!1),Z.render(Xh.resolveScene,uh)),Xh.hasVisiblePendants()&&(!o&&!hv(Fh,Lh,e.DEPTH_BUFFER_BIT)&&(Z.clear(!1,!0,!1),Vh.overrideMaterial=vh,r&&(Kh.overrideMaterial=vh),Z.render(Vh,Vm),r&&Z.render(Kh,Vm),Vh.overrideMaterial=null,r&&(Kh.overrideMaterial=null)),Z.render(Jh,Vm))}function Tv(){if(Rm)return;let e=yv>=1?1:yv<=0?0:Et.smoothstep(yv,0,1);e<1&&Sv&&Rh&&(Vm.updateMatrixWorld(),Sv.draw(Vm)),e>0&&Yh&&Q&&Xh&&wv(),yh.uTex.value=Lh.texture,yh.uReveal.value=e,yh.uTime.value=$.time,Z.setRenderTarget(null),Z.clear(!0,!1,!1),Z.render(xh,uh),zm=!1}function Ev(e,t){let n=km!==`off`&&t?1:0,r=n>Am?22:4.8;return Am+=(n-Am)*(1-Math.exp(-e*r)),Am<.001&&(Am=0),km===`pause`?(fv.meltScale=1-Am,fv.fluidScale=1-Am*.86,fv.fruitScale=1-Am*.16,fv):km===`slow`?(fv.meltScale=1-Am*.92,fv.fluidScale=1-Am*.78,fv.fruitScale=1-Am*.52,fv):(fv.meltScale=1,fv.fluidScale=1,fv.fruitScale=1,fv)}function Dv(e,t){if(e<=0||!Zh)return;let n=e*.0028*cg.speed*t;$.melt=$.melt<.18?Zh.avgRime>.002?ud:fd:J($.melt+n,0,1)}var Ov=performance.now();function kv(e){requestAnimationFrame(kv);let t=Math.min(.05,Math.max(0,(e-Ov)*.001));Ov=e,Cg&&(Cg=!1,Wg(wg,Tg));let n=_m||g_!==null?0:t;bv&&yv<1&&(yv=Math.min(1,yv+t/_v),zm=!0,yv>=1&&Cv());let r=yv>=.85&&pg;if($.pointerHeat+=((r?mg?1:.62:0)-$.pointerHeat)*Math.min(1,t*10),n>0&&Qh&&Qh.group.visible&&ag&&(Qh.update(n,!0),zm=!0),n>0&&yv>=.85&&eg!==`outside`&&Yh&&Q&&Xh&&Zh){let{meltScale:e,fluidScale:t,fruitScale:i}=Ev(n,Yh.hasFallingFruitInView()),a=n*e,o=n*t,s=n*i;if($.time+=o,a>0){if(Dv(a,r?mg?4.8:1.85:1),r){if(Sg+=a,Sg>=.09&&bg!==null&&xg!==null&&(Sg=0,Zh.avgRime>.001)){let e=mg?.092:.068,t=Zh.meltFrostSegment(bg,xg,bg,xg,mg?.72:.38,e,!0);for(let e=0;e<t.length;e++){let n=t[e];Xh.spawnFrostMeltDrops(n.u,n.v,n.melted,Zh)}}if($.melt>=.18){let e=a*(mg?.46:.17)*cg.speed;Gg($.pointerX,$.pointerY,e,$.pointerZ)}}else Sg=0}Zh.update($,o,cg.speed),Q.update($,cg.bubbles),Yh.update($,s,Zh.stickWetness,Zh),Xh.update($,Q,Zh,o,cg.speed),zm=!0,cg.turntable>.001&&gg===null&&(Qm+=n*cg.turntable*.2,ah(!0),mg&&!Cg&&Wg(wg,Tg))}oh(t),Yh&&gg!==null&&(Yh.updateGrab(t,$),zm=!0),zm&&Tv()}window.addEventListener(`resize`,()=>{let e=Pm(),t=Ym(e);t!==Jm&&(Jm=t,rh.subVectors(Km,qm),ah(!0)),Vm.aspect=e.w/e.h,Vm.updateProjectionMatrix(),Z.setPixelRatio(Mm()),Z.setSize(e.w,e.h),Bh(),J_(),zm=!0});var Av=()=>new Promise(e=>requestAnimationFrame(()=>e()));async function jv(){hh.uTex.value=Dh.texture,yh.uTex.value=Lh.texture,Q&&(Q.uniforms.uBgTex.value=Dh.texture,Q.uniforms.uBgBlur1.value=Ah.texture,Q.uniforms.uBgBlur2.value=Mh.texture,Q.uniforms.uBgBlur3.value=Ph.texture,Q.uniforms.uBubblesTex.value=Oh.texture,Q.uniforms.uInteriorZ.value=Eh.texture,Q.uniforms.uBackIceZ.value=Th.texture,Q.uniforms.uResolution.value.set(Ch,wh)),Xh&&(Xh.uniforms.uSceneTex.value=Fh.texture,Xh.uniforms.uDropFieldTex.value=Ih.texture,Xh.uniforms.uResolution.value.set(Ch,wh));let e=Z.getRenderTarget(),t=[],n=(e,n,r)=>{Z.setRenderTarget(r),t.push(Z.compileAsync(e,n))};n(Wh,Vm,Th),n(mh,uh,Dh),n(Vh,Vm,Dh),n(Gh,Vm,Oh),n(_h,uh,kh),n(Kh,Vm,Fh),Xh&&(n(Xh.fieldScene,Vm,Ih),n(Xh.resolveScene,uh,Lh)),n(Jh,Vm,Lh),n(xh,uh,null),Z.setRenderTarget(e),await Promise.all(t);let r=new Set,i=e=>{e instanceof Gt&&!e.isRenderTargetTexture&&r.add(e)};i(sh),Zh&&(i(Zh.texture),i(Zh.rimeTexture));let a=e=>{e.traverse(e=>{let t=e.material;if(t)for(let e of Array.isArray(t)?t:[t]){for(let t of Object.values(e))i(t);let t=e.uniforms;if(t)for(let e of Object.values(t))e&&i(e.value)}})};a(Vh),a(Kh),a(Jh);let o=0;for(let e of r)Z.initTexture(e),o++,o%6==0&&await Av();await Av(),wv()}async function Mv(){if(zm=!0,await Av(),!vv){try{ch(),td(),await Av(),kg(mm,gm),await Av(),await jv()}catch{Yh&&Q&&Xh||kg(mm,gm)}bv=!0,R_(),document.body.classList.remove(`loading`),J_(),$_(2600),zm=!0}}_m&&!vv?(kg(mm,gm),R_(),(eg!==`off`||rg)&&sv(!0),yv=1,bv=!0,Cv(),document.body.classList.remove(`loading`),Tv()):(ah(!0),Tv(),Mv().then(()=>{(eg!==`off`||rg)&&sv(!0)})),window.__day03={setMelt(e){Og(e),Tv()},step(e){let t=Math.max(1,Math.ceil(e/.033)),n=e/t;for(let e=0;e<t;e++)if(Q&&Yh&&Xh&&Zh){let{meltScale:e,fluidScale:t,fruitScale:r}=Ev(n,Yh.hasFallingFruitInView());$.time+=n*t,Dv(n*e,1),Zh.update($,n*t,cg.speed),Q.update($,cg.bubbles),Yh.update($,n*r,Zh.stickWetness,Zh),Xh.update($,Q,Zh,n*t,cg.speed)}Tv()},warmAt(e,t,n){Gg(e,t,n),$.pointerX=e,$.pointerY=t,$.pointerHeat=1,Q&&Yh&&Xh&&Zh&&(Zh.update($,.033,cg.speed),Q.update($,cg.bubbles,!0),Yh.update($,.033,Zh.stickWetness,Zh),Xh.update($,Q,Zh,.033,cg.speed)),Tv()},setSeed(e){kg(e,ud),Tv()},setRecipe(e){Ag({base:e.base??fg.base,flavors:e.flavors??fg.flavors,toppings:e.toppings??fg.toppings},!1),Tv()},getRecipe(){return{base:fg.base,flavors:[...fg.flavors],toppings:[...fg.toppings]}},applyPreset(e){let t=Yf.find(t=>t.id===e);return t?(fg=$f(t.recipe),kg(t.seed,ud),Tv(),!0):!1},getPresets(){return Yf.map(e=>({id:e.id,name:e.name,seed:e.seed,recipe:e.recipe}))},setMaskMode(e){yh.uMaskOnly.value=+!!e,Tv()},setDropMode(e){Dm=e,Xh?.setMode(e),Q&&Xh&&Zh&&Xh.update($,Q,Zh,0,cg.speed),Tv()},setFallMode(e){km=e,e===`off`&&(Am=0)},setDropDebug(e){cv(e,e.bottomPool!==void 0||e.bottomDrops!==void 0,!1),Tv()},getDropDebug(){return{...lg}},setCamera(e,t,n){$m=0,eh=0,th=0,nh=0,Qm=0,Vm.position.set(e,t,n),rh.subVectors(Vm.position,qm),Vm.lookAt(qm),Vm.updateMatrixWorld(),Tv()},getCamera(){return[Vm.position.x,Vm.position.y,Vm.position.z]},getGrabbableFruits(){if(!Yh)return[];let e=Fm(),t=new K;return Yh.fruits.map((n,r)=>(t.copy(n.mesh.position).project(Vm),{index:r,kind:n.kind,exposure:n.exposure,detached:n.detached,grabbed:n.grabbed,visible:n.mesh.visible,x:(t.x*.5+.5)*e.w,y:(-t.y*.5+.5)*e.h,world:[n.mesh.position.x,n.mesh.position.y,n.mesh.position.z]})).filter(e=>e.visible&&(e.detached||e.exposure>=.72))},setToppingDebug(e){e.mode!==void 0&&(eg=e.mode),e.filter!==void 0&&(ng=e.filter),e.airRaspberry!==void 0&&(rg=e.airRaspberry),e.lightDeg!==void 0&&(ig=e.lightDeg),e.transBoost!==void 0&&(np.uTransBoost.value=e.transBoost),e.spin!==void 0&&(ag=e.spin),sv(!0),Tv()},setDockPeeking(e){Q_(e)},setCustomizeOpen(e){q_(e)},getState(){return{melt:$.melt,time:$.time,seed:mm,avgRime:Zh?.avgRime??0,stickWetness:Zh?.stickWetness??0,falling:Yh?.hasFallingFruitInView()??!1,fallFocusBlend:Am,blitEnabled:pv,reveal:yv,wireFreed:zh,loading:document.body.classList.contains(`loading`),grab:Yh?.getGrabState()??null}}},window.addEventListener(`day03-texture-dirty`,()=>{zm=!0}),requestAnimationFrame(kv);